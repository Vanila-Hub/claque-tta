var Ou=0,Ic=1,Bu=2;var Ts=1,zu=2,rr=3,Qi=0,sn=1,Xt=2,ws=0,or=1,ro=2,Lc=3,Dc=4,Gu=5;var As=100,ku=101,Vu=102,Hu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,Nc=204,Uc=205,Ju=206,$u=207,Ku=208,ju=209,Qu=210,ef=211,tf=212,nf=213,sf=214,oa=0,aa=1,la=2,Js=3,ca=4,ha=5,ua=6,fa=7,Ha=0,rf=1,of=2,$n=0,Fc=1,Oc=2,Bc=3,zc=4,Gc=5,kc=6,Vc=7;var Hc=300,Oi=301,es=302,oo=303,ao=304,Pn=1e3,xi=1001,da=1002,Vt=1003,Wa=1004;var Wc=1005;var Cn=1006,af=1007;var Es=1008;var In=1009,Xc=1010,qc=1011,ar=1012,Xa=1013,Gn=1014,kn=1015,Vn=1016,qa=1017,Ya=1018,Cs=1020,Yc=35902,Zc=35899,Jc=1021,$c=1022,hi=1023,vi=1026,Ti=1027,Za=1028,Ja=1029,ts=1030,$a=1031;var Ka=1033,lo=33776,co=33777,ho=33778,uo=33779,ja=35840,Qa=35841,el=35842,tl=35843,nl=36196,il=37492,sl=37496,rl=37488,ol=37489,fo=37490,al=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,_l=37818,vl=37819,yl=37820,bl=37821,Ml=36492,Sl=36494,Tl=36495,wl=36283,Al=36284,po=36285,El=36286;var Pr=2300,pa=2301,sa=2302,yc=2303,bc=2400,Mc=2401,Sc=2402;var lf=3200;var lr=0,cf=1,Bi="",Ot="srgb",ms="srgb-linear",Ir="linear",Ut="srgb";var ra=7680;var hf=519,uf=512,ff=513,df=514,Kc=515,pf=516,mf=517,jc=518,Qc=519,gf=35044;var eh="300 es",Yn=2e3,$s=2001;function jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qd.Float16Array=Float16Array);function ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=Lr("canvas");return i.style.display="block",i}var Qh={},Ks=null;function th(...i){let e="THREE."+i.shift();Ks?Ks("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=_f(i);let e="THREE."+i.shift();if(Ks)Ks("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=_f(i);let e="THREE."+i.shift();if(Ks)Ks("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Zn(...i){let e=i.join(" ");e in Qh||(Qh[e]=!0,nt(...i))}function vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yf={[oa]:oa,[la]:ua,[ca]:ca,[Js]:ha,[aa]:aa,[ua]:la,[fa]:fa,[ha]:Js},yi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ql=Math.PI/180,ma=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function tp(i,e){return(i%e+e)%e}function Yl(i,e,t){return(1-t)*i+t*e}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function nh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function np(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function ip(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=nh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},bi=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);g=Math.sin(g*y)/A,a=Math.sin(a*y)/A,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(eu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(eu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Zl.copy(this).projectOnVector(e),this.sub(Zl)}reflect(e){return this.sub(Zl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zl=new U,eu=new bi,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],y=s[1],A=s[4],S=s[7],w=s[2],M=s[5],_=s[8];return r[0]=o*x+a*y+l*w,r[3]=o*m+a*A+l*M,r[6]=o*g+a*S+l*_,r[1]=c*x+h*y+u*w,r[4]=c*m+h*A+u*M,r[7]=c*g+h*S+u*_,r[2]=d*x+f*y+p*w,r[5]=d*m+f*A+p*M,r[8]=d*g+f*S+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Jl.makeScale(e,t)),this}rotate(e){return Zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Jl.makeRotation(-e)),this}translate(e,t){return Zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Jl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Jl=new ht,tu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function sp(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ut&&(s.r=Ni(s.r),s.g=Ni(s.g),s.b=Ni(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ut&&(s.r=Zs(s.r),s.g=Zs(s.g),s.b=Zs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bi?Ir:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Ir,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ot},outputColorSpaceConfig:{drawingBufferColorSpace:Ot}},[Ot]:{primaries:e,whitePoint:n,transfer:Ut,toXYZ:tu,fromXYZ:nu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ot}}}),i}var wt=sp();function Ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Zs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,ga=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=Lr("canvas")),Ns.width=e.width,Ns.height=e.height;let s=Ns.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Lr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ni(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ni(t[n]/255)*255):t[n]=Ni(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},rp=0,js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rp++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($l(s[o].image)):r.push($l(s[o]))}else r=$l(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ga.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var op=0,Kl=new U,Rn=class i extends yi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=xi,s=xi,r=Cn,o=Es,a=hi,l=In,c=i.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=cr(),this.name="",this.source=new js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kl).x}get height(){return this.source.getSize(Kl).y}get depth(){return this.source.getSize(Kl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case da:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case da:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Hc;Rn.DEFAULT_ANISOTROPY=1;var Ht=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,S=(f+1)/2,w=(g+1)/2,M=(h+d)/4,_=(u+x)/4,T=(p+m)/4;return A>S&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=M/n,r=_/n):S>w?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=T/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xa=class extends yi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Cn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends xa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Dr=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var _a=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vt,this.minFilter=Vt,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var It=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),o=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ap,e,lp)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Hi.crossVectors(n,Nn),Hi.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Hi.crossVectors(n,Nn)),Hi.normalize(),Co.crossVectors(Nn,Hi),s[0]=Hi.x,s[4]=Co.x,s[8]=Nn.x,s[1]=Hi.y,s[5]=Co.y,s[9]=Nn.y,s[2]=Hi.z,s[6]=Co.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],y=n[3],A=n[7],S=n[11],w=n[15],M=s[0],_=s[4],T=s[8],C=s[12],b=s[1],v=s[5],R=s[9],E=s[13],D=s[2],L=s[6],F=s[10],B=s[14],H=s[3],G=s[7],W=s[11],ie=s[15];return r[0]=o*M+a*b+l*D+c*H,r[4]=o*_+a*v+l*L+c*G,r[8]=o*T+a*R+l*F+c*W,r[12]=o*C+a*E+l*B+c*ie,r[1]=h*M+u*b+d*D+f*H,r[5]=h*_+u*v+d*L+f*G,r[9]=h*T+u*R+d*F+f*W,r[13]=h*C+u*E+d*B+f*ie,r[2]=p*M+x*b+m*D+g*H,r[6]=p*_+x*v+m*L+g*G,r[10]=p*T+x*R+m*F+g*W,r[14]=p*C+x*E+m*B+g*ie,r[3]=y*M+A*b+S*D+w*H,r[7]=y*_+A*v+S*L+w*G,r[11]=y*T+A*R+S*F+w*W,r[15]=y*C+A*E+S*B+w*ie,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*f-c*d,A=a*f-c*u,S=a*d-l*u,w=o*f-c*h,M=o*d-l*h,_=o*u-a*h;return t*(x*y-m*A+g*S)-n*(p*y-m*w+g*M)+s*(p*A-x*w+g*_)-r*(p*S-x*M+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-n*o,A=t*l-s*o,S=t*c-r*o,w=n*l-s*a,M=n*c-r*a,_=s*c-r*l,T=h*x-u*p,C=h*m-d*p,b=h*g-f*p,v=u*m-d*x,R=u*g-f*x,E=d*g-f*m,D=y*E-A*R+S*v+w*b-M*C+_*T;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return e[0]=(a*E-l*R+c*v)*L,e[1]=(s*R-n*E-r*v)*L,e[2]=(x*_-m*M+g*w)*L,e[3]=(d*M-u*_-f*w)*L,e[4]=(l*b-o*E-c*C)*L,e[5]=(t*E-s*b+r*C)*L,e[6]=(m*S-p*_-g*A)*L,e[7]=(h*_-d*S+f*A)*L,e[8]=(o*R-a*b+c*T)*L,e[9]=(n*b-t*R-r*T)*L,e[10]=(p*M-x*S+g*y)*L,e[11]=(u*S-h*M-f*y)*L,e[12]=(a*C-o*v-l*T)*L,e[13]=(t*v-n*C+s*T)*L,e[14]=(x*A-p*w-m*y)*L,e[15]=(h*w-u*A+d*y)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,y=l*c,A=l*h,S=l*u,w=n.x,M=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+S)*w,s[2]=(p-A)*w,s[3]=0,s[4]=(f-S)*M,s[5]=(1-(d+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(p+A)*_,s[9]=(m-y)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),l=Us.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ni.copy(this);let c=1/o,h=1/a,u=1/l;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=h,ni.elements[5]*=h,ni.elements[6]*=h,ni.elements[8]*=u,ni.elements[9]*=u,ni.elements[10]*=u,t.setFromRotationMatrix(ni),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Yn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===$s)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Yn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Yn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===$s)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Us=new U,ni=new It,ap=new U(0,0,0),lp=new U(1,1,1),Hi=new U,Co=new U,Nn=new U,iu=new It,su=new bi,Mi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return iu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(iu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return su.setFromEuler(this),this.setFromQuaternion(su,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},cp=0,ru=new U,Fs=new bi,Ri=new It,Ro=new U,yr=new U,hp=new U,up=new bi,ou=new U(1,0,0),au=new U(0,1,0),lu=new U(0,0,1),cu={type:"added"},fp={type:"removed"},Os={type:"childadded",child:null},jl={type:"childremoved",child:null},Ql=!0,ec=!0,Zt=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new Mi,n=new bi,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new It},normalMatrix:{value:new ht}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=Ql,this.matrixWorldAutoUpdate=ec,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.multiply(Fs),this}rotateOnWorldAxis(e,t){return Fs.setFromAxisAngle(e,t),this.quaternion.premultiply(Fs),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(au,e)}rotateZ(e){return this.rotateOnAxis(lu,e)}translateOnAxis(e,t){return ru.copy(e).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(au,e)}translateZ(e){return this.translateOnAxis(lu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ro.copy(e):Ro.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(yr,Ro,this.up):Ri.lookAt(Ro,yr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Fs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cu),Os.child=e,this.dispatchEvent(Os),Os.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fp),jl.child=e,this.dispatchEvent(jl),jl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cu),Os.child=e,this.dispatchEvent(Os),Os.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,hp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,up,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ql=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),ec=e}};Zt.DEFAULT_UP=new U(0,1,0);var j=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},dp={type:"move"},Qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new j,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new j,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new j,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(dp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new j;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},hs={h:0,s:0,l:0};function tc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ot){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,wt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=wt.workingColorSpace){return this.r=e,this.g=t,this.b=n,wt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=wt.workingColorSpace){if(e=tp(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=tc(o,r,e+1/3),this.g=tc(o,r,e),this.b=tc(o,r,e-1/3)}return wt.colorSpaceToWorking(this,s),this}setStyle(e,t=Ot){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ot){let n=bf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ni(e.r),this.g=Ni(e.g),this.b=Ni(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ot){return wt.workingToColorSpace(yn.copy(this),e),Math.round(xt(yn.r*255,0,255))*65536+Math.round(xt(yn.g*255,0,255))*256+Math.round(xt(yn.b*255,0,255))}getHexString(e=Ot){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=wt.workingColorSpace){wt.workingToColorSpace(yn.copy(this),t);let n=yn.r,s=yn.g,r=yn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=wt.workingColorSpace){return wt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Ot){wt.workingToColorSpace(yn.copy(this),e);let t=yn.r,n=yn.g,s=yn.b;return e!==Ot?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ii),this.setHSL(ii.h+e,ii.s+t,ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ii),e.getHSL(hs),ii.s===0&&(ii.h=hs.h),hs.s===0&&(hs.h=ii.h);let n=Yl(ii.h,hs.h,t),s=Yl(ii.s,hs.s,t),r=Yl(ii.l,hs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Ee;Ee.NAMES=bf;var Ur=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Yi=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new U,Pi=new U,nc=new U,Ii=new U,Bs=new U,zs=new U,hu=new U,ic=new U,sc=new U,rc=new U,oc=new Ht,ac=new Ht,lc=new Ht,Fr=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Pi.subVectors(n,t),nc.subVectors(e,t);let o=si.dot(si),a=si.dot(Pi),l=si.dot(nc),c=Pi.dot(Pi),h=Pi.dot(nc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ii)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ii.x),l.addScaledVector(o,Ii.y),l.addScaledVector(a,Ii.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return oc.setScalar(0),ac.setScalar(0),lc.setScalar(0),oc.fromBufferAttribute(e,t),ac.fromBufferAttribute(e,n),lc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(oc,r.x),o.addScaledVector(ac,r.y),o.addScaledVector(lc,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Pi.subVectors(e,t),si.cross(Pi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),si.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Bs.subVectors(s,n),zs.subVectors(r,n),ic.subVectors(e,n);let l=Bs.dot(ic),c=zs.dot(ic);if(l<=0&&c<=0)return t.copy(n);sc.subVectors(e,s);let h=Bs.dot(sc),u=zs.dot(sc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Bs,o);rc.subVectors(e,r);let f=Bs.dot(rc),p=zs.dot(rc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(zs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return hu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(hu,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Bs,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(br),Io.subVectors(this.max,br),Gs.subVectors(e.a,br),ks.subVectors(e.b,br),Vs.subVectors(e.c,br),!cc(pp,Gs,ks,Vs,Io)))return!1;Wi.subVectors(ks,Gs),Xi.subVectors(Vs,ks),us.subVectors(Gs,Vs);let t=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-us.z,us.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,us.z,0,-us.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-us.y,us.x,0];return cc(t,Gs,ks,Vs,Io)?(Lo.crossVectors(Wi,Xi),t=[Lo.x,Lo.y,Lo.z],cc(t,Gs,ks,Vs,Io)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],ri=new U,Po=new Jn,Gs=new U,ks=new U,Vs=new U,Wi=new U,Xi=new U,us=new U,br=new U,Io=new U,Lo=new U,fs=new U,pp=[1,0,0,0,1,0,0,0,1];function cc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var on=new U,Do=new ae,mp=0,En=class extends yi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:mp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=e!==void 0?nh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Do.fromBufferAttribute(this,t),Do.applyMatrix3(e),this.setXY(t,Do.x,Do.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix3(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ip(e,this.array)}};var Or=class extends En{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Br=class extends En{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var je=class extends En{constructor(e,t,n){super(new Float32Array(e),t,n)}},gp=new Jn,Mr=new U,hc=new U,Ui=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Mr.subVectors(e,this.center);let t=Mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Mr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(hc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Mr.copy(e.center).add(hc)),this.expandByPoint(Mr.copy(e.center).sub(hc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xp=0,qn=new It,uc=new Zt,Hs=new U,Un=new Jn,Sr=new Jn,mi=new U,No=new U,Uo=new U,Wt=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jd(e)?Br:Or)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new je(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(No.addVectors(this.boundingBox.min,Un.min),Uo.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(No),this.boundingBox.expandByPoint(Uo)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ui);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Sr.setFromBufferAttribute(a),this.morphTargetsRelative?(No.addVectors(Un.min,Sr.min),Uo.addVectors(Un.max,Sr.max),Un.expandByPoint(No),Un.expandByPoint(Uo)):(Un.expandByPoint(Sr.min),Un.expandByPoint(Sr.max))}Un.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)mi.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(mi));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mi.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),mi.add(Hs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new En(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new U,l[C]=new U;let h=new U,u=new U,d=new U,f=new ae,p=new ae,x=new ae,m=new U,g=new U;function y(C,b,v){c[C]=c[b]=c[v]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,b),d.fromBufferAttribute(n,v),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),x.fromBufferAttribute(r,v),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[C].add(m),a[b].add(m),a[v].add(m),l[C].add(g),l[b].add(g),l[v].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,b=A.length;C<b;++C){let v=A[C],R=v.start,E=v.count;for(let D=R,L=Math.min(e.count,R+E);D<L;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new U,w=new U,M=new U,_=new U;function T(C){M.fromBufferAttribute(s,C),_.copy(M);let b=a[C];S.copy(b),S.sub(M.multiplyScalar(M.dot(b))).normalize(),S.lengthSq()===0&&(Math.abs(_.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(_,S).normalize()),w.crossVectors(_,b);let R=w.dot(l[C])<0?-1:1;o.setXYZW(C,S.x,S.y,S.z,R)}for(let C=0,b=n.count;C<b;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new En(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mi.fromBufferAttribute(e,t),mi.normalize(),e.setXYZ(t,mi.x,mi.y,mi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new En(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fc=new U,_p=new U,vp=new ht,oi=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=fc.subVectors(n,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(fc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vp.getNormalMatrix(e),s=this.coplanarPoint(fc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},yp=0,ai=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yp++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=or,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nc,this.blendDst=Uc,this.blendEquation=As,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ra,this.stencilZFail=ra,this.stencilZPass=ra,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new U,dc=new U,Fo=new U,Oo=new U,zr=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){dc.copy(e).add(t).multiplyScalar(.5),Fo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(dc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Fo),a=Oo.dot(this.direction),l=-Oo.dot(Fo),c=Oo.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(dc).addScaledVector(Fo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let n=Di.dot(this.direction),s=Di.dot(Di)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,A=n.z-o.z,S=Math.abs(l),w=Math.abs(c),M=Math.abs(h),_,T,C,b,v,R,E,D,L,F,B,H;if(S>=w&&S>=M?(C=l,R=u,L=p,H=g,l>=0?(_=c,T=h,b=d,v=f,E=x,D=m,F=y,B=A):(_=h,T=c,b=f,v=d,E=m,D=x,F=A,B=y)):w>=M?(C=c,R=d,L=x,H=y,c>=0?(_=h,T=l,b=f,v=u,E=m,D=p,F=A,B=g):(_=l,T=h,b=u,v=f,E=p,D=m,F=g,B=A)):(C=h,R=f,L=m,H=A,h>=0?(_=l,T=c,b=u,v=d,E=p,D=x,F=g,B=y):(_=c,T=l,b=d,v=u,E=x,D=p,F=y,B=g)),C===0)return null;let G=_/C,W=T/C,ie=1/C,ge=b-G*R,De=v-W*R,$=E-G*L,me=D-W*L,Oe=F-G*H,ye=B-W*H,ue=Oe*me-ye*$,Ke=ge*ye-De*Oe,at=$*De-me*ge;if(s){if(ue<0||Ke<0||at<0)return null}else if((ue<0||Ke<0||at<0)&&(ue>0||Ke>0||at>0))return null;let Ve=ue+Ke+at;if(Ve===0)return null;let dt=ie*(ue*R+Ke*L+at*H);return(Ve>0?dt<0:dt>0)?null:this.at(dt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ai{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ha,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},uu=new It,ds=new zr,Bo=new Ui,fu=new U,zo=new U,Go=new U,ko=new U,du=new U,pu=new U,mu=new U,Vo=new ae,Ho=new ae,Wo=new ae,pc=new Ht,Xo=new Ht,gu=new U,qo=new U,ot=class extends Zt{constructor(e=new Wt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){Xo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(pc.fromBufferAttribute(o[c],t),a?Xo.addScaledVector(pc,u):Xo.addScaledVector(pc.sub(n),u))}n.add(Xo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(Bo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(Bo,fu)===null||ds.origin.distanceToSquared(fu)>(e.far-e.near)**2))&&(uu.copy(r).invert(),ds.copy(e.ray).applyMatrix4(uu),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,w=A;S<w;S+=3){let M=a.getX(S),_=a.getX(S+1),T=a.getX(S+2);s=Yo(this,g,e,n,c,h,u,M,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),A=a.getX(m+1),S=a.getX(m+2);s=Yo(this,o,e,n,c,h,u,y,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],y=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let S=y,w=A;S<w;S+=3){let M=S,_=S+1,T=S+2;s=Yo(this,g,e,n,c,h,u,M,_,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let y=m,A=m+1,S=m+2;s=Yo(this,o,e,n,c,h,u,y,A,S),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function bp(i,e,t,n,s,r,o,a){let l;if(e.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Qi,a),l===null)return null;qo.copy(a),qo.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(qo);return c<t.near||c>t.far?null:{distance:c,point:qo.clone(),object:i}}function Yo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,zo),i.getVertexAttribute("position",l,Go),i.getVertexAttribute("position",c,ko);let h=bp(i,e,t,n,zo,Go,ko,gu);if(h){let u=new U;Fr.getBarycoord(gu,zo,Go,ko,u),s&&(i.getVertexAttribute("uv",a,Vo),i.getVertexAttribute("uv",l,Ho),i.getVertexAttribute("uv",c,Wo),h.uv=new ae().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),r&&(i.getVertexAttribute("uv1",a,Vo),i.getVertexAttribute("uv1",l,Ho),i.getVertexAttribute("uv1",c,Wo),h.uv1=new ae().addScaledVector(Vo,u.x).addScaledVector(Ho,u.y).addScaledVector(Wo,u.z)),o&&(i.getVertexAttribute("normal",a,du),i.getVertexAttribute("normal",l,pu),i.getVertexAttribute("normal",c,mu),h.normal=new U().addScaledVector(du,u.x).addScaledVector(pu,u.y).addScaledVector(mu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new U,materialIndex:0};Fr.getNormal(zo,Go,ko,d.normal),h.face=d,h.barycoord=u}return h}var gs=class extends Rn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Vt,h=Vt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gr=class extends En{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ws=new It,xu=new It,Zo=[],_u=new Jn,Mp=new It,Tr=new ot,wr=new Ui,Fn=class extends ot{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Gr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Mp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),_u.copy(e.boundingBox).applyMatrix4(Ws),this.boundingBox.union(_u)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ui),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ws),wr.copy(e.boundingSphere).applyMatrix4(Ws),this.boundingSphere.union(wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Tr.geometry=this.geometry,Tr.material=this.material,Tr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wr.copy(this.boundingSphere),wr.applyMatrix4(n),e.ray.intersectsSphere(wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ws),xu.multiplyMatrices(n,Ws),Tr.matrixWorld=xu,Tr.raycast(e,Zo);for(let o=0,a=Zo.length;o<a;o++){let l=Zo[o];l.instanceId=r,l.object=this,t.push(l)}Zo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Gr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new gs(new Float32Array(s*this.count),s,this.count,Za,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ps=new Ui,Sp=new ae(.5,.5),Jo=new U,Zi=class{constructor(e=new oi,t=new oi,n=new oi,s=new oi,r=new oi,o=new oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Yn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],y=r[12],A=r[13],S=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-y).normalize(),s[1].setComponents(c+o,f+h,g+p,w+y).normalize(),s[2].setComponents(c+a,f+u,g+x,w+A).normalize(),s[3].setComponents(c-a,f-u,g-x,w-A).normalize(),n)s[4].setComponents(l,d,m,S).normalize(),s[5].setComponents(c-l,f-d,g-m,w-S).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-S).normalize(),t===Yn)s[5].setComponents(c+l,f+d,g+m,w+S).normalize();else if(t===$s)s[5].setComponents(l,d,m,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=Sp.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Jo.x=s.normal.x>0?e.max.x:e.min.x,Jo.y=s.normal.y>0?e.max.y:e.min.y,Jo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Jo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},vu=new It,va=class i{constructor(){this.coordinateSystem=Yn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];vu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(vu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Zi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var kr=class extends ai{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ya=new U,ba=new U,yu=new It,Ar=new zr,$o=new Ui,mc=new U,bu=new U,Ma=class extends Zt{constructor(e=new Wt,t=new kr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ya.fromBufferAttribute(t,s-1),ba.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ya.distanceTo(ba);e.setAttribute("lineDistance",new je(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$o.copy(n.boundingSphere),$o.applyMatrix4(s),$o.radius+=r,e.ray.intersectsSphere($o)===!1)return;yu.copy(s).invert(),Ar.copy(e.ray).applyMatrix4(yu);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),y=h.getX(x+1),A=Ko(this,e,Ar,l,g,y,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=Ko(this,e,Ar,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=Ko(this,e,Ar,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ko(this,e,Ar,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ko(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(ya.fromBufferAttribute(a,s),ba.fromBufferAttribute(a,r),t.distanceSqToSegment(ya,ba,mc,bu)>n)return;mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mc);if(!(c<e.near||c>e.far))return{distance:c,point:bu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Mu=new U,Su=new U,Sa=class extends Ma{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Mu.fromBufferAttribute(t,s),Su.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Mu.distanceTo(Su);e.setAttribute("lineDistance",new je(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Vr=class extends Rn{constructor(e=[],t=Oi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pn=class extends Rn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var li=class extends Rn{constructor(e,t,n=Gn,s,r,o,a=Vt,l=Vt,c,h=vi,u=1){if(h!==vi&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Hr=class extends li{constructor(e,t=Gn,n=Oi,s,r,o=Vt,a=Vt,l,c=vi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ft=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function p(x,m,g,y,A,S,w,M,_,T,C){let b=S/_,v=w/T,R=S/2,E=w/2,D=M/2,L=_+1,F=T+1,B=0,H=0,G=new U;for(let W=0;W<F;W++){let ie=W*v-E;for(let ge=0;ge<L;ge++){let De=ge*b-R;G[x]=De*y,G[m]=ie*A,G[g]=D,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(ge/_),u.push(1-W/T),B+=1}}for(let W=0;W<T;W++)for(let ie=0;ie<_;ie++){let ge=d+ie+L*W,De=d+ie+L*(W+1),$=d+(ie+1)+L*(W+1),me=d+(ie+1)+L*W;l.push(ge,De,me),l.push(De,$,me),H+=6}a.addGroup(f,H,C),f+=H,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Kt=class i extends Wt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,m=new U,g=new U;for(let y=0;y<=p;y++){let A=0,S=0,w=0,M=0;if(y<=n){let C=y/n,b=C*Math.PI/2;S=-h-e*Math.cos(b),w=e*Math.sin(b),M=-e*Math.cos(b),A=C*u}else if(y<=n+r){let C=(y-n)/r;S=-h+C*t,w=e,M=0,A=u+C*d}else{let C=(y-n-r)/n,b=C*Math.PI/2;S=h+e*Math.sin(b),w=e*Math.cos(b),M=e*Math.sin(b),A=u+d+C*u}let _=Math.max(0,Math.min(1,A/f)),T=0;y===0?T=-.5/s:y===p&&(T=.5/s);for(let C=0;C<=s;C++){let b=C/s,v=b*Math.PI*2,R=Math.sin(v),E=Math.cos(v);g.x=-w*E,g.y=S,g.z=w*R,a.push(g.x,g.y,g.z),m.set(-w*E,M,w*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+T,_)}if(y>0){let C=(y-1)*x;for(let b=0;b<s;b++){let v=C+b,R=C+b+1,E=y*x+b,D=y*x+b+1;o.push(v,R,E),o.push(R,D,E)}}}this.setIndex(o),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},xs=class i extends Wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new U,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(a,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Qe=class i extends Wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;y(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function y(){let S=new U,w=new U,M=0,_=(t-e)/n;for(let T=0;T<=r;T++){let C=[],b=T/r,v=b*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,D=E*l+a,L=Math.sin(D),F=Math.cos(D);w.x=v*L,w.y=-b*n+m,w.z=v*F,u.push(w.x,w.y,w.z),S.set(L,_,F).normalize(),d.push(S.x,S.y,S.z),f.push(E,1-b),C.push(p++)}x.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let b=x[C][T],v=x[C+1][T],R=x[C+1][T+1],E=x[C][T+1];(e>0||C!==0)&&(h.push(b,v,E),M+=3),(t>0||C!==r-1)&&(h.push(v,R,E),M+=3)}c.addGroup(g,M,0),g+=M}function A(S){let w=p,M=new ae,_=new U,T=0,C=S===!0?e:t,b=S===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),p++;let v=p;for(let R=0;R<=s;R++){let D=R/s*l+a,L=Math.cos(D),F=Math.sin(D);_.x=C*F,_.y=m*b,_.z=C*L,u.push(_.x,_.y,_.z),d.push(0,b,0),M.x=L*.5+.5,M.y=F*.5*b+.5,f.push(M.x,M.y),p++}for(let R=0;R<s;R++){let E=w+R,D=v+R;S===!0?h.push(D,D+1,E):h.push(D+1,D,E),T+=3}c.addGroup(g,T,S===!0?1:2),g+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Lt=class i extends Qe{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xr=class i extends Wt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new je(r,3)),this.setAttribute("normal",new je(r.slice(),3)),this.setAttribute("uv",new je(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let A=new U,S=new U,w=new U;for(let M=0;M<t.length;M+=3)f(t[M+0],A),f(t[M+1],S),f(t[M+2],w),l(A,S,w,y)}function l(y,A,S,w){let M=w+1,_=[];for(let T=0;T<=M;T++){_[T]=[];let C=y.clone().lerp(S,T/M),b=A.clone().lerp(S,T/M),v=M-T;for(let R=0;R<=v;R++)R===0&&T===M?_[T][R]=C:_[T][R]=C.clone().lerp(b,R/v)}for(let T=0;T<M;T++)for(let C=0;C<2*(M-T)-1;C++){let b=Math.floor(C/2);C%2===0?(d(_[T][b+1]),d(_[T+1][b]),d(_[T][b])):(d(_[T][b+1]),d(_[T+1][b+1]),d(_[T+1][b]))}}function c(y){let A=new U;for(let S=0;S<r.length;S+=3)A.x=r[S+0],A.y=r[S+1],A.z=r[S+2],A.normalize().multiplyScalar(y),r[S+0]=A.x,r[S+1]=A.y,r[S+2]=A.z}function h(){let y=new U;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let S=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(S,1-w)}p(),u()}function u(){for(let y=0;y<o.length;y+=6){let A=o[y+0],S=o[y+2],w=o[y+4],M=Math.max(A,S,w),_=Math.min(A,S,w);M>.9&&_<.1&&(A<.2&&(o[y+0]+=1),S<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,A){let S=y*3;A.x=e[S+0],A.y=e[S+1],A.z=e[S+2]}function p(){let y=new U,A=new U,S=new U,w=new U,M=new ae,_=new ae,T=new ae;for(let C=0,b=0;C<r.length;C+=9,b+=6){y.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),S.set(r[C+6],r[C+7],r[C+8]),M.set(o[b+0],o[b+1]),_.set(o[b+2],o[b+3]),T.set(o[b+4],o[b+5]),w.copy(y).add(A).add(S).divideScalar(3);let v=m(w);x(M,b+0,y,v),x(_,b+2,A,v),x(T,b+4,S,v)}}function x(y,A,S,w){w<0&&y.x===1&&(o[A]=y.x-1),S.x===0&&S.z===0&&(o[A]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},qr=class i extends Xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var On=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,s=[],r=[],o=[],a=new U,l=new It;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},er=class extends On{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ta=class extends er{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Tu=new U,wu=new U,gc=new ih,xc=new ih,_c=new ih,Mn=class extends On{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new U){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Tu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Tu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),gc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),xc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),_c.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(gc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),xc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),_c.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(gc.calc(l),xc.calc(l),_c.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new U().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Au(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Tp(i,e){let t=1-i;return t*t*e}function wp(i,e){return 2*(1-i)*i*e}function Ap(i,e){return i*i*e}function Cr(i,e,t,n){return Tp(i,e)+wp(i,t)+Ap(i,n)}function Ep(i,e){let t=1-i;return t*t*t*e}function Cp(i,e){let t=1-i;return 3*t*t*i*e}function Rp(i,e){return 3*(1-i)*i*i*e}function Pp(i,e){return i*i*i*e}function Rr(i,e,t,n,s){return Ep(i,e)+Cp(i,t)+Rp(i,n)+Pp(i,s)}var Yr=class extends On{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends On{constructor(e=new U,t=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Rr(e,s.x,r.x,o.x,a.x),Rr(e,s.y,r.y,o.y,a.y),Rr(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zr=class extends On{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends On{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jr=class extends On{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fi=class extends On{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(e,s.x,r.x,o.x),Cr(e,s.y,r.y,o.y),Cr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ci=class extends On{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Au(a,l.x,c.x,h.x,u.x),Au(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:Ta,CatmullRomCurve3:Mn,CubicBezierCurve:Yr,CubicBezierCurve3:wa,EllipseCurve:er,LineCurve:Zr,LineCurve3:Aa,QuadraticBezierCurve:Jr,QuadraticBezierCurve3:Fi,SplineCurve:ci}),Ca=class extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Ea[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_s=class extends Ca{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zr(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Jr(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Yr(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ci(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new er(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},en=class extends _s{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _s().fromJSON(s))}return this}};function Ip(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Mf(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=Fp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return $r(r,o,t,a,l,c,0),o}function Mf(i,e,t,n,s){let r;if(s===Yp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Eu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Eu(o/n|0,i[o],i[o+1],r);return r&&tr(r,r.next)&&(jr(r),r=r.next),r}function vs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||$t(t.prev,t,t.next)===0)){if(jr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Dp(i,n,s,r):Lp(i)){e.push(l.i,i.i,c.i),jr(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Np(vs(i),e),$r(i,e,t,n,s,r,2)):o===2&&Up(i,e,t,n,s,r):$r(vs(i),e,t,n,s,r,1);break}}}function Lp(i){let e=i.prev,t=i,n=i.next;if($t(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Er(s,a,r,l,o,c,p.x,p.y)&&$t(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Dp(i,e,t,n){let s=i.prev,r=i,o=i.next;if($t(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Tc(f,p,e,t,n),y=Tc(x,m,e,t,n),A=i.prevZ,S=i.nextZ;for(;A&&A.z>=g&&S&&S.z<=y;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Er(a,h,l,u,c,d,A.x,A.y)&&$t(A.prev,A,A.next)>=0||(A=A.prevZ,S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Er(a,h,l,u,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Er(a,h,l,u,c,d,A.x,A.y)&&$t(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;S&&S.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=p&&S.y<=m&&S!==s&&S!==o&&Er(a,h,l,u,c,d,S.x,S.y)&&$t(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Np(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&Tf(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),jr(t),jr(t.next),t=i=s),t=t.next}while(t!==i);return vs(t)}function Up(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Wp(o,a)){let l=wf(o,a);o=vs(o,o.next),l=vs(l,l.next),$r(o,e,t,n,s,r,0),$r(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Fp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=Mf(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Hp(c))}s.sort(Op);for(let r=0;r<s.length;r++)t=Bp(s[r],t);return t}function Op(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Bp(i,e){let t=zp(i,e);if(!t)return e;let n=wf(t,i);return vs(n,n.next),vs(t,t.next)}function zp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Sf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Gp(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Gp(i,e){return $t(i.prev,i,e.prev)<0&&$t(e.next,i,i.next)<0}function kp(i,e,t,n){let s=i;do s.z===0&&(s.z=Tc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Tc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Sf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Er(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Sf(i,e,t,n,s,r,o,a)}function Wp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Xp(i,e)&&(Kr(i,e)&&Kr(e,i)&&qp(i,e)&&($t(i.prev,i,e.prev)||$t(i,e.prev,e))||tr(i,e)&&$t(i.prev,i,i.next)>0&&$t(e.prev,e,e.next)>0)}function $t(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function Tf(i,e,t,n){let s=Qo($t(i,e,t)),r=Qo($t(i,e,n)),o=Qo($t(t,n,i)),a=Qo($t(t,n,e));return!!(s!==r&&o!==a||s===0&&jo(i,t,e)||r===0&&jo(i,n,e)||o===0&&jo(t,i,n)||a===0&&jo(t,e,n))}function jo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Qo(i){return i>0?1:i<0?-1:0}function Xp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Tf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return $t(i.prev,i,i.next)<0?$t(i,e,i.next)>=0&&$t(i,i.prev,e)>=0:$t(i,e,i.prev)<0||$t(i,i.next,e)<0}function qp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function wf(i,e){let t=wc(i.i,i.x,i.y),n=wc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Eu(i,e,t,n){let s=wc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function jr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Yp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ac=class{static triangulate(e,t,n=2){return Ip(e,t,n)}},_i=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Cu(e),Ru(n,e);let o=e.length;t.forEach(Cu);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Ru(n,t[l]);let a=Ac.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Cu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Ru(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ji=class i extends Wt{constructor(e=new en([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Zp,A,S=!1,w,M,_,T;if(g){A=g.getSpacedPoints(h),S=!0,d=!1;let le=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,le),M=new U,_=new U,T=new U}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),b=C.shape,v=C.holes;!_i.isClockWise(b)&&(b=b.reverse());for(let le=0,be=v.length;le<be;le++){let xe=v[le];_i.isClockWise(xe)&&(v[le]=xe.reverse())}function E(le){let xe=10000000000000001e-36,ke=le[0];for(let we=1;we<=le.length;we++){let ct=we%le.length,Ze=le[ct],pt=Ze.x-ke.x,vt=Ze.y-ke.y,Ct=pt*pt+vt*vt,V=Math.max(Math.abs(Ze.x),Math.abs(Ze.y),Math.abs(ke.x),Math.abs(ke.y)),Q=xe*V*V;if(Ct<=Q){le.splice(ct,1),we--;continue}ke=Ze}}E(b),v.forEach(E);let D=v.length,L=b;for(let le=0;le<D;le++){let be=v[le];b=b.concat(be)}function F(le,be,xe){return be||st("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(be,xe)}let B=b.length;function H(le,be,xe){let ke,we,ct,Ze=le.x-be.x,pt=le.y-be.y,vt=xe.x-le.x,Ct=xe.y-le.y,V=Ze*Ze+pt*pt,Q=Ze*Ct-pt*vt;if(Math.abs(Q)>Number.EPSILON){let K=Math.sqrt(V),oe=Math.sqrt(vt*vt+Ct*Ct),Z=be.x-pt/K,Ge=be.y+Ze/K,Ae=xe.x-Ct/oe,Ne=xe.y+vt/oe,N=((Ae-Z)*Ct-(Ne-Ge)*vt)/(Ze*Ct-pt*vt);ke=Z+Ze*N-le.x,we=Ge+pt*N-le.y;let P=ke*ke+we*we;if(P<=2)return new ae(ke,we);ct=Math.sqrt(P/2)}else{let K=!1;Ze>Number.EPSILON?vt>Number.EPSILON&&(K=!0):Ze<-Number.EPSILON?vt<-Number.EPSILON&&(K=!0):Math.sign(pt)===Math.sign(Ct)&&(K=!0),K?(ke=-pt,we=Ze,ct=Math.sqrt(V)):(ke=Ze,we=pt,ct=Math.sqrt(V/2))}return new ae(ke/ct,we/ct)}let G=[];for(let le=0,be=L.length,xe=be-1,ke=le+1;le<be;le++,xe++,ke++)xe===be&&(xe=0),ke===be&&(ke=0),G[le]=H(L[le],L[xe],L[ke]);let W=[],ie,ge=G.concat();for(let le=0,be=D;le<be;le++){let xe=v[le];ie=[];for(let ke=0,we=xe.length,ct=we-1,Ze=ke+1;ke<we;ke++,ct++,Ze++)ct===we&&(ct=0),Ze===we&&(Ze=0),ie[ke]=H(xe[ke],xe[ct],xe[Ze]);W.push(ie),ge=ge.concat(ie)}let De;if(m===0)De=_i.triangulateShape(L,v);else{let le=[],be=[];for(let xe=0;xe<m;xe++){let ke=xe/m,we=f*Math.cos(ke*Math.PI/2),ct=p*Math.sin(ke*Math.PI/2)+x;for(let Ze=0,pt=L.length;Ze<pt;Ze++){let vt=F(L[Ze],G[Ze],ct);Ke(vt.x,vt.y,-we),ke===0&&le.push(vt)}for(let Ze=0,pt=D;Ze<pt;Ze++){let vt=v[Ze];ie=W[Ze];let Ct=[];for(let V=0,Q=vt.length;V<Q;V++){let K=F(vt[V],ie[V],ct);Ke(K.x,K.y,-we),ke===0&&Ct.push(K)}ke===0&&be.push(Ct)}}De=_i.triangulateShape(le,be)}let $=De.length,me=p+x;for(let le=0;le<B;le++){let be=d?F(b[le],ge[le],me):b[le];S?(_.copy(w.normals[0]).multiplyScalar(be.x),M.copy(w.binormals[0]).multiplyScalar(be.y),T.copy(A[0]).add(_).add(M),Ke(T.x,T.y,T.z)):Ke(be.x,be.y,0)}for(let le=1;le<=h;le++)for(let be=0;be<B;be++){let xe=d?F(b[be],ge[be],me):b[be];S?(_.copy(w.normals[le]).multiplyScalar(xe.x),M.copy(w.binormals[le]).multiplyScalar(xe.y),T.copy(A[le]).add(_).add(M),Ke(T.x,T.y,T.z)):Ke(xe.x,xe.y,u/h*le)}for(let le=m-1;le>=0;le--){let be=le/m,xe=f*Math.cos(be*Math.PI/2),ke=p*Math.sin(be*Math.PI/2)+x;for(let we=0,ct=L.length;we<ct;we++){let Ze=F(L[we],G[we],ke);Ke(Ze.x,Ze.y,u+xe)}for(let we=0,ct=v.length;we<ct;we++){let Ze=v[we];ie=W[we];for(let pt=0,vt=Ze.length;pt<vt;pt++){let Ct=F(Ze[pt],ie[pt],ke);S?Ke(Ct.x,Ct.y+A[h-1].y,A[h-1].x+xe):Ke(Ct.x,Ct.y,u+xe)}}}Oe(),ye();function Oe(){let le=s.length/3;if(d){let be=0,xe=B*be;for(let ke=0;ke<$;ke++){let we=De[ke];at(we[2]+xe,we[1]+xe,we[0]+xe)}be=h+m*2,xe=B*be;for(let ke=0;ke<$;ke++){let we=De[ke];at(we[0]+xe,we[1]+xe,we[2]+xe)}}else{for(let be=0;be<$;be++){let xe=De[be];at(xe[2],xe[1],xe[0])}for(let be=0;be<$;be++){let xe=De[be];at(xe[0]+B*h,xe[1]+B*h,xe[2]+B*h)}}n.addGroup(le,s.length/3-le,0)}function ye(){let le=s.length/3,be=0;ue(L,be),be+=L.length;for(let xe=0,ke=v.length;xe<ke;xe++){let we=v[xe];ue(we,be),be+=we.length}n.addGroup(le,s.length/3-le,1)}function ue(le,be){let xe=le.length;for(;--xe>=0;){let ke=xe,we=xe-1;we<0&&(we=le.length-1);for(let ct=0,Ze=h+m*2;ct<Ze;ct++){let pt=B*ct,vt=B*(ct+1),Ct=be+ke+pt,V=be+we+pt,Q=be+we+vt,K=be+ke+vt;Ve(Ct,V,Q,K)}}}function Ke(le,be,xe){l.push(le),l.push(be),l.push(xe)}function at(le,be,xe){dt(le),dt(be),dt(xe);let ke=s.length/3,we=y.generateTopUV(n,s,ke-3,ke-2,ke-1);Mt(we[0]),Mt(we[1]),Mt(we[2])}function Ve(le,be,xe,ke){dt(le),dt(be),dt(ke),dt(be),dt(xe),dt(ke);let we=s.length/3,ct=y.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);Mt(ct[0]),Mt(ct[1]),Mt(ct[3]),Mt(ct[1]),Mt(ct[2]),Mt(ct[3])}function dt(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function Mt(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Jp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ea[s.type]().fromJSON(s)),new i(n,e.options)}},Zp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(d,1-p),new ae(x,1-g)]:[new ae(a,1-l),new ae(h,1-u),new ae(f,1-p),new ae(m,1-g)]}};function Jp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nn=class i extends Xr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},jt=class i extends Wt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new U,d=new ae,f=new U,p=new U,x=new U,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let y=0;y<=t;y++){let A=n+y*h*s,S=Math.sin(A),w=Math.cos(A);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*S,u.y=e[M].y,u.z=e[M].x*w,o.push(u.x,u.y,u.z),d.x=y/t,d.y=M/(e.length-1),a.push(d.x,d.y);let _=l[3*M+0]*S,T=l[3*M+1],C=l[3*M+0]*w;c.push(_,T,C)}}for(let y=0;y<t;y++)for(let A=0;A<e.length-1;A++){let S=A+y*e.length,w=S,M=S+e.length,_=S+e.length+1,T=S+1;r.push(w,M,T),r.push(_,T,M)}this.setIndex(r),this.setAttribute("position",new je(o,3)),this.setAttribute("uv",new je(a,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Gt=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let y=g*d-o;for(let A=0;A<c;A++){let S=A*u-r;p.push(S,-y,0),x.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let A=y+c*g,S=y+c*(g+1),w=y+1+c*(g+1),M=y+1+c*g;f.push(A,S,M),f.push(S,w,M)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ys=class i extends Wt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new U,p=new ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let y=g+m,A=y,S=y+n+1,w=y+n+2,M=y+1;a.push(A,S,M),a.push(S,w,M)}}this.setIndex(a),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Si=class i extends Wt{constructor(e=new en([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new je(s,3)),this.setAttribute("normal",new je(r,3)),this.setAttribute("uv",new je(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;_i.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];_i.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=_i.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];f=f.concat(y)}for(let m=0,g=f.length;m<g;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],A=y[0]+u,S=y[1]+u,w=y[2]+u;n.push(A,S,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return $p(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function $p(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Me=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new U,d=new U,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let y=[],A=g/n,S=o+A*a,w=e*Math.cos(S),M=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let T=0;T<=t;T++){let C=T/t,b=s+C*r;u.x=-M*Math.cos(b),u.y=w,u.z=M*Math.sin(b),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-A),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let A=h[g][y+1],S=h[g][y],w=h[g+1][y],M=h[g+1][y+1];(g!==0||o>0)&&f.push(A,S,M),(g!==n-1||l<Math.PI)&&f.push(S,w,M)}this.setIndex(f),this.setAttribute("position",new je(p,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var yt=class i extends Wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new U,f=new U,p=new U;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let y=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(y),d.y=e*Math.sin(y),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,y=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,S=(s+1)*x+m;l.push(g,y,S),l.push(y,A,S)}this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var mn=class i extends Wt{constructor(e=new Fi(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new ae,h=new U,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(f,2));function x(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),y(),g()}function m(A){h=e.getPointAt(A/t,h);let S=o.normals[A],w=o.binormals[A];for(let M=0;M<=s;M++){let _=M/s*Math.PI*2,T=Math.sin(_),C=-Math.cos(_);l.x=C*S.x+T*w.x,l.y=C*S.y+T*w.y,l.z=C*S.z+T*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let A=1;A<=t;A++)for(let S=1;S<=s;S++){let w=(s+1)*(A-1)+(S-1),M=(s+1)*A+(S-1),_=(s+1)*A+S,T=(s+1)*(A-1)+S;p.push(w,M,T),p.push(M,_,T)}}function y(){for(let A=0;A<=t;A++)for(let S=0;S<=s;S++)c.x=A/t,c.y=S/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Ea[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Pu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Sn(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Pu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function sh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:wt.workingColorSpace}var Af={clone:Rs,merge:Sn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends ai{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new It().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ra=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends ai{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hn=class extends gn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Zn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var nr=class extends ai{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Qr=class extends ai{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Ha,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Pa=class extends ai{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends ai{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Xs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ea(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $i=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},La=class extends $i{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bc,endingEnd:bc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Mc:r=e,a=2*t-n;break;case Sc:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:o=e,l=2*n-t;break;case Sc:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,S=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+y*o[c+w]+A*o[l+w]+S*o[u+w];return r}},Da=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Na=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ua=class extends $i{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,y=u[g],A=u[g+1],S=e*d+p*2,w=h[S],M=h[S+1],_=tm(n,t,y,w,s);r[p]=Ef(_,x,A,M,m)}return r}};function Ef(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function em(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function tm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ef(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=em(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Xs(t,this.TimeBufferType),this.values=Xs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Xs(e.times,Array),values:Xs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ea(e.settings)&&(n.settings={inTangents:Xs(e.settings.inTangents,Array),outTangents:Xs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Na(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Da(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new La(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ua(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case pa:t=this.InterpolantFactoryMethodLinear;break;case sa:t=this.InterpolantFactoryMethodSmooth;break;case yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return pa;case this.InterpolantFactoryMethodSmooth:return sa;case this.InterpolantFactoryMethodBezier:return yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ea(this.settings)&&(Iu(this.settings.inTangents,e),Iu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ea(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&ep(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sa,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,ea(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=pa;var Ki=class extends zn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Pr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Fa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Fa.prototype.ValueTypeName="color";var Oa=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Oa.prototype.ValueTypeName="number";var Ba=class extends $i{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)bi.slerpFlat(r,0,o,c-a,o,c,l);return r}},eo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}};eo.prototype.ValueTypeName="quaternion";eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends zn{constructor(e,t,n){super(e,t,n)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Pr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var za=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};za.prototype.ValueTypeName="vector";var Ga=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Ga,ka=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},to=class extends ir{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},vc=new It,Du=new U,Nu=new U,no=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){vc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(vc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===$s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(vc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ta=new U,na=new bi,gi=new U,io=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=Yn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ta,na,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,gi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(ta,na,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ta,na,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new U,Uu=new ae,Fu=new ae,bn=class extends io{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ma*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ql*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ma*2*Math.atan(Math.tan(ql*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ql*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ec=class extends no{constructor(){super(new bn(90,1,.5,500)),this.isPointLightShadow=!0}},bs=class extends ir{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ec}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ms=class extends io{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cc=class extends no{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends ir{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Cc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var qs=-90,Ys=1,sr=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let r=new bn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new bn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new bn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new bn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new bn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===$s)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Va=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var rh="\\[\\]\\.:\\/",nm=new RegExp("["+rh+"]","g"),oh="[^"+rh+"]",im="[^"+rh.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",oh),rm=/(WCOD+)?/.source.replace("WCOD",im),om=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),am=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),lm=new RegExp("^"+sm+rm+om+am+"$"),cm=["material","materials","bones","map"],ia=["__proto__","constructor","prototype"],Rc=class{constructor(e,t,n){let s=n||Yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(e){let t=lm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ia.includes(n)||ia.includes(t.objectIndex)||ia.includes(s)||ia.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Yt.Composite=Rc;Yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Yt.prototype.GetterByBindingType=[Yt.prototype._getValue_direct,Yt.prototype._getValue_array,Yt.prototype._getValue_arrayElement,Yt.prototype._getValue_toArray];Yt.prototype.SetterByBindingTypeAndVersioning=[[Yt.prototype._setValue_direct,Yt.prototype._setValue_direct_setNeedsUpdate,Yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_array,Yt.prototype._setValue_array_setNeedsUpdate,Yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_arrayElement,Yt.prototype._setValue_arrayElement_setNeedsUpdate,Yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Yt.prototype._setValue_fromArray,Yt.prototype._setValue_fromArray_setNeedsUpdate,Yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I_=new Float32Array(1);var Pc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var so=class extends Sa{constructor(e=10,t=10,n=4473924,s=8947848){n=new Ee(n),s=new Ee(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Wt;h.setAttribute("position",new je(l,3)),h.setAttribute("color",new je(c,3));let u=new kr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function ah(i,e,t,n){let s=hm(n);switch(t){case Jc:return i*e;case Za:return i*e/s.components*s.byteLength;case Ja:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case $a:return i*e*2/s.components*s.byteLength;case $c:return i*e*3/s.components*s.byteLength;case hi:return i*e*4/s.components*s.byteLength;case Ka:return i*e*4/s.components*s.byteLength;case lo:case co:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ho:case uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Qa:case tl:return Math.max(i,16)*Math.max(e,8)/4;case ja:case el:return Math.max(i,8)*Math.max(e,8)/2;case nl:case il:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case sl:case fo:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case _l:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ml:case Sl:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wl:case Al:return Math.ceil(i/4)*Math.ceil(e/4)*8;case po:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function hm(i){switch(i){case In:case Xc:return{byteLength:1,components:1};case ar:case qc:case Vn:return{byteLength:2,components:1};case qa:case Ya:return{byteLength:2,components:4};case Gn:case Xa:case kn:return{byteLength:4,components:1};case Yc:case Zc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $f(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function fm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,bm=`#ifdef USE_BATCHING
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
#endif`,Mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Am=`#ifdef USE_IRIDESCENCE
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
#endif`,Em=`#ifdef USE_BUMPMAP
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`vec3 transformedNormal = objectNormal;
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
#endif`,Bm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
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
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qm=`#ifdef USE_GRADIENTMAP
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
}`,e0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,t0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,o0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,a0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,h0=`uniform sampler2D dfgLUT;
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
}`,u0=`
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
#endif`,f0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,b0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,M0=`#if defined( USE_POINTS_UV )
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
#endif`,S0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,w0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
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
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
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
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,B0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K0=`float getShadowMask() {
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
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q0=`#ifdef USE_SKINNING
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
#endif`,eg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,og=`#ifdef USE_TRANSMISSION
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
#endif`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,yg=`#define DISTANCE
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
}`,bg=`#define DISTANCE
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#include <common>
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
}`,Eg=`uniform vec3 diffuse;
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
}`,Cg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Ig=`#define MATCAP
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define NORMAL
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
}`,Ng=`#define PHONG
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
}`,Ug=`#define PHONG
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
}`,Fg=`#define STANDARD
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
}`,Og=`#define STANDARD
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
}`,Bg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Vg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Wg=`uniform float rotation;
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
}`,Xg=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:_m,aomap_fragment:vm,aomap_pars_fragment:ym,batching_pars_vertex:bm,batching_vertex:Mm,begin_vertex:Sm,beginnormal_vertex:Tm,bsdfs:wm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Cm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Om,displacementmap_pars_vertex:Bm,displacementmap_vertex:zm,emissivemap_fragment:Gm,emissivemap_pars_fragment:km,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:Xm,envmap_pars_fragment:qm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:jm,gradientmap_pars_fragment:Qm,lightmap_pars_fragment:e0,lights_lambert_fragment:t0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:o0,lights_phong_fragment:a0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:_0,map_fragment:v0,map_pars_fragment:y0,map_particle_fragment:b0,map_particle_pars_fragment:M0,metalnessmap_fragment:S0,metalnessmap_pars_fragment:T0,morphinstance_vertex:w0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:C0,morphtarget_vertex:R0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:O0,clearcoat_pars_fragment:B0,iridescence_pars_fragment:z0,opaque_fragment:G0,packing:k0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:j0,skinning_pars_vertex:Q0,skinning_vertex:eg,skinnormal_vertex:tg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:og,transmission_pars_fragment:ag,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:_g,depth_frag:vg,distance_vert:yg,distance_frag:bg,equirect_vert:Mg,equirect_frag:Sg,linedashed_vert:Tg,linedashed_frag:wg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Cg,meshlambert_frag:Rg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Og,meshtoon_vert:Bg,meshtoon_frag:zg,points_vert:Gg,points_frag:kg,shadow_vert:Vg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:Xg},xo=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Vr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ft(5,5,5),r=new Bn({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:ws});r.uniforms.tEquirect.value=t;let o=new ot(s,r),a=t.minFilter;return t.minFilter===Es&&(t.minFilter=Cn),new sr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Il=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new sr(1,10,null),this._boxMesh=new ot(new Ft(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Oi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,e,t){return new xo(i,{minFilter:Es,generateMipmaps:e,type:Vn,colorSpace:ms,depthBuffer:t})}function fr(i,e,t){return new Bn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:sn,blending:ws,depthTest:!1,depthWrite:!1})}function Rf(i){return fr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pf(i){return fr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var qg=256,If=256,Yg=512,hh=class{constructor(e){this._cubeMapGenerator=new Il(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Cl(6/r),16),qg),a=Math.min(2*o,If),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Ll(o,!1,!1),n.texture.minFilter=Cn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Zg());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Oi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Cl(s),If),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Zg(){return fr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Be={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Ai={basic:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:Sn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:Sn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:Sn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ee(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:Sn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:Sn([Be.points,Be.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:Sn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:Sn([Be.common,Be.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:Sn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:Sn([Be.sprite,Be.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:Sn([Be.common,Be.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:Sn([Be.lights,Be.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Ai.physical={uniforms:Sn([Ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Rl={r:0,b:0,g:0},Jg=new It,Kf=new ht;Kf.set(-1,0,0,0,1,0,0,0,1);function $g(i,e,t,n,s,r){let o=new Ee(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let M=w.isScene===!0?w.background:null;if(M&&M.isTexture){let _=M.mapping;(_===Oi||_===es||_===oo||_===ao)&&w.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(w):M=e.get(M)}return M}function m(w){let M=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let T=w.backgroundBlurriness;if(_.texture!==M||_.version!==M.pmremVersion||_.blurriness!==T){let C=M.image;if(!(C&&(M.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new hh(i)),_.renderTarget=p.fromTexture(M,T,_.renderTarget),_.texture!==M&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),M.addEventListener("dispose",_.onTextureDispose),_.texture=M),_.version=M.pmremVersion,_.blurriness=T}return _.renderTarget.texture}function g(w){let M=!1,_=x(w);_===null?A(o,a):_&&_.isColor&&(A(_,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,M){let _=x(M);_&&_.isCubeTexture?(c===void 0&&(c=new ot(new Ft(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Rs(Ai.backgroundCube.uniforms),vertexShader:Ai.backgroundCube.vertexShader,fragmentShader:Ai.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(M.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Kf),c.material.toneMapped=wt.getTransfer(_.colorSpace)!==Ut,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ot(new Gt(2,2),new Bn({name:"BackgroundMaterial",uniforms:Rs(Ai.background.uniforms),vertexShader:Ai.background.vertexShader,fragmentShader:Ai.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=wt.getTransfer(_.colorSpace)!==Ut,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,M){w.getRGB(Rl,sh(i)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,r)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,M=1){o.set(w),a=M,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:g,addToRenderList:y,dispose:S}}function Kg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(v,R,E,D,L){let F=!1,B=u(v,D,E,R);r!==B&&(r=B,c(r.object)),F=f(v,D,E,L),F&&p(v,D,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,S(v,R,E,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,R,E,D){let L=D.wireframe===!0,F=n[R.id];F===void 0&&(F={},n[R.id]=F);let B=v.isInstancedMesh===!0?v.id:0,H=F[B];H===void 0&&(H={},F[B]=H);let G=H[E.id];G===void 0&&(G={},H[E.id]=G);let W=G[L];return W===void 0&&(W=d(l()),G[L]=W),W}function d(v){let R=[],E=[],D=[];for(let L=0;L<t;L++)R[L]=0,E[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:D,object:v,attributes:{},index:null}}function f(v,R,E,D){let L=r.attributes,F=R.attributes,B=0,H=E.getAttributes();for(let G in H)if(H[G].location>=0){let ie=L[G],ge=F[G];if(ge===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ge=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ge=v.instanceColor)),ie===void 0||ie.attribute!==ge||ge&&ie.data!==ge.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(v,R,E,D){let L={},F=R.attributes,B=0,H=E.getAttributes();for(let G in H)if(H[G].location>=0){let ie=F[G];ie===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor));let ge={};ge.attribute=ie,ie&&ie.data&&(ge.data=ie.data),L[G]=ge,B++}r.attributes=L,r.attributesNum=B,r.index=D}function x(){let v=r.newAttributes;for(let R=0,E=v.length;R<E;R++)v[R]=0}function m(v){g(v,0)}function g(v,R){let E=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;E[v]=1,D[v]===0&&(i.enableVertexAttribArray(v),D[v]=1),L[v]!==R&&(i.vertexAttribDivisor(v,R),L[v]=R)}function y(){let v=r.newAttributes,R=r.enabledAttributes;for(let E=0,D=R.length;E<D;E++)R[E]!==v[E]&&(i.disableVertexAttribArray(E),R[E]=0)}function A(v,R,E,D,L,F,B){B===!0?i.vertexAttribIPointer(v,R,E,L,F):i.vertexAttribPointer(v,R,E,D,L,F)}function S(v,R,E,D){x();let L=D.attributes,F=E.getAttributes(),B=R.defaultAttributeValues;for(let H in F){let G=F[H];if(G.location>=0){let W=L[H];if(W===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(W=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(W=v.instanceColor)),W!==void 0){let ie=W.normalized,ge=W.itemSize,De=e.get(W);if(De===void 0)continue;let $=De.buffer,me=De.type,Oe=De.bytesPerElement,ye=me===i.INT||me===i.UNSIGNED_INT||W.gpuType===Xa;if(W.isInterleavedBufferAttribute){let ue=W.data,Ke=ue.isInterleavedBuffer===!0?ue.stride:ue.itemSize,at=W.offset;if(ue.isInstancedInterleavedBuffer||ue.isInstancedBufferAttribute){for(let Ve=0;Ve<G.locationSize;Ve++)g(G.location+Ve,ue.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Ve=0;Ve<G.locationSize;Ve++)m(G.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,$);for(let Ve=0;Ve<G.locationSize;Ve++)A(G.location+Ve,ge/G.locationSize,me,ie,Ke*Oe,(at+ge/G.locationSize*Ve)*Oe,ye)}else{if(W.isInstancedBufferAttribute){for(let ue=0;ue<G.locationSize;ue++)g(G.location+ue,W.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ue=0;ue<G.locationSize;ue++)m(G.location+ue);i.bindBuffer(i.ARRAY_BUFFER,$);for(let ue=0;ue<G.locationSize;ue++)A(G.location+ue,ge/G.locationSize,me,ie,ge*Oe,ge/G.locationSize*ue*Oe,ye)}}else if(B!==void 0){let ie=B[H];if(ie!==void 0)switch(ie.length){case 2:i.vertexAttrib2fv(G.location,ie);break;case 3:i.vertexAttrib3fv(G.location,ie);break;case 4:i.vertexAttrib4fv(G.location,ie);break;default:i.vertexAttrib1fv(G.location,ie)}}}}y()}function w(){C();for(let v in n){let R=n[v];for(let E in R){let D=R[E];for(let L in D){let F=D[L];for(let B in F)h(F[B].object),delete F[B];delete D[L]}}delete n[v]}}function M(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let E in R){let D=R[E];for(let L in D){let F=D[L];for(let B in F)h(F[B].object),delete F[B];delete D[L]}}delete n[v.id]}function _(v){for(let R in n){let E=n[R];for(let D in E){let L=E[D];if(L[v.id]===void 0)continue;let F=L[v.id];for(let B in F)h(F[B].object),delete F[B];delete L[v.id]}}}function T(v){for(let R in n){let E=n[R],D=v.isInstancedMesh===!0?v.id:0,L=E[D];if(L!==void 0){for(let F in L){let B=L[F];for(let H in B)h(B[H].object),delete B[H];delete L[F]}delete E[D],Object.keys(E).length===0&&delete n[R]}}}function C(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function jg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==hi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let T=_===Vn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==In&&_!==kn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:S,maxSamples:w,samples:M}}function e1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new oi,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,A=y*4,S=g.clippingState||null;l.value=S,S=h(p,d,A,f);for(let w=0;w!==A;++w)S[w]=t[w];g.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,S=f;A!==x;++A,S+=4)o.copy(u[A]).applyMatrix4(y,a),o.normal.toArray(m,S),m[S+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Lf=256,t1=3,n1=20,jf=256,Qf=16,i1=3,s1=new U,r1=new Ee,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Il(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=s1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(r1));let m=new sr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Lf,Cl(e))}_fromTexture(e,t){e.mapping===Oi||e.mapping===es?this._setSize(e.image.length===0?Lf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ll(e,!1,!1),n=Math.log2(e)-t1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=o1(),this._integrationMaterial=a1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Qf);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-i1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=l1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function o1(){return fr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function a1(){return fr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function l1(){return fr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${n1}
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
	`)}function c1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===oo||f===ao)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new xo(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===oo||f===ao,x=f===Oi||f===es;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return p&&y&&y.height>0||x&&y&&l(y)?(n===null&&(n=new ur(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===oo?d.mapping=Oi:f===ao&&(d.mapping=es),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function h1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Zn("WebGLRenderer: "+n+" extension not supported."),s}}}function u1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,A=m.count>=65535?Br:Or,S=new A(Math.ceil(y/3)*6,1),w=S.array;if(x!==null){let _=x.array;g=x.version;for(let T=0,C=0;T<y;T+=3){let b=_[T+0],v=_[T+1],R=_[T+2];w[C++]=b,w[C++]=v,w[C++]=v,w[C++]=R,w[C++]=R,w[C++]=b}}else{g=m.version;for(let _=0,T=0;_<y;_+=3){let C=_+0,b=_+1,v=_+2;w[T++]=C,w[T++]=b,w[T++]=b,w[T++]=v,w[T++]=v,w[T++]=C}}S.version=g;let M=r.get(p);M&&e.remove(M),r.set(p,S)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function f1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function d1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function p1(i,e,t){let n=new WeakMap,s=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let S=a.attributes.position.count*A,w=1;S>e.maxTextureSize&&(w=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*w*4*u),_=new Dr(M,S,w,u);_.type=kn,_.needsUpdate=!0;let T=A*4;for(let b=0;b<u;b++){let v=m[b],R=g[b],E=y[b],D=S*w*4*b;for(let L=0;L<v.count;L++){let F=L*T;f===!0&&(s.fromBufferAttribute(v,L),M[D+F+0]=s.x,M[D+F+1]=s.y,M[D+F+2]=s.z,M[D+F+3]=0),p===!0&&(s.fromBufferAttribute(R,L),M[D+F+4]=s.x,M[D+F+5]=s.y,M[D+F+6]=s.z,M[D+F+7]=0),x===!0&&(s.fromBufferAttribute(E,L),M[D+F+8]=s.x,M[D+F+9]=s.y,M[D+F+10]=s.z,M[D+F+11]=E.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ae(S,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function m1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var g1={[Fc]:"LINEAR_TONE_MAPPING",[Oc]:"REINHARD_TONE_MAPPING",[Bc]:"CINEON_TONE_MAPPING",[zc]:"ACES_FILMIC_TONE_MAPPING",[kc]:"AGX_TONE_MAPPING",[Vc]:"NEUTRAL_TONE_MAPPING",[Gc]:"CUSTOM_TONE_MAPPING"};function x1(i,e,t,n,s,r){let o=new tn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Wt;h.setAttribute("position",new je([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new je([0,2,0,0,2,0],2));let u=new Ra({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new ot(h,u),f=new Ms(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,A=[],S=!1,w=performance.now();this.setSize=function(M,_){o.setSize(M,_),a!==null&&a.setSize(M,_),l!==null&&l.setSize(M,_);for(let T=0;T<A.length;T++){let C=A[T];C.setSize&&C.setSize(M,_)}},this.setEffects=function(M){A=M,S=A.length>0&&A[0].isRenderPass===!0;let _=o.width,T=o.height;A.length>0&&a===null&&(a=new tn(_,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}),l=new tn(_,T,{type:Vn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(b=>b.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new li(_,T),r===!0&&(c.format=Ti,c.type=Cs)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let b=0;b<A.length;b++){let v=A[b];v.setSize&&v.setSize(_,T),C&&v.needsDepthTexture===!0&&v.setDepthTexture&&v.setDepthTexture(c)}},this.begin=function(M,_){if(m||M.toneMapping===$n&&A.length===0)return!1;if(y=_,_!==null){let T=_.width,C=_.height;(o.width!==T||o.height!==C)&&this.setSize(T,C)}return S===!1&&M.setRenderTarget(o),g=M.toneMapping,M.toneMapping=$n,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=g,m=!0;let _=performance.now(),T=(_-w)/1e3;w=_;let C=o,b=a;for(let v=0;v<A.length;v++){let R=A[v];R.enabled!==!1&&(R.render(M,b,C,T),R.needsSwap!==!1&&(C=b,b=b===a?l:a))}if(p!==M.outputColorSpace||x!==M.toneMapping){p=M.outputColorSpace,x=M.toneMapping,u.defines={},wt.getTransfer(p)===Ut&&(u.defines.SRGB_TRANSFER="");let v=g1[x];v&&(u.defines[v]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,M.setRenderTarget(y),M.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var ed=new Rn,td=new li(1,1),nd=new Hr(1),id=new Dr,sd=new _a,rd=new Vr,Df=[],Nf=[],Uf=new Float32Array(16),Ff=new Float32Array(9),Of=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Df[s];if(r===void 0&&(r=new Float32Array(s),Df[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function un(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function fn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Nl(i,e){let t=Nf[e];t===void 0&&(t=new Int32Array(e),Nf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function _1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2fv(this.addr,e),fn(t,e)}}function y1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(un(t,e))return;i.uniform3fv(this.addr,e),fn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4fv(this.addr,e),fn(t,e)}}function M1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Of.set(n),i.uniformMatrix2fv(this.addr,!1,Of),fn(t,n)}}function S1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Ff.set(n),i.uniformMatrix3fv(this.addr,!1,Ff),fn(t,n)}}function T1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(un(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),fn(t,e)}else{if(un(t,n))return;Uf.set(n),i.uniformMatrix4fv(this.addr,!1,Uf),fn(t,n)}}function w1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2iv(this.addr,e),fn(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3iv(this.addr,e),fn(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4iv(this.addr,e),fn(t,e)}}function R1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(un(t,e))return;i.uniform2uiv(this.addr,e),fn(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(un(t,e))return;i.uniform3uiv(this.addr,e),fn(t,e)}}function L1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(un(t,e))return;i.uniform4uiv(this.addr,e),fn(t,e)}}function Ul(i){return i.version===0&&(i.compareFunction=Qc,i.needsUpdate=!0),i}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ul(td):r=ed,t.setTexture2D(e||r,s)}function N1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||sd,s)}function U1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ul(nd):r=rd,t.setTextureCube(e||r,s)}function F1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||id,s)}function O1(i){switch(i){case 5126:return _1;case 35664:return v1;case 35665:return y1;case 35666:return b1;case 35674:return M1;case 35675:return S1;case 35676:return T1;case 5124:case 35670:return w1;case 35667:case 35671:return A1;case 35668:case 35672:return E1;case 35669:case 35673:return C1;case 5125:return R1;case 36294:return P1;case 36295:return I1;case 36296:return L1;case 35678:case 36198:case 36298:case 36306:case 35682:return D1;case 35679:case 36299:case 36307:return N1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return F1}}function B1(i,e){i.uniform1fv(this.addr,e)}function z1(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function G1(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function k1(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function V1(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H1(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function W1(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function X1(i,e){i.uniform1iv(this.addr,e)}function q1(i,e){i.uniform2iv(this.addr,e)}function Y1(i,e){i.uniform3iv(this.addr,e)}function Z1(i,e){i.uniform4iv(this.addr,e)}function J1(i,e){i.uniform1uiv(this.addr,e)}function $1(i,e){i.uniform2uiv(this.addr,e)}function K1(i,e){i.uniform3uiv(this.addr,e)}function j1(i,e){i.uniform4uiv(this.addr,e)}function Q1(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Ul(td):o=ed;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function ex(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||sd,r[o])}function tx(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Ul(nd):o=rd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function nx(i,e,t){let n=this.cache,s=e.length,r=Nl(t,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||id,r[o])}function ix(i){switch(i){case 5126:return B1;case 35664:return z1;case 35665:return G1;case 35666:return k1;case 35674:return V1;case 35675:return H1;case 35676:return W1;case 5124:case 35670:return X1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return Z1;case 5125:return J1;case 36294:return $1;case 36295:return K1;case 36296:return j1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return ex;case 35680:case 36300:case 36308:case 36293:return tx;case 36289:case 36303:case 36311:case 36292:return nx}}var uh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=O1(t.type)}},fh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ix(t.type)}},dh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},lh=/(\w+)(\])?(\[|\.)?/g;function Bf(i,e){i.seq.push(e),i.map[e.id]=e}function sx(i,e,t){let n=i.name,s=n.length;for(lh.lastIndex=0;;){let r=lh.exec(n),o=lh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Bf(t,c===void 0?new uh(a,i,e):new fh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new dh(a),Bf(t,u)),t=u}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);sx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var rx=37297,ox=0;function ax(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Gf=new ht;function lx(i){wt._getMatrix(Gf,wt.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(wt.getTransfer(i)){case Ir:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function kf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+ax(i.getShaderSource(e),a)}else return r}function cx(i,e){let t=lx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hx={[Fc]:"Linear",[Oc]:"Reinhard",[Bc]:"Cineon",[zc]:"ACESFilmic",[kc]:"AgX",[Vc]:"Neutral",[Gc]:"Custom"};function ux(i,e){let t=hx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pl=new U;function fx(){wt.getLuminanceCoefficients(Pl);let i=Pl.x.toFixed(4),e=Pl.y.toFixed(4),t=Pl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(go).join(`
`)}function px(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function go(i){return i!==""}function Vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Hf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(gx,xx)}function xx(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ph(t)}var _x=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wf(i){return i.replace(_x,vx)}function vx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yx={[Ts]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function bx(i){return yx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mx={[es]:"ENVMAP_MODE_REFRACTION"};function Sx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tx={[Ha]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[of]:"ENVMAP_BLENDING_ADD"};function wx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tx[i.combine]||"ENVMAP_BLENDING_NONE"}function Ax(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Sx(t),u=wx(t),d=dx(t),f=px(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(go).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(go).join(`
`),m.length>0&&(m+=`
`)):(x=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(go).join(`
`),m=[Xf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==$n?"#define TONE_MAPPING":"",t.toneMapping!==$n?_t.tonemapping_pars_fragment:"",t.toneMapping!==$n?ux("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,cx("linearToOutputTexel",t.outputColorSpace),fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(go).join(`
`)),o=ph(o),o=Vf(o,t),o=Hf(o,t),a=ph(a),a=Vf(a,t),a=Hf(a,t),o=Wf(o),a=Wf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,A=g+m+a,S=zf(s,s.VERTEX_SHADER,y),w=zf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,S),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(b){if(i.debug.checkShaderErrors){let v=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(S)||"",E=s.getShaderInfoLog(w)||"",D=v.trim(),L=R.trim(),F=E.trim(),B=!0,H=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,S,w);else{let G=kf(s,S,"vertex"),W=kf(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+G+`
`+W)}else D!==""?nt("WebGLProgram: Program Info Log:",D):(L===""||F==="")&&(H=!1);H&&(b.diagnostics={runnable:B,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:F,prefix:m}})}s.deleteShader(S),s.deleteShader(w),_=new hr(s,p),T=mx(s,p)}let _;this.getUniforms=function(){return _===void 0&&M(this),_};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,rx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ox++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=S,this.fragmentShader=w,this}var Ex=0,mh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new gh(e),t.set(e,n)),n}},gh=class{constructor(e){this.id=Ex++,this.code=e,this.usedTimes=0}};function Cx(i){return i===ts||i===fo||i===po}function Rx(i,e,t,n,s,r){let o=new Nr,a=new mh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,T,C,b,v,R){let E=b.fog,D=v.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?b.environment:null,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||L,F),H=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,ie=W!==void 0?W.length:0,ge=0;D.morphAttributes.position!==void 0&&(ge=1),D.morphAttributes.normal!==void 0&&(ge=2),D.morphAttributes.color!==void 0&&(ge=3);let De,$,me,Oe;if(H){let Fe=Ai[H];De=Fe.vertexShader,$=Fe.fragmentShader}else{De=_.vertexShader,$=_.fragmentShader;let Fe=a.getVertexShaderStage(_),gt=a.getFragmentShaderStage(_);a.update(_,Fe,gt),me=Fe.id,Oe=gt.id}let ye=i.getRenderTarget(),ue=i.state.buffers.depth.getReversed(),Ke=v.isInstancedMesh===!0,at=v.isBatchedMesh===!0,Ve=!!_.map,dt=!!_.matcap,Mt=!!B,le=Mt&&B.isPMREMTexture===!0,be=!!_.aoMap,xe=!!_.lightMap,ke=!!_.bumpMap&&_.wireframe===!1,we=!!_.normalMap,ct=!!_.displacementMap,Ze=!!_.emissiveMap,pt=!!_.metalnessMap,vt=!!_.roughnessMap,Ct=_.anisotropy>0,V=_.clearcoat>0,Q=_.diffuseRoughness>0,K=_.dispersion>0,oe=_.retroreflectivity>0,Z=_.iridescence>0,Ge=_.sheen>0,Ae=_.transmission>0,Ne=Ct&&!!_.anisotropyMap,N=V&&!!_.clearcoatMap,P=V&&!!_.clearcoatNormalMap,q=V&&!!_.clearcoatRoughnessMap,fe=Q&&!!_.diffuseRoughnessMap,ce=Z&&!!_.iridescenceMap,Se=Z&&!!_.iridescenceThicknessMap,Re=Ge&&!!_.sheenColorMap,se=Ge&&!!_.sheenRoughnessMap,re=!!_.specularMap,Te=!!_.specularColorMap,We=!!_.specularIntensityMap,z=Ae&&!!_.transmissionMap,ne=Ae&&!!_.thicknessMap,de=!!_.gradientMap,ve=!!_.alphaMap,Le=_.alphaTest>0,Ue=!!_.alphaHash,rt=!!_.extensions,pe=$n;_.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(pe=i.toneMapping);let mt=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:H,shaderType:_.type,shaderName:_.name,vertexShader:De,fragmentShader:$,defines:_.defines,customVertexShaderID:me,customFragmentShaderID:Oe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:at,batchingColor:at&&v._colorsTexture!==null,instancing:Ke,instancingColor:Ke&&v.instanceColor!==null,instancingMorph:Ke&&v.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:wt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ve,matcap:dt,envMap:Mt,envMapMode:Mt&&B.mapping,envMapPMREM:le,envMapMaxLod:le?mt.length-1:null,envMapSize:le?mt[0].width:null,aoMap:be,lightMap:xe,bumpMap:ke,normalMap:we,displacementMap:ct,emissiveMap:Ze,normalMapObjectSpace:we&&_.normalMapType===cf,normalMapTangentSpace:we&&_.normalMapType===lr,packedNormalMap:we&&_.normalMapType===lr&&Cx(_.normalMap.format),metalnessMap:pt,roughnessMap:vt,anisotropy:Ct,anisotropyMap:Ne,clearcoat:V,clearcoatMap:N,clearcoatNormalMap:P,clearcoatRoughnessMap:q,diffuseRoughness:Q,diffuseRoughnessMap:fe,dispersion:K,retroreflection:oe,iridescence:Z,iridescenceMap:ce,iridescenceThicknessMap:Se,sheen:Ge,sheenColorMap:Re,sheenRoughnessMap:se,specularMap:re,specularColorMap:Te,specularIntensityMap:We,transmission:Ae,transmissionMap:z,thicknessMap:ne,gradientMap:de,opaque:_.transparent===!1&&_.blending===or&&_.alphaToCoverage===!1,alphaMap:ve,alphaTest:Le,alphaHash:Ue,combine:_.combine,mapUv:Ve&&f(_.map.channel),aoMapUv:be&&f(_.aoMap.channel),lightMapUv:xe&&f(_.lightMap.channel),bumpMapUv:ke&&f(_.bumpMap.channel),normalMapUv:we&&f(_.normalMap.channel),displacementMapUv:ct&&f(_.displacementMap.channel),emissiveMapUv:Ze&&f(_.emissiveMap.channel),metalnessMapUv:pt&&f(_.metalnessMap.channel),roughnessMapUv:vt&&f(_.roughnessMap.channel),anisotropyMapUv:Ne&&f(_.anisotropyMap.channel),clearcoatMapUv:N&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:ce&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:re&&f(_.specularMap.channel),specularColorMapUv:Te&&f(_.specularColorMap.channel),specularIntensityMapUv:We&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:ne&&f(_.thicknessMap.channel),alphaMapUv:ve&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(we||Ct),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:v.isPoints===!0&&!!D.attributes.uv&&(Ve||ve),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&we===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:v.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:ie,morphTextureStride:ge,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Fe=>Fe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:pe,decodeVideoTexture:Ve&&_.map.isVideoTexture===!0&&wt.getTransfer(_.map.colorSpace)===Ut,decodeVideoTextureEmissive:Ze&&_.emissiveMap.isVideoTexture===!0&&wt.getTransfer(_.emissiveMap.colorSpace)===Ut,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Xt,flipSided:_.side===sn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||at)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)T.push(C),T.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(T,_),g(T,_)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function g(_,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function y(_){let T=d[_.type],C;if(T){let b=Ai[T];C=Af.clone(b.uniforms)}else C=_.uniforms;return C}function A(_,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new Ax(i,T,_,s),c.push(C),h.set(T,C)),C}function S(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function M(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:A,releaseProgram:S,releaseShaderCache:w,programs:c,dispose:M}}function Px(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Ix(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function qf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let y=i[e];return y===void 0?(y={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=p,y.materialVariant=o(d),y.groupOrder=x,y.renderOrder=d.renderOrder,y.z=m,y.group=g),e++,y}function l(d,f,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let A=a(d,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,m,g){let y=a(d,f,p,x,m,g);p.transmission>0?n.unshift(y):p.transparent===!0?s.unshift(y):t.unshift(y)}function h(d,f){t.length>1&&t.sort(d||Ix),n.length>1&&n.sort(f||qf),s.length>1&&s.sort(f||qf)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Lx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new Yf,i.set(n,[o])):s>=r.length?(o=new Yf,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Dx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ee};break;case"SpotLight":t={position:new U,direction:new U,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function Nx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Ux=0;function Fx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ox(i){let e=new Dx,t=Nx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new It,o=new It;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,y=0,A=0,S=0,w=0,M=0,_=0,T=0,C=0;c.sort(Fx);for(let v=0,R=c.length;v<R;v++){let E=c[v],D=E.color,L=E.intensity,F=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===ts?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(E.isSunLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=B;let ie=G.getViewportCount();for(let ge=0;ge<ie;ge++)n.sunShadowMatrix[x+ge]=G.getMatrix(ge),n.sunShadowCascade[x+ge]=G._cascadeData[ge];x+=ie,p++}n.sun[f]=H,f++}else if(E.isDirectionalLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=H,m++}else if(E.isSpotLight){let H=e.get(E);H.position.setFromMatrixPosition(E.matrixWorld),H.color.copy(D).multiplyScalar(L),H.distance=F,H.coneCos=Math.cos(E.angle),H.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),H.decay=E.decay,n.spot[y]=H;let G=E.shadow;if(E.map&&(n.spotLightMap[T]=E.map,T++,G.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[y]=G.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[y]=W,n.spotShadowMap[y]=B,_++}y++}else if(E.isRectAreaLight){let H=e.get(E);H.color.copy(D).multiplyScalar(L),H.halfWidth.set(E.width*.5,0,0),H.halfHeight.set(0,E.height*.5,0),n.rectArea[A]=H,A++}else if(E.isPointLight){let H=e.get(E);if(H.color.copy(E.color).multiplyScalar(E.intensity),H.distance=E.distance,H.decay=E.decay,E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=H,g++}else if(E.isHemisphereLight){let H=e.get(E);H.skyColor.copy(E.color).multiplyScalar(L),H.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[S]=H,S++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let b=n.hash;(b.sunLength!==f||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==A||b.hemiLength!==S||b.numSunShadows!==p||b.numDirectionalShadows!==w||b.numPointShadows!==M||b.numSpotShadows!==_||b.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=g,n.hemi.length=S,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,b.sunLength=f,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=A,b.hemiLength=S,b.numSunShadows=p,b.numDirectionalShadows=w,b.numPointShadows=M,b.numSpotShadows=_,b.numSpotMaps=T,n.version=Ux++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let S=c[y];if(S.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),u++}else if(S.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(S.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(S.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(S.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(S.width*.5,0,0),w.halfHeight.set(0,S.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(S.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(S.matrixWorld),w.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(S.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function Zf(i){let e=new Ox(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Bx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Zf(i),e.set(s,[a])):r>=o.length?(a=new Zf(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gx=`uniform sampler2D shadow_pass;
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
}`,kx=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Vx=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Jf=new It,mo=new U,ch=new U;function Hx(i,e,t){let n=new Zi,s=new ae,r=new ae,o=new Ht,a=new Pa,l=new Ia,c={},h=t.maxTextureSize,u={[Qi]:sn,[sn]:Qi,[Xt]:Xt},d=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:zx,fragmentShader:Gx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Wt;p.setAttribute("position",new En(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ot(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ts;let g=this.type;this.render=function(M,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===zu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ts);let C=i.getRenderTarget(),b=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),R=i.state;R.setBlending(ws),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=g!==this.type;E&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=M.length;D<L;D++){let F=M[D],B=F.shadow;if(B===void 0){nt("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let H=B.getFrameExtents();s.multiply(H),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||E===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===rr){if(F.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new tn(s.x,s.y,{format:ts,type:Vn,minFilter:Cn,magFilter:Cn,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new li(s.x,s.y,kn),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=vi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt}else F.isPointLight?(B.map=new xo(s.x),B.map.depthTexture=new Hr(s.x,Gn)):(B.map=new tn(s.x,s.y),B.map.depthTexture=new li(s.x,s.y,Gn)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=vi,this.type===Ts?(B.map.depthTexture.compareFunction=G?jc:Kc,B.map.depthTexture.minFilter=Cn,B.map.depthTexture.magFilter=Cn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Vt,B.map.depthTexture.magFilter=Vt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,T);let ie=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:T.layers;for(let ge=0;ge<W;ge++){let De=B.getCamera(ge);if(F.isPointLight){let $=B.camera,me=B.matrix,Oe=F.distance||$.far;Oe!==$.far&&($.far=Oe,$.updateProjectionMatrix()),mo.setFromMatrixPosition(F.matrixWorld),$.position.copy(mo),ch.copy($.position),ch.add(kx[ge]),$.up.copy(Vx[ge]),$.lookAt(ch),$.updateMatrixWorld(),me.makeTranslation(-mo.x,-mo.y,-mo.z),Jf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Jf,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ge),i.clear();else{ge===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(ge);o.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),R.viewport(o)}n=B.getFrustum(ge),S(_,T,De,F,ie,this.type)}B.isPointLightShadow!==!0&&this.type===rr&&y(B,T),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,b,v)};function y(M,_){let T=e.update(x);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new tn(s.x,s.y,{format:ts,type:Vn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,x,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(_,null,T,f,x,null)}function A(M,_,T,C){let b=null,v=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(v!==void 0)b=v;else if(b=T.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=b.uuid,E=_.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let L=D[E];L===void 0&&(L=b.clone(),D[E]=L,_.addEventListener("dispose",w)),b=L}if(b.visible=_.visible,b.wireframe=_.wireframe,C===rr?b.side=_.shadowSide!==null?_.shadowSide:_.side:b.side=_.shadowSide!==null?_.shadowSide:u[_.side],b.alphaMap=_.alphaMap,b.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,b.map=_.map,b.clipShadows=_.clipShadows,b.clippingPlanes=_.clippingPlanes,b.clipIntersection=_.clipIntersection,b.displacementMap=_.displacementMap,b.displacementScale=_.displacementScale,b.displacementBias=_.displacementBias,b.wireframeLinewidth=_.wireframeLinewidth,b.linewidth=_.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let R=i.properties.get(b);R.light=T}return b}function S(M,_,T,C,b,v){if(M.visible===!1)return;if(M.layers.test(b)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&v===rr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let D=e.update(M),L=M.material;if(Array.isArray(L)){let F=D.groups;for(let B=0,H=F.length;B<H;B++){let G=F[B],W=L[G.materialIndex];if(W&&W.visible){let ie=A(M,W,C,v);M.onBeforeShadow(i,M,_,T,D,ie,G),i.renderBufferDirect(T,null,D,ie,M,G),M.onAfterShadow(i,M,_,T,D,ie,G)}}}else if(L.visible){let F=A(M,L,C,v);M.onBeforeShadow(i,M,_,T,D,F,null),i.renderBufferDirect(T,null,D,F,M,null),M.onAfterShadow(i,M,_,T,D,F,null)}}let E=M.children;for(let D=0,L=E.length;D<L;D++)S(E[D],_,T,C,b,v)}function w(M){M.target.removeEventListener("dispose",w);for(let T in c){let C=c[T],b=M.target.uuid;b in C&&(C[b].dispose(),delete C[b])}}}function Wx(i,e){function t(){let z=!1,ne=new Ht,de=null,ve=new Ht(0,0,0,0);return{setMask:function(Le){de!==Le&&!z&&(i.colorMask(Le,Le,Le,Le),de=Le)},setLocked:function(Le){z=Le},setClear:function(Le,Ue,rt,pe,mt){mt===!0&&(Le*=pe,Ue*=pe,rt*=pe),ne.set(Le,Ue,rt,pe),ve.equals(ne)===!1&&(i.clearColor(Le,Ue,rt,pe),ve.copy(ne))},reset:function(){z=!1,de=null,ve.set(-1,0,0,0)}}}function n(){let z=!1,ne=!1,de=null,ve=null,Le=null;return{setReversed:function(Ue){if(ne!==Ue){let rt=e.get("EXT_clip_control");Ue?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ne=Ue;let pe=Le;Le=null,this.setClear(pe)}},getReversed:function(){return ne},setTest:function(Ue){Ue?ue(i.DEPTH_TEST):Ke(i.DEPTH_TEST)},setMask:function(Ue){de!==Ue&&!z&&(i.depthMask(Ue),de=Ue)},setFunc:function(Ue){if(ne&&(Ue=yf[Ue]),ve!==Ue){switch(Ue){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case la:i.depthFunc(i.LESS);break;case Js:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case ua:i.depthFunc(i.GREATER);break;case fa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ve=Ue}},setLocked:function(Ue){z=Ue},setClear:function(Ue){Le!==Ue&&(Le=Ue,ne&&(Ue=1-Ue),i.clearDepth(Ue))},reset:function(){z=!1,de=null,ve=null,Le=null,ne=!1}}}function s(){let z=!1,ne=null,de=null,ve=null,Le=null,Ue=null,rt=null,pe=null,mt=null;return{setTest:function($e){z||($e?ue(i.STENCIL_TEST):Ke(i.STENCIL_TEST))},setMask:function($e){ne!==$e&&!z&&(i.stencilMask($e),ne=$e)},setFunc:function($e,Fe,gt){(de!==$e||ve!==Fe||Le!==gt)&&(i.stencilFunc($e,Fe,gt),de=$e,ve=Fe,Le=gt)},setOp:function($e,Fe,gt){(Ue!==$e||rt!==Fe||pe!==gt)&&(i.stencilOp($e,Fe,gt),Ue=$e,rt=Fe,pe=gt)},setLocked:function($e){z=$e},setClear:function($e){mt!==$e&&(i.clearStencil($e),mt=$e)},reset:function(){z=!1,ne=null,de=null,ve=null,Le=null,Ue=null,rt=null,pe=null,mt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,A=null,S=null,w=null,M=null,_=null,T=new Ee(0,0,0),C=0,b=!1,v=null,R=null,E=null,D=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,H=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=H>=2);let W=null,ie={},ge=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),$=new Ht().fromArray(ge),me=new Ht().fromArray(De);function Oe(z,ne,de,ve){let Le=new Uint8Array(4),Ue=i.createTexture();i.bindTexture(z,Ue),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<de;rt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ne,0,i.RGBA,1,1,ve,0,i.RGBA,i.UNSIGNED_BYTE,Le):i.texImage2D(ne+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Le);return Ue}let ye={};ye[i.TEXTURE_2D]=Oe(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=Oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=Oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=Oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ue(i.DEPTH_TEST),o.setFunc(Js),we(!1),ct(Ic),ue(i.CULL_FACE),xe(ws);function ue(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Ke(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function at(z,ne){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ne&&d[i.READ_FRAMEBUFFER]===ne?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ne),d[i.DRAW_FRAMEBUFFER]=ne,d[i.READ_FRAMEBUFFER]=ne,!0):d[z]===ne?!1:(i.bindFramebuffer(z,ne),d[z]=ne,!0)}function Ve(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function dt(z,ne){let de=p,ve=!1;if(z){de=f.get(ne),de===void 0&&(de=[],f.set(ne,de));let Le=z.textures;if(de.length!==Le.length||de[0]!==i.COLOR_ATTACHMENT0){for(let Ue=0,rt=Le.length;Ue<rt;Ue++)de[Ue]=i.COLOR_ATTACHMENT0+Ue;de.length=Le.length,ve=!0}}else de[0]!==i.BACK&&(de[0]=i.BACK,ve=!0);ve&&i.drawBuffers(de)}function Mt(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let le={[As]:i.FUNC_ADD,[ku]:i.FUNC_SUBTRACT,[Vu]:i.FUNC_REVERSE_SUBTRACT};le[Hu]=i.MIN,le[Wu]=i.MAX;let be={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[Nc]:i.SRC_ALPHA,[Qu]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Uc]:i.ONE_MINUS_SRC_ALPHA,[ju]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function xe(z,ne,de,ve,Le,Ue,rt,pe,mt,$e){if(z===ws){m===!0&&(Ke(i.BLEND),m=!1);return}if(m===!1&&(ue(i.BLEND),m=!0),z!==Gu){if(z!==g||$e!==b){if((y!==As||w!==As)&&(i.blendEquation(i.FUNC_ADD),y=As,w=As),$e)switch(z){case or:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFunc(i.ONE,i.ONE);break;case Lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case or:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Lc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}A=null,S=null,M=null,_=null,T.set(0,0,0),C=0,g=z,b=$e}return}Le=Le||ne,Ue=Ue||de,rt=rt||ve,(ne!==y||Le!==w)&&(i.blendEquationSeparate(le[ne],le[Le]),y=ne,w=Le),(de!==A||ve!==S||Ue!==M||rt!==_)&&(i.blendFuncSeparate(be[de],be[ve],be[Ue],be[rt]),A=de,S=ve,M=Ue,_=rt),(pe.equals(T)===!1||mt!==C)&&(i.blendColor(pe.r,pe.g,pe.b,mt),T.copy(pe),C=mt),g=z,b=!1}function ke(z,ne){z.side===Xt?Ke(i.CULL_FACE):ue(i.CULL_FACE);let de=z.side===sn;ne&&(de=!de),we(de),z.blending===or&&z.transparent===!1?xe(ws):xe(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let ve=z.stencilWrite;a.setTest(ve),ve&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?ue(i.SAMPLE_ALPHA_TO_COVERAGE):Ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ct(z){z!==Ou?(ue(i.CULL_FACE),z!==R&&(z===Ic?i.cullFace(i.BACK):z===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ke(i.CULL_FACE),R=z}function Ze(z){z!==E&&(B&&i.lineWidth(z),E=z)}function pt(z,ne,de){z?(ue(i.POLYGON_OFFSET_FILL),(D!==ne||L!==de)&&(D=ne,L=de,o.getReversed()&&(ne=-ne,de=-de),i.polygonOffset(ne,de))):Ke(i.POLYGON_OFFSET_FILL)}function vt(z){z?ue(i.SCISSOR_TEST):Ke(i.SCISSOR_TEST)}function Ct(z){z===void 0&&(z=i.TEXTURE0+F-1),W!==z&&(i.activeTexture(z),W=z)}function V(z,ne,de){de===void 0&&(W===null?de=i.TEXTURE0+F-1:de=W);let ve=ie[de];ve===void 0&&(ve={type:void 0,texture:void 0},ie[de]=ve),(ve.type!==z||ve.texture!==ne)&&(W!==de&&(i.activeTexture(de),W=de),i.bindTexture(z,ne||ye[z]),ve.type=z,ve.texture=ne)}function Q(){let z=ie[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function K(){try{i.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function Z(){try{i.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Ge(){try{i.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function Ae(){try{i.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function N(){try{i.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function q(){try{i.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function fe(){try{i.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function ce(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function Se(z,ne){u[z]!==ne&&(i.pixelStorei(z,ne),u[z]=ne)}function Re(z){$.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),$.copy(z))}function se(z){me.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),me.copy(z))}function re(z,ne){let de=c.get(ne);de===void 0&&(de=new WeakMap,c.set(ne,de));let ve=de.get(z);ve===void 0&&(ve=i.getUniformBlockIndex(ne,z.name),i.uniformBlockBinding(ne,ve,ve),de.set(z,ve))}function Te(z,ne,de){let Le=c.get(ne).get(z);l[Le]!==de&&(i.bindBufferBase(i.UNIFORM_BUFFER,Le,de),l[Le]=de)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,ie={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,y=null,A=null,S=null,w=null,M=null,_=null,T=new Ee(0,0,0),C=0,b=!1,v=null,R=null,E=null,D=null,L=null,$.set(0,0,i.canvas.width,i.canvas.height),me.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ue,disable:Ke,bindFramebuffer:at,getBoundFramebuffer:Ve,drawBuffers:dt,useProgram:Mt,setBlending:xe,setMaterial:ke,setFlipSided:we,setCullFace:ct,setLineWidth:Ze,setPolygonOffset:pt,setScissorTest:vt,activeTexture:Ct,bindTexture:V,unbindTexture:Q,compressedTexImage2D:K,compressedTexImage3D:oe,texImage2D:q,texImage3D:fe,pixelStorei:Se,getParameter:ce,updateUBOMapping:re,uniformBlockBinding:Te,texStorage2D:N,texStorage3D:P,texSubImage2D:Z,texSubImage3D:Ge,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Ne,scissor:Re,viewport:se,reset:We}}function Xx(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(N=>p.delete(N)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return m?new OffscreenCanvas(N,P):Lr("canvas")}function y(N,P,q){let fe=1,ce=Ne(N);if((ce.width>q||ce.height>q)&&(fe=q/Math.max(ce.width,ce.height)),fe<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Se=Math.floor(fe*ce.width),Re=Math.floor(fe*ce.height);d===void 0&&(d=g(Se,Re));let se=P?g(Se,Re):d;return se.width=Se,se.height=Re,se.getContext("2d").drawImage(N,0,0,Se,Re),nt("WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+Se+"x"+Re+")."),se}else return"data"in N&&nt("WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),N;return N}function A(N){return N.type===kn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function S(N){i.generateMipmap(N)}function w(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(N,P,q,fe,ce,Se=!1){if(N!==null){if(i[N]!==void 0)return i[N];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Re;fe&&(Re=e.get("EXT_texture_norm16"),Re||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=P;if(P===i.RED&&(q===i.FLOAT&&(se=i.R32F),q===i.HALF_FLOAT&&(se=i.R16F),q===i.UNSIGNED_BYTE&&(se=i.R8),q===i.UNSIGNED_SHORT&&Re&&(se=Re.R16_EXT),q===i.SHORT&&Re&&(se=Re.R16_SNORM_EXT)),P===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.R8UI),q===i.UNSIGNED_SHORT&&(se=i.R16UI),q===i.UNSIGNED_INT&&(se=i.R32UI),q===i.BYTE&&(se=i.R8I),q===i.SHORT&&(se=i.R16I),q===i.INT&&(se=i.R32I)),P===i.RG&&(q===i.FLOAT&&(se=i.RG32F),q===i.HALF_FLOAT&&(se=i.RG16F),q===i.UNSIGNED_BYTE&&(se=i.RG8),q===i.UNSIGNED_SHORT&&Re&&(se=Re.RG16_EXT),q===i.SHORT&&Re&&(se=Re.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RG8UI),q===i.UNSIGNED_SHORT&&(se=i.RG16UI),q===i.UNSIGNED_INT&&(se=i.RG32UI),q===i.BYTE&&(se=i.RG8I),q===i.SHORT&&(se=i.RG16I),q===i.INT&&(se=i.RG32I)),P===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGB8UI),q===i.UNSIGNED_SHORT&&(se=i.RGB16UI),q===i.UNSIGNED_INT&&(se=i.RGB32UI),q===i.BYTE&&(se=i.RGB8I),q===i.SHORT&&(se=i.RGB16I),q===i.INT&&(se=i.RGB32I)),P===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),q===i.UNSIGNED_INT&&(se=i.RGBA32UI),q===i.BYTE&&(se=i.RGBA8I),q===i.SHORT&&(se=i.RGBA16I),q===i.INT&&(se=i.RGBA32I)),P===i.RGB&&(q===i.UNSIGNED_SHORT&&Re&&(se=Re.RGB16_EXT),q===i.SHORT&&Re&&(se=Re.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),P===i.RGBA){let re=Se?Ir:wt.getTransfer(ce);q===i.FLOAT&&(se=i.RGBA32F),q===i.HALF_FLOAT&&(se=i.RGBA16F),q===i.UNSIGNED_BYTE&&(se=re===Ut?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Re&&(se=Re.RGBA16_EXT),q===i.SHORT&&Re&&(se=Re.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(N,P){let q;return N?P===null||P===Gn||P===Cs?q=i.DEPTH24_STENCIL8:P===kn?q=i.DEPTH32F_STENCIL8:P===ar&&(q=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Gn||P===Cs?q=i.DEPTH_COMPONENT24:P===kn?q=i.DEPTH_COMPONENT32F:P===ar&&(q=i.DEPTH_COMPONENT16),q}function T(N,P){return A(N)===!0||N.isFramebufferTexture&&N.minFilter!==Vt&&N.minFilter!==Cn?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function C(N){let P=new WeakRef(N);n.get(N).__ref=P,p.add(P),x.register(N,P,P)}function b(N){let P=n.get(N).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function v(N){E(N.target)}function R(N){D(N.target)}function E(N){N.removeEventListener("dispose",v),b(N),F(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function D(N){N.removeEventListener("dispose",R),b(N),H(N)}function L(){for(let N of p){let P=N.deref();P!==void 0&&(P.isRenderTarget===!0?D(P):E(P))}p.clear(),u.clear()}function F(N){let P=n.get(N);if(P.__webglInit===void 0)return;let q=N.source,fe=f.get(q);if(fe){let ce=fe[P.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&B(N),Object.keys(fe).length===0&&f.delete(q)}n.remove(N)}function B(N){let P=n.get(N);i.deleteTexture(P.__webglTexture);let q=N.source,fe=f.get(q);delete fe[P.__cacheKey],o.memory.textures--}function H(N){let P=n.get(N);P.__depthDisposeCallback&&P.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&E(q),N.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(P.__webglFramebuffer[ce]))for(let Se=0;Se<P.__webglFramebuffer[ce].length;Se++)i.deleteFramebuffer(P.__webglFramebuffer[ce][Se]);else i.deleteFramebuffer(P.__webglFramebuffer[ce]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[ce])}else{if(Array.isArray(P.__webglFramebuffer))for(let ce=0;ce<P.__webglFramebuffer.length;ce++)i.deleteFramebuffer(P.__webglFramebuffer[ce]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let ce=0;ce<P.__webglColorRenderbuffer.length;ce++)P.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[ce]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let fe=N.textures;for(let ce=0,Se=fe.length;ce<Se;ce++){let Re=n.get(fe[ce]);Re.__webglTexture&&(i.deleteTexture(Re.__webglTexture),o.memory.textures--),n.remove(fe[ce])}n.remove(N)}let G=0;function W(){G=0}function ie(){return G}function ge(N){G=N}function De(){let N=G;return N>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,N}function $(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.mipmapsAutoUpdate),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function me(N,P){let q=n.get(N);if(N.isVideoTexture&&Ge(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let fe=N.image;if(fe===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(q,N,P);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+P)}function Oe(N,P){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){xe(q,N,P);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+P)}function ye(N,P){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){xe(q,N,P);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+P)}function ue(N,P){let q=n.get(N);if(N.version>0&&q.__version!==N.version){ke(q,N,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+P)}let Ke={[Pn]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[da]:i.MIRRORED_REPEAT},at={[Vt]:i.NEAREST,[Wa]:i.NEAREST_MIPMAP_NEAREST,[Wc]:i.NEAREST_MIPMAP_LINEAR,[Cn]:i.LINEAR,[af]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},Ve={[uf]:i.NEVER,[Qc]:i.ALWAYS,[ff]:i.LESS,[Kc]:i.LEQUAL,[df]:i.EQUAL,[jc]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function dt(N,P){let q=P.magFilter,fe=P.minFilter;if(P.type===kn&&P.format!==vi&&P.format!==Ti&&e.has("OES_texture_float_linear")===!1&&((q!==Vt||fe!==Vt&&fe!==Wa)&&Zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=Vt,fe=fe!==Vt&&fe!==Cn&&P.mipmaps.length>0?Wa:Vt),i.texParameteri(N,i.TEXTURE_WRAP_S,Ke[P.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,Ke[P.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,Ke[P.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,at[q]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,at[fe]),P.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,Ve[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Vt||P.minFilter!==Wc&&P.minFilter!==Es||P.type===kn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let ce=e.get("EXT_texture_filter_anisotropic");i.texParameterf(N,ce.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Mt(N,P){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",v),C(P));let fe=P.source,ce=f.get(fe);ce===void 0&&(ce={},f.set(fe,ce));let Se=$(P);if(Se!==N.__cacheKey){ce[Se]===void 0&&(ce[Se]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ce[Se].usedTimes++;let Re=ce[N.__cacheKey];Re!==void 0&&(ce[N.__cacheKey].usedTimes--,Re.usedTimes===0&&B(P)),N.__cacheKey=Se,N.__webglTexture=ce[Se].texture}return q}function le(N,P,q){return Math.floor(Math.floor(N/q)/P)}function be(N,P,q,fe){let Se=N.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,q,fe,P.data);else{Se.sort((We,z)=>We.start-z.start);let Re=0;for(let We=1;We<Se.length;We++){let z=Se[Re],ne=Se[We],de=z.start+z.count,ve=le(ne.start,P.width,4),Le=le(z.start,P.width,4);ne.start<=de+1&&ve===Le&&le(ne.start+ne.count-1,P.width,4)===ve?z.count=Math.max(z.count,ne.start+ne.count-z.start):(++Re,Se[Re]=ne)}Se.length=Re+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),re=t.getParameter(i.UNPACK_SKIP_PIXELS),Te=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let We=0,z=Se.length;We<z;We++){let ne=Se[We],de=Math.floor(ne.start/4),ve=Math.ceil(ne.count/4),Le=de%P.width,Ue=Math.floor(de/P.width),rt=ve,pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Le),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),t.texSubImage2D(i.TEXTURE_2D,0,Le,Ue,rt,pe,q,fe,P.data)}N.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Te)}}function xe(N,P,q){let fe=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(fe=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(fe=i.TEXTURE_3D);let ce=Mt(N,P),Se=P.source;t.bindTexture(fe,N.__webglTexture,i.TEXTURE0+q);let Re=n.get(Se);if(Se.version!==Re.__version||ce===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let pe=wt.getPrimaries(wt.workingColorSpace),mt=P.colorSpace===Bi?null:wt.getPrimaries(P.colorSpace),$e=P.colorSpace===Bi||pe===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let re=y(P.image,!1,s.maxTextureSize);re=Ae(P,re);let Te=r.convert(P.format,P.colorSpace),We=r.convert(P.type),z=M(P.internalFormat,Te,We,P.normalized,P.colorSpace,P.isVideoTexture);dt(fe,P);let ne,de=P.mipmaps,ve=P.isVideoTexture!==!0,Le=Re.__version===void 0||ce===!0,Ue=Se.dataReady,rt=T(P,re);if(P.isDepthTexture)z=_(P.format===Ti,P.type),Le&&(ve?t.texStorage2D(i.TEXTURE_2D,1,z,re.width,re.height):t.texImage2D(i.TEXTURE_2D,0,z,re.width,re.height,0,Te,We,null));else if(P.isDataTexture)if(de.length>0){ve&&Le&&t.texStorage2D(i.TEXTURE_2D,rt,z,de[0].width,de[0].height);for(let pe=0,mt=de.length;pe<mt;pe++)ne=de[pe],ve?Ue&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ne.width,ne.height,Te,We,ne.data):t.texImage2D(i.TEXTURE_2D,pe,z,ne.width,ne.height,0,Te,We,ne.data);P.generateMipmaps=!1}else ve?(Le&&t.texStorage2D(i.TEXTURE_2D,rt,z,re.width,re.height),Ue&&be(P,re,Te,We)):t.texImage2D(i.TEXTURE_2D,0,z,re.width,re.height,0,Te,We,re.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ve&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,de[0].width,de[0].height,re.depth);for(let pe=0,mt=de.length;pe<mt;pe++)if(ne=de[pe],P.format!==hi)if(Te!==null)if(ve){if(Ue)if(P.layerUpdates.size>0){let $e=ah(ne.width,ne.height,P.format,P.type);for(let Fe of P.layerUpdates){let gt=ne.data.subarray(Fe*$e/ne.data.BYTES_PER_ELEMENT,(Fe+1)*$e/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,Fe,ne.width,ne.height,1,Te,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,re.depth,Te,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,pe,z,ne.width,ne.height,re.depth,0,ne.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ve?Ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,pe,0,0,0,ne.width,ne.height,re.depth,Te,We,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,pe,z,ne.width,ne.height,re.depth,0,Te,We,ne.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{ve&&Le&&t.texStorage2D(i.TEXTURE_2D,rt,z,de[0].width,de[0].height);for(let pe=0,mt=de.length;pe<mt;pe++)ne=de[pe],P.format!==hi?Te!==null?ve?Ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,pe,0,0,ne.width,ne.height,Te,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,pe,z,ne.width,ne.height,0,ne.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ve?Ue&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,ne.width,ne.height,Te,We,ne.data):t.texImage2D(i.TEXTURE_2D,pe,z,ne.width,ne.height,0,Te,We,ne.data)}else if(P.isDataArrayTexture)if(ve){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,re.width,re.height,re.depth),Ue)if(P.layerUpdates.size>0){let pe=ah(re.width,re.height,P.format,P.type);for(let mt of P.layerUpdates){let $e=re.data.subarray(mt*pe/re.data.BYTES_PER_ELEMENT,(mt+1)*pe/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,re.width,re.height,1,Te,We,$e)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Te,We,re.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,re.width,re.height,re.depth,0,Te,We,re.data);else if(P.isData3DTexture)ve?(Le&&t.texStorage3D(i.TEXTURE_3D,rt,z,re.width,re.height,re.depth),Ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Te,We,re.data)):t.texImage3D(i.TEXTURE_3D,0,z,re.width,re.height,re.depth,0,Te,We,re.data);else if(P.isFramebufferTexture){if(Le)if(ve)t.texStorage2D(i.TEXTURE_2D,rt,z,re.width,re.height);else{let pe=re.width,mt=re.height;for(let $e=0;$e<rt;$e++)t.texImage2D(i.TEXTURE_2D,$e,z,pe,mt,0,Te,We,null),pe>>=1,mt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let pe=i.canvas;if(pe.getAttribute("content")!=="drawable"&&pe.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==pe){pe.appendChild(re),u.add(P),pe.onpaint=gt=>{let rn=gt.changedElements;for(let ei of u)rn.includes(ei.image)&&(ei.needsUpdate=!0)},pe.requestPaint();return}let mt;try{mt=pe.getElementImageDefaultSize(re)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;pe.requestPaint();return}let $e=Math.ceil(mt.width),Fe=Math.ceil(mt.height);if($e===0||Fe===0)return;(Le||N.__width!==$e||N.__height!==Fe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Fe,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=$e,N.__height=Fe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,re,{width:$e,height:Fe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(de.length>0){if(ve&&Le){let pe=Ne(de[0]);t.texStorage2D(i.TEXTURE_2D,rt,z,pe.width,pe.height)}for(let pe=0,mt=de.length;pe<mt;pe++)ne=de[pe],ve?Ue&&t.texSubImage2D(i.TEXTURE_2D,pe,0,0,Te,We,ne):t.texImage2D(i.TEXTURE_2D,pe,z,Te,We,ne);P.generateMipmaps=!1}else if(ve){if(Le){let pe=Ne(re);t.texStorage2D(i.TEXTURE_2D,rt,z,pe.width,pe.height)}Ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Te,We,re)}else t.texImage2D(i.TEXTURE_2D,0,z,Te,We,re);A(P)&&P.mipmapsAutoUpdate===!0&&S(fe),Re.__version=Se.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ke(N,P,q){if(P.image.length!==6)return;let fe=Mt(N,P),ce=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let Se=n.get(ce);if(ce.version!==Se.__version||fe===!0){t.activeTexture(i.TEXTURE0+q);let Re=wt.getPrimaries(wt.workingColorSpace),se=P.colorSpace===Bi?null:wt.getPrimaries(P.colorSpace),re=P.colorSpace===Bi||Re===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Te=P.isCompressedTexture||P.image[0].isCompressedTexture,We=P.image[0]&&P.image[0].isDataTexture,z=[];for(let Fe=0;Fe<6;Fe++)!Te&&!We?z[Fe]=y(P.image[Fe],!0,s.maxCubemapSize):z[Fe]=We?P.image[Fe].image:P.image[Fe],z[Fe]=Ae(P,z[Fe]);let ne=z[0],de=r.convert(P.format,P.colorSpace),ve=r.convert(P.type),Le=M(P.internalFormat,de,ve,P.normalized,P.colorSpace),Ue=P.isVideoTexture!==!0,rt=Se.__version===void 0||fe===!0,pe=ce.dataReady,mt=T(P,ne);dt(i.TEXTURE_CUBE_MAP,P);let $e;if(P.isDepthTexture){if(Le=_(P.format===Ti,P.type),rt)if(Ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Le,ne.width,ne.height);else for(let Fe=0;Fe<6;Fe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,ne.width,ne.height,0,de,ve,null)}else if(Te){Ue&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Le,ne.width,ne.height);for(let Fe=0;Fe<6;Fe++){$e=z[Fe].mipmaps;for(let gt=0;gt<$e.length;gt++){let rn=$e[gt];P.format!==hi?de!==null?Ue?pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,0,0,rn.width,rn.height,de,rn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,Le,rn.width,rn.height,0,rn.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,0,0,rn.width,rn.height,de,ve,rn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt,Le,rn.width,rn.height,0,de,ve,rn.data)}}}else{if($e=P.mipmaps,Ue&&rt){$e.length>0&&mt++;let Fe=Ne(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Le,Fe.width,Fe.height)}for(let Fe=0;Fe<6;Fe++)if(We){Ue?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,z[Fe].width,z[Fe].height,de,ve,z[Fe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,z[Fe].width,z[Fe].height,0,de,ve,z[Fe].data);for(let gt=0;gt<$e.length;gt++){let ei=$e[gt].image[Fe].image;Ue?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,0,0,ei.width,ei.height,de,ve,ei.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,Le,ei.width,ei.height,0,de,ve,ei.data)}}else{Ue?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,0,0,de,ve,z[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,Le,de,ve,z[Fe]);for(let gt=0;gt<$e.length;gt++){let rn=$e[gt];Ue?pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,0,0,de,ve,rn.image[Fe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,gt+1,Le,de,ve,rn.image[Fe])}}}A(P)&&P.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),Se.__version=ce.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function we(N,P,q,fe,ce,Se){let Re=r.convert(q.format,q.colorSpace),se=r.convert(q.type),re=M(q.internalFormat,Re,se,q.normalized,q.colorSpace),Te=n.get(P),We=n.get(q);if(We.__renderTarget=P,!Te.__hasExternalTextures){let z=Math.max(1,P.width>>Se),ne=Math.max(1,P.height>>Se);ce===i.TEXTURE_3D||ce===i.TEXTURE_2D_ARRAY?t.texImage3D(ce,Se,re,z,ne,P.depth,0,Re,se,null):t.texImage2D(ce,Se,re,z,ne,0,Re,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,N),Z(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,ce,We.__webglTexture,0,oe(P)):(ce===i.TEXTURE_2D||ce>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,fe,ce,We.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(N,P,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),P.depthBuffer){let fe=P.depthTexture,ce=fe&&fe.isDepthTexture?fe.type:null,Se=_(P.stencilBuffer,ce),Re=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Z(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(P),Se,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(P),Se,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Se,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Re,i.RENDERBUFFER,N)}else{let fe=P.textures;for(let ce=0;ce<fe.length;ce++){let Se=fe[ce],Re=r.convert(Se.format,Se.colorSpace),se=r.convert(Se.type),re=M(Se.internalFormat,Re,se,Se.normalized,Se.colorSpace);Z(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,oe(P),re,P.width,P.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,oe(P),re,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,re,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ze(N,P,q){let fe=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ce=n.get(P.depthTexture);ce.__renderTarget=P;let Se=fe?P.depthTexture.image[0]:P.depthTexture.image;(!ce.__webglTexture||Se.width!==P.width||Se.height!==P.height)&&(Se.width=P.width,Se.height=P.height,P.depthTexture.needsUpdate=!0),fe?ue(P.depthTexture,0):me(P.depthTexture,0);let Re=ce.__webglTexture,se=oe(P),re=fe?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Te=P.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===vi)Z(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,Re,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,Re,0);else if(P.depthTexture.format===Ti)Z(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Te,re,Re,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Te,re,Re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(N){let P=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let fe=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),fe){let ce=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,fe.removeEventListener("dispose",ce)};fe.addEventListener("dispose",ce),P.__depthDisposeCallback=ce}P.__boundDepthTexture=fe}if(N.depthTexture&&!P.__autoAllocateDepthBuffer)if(q)for(let fe=0;fe<6;fe++)Ze(P.__webglFramebuffer[fe],N,fe);else N.texture.mipmaps.length>0?Ze(P.__webglFramebuffer[0],N,0):Ze(P.__webglFramebuffer,N,0);else if(q){P.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[fe]),P.__webglDepthbuffer[fe]===void 0)P.__webglDepthbuffer[fe]=i.createRenderbuffer(),ct(P.__webglDepthbuffer[fe],N,!1);else{let ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=P.__webglDepthbuffer[fe];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Se)}}else if(N.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ct(P.__webglDepthbuffer,N,!1);else{let ce=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function vt(N,P,q){let fe=n.get(N);P!==void 0&&we(fe.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&pt(N)}function Ct(N){let P=N.texture,q=n.get(N),fe=n.get(P);N.addEventListener("dispose",R),C(N);let ce=N.textures,Se=N.isWebGLCubeRenderTarget===!0,Re=ce.length>1;if(Re||(fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture()),fe.__version=P.version,o.memory.textures++),Se){q.__webglFramebuffer=[];for(let se=0;se<6;se++)if(P.mipmaps.length>0){q.__webglFramebuffer[se]=[];for(let re=0;re<P.mipmaps.length;re++)q.__webglFramebuffer[se][re]=i.createFramebuffer()}else q.__webglFramebuffer[se]=i.createFramebuffer()}else{if(P.mipmaps.length>0){q.__webglFramebuffer=[];for(let se=0;se<P.mipmaps.length;se++)q.__webglFramebuffer[se]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Re)for(let se=0,re=ce.length;se<re;se++){let Te=n.get(ce[se]);Te.__webglTexture===void 0&&(Te.__webglTexture=i.createTexture(),o.memory.textures++)}if(N.samples>0&&Z(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let se=0;se<ce.length;se++){let re=ce[se];q.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[se]);let Te=r.convert(re.format,re.colorSpace),We=r.convert(re.type),z=M(re.internalFormat,Te,We,re.normalized,re.colorSpace,N.isXRRenderTarget===!0),ne=oe(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,z,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,q.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,fe.__webglTexture),dt(i.TEXTURE_CUBE_MAP,P);for(let se=0;se<6;se++)if(P.mipmaps.length>0)for(let re=0;re<P.mipmaps.length;re++)we(q.__webglFramebuffer[se][re],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,re);else we(q.__webglFramebuffer[se],N,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);A(P)?S(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Re){for(let se=0,re=ce.length;se<re;se++){let Te=ce[se],We=n.get(Te),z=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(z=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,We.__webglTexture),dt(z,Te),we(q.__webglFramebuffer,N,Te,i.COLOR_ATTACHMENT0+se,z,0),A(Te)&&S(z)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,fe.__webglTexture),dt(se,P),P.mipmaps.length>0)for(let re=0;re<P.mipmaps.length;re++)we(q.__webglFramebuffer[re],N,P,i.COLOR_ATTACHMENT0,se,re);else we(q.__webglFramebuffer,N,P,i.COLOR_ATTACHMENT0,se,0);A(P)?S(se):P.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}N.depthBuffer&&pt(N)}function V(N){let P=N.textures;for(let q=0,fe=P.length;q<fe;q++){let ce=P[q];if(A(ce)&&ce.mipmapsAutoUpdate===!0){let Se=w(N),Re=n.get(ce).__webglTexture;t.bindTexture(Se,Re),S(Se),t.unbindTexture()}}}let Q=[];function K(N){if(N.samples>0){if(Z(N)===!1){let P=N.textures,q=N.width,fe=N.height,ce=i.COLOR_BUFFER_BIT,Se=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Re=n.get(N),se=P.length>1;if(se)for(let Te=0;Te<P.length;Te++)t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Te=0;Te<P.length;Te++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ce|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ce|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let We=n.get(P[Te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,q,fe,0,0,q,fe,ce,i.NEAREST),l===!0&&(Q.length=0,Q.push(i.COLOR_ATTACHMENT0+Te),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&Q.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Te=0;Te<P.length;Te++){t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.RENDERBUFFER,Re.__webglColorRenderbuffer[Te]);let We=n.get(P[Te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Te,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let P=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function oe(N){return Math.min(s.maxSamples,N.samples)}function Z(N){let P=n.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Ge(N){let P=o.render.frame;h.get(N)!==P&&(h.set(N,P),N.update())}function Ae(N,P){let q=N.colorSpace,fe=N.format,ce=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==ms&&q!==Bi&&(wt.getTransfer(q)===Ut?(fe!==hi||ce!==In)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",q)),P}function Ne(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=W,this.getTextureUnits=ie,this.setTextureUnits=ge,this.setTexture2D=me,this.setTexture2DArray=Oe,this.setTexture3D=ye,this.setTextureCube=ue,this.rebindTextures=vt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Z,this.dispose=L}function qx(i,e){function t(n,s=Bi){let r,o=wt.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===qa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xc)return i.BYTE;if(n===qc)return i.SHORT;if(n===ar)return i.UNSIGNED_SHORT;if(n===Xa)return i.INT;if(n===Gn)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===Vn)return i.HALF_FLOAT;if(n===Jc)return i.ALPHA;if(n===$c)return i.RGB;if(n===hi)return i.RGBA;if(n===vi)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===Za)return i.RED;if(n===Ja)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===$a)return i.RG_INTEGER;if(n===Ka)return i.RGBA_INTEGER;if(n===lo||n===co||n===ho||n===uo)if(o===Ut)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ho)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ja||n===Qa||n===el||n===tl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ja)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===ol||n===fo||n===al)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return o===Ut?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fo)return r.COMPRESSED_RG11_EAC;if(n===al)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===bl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_l)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===Ut?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ml||n===Sl||n===Tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ml)return o===Ut?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wl||n===Al||n===po||n===El)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Yx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zx=`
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

}`,xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Bn({vertexShader:Yx,fragmentShader:Zx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ot(new Gt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends yi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new xh,g={},y=t.getContextAttributes(),A=null,S=null,w=[],M=[],_=new ae,T=null,C=null,b=new bn;b.viewport=new Ht;let v=new bn;v.viewport=new Ht;let R=[b,v],E=new Va,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let me=w[$];return me===void 0&&(me=new Qs,w[$]=me),me.getTargetRaySpace()},this.getControllerGrip=function($){let me=w[$];return me===void 0&&(me=new Qs,w[$]=me),me.getGripSpace()},this.getHand=function($){let me=w[$];return me===void 0&&(me=new Qs,w[$]=me),me.getHandSpace()};function F($){let me=M.indexOf($.inputSource);if(me===-1)return;let Oe=w[me];Oe!==void 0&&(Oe.update($.inputSource,$.frame,c||o),Oe.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",H);for(let $=0;$<w.length;$++){let me=M[$];me!==null&&(M[$]=null,w[$].disconnect(me))}D=null,L=null,m.reset();for(let $ in g)delete g[$];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(_.width,_.height,!1),C!==null){let $=C.camera;$.fov=C.fov,$.zoom=C.zoom,$.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",B),s.addEventListener("inputsourceschange",H),y.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Oe=null,ye=null,ue=null;y.depth&&(ue=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Oe=y.stencil?Ti:vi,ye=y.stencil?Cs:Gn);let Ke={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ke),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),S=new tn(d.textureWidth,d.textureHeight,{format:hi,type:In,depthTexture:new li(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,Oe),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Oe={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),S=new tn(f.framebufferWidth,f.framebufferHeight,{format:hi,type:In,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function H($){for(let me=0;me<$.removed.length;me++){let Oe=$.removed[me],ye=M.indexOf(Oe);ye>=0&&(M[ye]=null,w[ye].disconnect(Oe))}for(let me=0;me<$.added.length;me++){let Oe=$.added[me],ye=M.indexOf(Oe);if(ye===-1){for(let Ke=0;Ke<w.length;Ke++)if(Ke>=M.length){M.push(Oe),ye=Ke;break}else if(M[Ke]===null){M[Ke]=Oe,ye=Ke;break}if(ye===-1)break}let ue=w[ye];ue&&ue.connect(Oe)}}function G($,me){me===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(me.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let me=$.near,Oe=$.far;m.texture!==null&&(m.depthNear>0&&(me=m.depthNear),m.depthFar>0&&(Oe=m.depthFar)),E.near=v.near=b.near=me,E.far=v.far=b.far=Oe,(D!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,L=E.far),E.layers.mask=$.layers.mask|6,b.layers.mask=E.layers.mask&-5,v.layers.mask=E.layers.mask&-3;let ye=$.parent,ue=E.cameras;G(E,ye);for(let Ke=0;Ke<ue.length;Ke++)G(ue[Ke],ye);E.projectionMatrix.copy(b.projectionMatrix),E.projectionMatrixInverse.copy(b.projectionMatrixInverse),C===null&&$.isPerspectiveCamera&&(C={camera:$,fov:$.fov,zoom:$.zoom}),W($,E,ye)};function W($,me,Oe){Oe===null?$.matrix.copy(me.matrixWorld):($.matrix.copy(Oe.matrixWorld),$.matrix.invert(),$.matrix.multiply(me.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(me.projectionMatrix),$.projectionMatrixInverse.copy(me.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ma*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function($){return g[$]};let ie=null;function ge($,me){if(h=me.getViewerPose(c||o),p=me,h!==null){let Oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(S,f.framebuffer),e.setRenderTarget(S));let ye=!1;Oe.length!==E.cameras.length&&(E.cameras.length=0,ye=!0);for(let Ve=0;Ve<Oe.length;Ve++){let dt=Oe[Ve],Mt=null;if(f!==null)Mt=f.getViewport(dt);else{let be=u.getViewSubImage(d,dt);Mt=be.viewport,Ve===0&&(e.setRenderTargetTextures(S,be.colorTexture,be.depthStencilTexture),e.setRenderTarget(S))}let le=R[Ve];le===void 0&&(le=new bn,le.layers.enable(Ve),le.viewport=new Ht,R[Ve]=le),le.matrix.fromArray(dt.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(dt.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ve===0&&(E.matrix.copy(le.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ye===!0&&E.cameras.push(le)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ve=u.getDepthInformation(Oe[0]);Ve&&Ve.isValid&&Ve.texture&&m.init(Ve,s.renderState)}if(ue&&ue.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ve=0;Ve<Oe.length;Ve++){let dt=Oe[Ve].camera;if(dt){let Mt=g[dt];Mt||(Mt=new Wr,g[dt]=Mt);let le=u.getCameraImage(dt);Mt.sourceTexture=le}}}}for(let Oe=0;Oe<w.length;Oe++){let ye=M[Oe],ue=w[Oe];ye!==null&&ue!==void 0&&ue.update(ye,me,c||o)}ie&&ie($,me),me.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:me}),p=null}let De=new $f;De.setAnimationLoop(ge),this.setAnimationLoop=function($){ie=$},this.dispose=function(){}}},Jx=new It,od=new ht;od.set(-1,0,0,0,1,0,0,0,1);function $x(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,sh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,A,S){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,S)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===sn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===sn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),A=y.envMap,S=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(Jx.makeRotationFromEuler(S)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(od),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===sn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kx(i,e,t,n){let s={},r={};function o(y,A){let S=A.program;n.uniformBlockBinding(y,S,s[y.id])}function a(y,A){let S=s[y.id];S===void 0&&(p(y),S=l(y),s[y.id]=S,y.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(y,w);let M=e.render.frame;r[y.id]!==M&&(c(y),r[y.id]=M)}function l(y){let A=i.createBuffer(),S=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],S=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let M=0,_=S.length;M<_;M++){let T=S[M];if(Array.isArray(T))for(let C=0,b=T.length;C<b;C++)h(T[C],M,C,w);else h(T,M,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,S,w){if(d(y,A,S,w)===!0){let M=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let C=0;C<_.length;C++){let b=_[C],v=x(b,!0);u(b,y.__data,T),T+=v.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function u(y,A,S){typeof y=="number"||typeof y=="boolean"?A[S]=y:y.isMatrix3?(A[S]=y.elements[0],A[S+1]=y.elements[1],A[S+2]=y.elements[2],A[S+3]=0,A[S+4]=y.elements[3],A[S+5]=y.elements[4],A[S+6]=y.elements[5],A[S+7]=0,A[S+8]=y.elements[6],A[S+9]=y.elements[7],A[S+10]=y.elements[8],A[S+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-S),S):y.toArray(A,S)}function d(y,A,S,w){let M=y.value,_=A+"_"+S;if(Array.isArray(M)){w[_]===void 0&&(w[_]=[]);let T=w[_],C=!1;for(let b=0;b<M.length;b++)f(M[b],T,b)===!0&&(C=!0);return C}return f(M,w,_)}function f(y,A,S){if(A[S]===void 0)return typeof y=="number"||typeof y=="boolean"?A[S]=y:ArrayBuffer.isView(y)?A[S]=y.slice():A[S]=y.clone(),!0;{let w=A[S];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return A[S]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let A=y.uniforms,S=0,w=16;for(let _=0,T=A.length;_<T;_++){let C=Array.isArray(A[_])?A[_]:[A[_]];for(let b=0,v=C.length;b<v;b++){let R=C[b],E=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[_])||Array.isArray(R.value),L=S;for(let B=0,H=E.length;B<H;B++){let G=E[B],W=x(G,D),ie=S%w,ge=ie%W.boundary,De=ie+ge;S+=ge,De!==0&&w-De<W.storage&&(S+=w-De),B===0&&(L=S),S+=W.storage}let F=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new F((S-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let M=S%w;return M>0&&(S+=w-M),y.__size=S,y.__cache={},this}function x(y,A){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=16,S.storage=48):y.isMatrix4?(S.boundary=16,S.storage=64):y.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(S.boundary=16,S.storage=y.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:g}}var jx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function Qx(){return wi===null&&(wi=new gs(jx,16,16,ts,Vn),wi.name="DFG_LUT",wi.minFilter=Cn,wi.magFilter=Cn,wi.wrapS=xi,wi.wrapT=xi,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var Dl=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=In}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([Ka,$a,Ja]),g=new Set([In,Gn,ar,Cs,qa,Ya]),y=new Uint32Array(4),A=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,M=null,_=[],T=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=$n,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,v=!1,R=null,E=null,D=null,L=null;this._outputColorSpace=Ot;let F=0,B=0,H=null,G=-1,W=null,ie=new Ht,ge=new Ht,De=null,$=new Ee(0),me=0,Oe=t.width,ye=t.height,ue=1,Ke=null,at=null,Ve=new Ht(0,0,Oe,ye),dt=new Ht(0,0,Oe,ye),Mt=!1,le=new Zi,be=new va,xe=!1,ke=!1,we=new It,ct=new U,Ze=new Ht,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vt=!1;function Ct(){return H===null?ue:1}let V=n;function Q(I,k){return t.getContext(I,k)}let K,oe,Z,Ge,Ae,Ne,N,P,q,fe,ce,Se,Re,se,re,Te,We,z,ne,de,ve,Le,Ue;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Fe,!1),V===null){let k="webgl2";if(V=Q(k,I),V===null)throw Q(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(I){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),st("WebGLRenderer: "+I.message),I}function rt(){K=new h1(V),K.init(),ve=new qx(V,K),oe=new Qg(V,K,e,ve),Z=new Wx(V,K),oe.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),E=V.createFramebuffer(),D=V.createFramebuffer(),L=V.createFramebuffer(),Ge=new d1(V),Ae=new Px,Ne=new Xx(V,K,Z,Ae,oe,ve,Ge),N=new c1(b),P=new fm(V),Le=new Kg(V,P),q=new u1(V,P,Ge,Le),fe=new m1(V,q,P,Le,Ge),z=new p1(V,oe,Ne),re=new e1(Ae),ce=new Rx(b,N,K,oe,Le,re),Se=new $x(b,Ae),Re=new Lx,se=new Bx(K),We=new $g(b,N,Z,fe,p,l),Te=new Hx(b,fe,oe),Ue=new Kx(V,Ge,oe,Z),ne=new jg(V,K,Ge),de=new f1(V,K,Ge),Ge.programs=ce.programs,b.capabilities=oe,b.extensions=K,b.properties=Ae,b.renderLists=Re,b.shadowMap=Te,b.state=Z,b.info=Ge}x!==In&&(C=new x1(x,t.width,t.height,a,s,r));let pe=new _h(b,V);this.xr=pe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=K.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=K.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return ue},this.setPixelRatio=function(I){I===void 0||I===ue||(ue=I,this.setSize(Oe,ye,!1))},this.getSize=function(I){return I.set(Oe,ye)},this.setSize=function(I,k,ee=!0){if(pe.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Oe=I,ye=k,t.width=Math.floor(I*ue),t.height=Math.floor(k*ue),ee===!0&&(t.style.width=I+"px",t.style.height=k+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,k)},this.getDrawingBufferSize=function(I){return I.set(Oe*ue,ye*ue).floor()},this.setDrawingBufferSize=function(I,k,ee){Oe=I,ye=k,ue=ee,t.width=Math.floor(I*ee),t.height=Math.floor(k*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,k)},this.setEffects=function(I){if(x===In){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let k=0;k<I.length;k++)if(I[k].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(ie)},this.getViewport=function(I){return I.copy(Ve)},this.setViewport=function(I,k,ee,Y){I.isVector4?Ve.set(I.x,I.y,I.z,I.w):Ve.set(I,k,ee,Y),Z.viewport(ie.copy(Ve).multiplyScalar(Ct()).round())},this.getScissor=function(I){return I.copy(dt)},this.setScissor=function(I,k,ee,Y){I.isVector4?dt.set(I.x,I.y,I.z,I.w):dt.set(I,k,ee,Y),Z.scissor(ge.copy(dt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){Z.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){Ke=I},this.setTransparentSort=function(I){at=I},this.getClearColor=function(I){return I.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(I=!0,k=!0,ee=!0){let Y=0;if(I){let J=!1;if(H!==null){let Pe=H.texture.format;J=m.has(Pe)}if(J){let Pe=H.texture.type,Xe=g.has(Pe),Ie=We.getClearColor(),ze=We.getClearAlpha(),et=Ie.r,lt=Ie.g,Tt=Ie.b;Xe?(y[0]=et,y[1]=lt,y[2]=Tt,y[3]=ze,V.clearBufferuiv(V.COLOR,0,y)):(A[0]=et,A[1]=lt,A[2]=Tt,A[3]=ze,V.clearBufferiv(V.COLOR,0,A))}else Y|=V.COLOR_BUFFER_BIT}k&&(Y|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Y|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&V.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Fe,!1),C!==null&&C.dispose(),We.dispose(),Re.dispose(),se.dispose(),Ne.dispose(),Ae.dispose(),N.dispose(),fe.dispose(),q.dispose(),Le.dispose(),Ue.dispose(),ce.dispose(),pe.dispose(),pe.removeEventListener("sessionstart",Hh),pe.removeEventListener("sessionend",Wh),as.stop()};function mt(I){I.preventDefault(),th("WebGLRenderer: Context Lost."),v=!0}function $e(){th("WebGLRenderer: Context Restored."),v=!1;let I=Ge.autoReset,k=Te.enabled,ee=Te.autoUpdate,Y=Te.needsUpdate,J=Te.type;rt(),Ge.autoReset=I,Te.enabled=k,Te.autoUpdate=ee,Te.needsUpdate=Y,Te.type=J}function Fe(I){st("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gt(I){let k=I.target;k.removeEventListener("dispose",gt),rn(k)}function rn(I){ei(I),Ae.remove(I)}function ei(I){let k=Ae.get(I).programs;k!==void 0&&(k.forEach(function(ee){ce.releaseProgram(ee)}),(I.isShaderMaterial||I.isNodeMaterial)&&ce.releaseShaderCache(I))}this.renderBufferDirect=function(I,k,ee,Y,J,Pe){k===null&&(k=pt);let Xe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Ie=Jd(I,k,ee,Y,J);Z.setMaterial(Y,Xe);let ze=ee.index,et=1;if(Y.wireframe===!0){if(ze=q.getWireframeAttribute(ee),ze===void 0)return;et=2}let lt=ee.drawRange,Tt=ee.attributes.position,Je=lt.start*et,St=(lt.start+lt.count)*et;Pe!==null&&(Je=Math.max(Je,Pe.start*et),St=Math.min(St,(Pe.start+Pe.count)*et)),ze!==null?(Je=Math.max(Je,0),St=Math.min(St,ze.count)):Tt!=null&&(Je=Math.max(Je,0),St=Math.min(St,Tt.count));let Qt=St-Je;if(Qt<0||Qt===1/0)return;Le.setup(J,Y,Ie,ee,ze);let kt,zt=ne;if(ze!==null&&(kt=P.get(ze),zt=de,zt.setIndex(kt)),J.isMesh)Y.wireframe===!0?(Z.setLineWidth(Y.wireframeLinewidth*Ct()),zt.setMode(V.LINES)):zt.setMode(V.TRIANGLES);else if(J.isLine){let xn=Y.linewidth;xn===void 0&&(xn=1),Z.setLineWidth(xn*Ct()),J.isLineSegments?zt.setMode(V.LINES):J.isLineLoop?zt.setMode(V.LINE_LOOP):zt.setMode(V.LINE_STRIP)}else J.isPoints?zt.setMode(V.POINTS):J.isSprite&&zt.setMode(V.TRIANGLES);if(J.isBatchedMesh)if(K.get("WEBGL_multi_draw"))zt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let xn=J._multiDrawStarts,qe=J._multiDrawCounts,An=J._multiDrawCount,Dt=ze?P.get(ze).bytesPerElement:1,ls=Ae.get(Y).currentProgram.getUniforms();for(let _n=0;_n<An;_n++)ls.setValue(V,"_gl_DrawID",_n),zt.render(xn[_n]/Dt,qe[_n])}else if(J.isInstancedMesh)zt.renderInstances(Je,Qt,J.count);else if(ee.isInstancedBufferGeometry){let xn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,xn);zt.renderInstances(Je,Qt,qe)}else zt.render(Je,Qt)};function Vh(I,k,ee,Y){R!==null&&I.isNodeMaterial&&R.setObject(Y,I),xe===!0&&re.setState(I,ee,!1),I.transparent===!0&&I.side===Xt&&I.forceSinglePass===!1?(I.side=sn,I.needsUpdate=!0,vr(I,k,Y),I.side=Qi,I.needsUpdate=!0,vr(I,k,Y),I.side=Xt):vr(I,k,Y)}this.compile=function(I,k,ee=null){ee===null&&(ee=I),R!==null&&R.renderStart(I,k,ee),M=se.get(ee),M.init(k),T.push(M),ee.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),I!==ee&&I.traverseVisible(function(J){J.isLight&&J.layers.test(k.layers)&&(M.pushLight(J),J.castShadow&&M.pushShadow(J))}),M.setupLights(),R!==null&&R.updateLights(M.state.lightsArray),ke=this.localClippingEnabled,xe=re.init(this.clippingPlanes,ke),xe===!0&&re.setGlobalState(this.clippingPlanes,k),R!==null&&Te.render(M.state.shadowsArray,ee,k);let Y=new Set;return I.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Pe=J.material;if(Pe)if(Array.isArray(Pe))for(let Xe=0;Xe<Pe.length;Xe++){let Ie=Pe[Xe];Vh(Ie,ee,k,J),Y.add(Ie)}else Vh(Pe,ee,k,J),Y.add(Pe)}),M=T.pop(),R!==null&&R.renderEnd(),Y},this.compileAsync=function(I,k,ee=null){let Y=this.compile(I,k,ee);return new Promise(J=>{function Pe(){if(Y.forEach(function(Xe){let ze=Ae.get(Xe).currentProgram;(ze===void 0||ze.isReady())&&Y.delete(Xe)}),Y.size===0){J(I);return}setTimeout(Pe,10)}K.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Wl=null;function Yd(I){Wl&&Wl(I)}function Hh(){as.stop()}function Wh(){as.start()}let as=new $f;as.setAnimationLoop(Yd),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(I){Wl=I,pe.setAnimationLoop(I),I===null?as.stop():as.start()},pe.addEventListener("sessionstart",Hh),pe.addEventListener("sessionend",Wh),this.render=function(I,k){if(k!==void 0&&k.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;R!==null&&R.renderStart(I,k);let ee=pe.enabled===!0&&pe.isPresenting===!0,Y=C!==null&&(H===null||ee)&&C.begin(b,H);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),pe.enabled===!0&&pe.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(pe.cameraAutoUpdate===!0&&pe.updateCamera(k),k=pe.getCamera()),I.isScene===!0&&I.onBeforeRender(b,I,k,H),M=se.get(I,T.length),M.init(k),M.state.textureUnits=Ne.getTextureUnits(),T.push(M),we.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?be.setFromArrayCamera(k):le.setFromProjectionMatrix(we,Yn,k.reversedDepth),ke=this.localClippingEnabled,xe=re.init(this.clippingPlanes,ke),w=Re.get(I,_.length),w.init(),_.push(w),this.info.render.frame++,pe.enabled===!0&&pe.isPresenting===!0){let Xe=b.xr.getDepthSensingMesh();Xe!==null&&Xl(Xe,k,-1/0,b.sortObjects)}Xl(I,k,0,b.sortObjects),w.finish(),R!==null&&R.updateLights(M.state.lightsArray),b.sortObjects===!0&&w.sort(Ke,at),vt=pe.enabled===!1||pe.isPresenting===!1||pe.hasDepthSensing()===!1,vt&&We.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),xe===!0&&re.beginShadows();let J=M.state.shadowsArray;if(Te.render(J,I,k),xe===!0&&re.endShadows(),(Y&&C.hasRenderPass())===!1){let Xe=w.opaque,Ie=w.transmissive;if(M.setupLights(),k.isArrayCamera){let ze=k.cameras;if(Ie.length>0)for(let et=0,lt=ze.length;et<lt;et++){let Tt=ze[et];qh(Xe,Ie,I,Tt)}vt&&We.render(I);for(let et=0,lt=ze.length;et<lt;et++){let Tt=ze[et];Xh(w,I,Tt,Tt.viewport)}}else Ie.length>0&&qh(Xe,Ie,I,k),vt&&We.render(I),Xh(w,I,k)}H!==null&&B===0&&(Ne.updateMultisampleRenderTarget(H),Ne.updateRenderTargetMipmap(H)),Y&&C.end(b),I.isScene===!0&&I.onAfterRender(b,I,k),Le.resetDefaultState(),G=-1,W=null,T.pop(),T.length>0?(M=T[T.length-1],Ne.setTextureUnits(M.state.textureUnits),xe===!0&&re.setGlobalState(b.clippingPlanes,M.state.camera)):M=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,R!==null&&R.renderEnd()};function Xl(I,k,ee,Y){if(I.visible===!1)return;if(I.layers.test(k.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(k);else if(I.isLight)M.pushLight(I),I.castShadow&&M.pushShadow(I);else if(I.isSprite){let Xe=k.isArrayCamera?be:le;if(!I.frustumCulled||I.intersectsFrustum(Xe)){Y&&Ze.setFromMatrixPosition(I.matrixWorld).applyMatrix4(we);let Ie=fe.update(I),ze=I.material;ze.visible&&w.push(I,Ie,ze,ee,Ze.z,null,k)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=k.isArrayCamera?be:le;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let Ie=fe.update(I),ze=I.material;if(Y&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ze.copy(I.boundingSphere.center)):(Ie.boundingSphere===null&&Ie.computeBoundingSphere(),Ze.copy(Ie.boundingSphere.center)),Ze.applyMatrix4(I.matrixWorld).applyMatrix4(we)),Array.isArray(ze)){let et=Ie.groups;for(let lt=0,Tt=et.length;lt<Tt;lt++){let Je=et[lt],St=ze[Je.materialIndex];St&&St.visible&&w.push(I,Ie,St,ee,Ze.z,Je,k)}}else ze.visible&&w.push(I,Ie,ze,ee,Ze.z,null,k)}}}let Pe=I.children;for(let Xe=0,Ie=Pe.length;Xe<Ie;Xe++)Xl(Pe[Xe],k,ee,Y)}function Xh(I,k,ee,Y){let{opaque:J,transmissive:Pe,transparent:Xe}=I;M.setupLightsView(ee),xe===!0&&re.setGlobalState(b.clippingPlanes,ee),Y&&Z.viewport(ie.copy(Y)),J.length>0&&Ao(J,k,ee),Pe.length>0&&Ao(Pe,k,ee),Xe.length>0&&Ao(Xe,k,ee),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function qh(I,k,ee,Y){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[Y.id]===void 0){let Je=K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[Y.id]=new tn(1,1,{generateMipmaps:!0,type:Je?Vn:In,minFilter:Es,samples:Math.max(4,oe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:wt.workingColorSpace})}let Pe=M.state.transmissionRenderTarget[Y.id],Xe=Y.viewport||ie;Pe.setSize(Xe.z*b.transmissionResolutionScale,Xe.w*b.transmissionResolutionScale);let Ie=b.getRenderTarget(),ze=b.getActiveCubeFace(),et=b.getActiveMipmapLevel();b.setRenderTarget(Pe),b.getClearColor($),me=b.getClearAlpha(),me<1&&b.setClearColor(16777215,.5),b.clear(),vt&&We.render(ee);let lt=b.toneMapping;b.toneMapping=$n;let Tt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),M.setupLightsView(Y),xe===!0&&re.setGlobalState(b.clippingPlanes,Y),Ao(I,ee,Y),Ne.updateMultisampleRenderTarget(Pe),Ne.updateRenderTargetMipmap(Pe),K.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let St=0,Qt=k.length;St<Qt;St++){let kt=k[St],{object:zt,geometry:xn,material:qe,group:An}=kt;if(qe.side===Xt&&zt.layers.test(Y.layers)){let Dt=qe.side;qe.side=sn,qe.needsUpdate=!0,Yh(zt,ee,Y,xn,qe,An),qe.side=Dt,qe.needsUpdate=!0,Je=!0}}Je===!0&&(Ne.updateMultisampleRenderTarget(Pe),Ne.updateRenderTargetMipmap(Pe))}b.setRenderTarget(Ie,ze,et),b.setClearColor($,me),Tt!==void 0&&(Y.viewport=Tt),b.toneMapping=lt}function Ao(I,k,ee){let Y=k.isScene===!0?k.overrideMaterial:null;for(let J=0,Pe=I.length;J<Pe;J++){let Xe=I[J],{object:Ie,geometry:ze,group:et}=Xe,lt=Xe.material;lt.allowOverride===!0&&Y!==null&&(lt=Y),Ie.layers.test(ee.layers)&&Yh(Ie,k,ee,ze,lt,et)}}function Yh(I,k,ee,Y,J,Pe){R!==null&&J.isNodeMaterial&&R.setObject(I,J),I.onBeforeRender(b,k,ee,Y,J,Pe),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),J.onBeforeRender(b,k,ee,Y,I,Pe),J.transparent===!0&&J.side===Xt&&J.forceSinglePass===!1?(J.side=sn,J.needsUpdate=!0,b.renderBufferDirect(ee,k,Y,J,I,Pe),J.side=Qi,J.needsUpdate=!0,b.renderBufferDirect(ee,k,Y,J,I,Pe),J.side=Xt):b.renderBufferDirect(ee,k,Y,J,I,Pe),I.onAfterRender(b,k,ee,Y,J,Pe)}function Zh(I){let k=0;for(let ee of I)ee.texture!==null&&k++;return k}function vr(I,k,ee){k.isScene!==!0&&(k=pt);let Y=Ae.get(I),J=M.state.lights,Pe=M.state.shadowsArray,Xe=J.state.version,Ie=ce.getParameters(I,J.state,Pe,k,ee,M.state.lightProbeGridArray),ze=ce.getProgramCacheKey(Ie),et=Y.programs;Y.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?k.environment:null,Y.fog=k.fog;let lt=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;Y.envMap=N.get(I.envMap||Y.environment,lt),Y.envMapRotation=Y.environment!==null&&I.envMap===null?k.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",gt),et=new Map,Y.programs=et,Y.programVariants=new Map);let Tt=et.get(ze);if(Tt!==void 0){if(Y.currentProgram===Tt&&Y.lightsStateVersion===Xe)return $h(I,Ie),Tt}else Ie.uniforms=ce.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ee,Ie),I.onBeforeCompile(Ie,b),Tt=ce.acquireProgram(Ie,ze),et.set(ze,Tt),Y.uniforms=Ie.uniforms;let Je=Y.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=re.uniform),$h(I,Ie),Y.needsLights=Kd(I),Y.lightsStateVersion=Xe,Y.needsLights&&(Je.ambientLightColor.value=J.state.ambient,Je.sunLights.value=J.state.sun,Je.sunLightShadows.value=J.state.sunShadow,Je.directionalLights.value=J.state.directional,Je.directionalLightShadows.value=J.state.directionalShadow,Je.spotLights.value=J.state.spot,Je.spotLightShadows.value=J.state.spotShadow,Je.rectAreaLights.value=J.state.rectArea,Je.ltc_1.value=J.state.rectAreaLTC1,Je.ltc_2.value=J.state.rectAreaLTC2,Je.pointLights.value=J.state.point,Je.pointLightShadows.value=J.state.pointShadow,Je.hemisphereLights.value=J.state.hemi,Je.sunShadowMatrix.value=J.state.sunShadowMatrix,Je.sunShadowCascade.value=J.state.sunShadowCascade,Je.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Je.spotLightMatrix.value=J.state.spotLightMatrix,Je.spotLightMap.value=J.state.spotLightMap,Je.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Zh(M.state.lightProbeGridArray),Y.currentProgram=Tt,Y.uniformsList=null,Tt}function Zd(I,k,ee,Y,J){let Pe=Ae.get(I),Xe=Pe.currentProgram.id+","+Y+","+J,Ie=Pe.programVariants.get(Xe);return Ie===void 0?(Ie=vr(I,k,ee),Pe.programVariants.set(Xe,Ie)):(Pe.currentProgram=Ie,Pe.uniformsList=null,Pe.outputColorSpace=Y,Pe.toneMapping=J),Ie}function Jh(I){if(I.uniformsList===null){let k=I.currentProgram.getUniforms();I.uniformsList=hr.seqWithValue(k.seq,I.uniforms)}return I.uniformsList}function $h(I,k){let ee=Ae.get(I);ee.outputColorSpace=k.outputColorSpace,ee.batching=k.batching,ee.batchingColor=k.batchingColor,ee.instancing=k.instancing,ee.instancingColor=k.instancingColor,ee.instancingMorph=k.instancingMorph,ee.skinning=k.skinning,ee.morphTargets=k.morphTargets,ee.morphNormals=k.morphNormals,ee.morphColors=k.morphColors,ee.morphTargetsCount=k.morphTargetsCount,ee.numClippingPlanes=k.numClippingPlanes,ee.numIntersection=k.numClipIntersection,ee.vertexAlphas=k.vertexAlphas,ee.vertexTangents=k.vertexTangents,ee.toneMapping=k.toneMapping}function Jd(I,k,ee,Y,J){k.isScene!==!0&&(k=pt),Ne.resetTextureUnits();let Pe=k.fog,Xe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?k.environment:null,Ie=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:wt.workingColorSpace,ze=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,et=N.get(Y.envMap||Xe,ze),lt=Y.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,Tt=!!ee.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Je=!!ee.morphAttributes.position,St=!!ee.morphAttributes.normal,Qt=!!ee.morphAttributes.color,kt=$n;Y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(kt=b.toneMapping);let zt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,xn=zt!==void 0?zt.length:0,qe=Ae.get(Y),An=M.state.lights;if(xe===!0&&(ke===!0||I!==W)){let qt=I===W&&Y.id===G;re.setState(Y,I,qt)}let Dt=!1,ls=!1;Y.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==An.state.version||J.isBatchedMesh&&qe.batching===!1||!J.isBatchedMesh&&qe.batching===!0||J.isBatchedMesh&&qe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&qe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&qe.instancing===!1||!J.isInstancedMesh&&qe.instancing===!0||J.isSkinnedMesh&&qe.skinning===!1||!J.isSkinnedMesh&&qe.skinning===!0||J.isInstancedMesh&&qe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&qe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&qe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&qe.instancingMorph===!1&&J.morphTexture!==null||qe.envMap!==et||Y.fog===!0&&qe.fog!==Pe||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==re.numPlanes||qe.numIntersection!==re.numIntersection)||qe.vertexAlphas!==lt||qe.vertexTangents!==Tt||qe.morphTargets!==Je||qe.morphNormals!==St||qe.morphColors!==Qt||qe.morphTargetsCount!==xn||qe.numLightProbeGrids!==Zh(M.state.lightProbeGridArray)?Dt=!0:(qe.outputColorSpace!==Ie||qe.toneMapping!==kt)&&(ls=!0):(Dt=!0,qe.__version=Y.version);let _n=qe.currentProgram;(Dt===!0||ls===!0)&&(_n=ls===!0?Zd(Y,k,J,Ie,kt):vr(Y,k,J),R&&Y.isNodeMaterial&&R.onUpdateProgram(Y,_n,qe));let Eo=!1,Vi=!1,cs=!1,Pt=_n.getUniforms(),dn=qe.uniforms;if(Z.useProgram(_n.program)&&(Eo=!0,Vi=!0,cs=!0),Y.id!==G&&(G=Y.id,Vi=!0),Eo||W!==I){Z.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",I.projectionMatrix),Pt.setValue(V,"viewMatrix",I.matrixWorldInverse);let cn=Pt.map.cameraPosition;cn!==void 0&&cn.setValue(V,ct.setFromMatrixPosition(I.matrixWorld)),oe.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),W!==I&&(W=I,Vi=!0,cs=!0)}if(qe.needsLights&&(An.state.sunShadowMap.length>0&&Pt.setValue(V,"sunShadowMap",An.state.sunShadowMap,Ne),An.state.directionalShadowMap.length>0&&Pt.setValue(V,"directionalShadowMap",An.state.directionalShadowMap,Ne),An.state.spotShadowMap.length>0&&Pt.setValue(V,"spotShadowMap",An.state.spotShadowMap,Ne),An.state.pointShadowMap.length>0&&Pt.setValue(V,"pointShadowMap",An.state.pointShadowMap,Ne)),J.isSkinnedMesh){Pt.setOptional(V,J,"bindMatrix"),Pt.setOptional(V,J,"bindMatrixInverse");let qt=J.skeleton;qt&&(qt.boneTexture===null&&qt.computeBoneTexture(),Pt.setValue(V,"boneTexture",qt.boneTexture,Ne))}J.isBatchedMesh&&(Pt.setOptional(V,J,"batchingTexture"),Pt.setValue(V,"batchingTexture",J._matricesTexture,Ne),Pt.setOptional(V,J,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",J._indirectTexture,Ne),Pt.setOptional(V,J,"batchingColorTexture"),J._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",J._colorsTexture,Ne));let ti=ee.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&z.update(J,ee,_n),(Vi||qe.receiveShadow!==J.receiveShadow)&&(qe.receiveShadow=J.receiveShadow,Pt.setValue(V,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&k.environment!==null&&(dn.envMapIntensity.value=k.environmentIntensity),dn.dfgLUT!==void 0&&(dn.dfgLUT.value=Qx()),Vi){if(Pt.setValue(V,"toneMappingExposure",b.toneMappingExposure),qe.needsLights&&$d(dn,cs),Pe&&Y.fog===!0&&Se.refreshFogUniforms(dn,Pe),Se.refreshMaterialUniforms(dn,Y,ue,ye,M.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let qt=S,cn=0;for(let pi of M.state.lightProbeGridArray)pi.texture!==null&&(qt.textures[cn]=pi.texture,qt.min[cn]=pi.boundingBox.min,qt.max[cn]=pi.boundingBox.max,qt.resolution[cn]=pi.resolution,qt.intensity[cn]=pi.intensity,cn++);for(let pi in qt)qt[pi].length=cn;dn.probesSH.value=qt.textures,dn.probesMin.value=qt.min,dn.probesMax.value=qt.max,dn.probesResolution.value=qt.resolution,dn.probesIntensity.value=qt.intensity}hr.upload(V,Jh(qe),dn,Ne)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(hr.upload(V,Jh(qe),dn,Ne),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Pt.setValue(V,"center",J.center),Pt.setValue(V,"modelViewMatrix",J.modelViewMatrix),Pt.setValue(V,"normalMatrix",J.normalMatrix),Pt.setValue(V,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let qt=Y.uniformsGroups;for(let cn=0,pi=qt.length;cn<pi;cn++){let jh=qt[cn];Ue.update(jh,_n),Ue.bind(jh,_n)}}return _n}function $d(I,k){I.ambientLightColor.needsUpdate=k,I.sunLights.needsUpdate=k,I.sunLightShadows.needsUpdate=k,I.directionalLights.needsUpdate=k,I.directionalLightShadows.needsUpdate=k,I.pointLights.needsUpdate=k,I.pointLightShadows.needsUpdate=k,I.spotLights.needsUpdate=k,I.spotLightShadows.needsUpdate=k,I.rectAreaLights.needsUpdate=k,I.hemisphereLights.needsUpdate=k}function Kd(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(I,k,ee){let Y=Ae.get(I);Y.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),Ae.get(I.texture).__webglTexture=k,Ae.get(I.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:ee,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,k){let ee=Ae.get(I);ee.__webglFramebuffer=k,ee.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(I,k=0,ee=0){H=I,F=k,B=ee;let Y=null,J=!1,Pe=!1;if(I){let Ie=Ae.get(I);if(Ie.__useDefaultFramebuffer!==void 0){Z.bindFramebuffer(V.FRAMEBUFFER,Ie.__webglFramebuffer),ie.copy(I.viewport),ge.copy(I.scissor),De=I.scissorTest,Z.viewport(ie),Z.scissor(ge),Z.setScissorTest(De),G=-1;return}else if(Ie.__webglFramebuffer===void 0)Ne.setupRenderTarget(I);else if(Ie.__hasExternalTextures)Ne.rebindTextures(I,Ae.get(I.texture).__webglTexture,Ae.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let lt=I.depthTexture;if(Ie.__boundDepthTexture!==lt){if(lt!==null&&Ae.has(lt)&&(I.width!==lt.image.width||I.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(I)}}let ze=I.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Pe=!0);let et=Ae.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(et[k])?Y=et[k][ee]:Y=et[k],J=!0):I.samples>0&&Ne.useMultisampledRTT(I)===!1?Y=Ae.get(I).__webglMultisampledFramebuffer:Array.isArray(et)?Y=et[ee]:Y=et,ie.copy(I.viewport),ge.copy(I.scissor),De=I.scissorTest}else ie.copy(Ve).multiplyScalar(ue).round(),ge.copy(dt).multiplyScalar(ue).round(),De=Mt;if(ee!==0&&(Y=E),Z.bindFramebuffer(V.FRAMEBUFFER,Y)&&Z.drawBuffers(I,Y),Z.viewport(ie),Z.scissor(ge),Z.setScissorTest(De),J){let Ie=Ae.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ie.__webglTexture,ee)}else if(Pe){let Ie=k;for(let ze=0;ze<I.textures.length;ze++){let et=Ae.get(I.textures[ze]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+ze,et.__webglTexture,ee,Ie)}}else if(I!==null&&ee!==0){let Ie=Ae.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ie.__webglTexture,ee)}G=-1};function Kh(I){let k=Ae.get(I);return(k.__readFormat!==I.format||k.__readType!==I.type)&&(k.__readFormat=I.format,k.__readType=I.type,k.__formatReadable=oe.textureFormatReadable(I.format),k.__typeReadable=oe.textureTypeReadable(I.type)),k}this.readRenderTargetPixels=function(I,k,ee,Y,J,Pe,Xe,Ie=0){if(!(I&&I.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze){let et=Z.getBoundFramebuffer(V.READ_FRAMEBUFFER);Z.bindFramebuffer(V.READ_FRAMEBUFFER,ze);try{let lt=I.textures[Ie],Tt=lt.format,Je=lt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let St=Kh(lt);if(St.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(St.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=I.width-Y&&ee>=0&&ee<=I.height-J&&V.readPixels(k,ee,Y,J,ve.convert(Tt),ve.convert(Je),Pe)}finally{Z.bindFramebuffer(V.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,k,ee,Y,J,Pe,Xe,Ie=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ae.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(ze=ze[Xe]),Array.isArray(ze)&&(ze=ze[0]),ze)if(k>=0&&k<=I.width-Y&&ee>=0&&ee<=I.height-J){let et=Z.getBoundFramebuffer(V.READ_FRAMEBUFFER);Z.bindFramebuffer(V.READ_FRAMEBUFFER,ze);let lt=I.textures[Ie],Tt=lt.format,Je=lt.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ie);let St=Kh(lt);if(St.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(St.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.bufferData(V.PIXEL_PACK_BUFFER,Pe.byteLength,V.STREAM_READ),V.readPixels(k,ee,Y,J,ve.convert(Tt),ve.convert(Je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),Z.bindFramebuffer(V.READ_FRAMEBUFFER,et);let kt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await vf(V,kt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qt),V.deleteSync(kt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,k=null,ee=0){let Y=Math.pow(2,-ee),J=Math.floor(I.image.width*Y),Pe=Math.floor(I.image.height*Y),Xe=k!==null?k.x:0,Ie=k!==null?k.y:0;Ne.setTexture2D(I,0),Z.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Xe,Ie,J,Pe),Z.unbindTexture()},this.copyTextureToTexture=function(I,k,ee=null,Y=null,J=0,Pe=0){let Xe,Ie,ze,et,lt,Tt,Je,St,Qt,kt=I.isCompressedTexture?I.mipmaps[Pe]:I.image;if(ee!==null)Xe=ee.max.x-ee.min.x,Ie=ee.max.y-ee.min.y,ze=ee.isBox3?ee.max.z-ee.min.z:1,et=ee.min.x,lt=ee.min.y,Tt=ee.isBox3?ee.min.z:0;else{let Pt=Math.pow(2,-J);Xe=Math.floor(I.width*Pt),Ie=Math.floor(I.height*Pt),I.isDataArrayTexture?ze=kt.depth:I.isData3DTexture?ze=Math.floor(kt.depth*Pt):ze=1,et=0,lt=0,Tt=0}Y!==null?(Je=Y.x,St=Y.y,Qt=Y.z):(Je=0,St=0,Qt=0);let zt=ve.convert(k.format),xn=ve.convert(k.type),qe;k.isData3DTexture?(Ne.setTexture3D(k,0),qe=V.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Ne.setTexture2DArray(k,0),qe=V.TEXTURE_2D_ARRAY):(Ne.setTexture2D(k,0),qe=V.TEXTURE_2D),Z.activeTexture(V.TEXTURE0),Z.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,k.flipY),Z.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),Z.pixelStorei(V.UNPACK_ALIGNMENT,k.unpackAlignment);let An=Z.getParameter(V.UNPACK_ROW_LENGTH),Dt=Z.getParameter(V.UNPACK_IMAGE_HEIGHT),ls=Z.getParameter(V.UNPACK_SKIP_PIXELS),_n=Z.getParameter(V.UNPACK_SKIP_ROWS),Eo=Z.getParameter(V.UNPACK_SKIP_IMAGES);Z.pixelStorei(V.UNPACK_ROW_LENGTH,kt.width),Z.pixelStorei(V.UNPACK_IMAGE_HEIGHT,kt.height),Z.pixelStorei(V.UNPACK_SKIP_PIXELS,et),Z.pixelStorei(V.UNPACK_SKIP_ROWS,lt),Z.pixelStorei(V.UNPACK_SKIP_IMAGES,Tt);let Vi=I.isDataArrayTexture||I.isData3DTexture,cs=k.isDataArrayTexture||k.isData3DTexture;if(I.isDepthTexture){let Pt=Ae.get(I),dn=Ae.get(k),ti=Ae.get(Pt.__renderTarget),qt=Ae.get(dn.__renderTarget);Z.bindFramebuffer(V.READ_FRAMEBUFFER,ti.__webglFramebuffer),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let cn=0;cn<ze;cn++)Vi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.get(I).__webglTexture,J,Tt+cn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ae.get(k).__webglTexture,Pe,Qt+cn)),V.blitFramebuffer(et,lt,et+Xe,lt+Ie,Je,St,Je+Xe,St+Ie,V.DEPTH_BUFFER_BIT,V.NEAREST);Z.bindFramebuffer(V.READ_FRAMEBUFFER,null),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(J!==0||I.isRenderTargetTexture||Ae.has(I)){let Pt=Ae.get(I),dn=Ae.get(k);Z.bindFramebuffer(V.READ_FRAMEBUFFER,D),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let ti=0;ti<ze;ti++)Vi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,J,Tt+ti):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,J),cs?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,dn.__webglTexture,Pe,Qt+ti):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,dn.__webglTexture,Pe),J!==0?V.blitFramebuffer(et,lt,et+Xe,lt+Ie,Je,St,Je+Xe,St+Ie,V.COLOR_BUFFER_BIT,V.NEAREST):cs?V.copyTexSubImage3D(qe,Pe,Je,St,Qt+ti,et,lt,Xe,Ie):V.copyTexSubImage2D(qe,Pe,Je,St,et,lt,Xe,Ie);Z.bindFramebuffer(V.READ_FRAMEBUFFER,null),Z.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else cs?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(qe,Pe,Je,St,Qt,Xe,Ie,ze,zt,xn,kt.data):k.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,Pe,Je,St,Qt,kt.width,kt.height,ze,zt,kt.data):V.texSubImage3D(qe,Pe,Je,St,Qt,Xe,Ie,ze,zt,xn,kt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Pe,Je,St,Xe,Ie,zt,xn,kt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Pe,Je,St,kt.width,kt.height,zt,kt.data):V.texSubImage2D(V.TEXTURE_2D,Pe,Je,St,Xe,Ie,zt,xn,kt);Z.pixelStorei(V.UNPACK_ROW_LENGTH,An),Z.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt),Z.pixelStorei(V.UNPACK_SKIP_PIXELS,ls),Z.pixelStorei(V.UNPACK_SKIP_ROWS,_n),Z.pixelStorei(V.UNPACK_SKIP_IMAGES,Eo),Pe===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),Z.unbindTexture()},this.initRenderTarget=function(I){Ae.get(I).__webglFramebuffer===void 0&&Ne.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ne.setTextureCube(I,0):I.isData3DTexture?Ne.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ne.setTexture2DArray(I,0):Ne.setTexture2D(I,0),Z.unbindTexture()},this.resetState=function(){F=0,B=0,H=null,Z.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=wt._getDrawingBufferColorSpace(e),t.unpackColorSpace=wt._getUnpackColorSpace()}};var Fl=class extends Yi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ft;e.deleteAttribute("uv");let t=new gn({side:sn}),n=new gn,s=new bs(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ot(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Fn(e,n,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new ot(e,pr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ot(e,pr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ot(e,pr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ot(e,pr(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ot(e,pr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ot(e,pr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function pr(i){return new Qr({color:0,emissive:16777215,emissiveIntensity:i})}var _o=new U;function Kn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_o.copy(e),_o[n]=0,_o.normalize();let c=.5*o/(o+a),h=1-_o.angleTo(i)/l;return Math.sign(_o[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Ol=class i extends Ft{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new U,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[y+0]=Kn(x,c,"z","y",r,n),f[y+1]=1-Kn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[y+0]=1-Kn(x,c,"z","y",r,n),f[y+1]=1-Kn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[y+0]=1-Kn(x,c,"x","z",r,e),f[y+1]=Kn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[y+0]=1-Kn(x,c,"x","z",r,e),f[y+1]=1-Kn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[y+0]=1-Kn(x,c,"x","y",r,e),f[y+1]=1-Kn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[y+0]=Kn(x,c,"x","y",r,e),f[y+1]=1-Kn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ln=i=>{let e=[...String(i)].reduce((t,n)=>Math.imul(t^n.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},O=(i,{r:e=.8,m:t=0,e:n,ei:s=1,mapa:r,relieve:o,rep:a,dos:l,plano:c}={})=>{let h=new gn({color:i,roughness:e,metalness:t,...n&&{emissive:n,emissiveIntensity:s},...l&&{side:Xt},flatShading:!!c});return r&&(h.map=a?e_(r,a):r,o&&(h.bumpMap=h.map,h.bumpScale=o)),h},e_=(i,[e,t])=>{let n=i.clone();return n.wrapS=n.wrapT=Pn,n.repeat.set(e,t),n.needsUpdate=!0,n},Ye=(i,e="#cccccc")=>i==="metal"?O(e,{m:1,r:.24}):i==="oro"?O("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):i==="cristal"?new hn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:Xt,depthWrite:!1}):i==="luz"?O(e,{e,ei:2.2}):i==="madera"?O("#ffffff",{mapa:Nt("madera"),r:.75,relieve:1}):i==="mate"?O(e,{r:1}):new hn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function X(i,e,t,n,s=.02){let r=new ot(s>.004?new Ol(i,e,t,3,Math.min(s,i/2.01,e/2.01,t/2.01)):new Ft(i,e,t),n);return r.castShadow=r.receiveShadow=!0,r}var te=(i,e,t=0,n=0,s=0)=>{let r=new ot(i,e);return r.castShadow=r.receiveShadow=!0,r.position.set(t,n,s),r};function Tn(i,e,t,n=!0){let s=new Fn(i,e,t.length),r=new Zt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r??[0,0,0]),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new Ee(o.c))}),s.castShadow=n,s.receiveShadow=!0,s.frustumCulled=!1,s}var vh=new Map;function Nt(i){if(vh.has(i))return vh.get(i);let e=512,t=new OffscreenCanvas(e,e),n=t.getContext("2d"),s=ln(i),r=(a,l)=>{for(let c=0;c<a;c++){n.fillStyle=s()<.5?`rgba(0,0,0,${l*s()})`:`rgba(255,255,255,${l*s()})`;let h=1+s()*5;n.fillRect(s()*e,s()*e,h,h)}};if(i==="huellas"){n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=s()*e,c=s()*e;n.strokeStyle=`rgba(${s()<.5?60:190},${s()<.5?60:190},120,.3)`,n.lineWidth=3;for(let h=1;h<7;h++)n.beginPath(),n.ellipse(l,c,h*7,h*9,a,0,5),n.stroke()}for(let a=0;a<60;a++){let l=s()*e,c=s()*e,h=n.createRadialGradient(l,c,0,l,c,50);h.addColorStop(0,s()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),h.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=h,n.fillRect(l-50,c-50,100,100)}}if(i==="adoquin"){n.fillStyle="#4d525b",n.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+s()*60;n.fillStyle=`rgb(${c},${c+3},${c+10})`,n.beginPath(),n.roundRect(l*57+(a%2?28:0)-14+s()*4,a*57+3+s()*4,48+s()*5,48+s()*4,14),n.fill()}r(3e3,.12)}else if(i==="madera"){n.fillStyle="#9a6b3f",n.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=s()*20-10;n.fillStyle=`rgb(${154+l},${107+l},${63+l})`,n.fillRect(a*128,0,125,e),n.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){n.beginPath();let h=a*128+s()*122;n.moveTo(h,0),n.bezierCurveTo(h+8*s(),170,h-8*s(),340,h,e),n.lineWidth=.6+s()*1.6,n.stroke()}n.fillStyle="#3a2412",n.fillRect(a*128+125,0,3,e)}}else if(i==="ladrillo"){n.fillStyle="#c9bfae",n.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=s()*34;n.fillStyle=`rgb(${228-c},${219-c},${200-c})`,n.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}r(2500,.08)}else if(i==="hierba"){n.fillStyle="#5aa236",n.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)n.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][s()*4|0],n.fillRect(s()*e,s()*e,2,3+s()*7)}else if(i==="arena"){n.fillStyle="#ecd29a",n.fillRect(0,0,e,e),r(9e3,.1),n.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){n.lineWidth=3,n.beginPath();let l=a*20;n.moveTo(0,l),n.bezierCurveTo(170,l+14,340,l-14,e,l),n.stroke()}}else if(i==="roca"){n.fillStyle="#8b8d92",n.fillRect(0,0,e,e),r(9e3,.16);for(let a=0;a<40;a++)n.fillStyle=`rgba(0,0,0,${s()*.1})`,n.beginPath(),n.ellipse(s()*e,s()*e,20+s()*60,10+s()*30,s()*3,0,7),n.fill()}else if(i==="asfalto")n.fillStyle="#4a4e56",n.fillRect(0,0,e,e),r(12e3,.13);else if(i==="baldosa"){n.fillStyle="#d9dde3",n.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+s()*14;n.fillStyle=`rgb(${c},${c},${c+3})`,n.fillRect(l*128+3,a*128+3,122,122)}}else if(i==="teja"){n.fillStyle="#ffffff",n.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+s()*60;n.fillStyle=`rgb(${c},${c},${c})`,n.beginPath(),n.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),n.fill(),n.strokeStyle="#0005",n.lineWidth=3,n.stroke()}}else if(i==="ventanas"||i==="ventanas-luz"){let a=i!=="ventanas";n.fillStyle=a?"#000":"#cfd3da",n.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let h=s()<.5;n.fillStyle=a?h?["#ffd98a","#ffc66b","#fff0c4"][s()*3|0]:"#000":h?"#8fa5c0":"#6f86a3",n.fillRect(c*64+12,l*64+12,40,44),a||(n.fillStyle="#ffffff35",n.fillRect(c*64+12,l*64+12,40,10))}}else if(i==="planeta"){n.fillStyle="#2f6fc4",n.fillRect(0,0,e,e);for(let a=0;a<26;a++){n.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][s()*3|0];let l=s()*e,c=90+s()*330;for(let h=0;h<14;h++)n.beginPath(),n.ellipse(l+(s()-.5)*90,c+(s()-.5)*70,10+s()*26,8+s()*18,s()*3,0,7),n.fill()}n.fillStyle="#fff",n.fillRect(0,0,e,26),n.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)n.fillStyle=`rgba(255,255,255,${.25+s()*.4})`,n.beginPath(),n.ellipse(s()*e,s()*e,20+s()*50,4+s()*9,0,0,7),n.fill()}else if(i==="crateres"){n.fillStyle="#b4b6bb",n.fillRect(0,0,e,e),r(9e3,.1);for(let a=0;a<46;a++){let l=s()*e,c=s()*e,h=5+s()*s()*50;n.fillStyle="#8d9097",n.beginPath(),n.arc(l,c,h,0,7),n.fill(),n.fillStyle="#c9cbd0",n.beginPath(),n.arc(l+h*.14,c+h*.16,h*.84,0,7),n.fill(),n.fillStyle="#a4a7ad",n.beginPath(),n.arc(l+h*.05,c+h*.06,h*.74,0,7),n.fill()}}let o=new pn(t);return o.colorSpace=Ot,o.wrapS=o.wrapT=Pn,o.anisotropy=8,o.userData.n=i,vh.set(i,o),o}function ns(i,{fondo:e="#ffffff",letra:t="#14181f",w:n=512,h:s=320,fuente:r="Montserrat"}={}){let o=new OffscreenCanvas(n,s),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,s),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${r}, sans-serif`,c=[];let u="";for(let d of String(i).split(/\s+/)){let f=u?u+" "+d:d;a.measureText(f).width>n*.88&&u?(c.push(u),u=d):u=f}if(c.push(u),c.length*l*1.12<s*.86&&c.every(d=>a.measureText(d).width<=n*.9))break}c.forEach((u,d)=>a.fillText(u,n/2,s/2+(d-(c.length-1)/2)*l*1.12));let h=new pn(o);return h.colorSpace=Ot,h.anisotropy=8,h}function ad(i){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,140);let n=new pn(e);return n.colorSpace=Ot,n}var Hn=Math.sin,Ps=Math.cos,At=Math.PI,ui={ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},wh=i=>{let e=new Ee(i.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},is={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},Mh={humano:is,malla:{...is,lados:7},abrigo:{...is,faldon:[.19,.31,.5],solapa:!0},chistera:{...is,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...is,faldon:[.2,.4,.62],gola:!0},heroe:{...is,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...is,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...is,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},Sh={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};Mh.manga={...Mh.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};Sh.manga=Sh.heroe;var t_={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},Ce=(i,e,t=0,n=0,s=0,r)=>{let o=new ot(i,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,n,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},yh=(i,e,t,n=1)=>{let s=i.map(([o,a])=>new ae(Math.max(o,1e-4),a)),r=Ce(new jt(t>9?new ci(s).getPoints(28).map(o=>new ae(Math.max(o.x,1e-4),o.y)):s,t),e);return r.scale.z=n,t===4&&(r.rotation.y=At/4),r},Th=(i,e,t,n,s)=>{let r=[];for(let o=0;o<=6;o++)r.push([e*Hn(o/6*At/2),e*Ps(o/6*At/2)]);r.push([(e+t)/2,-i/2]);for(let o=0;o<=6;o++)r.push([t*Ps(o/6*At/2),-i-t*Hn(o/6*At/2)]);return Ce(new jt(r.map(([o,a])=>new ae(Math.max(o,1e-4),a)).reverse(),s),n)};function ld([i,e,t,n],s){let r=new j,o=new j,a=16,l=12,c=new Wt,h=new Float32Array((a+1)*(l+1)*3),u=new Float32Array(h.length),d=[];o.position.y=-i,r.add(o);for(let w=0;w<a;w++)for(let M=0;M<l;M++){let _=w*(l+1)+M;d.push(_,_+1,_+l+1,_+1,_+l+2,_+l+1)}c.setAttribute("position",new En(h,3)),c.setAttribute("normal",new En(u,3)),c.setAttribute("uv",new En(new Float32Array(h.length/3*2),2)),c.setIndex(d);let f=Ce(c,s);f.frustumCulled=!1,r.add(f,Ce(new Me(t,14,10),s)),r.b=o;let p=new U,x=new U,m=new U,g=new U,y=new U,A=new U(1,0,0),S=new U;return r.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=i;let w=-i*1.12;for(let M=0;M<=a;M++){let _=M/a,T=1-_,C=t+(n-t)*_;x.set(p.x*_*_,2*_*T*w+p.y*_*_,p.z*_*_),m.set(2*_*p.x,2*(T-_)*w+2*_*p.y,2*_*p.z).normalize(),y.crossVectors(m,A).normalize(),g.crossVectors(y,m);for(let b=0;b<=l;b++){let v=b/l*2*At,R=(M*(l+1)+b)*3;S.copy(g).multiplyScalar(Ps(v)).addScaledVector(y,Hn(v)),h[R]=x.x+S.x*C,h[R+1]=x.y+S.y*C,h[R+2]=x.z+S.z*C,u[R]=S.x,u[R+1]=S.y,u[R+2]=S.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},r.dobla(),r}function cd([i,e,t,n],s,r,o,a){let l=new j,c=new j,h=(t+n)/2;if(c.position.y=-i,a){let u=X(t*2,i+t*.4,t*2,s,.015),d=X(n*1.96,e,n*1.96,r,.015);u.position.y=-i/2,d.position.y=-e/2,l.add(u),c.add(d)}else l.add(Th(i,t,h,s,o)),c.add(Th(e,h,n,r,o));return l.add(c),l.b=c,l}var hd={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},n_={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function i_(i,e,t,n,s,r,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",h=(b,v,R,E,D,L)=>{i.beginPath(),i.ellipse(b,v,R,E,0,0,7),D&&(i.fillStyle=D,i.fill()),L&&(i.lineWidth=L,i.strokeStyle=c,i.stroke())},u=(b,v,R=c)=>{i.strokeStyle=R,i.lineWidth=v,i.beginPath(),i.moveTo(b[0],b[1]),b.length>4?i.quadraticCurveTo(b[2],b[3],b[4],b[5]):i.lineTo(b[2],b[3]),i.stroke()};i.clearRect(0,0,256,256),i.lineCap=i.lineJoin="round";let d=n_[t]??9,[f,p]=hd[t]??[0,0],[x,m]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],g={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],y=new Ee(r.piel),A=b=>"#"+b.getHexString(),S=A(y.clone().multiplyScalar(.62)),w=A(y.clone().multiplyScalar(.72).lerp(new Ee("#b0323a"),.35)),M=["tubo","hueco","palo"].includes(a)?c:r.pelo;if(r.barba&&(i.fillStyle=r.pelo,i.beginPath(),i.moveTo(26,128),i.quadraticCurveTo(44,160,84,158),i.quadraticCurveTo(128,142,172,158),i.quadraticCurveTo(212,160,230,128),i.lineTo(236,256),i.lineTo(20,256),i.fill()),["punto","toon","barro","anime"].includes(a))for(let b of[-1,1])h(128+b*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(h(202,150,20,20,"#e8564a66"),h(54,150,20,20,"#e8564a66"));for(let b of[-1,1]){let v=128+b*x,R=m;if(a==="goma"||a==="toon"){let F=a==="goma"?32:33,B=(a==="goma"?46:38)*(l?1.12:1);if(!n)h(v,R,F,B,a==="goma"?"#fff":A(y),6),u([v-F+4,R+8,v,R+24,v+F-4,R+8],7);else{h(v,R,F,B,"#fff",6);let H=v-b*7,G=R+9,W=l?.62:1;h(H,G,13*W,(a==="goma"?24:15)*W,c),a==="goma"?(i.fillStyle="#fff",i.beginPath(),i.moveTo(H,G-2),i.lineTo(H+20,G-22),i.lineTo(H+22,G-4),i.fill()):h(H+4,G-5,4.5,4.5,"#fff")}}else if(a==="anime"){let B=l?45:41;if(!n)u([v-32,R+8,v,R+26,v+32,R+8],8);else{i.save(),h(v,R,32,B,"#fff"),i.clip();let H=r.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],G=i.createLinearGradient(0,R-40,0,R+40);G.addColorStop(0,"#1a1430"),G.addColorStop(.45,H),G.addColorStop(1,"#f4f7ff"),i.fillStyle=G,i.beginPath(),i.ellipse(v-b*3,R+3,25,B-2,0,0,7),i.fill(),h(v-b*3,R+5,l?7:11,l?11:17,"#160f22"),i.restore(),h(v+8,R-16,10,12,"#fff"),h(v-10,R+18,5,6,"#ffffffdd"),u([v-32-2,R-14,v,R-B-14,v+32+2,R-14],9),u([v+b*32,R-14,v+b*42,R-22],7)}}else if(a==="humano"||a==="ukiyo"){let B=l?15:a==="ukiyo"?6:10.5;n?(i.save(),i.beginPath(),i.moveTo(v-21,R+1),i.quadraticCurveTo(v,R-B*1.7,v+21,R),i.quadraticCurveTo(v,R+B*1.35,v-21,R+1),i.fillStyle="#f7f4ef",i.fill(),i.clip(),h(v,R-1,10.5,10.5,r.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),h(v,R-1,5,5,"#0d0a0a"),h(v+3.5,R-5,2.6,2.6,"#fff"),i.restore(),u([v-21-1,R,v,R-B*1.75,v+21+1,R-1],5),a==="humano"&&u([v-21+2,R-9,v,R-B*1.7-9,v+21-2,R-9],2,S)):u([v-21,R+1,v,R+8,v+21,R+1],4,S)}else if(a==="heroe")n?(i.fillStyle="#fff",i.beginPath(),i.moveTo(v-b*21,R+9),i.lineTo(v-b*19,R-4),i.lineTo(v+b*24,R-(l?18:11)),i.lineTo(v+b*14,R+13),i.closePath(),i.fill(),h(v,R+1,l?5:8,l?5:9,"#1d4fa0"),h(v,R+1,4,4,c),u([v-b*22,R-3,v+b*26,R-(l?21:13)],7)):u([v-22,R+4,v+22,R+4],7),u([v+b*34,150,v+b*22,176],3,S);else if(a!=="barro")if(a==="hueco")n?(i.fillStyle=c,i.beginPath(),i.moveTo(v-24,R),i.quadraticCurveTo(v,R-(l?40:22),v+24,R),i.quadraticCurveTo(v,R+(l?30:12),v-24,R),i.fill()):u([v-22,R,v+22,R],8);else if(a==="tubo")n?(i.lineWidth=11,i.strokeStyle=c,i.beginPath(),t==="feliz"?i.arc(v,R+10,19,At,2*At):i.ellipse(v,R,l?20:13,l?24:19,0,0,7),i.stroke()):u([v-20,R+4,v+20,R+4],11);else{let F=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);n?(l&&h(v,R,21*F,25*F,"#fff",5),h(v,R,(l?8:11)*F,(l?8:a==="recorte"?11:14)*F,c),!l&&a!=="recorte"&&h(v+4*F,R-5*F,3.6*F,3.6*F,"#fff")):u([v-14*F,R,v,R+10,v+14*F,R],8)}let E={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,D={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(hd[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let F=a==="goma"?c:M;u([v-b*L,R-E+(t==="duda"&&b>0?2:f),v,R-E-6+(f+p)/2,v+b*L,R-E+(t==="duda"&&b>0?4:p)],D,F)}if(r.gafas){let F={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;i.lineWidth=a==="humano"?5:8,i.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",i.beginPath(),i.ellipse(v,R,Math.min(F,x+(F>40?6:-3)),F*.86,0,0,7),i.stroke(),b>0&&u([128-x+F*.9,R-4,128+x-F*.9,R-4],6)}}a==="goma"&&h(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(i.fillStyle=S,i.beginPath(),i.moveTo(128,116),i.lineTo(146,152),i.lineTo(118,152),i.fill()),a==="anime"&&u([128,168,125,172],4,S),a==="ukiyo"&&u([134,108,140,152,124,156],4,S);let _={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],T=a==="tubo"||a==="hueco"?c:"#5b1420",C=l?Math.max(s,.55):s;if(C>.15){let b=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*C,v=_*(l?.6:.9);i.fillStyle=T,i.beginPath(),["goma","toon","anime"].includes(a)&&!l?(i.moveTo(128-v,g-4),i.quadraticCurveTo(128,g+3,128+v,g-4),i.quadraticCurveTo(128+v*.7,g+b*1.25,128,g+b*1.25),i.quadraticCurveTo(128-v*.7,g+b*1.25,128-v,g-4)):i.ellipse(128,g,v,4+b*.8,0,0,7),i.fill(),T!==c&&(i.save(),i.clip(),h(128,g+b*1.1,v*.6,b*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(i.fillStyle="#fff",i.fillRect(128-v*.8,g-4-b,v*1.6,b*.95)),i.restore()),a==="humano"&&(i.lineWidth=6,i.strokeStyle=w,i.stroke())}else{let b=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),v={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(u([128-_,g-b*.4,128,g+b,128+_,g-b*.4-(t==="duda"?7:0)],v,["humano","ukiyo"].includes(a)?w:c),a==="goma"&&d>0)for(let R of[-1,1])u([128+R*_-8,g-b*.4-8,128+R*(_+8),g-b*.4+2],6);a==="humano"&&u([116,g+14,128,g+17,140,g+14],3,S)}}function ud(i,e,t,n,s,r){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,h=e.pelo==="puas",u=(x,m,g,y)=>i.add(Ce(e.facetas?new nn(1,0):new Me(1,16,12),r,x*o,s+m*a,g*l,Array.isArray(y)?y:o*y)),d=(x,m,g,y,A,S,w)=>{let M=Ce(new Lt(A*o,y*a,e.facetas?4:10),r,x*o,s+m*a,g*l);M.rotation.set(S,0,w),i.add(M)};if(t.peinado==="calvo")return;let f=new j;f.position.y=s,f.rotation.x=-.5;let p=Ce(new Me(1,c,14,0,2*At,0,1.42),r);if(p.scale.set(o*1.07,a*1.07,l*1.09),r.side=Xt,f.add(p),i.add(f),e.mono){u(0,1.12,-.35,[o*.34,a*.28,l*.34]),u(0,.98,-.3,o*.3);return}if(h){for(let x=0;x<7;x++){let m=(x-3)/3;d(m*.82,.62-Math.abs(m)*.22,.82-Math.abs(m)*.42,.62+n()*.3,.24,At+.32,m*.5+(n()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,At,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let m=x/9*2*At;d(Ps(m)*.62,1+n()*.16,Hn(m)*.5-.18,.62+n()*.35,.3,Hn(m)*.7-.45,-Ps(m)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)u((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+n()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=Ce(new Me(1,c,16),r,0,s-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(i.add(x),!h)for(let m of[-1,1])i.add(Ce(new Me(1,14,12),r,m*o*(e.fina?.99:.97),s-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!h){u(0,.84,.3,[o*.82,a*.26,l*.6]);for(let m=0;m<8;m++){let g=(m-3.5)*.25;u(g,.84-g*g*.42+(g>.2?.05:0),.62-Math.abs(g)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let m=n()*2*At,g=.22+n()*.8,y=Math.sqrt(Math.max(0,1.1-g*g)),A=Hn(m)*y;A>.45&&g<.62||u(Ps(m)*y,g,A-.05,.24+n()*.1)}}function bh(i,e,t,n,s){let[r,o,a]=e.cab,l=(h,u,d,f,p=28)=>i.add(Ce(new Qe(h,u,d,p),n,0,f,-a*.05)),c=t+o*.72;if(s==="chistera")l(r*1.8,r*1.8,.02,c),l(r*1.12,r*1.02,o*1.7,c+o*.85);else if(s==="cono")l(.004,r*2.1,o*.95,c+o*.3,32);else{let h=Ce(new Me(1,28,12,0,2*At,0,At/2),n,0,t+o*.3,-a*.04,[r*1.14,o*.92,a*1.16]),u=Ce(new Qe(1,1,.16,24),n,0,t+o*.36,a*.9,[r*.85,o*.4,a*.75]);i.add(h,u)}}function fd(i,e){let t=i.peinado==="largo"&&["persona","nino"].includes(i.ser),n={...Mh[ui[e]],...t&&Sh[ui[e]]},s=ln(i.nombre+e),r=Math.floor(ln("forma"+i.nombre)()*3),o=i.ser==="robot",a=i.ser==="astronauta",l=n.lados??28,c=n.luz,h=(Q,K={})=>{n.varillas&&(Q="#0b0809");let oe=c?O("#0c1220",{r:.4,e:new Ee(Q).lerp(new Ee("#ffffff"),.12),ei:1.7}):O(Q,{r:.85,...K});return n.facetas&&(oe.flatShading=!0),n.plano&&(oe.side=Xt),oe};n.blanca&&(i={...i,piel:"#fdfcf8"});let u=a?"#eef0f3":o?"#c9d2dc":i.ropa,d=a?"#dfe3e8":o?"#8d99a8":i.pantalon,f=o?{m:.7,r:.35}:{},p=h(u,f),x=h(d,f),m=h(a?"#eef0f3":o?"#aeb9c6":i.piel,{r:.62,...f}),g=h(o?"#aeb9c6":i.piel,{r:.62,...f}),y=h(a?"#5a6470":o?"#59636f":n.negro?"#17151a":"#33291f",{r:.5}),A=h("#"+new Ee(u).multiplyScalar(.68).getHexString()),S=h("#fbfaf6",{r:.7}),w=h("#17151a"),M=h(i.pelo,{r:.75}),_=new j,T=new j,C=new j,b=new j;T.position.y=n.cad,_.add(T),T.add(C),b.position.y=n.cuello,C.add(b);let[v,R,E]=n.cab.map((Q,K)=>ui[e]==="toon"?Q*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][r][K]:Q),D=t_[n.torso]?.[r]??n.torso,L=R*(n.miembro==="goma"||n.cubo?.92:.96);if(n.torso==="cubo"){let Q=new ot(new Qe(.4,.5,.6,4),p);Q.rotation.y=At/4,Q.scale.z=1;let K=new j;K.add(Q),K.scale.z=.56,K.position.y=.3,Q.castShadow=Q.receiveShadow=!0,C.add(K);let oe=X(.66,.12,.37,y,.01);oe.position.y=.02,T.add(oe);let Z=X(.26,.2,.03,S,.01);Z.position.set(0,.36,.185),Z.rotation.x=-.07,C.add(Z)}else if(n.torso==="aro"){let Q=new Mn([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([K,oe])=>new U(K,oe,0)),!0);C.add(Ce(new mn(Q,60,.034,10,!0),p)),C.add(Ce(new Qe(.03,.03,.1,10),p,0,.54,0))}else C.add(yh(D,p,l,n.ez)),!n.hilo&&!n.faldon&&!n.mangas&&!n.sinPies&&!n.varillas&&D[1][1]>-.17&&T.add(Ce(new Me(1,l,12),x,0,-.01,0,[Math.min(D[2][0],n.torso==="geo"?.19:9)*1.02,.11,Math.min(D[2][0],.4)*n.ez*1.04]));let F=n.rc&&!n.luz&&Ce(new Qe(n.rc,n.rc*1.12,.16,l),m,0,n.cuello-.01,0);if(F&&C.add(F),n.faldon&&!a&&!o){let[Q,K,oe]=n.faldon,Z=Ce(new jt([[Q,.12],[(Q+K)/2,-oe*.4],[K,-oe]].map(([Ge,Ae])=>new ae(Ge,Ae)),28,t?0:.42,t?2*At:2*At-.84),p);Z.scale.z=.72,T.add(Z),t||T.add(Ce(new Me(1,l,12),x,0,-.01,0,[.172,.11,.11])),p.side=Xt,T.add(Ce(new yt(Q*.98,.018,8,28),A,0,.07,0,[1,1,1])),T.children.at(-1).rotation.x=At/2,T.children.at(-1).scale.y=.7}if(n.solapa&&!a&&!o){let Q=Ce(new Lt(.075,.3,3),S,0,.42,.115);Q.rotation.set(At+.12,0,0),Q.scale.z=.35,C.add(Q),C.add(Ce(new Me(1,12,8),w,0,.54,.125,[.045,.025,.02]))}if(ui[e]==="humano"&&!a&&!o){let Q=Ce(new Me(1,20,16),S,0,.4,.062,[.062,.2,.085]);C.add(Q);for(let oe of[-1,1]){let Z=Ce(new Lt(.055,.3,3),A,oe*.068,.43,.128);Z.rotation.set(At+.1,0,oe*-.2),Z.scale.z=.3,C.add(Z);let Ge=Ce(new Lt(.04,.09,4),S,oe*.04,.585,.07);Ge.rotation.set(At-.3,0,oe*.7),C.add(Ge)}for(let oe of[.1,.19])C.add(Ce(new Me(.012,10,8),w,0,oe,.105));let K=Ce(new yt(.165,.02,8,32),w,0,0,0);K.rotation.x=At/2,K.scale.y=.64,C.add(K)}if(n.correa&&!a&&!o){let[Q,K]=n.correa,oe=Ce(new yt(Q,.026,8,36),h("#4a2f1c",{r:.5}),0,K,0),Z=Ce(new Ft(.085,.075,.03),h("#e8b64c",{r:.35}),0,K,Q*n.ez+.02);oe.rotation.x=At/2,oe.scale.set(1,n.ez,1.4),C.add(oe,Z)}if(n.alambre&&!a&&!o){let Q=Ce(new Qe(.243,.238,.25,36),x,0,-.03,0);Q.scale.z=n.ez,C.add(Q);let K=Ce(new Ft(.2,.17,.03),x,0,.16,.172);K.rotation.x=-.04,C.add(K);for(let oe of[-1,1]){let Z=Ce(new Kt(.021,.2,5,10),x,oe*.095,.3,.148);Z.rotation.set(-.3,0,oe*.12),C.add(Z,Ce(new Me(.02,12,10),h("#ffd34d",{r:.4}),oe*.08,.215,.192))}}if(n.gola&&!a&&!o)for(let Q=0;Q<22;Q++){let K=Q/22*2*At;C.add(Ce(new Me(1,10,8),S,Ps(K)*.13,.64,Hn(K)*.115,[.035,.04,.035]))}if(n.bufanda&&!a&&!o){let Q=h("#"+new Ee(u).offsetHSL(.45,.05,.06).getHexString()),K=Ce(new yt(.15,.065,12,28),Q,0,.66,.01);K.rotation.x=At/2+.12;let oe=Ce(new Kt(.055,.26,6,12),Q,.1,.47,.22);oe.rotation.set(-.28,0,.12),C.add(K,oe)}if(n.obi&&!a&&!o){let Q=h("#"+new Ee(u).offsetHSL(.5,0,.1).getHexString());C.add(yh([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],Q,l,.76));for(let K of[-1,1]){let oe=Ce(new Kt(.018,.28,4,8),S,K*.055,.48,.148);oe.rotation.set(-.12,0,K*-.42),C.add(oe)}}if(n.cinto&&!a&&!o){let Q=Ce(new yt(.185,.035,10,28),w,0,.03,0);Q.rotation.x=At/2,Q.scale.y=.62,C.add(Q,Ce(new Qe(.05,.05,.03,20),h("#ffc53d"),0,.03,.13)),C.children.at(-1).rotation.x=At/2;let K=Ce(new Qe(.1,.1,.02,5),S,0,.46,.19);K.rotation.x=At/2-.25,C.add(K)}if(n.negro&&!a&&!o)for(let Q of[.06,.2])C.add(Ce(new Me(.035,14,10),S,0,Q,.262-Q*.1));if(ui[e]==="anime"&&!a&&!o){for(let Q of[-1,1]){let K=Ce(new Lt(.055,.16,4),S,Q*.05,.4,.1);K.rotation.set(At,0,Q*.5),C.add(K)}C.add(Ce(new Lt(.03,.2,4),h("#d8343f"),0,.3,.1)),C.children.at(-1).rotation.x=At}if(n.remaches)for(let Q of[-1,1])C.add(Ce(new Qe(.018,.018,.02,12),w,Q*n.sb,n.hy,.75));for(let Q of n.remaches?C.children.slice(-2):[])Q.rotation.x=At/2;let B=n.atleta&&!a&&!o,H=B&&!t&&(i.hace==="boxea"||i.boxeador),G=B&&(H?h(u,{r:.5}):x),W=B&&(H?S:p);if(B){let Q=H?m:p,K=C.children.length;if(C.traverse(Z=>{H&&Z.material===p&&(Z.material=m)}),t)for(let Z of[-1,1])C.add(Ce(new Me(1,18,14),p,Z*.07,.4,.062,[.085,.085,.055]));else{for(let Z of[-1,1]){let Ge=Ce(new Me(1,20,14),Q,Z*.1,.43,.098,H?[.112,.085,.058]:[.11,.085,.042]);Ge.rotation.z=Z*.22,C.add(Ge);let Ae=Ce(new Kt(.05,.13,6,12),m,Z*.125,.625,-.015);Ae.rotation.z=Z*1.05,C.add(Ae);let Ne=Ce(new Me(1,16,12),Q,Z*.175,.3,-.01,[.062,.17,.09]);Ne.rotation.z=Z*-.28,C.add(Ne)}if(H)for(let Z of[-1,1])for(let Ge=0;Ge<3;Ge++)C.add(Ce(new Me(1,12,10),Q,Z*.042,.125+Ge*.08,.074+Ge*.013,[.046,.043,.026]))}for(let Z of C.children.slice(K))Z.userData.bulto=!0;let oe=Ce(new Qe(t?.165:.19,t?.205:.238,.11,32,1,!0),W,0,.085,0);W.side=Xt,oe.scale.z=.74,T.add(oe,Ce(new Me(1,28,16),G,0,-.03,0,[t?.195:.213,.15,t?.14:.155]))}let ie=n.cubo||o?null:n.facetas?new nn(1,1):new Me(1,n.lados?10:36,n.lados?8:26);if(ie&&n.menton&&!n.facetas){let Q=ie.attributes.position;for(let K=0;K<Q.count;K++){let oe=Q.getY(K);if(oe<0){let Z=n.menton<1?1-.42*oe*oe:1+.16*-oe*(1+oe);Q.setX(K,Q.getX(K)*Z),n.menton<1&&Q.setZ(K,Q.getZ(K)*(1-.15*oe*oe))}}ie.computeVertexNormals()}let ge=n.cubo||o?X(v*2,R*2,E*2,g,o?.05:.02):Ce(ie,g,0,0,0,[v,R,E]);if(ge.position.y=L,ge.userData.hecho=!0,c&&!o){ge.geometry=new xs(1,40),ge.material=new gn({color:"#070b14",roughness:1,side:Xt});let Q=Ce(new yt(1,.13,12,60),h(i.piel),0,L,0,[v,R,v]);b.add(Q)}b.add(ge);let De=new OffscreenCanvas(256,256),$=De.getContext("2d"),me=new pn(De);me.colorSpace=Ot,me.anisotropy=4;let Oe=n.cubo||o||c,ye=1.06,ue=Oe?new Gt(2*v*.92,2*v*.92):new Me(1,28,24,At/2-ye,2*ye,At/2-ye*.92,2*ye*.92),Ke=c||n.cara==="hueco"||o,at=new gn({map:me,transparent:!0,depthWrite:!1,roughness:.8,...Ke&&{emissive:"#ffffff",emissiveMap:me,emissiveIntensity:c?1.6:.8}}),Ve=new ot(ue,at);if(Ve.renderOrder=2,Ve.receiveShadow=!0,Oe)Ve.position.set(0,L,c&&!o?.02:E+.006);else{Ve.position.y=L;let Q=n.facetas?1:1.012;if(Ve.scale.set(v*Q,R*Q,E*(n.facetas?1.03:Q)),ie&&n.menton&&!n.facetas){let K=ue.attributes.position;for(let oe=0;oe<K.count;oe++){let Z=K.getY(oe);if(Z<0){let Ge=n.menton<1?1-.42*Z*Z:1+.16*-Z*(1+Z);K.setX(oe,K.getX(oe)*Ge),n.menton<1&&K.setZ(oe,K.getZ(oe)*(1-.15*Z*Z))}}}}b.add(Ve);let dt=[];if(n.cara==="barro"&&!o&&(dt=[-1,1].map(Q=>{let K=new j;return K.position.set(Q*v*.36,L+R*.26,E*.86),K.add(Ce(new Me(v*.3,22,18),h("#fdfcf7",{r:.35})),Ce(new Me(v*.125,16,12),h("#141216",{r:.2}),-Q*v*.05,0,v*.22)),b.add(K),K})),!o){if(n.ojos&&!n.lados&&ui[e]!=="heroe"||ui[e]==="heroe"){let Q=Ce(new Lt(v*.17,R*.5,10),g,0,L-R*.02,E*.99);Q.rotation.x=-.2,Q.scale.z=.9,b.add(Q,Ce(new Me(v*.15,12,10),g,0,L-R*.22,E*1.06,[1.15,.8,1]))}else n.nariz&&b.add(Ce(new Me(n.nariz,18,14),h("#"+new Ee(i.piel).lerp(new Ee("#e0605a"),.3).getHexString()),0,L-R*(n.cara==="barro"?.12:.1),E*1.03,[1,.85,1]));if(n.ojos||n.orejas||n.cara==="heroe")for(let Q of[-1,1])b.add(Ce(new Me(1,14,12),g,Q*v*.99,L-R*.02,-E*.02,n.orejas?[v*.2,R*.24,E*.14]:[v*.12,R*.26,E*.22]))}if(a){let Q=Math.max(v,R,E)*1.42,K=new ot(new Me(Q,32,24),new hn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),oe=Ce(new yt(Q*.68,Q*.14,12,32),y,0,L-Q*.72,0);K.renderOrder=3,K.position.y=L,oe.rotation.x=At/2,b.add(K,oe)}else if(o){let Q=Ce(new Qe(.015,.015,.2),y,0,L+R+.08,0);b.add(Q,Ce(new Me(.05),O("#ff5a4f",{e:"#ff5a4f",ei:2}),0,L+R+.2,0))}else if(n.cubo){for(let[Q,K]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])i.peinado==="calvo"&&b.add(Ce(new Qe(.07,.07,.06,18),g,Q*v,L+R+.03,K*E));if(i.peinado!=="calvo"){let Q=(K,oe,Z,Ge,Ae,Ne)=>{let N=X(K,oe,Z,i.gorro?A:M,.012);N.position.set(Ge,Ae,Ne),b.add(N)};Q(v*2.12,.16,E*2.12,0,L+R,0),Q(v*2.12,R*1.2,.1,0,L+R*.3,-E-.01);for(let K of[-1,1])Q(.05,R*.7,E*1.3,K*(v+.015),L+R*.55,-E*.35);i.peinado==="largo"&&Q(v*2.12,R*2.3,.14,0,L-R*.5,-E-.03);for(let K of[-.5,.5])for(let oe of[-.5,.5])b.add(Ce(new Qe(.07,.07,.06,18),i.gorro?A:M,K*v*1.05,L+R+.11,oe*E*1.05));i.gorro&&Q(v*1.9,.05,.24,0,L+R*.82,E+.1),i.peinado==="cresta"&&Q(.12,.24,E*1.8,0,L+R+.16,0)}}else if(c){let Q=h(i.pelo==="#1b1719"?"#ff4fd8":i.pelo),K=i.peinado==="calvo"?[]:i.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:i.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];K.length&&b.add(Ce(new mn(new Mn(K.map(([oe,Z])=>new U(oe*v,L+Z*R,.01))),50,.028,10),Q))}else if(n.hilo){let Q=h(i.gorro?u:i.pelo);if(i.gorro)bh(b,n,L,Q);else if(i.peinado!=="calvo"){let K=i.peinado==="largo"?9:5;for(let oe=0;oe<K;oe++){let Z=(oe-(K-1)/2)/((K-1)/2),Ae=i.peinado==="largo"?[[Z*.5,.95,0],[Z*1.2,.7,-.2],[Z*1.35,-.6,-.2]]:[[Z*.35,.92,.1],[Z*.7,1.2,.1],[Z*1.05+.12,1.32,.1]];b.add(Ce(new mn(new Mn(Ae.map(([Ne,N,P])=>new U(Ne*v,L+N*R,P*E))),14,.022,8),Q))}}}else n.sombrero&&!(n.sombrero==="chistera"&&i.peinado==="largo")?(n.sombrero==="chistera"&&ud(b,n,i,s,L,M),bh(b,n,L,n.sombrero==="cono"?A:w,n.sombrero)):(ud(b,n,i,s,L,M),i.gorro&&bh(b,n,L,A));let Mt=n.falda&&i.peinado==="largo"&&!a&&!o,le=n.cubo,be=n.negro&&!o&&!a||n.hilo||n.alambre?w:p,xe=n.negro&&!o&&!a||n.hilo||n.alambre?w:c?h(d):Mt?m:x,ke=!a&&!o&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(ui[e])&&!Mt&&ui[e]!=="heroe",we=Q=>{let[K,oe,Z]=n.mano,Ge=new j,Ae=n.guante&&!o?S:c?p:n.hilo||n.alambre?w:a?y:m;if(Ge.add(le?Object.assign(X(K*1.9,oe*2,Z*1.9,Ae,.015)):Ce(n.facetas?new nn(1,0):new Me(1,16,12),Ae,0,-oe*.75,0,[K,oe,Z])),n.guante||n.dedos){for(let N of[-1,0,1])Ge.add(Ce(new Kt(K*.3,oe*.42,5,10),Ae,N*K*.58,-oe*1.62,0));let Ne=Ce(new Kt(K*.28,oe*.35,5,10),Ae,-Q*K*.95,-oe*.8,Z*.4);Ne.rotation.z=-Q*.8,Ge.add(Ne)}else if(n.ojos){let Ne=Ce(new Kt(K*.32,oe*.5,5,8),Ae,-Q*K*.8,-oe*.6,Z*.6);Ne.rotation.z=-Q*.4,Ge.add(Ne)}if(n.guante){let Ne=Ce(new yt(K*.5,K*.24,10,20),Ae,0,0,0);Ne.rotation.x=At/2,Ge.add(Ne)}return Ge},ct=[-1,1].map(Q=>{let K=n.brazo,oe=n.miembro==="goma"?ld(K,be):cd(K,p,ke?m:p,l,le);if(B){let Ge=t?.72:1;oe.traverse(Ae=>{Ae.material===p&&(Ae.material=m)}),oe.add(Ce(new Me(1,18,14),m,Q*.012,-.03,0,[.1*Ge,.115*Ge,.098*Ge]),Ce(new Me(1,14,12),m,0,-.17,.026,[.064*Ge,.1*Ge,.064*Ge])),oe.b.add(Ce(new Me(1,14,12),m,0,-.075,0,[.066*Ge,.1,.064*Ge]))}oe.position.set(Q*n.sb,n.hy,0);let Z=we(Q);if(Z.position.y=-K[1],oe.b.add(Z),oe.b.punta=Z,i.hace==="boxea"&&!o){let[Ge,Ae]=n.mano,Ne=Math.max(Ge*1.9,.1),N=h(wh(i),{r:.35});Z.add(Ce(new Me(1,20,16),N,0,-Ae*.85,Ne*.12,[Ne,Ne*1.12,Ne*1.08]),Ce(new Qe(Ne*.72,Ne*.8,Ne*.7,18),N,0,Ne*.42,0))}if(n.mangas&&!a&&!o){let Ge=Ce(new Qe(.075,.17,.3,20,1,!0),p,0,-.1,0);p.side=Xt,Ge.scale.z=.5,oe.b.add(Ge)}return C.add(oe),oe}),Ze=[-1,1].map(Q=>{let K=n.pierna,oe=n.miembro==="goma"?ld(K,xe):cd(K,B?m:xe,B?m:xe,l,le);if(oe.position.set(Q*n.sp,0,0),B){let[,,Z]=K,Ge=Ce(new jt([[Z*1.07,0],[Z*1.2,-.08],[Z*1.42,-.27],[Z*1.38,-.275]].map(Ne=>new ae(...Ne)),24),G);G.side=Xt;let Ae=X(.012,.3,.05,W,.004);Ae.position.set(Q*Z*1.36,-.12,0),Ae.rotation.z=Q*.1,Ae.userData.hecho=!0,oe.add(Ge,Ae,Ce(new Me(Z*1.07,24,16),G,0,0,0)),oe.b.add(Ce(new Me(1,14,12),m,0,-.13,-.032,[.066,.12,.062]))}if(n.sinPies)oe.visible=!1;else{let[Z,Ge,Ae]=n.pie,Ne=n.hilo?w:c?xe:y,N=le?X(Z,Ge,Ae,Ne,.012):Ce(n.facetas?new Ft(1,1,1):new Me(.5,20,14),Ne,0,0,0,n.facetas?[Z,Ge,Ae]:[Z*1.05,Ge*1.35,Ae*1.05]);N.position.set(0,-K[1]-Ge*.28,Ae*.22),oe.b.add(N),oe.b.punta=N,n.botas&&oe.b.add(Th(K[1]*.45,K[3]*1.5,K[3]*1.45,Ne,l).translateY(-K[1]*.5))}return T.add(oe),oe});if(Mt&&(T.add(yh([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],x,28,.85)),x.side=Xt),n.base&&_.add(Ce(new Qe(.42,.46,.06,40),h(u,{r:.5}),0,.03,0)),n.varillas&&_.add(Ce(new Qe(.012,.012,1.2,8),w,.02,.3,-.4)),n.plano){for(let[Q,K]of[[0,-1],[1,1]])ct[Q].position.z=K*.5,Ze[Q].position.z=K*.22;b.position.z=.1}if(i.mochila||a){let Q=n.brazo[2]+n.sb,K=X(Q*1.1,.46,.2,h(a?"#e3e7ec":"#c9964a",{r:.9}),.06);K.position.set(0,n.hy*.62,-(D[3]?.[0]??.2)*(n.ez??.6)-.1),C.add(K)}let pt=n.cad+n.cuello+L+R,vt=i.ser==="nino";vt&&(_.scale.setScalar(.72),b.scale.setScalar(1.18)),n.plano&&(_.scale.z*=n.plano);let Ct="";return{e:{g:_,cad:T,tr:C,cab:b,bra:ct,pie:Ze,pinta:(Q,K,oe)=>{let Z=Q+K+oe.toFixed(1);if(Z!==Ct){Ct=Z,i_($,o?{cara:"tubo"}:n,Q,K,oe,i,Math.floor(ln("ojo"+i.nombre)()*5)),o&&($.globalCompositeOperation="destination-over",$.fillStyle="#10151d",$.beginPath(),$.roundRect(14,34,228,190,40),$.fill(),$.globalCompositeOperation="source-over"),me.needsUpdate=!0;for(let Ge of dt)Ge.scale.set(Q==="sorpresa"||Q==="miedo"?1.2:1,K?Q==="sorpresa"||Q==="miedo"?1.2:1:.12,1)}}},K:n,ca:Ve,alto:vt?pt*.75:pt,libro:1.12*(n.cad+n.hy)/1.36-(n.cab[0]>.26&&!n.plano&&!n.rigido?.1:0)}}function dd({e:i,K:e,ca:t},n,s,r){let{g:o,cad:a,tr:l,cab:c,bra:h,pie:u}=i,d=n.hace,f=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(h[1].rotation.z-=.62,d==="celebra"&&(h[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of h)p.rotation.x+=.42;if(e.plano){let p=r||0,x=(m,g,y)=>{let A=f&&!p?-Math.abs(m.rotation.x)*.8:m.rotation.x;m.rotation.set(0,0,m.rotation.z-A*(p||-g*y))};for(let[m,g]of[[0,-1],[1,1]])x(h[m],g,-.8),x(h[m].b,g,-.8),x(u[m],g,-.45),x(u[m].b,g,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,f&&(l.rotation.z+=.05*Hn(s*7))}if(e.rigido){for(let p of u)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of h)p.b.rotation.set(-.35,0,0);f&&(a.rotation.z=.07*Hn(s*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,f){let p=s*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(Hn(p)),o.rotation.z=.13*Hn(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=f?s*(d==="corre"?19.5:11.9):s*5.2,m=d==="duerme"?.01:.022*p*Hn(x);l.scale.set(1-m*.7,1+m,1-m*.7),c.scale.set((1-m*.5)*(n.ser==="nino"?1.18:1),(1+m*.8)*(n.ser==="nino"?1.18:1),(1-m*.5)*(n.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*Hn(x*.5),f&&(o.position.y*=1+.5*p)}for(let p of[...h,...u])p.dobla?.()}var _e=Math.sin,mr=Math.cos,Ln=Math.PI,Bl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),vo=i=>(i=Bl(i),i*i*(3-2*i));function s_(i,e,t,n,s){i.clearRect(0,0,256,256);let r=s.ser==="robot",o=r?"#7ef7e6":"#1d1a1f";r&&(i.fillStyle="#10151d",i.beginPath(),i.roundRect(18,34,220,180,40),i.fill()),i.strokeStyle=i.fillStyle=o,i.lineWidth=10,i.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let h of[-1,1]){let u=128+h*48;t?l?(i.fillStyle=r?o:"#fff",i.beginPath(),i.ellipse(u,a,24,30,0,0,7),i.fill(),i.lineWidth=5,i.stroke(),i.lineWidth=10,i.fillStyle=r?"#10151d":o,i.beginPath(),i.arc(u,a+2,9,0,7),i.fill()):(i.fillStyle=o,i.beginPath(),i.ellipse(u,a,13,20,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(u+4,a-8,5,0,7),i.fill()):(i.beginPath(),i.moveTo(u-17,a+2),i.quadraticCurveTo(u,a+12,u+17,a+2),i.stroke());let[d,f]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:h<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];i.strokeStyle=r?o:s.pelo,i.lineWidth=11,i.beginPath(),i.moveTo(u-h*22,a-40+f*-.2+(e==="enfado"?14:d*.6)),i.lineTo(u+h*22,a-40+(e==="enfado"?-6:f)),i.stroke(),i.strokeStyle=o,i.lineWidth=10}let c=176;if(n>.15)i.fillStyle=r?o:"#5b1820",i.beginPath(),i.ellipse(128,c,l?17:26,6+19*n,0,0,7),i.fill(),!r&&n>.5&&(i.fillStyle="#e8717a",i.beginPath(),i.ellipse(128,c+11*n,14,7*n,0,0,7),i.fill());else{let h={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(i.fillStyle=r?o:"#5b1820",i.beginPath(),i.ellipse(128,c,13,17,0,0,7),i.fill()):(i.beginPath(),i.moveTo(98,c-h*.2),i.quadraticCurveTo(128,c+h,158,c-h*.2-(e==="duda"?8:0)),i.stroke())}if(!r){i.fillStyle="#ff5a5a30";for(let h of[-1,1])i.beginPath(),i.ellipse(128+h*76,146,18,11,0,0,7),i.fill()}if(s.gafas){i.strokeStyle="#20242c",i.lineWidth=8;for(let h of[-1,1])i.beginPath(),i.roundRect(128+h*48-34,a-28,68,56,18),i.stroke();i.beginPath(),i.moveTo(114,a),i.lineTo(142,a),i.stroke()}s.barba&&(i.fillStyle=s.pelo,i.beginPath(),i.moveTo(128,154),i.quadraticCurveTo(176,150,172,168),i.quadraticCurveTo(128,160,84,168),i.quadraticCurveTo(80,150,128,154),i.fill(),i.beginPath(),i.ellipse(128,212,40,20,0,0,7),i.fill())}function Eh(i,e,t,n,s,r,o){let a=new j,l=new j,c=X(i,e+i*.3,i,n,i*.3),h=X(i*.94,t,i*.94,s,i*.3);if(c.position.y=-e/2,l.position.y=-e,h.position.y=-t/2,l.add(h),r){let u=X(...r,o,Math.min(...r)*.35);u.position.set(0,-t-r[1]*.1,r[2]>i*1.2?i*.3:0),l.add(u),l.punta=u}return a.add(c,l),a.b=l,a}function md(i,e){if(ui[e]){let b=fd(i,e),v=pd(b.e,i),R={e:b.e,K:b.K,g:b.e.g,mano:b.e.bra[1].b,alto:b.alto,libro:b.libro,plano:!!b.K.plano,lado:0,pon:(E,D)=>{let L=v(E,D);return dd(b,i,E,R.lado),L}};return R}let t=new j,n=ln(i.nombre),s=i.ser==="robot",r=i.ser==="astronauta",o=O(r?"#eef0f3":s?"#c9d2dc":i.ropa,s?{m:.7,r:.35}:{r:.85}),a=O(r?"#dfe3e8":s?"#8d99a8":i.pantalon,s?{m:.7,r:.4}:{r:.9}),l=O(r?"#eef0f3":s?"#aeb9c6":i.piel,{r:.7}),c=O(r?"#5a6470":s?"#59636f":"#2a2422",{r:.7}),h=O(new Ee(r?"#d5dae0":i.ropa).multiplyScalar(.72),{r:.9}),u=new j;u.position.y=.76,t.add(u);let d=new j;u.add(d);let f=X(.66,.66,.38,o,.09);f.position.y=.33,d.add(f);let p=X(.68,.1,.4,s||r?c:O("#4a3020"),.03);if(p.position.y=.05,d.add(p),!s&&!r){let b=X(.2,.56,.03,O("#f4f1ea"),.01);b.position.set(0,.37,.19),d.add(b);for(let v of[-1,1]){let R=X(.13,.13,.03,h,.02);R.position.set(v*.22,.42,.195),d.add(R)}}else{let b=X(.3,.18,.04,O(s?"#1b222c":"#2f6fd0",{e:s?"#27d7c4":0,ei:.8}),.03);b.position.set(0,.4,.2),d.add(b)}let x=new j;x.position.y=.68,d.add(x);let m=X(.56,.54,.52,l,s?.06:.13);m.position.y=.28,x.add(m);let g=new OffscreenCanvas(256,256),y=g.getContext("2d"),A=new pn(g);A.colorSpace=Ot;let S=new ot(new Gt(.5,.5),new gn({map:A,transparent:!0,depthWrite:!1,roughness:.8,...s&&{emissive:"#ffffff",emissiveMap:A,emissiveIntensity:.8}}));if(S.position.set(0,.28,.263),x.add(S),r){let b=new ot(new Me(.44,32,24),new hn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));b.renderOrder=3,b.position.y=.3;let v=new ot(new yt(.3,.06,12,32),c);v.rotation.x=Ln/2,v.position.y=.02,x.add(b,v),m.material=O(i.piel,{r:.7})}else if(s){let b=new ot(new Qe(.015,.015,.2),c),v=new ot(new Me(.05),O("#ff5a4f",{e:"#ff5a4f",ei:2}));b.position.y=.64,v.position.y=.76,x.add(b,v)}else{let b=O(i.pelo,{r:.95}),v=(E,D,L,F,B,H,G=0,W=0)=>{let ie=X(E,D,L,b,Math.min(E,D,L)*.35);ie.position.set(F,B,H),ie.rotation.set(W,0,G),x.add(ie)};if(i.peinado!=="calvo"){v(.6,.16,.56,0,.56,-.01),v(.6,.34,.12,0,.4,-.25);for(let E of[-1,1])v(.07,.2,.4,E*.285,.42,-.06);for(let E=0;E<6;E++)v(.16,.12+n()*.07,.17,-.24+E*.096,.56+n()*.03,.2+n()*.04,(n()-.5)*.5,.2)}if(i.peinado==="largo"){v(.62,.7,.14,0,.16,-.27);for(let E of[-1,1])v(.1,.52,.3,E*.3,.2,-.12)}if(i.peinado==="cresta")for(let E=0;E<7;E++)v(.15,.24,.15,(n()-.5)*.3,.66,.2-E*.075,(n()-.5)*.6,-.3);if(i.peinado==="rizado")for(let E=0;E<20;E++){let D=new ot(new Me(.09+n()*.04,10,8),b);D.castShadow=!0,D.position.set((n()-.5)*.56,.54+n()*.14,.24-n()*.54),x.add(D)}if(i.gorro){let E=O(h.color.clone().multiplyScalar(1.2),{r:.9}),D=X(.62,.2,.58,E,.09),L=X(.5,.05,.26,E,.02);D.position.y=.62,L.position.set(0,.55,.38),x.add(D,L)}let R=X(.07,.08,.06,l,.02);R.position.set(0,.23,.28),x.add(R)}let w=[-1,1].map(b=>{let v=Eh(.2,.33,.31,o,s||r?o:h,[.19,.17,.19],r?c:l);return v.position.set(b*.44,.6,0),d.add(v),v}),M=[-1,1].map(b=>{let v=Eh(.25,.37,.32,a,a,[.25,.13,.36],c);return v.position.set(b*.17,0,0),u.add(v),v});if(i.mochila||r){let b=X(.5,.56,.24,O(r?"#e3e7ec":"#c9964a",{r:.9}),.07);b.position.set(0,.38,-.32),d.add(b)}if(i.ser==="nino"&&t.scale.setScalar(.72),i.hace==="boxea"||i.boxeador)for(let b of w){let v=X(.29,.28,.3,O(wh(i),{r:.45}),.11);v.position.set(0,-.34,.02),b.b.add(v)}let _="",C={g:t,cad:u,tr:d,cab:x,bra:w,pie:M,pinta:(b,v,R)=>{let E=b+v+R.toFixed(1);E!==_&&(_=E,s_(y,b,v,R,i),A.needsUpdate=!0)}};return{e:C,g:t,mano:w[1].b,alto:i.ser==="nino"?1.45:2,pon:pd(C,i)}}function pd(i,e){let t=[[i.g,0],[i.cad,0],[i.tr,.02],[i.cab,.07],...i.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...i.pie.flatMap(o=>[[o,0],[o.b,.01]])],n=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],s=()=>{},r=e.hace==="duerme";return(o,a)=>{if(r)return Ah(i,e,o,a);let l=0,c=t.map(()=>[0,0,0]),h=[...new Set(t.flatMap(([,d])=>n.map(([f])=>+(f-d).toFixed(3))))];for(let d of h){let f=t.map(([,x],m)=>[m,n.find(([g])=>+(g-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);Ah({...i,pinta:s},e,o+d,a);let p=n.find(([x])=>x===d)?.[1]??0;l+=i.g.position.y*p;for(let[x,m]of f){let g=t[x][0].rotation;c[x][0]+=g.x*m,c[x][1]+=g.y*m,c[x][2]+=g.z*m}}let u=Ah(i,e,o,a);return i.g.position.y=l,t.forEach(([d],f)=>d.rotation.set(...c[f])),u}}function Ah(i,e,t,n){let{g:s,cad:r,tr:o,cab:a,bra:[l,c],pie:[h,u]}=i,d=[...e.nombre].reduce((v,R)=>v+R.codePointAt(0),0)%17,f=t+d*.37,p=e.hace,x=0,m=0,g=0,y=e.cara,A=0,S=0,w=(v,R=0,E=0,D=0)=>v.rotation.set(R,E,D),M=(v,R)=>{v.b.rotation.set(-R,0,0)},_=(v,R)=>{v.b.rotation.set(R,0,0)};w(r),w(o,.02*_e(f*1.7),.04*_e(f*.6)),w(a,.05*_e(f*1.1),.16*_e(f*.7)+.08*_e(f*1.9),.03*_e(f*.9)),w(l,.05*_e(f*1.5),0,-.1),w(c,-.05*_e(f*1.5+1),0,.1),M(l,.22),M(c,.22),w(h,0,0,-.04),w(u,0,0,.04),_(h,0),_(u,0),o.scale.set(1,1+.008*_e(f*2.2),1),s.rotation.x=s.rotation.z=0;let T=["habla","explica","saluda","senala"].includes(p),C=T?Bl(_e(f*13)*.5+_e(f*7.3)*.5+.25)*(_e(f*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let v=p==="corre",R=f*2*Ln*(v?1.55:.95),E=v?.95:.55,D=(L,F)=>{w(L,-E*_e(R+F)),_(L,(v?1.5:.85)*Math.max(0,mr(R+F))+.08)};D(h,0),D(u,Ln),w(l,E*_e(R),0,-.08),w(c,-E*_e(R),0,.08),M(l,v?1.5:.4),M(c,v?1.5:.4),w(o,v?.22:.06,.1*_e(R)),x=(v?.1:.04)*Math.abs(mr(R)),m=t*(v?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let v=p==="explica"?1:.6;w(c,-.55*v-.4*v*_e(f*2.1),0,.25+.15*_e(f*1.3)),M(c,1.1+.45*_e(f*2.7)),w(l,-.45*v-.35*v*_e(f*1.7+2),0,-.22),M(l,1+.4*_e(f*2.3+1)),a.rotation.x+=.07*_e(f*3.1),r.rotation.y=.1*_e(f*.8)}else if(p==="saluda")w(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*_e(f*9)),a.rotation.z=.1;else if(p==="senala"){let v=vo(t/.35);w(c,-1.45*v,-.25,.35*v),M(c,.05),w(l,.1,0,-.35),M(l,1.2),o.rotation.y=-.15*v,c.rotation.x+=.05*_e(f*5)}else if(p==="piensa")w(c,-1,-.45,0),M(c,2.1),w(l,-.5,.5,0),M(l,1.5),a.rotation.set(-.12+.06*_e(f),.3*_e(f*.8),.14);else if(p==="celebra"){let v=f*2*Ln*1.6;x=.34*Math.abs(_e(v/2)),w(l,0,0,-2.7+.25*_e(v)),w(c,0,0,2.7-.25*_e(v)),M(l,.2),M(c,.2),_(h,.5*Math.abs(_e(v/2))),_(u,.5*Math.abs(_e(v/2)))}else if(p==="salta"){let v=(t%1.15+1.15)%1.15/1.15,R=Bl((v-.22)/.56),E=4*R*(1-R);x=E*1.05-(v<.22?.16*_e(v/.22*Ln):v>.78?.16*_e((v-.78)/.22*Ln):0);let D=v<.22||v>.78?1:0;_(h,D*.7+E*.9),_(u,D*.7+E*.4),w(h,-D*.4-E*.5),w(u,-D*.4+E*.2),w(l,0,0,-.4-E*2),w(c,0,0,.4+E*2)}else if(p==="baila"){let v=f*2*Ln*.95;x=.09*_e(v)**2,w(r,0,.42*_e(v/2),.12*_e(v)),o.rotation.y+=.22*_e(v/2-.5),o.rotation.z=-.1*_e(v-.3),w(l,-1.2-.6*_e(v),0,-.5),w(c,-1.2+.6*_e(v),0,.5),M(l,1.3),M(c,1.3),_(h,.3+.3*_e(v)),_(u,.3-.3*_e(v)),w(h,-.15-.15*_e(v)),w(u,-.15+.15*_e(v)),a.rotation.z=.15*_e(v)}else if(p==="boxea"){let v=0,R=0,E=1;for(let G of[...e.golpea??[],...e.recibe??[]])E=Math.min(E,vo(Math.abs(t-G.c)/.3-.6));for(let G of e.golpea??[]){let W=t-G.c,ie=W<0?vo(1+W/.2):vo(1-(W-.08)/.3);ie>v&&(v=ie,R=G.zona==="cuerpo"?1:0)}let D=f*.62%1,L=(G,W)=>{let ie=(D-G)/W;return Math.abs(ie)<1?vo(1-Math.abs(ie)):0},F=Math.max(L(.2,.1),L(.42,.1))*E,B=Math.max(L(.62,.13)*E,v),H=_e(f*7.8);x=.035*Math.abs(H)-.05-.12*v*R,A=.24*v,w(o,.16+.08*B,.3-.28*F-.85*B,.03*H),w(a,-.02,-.22+.25*F+.7*B,.05*_e(f*3.9)),w(l,-.75-.82*F,-.1,-.12*(1-F)),M(l,2.05-1.95*F),w(c,-.7-(.87-.5*R)*B-.42*v*(1-R),.1,.14*(1-B)),M(c,2.15-(2.05-.75*R)*B),w(h,-.34-.1*F,0,-.1),_(h,.36+.1*H),w(u,.22+.12*B,0,.1),_(u,.3-.1*H)}else if(p==="cae")s.rotation.x=-.5+.25*_e(f*2),s.rotation.z=.5*_e(f*1.6),x=1.6+.2*_e(f*2),w(l,-.6+_e(f*11)*.7,0,-1.9),w(c,-.6+_e(f*11+2)*.7,0,1.9),w(h,.5*_e(f*9)),w(u,-.5*_e(f*9)),_(h,.8),_(u,.6);else if(p==="sentado"||p==="escribe")x=.52-r.position.y,w(h,-1.5,0,-.05),w(u,-1.5,0,.05),_(h,1.5),_(u,1.5),p==="escribe"&&(w(l,-.95+.05*_e(f*17),.15,0),w(c,-.95+.05*_e(f*19+1),-.15,0),M(l,.55+.1*_e(f*23)),M(c,.55+.1*_e(f*21)),o.rotation.x=.1,a.rotation.x=.1+.04*_e(f*2));else if(p==="trepa"){let v=f*2*Ln*.8;g=t*.75,w(l,-2.6+.35*_e(v),0,-.05),w(c,-2.6-.35*_e(v),0,.05),M(l,.5+.4*_e(v)),M(c,.5-.4*_e(v)),w(h,-.9+.4*_e(v+Ln)),w(u,-.9+.4*_e(v)),_(h,1.3-.3*_e(v)),_(u,1.3+.3*_e(v)),a.rotation.x=-.35}else if(p==="mira-arriba")w(a,-.5+.04*_e(f),.12*_e(f*.7)),o.rotation.x=-.1,w(c,-2.1,-.5,.2),M(c,1.5);else if(p==="asustado"){let v=.022*_e(t*23)+.012*_e(t*37);s.rotation.z=v,w(l,-1.5,.3,-.2),w(c,-1.5,-.3,.2),M(l,1.9),M(c,1.9),o.rotation.x=-.12,_(h,.25),_(u,.25),w(h,-.15),w(u,-.12)}else if(p==="triste")o.rotation.x=.22,w(a,.42+.04*_e(f),.1*_e(f*.6)),w(l,-.12),w(c,-.12),M(l,.1),M(c,.1);else if(p==="empuja"){let v=f*5;w(o,.4),w(l,-1.75),w(c,-1.75),M(l,.25),M(c,.25),w(h,-.5*_e(v)),w(u,.5*_e(v)),_(h,.3+.4*Math.max(0,mr(v))),_(u,.3+.4*Math.max(0,-mr(v))),m=t*.5}else p==="lee"?(w(l,-.9,.3,0),w(c,-.9,-.3,0),M(l,1.1),M(c,1.1),w(a,.3+.03*_e(f),.12*_e(f*1.1))):p==="flota"?(x=.7+.18*_e(f*.9),s.rotation.z=.16*_e(f*.5),s.rotation.x=-.15+.12*_e(f*.7),w(l,-.3+.3*_e(f*.8),0,-.75),w(c,-.3+.3*_e(f*.8+2),0,.75),w(h,-.3+.2*_e(f)),w(u,.1+.2*_e(f+2)),_(h,.5),_(u,.7)):p==="duerme"&&(s.rotation.x=-Ln/2,x=.25,o.scale.z=1+.05*_e(f*1.6),a.rotation.set(0,0,0));for(let v of e.recibe??[]){let R=t-v.c;if(R<=0)continue;let E=(1-Math.exp(-R*26))*(v.que==="ko"?1:Math.exp(-R*2.3)),D=v.zona==="cuerpo";if(!(E<.01)){o.rotation.x+=(D?.6:-.5)*E,a.rotation.x+=(D?.35:-.85)*E,a.rotation.y+=.5*E,a.rotation.z+=.25*E,A-=(D?.16:.26)*E;for(let[L,F]of[[l,-1],[c,1]])L.rotation.z+=F*.75*E,L.rotation.x*=1-.4*E,L.b.rotation.x*=1-.6*E;if(y=R<.5||v.que==="ko"?"miedo":y,v.que==="ko"){let L=Bl(R/.7),F=L*L;s.rotation.x=-Ln/2*F,x=.2*F+(R>.7?.12*Math.abs(_e((R-.7)*9))*Math.exp(-(R-.7)*5):0),o.rotation.x+=.42*F,a.rotation.x+=.5*F;for(let B of[h,u])B.rotation.x*=1-F,B.b.rotation.x*=1-F;S=L}}}r.position.z=A,s.position.y=x+g;let b=p==="duerme"||(t+d*.4)%3.1<.12;return i.pinta(y,!b&&S<.8,C),m}function gd(i){let e=new j,t=i.ser==="gato",n=O(i.pelo,{r:.95}),s=O(new Ee(i.pelo).lerp(new Ee("#fff"),.55),{r:.95}),r=O("#1b1719",{r:.4}),o=new j;o.position.y=.46,e.add(o);let a=X(.36,.34,.82,n,.12);o.add(a);let l=new j;l.position.set(0,.26,.46),o.add(l),l.add(X(.4,.36,.36,n,.12));let c=X(.2,.16,t?.1:.24,s,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let h=X(.08,.06,.05,r,.02);h.position.set(0,-.02,t?.26:.38),l.add(h);let u=[-1,1].map(x=>{let m=new ot(new Me(.036,12,10),r);m.position.set(x*.1,.05,.18),l.add(m);let g=t?new ot(new Lt(.08,.17,4),n):X(.1,.24,.06,n,.03);return g.position.set(x*(t?.13:.21),t?.24:.06,0),g.castShadow=!0,l.add(g),m}),d=new j;d.position.set(0,.12,-.42);let f=X(.08,.42,.08,n,.035);f.position.y=.2,d.add(f),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,m])=>{let g=Eh(.12,.2,.2,n,s,[.13,.07,.17],s);return g.position.set(x,-.08,m),o.add(g),g});return{g:e,mano:l,alto:.95,pon(x){let m=i.hace,g=m==="corre",y=g||m==="camina",A=x*2*Ln*(g?2.2:1.2);p.forEach((w,M)=>{let _=[0,Ln,Ln,0][M];w.rotation.x=y?-(g?.9:.5)*_e(A+_):0,w.b.rotation.x=y?.9*Math.max(0,mr(A+_)):0}),d.rotation.set(-.6,0,.5*_e(x*(t?2:9))),l.rotation.set(.06*_e(x*2),.25*_e(x*.9),.12*_e(x*1.3)),u.forEach(w=>{w.scale.y=x%2.9<.1?.1:1});let S=y?.05*Math.abs(mr(A)):0;if(m==="salta"||m==="celebra"){let w=x%.8/.8;S=1.6*w*(1-w)}return o.rotation.x=0,m==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=S,y?x*(g?3.6:1.35):0}}}var Rt=Math.PI,Jt=Math.sin,ss=Math.cos,zl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Is=i=>(i=zl(i),i*i*(3-2*i)),yo={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},Ch=new Map;function r_(i){if(Ch.has(i))return Ch.get(i);let[e,t,n]=yo[i],s=512,r=new OffscreenCanvas(s,s),o=r.getContext("2d"),a=ln("capa"+i),l=h=>{for(let u of[-s,0,s])for(let d of[-s,0,s])o.save(),o.translate(u,d),h(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=o.fillStyle=t,n==="celdas")for(let h=0;h<8;h++)for(let u=0;u<8;u++){let d=[u*64+(h%2?32:0)+a()*8,h*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(n==="bolas")for(let h=0;h<70;h++){let u=[a()*s,a()*s,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...u,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...u,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(u[0]-u[2]*.35,u[1]-u[2]*.35,u[2]*.18,0,7),o.fill(),o.restore()})}if(n==="fibras")for(let h=0;h<26;h++){let u=h/26*s;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=s;d+=16)o.lineTo(d,u+5*Jt(d/s*Rt*4+h));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<s;d+=26)o.fillRect(d,u+6,3,10)}if(n==="poros")for(let h=0;h<90;h++){let u=[a()*s,a()*s,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...u,0,7),o.fill()})}if(n==="motas")for(let h=0;h<520;h++){o.globalAlpha=.25+a()*.5;let u=3+a()*a()*22;o.beginPath(),o.ellipse(a()*s,a()*s,u,u*.7,a()*3,0,7),o.fill()}if(n==="ondas")for(let h=0;h<12;h++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let u=0;u<=s;u+=8)o.lineTo(u,h/12*s+9*Jt(u/s*Rt*6+h*2));o.stroke()}if(n==="ladrillos"){o.lineWidth=8;for(let h=0;h<8;h++){o.beginPath(),o.moveTo(0,h*64),o.lineTo(s,h*64);for(let u=0;u<5;u++)o.moveTo(u*128+(h%2?64:0),h*64),o.lineTo(u*128+(h%2?64:0),h*64+64);o.stroke()}}if(n==="liso"){o.globalAlpha=.35;for(let h=0;h<5;h++)o.fillRect(0,h*104+20,s,10+a()*20)}let c=new pn(r);return c.colorSpace=Ot,c.wrapS=c.wrapT=Pn,c.repeat.set(.72,.72),c.anisotropy=8,Ch.set(i,c),c}var Bt=(i,e,t,n,s=0,r=32)=>te(new Qe(i,e,t,r),n,0,s,0),Gl={flecha:()=>{let i=new j,e=te(new Lt(.2,.55,4),Ye("metal","#dfe5ec"),0,.275,0);e.rotation.x=Rt,e.scale.z=.35,i.add(e,Bt(.06,.06,.16,O("#4a4f58",{m:.6,r:.4}),.6),Bt(.045,.045,2.6,O("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let n=new j,s=X(.02,.55,.2,O("#d8353b",{r:.7}),.005);s.position.set(0,3,.12),n.add(s),n.rotation.y=t*Rt*2/3,i.add(n)}return i},aguja:()=>{let i=new j,e=Ye("metal","#e3e9f0"),t=te(new Lt(.05,.4,20),e,0,.2,0);return t.rotation.x=Rt,i.add(t,Bt(.05,.05,1.2,e,1),Bt(.13,.1,.2,O("#2f8fe0"),1.68),Bt(.24,.24,1.3,new hn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Bt(.21,.21,.8,O("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),i},clavo:()=>{let i=new j,e=Ye("metal","#b9c2cc"),t=te(new Lt(.1,.35,24),e,0,.175,0);return t.rotation.x=Rt,i.add(t,Bt(.1,.1,1.7,e,1.2),Bt(.28,.28,.1,e,2.1)),i},taladro:()=>{let i=new j,e=Ye("metal","#cfd7e0"),t=te(new Lt(.17,.3,28),e,0,.15,0);t.rotation.x=Rt,i.add(t,Bt(.1,.1,2,e,1.3));let n=[];for(let s=0;s<=90;s++)n.push(new U(ss(s/90*Rt*12)*.13,.3+s/90*1.9,Jt(s/90*Rt*12)*.13));return i.add(te(new mn(new Mn(n),220,.05,8),e),Bt(.28,.2,.5,O("#2b2f38",{r:.5}),2.5),Bt(.42,.36,.7,O("#f5b81f",{r:.4}),3.1)),i.giro=16,i},raiz:()=>{let i=new j,e=O("#8a6239",{r:1}),t=ln("raiz");for(let n=0;n<9;n++){let s=n/9*Rt*2,r=n?.5+t()*.7:0,o=n?.5+t()*1.2:2.4;i.add(te(new mn(new Mn([new U(0,n?o+.5:2.6,0),new U(ss(s)*r*.5,o,Jt(s)*.1),new U(ss(s)*r,n?o-.45:0,Jt(s)*.1)]),24,n?.035:.09,8),e))}return i.add(te(new nn(.6,1),O("#4c9a3c",{plano:!0}),0,3,0)),i},gota:()=>{let i=[];for(let t=0;t<=24;t++){let n=t/24;i.push(new ae(Jt(n*Rt)*.3*(1-n*.62)+.001,n))}let e=new j;return e.add(te(new jt(i,32),O("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let i=new j;return i.add(Bt(.05,.05,4,new an({color:new Ee("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),te(new Me(.13,24,16),new an({color:new Ee("#fff0c0").multiplyScalar(5),toneMapped:!1}))),i}};function xd(i){let e=new j,t=3.3,n=.62,s=i.capas,r=2.9,o=s.reduce((p,x)=>p+yo[x.capa][3],0),a=(p,x)=>p===0?0:(p===s.length?.035:.055)*(Jt(x*3.1+p*2.3)+.5*Jt(x*7.3+p)),l=[],c=0;[...s].reverse().forEach((p,x)=>{let[m,,,g]=yo[p.capa],y=g/o*r,A=new en,S=40,w=b=>(b/S-.5)*t;for(let b=0;b<=S;b++)A[b?"lineTo":"moveTo"](w(b),c+a(x,w(b)));for(let b=S;b>=0;b--)A.lineTo(w(b),c+y+a(x+1,w(b)));let M=r_(p.capa),_=O("#ffffff",{mapa:M,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),T=O(m,{r:.8}),C=new ot(new Ji(A,{depth:n*2,bevelEnabled:!1}),[_,T]);C.position.z=-n,C.castShadow=C.receiveShadow=!0,e.add(C),l.push({...p,a:c,b:c+y}),c+=y}),e.marcas=[];let h=i.entra?l[Math.max(0,l.length-1-zl(Math.round(i.hasta??s.length-2),0,s.length-1))]:null,u=h?(h.a+h.b)/2:0,d=p=>Math.min(1.1,p*.3);if(h){let p=(Gl[i.entra]??Gl.flecha)(),x=new j;x.add(p),x.position.z=n+.02,e.add(x);let m=new en;m.moveTo(-.3,0),m.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),m.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let g=new ot(new Si(m,16),new an({color:s[0].capa==="piel"?"#4a0d18":"#1d1512"}));g.position.set(0,r+.03,n+.012),e.add(g);let y=s[0].capa==="piel"?"#c81e2d":yo[s[Math.min(1,s.length-1)].capa][0],A=new Fn(new nn(.045,0),O(y,{r:.4}),46),S=new Zt;A.frustumCulled=!1,e.add(A);let w=i.fase??"entra",M=r-u,_=w==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((C,b)=>{let v=[w==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[w]??22,{cura:40,tapa:150}[w]??14][b],R=new Fn(b?new Me(b===1?.1:.055,16,12):new Me(.07,14,10),O(C,{r:.4,e:C,ei:.15}),v);return R.frustumCulled=!1,e.add(R),R}),T=w==="cura"?[...Array(19)].map((C,b)=>{let v=u+(b+.5)/19*M,R=.08+.42*(b+.5)/19,E=te(new mn(new Fi(new U(-R,v+.025*(b%2?1:-1),0),new U(0,v-.06,.05),new U(R,v+.025*(b%2?-1:1),0)),16,.066,8),O("#f7c1c6",{r:.6}),0,0,n+.03);return E.userData.i=b,e.add(E),E}):[];e.anima=(C,b)=>{let v=C-(w==="entra"?d(b):w==="sale"?i.sale??b*.42:0),R=w==="cura"?Is((C-.4)/Math.max(1,b-1.1)):0,E=w==="dentro"?u+.03*Jt(C*6):w==="sale"?v<0?u:u+7*v*v:["cura","tapa","limpia"].includes(w)?99:v<0?r+2.6*Math.pow(-v/d(b),1.6):r-M*(1-Math.exp(-v*9));x.position.y=E,x.visible=E<9,p.giro&&(p.rotation.y=-C*p.giro);let D=w==="entra"?r-E:M*(1-R);if(g.scale.set(zl(D/1.4,.001,["sale","cura","tapa","limpia"].includes(w)?1.3:.72)*(1-R*.5),Math.max(.001,D),1),T.forEach(L=>{L.scale.x=Math.max(.001,Is((R*21-L.userData.i)/2))}),_?.forEach((L,F)=>{for(let B=0;B<L.count;B++){let H=De=>{let $=Jt(B*12.98+F*37.7+De*78.2)*43758.5;return $-Math.floor($)},G=(H(1)+C*(.12+.14*H(2))*(F===1?.6:1))%1,W=H(3)*M*.95,ie=(.06+.3*(1-W/M))*(1-R*.6),ge=H(4)<.5?-1:1;if(w==="tapa"&&F===2){let De=Is((C-H(1)*Math.max(1,b-1.6))/.7),$=(.05+.4*(1-W/M))*(H(6)*2-1);S.scale.setScalar(De*(1.5+H(5))),S.position.set($+ge*1.3*(1-De),r-W-.06,n+.06+.08*H(7)),S.updateMatrix(),L.setMatrixAt(B,S.matrix);continue}S.scale.setScalar((.6+.6*H(5))*Jt(G*Rt)*(F===0?1-R*.85:1)),S.position.set(ge*(1.2*(1-G)**2+ie*H(6)),r-W-.1+.06*Jt(C*3+B),n+.05+.1*H(7)),S.updateMatrix(),L.setMatrixAt(B,S.matrix)}L.instanceMatrix.needsUpdate=!0}),!(w!=="entra"&&(A.visible=w==="sale"&&v>0,!A.visible))){e.position.x=v>0&&v<.5?.05*Jt(v*80)*(1-v*2):0;for(let L=0;L<46;L++){let F=H=>{let G=Jt(L*12.98+H*78.2)*43758.5;return G-Math.floor(G)},B=v-F(1)*.12;S.scale.setScalar(B<0||B>1.1?0:1.2-B),S.position.set((F(2)-.5)*3.4*B,r+(1.5+F(3)*2.6)*B-4.6*B*B,n+F(4)*.9*B),S.updateMatrix(),A.setMatrixAt(L,S.matrix)}A.instanceMatrix.needsUpdate=!0}},w==="entra"&&e.marcas.push({foco:.3,de:C=>d(C)+.1,dura:.7,en:()=>new U(0,x.position.y,n+.1)})}let f=l.length;return l.forEach((p,x)=>{let m=f-1-x;e.marcas.push({texto:p.etiqueta??yo[p.capa][4],de:g=>(h?d(g)+.25:.35)+m*Math.min(.45,g*.55/f),en:()=>new U((m%2?-1:1)*t*.33,(p.a+p.b)/2,n)})}),e.alto=r+(h?.75:.1),e.ancho=t,e}function _d(i){let e=new j,t=O(i.color??"#e6a883",{r:.7}),n=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new ae(...p)),s=O("#6d7a4a",{r:.95}),r=O("#2f3440",{r:.6}),o=i.fase??"dentro";e.add(te(new jt(new ci(n).getPoints(60),48),t),Bt(.47,.43,1.1,s,2.85,40),Bt(.225,.215,.34,O("#f2f0ea",{r:.95}),.46));let a=X(.5,.3,.95,r,.13);a.position.set(0,.2,.2);let l=X(.54,.1,1,O("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=te(new yt(.262+.012*p,.05,10,48),O(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Rt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(Gl[i.entra]??Gl.flecha)(),h=new j;c.scale.setScalar(.62),h.add(c),h.rotation.z=-Rt/2+.12,e.add(h);let u=te(new Me(.09,20,14),O("#8f1424",{r:.4}),.27,1.3,.06),d=new Fn(new Me(.035,12,10),O("#c81e2d",{r:.25}),16),f=new Zt;return u.scale.set(.4,1,1),d.frustumCulled=!1,e.add(u,d),e.anima=(p,x)=>{let m=o==="entra"?.45:-1,g=p-m;h.position.set(g<0?-.14+9*-g:-.14,1.3-.1*Math.max(0,-g),.04),h.rotation.y=g>0?.1*Jt(g*40)*Math.exp(-g*2.2)+.012*Jt(p*5):0,u.visible=g>0,e.rotation.y=.06*Jt(p*.9);for(let y=0;y<16;y++){let A=Jt(y*12.98)*43758.5,S=A-Math.floor(A),w=(S+p*.32)%1,M=g>S*1.2;f.scale.set(M?1:0,M?1.5:0,M?1:0),f.position.set(.3-.06*w+.02*S,1.24-.85*w*w,.1*(S-.3)),f.updateMatrix(),d.setMatrixAt(y,f.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new U(.28,1.3,.1))}),e}var o_={carcasa:[.62,i=>{let e=new j,t=O(i??"#f5b81f",{r:.4,dos:!0}),n=te(new Qe(.62,.62,.62,48,1,!0,.5,Rt*2-1.5),t);e.add(n);for(let s of[-.31,.31]){let r=te(new yt(.62,.035,10,60),t,0,s,0);r.rotation.x=Rt/2,e.add(r)}return e}],tapa:[.2,i=>{let e=new j,t=O(i??"#2b2f38",{r:.45});e.add(Bt(.6,.64,.16,t,0,48));for(let n=0;n<6;n++)e.add(te(new Qe(.05,.05,.05,16),Ye("metal"),ss(n*Rt/3)*.47,.1,Jt(n*Rt/3)*.47));return e}],engranaje:[.24,i=>{let e=new j,t=Ye("metal",i??"#e0803a");e.add(Bt(.44,.44,.2,t,0,48),Bt(.16,.16,.26,Ye("metal","#dfe5ec"),0));for(let n=0;n<16;n++){let s=new j,r=X(.15,.2,.1,t,.015);r.position.x=.49,s.add(r),s.rotation.y=n*Rt/8,e.add(s)}return e.gira=1.6,e}],muelle:[.62,i=>{let e=[];for(let t=0;t<=160;t++)e.push(new U(ss(t/160*Rt*11)*.34,(t/160-.5)*.58,Jt(t/160*Rt*11)*.34));return te(new mn(new Mn(e),320,.045,10),Ye("metal",i??"#cfd8e2"))}],iman:[.36,i=>{let e=new j;for(let t=0;t<4;t++)e.add(te(new Qe(.44,.44,.34,16,1,!1,t*Rt/2+.04,Rt/2-.08),O(t%2?"#2f6fe0":i??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,i=>{let e=new j,t=Ye("metal",i??"#d9803a");e.add(Bt(.2,.2,.5,O("#4a505b",{m:.5,r:.5})));for(let n=0;n<9;n++){let s=te(new yt(.36,.036,10,48),t,0,-.2+n*.05,0);s.rotation.x=Rt/2,e.add(s)}return e}],eje:[.7,i=>Bt(.09,.09,.7,Ye("metal",i??"#dfe5ec"))],aro:[.14,i=>{let e=te(new yt(.46,.07,14,56),Ye("metal",i??"#b9c4d0")),t=new j;return e.rotation.x=Rt/2,t.add(e),t}],rodamiento:[.2,i=>{let e=new j,t=Ye("metal",i??"#cfd8e2");for(let n of[.5,.26]){let s=te(new yt(n,.05,12,56),t);s.rotation.x=Rt/2,e.add(s)}for(let n=0;n<9;n++)e.add(te(new Me(.085,20,14),Ye("metal","#ffffff"),ss(n*Rt/4.5)*.38,0,Jt(n*Rt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,i=>Bt(.42,.42,.5,Ye("plastico",i??"#4f8bff"))],piston:[.6,i=>{let e=new j,t=Ye("metal",i??"#cfd8e2");e.add(Bt(.4,.4,.3,t,.14,40),Bt(.09,.09,.4,t,-.14));for(let n of[.08,.2]){let s=te(new yt(.4,.02,8,48),O("#2b2f38"),0,n,0);s.rotation.x=Rt/2,e.add(s)}return e.bombea=.1,e}],ventilador:[.18,i=>{let e=new j,t=O(i??"#39c0d8",{r:.4,dos:!0});e.add(Bt(.13,.13,.16,O("#2b2f38")));for(let n=0;n<7;n++){let s=new j,r=X(.42,.02,.2,t,.005);r.position.x=.32,r.rotation.x=.5,s.add(r),s.rotation.y=n*Rt/3.5,e.add(s)}return e.gira=8,e}],pila:[.6,i=>{let e=new j;return e.add(Bt(.3,.3,.5,O(i??"#2fae5a",{r:.35})),Bt(.305,.305,.14,Ye("oro"),.16),Bt(.1,.1,.08,Ye("metal"),.29)),e}],chip:[.12,i=>{let e=new j;e.add(X(1,.06,1,O(i??"#1d6b46",{r:.5}),.02));let t=X(.42,.08,.42,O("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let n=0;n<24;n++){let s=n>>2>>1,r=X(.03,.02,.12,Ye("oro"),.002),o=n%4*Rt/2;r.position.set(ss(o)*.28+Jt(o)*(s-1)*.13,.05,Jt(o)*.28-ss(o)*(s-1)*.13),r.rotation.y=Rt/2-o,e.add(r)}return e}],lente:[.16,i=>{let e=te(new Me(.48,48,24),new hn({color:i??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new j,n=te(new yt(.48,.04,12,56),O("#23262e",{r:.4}));return n.rotation.x=Rt/2,t.add(e,n),t}],pantalla:[.08,i=>{let e=new j;e.add(X(.72,.05,1.2,O("#15171d",{r:.15}),.02));let t=X(.64,.01,1.1,O(i??"#2f7bff",{e:i??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,i=>{let e=new j;return e.add(te(new Lt(.3,.5,40),Ye("metal",i??"#e6ebf1"),0,.05,0),Bt(.3,.3,.1,Ye("metal","#aab4c0"),-.25)),e}],bola:[.6,i=>te(new Me(.3,40,28),Ye("plastico",i??"#ff5a4f"))],caja:[.5,i=>X(.95,.5,.95,Ye("plastico",i??"#8a93a3"),.06)],tornillo:[.5,i=>{let e=new j,t=Ye("metal",i??"#c4ccd6");e.add(Bt(.09,.09,.42,t,-.04),te(new Qe(.2,.2,.1,6),t,0,.2,0));for(let n=0;n<6;n++){let s=te(new yt(.095,.016,6,24),t,0,-.22+n*.06,0);s.rotation.x=Rt/2,e.add(s)}return e}]};function vd(i){let e=new j,t=i.piezas.map(d=>{let[f,p]=o_[d.pieza],x=new j,m=p(d.color);return x.add(m),e.add(x),{...d,h:f,q:x,x:m}}),n=t.reduce((d,f)=>d+f.h*.8,0),s=Math.min(1.35,2.1/n),r=Math.min(.34,1.7/t.length),o=t.length,a=(d,f)=>Is((d-Math.min(.7,f*.14))/.7)*(1-Is((d-f+.75)/.55));e.marcas=[];let l=(d,f)=>{let p=a(d,f),x=0;e.alto=n*s+p*r*(o-1)+.25,[...t].reverse().forEach((m,g)=>{let y=m.h*.8*s;m.q.position.y=x+y/2+.06,x+=y+p*r,m.q.scale.setScalar(s),m.x.gira&&(m.x.rotation.y=d*m.x.gira),m.x.bombea&&(m.x.position.y=m.x.bombea*Jt(d*9)*p)}),t.forEach((m,g)=>{let y=u(g,d,f);m.q.position.z=y*.5,m.q.scale.setScalar(s*(1+y*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),h=(d,f)=>Math.min(.7,f*.14)+.55+d*c(f),u=(d,f,p)=>Is((f-h(d,p))/.2)*(1-Is((f-h(d,p)-c(p))/.2))*a(f,p);return t.forEach((d,f)=>{let p=()=>d.q.getWorldPosition(new U);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:f%2?-1:1,aparte:.62*s,de:x=>h(f,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*s,de:x=>h(f,x),dura:.55,en:p})}),e.anima=l,e.alto=n*s,e.ancho=1.9,l(0,4),e}var yd=i=>{let e=new j,t=.25+1.75*zl(i.alto??1),n=Ye(i.material??"plastico",i.color??"#ffb02e"),s=X(.62,t,.62,n,.07);return s.position.y=t/2,e.add(s),e};var ft=Math.PI,tt=(...i)=>{let e=new j;return e.add(...i.filter(Boolean)),e},ut=(i,e,t,n,s=0,r=0,o=0,a=28)=>te(new Qe(i,e,t,a),n,s,r,o),zi=(i,e,t=0,n=0,s=0)=>te(new Me(i,32,24),e,t,n,s),He=(i,e,t,n)=>(i.position.set(e,t,n),i),jn=i=>(i.castShadow=!1,i),Ls=(i,e,t,n=.03)=>{let s=new Ji(i,{depth:e,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:3,curveSegments:24});return s.center(),te(s,t)},bd={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},a_={cubos:"cubo",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},Qn,Sd=i=>{Qn=a_[i]};function bo(i,e){if(Qn){let r=new j,o=1+i()*.8,a=O(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][i()*4|0],{r:.95,plano:Qn==="cono"}),l=O("#6f4a2c",{r:1}),c=(h,u,d,f,p)=>{let x=te(h,a,u,d,f);p&&x.scale.set(...p),r.add(x)};if(r.add(Qn==="cubo"?X(.26,o,.26,l,.01).translateY(o/2):ut(.07,Qn==="bola"?.2:.11,o,l,0,o/2,0,Qn==="cono"?5:14)),Qn==="disco")c(new Me(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(Qn==="bola")for(let[h,u,d,f]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new Me(f,26,18),h,o+u,d);else if(Qn==="cubo")for(let[h,u,d,f]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=X(f,f*.8,f,a,.01);p.position.set(h,o+u,d),r.add(p)}else if(Qn==="capas")for(let h=0;h<4;h++)c(new Me(1,24,14),(h%2?-.35:.3)*(1-h*.15),o*.75+h*.36,0,[.9-h*.15,.17,.62-h*.1]);else for(let h=0;h<2;h++)c(new Lt(.82-h*.22,1.25,6),0,o+.4+h*.62,0);return r}let t=new j,n=1+i()*.8,s=O(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][i()*4|0],{r:.95,plano:!0});t.add(ut(.09,.15,n,O("#6f4a2c",{r:1}),0,n/2,0,8));for(let r=0;r<6;r++){let o=te(new nn(.45+i()*.3,1),s,(i()-.5)*.9,n+.25+i()*.7,(i()-.5)*.9);o.rotation.set(i()*3,i()*3,0),t.add(o)}return t}function Ph(i){let e=new j,t=O(["#2f6b41","#27593a","#397a48"][i()*3|0],{r:1,plano:!0}),n=.5;e.add(ut(.09,.13,n,O("#5a3c25"),0,n/2,0,8));for(let s=0;s<4;s++)e.add(ut(.02,.85-s*.17,.85,t,0,n+.3+s*.5,0,9));return e}function Ih(i,e){let t=new j,n=2.4+i()*.8,s=2.4+(i()*2|0)*1.3,r=2.6,o=O(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][i()*5|0],{r:.95}),a=O("#5b3b22",{r:.9}),l=O(["#c0432f","#a8392c","#8f4a2a","#b65a34"][i()*4|0],{mapa:Nt("teja"),rep:[3,2],r:.9,relieve:2});t.add(He(X(n,s,r,o,0),0,s/2,0));let c=new en([[-n/2-.25,0],[n/2+.25,0],[0,1.5]].map(p=>new ae(...p))),h=new Ji(c,{depth:r+.3,bevelEnabled:!1}),u=te(h,o,0,s,-r/2-.15);u.scale.set(.96,.96,.98),t.add(u);let d=Math.hypot(n/2+.3,1.5);for(let p of[-1,1]){let x=X(d+.15,.14,r+.55,l,.02);x.position.set(p*(n/4+.07),s+.78,0),x.rotation.z=-p*Math.atan2(1.5,n/2+.25),t.add(x)}let f=(p,x,m)=>{if(t.add(He(X(.62,.8,.06,a,.01),p,x,r/2+.02),He(X(.5,.68,.07,O(m?"#ffd27a":"#86a5bf",m?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,r/2+.035),He(X(.04,.68,.08,a,0),p,x,r/2+.045)),i()<.6){t.add(He(X(.66,.14,.2,a,.02),p,x-.48,r/2+.12));for(let g=0;g<5;g++)t.add(zi(.07,O(["#ff5d8f","#ffd23f","#ff7a45"][g%3]),p-.24+g*.12,x-.36,r/2+.15))}};t.add(He(X(.7,1.35,.08,O("#6d4526",{mapa:Nt("madera")}),.02),-n*.22,.68,r/2+.03)),f(n*.24,1.15,i()<.7);for(let p=2.35;p<s;p+=1.3)f(-n*.22,p+.05,i()<.5),f(n*.24,p+.05,i()<.7);for(let p=1.85;p<s;p+=1.3)t.add(He(X(n+.04,.11,r+.04,a,.01),0,p,0));for(let p of[-n/2,n/2])t.add(He(X(.13,s,.13,a,.01),p,s/2,r/2));return t}function Mo(i,e=8+i()*14,t){let n=2.6+i()*1.8,s=new gn({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][i()*5|0],roughness:.55,metalness:.15}),r=Math.round(n),o=Math.max(1,Math.round(e/4));s.map=Nt("ventanas").clone(),s.emissiveMap=Nt("ventanas-luz").clone();for(let l of[s.map,s.emissiveMap])l.wrapS=l.wrapT=Pn,l.repeat.set(r/3,o/2),l.offset.set((i()*8|0)/8,(i()*8|0)/8),l.needsUpdate=!0;s.emissive.set("#ffffff"),s.emissiveIntensity=t?1.25:.05;let a=tt(He(X(n,e,n,s,0),0,e/2,0),He(X(n+.12,.24,n+.12,O("#8b93a0"),0),0,e,0));return i()<.5&&a.add(ut(.03,.03,1.6,O("#555c66"),0,e+.9,0,8)),a.add(He(X(.8,.5,.8,O("#7c8590"),.02),n*.2,e+.3,-n*.1)),a}function kl(i){let e=O("#23272e",{m:.5,r:.5});return tt(ut(.05,.08,3,e,0,1.5,0,10),He(X(.34,.06,.34,e,.01),0,3.35,0),jn(He(X(.24,.36,.24,O("#ffe2a0",{e:"#ffb347",ei:i?3.2:.3}),.02),0,3.14,0)),ut(.14,.16,.1,e,0,.05,0,12))}function Td(i,e,t){let n=new j,s=14,r=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new en([[-.17,0],[.17,0],[0,-.42]].map(l=>new ae(...l))),a=new Si(o);for(let l=0;l<s;l++){let c=(l+.5)/s,h=te(a,O(r[l%6],{dos:!0}));h.position.set(i[0]+(e[0]-i[0])*c,i[1]+(e[1]-i[1])*c-Math.sin(c*ft)*.8,i[2]+(e[2]-i[2])*c),h.userData.ond=l*.7,n.add(h)}return n}function Ds(i,e=9,t="#ffffff"){let n=[];for(let r=0;r<e;r++){let o=(i()-.5)*90,a=15+i()*12,l=-22-i()*45,c=1.6+i()*2.2;for(let h=0;h<11;h++)n.push({p:[o+(i()-.5)*8*c*.6,a+i()*1.3*c*.5,l+(i()-.5)*3],s:[c*(.7+i()*.7),c*(.55+i()*.4),c*.8]})}let s=Tn(Qn==="cubo"?new Ft(1.7,1.3,1.7):Qn==="cono"?new nn(1,0):new nn(1,2),O(t,{r:1,e:t,ei:.22}),n,!1);return s.receiveShadow=!1,s}var Md=(i=10,e=.7,t=.2)=>{let n=new en;for(let r=0;r<=i*4;r++){let o=r/(i*4)*2*ft,a=r%4<2?e+t:e;n[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new _s;return s.absarc(0,0,e*.32,0,2*ft,!0),n.holes.push(s),n},l_=i=>{let e=new j,t=ut(.5,.5,.1,i,0,0,0,48),n=te(new yt(.46,.045,12,48),i);n.rotation.x=ft/2,t.castShadow=!0;let s=X(.12,.14,.44,i,.03);return e.add(t,n,s),e.rotation.x=ft/2,tt(He(e,0,.55,0))};function c_(i,e){let t=new j,n=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(h=>new ae(Math.max(h[0],.001),h[1])),s=i.color??"#6a22b8",r=ft*.62,o=O(s,{m:.85,r:.22,dos:!0}),a=O("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(h=>O(h,{r:.9}));t.add(te(new jt(n,56,r/2,ft*2-r),o),te(new yt(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=ft/2;let c=[[],[],[]];for(let h=0;h<900;h++){let u=.1+e()*.72,d=(.55-(u-.1)*.135)*Math.sqrt(e())*.98,f=e()*ft*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(f)*d,u,Math.sin(f)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((h,u)=>t.add(Tn(new nn(1,0),l[u],h,!1)));for(let h=-3;h<=3;h++)for(let u=-3;u<=3;u++)h*h+u*u<=10&&t.add(te(new Ft(.09,.06,.09),a,h*.15,-.05,u*.15));for(let h of[-.15,.15]){let u=te(new Lt(.045,.34,4),a,h,1.34,.05);u.rotation.x=ft,t.add(u)}return t.add(te(new Qe(.34,.34,.16,48),O("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,tt(t)}var Et={capsula:c_,arbol:(i,e)=>bo(e,i.color),casa:(i,e)=>Ih(e,i.color),edificio:(i,e,t)=>Mo(e,9,t.noche),farola:(i,e,t)=>kl(t.noche),coche:(i,e)=>{let t=Ye("plastico",i.color??"#e0452f"),n=O("#1d2733",{r:.1,m:.4}),s=O("#17181b",{r:.9}),r=tt(He(X(1.5,.5,3.4,t,.14),0,.62,0),He(X(1.3,.52,1.8,t,.16),0,1.06,-.15),He(X(1.32,.36,1.5,n,.08),0,1.08,-.15),He(X(1.16,.36,1.84,n,.08),0,1.08,-.15));r.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new j,c=ut(.34,.34,.24,s),h=ut(.18,.18,.26,O("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=h.rotation.z=ft/2,l.add(c,h),l.position.set(o,.34,a),r.add(l),r.ruedas.push(l)}for(let o of[-.5,.5])r.add(He(X(.3,.14,.06,O("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),He(X(.3,.12,.06,O("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return r},barco:i=>{let e=new en;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=Ls(e,.7,Ye("plastico",i.color??"#d9512c"),.06);t.rotation.x=-ft/2,t.rotation.z=ft,t.position.set(0,.3,0);let n=new en([[0,0],[1.5,0],[0,3]].map(r=>new ae(...r))),s=te(new Si(n),O("#fbf7ec",{dos:!0}),0,1,-.2);return s.rotation.y=ft/2,tt(t,He(X(.9,.1,2.6,O("#b98a56"),.02),0,.68,0),ut(.05,.06,3.6,O("#6b4a2d"),0,2.3,.1,8),s)},avion:i=>{let e=Ye("plastico","#f4f6fa"),t=Ye("plastico",i.color??"#e0452f"),n=te(new Kt(.36,2.6,8,24),e,0,1,0);n.rotation.x=ft/2;let s=tt(n,He(X(4.2,.07,.8,e,.03),0,.95,.1),He(X(1.5,.06,.42,e,.03),0,1.15,-1.45),He(X(.07,.8,.5,t,.03),0,1.6,-1.5),He(X(.5,.16,.4,O("#17202b",{r:.1}),.06),0,1.22,1.35));for(let r of[-1.1,1.1]){let o=ut(.17,.14,.6,t,r,.76,.3);o.rotation.x=ft/2,s.add(o)}return s},cohete:i=>{let e=Ye("plastico","#f2f4f8"),t=Ye("plastico",i.color??"#e0452f"),n=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new ae(...o)),s=tt(te(new jt(n.reverse(),36),e),te(new Me(.24,24,18),O("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),ut(.3,.4,.22,O("#545c68",{m:.8,r:.35}),0,.42,0));s.add(te(new jt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new ae(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new en;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=Ls(a,.06,t,.02),c=new j;l.position.set(.72,.72,0),c.rotation.y=o*2*ft/3+ft/2,c.add(l),s.add(c)}let r=jn(te(new Lt(.3,1.5,24),O("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return r.rotation.x=ft,s.llama=r,s.add(r),s},satelite:()=>{let i=O("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=tt(He(X(.8,.9,.8,Ye("oro"),.05),0,1,0));for(let n of[-1,1]){e.add(He(X(.4,.06,.06,O("#ccd2da"),0),n*.6,1,0));for(let s=0;s<3;s++)e.add(He(X(.58,.8,.04,i,.01),n*(1.1+s*.62),1,0))}let t=te(new Me(.42,24,12,0,2*ft,0,1),O("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:i=>{let e=i.color?O(i.color,{r:.85,mapa:Nt("roca")}):O("#ffffff",{mapa:Nt("planeta"),r:.7}),t=jn(te(new Me(1.06,48,32),new an({color:i.color??"#7ec8ff",transparent:!0,opacity:.16,side:sn})));return tt(He(tt(zi(1,e),t),0,1,0))},sol:()=>tt(jn(zi(1,O("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>tt(zi(1,O("#ffffff",{mapa:Nt("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>l_(Ye("oro")),monedas:(i,e)=>{let t=Ye("oro"),n=new j;for(let[s,r,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=ut(.29,.29,.07,t,s+(e()-.5)*.05,.036+a*.074,r+(e()-.5)*.05,32);n.add(l)}return n},billetes:(i,e)=>{let t=new j,n=O("#6fae6a",{r:.9}),s=O("#f0ead2");for(let r=0;r<5;r++){let o=tt(He(X(1.1,.15,.52,n,.02),0,0,0),He(X(.16,.16,.53,s,.01),0,0,0));o.position.set((e()-.5)*.12,.08+r*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:i=>tt(He(X(1,1,1,i.color?Ye(i.material??"plastico",i.color):O("#ffffff",{mapa:Nt("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let i=O("#a8713f",{mapa:Nt("madera")}),e=Ye("oro"),t=new j,n=ut(.5,.5,1.4,i);n.rotation.z=ft/2,n.scale.set(1,1,1);let s=te(new Qe(.5,.5,1.4,24,1,!1,0,ft),i);s.rotation.z=ft/2,t.add(s,He(X(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,s.position.z=.5,t.position.set(0,.7,-.5);let r=tt(He(X(1.4,.7,1,i,.02),0,.35,0),t,jn(He(X(1.2,.1,.8,O("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])r.add(He(X(.12,.72,1.03,e,.02),o,.36,0));return r.abre=t,r},movil:i=>Rh(tt(He(X(.92,1.9,.1,O("#15171b",{r:.25,m:.6}),.05),0,1,0)),ns(i.texto??"\u2665",{fondo:i.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:i=>Rh(tt(He(X(2.9,1.75,.1,O("#1a1d23",{r:.4}),.04),0,1.9,0),He(X(.1,1.1,.1,O("#30353d"),0),0,.5,-.06),He(X(1.1,.06,.5,O("#30353d"),.02),0,.03,0)),ns(i.texto??"\u2582\u2584\u2586\u2588",{fondo:i.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),cartel:i=>{let e=He(X(1.7,1.05,.08,O("#e8dcc0"),.02),0,1.75,0),t=te(new Gt(1.6,.95),O("#ffffff",{mapa:ns(i.texto??"!",{fondo:i.color??"#fff7e2",letra:i.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),n=O("#ffffff",{mapa:Nt("madera")});return tt(e,t,He(X(.12,1.4,.1,n,0),-.5,.6,-.05),He(X(.12,1.4,.1,n,0),.5,.6,-.05))},libro:(i,e)=>tt(He(X(1,.2,1.3,O(i.color??"#b23a48"),.03),0,.12,0),He(X(.95,.15,1.24,O("#f5efdf"),.01),.04,.12,0)),libros:(i,e)=>{let t=new j,n=0;for(let s of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let r=.16+e()*.1,o=Et.libro({color:s},e);o.scale.set(1,r/.2,1),o.position.set((e()-.5)*.2,n,0),o.rotation.y=(e()-.5)*.5,n+=r*1.15,t.add(o)}return t},bombilla:()=>{let i=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(n=>new ae(...n)).reverse(),e=jn(te(new jt(new ci(i).getPoints(40),48),new hn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=tt(e,jn(te(new yt(.14,.025,8,24),O("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let n=0;n<4;n++)t.add(ut(.23-n*.015,.23-n*.015,.09,O("#aab1bb",{m:1,r:.3}),0,.46-n*.11,0));return t},reloj:()=>{let i=new j,e=ut(.95,.95,.14,O("#ffffff",{r:.5}),0,0,0,56),t=te(new yt(.95,.09,14,56),O("#2a2f38",{m:.6,r:.3}));e.rotation.x=ft/2,i.add(e,t);for(let r=0;r<12;r++){let o=X(.05,r%3?.1:.2,.03,O("#20242b"),.005),a=r*ft/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,i.add(o)}let n=(r,o,a)=>{let l=new j;return l.add(He(X(o,r,.03,O(a),.01),0,r/2-.06,.11)),i.add(l),l},s=tt(He(i,0,1.05,0));return s.agujas=[n(.72,.06,"#20242b"),n(.48,.09,"#20242b"),n(.8,.025,"#e0322b")],s},taza:i=>{let e=Ye("plastico",i.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(s=>new ae(...s)),n=te(new yt(.24,.06,12,24,ft),e,.48,.5,0);return n.rotation.z=-ft/2,tt(te(new jt(t,40),e),ut(.46,.46,.02,O("#4a2a17",{r:.15}),0,.8,0),n)},maceta:(i,e)=>{let t=tt(ut(.36,.26,.5,O("#c9683d",{r:.9}),0,.25,0),ut(.32,.32,.04,O("#4a3222"),0,.5,0)),n=O(i.color??"#3f9a4a",{r:.7,dos:!0});for(let s=0;s<11;s++){let r=te(new Me(.5,12,8),n);r.scale.set(.16,.62+e()*.4,.05);let o=new j,a=s/11*2*ft+e();r.position.y=.4,o.add(r),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=s,t.add(o)}return t},mesa:i=>{let e=O(i.color??"#ffffff",{mapa:Nt("madera")}),t=tt(He(X(2,.1,.95,e,.02),0,.78,0));for(let n of[-.9,.9])for(let s of[-.38,.38])t.add(He(X(.1,.75,.1,e,.01),n,.37,s));return t},silla:i=>{let e=O(i.color??"#3d4657"),t=tt(He(X(.6,.1,.6,e,.03),0,.48,0),He(X(.6,.75,.1,e,.03),0,.95,-.27));for(let n of[-.24,.24])for(let s of[-.24,.24])t.add(He(X(.07,.46,.07,e,0),n,.23,s));return t},flecha:i=>{let e=new en([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(n=>new ae(...n))),t=Ls(e,.2,Ye(i.material??"plastico",i.color??"#37c26b"),.05);return t.position.y=.95,tt(t)},engranaje:i=>{let e=Ls(Md(),.22,Ye(i.material??"metal",i.color??"#aeb7c4"),.03),t=Ls(Md(8,.45,.16),.2,Ye("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let n=tt(e,t);return n.dientes=[e,t],n},nube:i=>{let e=new j,t=O(i.color??"#ffffff",{r:1,e:i.color??"#ffffff",ei:.15});for(let[n,s,r]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(zi(r,t,n,s,0));return e},fuego:(i,e)=>{let t=new j;t.fuego=[];for(let n=0;n<16;n++){let s=jn(te(new Lt(.2+e()*.12,.9+e()*.6,7),O(["#ffd23f","#ff8a1f","#ff4a1f"][n%3],{e:["#ffc21f","#ff7a12","#ff3a10"][n%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(s),t.add(s)}for(let n of[-.5,.5,1.6]){let s=ut(.09,.09,1.2,O("#4a2f1d"),0,.08,0,8);s.rotation.set(ft/2,n,0),t.add(s)}return t},volcan:(i,e)=>{let t=new Qe(.7,3,3.4,40,14,!0),n=t.attributes.position;for(let r=0;r<n.count;r++){let o=Math.atan2(n.getZ(r),n.getX(r)),a=1+.09*Math.sin(o*5+n.getY(r)*1.3)+.06*Math.sin(o*11-n.getY(r)*2.1);n.setX(r,n.getX(r)*a),n.setZ(r,n.getZ(r)*a)}t.computeVertexNormals();let s=tt(te(t,O("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),jn(ut(.62,.62,.05,O("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let r=0;r<4;r++){let o=new j,a=2+e()*1.6,l=jn(X(.3,a,.22,O("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=r*1.7-1,o.add(l),s.add(o)}return s.chispas=3.4,s},servidor:(i,e)=>{let t=tt(He(X(1,2.1,.9,O("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let n=0;n<9;n++){t.add(He(X(.86,.16,.04,O("#333b47",{m:.6,r:.4}),.01),0,.25+n*.21,.45));for(let s=0;s<4;s++){let r=jn(He(X(.05,.05,.03,O("#3dff9a",{e:s%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+s*.11,.25+n*.21,.475));t.leds.push(r),t.add(r)}}return t},corazon:i=>{let e=new en;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=Ls(e,.3,Ye(i.material??"plastico",i.color??"#ff3b5c"),.12);return t.position.y=1,tt(t)},estrella:i=>{let e=new en;for(let n=0;n<10;n++){let s=ft/2+n*ft/5,r=n%2?.42:.95;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}let t=Ls(e,.22,Ye(i.material??"oro",i.color??"#ffd23f"),.06);return t.position.y=1,tt(t)},globo:i=>{let e=te(new Me(.55,28,22),Ye("plastico",i.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,tt(e,ut(.008,.008,1.1,O("#dddddd"),0,.5,0,5))},pez:i=>{let e=Ye("plastico",i.color??"#ff8a2b"),t=te(new Me(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let n=te(new Lt(.3,.5,4),e,0,1,-.68);n.rotation.x=ft/2,n.scale.x=.25;let s=tt(t,n);for(let r of[-.17,.17])s.add(zi(.06,O("#ffffff"),r,1.1,.32),zi(.035,O("#111111"),r*1.2,1.1,.36));return s.cola=n,s},roca:(i,e)=>{let t=new nn(.8,2),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=new U().fromBufferAttribute(n,s),o=1+.18*Math.sin(r.x*5+1)*Math.sin(r.y*6)+.1*Math.sin(r.z*9);n.setXYZ(s,r.x*o,r.y*o*.75,r.z*o)}return t.computeVertexNormals(),tt(te(t,O(i.color??"#9a9ca2",{plano:!0,mapa:Nt("roca")}),0,.5,0))},muro:i=>tt(He(X(3.4,2.4,.4,O(i.color??"#ffffff",{mapa:Nt("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:i=>{let e=new j,t=new hn({color:i.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),n=[...String(i.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,r=new Me(.2,24,18),o=c=>/[.,]/.test(c)?.46:s,l=-(n.reduce((c,h)=>c+o(h),0)||s)/2;return(n.length?n:["1"]).forEach(c=>{let h=new j;h.position.x=l+o(c)/2,l+=o(c);for(let u of bd[c.toLowerCase()]??bd[1]){let d=u.map(([p,x])=>new U(p*.62,.2+x*1.35,0)),f=new Mn(d,!1,"centripetal");h.add(te(new mn(f,48,.2,20),t));for(let p of[d[0],d.at(-1)])h.add(te(r,t,p.x,p.y,0))}e.add(h)}),e},corte:xd,despiece:vd,columna:yd,pierna:_d,faro:(i,e,t)=>{let n=new j,s=O("#f4efe6",{r:.6}),r=O(i.color??"#d33a35",{r:.6}),o=O("#2b2f38",{m:.4,r:.5}),a=3.6;n.add(te(new Qe(1.15,1.5,.4,9),O("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let h=c/6,u=d=>.62-.24*d;n.add(ut(u(h+1/6),u(h),a/6,c%2?r:s,0,.4+a*(h+1/12),0))}n.add(ut(.52,.52,.08,o,0,a+.44,0),ut(.25,.25,.5,O("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),te(new Lt(.42,.4,28),r,0,a+1.16,0));let l=n.haz=new j;l.position.y=a+.72;for(let c of[-1,1]){let h=new Lt(1.5,11,32,12,!0),u=h.attributes.position;h.setAttribute("color",new je([...Array(u.count)].flatMap((f,p)=>Array(3).fill(((u.getY(p)+5.5)/11)**1.6)),3));let d=new ot(h,new an({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:ro,depthWrite:!1,side:Xt,fog:!1}));d.rotation.z=c*ft/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return n.add(l),n},torre:i=>{let e=new j,t=O(i.color??"#8a5f3c",{m:.35,r:.6}),n=a=>1.75*Math.pow(1-a/10,2.1)+.1,s=(a,l,c)=>{let h=l.clone().sub(a),u=ut(c,c,h.length(),t,0,0,0,6);u.position.copy(a).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(new U(0,1,0),h.normalize()),e.add(u)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new U(r[a%4][0]*n(l),l,r[a%4][1]*n(l));for(let a=0;a<4;a++){e.add(te(new mn(new Mn([...Array(12)].map((d,f)=>o(a,f/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)s(o(a,l[d]),o(a+1,l[d+1]),.035),s(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),h=o(a+1,.25),u=c.clone().add(h).multiplyScalar(.5);u.y=3.05,e.add(te(new mn(new Fi(c,u,h),24,.06,6),t)),e.add(He(X(.62,.3,.62,O("#cbbfae"),.03),r[a][0]*n(0),.15,r[a][1]*n(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(He(X(n(a)*2+l,c,n(a)*2+l,t,.03),0,a,0));return e.add(ut(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let i=O("#d6a45c",{mapa:Nt("madera")}),e=new j;for(let t of[-.36,.36])e.add(ut(.05,.05,9,i,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let n=ut(.04,.04,.78,i,0,t,0,10);n.rotation.z=ft/2,e.add(n)}return e},gota:i=>{let e=[];for(let t=0;t<=24;t++){let n=t/24;e.push(new ae(Math.sin(n*ft)*.55*(1-n*.62)+.001,n*1.7))}return tt(te(new jt(e,32),new hn({color:i.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:i=>{let e=new j,t=ln("at");for(let n=0;n<9;n++)e.add(zi(.17,Ye("plastico",n%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let n=0;n<3;n++){let s=new j,r=te(new yt(.95,.014,8,72),O("#9fd0ff",{e:"#6fb4ff",ei:1})),o=jn(zi(.09,O("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new j;a.add(o),s.add(r,a),s.rotation.set(1.1,n*ft/3,n*1.05),e.orb.push(a),e.add(s)}return Object.assign(tt(He(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let i=Ye("plastico","#e0322b"),e=Ye("metal","#dfe4ea"),t=te(new yt(.55,.2,18,36,ft),i,0,.95,0);return tt(t,ut(.2,.2,.5,i,-.55,.72,0),ut(.2,.2,.5,i,.55,.72,0),ut(.205,.205,.26,e,-.55,.36,0),ut(.205,.205,.26,e,.55,.36,0))},pila:i=>tt(ut(.42,.42,1.5,Ye("plastico","#22262e"),0,.75,0),ut(.425,.425,.5,Ye("oro"),0,1.25,0),ut(.15,.15,.14,Ye("metal"),0,1.57,0)),balon:i=>{let t=Ye("plastico",i.color??"#f7f8fa"),n=O("#1b1f28",{r:.5}),s=tt(te(new Me(.42,48,32),t,0,.42,0)),r=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*r],[o,a*r,0],[a*r,0,o]]){let c=new U(...l).normalize(),h=te(new Qe(.15,.15,.02,5),n);h.position.copy(c).multiplyScalar(.42*.955).add(new U(0,.42,0)),h.quaternion.setFromUnitVectors(new U(0,1,0),c),h.scale.y=2,s.add(h)}return s},"balon-americano":i=>{let e=[];for(let r=0;r<=24;r++){let o=r/24*2-1;e.push(new ae(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=O(i.color??"#8a4a24",{r:.75}),n=O("#f6f1e6",{r:.8}),s=new j;s.add(te(new jt(e,40),t));for(let r of[-.38,.38]){let o=te(new yt(.225,.02,10,40),n,0,r,0);o.rotation.x=ft/2,s.add(o)}s.add(He(X(.03,.34,.03,n,.01),0,0,.335));for(let r=0;r<6;r++)s.add(He(X(.13,.025,.03,n,.01),0,-.14+r*.056,.335));return s.rotation.z=-ft/2+.35,s.position.y=.45,tt(s)},porteria:i=>{let e=O(i.color??"#ffffff",{r:.4}),t=tt(ut(.06,.06,2.4,e,-2.4,1.2,0,16),ut(.06,.06,2.4,e,2.4,1.2,0,16)),n=ut(.06,.06,4.92,e,0,2.4,0,16);n.rotation.z=ft/2,t.add(n);let s=O("#e9eef5",{r:1}),r=(a,l)=>{let c=l.clone().sub(a),h=te(new Qe(.009,.009,c.length(),4),s);h.position.copy(a).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new U(0,1,0),c.normalize()),h.castShadow=!1,t.add(h)},o=(a,l,c)=>new U(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;r(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;r(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])r(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:i=>{let e=Ye("oro",i.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(s=>new ae(...s)),n=tt(te(new jt(t,48),e),ut(.07,.1,.34,e,0,.46,0,24),ut(.2,.26,.12,e,0,.27,0,32),He(X(.62,.22,.62,O("#2b2e38",{r:.4}),.03),0,.11,0));for(let s of[-1,1]){let r=te(new yt(.2,.032,12,32,ft),e,s*.4,1.17,0);r.rotation.z=-s*ft/2,n.add(r)}return n},cubo:i=>tt(He(X(1,1,1,Ye(i.material??"plastico",i.color??"#4f8bff"),.06),0,.5,0)),esfera:i=>tt(te(new Me(.6,48,32),Ye(i.material??"plastico",i.color??"#ff6a4f"),0,.6,0)),cilindro:i=>tt(ut(.5,.5,1.2,Ye(i.material??"plastico",i.color??"#37c26b"),0,.6,0,48)),cono:i=>tt(te(new Lt(.6,1.3,48),Ye(i.material??"plastico",i.color??"#ffb02e"),0,.65,0)),aro:i=>tt(te(new yt(.6,.16,20,60),Ye(i.material??"metal",i.color??"#c9d2dc"),0,.8,0)),torno:i=>tt(te(new jt(i.perfil.map(e=>new ae(Math.abs(e[0]),e[1])),72),Object.assign(Ye(i.material??"plastico",i.color??"#7a3ff0"),{side:Xt}))),tubo:i=>tt(te(new mn(new Mn(i.puntos.map(e=>new U(e[0],e[1]??0,e[2]??0))),120,.12,18),Ye(i.material??"plastico",i.color??"#4f8bff")))};function Rh(i,e,t,n,s,r){let o=te(new Gt(t,n),new an({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,s,r),i.add(o),i}Et.ordenador=i=>{let e=O("#22262d",{r:.4,m:.3});return Rh(tt(He(X(1.5,.95,.07,e,.03),0,.98,0),He(X(.12,.5,.08,e,.02),0,.3,-.05),He(X(.6,.05,.36,e,.02),0,.03,0)),ns(i.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};function Lh(i,e,t){let n=Et[i.cosa];if(n)return n(i,e,t);let s=ad(i.cosa),r=new j;for(let o=0;o<5;o++){let a=te(new Gt(1.5,1.5),new gn({map:s,alphaTest:.4,side:Xt,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,r.add(a)}return r}function Vl(i,e,t=0){i.haz&&(i.haz.rotation.y=e*.9+.5),i.agujas&&(i.agujas[0].rotation.z=-e*1.4,i.agujas[1].rotation.z=-e*.25-1,i.agujas[2].rotation.z=-Math.floor(e*4)*ft/15),i.dientes&&(i.dientes[0].rotation.z=e*.9,i.dientes[1].rotation.z=-e*1.18+.2),i.llama&&i.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),i.fuego?.forEach((n,s)=>{n.scale.y=.75+.4*Math.sin(e*9+s*2.1),n.position.y=.48*n.scale.y,n.rotation.z=.16*Math.sin(e*7+s)}),i.leds?.forEach((n,s)=>{n.visible=Math.sin(e*(5+s%7)+s*1.9)>-.3}),i.orb?.forEach((n,s)=>{n.rotation.z=e*(3+s*.6)+s}),i.ruedas?.forEach(n=>{n.rotation.x=t*2.9}),i.cola&&(i.cola.rotation.z=.5*Math.sin(e*9))}var bt=Math.PI,he=(i,e,t,n,s=0)=>(i.position.set(e,t,n),i.rotation.y=s,i),fi=(i,e,t="#ffffff",n=160,s={})=>{let r=te(new Gt(n,n,s.seg??1,s.seg??1),O(t,{mapa:i&&Nt(i),rep:i&&[e,e],r:s.r??1,relieve:i&&1.5,m:s.m??0}));return r.rotation.x=-bt/2,r.castShadow=!1,r};function wd(i,e,t,n=["#6cc23a","#55a831","#86d44a","#4a9630"]){let s=new Wt;s.setAttribute("position",new je([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),s.setIndex([0,1,2,1,3,2,2,3,4]),s.setAttribute("normal",new je(Array(5).fill([0,1,0]).flat(),3));let r=O("#ffffff",{r:1,dos:!0}),o={value:0};r.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let h=i()*2*bt,u=Math.sqrt(i())*t,d=Math.cos(h)*u,f=Math.sin(h)*u-2,p=(.16+i()*.26)*(Math.hypot(d,f)<1.6?.5:1);a.push({p:[d,0,f],r:[0,i()*6,0],s:[1,p,1],c:n[i()*n.length|0]})}let l=Tn(s,r,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function h_(i,e,t){let n=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],s=[],r=[];for(let a=0;a<e;a++){let l=i()*2*bt,c=1.8+i()*t,h=Math.cos(l)*c,u=Math.sin(l)*c-1;if(u>1&&Math.abs(h)<3.5)continue;let d=.28+i()*.2;s.push({p:[h,d/2,u],s:[1,d,1]}),r.push({p:[h,d,u],s:.07+i()*.04,c:n[i()*5|0]})}let o=new j;return o.add(Tn(new Qe(.012,.012,1,5),O("#3f8a35"),s,!1),Tn(new nn(1,1),O("#ffffff",{r:.8}),r)),o}function Ad(i,e,t=0){let n=new hn({color:i,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),s={value:0},r={value:new Ee(e)};n.onBeforeCompile=a=>{a.uniforms.uT=s,a.uniforms.uK=r,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=te(new Gt(150,150,220,220),n,0,t,-40);return o.rotation.x=-bt/2,o.castShadow=!1,o.userData.viento=s,o}var rs=(i,e,t)=>{let n=-(e+40);return .16*Math.sin(i*.55+t*1.1)+.12*Math.sin(n*.8-t*1.5+i*.3)+.05*Math.sin(i*2.1+n*1.7+t*2.6)};function Ed(i,e,t=9,n=45,s=7){let r=new j;for(let o=0;o<t;o++){let a=-bt*(.08+.84*o/(t-1)),l=11+i()*10,c=te(new Me(1,28,16),O(e[o%e.length],{r:1}),Math.cos(a)*n,-1.5,Math.sin(a)*n);c.scale.set(l,s*(.6+i()*.7),l*.7),c.castShadow=!1,r.add(c)}return r}function u_(i,e,t,n=11,s=42,r=20){let o=new j;for(let a=0;a<n;a++){let l=-bt*(.04+.92*a/(n-1)),c=r*(.55+i()*.7),h=new Lt(c*.62,c,9,7),u=h.attributes.position,d=[],f=new Ee(e),p=new Ee(t);for(let g=0;g<u.count;g++){let y=u.getY(g)/c+.5,A=1+Math.sin(u.getX(g)*3.1+a)*Math.cos(u.getZ(g)*2.7)*.16;u.setX(g,u.getX(g)*A),u.setZ(g,u.getZ(g)*A);let S=f.clone().lerp(p,y>.52+.08*Math.sin(g*2.3)?1:0);d.push(S.r,S.g,S.b)}h.setAttribute("color",new je(d,3)),h.computeVertexNormals();let x=O("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let m=te(h,x,Math.cos(l)*s,c/2-1.5,Math.sin(l)*s-4);m.castShadow=!1,o.add(m)}return o}function So(i,e,t,n,s){let r=new j,o=7.5,a=4.4,l=7,c=te(new Gt(o,14),O("#ffffff",{mapa:Nt(i),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-bt/2;let h=O(e,{r:.95}),u=O(t,{r:.8});return r.add(c,he(X(o,a,.1,h,0),0,a/2,-3.2),he(X(.1,a,12,h,0),-o/2,a/2,2.2),he(X(.1,a,12,h,0),o/2,a/2,2.2),he(X(o,.16,.16,u,.02),0,.08,-3.1),he(X(.16,.16,12,u,.02),-o/2+.06,.08,2.2),he(X(.16,.16,12,u,.02),o/2-.06,.08,2.2)),r}function Dh(i,e=1.9,t=1.7){let n=new j,s=new OffscreenCanvas(256,256),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[i.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),r.fillStyle=o,r.fillRect(0,0,256,256);let c=ln("vent");for(let f=0;f<9;f++){let p=f*30,x=50+c()*110;r.fillStyle=i.noche?"#101a38":"#6f8fb8",r.fillRect(p,256-x,28,x);for(let m=0;m<14;m++)c()<.5&&(r.fillStyle=i.noche?"#ffd27a":"#dcebf8",r.fillRect(p+4+m%3*8,262-x+(m/3|0)*16,5,8))}let h=new pn(s);h.colorSpace=Ot;let u=new ot(new Gt(e,t),new an({map:h})),d=O("#f5f2ea");n.add(u);for(let[f,p,x,m]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])n.add(he(X(x,m,.12,d,.01),f,p,.03));return n}var Cd=i=>{let e=new j,t=O("#ffffff",{mapa:Nt("madera")}),n=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let s of[-.72,.72])e.add(he(X(.08,2.5,.38,t,.01),s,1.25,0));e.add(he(X(1.44,2.5,.04,O("#5b3b22"),0),0,1.25,-.17));for(let s=0;s<5;s++)if(e.add(he(X(1.44,.06,.38,t,.01),0,.05+s*.6,0)),s<4){let r=-.62;for(;r<.55;){let o=.06+i()*.07,a=.3+i()*.17,l=X(o,a,.26,O(n[i()*7|0]),.01);l.position.set(r+o/2,.08+s*.6+a/2,.02),i()<.12&&(l.rotation.z=.22,r+=.06),e.add(l),r+=o+.008,i()<.1&&(r+=.16)}}return e},Nh=i=>{let e=new j;e.add(he(te(new Qe(.012,.012,1.2),O("#222")),0,.75,0),te(new Qe(.12,.42,.32,32,1,!0),O("#e04f38",{dos:!0,r:.5})));let t=te(new Me(.11),O("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var f_={pueblo(i,e){let t=new j,n=[],s=Ds(i);t.add(fi("hierba",40));let r=te(new Gt(7,90),O("#ffffff",{mapa:Nt("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);r.rotation.x=-bt/2,t.add(r,s);for(let h of[-1,1])for(let u=-5;u<8;u++)t.add(he(Ih(i),h*(5+i()*.4),0,1.5-u*3.6,-h*bt/2)),u%2&&(u>0&&n.push([h*3.1,3.1,-u*3.6+3]),t.add(he(kl(e.noche),h*3.1,0,-u*3.6+3)));for(let h=-3;h<4;h++)t.add(Td([-3.7,4.6,-1.5-h*5],[3.7,4.6,-3.5-h*5],i));let o=O("#ffffff",{mapa:Nt("ladrillo"),rep:[1,5],relieve:2}),a=new j;a.add(he(X(3,13,3,o,0),0,6.5,0),he(X(3.4,.4,3.4,O("#d8cdb8"),0),0,10,0),he(te(new Lt(2.5,4.4,4),O("#2f9c84",{r:.6})),0,15.2,0,bt/4));let l=Et.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new j;for(let[h,u,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let f=new j;for(let p of[-.75,.75])f.add(he(X(.08,2,.08,O("#6d4526"),0),p,1,.4));f.add(he(X(1.7,.8,.8,O("#ffffff",{mapa:Nt("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=X(.3,.05,1.2,O(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,f.add(x)}for(let p=0;p<9;p++)f.add(he(te(new Me(.11,12,10),O(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(he(f,h,0,u,h<0?.7:-.7))}return t.add(c),{g:t,luces:n,nubes:s}},ciudad(i,e){let t=new j,n=[],s=e.noche?null:Ds(i,7),r=O("#ffffff",{mapa:Nt("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=te(new Gt(9,120),r,0,0,-40);o.rotation.x=-bt/2,t.add(fi("baldosa",60,"#b9bfc8"),he(new j,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let h of[-1.5,1.5])a.push({p:[h,.02,8-c*3.4]});t.add(Tn(new Ft(.13,.01,1.4),O("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(he(X(3,.16,120,O("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let h=-5;h<12;h++)t.add(he(Mo(i,7+i()*17,e.noche),c*(9.2+i()),0,3-h*5));t.add(he(Mo(i,16,e.noche),c*2.6,0,34));for(let h=-3;h<6;h++)t.add(he(kl(e.noche),c*4.9,.1,1-h*7)),h>=0&&n.push([c*4.9,3.2,1-h*7]),(!e.noche||h%2)&&t.add(he(bo(i),c*6.3,.1,-2.5-h*7))}for(let c=0;c<9;c++)t.add(he(Mo(i,18+i()*24,e.noche),(c-4)*5.5,0,-62-i()*9));let l=[];for(let c=0;c<6;c++){let h=Et.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},i),u=c%2?1:-1;h.rotation.y=u>0?bt:0,h.userData.va={x:u*3,z0:-c*11,v:-u*(5+i()*3)},t.add(h),l.push(h)}return s&&t.add(s),{g:t,luces:n,coches:l,nubes:s}},campo(i,e){let t=new j,n=Ds(i);t.add(fi("hierba",44),wd(i,14e3,17),h_(i,150,13),Ed(i,["#6fae45","#5b9c3f","#83bd52"]),n);for(let r=0;r<16;r++){let o=-bt*i(),a=9+i()*22;t.add(he(bo(i),Math.cos(o)*a,0,Math.sin(o)*a-3))}let s=O("#ffffff",{mapa:Nt("madera")});for(let r=0;r<12;r++)if(t.add(he(X(.13,1,.13,s,.02),-11+r*2,.5,-6)),r<11)for(let o of[.45,.8])t.add(he(X(2,.11,.06,s,.01),-10+r*2,o,-6));return{g:t,nubes:n,pajaros:9}},bosque(i,e){let t=new j;t.add(fi("hierba",44,"#9fbf8a"),wd(i,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let n=0;n<90;n++){let s=i()*2*bt,r=4.4+i()*24,o=Math.cos(s)*r,a=Math.sin(s)*r-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=i()<.72?Ph(i):bo(i);l.scale.setScalar(1.3+i()*1.4),t.add(he(l,o,0,a,i()*6))}for(let n=0;n<14;n++){let s=new j;s.add(he(te(new Qe(.05,.07,.22,10),O("#f3ead8")),0,.11,0),he(te(new Me(.16,18,10,0,2*bt,0,bt/2),O("#e0322b",{r:.5})),0,.19,0)),t.add(he(s,(i()-.5)*8,0,-1-i()*6))}for(let n=0;n<9;n++)t.add(he(Et.roca({},i),(i()-.5)*14,-.15,-3-i()*9,i()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(i){let e=new j,t=Ds(i,7),n=Ad("#1fa3c9","#d9fbff",-.12);n.position.z=-80,e.add(fi("arena",26),n,t),e.children[0].position.z=70;let s=te(new Gt(150,2.2),O("#ffffff",{r:1}),0,.03,-5.6);s.rotation.x=-bt/2,s.material.transparent=!0,s.material.opacity=.75,s.userData.espuma=!0,e.add(s);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new j,h=O("#a87a4a",{r:1}),u=0;for(let d=0;d<9;d++)u+=.05*d*.5,c.add(he(te(new Qe(.13,.17,.52,10),h),u,.25+d*.47,0));for(let d=0;d<9;d++){let f=te(new Me(1,14,6),O("#3f9c42",{dos:!0,r:.8}));f.scale.set(1.15,.06,.24);let p=new j;f.position.x=1,p.add(f),p.position.set(u,4.4,0),p.rotation.set(0,d*2*bt/9,-.42),p.userData.ond=d,c.add(p)}c.scale.setScalar(l),e.add(he(c,o,0,a,i()*6))}let r=new j;r.add(he(te(new Qe(.04,.04,2.6),O("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)r.add(he(te(new Lt(1.4,.6,5,1,!0,o*bt/4,bt/4),O(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(he(r,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(i,e){let t=new j,n=Ad("#0f63a8","#bfe9ff"),s=Ds(i,9),r=new j;t.add(n,s);for(let o=0;o<7;o++)r.add(he(X(.42,.16,3,O("#ffffff",{mapa:Nt("madera")}),.04),-1.32+o*.44,0,0));return r.add(he(X(3.2,.12,.2,O("#6d4526"),.02),0,.12,-1.1),he(X(3.2,.12,.2,O("#6d4526"),.02),0,.12,1.1)),t.add(r),{g:t,nubes:s,balsa:r,pajaros:5}},submarino(i){let e=new j;e.add(fi("arena",26,"#7fb7c4"));for(let n=0;n<26;n++){let s=Et.roca({color:["#53707e","#6a5a7e","#4d6672"][n%3]},i);s.scale.setScalar(.6+i()*2.2);let r=-bt*i(),o=4+i()*20;e.add(he(s,Math.cos(r)*o,-.2,Math.sin(r)*o-1,i()*6))}for(let n=0;n<60;n++){let s=new j,r=1+i()*3,o=O(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][i()*4|0],{dos:!0}),a=te(new Me(1,10,10),o,0,r/2,0);a.scale.set(.12,r/2,.05),s.add(a),s.userData.ond=i()*6;let l=i()*2*bt,c=2.2+i()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(he(s,Math.cos(l)*c,0,Math.sin(l)*c-2,i()*6))}let t=[];for(let n=0;n<16;n++){let s=Et.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][n%4]});s.scale.setScalar(.35+i()*.5),s.userData.nada={r:2.5+i()*7,y:.6+i()*4,v:.25+i()*.3,f:i()*6},t.push(s),e.add(s)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(i){let e=new j,t=Ds(i,8);e.add(fi(null,1,"#eef4fb",160),u_(i,"#6f7888","#ffffff"),t);for(let n=0;n<40;n++){let s=-bt*i(),r=6+i()*24,o=Ph(i);o.scale.setScalar(1+i()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=O("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(he(o,Math.cos(s)*r,0,Math.sin(s)*r-3))}for(let n=0;n<9;n++)e.add(he(Et.roca({},i),(i()-.5)*15,-.1,-2-i()*9,i()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(i){let e=new j;e.add(fi("arena",30,"#ffdfae"),Ed(i,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,n,s,r]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new j,a=0;for(let l=0;l<5;l++){let c=r*(.12+i()*.16),h=s*(1-l*.07)*(.92+i()*.16);o.add(he(te(new Qe(h*.96,h,c,11),O(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(he(o,t,0,n,i()*6))}for(let t=0;t<12;t++){let n=new j,s=O("#4d8f4a",{r:.9});n.add(he(te(new Kt(.2,1.5,6,14),s),0,.9,0));for(let r of[-1,1])n.add(he(te(new Kt(.12,.4,6,12),s),r*.42,1.25+i()*.3,0));e.add(he(n,(i()<.5?-1:1)*(2.8+i()*11),0,-1-i()*15,i()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(i,e){let t=So("madera","#8fb7c9","#f5f2ea",i,e),n=O("#ffffff",{mapa:Nt("madera")}),s=Nh(e);t.add(he(Dh(e),-1.3,2.3,-3.12),he(Cd(i),2.6,0,-2.85),he(s,0,3.35,-1.2));let r=new j;r.add(he(X(1.5,.35,2.3,n,.03),0,.25,0),he(X(1.4,.25,2.2,O("#f4f1ea"),.1),0,.52,0),he(X(1.46,.16,1.5,O("#d9534a"),.07),0,.63,.35),he(X(1,.2,.5,O("#ffffff"),.09),0,.72,-.8),he(X(1.5,1.1,.1,n,.03),0,.55,-1.15)),t.add(he(r,-2.75,0,-1.5),he(Et.maceta({},i),1.4,0,-2.6));let o=te(new Qe(1.3,1.3,.03,48),O("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(he(X(.5,.62,.04,O(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:s}},oficina(i,e){let t=So("baldosa","#5b4a9e","#3f3278",i,e),n=Nh(e),s=new j;t.add(he(Dh(e,2.3,1.8),-1.2,2.4,-3.12),he(Cd(i),2.7,0,-2.85),he(n,0,3.35,-1.2));let r=Et.mesa({});r.scale.x=1.15;let o=Et.ordenador({texto:e.pantalla});o.scale.setScalar(.72),s.add(r,he(o,.1,.83,-.15),he(X(.7,.03,.22,O("#e9ecf1"),.01),0,.85,.25));let a=Et.taza({color:"#ff7a45"},i);a.scale.setScalar(.22),s.add(he(a,.85,.83,.15)),t.add(he(s,.3,0,-2.1),he(Et.maceta({},i),-3.1,0,-2.5),he(Et.silla({}),-1.3,0,-1.7,.6));let l=Et.reloj();return l.scale.setScalar(.36),t.add(he(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:n}},aula(i,e){let t=So("madera","#f0e2c2","#8a5f38",i,e),n=new j;n.add(X(4,1.9,.08,O("#8a5f38"),.02),he(X(3.8,1.7,.1,O("#22543d",{r:1}),.01),0,0,.01),he(te(new Gt(3.6,1.6),O("#ffffff",{r:1,mapa:ns(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(he(n,0,2.3,-3.1));for(let[r,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=Et.mesa({});a.scale.set(.6,.9,.7),t.add(he(a,r,0,o),he(Et.silla({color:"#3f6fd9"}),r,0,o+.75,bt));let l=Et.libros({},i);l.scale.setScalar(.3),t.add(he(l,r+.2,.75,o))}let s=Et.planeta({});return s.scale.setScalar(.32),t.add(he(s,1.9,.85,-2.5),he(Et.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(i,e){let t=So("baldosa","#dfe9f0","#7fa3b8",i,e),n=O("#f7fafc",{r:.35});for(let[r,o,a]of[[0,-2.6,0],[-3.1,-.4,bt/2],[3.1,-.4,-bt/2]]){let l=new j;l.add(he(X(3.2,.1,.8,n,.02),0,.95,0),he(X(3.1,.9,.7,O("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let h=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],u=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new j;d.add(te(new jt(u.map(f=>new ae(...f)),24),Ye("cristal","#e8f6ff")),he(te(new Qe(c%2?.1:.08,c%2?.155:.08,.16,20),O(h,{e:h,ei:.8})),0,.09,0)),l.add(he(d,-1.3+c*.5,1,0))}t.add(he(l,r,0,o,a))}let s=Et.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return s.scale.setScalar(.8),t.add(he(s,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},cocina(i,e){let t=So("baldosa","#f7dfb8","#d98a4a",i,e),n=O("#3f8f86",{r:.6}),s=O("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(he(X(1.16,.9,.8,n,.02),-3+a*1.2,.45,-2.7),he(X(.4,.04,.05,Ye("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(he(X(1.16,1,.5,n,.02),-3+a*1.2,2.9,-2.9));t.add(he(X(7.3,.1,.9,s,.02),0,.95,-2.68),he(Dh(e,1.9,1.4),0,2.6,-3.12));let r=Et.mesa({});t.add(he(r,2.3,0,-.9));for(let a=0;a<6;a++)t.add(he(te(new Me(.12,16,12),O(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(he(te(new Qe(.24,.22,.28,28),O(l,{m:.5,r:.35})),a,1.14,-2.6));let o=Nh(e);return t.add(he(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(i){let e=new j,t=te(new Gt(160,160,120,120),O("#c3c5ca",{mapa:Nt("crateres"),rep:[9,9],r:1,relieve:5})),n=t.geometry.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=Math.hypot(o,a);n.setZ(r,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-bt/2;let s=Et.planeta({});s.scale.setScalar(5.5),e.add(t,he(s,9,11,-46));for(let r=0;r<16;r++){let o=Et.roca({color:"#a3a5aa"},i);o.scale.setScalar(.3+i()*1.1),e.add(he(o,(i()-.5)*24,-.1,-2-i()*18,i()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:s}},espacio(i){let e=new j,t=Et.planeta({});t.scale.setScalar(9),e.add(he(t,-7,-9,-30));let n=Et.luna({});n.scale.setScalar(1.6),e.add(he(n,9,8,-34));for(let s=0;s<26;s++){let r=Et.roca({color:"#8a7f78"},i);r.scale.setScalar(.15+i()*.6),r.userData.rueda=.2+i(),e.add(he(r,(i()-.5)*26,(i()-.3)*12,-5-i()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(i){let e=new j;e.add(fi(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new so(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let n=[],s=[];for(let r=0;r<170;r++){let o=i()*2*bt,a=5+i()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let h=.6+i()*i()*7;n.push({p:[l,h/2,c],s:[.9+i(),h,.9+i()]}),s.push({p:[l,h+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][i()*3|0]})}return e.add(Tn(new Ft(1,1,1),O("#152244",{r:.35,m:.5}),n),Tn(new Ft(1,1,1),new an({color:"#ffffff",toneMapped:!1}),s,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(i,e){let t=new j,n=[],s=O("#f4f7f2",{r:1}),r=(f,p,x,m)=>{let g=X(f,.012,p,s,0);g.castShadow=!1,t.add(he(g,x,.012,m))};t.add(fi("hierba",40,"#cfe8c4"));for(let f=0;f<16;f+=2){let p=te(new Gt(36,3.4),O("#8fd05f",{mapa:Nt("hierba"),rep:[9,1],r:1}),0,.006,12-f*3.4);p.rotation.x=-bt/2,p.castShadow=!1,t.add(p)}r(.12,46,-17,-15),r(.12,46,17,-15),r(34,.12,0,-37),r(34,.12,0,-12),r(.12,8,-8,-33),r(.12,8,8,-33),r(16,.12,0,-29);let o=te(new ys(4.4,4.52,64),s,0,.014,-12);o.rotation.x=-bt/2,o.castShadow=!1,t.add(o);let a=Et.porteria({});a.scale.setScalar(1.5),t.add(he(a,0,0,-37));let l=O("#5d6678",{r:1}),c=[],h=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],u=(f,p,x,m)=>{let g=new j;for(let S=0;S<9;S++)g.add(he(X(m,.8,1.3,l,0),0,1.3+S*.8,-S*1.3));t.add(he(g,f,0,p,x));let y=Math.cos(x),A=Math.sin(x);for(let S=0;S<9;S++)for(let w=-m/2+.4;w<m/2;w+=.75){if(i()<.1)continue;let M=-S*1.3+.1,_=w+i()*.2;c.push({p:[f+_*y+M*A,2.05+S*.8+i()*.12,p-_*A+M*y],r:[0,x,0],c:h[i()*h.length|0]})}};u(0,-42,0,46),u(-22,-15,bt/2,48),u(22,-15,-bt/2,48),t.add(Tn(new Kt(.24,.42,3,8),O("#ffffff",{r:1}),c,!1),Tn(new Me(.17,8,6),O("#ffffff",{r:1}),c.map(f=>({...f,p:[f.p[0],f.p[1]+.55,f.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][i()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let f=0;f<12;f++)t.add(he(X(3.6,.8,.12,O(d[f%4],{r:.5}),.02),-20.5+f*3.7,.42,-39.6));for(let[f,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new j;x.add(he(X(.5,16,.5,O("#aab2bf",{m:.5,r:.4}),.02),0,8,0),he(X(4.6,2.4,.4,O("#39404d"),.03),0,16.6,0));for(let m=0;m<8;m++)x.add(he(X(.8,.8,.1,O("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+m%4*1.1,16.1+(m>>2),.26));x.rotation.y=Math.atan2(-f,-12-p),x.position.set(f,0,p),t.add(x)}return n.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:n,nubes:null}},ring(i,e){let t=new j,n=4.3,s=O("#dfe6ee",{r:.95}),r=O("#1c3f94",{r:.7}),o=O("#c9252c",{r:.7}),a=O("#f3f5f8",{r:.6}),l=O("#10131d",{r:1});t.add(he(X(n*2+.5,.1,n*2+.5,s,.02),0,-.05,0),he(X(n*2+.5,1.1,n*2+.5,r,.02),0,-.66,0));let c=fi(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let h=(x,m,g)=>{let y=te(x,O(m,{r:1}),0,g,0);y.rotation.x=-bt/2,y.castShadow=!1,t.add(y)};h(new xs(1.95,64),"#c9d6ea",.004),h(new ys(1.95,2.07,64),"#c9252c",.006),h(new ys(2.2,2.26,64),"#1c3f94",.006);for(let[x,m,g]of[[-n,-n,o],[n,-n,r],[-n,n,a],[n,n,a]])t.add(he(te(new Qe(.07,.07,1.75,16),O("#3a4150",{m:.6,r:.35})),x,.85,m),he(X(.24,1.15,.24,g,.06),x*.975,.82,m*.975));for(let[x,m]of[.45,.8,1.15,1.5].entries())for(let[g,y,A]of[[0,-n,0],[-n,0,bt/2],[n,0,bt/2]]){let S=te(new Qe(.028,.028,n*2,10),[o,a,r,a][x]);S.rotation.set(0,A,bt/2,"YXZ"),S.position.set(g,m,y),t.add(S)}let u=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],f=(x,m,g,y)=>{let A=Math.cos(g),S=Math.sin(g),w=new j;for(let M=0;M<11;M++)w.add(he(X(y,.75,1.1,l,0),0,-1+M*.62,-M*1.05));t.add(he(w,x,0,m,g));for(let M=0;M<11;M++)for(let _=-y/2;_<y/2;_+=.62){if(i()<.06)continue;let T=-M*1.05,C=_+i()*.2;u.push({p:[x+C*A+T*S,-.28+M*.62+i()*.12,m-C*S+T*A],r:[0,g,0],c:d[i()*d.length|0]})}};f(0,-7.6,0,30),f(-8.4,0,bt/2,26),f(8.4,0,-bt/2,26),t.add(Tn(new Kt(.22,.4,3,8),O("#ffffff",{r:1}),u,!1),Tn(new Me(.155,8,6),O("#ffffff",{r:1}),u.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][i()*4|0]})),!1));let p=te(new Gt(14,1),O("#ffffff",{r:.8,mapa:ns(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let m=new j;m.add(X(.9,.5,.3,l,.04),he(X(.75,.36,.06,O("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),m.rotation.x=.6,m.position.set(-6.2+x*2.5,7.4,-7.5),t.add(m)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(i,e){let t=new j,n=new Ee(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),s=[];for(let u=0;u<=20;u++){let d=u/20*bt/2;s.push([Math.sin(d)*5,5-Math.cos(d)*5])}new en().moveTo(14,0);let o=new Wt,a=[],l=[],c=[[22,0],[0,0],...s.map(([u,d])=>[-u-3,d]),[-8,30]];c.forEach(([u,d])=>a.push(-40,d,u,40,d,u));for(let u=0;u<c.length-1;u++)l.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);o.setAttribute("position",new je(a,3)),o.setIndex(l),o.computeVertexNormals();let h=te(o,O(n,{r:1,dos:!0}));return h.castShadow=!1,t.add(h),{g:t,cielo:["#"+n.clone().multiplyScalar(.5).getHexString(),"#"+n.getHexString()],estudio:!0}}},Rd=(i,e,t)=>f_[i](e,t);var gr=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Uh="Montserrat, sans-serif",To="#ffd23f",d_=(i,e)=>{let[t,n]=i.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(n?","+n:"")};function Pd(i,e,t,n,s,r,o,a){let l=Math.min(e,t)/1080,c=f=>{let p=f.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},h=[];i.save(),i.textBaseline="middle",i.lineJoin="round";for(let f of o.cosas){for(let p of f.g.marcas??[])h.push({...p,de:p.de(s),hasta:p.hasta?.(s)??s+1,radio:p.foco&&p.foco*f.o.tam});f.o.etiqueta&&h.push({texto:f.o.etiqueta,de:(f.o.cuando??.08+f.i*.16)+.25,hasta:s+1,encima:1,en:()=>f.w.position.clone().add(new U(0,f.alto*1.04,0))})}for(let f of h){if(!f.radio||n<f.de||n>f.de+f.dura)continue;let p=f.en(),x=c(p);if(!x)continue;let m=new U().setFromMatrixColumn(a.matrixWorld,0),g=c(p.clone().addScaledVector(m,f.radio))??x,y=Math.max(30*l,Math.abs(g[0]-x[0])),A=(n-f.de)/f.dura;i.globalAlpha=gr((1-A)*2),i.strokeStyle=To,i.lineWidth=6*l,i.beginPath(),i.arc(...x,y*(1.7-.7*(1-(1-A)**4)),0,7),i.stroke()}let u=[],d=(e<t?40:34)*l;for(let f of h){if(!f.texto||n<f.de||n>f.hasta)continue;let p=f.en(),x=c(p);if(!x)continue;let m=gr((n-f.de)/.22),g=1-(1-m)**3;i.font=`800 ${d}px ${Uh}`;let y=i.measureText(f.texto).width+d*1.1,A=d*1.6,S=x[0],w=x[1]-(f.encima?d*1.6:0);if(f.lado){let M=new U().setFromMatrixColumn(a.matrixWorld,0);S=(c(p.clone().addScaledVector(M,f.lado*f.aparte))??x)[0]+f.lado*(y/2+34*l)}S=gr(S,y/2+26*l,e-y/2-26*l);for(let M=0;M<6;M++){let _=u.find(T=>Math.abs(T[0]-S)<(T[2]+y)/2+8*l&&Math.abs(T[1]-w)<A+6*l);if(!_)break;w=_[1]-A-10*l}u.push([S,w,y]),i.globalAlpha=gr(m*1.6),(f.lado||f.encima)&&(i.strokeStyle="#fff",i.lineWidth=4*l,i.beginPath(),i.moveTo(...x),i.lineTo(x[0]+(S-x[0])*g,x[1]+(w-x[1])*g),i.stroke(),i.fillStyle=To,i.beginPath(),i.arc(...x,8*l,0,7),i.fill()),i.save(),i.translate(S,e<t&&w>t*.67&&w<t*.79?t*.8:w),i.scale(.7+.3*g,.7+.3*g),i.fillStyle="rgba(13,16,28,.9)",i.beginPath(),i.roundRect(-y/2,-A/2,y,A,A*.28),i.fill(),i.strokeStyle=To,i.lineWidth=3*l,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.fillText(f.texto,0,d*.06),i.restore()}if(i.globalAlpha=1,r.progreso){let[f,p]=r.progreso,x=e*.08,m=e*.84,g=t*(e<t?.052:.035),y=10*l;i.fillStyle="rgba(255,255,255,.3)",i.beginPath(),i.roundRect(x,g,m,y,y/2),i.fill(),i.fillStyle=To,i.beginPath(),i.roundRect(x,g,Math.max(y,m*(f+(p-f)*gr(n/s))),y,y/2),i.fill()}if(r.contador){let{de:f,a:p,unidad:x}=r.contador,m=f+(p-f)*gr(n/s),g=(e<t?78:64)*l,y=t*(e<t?.092:.085);i.textAlign="right",i.shadowColor="rgba(0,0,0,.65)",i.shadowBlur=18*l;let A=e*.92;x&&(i.font=`800 ${g*.5}px ${Uh}`,i.fillStyle=To,i.fillText(x,A,y+g*.14),A-=i.measureText(x).width+10*l),i.font=`800 ${g}px ${Uh}`,i.fillStyle="#fff",i.fillText(d_(m,r.contador.dec??0),A,y)}i.restore()}var Id=Math.PI,Ld={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},Dd={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},p_=(i,e)=>{let t=new en;t.moveTo(0,0),t.quadraticCurveTo(e,i*.45,0,i),t.quadraticCurveTo(-e,i*.45,0,0);let n=new Si(t,10),s=n.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.35*s.getY(r)**2/i-Math.abs(s.getX(r))*.4);return n.computeVertexNormals(),n};function Nd(i){if(i.encima||i.gris||i.semilla%3===2)return null;let e=ln("cerca"+i.lugar+i.semilla),t=new j,n=[],s=i.semilla%2?1:-1,r=(a,l,c=1)=>{let h=new j;return h.userData.en=[a,l,c],t.add(h),n.push(h),h};if(Ld[i.lugar])for(let a of[s,-s]){let l=r(a*1.02,-1.06,a===s?1:.7),c=7;for(let h=0;h<c;h++){let u=new Ee(Ld[i.lugar]).multiplyScalar(.6+.5*e()),d=te(p_(.5+.35*e(),.1+.05*e()),O(u,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(h/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(Dd[i.lugar])for(let a of[s,-s]){let l=r(a*1.05,-1.1,a===s?1:.6);for(let c=0;c<3;c++){let h=te(new qr(.2+.13*e(),0),O(new Ee(Dd[i.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);h.rotation.set(e()*3,e()*3,e()*3),l.add(h)}}else if(i.lugar==="estadio")for(let a of[-1,1]){let l=r(a*.82,-1.12),c=O(["#7a1f2b","#1f3a7a"][a>0?1:0]),h=O(["#8a5a3c","#d9a077"][a>0?1:0]),u=te(new Kt(.2,.2,6,16),c,0,-.1,0);u.scale.set(1.25,1,.8),l.add(u,te(new Me(.13,20,16),h,0,.24,0),te(new Me(.137,20,16,0,7,0,1.7),O("#2a1c16"),0,.255,.005))}else if(i.lugar==="ring"){let a=r(0,-.9),l=te(new Qe(.045,.045,6,16),O("#c5252f",{r:.5}));l.rotation.z=Id/2+s*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new U;return{g:t,pon(a,l){let h=Math.tan(a.fov*Id/360)*.8,u=h*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),n.forEach((d,f)=>{let[p,x,m]=d.userData.en;o.set(p*u,x*h,-.8),d.position.copy(o),d.scale.setScalar(m*h*.95),d.rotation.z=.035*Math.sin(l*1.1+f*2)})}}}var Xn=Math.sin,xr=Math.cos,Gi=Math.PI,Od=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),di=i=>1-(1-Od(i))**3,Wn=i=>{let e=Xn(i*127.1)*43758.5453;return e-Math.floor(e)},Ud={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},Fd={golpe:.2,radiografia:.34,ko:.1,cristal:0};function Bd(i){let e=i.pasa.filter(r=>Ud[r.que]).sort((r,o)=>r.cuando-o.cuando).map(r=>({...r})),t=i.quien,n=t.map((r,o)=>o).filter(r=>t[r].hace==="boxea");e.forEach((r,o)=>{let a=r.a?t.findIndex(f=>f.nombre===r.a):-1;r.v=r.que==="cristal"?-1:a>=0?a:n.length?n.at(-1):t.length-1,r.de=r.que==="cristal"?n[0]??(t.length?0:-1):n.find(f=>f!==r.v)??-1;let l=(e[o+1]?.cuando??1e9)-r.cuando,c=r.cuando-(e[o-1]?.cuando??-1e9),[h,u,d]=Ud[r.que];r.h=Math.min(h,l*.15),r.l=l<.7?0:Math.min(u,l-.3),r.k=d,r.fuerte=c>.4});let s=r=>e.reduce((o,a)=>{let l=r-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*Od(l-a.h,0,a.l)},r);for(let r of e)r.c=s(r.cuando);return{L:e,tm:s}}function zd(i,e,{p:t,a:n},s,r,o){for(let a of i.L){let l=e-a.cuando,c=s(a);if(a.que==="cristal"){let h=r(a),u=di((l+.3)/.3)*(1-di((l-1)/.3));if(h&&u>0&&(t.lerp(h,u),n.lerp(c,u)),l>0){let d=.3*Math.exp(-l*5);n.y+=d*1.6,t.z+=d*.4}}else{let h=a.que==="radiografia"?Fd.radiografia*di((l+.16)/.16)*(1-di((l-a.h-a.l)/.35)):l>0?Fd[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*di((l+.2)/.2);h&&(t.lerp(c,h),n.lerp(c,Math.max(0,h)*1.1))}if(a.que==="ko"&&l>.35){let h=o(a).sub(n).multiplyScalar(.6*di((l-.35)/1.1));n.add(h),t.add(h.setY(h.y*.3))}if(l>0&&l<.7){let h=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=h*Xn(l*97),t.y+=h*Xn(l*121+1),n.x+=h*.8*Xn(l*88+2),n.y+=h*.8*Xn(l*109)}}}function Gd(i,e){let t=0,n=0;for(let s of i.L){let r=e-s.cuando;s.fuerte&&r>=0&&r<.085&&(t=r<.04?2:1),s.que==="radiografia"&&(n=Math.max(n,di((r+.05)/.05)*(1-di((r-s.h-s.l)/.15))))}return{impacto:t,rayos:n}}function kd(i,e){let t=_=>{let T=new an({color:_,depthWrite:!1,transparent:!0,toneMapped:!1});return T.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},T.customProgramCacheKey=()=>"hueso",T},n=t("#f3fbff"),s=t("#0d3f9e"),r=[],o=(_,T,C,b,v,R,E=n,D=6)=>{let L=new ot(T,E);return L.position.set(C,b,v),R&&L.scale.set(...R),L.renderOrder=D,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,_.add(L),r.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],h=e?l*.96:.28,u=e?.hy??.6,d=e?.sb??.44,f=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],m=new Me(1,20,14),g=Math.min(.034,p[3]*.75);o(i.cab,m,0,h+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(i.cab,new Ft(1,1,1),0,h-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let _ of[-1,1])o(i.cab,m,_*a*.36,h+l*.06,c*.62,[a*.23,l*.19,c*.2],s,7);o(i.cab,m,0,h-l*.2,c*.72,[a*.1,l*.13,c*.1],s,7);for(let _=-2;_<=2;_++)o(i.cab,new Ft(1,1,1),_*a*.16,h-l*.52,c*.64,[a*.03,l*.22,c*.06],s,7);let y=8;for(let _=0;_<y;_++)o(i.tr,new Qe(.03,.034,u/y*.72,10),0,u*(_+.5)/y,-.03);let A=[];for(let _=0;_<6;_++){let T=d*(.5+.22*Xn((_+1)/6*Gi)),C=o(i.tr,new yt(T,.0125,6,26,Gi*1.82),0,u*(.42+_*.085),.005,[1,.62,1]);C.rotation.set(Gi/2+.18,0,Gi*.59),A.push(C)}let S=(_,T,C,b=0,v=g)=>{o(_,new Kt(v*.62,T*.78,4,10),b,C-T/2,0);for(let R of[0,-T])o(_,m,b,C+R*.92-T*.04,0,[v*1.05,v*.95,v*1.05])};for(let _ of[-1,1]){let T=o(i.tr,new Kt(.016,d*.8,4,8),_*d*.5,u+.01,.04);T.rotation.z=Gi/2+_*.12;let C=o(i.cad,new yt(f*.62,.026,8,20),_*f*.62,.02,0,[1,.85,1]);C.rotation.y=_*.5}i.bra.forEach(_=>{S(_,p[0],0,0,g*1.1),S(_.b,p[1],0,-g*.5,g*.72),S(_.b,p[1],0,g*.6,g*.72),o(_.b,m,0,-p[1]-.05,0,[g*1.7,g*2.1,g*1.3])}),i.pie.forEach(_=>{S(_,x[0],0,0,g*1.45),S(_.b,x[1],0,-g*.3,g*1.15),o(_.b,m,0,-x[1]-.03,.06,[g*1.4,g,g*3.2])});let w=t("#ff3a2f"),M={cabeza:r.slice(0,2),cuerpo:A.slice(0,4)};return(_,T,C)=>{for(let b of r)b.visible=_;for(let[b,v]of Object.entries(M))for(let R of v)R.material=_&&b===T?w:n;w.color.set("#ff3a2f").lerp(new Ee("#ffffff"),.35+.35*Xn(C*16))}}function Vd(i,e,t,n,s,r,o){let a=Math.min(e,t*.7);for(let l of s.L){let c=n-l.cuando;if(c<0||c>1.6)continue;let h=r(l);if(!h)continue;let u=h[0]*e,d=h[1]*t,f=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(i.save(),i.lineJoin=i.lineCap="round",c<.24){let x=1-c/.24;i.fillStyle=`rgba(255,255,255,${.5*x*p})`,i.beginPath();let m=34,g=Math.floor(n*24);for(let y=0;y<m;y++){let A=y/m*2*Gi+Wn(f+y+g)*.16,S=.008+.03*Wn(y*3+g),w=a*(.3+.3*Wn(y*7+g));i.moveTo(u+xr(A)*w,d+Xn(A)*w),i.lineTo(u+xr(A-S)*(e+t),d+Xn(A-S)*(e+t)),i.lineTo(u+xr(A+S)*(e+t),d+Xn(A+S)*(e+t))}i.fill()}if(l.fuerte&&c>.08&&c<.2&&(i.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,i.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*di(c/.42)),m=1-c/.42;i.strokeStyle=`rgba(255,255,255,${m})`,i.lineWidth=a*.014*m+1,i.beginPath(),i.arc(u,d,x,0,7),i.stroke()}if(c<.62)for(let x=0;x<13;x++){let m=-Gi*Wn(f+x*5)*1.1+.15,g=a*(.35+.75*Wn(f+x*9)),y=u+xr(m)*g*c,A=d+Xn(m)*g*c+a*1.3*c*c,S=a*(.004+.009*Wn(x+f))*(1-c/.62);i.fillStyle=o?"#fff":"#d9f1ff",i.beginPath(),i.arc(y,A,Math.max(.1,S),0,7),i.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*di((c-.05)/.25)),m=(g,y=11)=>{i.beginPath();for(let A=0;A<y*2;A++){let S=A/y*Gi+f+c*2,w=x*g*(A%2?.42:.8+.35*Wn(f+A));i[A?"lineTo":"moveTo"](u+xr(S)*w,d+Xn(S)*w)}i.closePath()};m(1),i.lineWidth=a*.012,i.strokeStyle="#1c0f08",i.stroke(),i.fillStyle=o?"#fff":"#ffb800",i.fill(),m(.72),i.fillStyle=o?"#fff":"#fff27a",i.fill(),m(.4),i.fillStyle="#fff",i.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,m=[];for(let g=0;g<15;g++){let y=g/15*2*Gi+Wn(f+g)*.3,A=a*.02,S=[[u,d]],w=(e+t)*(.22+.5*Wn(f+g*4));for(;A<w*di((c+.03)/.07);)A+=a*(.05+.09*Wn(f+A+g)),y+=(Wn(f+A*3+g)-.5)*.2,S.push([u+xr(y)*A,d+Xn(y)*A]);m.push(S)}for(let[g,y]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){i.strokeStyle=g,i.lineWidth=Math.max(1,a/1080*y*1.6),i.beginPath();for(let A of m)A.forEach((S,w)=>i[w?"lineTo":"moveTo"](...S));for(let A=1;A<5;A++)m.forEach((S,w)=>{let M=S[A],_=m[(w+1)%m.length][A];M&&_&&Wn(f+w*3+A)>.28&&(i.moveTo(...M),i.lineTo(..._))});i.stroke()}i.fillStyle=`rgba(255,255,255,${.35*x})`;for(let g=0;g<9;g++){let y=m[g][1+g%3],A=m[(g+1)%15][1+g%3];y&&A&&(i.beginPath(),i.moveTo(u,d),i.lineTo(...y),i.lineTo(...A),Wn(g+f)>.6&&i.fill())}}i.restore()}}var os=Math.PI,it=Math.sin,Dn=Math.cos,ki=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),wo=i=>(i=ki(i),i*i*(3-2*i)),_r=i=>1-(1-ki(i))**3,m_=i=>(i=ki(i),i===0?0:i===1?1:2**(-9*i)*it((i*9-.75)*2*os/3)+1),Hl=(i,e,t)=>i+(e-i)*t,g_={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},Hd={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},x_={dia:1.05,atardecer:.85,noche:.55,gris:1.15},__={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},Fh={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},v_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",y_="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",b_="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",Wd=new U(0,1,0),M_=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
float d=dist(p);vec3 c=texture2D(a,p).rgb;if(modo<2||modo==2||(modo>7&&modo<17))c*=mix(1.,ao(p,d),(modo==9?1.2:.9)*quieto);float f=clamp(abs(d-foco)/max(foco,.6)-.12,0.,1.)*nitido;if(modo==8)f=max(f,smoothstep(.2,.55,abs(v.y-.5))*.8);if(modo<2||(modo>7&&modo<13))c=mix(c,texture2D(g,p).rgb,clamp(f*1.5,0.,1.));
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
else r=mix(vec3(l),c,1.16);
vec2 w=v-.5;r*=1.-dot(w,w)*(modo==1?.62:.24);r=mix(r,r*vec3(.26,.32,.5),rayos*smoothstep(foco*1.12,foco*1.7,d));if(impacto>.5){float q=smoothstep(.3,.36,l)*(1.-borde(v,3.*max(esc,.5)));if(d>foco*1.7)q=0.;if(impacto>1.5)q=1.-q;r=mix(vec3(.05,.01,.03),vec3(1.,.97,.92),q);}{float q=dot(r,vec3(.299,.587,.114));r=mix(r,(vec3(q)*.6+.2)*vec3(.95,.99,1.04),gris);}r=mix(r,luzc,destello);gl_FragColor=vec4(r,1.);}`.replace(`vec3 color(vec2 p){vec3 c=texture2D(a,p).rgb;float d=dist(p);float k=cl_(d);return c;}
`,""),S_={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38},T_=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],Oh={},Xd=i=>(i.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(i.image,0,0,1,1);let[n,s,r]=t.getImageData(0,0,1,1).data;return[n/255,s/255,r/255]})(),new Ee().setRGB(...i.userData.media,Ot)),w_=(i,e)=>{let t=e!=="plastilina",n=e==="retro"?".04":e==="poligonos"?".0004":".12";i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${n}+${e==="facetas"?".5":".02"})*${n};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},i.customProgramCacheKey=()=>"amasa"+e},A_=i=>{let e=i.geometry;if(!e||i.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function E_(i,e,t){if(e==="cubos"&&C_(i),e==="macro"){let s=new Set;i.traverse(r=>{for(let o of[r.material].flat())o?.isMeshStandardMaterial&&!s.has(o)&&!r.userData.cielo&&(s.add(o),o.envMapIntensity=1.6,o.roughness=Math.max(.08,o.roughness*.42),o.metalness=Math.min(1,o.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let s=new Map;i.traverse(r=>{r.userData.cielo||r.userData.hecho||!r.material?.isMeshStandardMaterial||r.material.transparent||r.geometry?.type==="PlaneGeometry"||!A_(r)||(s.has(r.material)||s.set(r.material,[e,"facetas"].map(o=>{let a=r.material.clone();return w_(a,o),a})),r.material=s.get(r.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(r.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let n=new Set;i.traverse(s=>{if(!s.userData.cielo)for(let r of[s.material].flat()){if(!r||n.has(r)||!r.isMeshStandardMaterial)continue;if(n.add(r),e==="realista"){if(r.envMapIntensity=1,r.roughness=Math.max(.12,r.roughness*(r.map&&t,.8)),r.color&&!r.map){let a={};r.color.getHSL(a),r.color.setHSL(a.h,a.s*.82,a.l*.96)}continue}let o=r.transparent&&r.map;if(e==="inflado"){if(o)continue;r.map&&!r.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(r.map.userData.n)&&(r.color.multiply(Xd(r.map)),r.map=null),r.bumpMap=null,r.flatShading=!1,r.metalness=0,r.roughness=.3,r.envMapIntensity=1.5;let a={};r.color.getHSL(a),r.color.setHSL(a.h,Math.min(1,a.s*1.05),a.l+(.72-a.l)*.38),r.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&r.map&&!o&&!r.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(r.map.userData.n)&&(r.color.multiply(Xd(r.map)),r.map=null,r.bumpMap=null),e==="plastilina"?(r.roughness=.82,r.metalness*=.2,!o&&!r.map&&(r.bumpMap=Nt("huellas"),r.bumpScale=5)):e==="poligonos"?(r.flatShading=!0,r.roughness=1,r.map&&!o&&!r.emissiveMap&&(r.bumpMap=null)):(r.roughness=1,r.metalness=0,r.bumpMap=null,e!=="ladrillos"&&(r.envMapIntensity=.3)),r.needsUpdate=!0}})}var qd,Bh=new Map;function C_(i){qd??=(()=>{let n=ln("grano"),s=8,r=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++){let l=190+n()*65;r.set([l,l,l,255],a*4)}let o=new gs(r,s,s);return o.colorSpace=Ot,o.magFilter=o.minFilter=Vt,o.wrapS=o.wrapT=Pn,o.needsUpdate=!0,o})();let e=n=>{if(!Bh.has(n)){let s=new OffscreenCanvas(24,24);s.getContext("2d").drawImage(n.image,0,0,24,24);let r=new pn(s);r.colorSpace=Ot,r.magFilter=r.minFilter=Vt,r.wrapS=r.wrapT=Pn,r.repeat.copy(n.repeat),Bh.set(n,r)}return Bh.get(n)};i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.geometry||n.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(n.geometry.type+n.geometry.constructor.name)||n.userData.cielo)return;let s=n.geometry;s.computeBoundingBox();let r=s.boundingBox,o=r.getSize(new U);if(o.length()>1.6)return;let a=r.getCenter(new U);n.geometry=new Ft(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;i.traverse(n=>{if(!n.userData.cielo)for(let s of[n.material].flat())!s?.isMeshStandardMaterial||t.has(s)||s.transparent||s.emissiveMap||(t.add(s),s.map?s.map.userData.n&&(s.map=e(s.map)):s.map=qd,s.bumpMap=null,s.roughness=.9,s.metalness*=.3,s.needsUpdate=!0)})}function R_(i){let e=ln(i),t=new j,n=new Ft(1,1,1),s={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,h=a<0?s.rojo:s.azul,u=e()*.06;h.push({p:[l,.62+u,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+u,c+.17],s:[.3,.4,.06]}),s.piel.push({p:[l,1.03+u,c],s:[.3,.3,.3]}),s.casco.push({p:[l,1.2+u,c],s:[.35,.14,.35]}),s.pluma.push({p:[l,1.34+u,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;s.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),s.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let r={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(s))t.add(Tn(n,O(r[o],{r:.9}),a,o!=="punta"));return t}function wn(i,e,t,n){let s=new Fn(e,t,i),r=new Zt;return s.frustumCulled=!1,s.userData.adorno=!0,{o:s,pon(o,a){for(let l=0;l<i;l++)r.scale.setScalar(1),r.rotation.set(0,0,0),n(r,l,o,a),r.updateMatrix(),s.setMatrixAt(l,r.matrix);s.instanceMatrix.needsUpdate=!0}}}var Ci=(i,e=1)=>new an({color:new Ee(i).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),zh=i=>i.scale.setScalar(0),Gh=class{constructor(e,t,n){this.m=e,this.D=t,Sd(e.dibujo);let s=ln(e.lugar+e.semilla),r=this.sc=new Yi,o=e.hora==="noche",a=this.st=Rd(e.lugar,s,{...e,noche:o,clima:e.clima,pantalla:e.cosas.find(T=>T.texto)?.texto}),l=e.lugar==="espacio",c=!!a.dentro;r.add(a.g);let[h,u]=a.cielo??g_[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new ot(new Me(180,32,24),new Bn({side:sn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Ee(h)},b:{value:new Ee(u)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new U(...Hd[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,r.add(d),this.cu=d,!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(r.fog=new Ur(u,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[f,p,x]=Hd[e.hora],m=this.sol=new Ss(a.luz??f,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,m.castShadow=!0,m.shadow.mapSize.set(2048,2048);let g=c?6:13;if(Object.assign(m.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.5,far:60}),m.shadow.bias=-4e-4,m.shadow.normalBias=.035,m.shadow.radius=4,r.add(m,m.target),r.add(new to(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),r.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let T=new Ss(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);T.position.set(-6,4,-6),r.add(T)}e.quien.length&&!a.colorLuz&&(this.relleno=new Ss("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:c?.75:o?.4:.3),r.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((T,C)=>{if(!o&&!c&&!a.colorLuz)return;let b=new bs(a.colorLuz?.[C]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);b.position.set(...T),r.add(b)});let y=this.G=Bd(e);this.gente=e.quien.map((T,C)=>{let b={...T,ser:T.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":T.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(T.hace),golpea:y.L.filter(G=>G.de===C),recibe:y.L.filter(G=>G.v===C)},v=["perro","gato"].includes(b.ser)?gd(b):md(b,e.dibujo),R=["camina","corre","empuja"].includes(b.hace),E=new j;E.add(v.g),r.add(E);let D=["pueblo","ciudad","bosque"].includes(e.lugar),L=b.hacia??(b.hace==="trepa"?"fondo":R?D?"camara":"derecha":null),F=L==="derecha"?1.2:L==="izquierda"?-1.2:L==="fondo"?os:L==="camara"?0:v.plano&&["escribe","sentado"].includes(b.hace)?b.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(b.en[0]||.01)*(b.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(b.hace)?.5:.16;v.plano&&(v.lado=b.hace==="empuja"?Math.sign(it(F))||1:Math.abs(it(F))>.6?Math.sign(it(F)):0),E.rotation.y=F;let B=R?v.pon(t,t):0,H=c&&B>4.4?4.4/B:1;if(b.lleva){let G=Lh({cosa:b.lleva,tam:1},s,{noche:o});G.scale.setScalar(.34),G.position.set(0,-.42,.16),v.mano.add(G)}if(b.hace==="trepa"){let G=Et.escalera();G.position.set(0,0,.5),E.add(G)}if(["escribe","sentado"].includes(b.hace)){let G=Et.silla({});if(E.add(G),b.hace==="escribe"){let W=Et.mesa({}),ie=Et.ordenador({});W.scale.set(.8,.95,.72),W.position.z=.92,ie.scale.setScalar(.42),ie.rotation.y=os,ie.position.set(0,.8,1.02),E.add(W,ie)}}if(b.hace==="lee"){let G=Et.libro({});G.scale.set(.42,.3,.36),G.rotation.x=-.7,G.position.set(0,v.libro??1.12,.5),E.add(G)}return{q:b,p:v,w:E,dir:[it(F),Dn(F)],fre:H,tot:B*H,x:b.en[0],z:b.en[1],y:b.en[2]??(l?.4:0)}}),this.cosas=e.cosas.map((T,C)=>{let b=Lh(T,s,{noche:o}),v=new j;v.add(b),v.position.set(T.en[0],T.en[2]??0,T.en[1]),v.rotation.y=(T.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[T.cosa]??0)*os/180,r.add(v),b.anima?.(0,t);let R=new Jn().setFromObject(b);b.ancho&&(R.min.set(-b.ancho/2,0,-.6),R.max.set(b.ancho/2,b.alto,.6));let E=["arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(T.cosa);return{o:T,g:b,w:v,i:C,alto:Math.max(.3,R.max.y)*T.tam,ancho:Math.max(.3,R.max.x-R.min.x,(R.max.z-R.min.z)*.85)*T.tam,hondo:(R.max.z-R.min.z)*T.tam/2,mueve:T.mueve??(T.cosa==="avion"?"pasa":E?"quieto":"balancea")}}),this.nub=[];let A=[],S=new nn(1,1),w=new Ft(1,1,1),M=(T,C)=>{let b=it(T*12.9898+C*78.233)*43758.5453;return b-Math.floor(b)},_=e.clima??a.clima;_==="lluvia"&&A.push(wn(700,w,Ci("#b9d6ff",.8),(T,C,b,v)=>{let R=9-(M(C,1)*9+b*13)%9;T.position.set(v.x+(M(C,2)-.5)*15-R*.08,R,v.z+(M(C,3)-.55)*15),T.scale.set(.011,.42,.011),T.rotation.z=.08}),wn(130,new yt(1,.06,4,18),Ci("#cfe2ff",.5),(T,C,b,v)=>{let R=(b*1.9+M(C,4))%1,E=Math.floor(b*1.9+M(C,4));T.position.set(v.x+(M(C+E*7,5)-.5)*9,.03,v.z+(M(C+E*3,6)-.5)*9),T.rotation.x=os/2,T.scale.setScalar((c?0:.2)*R)})),_==="nieve"&&A.push(wn(520,S,Ci("#ffffff"),(T,C,b,v)=>{T.position.set(v.x+(M(C,2)-.5)*16+it(b*.8+C)*.4,8-(M(C,1)*8+b*(.8+M(C,7)))%8,v.z+(M(C,3)-.55)*15),T.scale.setScalar(.022+M(C,9)*.035)})),_==="viento"&&A.push(wn(120,w,O("#e79a3a",{dos:!0}),(T,C,b,v)=>{T.position.set(v.x-9+(M(C,1)*18+b*(3+2*M(C,5)))%18,.3+M(C,2)*4+it(b*2+C)*.4,v.z+(M(C,3)-.5)*10),T.rotation.set(b*4+C,b*3+C,C),T.scale.set(.13,.01,.09)})),(_==="chispas"||a.motas)&&A.push(wn(110,S,Ci(_==="chispas"?"#ffa53a":a.motas,_==="chispas"?3:1.4),(T,C,b,v)=>{let R=_==="chispas"?.9:.12;T.position.set(v.x+(M(C,1)-.5)*9+it(b*.6+C)*.4,.1+(M(C,2)*5+b*R*(.5+M(C,4)))%5,v.z+(M(C,3)-.5)*9),T.scale.setScalar((.009+.014*M(C,5))*(.6+.4*it(b*3+C)))})),a.burbujas&&A.push(wn(120,S,Object.assign(Ci("#d8f8ff"),{opacity:.55}),(T,C,b,v)=>{T.position.set((M(C%9,1)-.5)*9+it(b*2+C)*.12,(M(C,2)*7+b*1.1)%7,-4+(M(C%9,3)-.5)*9),T.scale.setScalar(.02+M(C,5)*.05)})),a.pajaros&&!o&&A.push(wn(a.pajaros*2,w,O("#ffffff",{r:1}),(T,C,b)=>{let v=C>>1,R=C%2?1:-1,E=b*.22+v*.5,D=.55*it(b*9+v*2);T.position.set(Dn(E)*(9+v)+R*.17*Dn(D),7.4+v*.5+it(b+v)*.3+.17*it(D),-15+it(E)*6),T.rotation.set(0,0,R*D),T.scale.set(.36,.025,.13)})),a.paquetes&&A.push(wn(a.paquetes,w,Ci("#5ff0ff",2.6),(T,C,b)=>{let v=C%2,R=(M(C,1)*50+b*(6+M(C,2)*8))%50-25,E=Math.round((M(C,3)-.5)*14)*1.5;T.position.set(v?R:E,.1,v?E-6:R-8),T.scale.set(v?.8:.08,.08,v?.08:.8)})),a.vapor&&A.push(wn(26,S,Object.assign(Ci("#ffffff",.9),{opacity:.13}),(T,C,b)=>{let v=(M(C,1)+b*.35)%1;T.position.set(a.vapor[0]+it(b+C)*.1*v+(C%2-.5)*.7,a.vapor[1]+v*1.2,a.vapor[2]),T.scale.setScalar(.06+v*.2)})),e.cosas.forEach((T,C)=>{if(T.cosa==="volcan"||T.cosa==="fuego"){let b=T.cosa==="volcan";A.push(wn(b?90:34,S,Ci("#ff9a2a",2.6),(v,R,E)=>{let D=(M(R,1)+E*(b?.55:.8))%1,L=M(R,2)*7,F=b?1.8*M(R,3):.35;v.position.set(T.en[0]+Dn(L)*F*D*T.tam,(b?3.2+4.5*D-5.5*D*D:.5+D*1.7)*T.tam,T.en[1]+it(L)*F*D*T.tam),v.scale.setScalar((b?.075:.03)*(1-D)*T.tam)}))}});for(let T of e.pasa){let C=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},b=Math.min(0,...this.gente.map(v=>v.z-Math.max(0,v.dir[1])*v.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(T.que==="explosion"&&A.push(wn(90,new nn(1,0),O("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(v,R,E)=>{let D=E-T.cuando;if(D<0||D>1.8)return zh(v);let L=M(R,1)*7,F=2+M(R,2)*6;v.position.set(C.x+Dn(L)*F*D,Math.max(.05,.8+(2+M(R,3)*6)*D-5.5*D*D),b+it(L)*F*D),v.rotation.set(D*9,R,D*7),v.scale.setScalar((.05+M(R,4)*.17)*(1-D/1.8))})),(T.que==="humo"||T.que==="explosion")&&A.push(wn(40,S,O("#8b8f96",{r:1}),(v,R,E)=>{let D=E-T.cuando;if(D<0||D>2.6)return zh(v);let L=M(R,1)*7;v.position.set(C.x+Dn(L)*D*(.5+M(R,2)),.3+D*(.7+M(R,3)),b+it(L)*D*.7),v.scale.setScalar((.2+.55*_r(D))*(1-D/2.6)*(.6+M(R,5)))})),T.que==="confeti"){let v=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((R,E)=>wn(60,w,O(R,{r:.6,dos:!0}),(D,L,F,B)=>{let H=F-T.cuando;if(H<0)return zh(D);L+=E*60;let G=M(L,1)*7,W=.8+M(L,2)*2.6;D.position.set(B.x+Dn(G)*W*_r(H*.7),Math.max(.02,1.4+4.8*_r(H*1.2)*(.5+M(L,3)*.5)-1.1*H*H*.7),B.z+it(G)*W*_r(H*.7)+.4),D.rotation.set(H*7+L,H*5+L,L),D.scale.set(.07,.012,.045)}));A.push(...v)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&r.add(R_(e.lugar+e.semilla)),e.dibujo==="manga"&&(A.push(wn(70,w,O("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(T,C,b,v)=>{let R=5-(M(C,1)*5+b*(.5+M(C,6)*.6))%5;T.position.set(v.x+(M(C,2)-.5)*9+it(b*1.6+C)*.5,R,v.z+(M(C,3)-.45)*7),T.scale.set(.11,.012,.055),T.rotation.set(b*2+C,C,b*1.4)})),A.push(wn(60,S,Ci("#c8fff0",1.6),(T,C,b,v)=>{T.position.set(v.x+(M(C,4)-.5)*10+it(b*.5+C)*.3,.2+M(C,5)*3.6,v.z-M(C,7)*6),T.scale.setScalar(.008+M(C,8)*.022)}))),e.dibujo==="macro"&&A.push(wn(90,S,Ci("#ffd9a0",1.3),(T,C,b,v)=>{T.position.set(v.x+(M(C,4)-.5)*6+it(b*.4+C)*.2,.2+(M(C,5)*3+b*.12)%3,v.z+(M(C,7)-.5)*4),T.scale.setScalar(.004+M(C,8)*.012)})),this.e=A,A.forEach(T=>r.add(T.o)),this.ond=[],this.viento=[],r.traverse(T=>{T.userData.ond!=null&&this.ond.push([T,T.rotation.clone()]),T.userData.viento&&this.viento.push(T.userData.viento)}),this.marco=Nd(e),this.marco&&r.add(this.marco.g),this.planos(n)}planos(e){let t=this.m,n=this.D,s=this.gente[0]?.q,r=t.camara;if(!r.length){let o=t.encima?Math.max(1,Math.round(n/4)):Math.max(1,Math.round(n/2.3)),a=t.semilla,l=s?.hace,c=t.encima?["medio","orbita","lateral"]:!s&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!s&&t.cosas[0]?.cosa==="corte"?["medio"]:!s&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!s&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(h=>h.etiqueta||["corte","despiece"].includes(h.cosa))?["medio","medio","bajo"]:t.cosas.some(h=>h.cosa==="numero")?["medio","bajo","general"]:s?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(h=>h.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];r=[...Array(o)].map((h,u)=>c[(u+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(r[0]="zambullida"),t.pasa.some(h=>h.que==="explosion"||h.que==="confeti")&&o>1&&(r[o-1]="general")}t.gris&&(r=[r[0]==="zambullida"?"medio":r[0]]),this.L=r,this.asp=e}pon(e,t){let n=this.D,s=this.m,r=s.lugar==="mar";for(let E of this.viento)E.value=e;for(let[E,D]of this.ond){let L=E.userData.ond;E.rotation.z=D.z+.07*it(e*1.9+L*1.3),E.rotation.x=D.x+.05*it(e*1.5+L)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*it(e*1.4)),o.coches?.forEach((E,D)=>{let L=E.userData.va;E.position.set(L.x,.02,((L.z0+L.v*e-14)%78-78)%78+10),Math.abs(E.position.x-(this.gente[0]?.x??99))<1.7&&(E.position.z-=22),Vl(E,e,Math.abs(L.v)*e)}),o.peces?.forEach(E=>{let D=E.userData.nada,L=e*D.v+D.f;E.position.set(Dn(L)*D.r,D.y+.2*it(e+D.f),-3.5+it(L)*D.r*.6),E.rotation.y=-L,Vl(E,e+D.f)}),this.st.g.children.forEach(E=>{E.userData.rueda&&E.rotation.set(e*E.userData.rueda,e*.3,0),E.userData.espuma&&(E.position.z=-5.6+.7*it(e*.8))}),o.balsa&&(o.balsa.position.y=rs(0,0,e)+.1,o.balsa.rotation.set((rs(0,1,e)-rs(0,-1,e))*.4,0,(rs(1,0,e)-rs(-1,0,e))*.4));let a=new U,l=9,c=-9,h=0,u=0;for(let E of this.gente){let D=E.p.pon(this.G.tm(e),n)*E.fre,L=E.x+E.dir[0]*(D-E.tot/2),F=E.z+E.dir[1]*(D-E.tot/2);if(E.w.position.set(L,E.y+(r?rs(L,F,e)+.2:0),F),Math.abs(E.z)<3||this.gente.length<2){a.x+=L,a.z+=F,a.y+=E.w.position.y+(E.q.hace==="trepa"?e*.75:E.q.hace==="cae"?1.4:E.q.hace==="flota"?.7:0);let B=s.dibujo==="inflado"?.72:.55;l=Math.min(l,L-B),c=Math.max(c,L+B),h=Math.max(h,E.p.alto*(E.q.hace==="duerme"?.7:1)),u++}}for(let E of this.cosas){let D=E.o,L=e-(D.cuando??(E.mueve==="crece"||E.mueve==="balancea"?.08+E.i*.16:0)),F=E.w,B=E.g,H=D.tam,G=0,W=0,ie=0,ge=L;if((D.cuando!=null||E.mueve==="crece"||E.mueve==="balancea")&&(H*=Math.max(1e-4,m_(L/.8))),E.mueve==="gira")B.rotation.y=e*1.3;else if(E.mueve==="balancea")B.rotation.y=.5*it(e*1.3+E.i),G=.06+.06*it(e*2+E.i);else if(E.mueve==="flota")G=.35+.16*it(e*1.6+E.i),B.rotation.y=.4*it(e*.8+E.i);else if(E.mueve==="late")H*=1+.12*Math.max(0,it(e*7))**3;else if(E.mueve==="tiembla")W=.025*it(e*61),B.rotation.z=.03*it(e*53);else if(E.mueve==="rebota")G=1.1*Math.abs(it(e*3.4+E.i));else if(E.mueve==="cae"){let De=6-9*Math.max(0,L)**2;G=De>0?De:.35*Math.abs(it((L-.816)*6))*Math.exp(-(L-.816)*3.5),B.rotation.x=De>0?De*.22:0}else if(E.mueve==="pasa"){let De=13/n;W=-6.5+De*e-D.en[0],ge=Math.abs(De)*e,F.rotation.y=os/2,D.cosa==="avion"&&(G=1.6+.1*it(e*2))}else if(E.mueve==="sube"){let De=Math.max(0,e-.35);G=De*De*1.4,W=De<.6?.015*it(e*70):0}else E.mueve==="se-abre"&&!B.abre&&B.children.forEach((De,$)=>{De.userData.p0??=De.position.clone(),De.position.copy(De.userData.p0).add(new U(($%3-1)*.5,.18*$,$%2*.4).multiplyScalar(wo((L-.4)/1.2)))});B.abre&&(B.abre.rotation.x=E.mueve==="quieto"?0:-1.9*_r((L-.5)/.7)),r&&(D.cosa==="barco"||E.mueve!=="pasa")&&(G+=rs(D.en[0]+W,D.en[1],e)),F.position.set(D.en[0]+W,(D.en[2]??0)+G,D.en[1]+ie),F.scale.setScalar(H),D.cosa==="barco"&&(F.rotation.z=.07*it(e*1.2)),B.llama&&(B.llama.visible=E.mueve==="sube"||E.mueve==="pasa"||E.mueve==="flota"),B.anima&&(B.anima(e,n),E.alto=B.alto*D.tam),Vl(B,e+E.i,D.cosa==="coche"&&E.mueve!=="pasa"?0:ge),this.gente.length?Math.abs(D.en[1])<2.2&&(E.ancho<2.6||["numero","corte","despiece"].includes(D.cosa))&&E.mueve!=="pasa"&&(l=Math.min(l,F.position.x-E.ancho/2),c=Math.max(c,F.position.x+E.ancho/2),B.anima&&(h=Math.max(h,E.alto))):(a.x+=F.position.x,a.z+=F.position.z,a.y+=Math.min(G,E.mueve==="cae"?0:99)*(E.mueve==="rebota"?.3:1),l=Math.min(l,F.position.x-E.ancho/2),c=Math.max(c,F.position.x+E.ancho/2),h=Math.max(h,E.alto),u++)}if(u)a.multiplyScalar(1/u);else{let E=this.cosas[0];h=2,c=E?.o.cosa==="numero"?(h=Math.max(1.4,E.alto),E.ancho/2+.15):1,l=-c}s.globo&&(h*=1.55);for(let E of this.e)E.pon(e,a);let d=this.L.length,f=this.asp<1?46:36,p=Math.tan(f*os/360),x=(E,D)=>{let L=this.L[E],F=Hl(D,wo(D),.3),B=h/2/p*1.12,H=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),G=["primer-plano","detalle"].includes(L),W=Math.max(B,G?0:H)*__[L]*(s.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(at=>at.hondo))),ie=h,ge=this.gente[G?E%Math.max(1,this.gente.length):0],De=G&&ge?ge.w.position.clone():a.clone(),$=ge?.dir??[0,1],me=(s.semilla+E)%2?-1:1;G&&ge&&(De.y=a.y);let Oe=De.clone(),ye=De.clone(),ue=at=>{Oe.y+=at*ie*(s.globo?.84:1)},Ke=this.gente.some(at=>at.tot>0);if(L==="general")ue(.62),ye.add(new U(me*(1-F*.7)*W*.3,ie*(.9-.2*F),W*(1.06-.14*F)));else if(L==="medio")ue(.6),ye.add(new U(me*W*(.24-.16*F),ie*.74,W*(1.05-.15*F)));else if(G){ue(ge?.8:.55);let at=Math.atan2($[0],$[1])*(ge?.75:0)+me*(.3-.16*F),Ve=Math.max(W,.95)*(1.08-.16*F);ye.add(new U(it(at)*Ve,ie*(ge?.84:.62),Dn(at)*Ve))}else if(L==="bajo")ue(.66),ye.add(new U(me*W*(.42-.3*F),ie*.13,W*(.98-.08*F)));else if(L==="orbita"){ue(.55);let at=me*(-.62+1.24*F);ye.add(new U(it(at)*W,ie*(.8+.15*F),Dn(at)*W))}else if(L==="dron")ue(.3),ye.add(new U(me*W*.3*(1-F),W*(.5+.22*F),W*(.86+.12*F)));else if(L==="cenital")ue(.2),ye.add(new U(.01,W*(1.05-.2*F),W*.32));else if(L==="espalda")ye.add(new U(-$[0]*W+me*.45,ie*1.05,-$[1]*W)),Oe.add(new U($[0]*5,ie*(ge?.q.hace==="mira-arriba"?1.6:.62),$[1]*5));else if(L==="seguir"){ue(.6);let at=Math.atan2($[0],$[1])*.72+me*.34;ye.add(new U(it(at)*W,ie*(.72+.06*F),Dn(at)*W))}else if(L==="zambullida"){ue(.62);let at=1-_r(D*1.25),Ve=this.st.dentro?.55:1;ye.add(new U(me*at*5*Ve,ie*.8+at*8*Ve,W+at*13*Ve))}else if(L==="revelar"){ue(.62);let at=Hl(.32,1.25,wo(D));ye.add(new U(me*.3,ie*(.75+.7*F),W*at))}else ue(.58),ye.add(new U(me*W*(.62-1.24*F),ie*.68,W*.95));return this.st.dentro?(ye.x=ki(ye.x,-3.4,3.4),ye.z=ki(ye.z,-2.8,8),ye.y=Math.min(ye.y,L==="zambullida"||L==="dron"||L==="cenital"?9:4)):["pueblo","ciudad"].includes(s.lugar)&&ye.y<6&&(ye.x=ki(ye.x,-3.2,3.2)),ye.y=Math.max(ye.y,r?.7:["campo","bosque"].includes(s.lugar)?.62:.16),L==="espalda"&&ge&&this.st.dentro&&(ye.z=Math.max(ye.z,-2.6)),{p:ye,a:Oe,P:De,q:L}},m=E=>{let D=ki(E/n)*d,L=Math.min(d-1,Math.floor(D)),F=x(L,D-L),B=Math.min(.42,.3*n/d)*d/n,H=Math.round(D);if(H<1||H>=d||Math.abs(D-H)>=B)return F;let G=[H-1,H].map(ue=>ue===L?F:x(ue,D-ue)),W=wo((D-H+B)/(2*B)),ie=G.map(ue=>ue.p.clone().sub(ue.P)),ge=ie.map(ue=>Math.atan2(ue.x,ue.z)),De=Math.atan2(it(ge[1]-ge[0]),Dn(ge[1]-ge[0]));if(Math.abs(De)>1.9||G.some(ue=>ue.q==="espalda"))return F;let $=ie.map(ue=>Math.hypot(ue.x,ue.z)),me=$[0]**(1-W)*$[1]**W,Oe=ge[0]+De*W,ye=G[0].P.clone().lerp(G[1].P,W);return{P:ye,a:G[0].a.clone().lerp(G[1].a,W),p:ye.clone().add(new U(it(Oe)*me,Hl(ie[0].y,ie[1].y,W),Dn(Oe)*me)),q:G[W<.5?0:1].q,mezcla:[G[0].q,G[1].q,W]}},g=({p:E,a:D},L)=>{let[F,B]=s.enlace??[];for(let[H,G]of[[B,L>n-.28?((L-n+.28)/.28)**2.4:0],[F,L<.4?-((1-L/.4)**2.6):0]]){if(!G||!H||H==="corte")continue;let W=D.clone().sub(E);if(H==="empuje")E.addScaledVector(W,G>0?.62*G:.75*G);else{let ie=H==="sube"?0:H==="derecha"?-1.05:1.05;ie?W.applyAxisAngle(Wd,ie*G):W.applyAxisAngle(new U().crossVectors(W,Wd).normalize(),.75*G),D.copy(E).add(W)}}},y=0,A=({p:E,a:D},L)=>{let F=.012;y=0;for(let H of s.pasa){let G=L-H.cuando;G>=0&&(H.que==="temblor"&&(F+=.13*Math.exp(-G*1.4)),H.que==="explosion"&&(F+=.3*Math.exp(-G*3),y=Math.max(y,.85*Math.exp(-G*9))),H.que==="destello"&&(y=Math.max(y,Math.exp(-G*6))),H.que==="rayo"&&(y=Math.max(y,.75*Math.exp(-G*8)+.5*Math.exp(-Math.abs(G-.22)*26))))}let B=F>.03?31:1.3;E.x+=F*it(L*B),E.y+=F*it(L*B*1.3+1),D.x+=F*.6*it(L*B*.9+2),D.y+=F*.5*it(L*B*1.1)},S=E=>{if(s.gris)return{...x(0,.5),mezcla:null};let D=m(E);return A(D,E),this.G.L.length&&zd(this.G,E,D,L=>this.punto(L),L=>{let F=this.gente[L.de];return F&&new U(F.w.position.x+F.dir[0]*1.32,F.p.alto*.86,F.w.position.z+F.dir[1]*1.32)},L=>{let F=this.gente[L.v],B=this.gente[L.de];if(!F)return this.punto(L);let H=F.w.position.clone(),G=B?H.clone().sub(B.w.position).setY(0).normalize():new U(-F.dir[0],0,-F.dir[1]);return H.addScaledVector(G,.55).setY(H.y+.45)}),g(D,E),r||(D.p.y=Math.max(D.p.y,.12)),D},w=({p:E,a:D})=>{t.position.copy(E),t.up.set(0,1,0),t.lookAt(D)},{p:M,a:_,P:T,q:C,mezcla:b}=S(e),v=S(e-.016),R=h;this.vista=()=>{w(v),t.updateMatrixWorld();let E=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return w({p:M,a:_}),t.updateMatrixWorld(),E};for(let E of this.gente)if(E.p.plano){let D=Math.atan2(M.x-E.w.position.x,M.z-E.w.position.z),L=it(D)*E.dir[0]+Dn(D)*E.dir[1]<-.5;E.p.g.rotation.order="YXZ",E.p.g.rotation.y=D+(L?os:0)-E.w.rotation.y}if(this.prisa=Math.max(M.distanceTo(v.p)/Math.max(.6,M.distanceTo(T)),_.clone().sub(M).angleTo(v.a.clone().sub(v.p))),t.fov=f,t.aspect=this.asp,w({p:M,a:_}),s.encima){let E=1e3*this.asp;this.asp>1.05?t.setViewOffset(E,1e3,-.235*E,0,E,1e3):t.setViewOffset(E,1e3,0,-240,E,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(M),this.relleno&&(this.relleno.position.copy(M).setY(M.y+.6),this.relleno.target.position.copy(_)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:M.distanceTo(T.clone().setY(T.y+R*.6)),nitido:s.dibujo==="cine"||s.dibujo==="macro"?1:s.dibujo==="realista"?.55:(b?Hl(Fh[b[0]]??.15,Fh[b[1]]??.15,b[2]):Fh[C]??.15)*.85,destello:y}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],n=t?.w.position??this.cosas[0]?.w.position??new U(0,1,0),s=this.gente[e.de]?.w.position;if(!t)return n.clone().setY(n.y+.8);let r=n.clone();if(r.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return r;let o=s?s.clone().sub(n).setY(0).normalize():new U(t.dir[0],0,t.dir[1]);return r.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let n=this.gente[t.v];if(!n?.p.e)continue;let s=e-t.cuando,r=s>-.02&&s<t.h+t.l+.06;if(n.hueso||(n.hueso=kd(n.p.e,n.p.K),n.azul=new an({color:"#0f4fc4"})),r!==!!n.radio&&(n.radio=r,n.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(r?(o.userData.suyo=o.material,o.material=n.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),n.hueso(r,t.zona,e),r)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},kh=class{constructor(){let e=this.r=new Dl({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Ts,e.outputColorSpace=ms,e.toneMapping=$n;let t=this.pm=new ur(e);this.amb=t.fromScene(new Fl,.04).texture,this.cam=new bn,this.ya=new Map,this.sq=new Yi,this.qc=new Ms(-1,1,1,-1,0,1),this.tri=new ot(new Gt(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let n=(s,r)=>new Bn({vertexShader:v_,fragmentShader:s,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]))});this.mb=n(y_,{a:null,d:new ae,corte:0}),this.mf=n(M_,{a:null,b:null,g:null,n:null,z:null,px:new ae,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new Ee("#fffdf4")}),this.mn=new nr,this.me=n(b_,{a:null,z:null,inv:new It,antes:new It})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let r of["A","N","E","b1","b2","g1","g2"])this[r]?.dispose();let n={type:Vn};this.A=new tn(e,t,{...n,samples:4,depthTexture:new li(e,t,Gn)}),this.N=new tn(e,t,{samples:4}),this.E=new tn(e,t,n);let s=r=>[Math.max(8,e/r|0),Math.max(8,t/r|0)];this.b1=new tn(...s(5),n),this.b2=new tn(...s(5),n),this.g1=new tn(...s(2.5),n),this.g2=new tn(...s(2.5),n)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,n,s){let r=s.width,o=s.height,a=JSON.stringify([e,t,+(r/o).toFixed(3)]);this.medida(r,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new Gh(e,t,r/o),l.sc.environment=this.amb,E_(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let S of l.gente)S.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new U(0,1.4,1)});for(let S of l.gente)S.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[S,w]=this.ya.entries().next().value;w.fuera(),this.ya.delete(S)}}this.ya.set(a,l);let c=this.r,h=l.pon(Oh[e.dibujo]?Math.floor(ki(n,0,t)*Oh[e.dibujo]+.001)/Oh[e.dibujo]:ki(n,0,t),this.cam),u=(l.radio(n),S_[e.dibujo]??0),d=this.mf.uniforms,f=Gd(l.G,n),p=T_.includes(u);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let S=[];l.sc.traverse(M=>{M.visible&&(M.userData.hierba||M.userData.adorno||M.userData.cielo)&&(M.visible=!1,S.push(M))});let w=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=u===22?this.mf_??=new nr({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=w,S.forEach(M=>{M.visible=!0})}let x=this.mb.uniforms,m=(S,w,M,_,T)=>{x.a.value=S.texture,x.corte.value=_,x.d.value.set(T/w.width,0),this.pasa(this.mb,w),x.a.value=w.texture,x.corte.value=0,x.d.value.set(0,T/w.height),this.pasa(this.mb,M)},g=this.A,y=l.prisa;if(y>.0025){let S=this.me.uniforms;S.antes.value.copy(l.vista()),S.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),S.a.value=this.A.texture,S.z.value=this.A.depthTexture,this.pasa(this.me,g=this.E)}d.quieto.value=1-wo((y-.01)/.05),m(g,this.b1,this.b2,1.7,1.5),m(g,this.g1,this.g2,0,.95),d.a.value=g.texture,d.z.value=this.A.depthTexture,d.b.value=this.b2.texture,d.g.value=this.g2.texture,d.n.value=this.N.texture,d.px.value.set(1/r,1/o),d.modo.value=u,d.foco.value=h.foco,d.nitido.value=e.encima?.7:h.nitido,d.t.value=n,d.destello.value=h.destello,d.impacto.value=f.impacto,d.rayos.value=f.rayos,d.gris.value=e.gris?.94:0,d.exp_.value=(x_[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),d.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let A=s.getContext("2d");A.drawImage(c.domElement,0,0),Pd(A,r,o,n,t,e,l,this.cam),l.G.L.length&&Vd(A,r,o,n,l.G,S=>{if(S.que==="cristal")return[.5,.43];let w=l.punto(S).project(this.cam);return w.z<1&&[w.x*.5+.5,.5-w.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},P_,ob=()=>P_??=new kh;export{kh as Mundo,ob as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
