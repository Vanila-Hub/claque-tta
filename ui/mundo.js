var gf=0,ru=1,xf=2;var Vr=1,vf=2,Is=3,yr=0,xn=1,Mt=2,Hr=0,Ls=1,Io=2,su=3,ou=4,yf=5;var Wr=100,_f=101,bf=102,Mf=103,Sf=104,Tf=200,wf=201,Af=202,Ef=203,au=204,lu=205,Cf=206,Rf=207,Pf=208,If=209,Lf=210,Df=211,Nf=212,Uf=213,Ff=214,Ia=0,La=1,Da=2,ys=3,Na=4,Ua=5,Fa=6,Oa=7,pl=0,Of=1,Bf=2,mi=0,cu=1,uu=2,hu=3,fu=4,du=5,pu=6,mu=7;var gu=300,Ki=301,_r=302,Lo=303,Do=304,Nn=1e3,Di=1001,Ba=1002,jt=1003,ml=1004;var xu=1005;var zn=1006,zf=1007;var Xr=1008;var Hn=1009,vu=1010,yu=1011,Ds=1012,gl=1013,Kn=1014,Wn=1015,Qn=1016,xl=1017,vl=1018,qr=1020,_u=35902,bu=35899,Mu=1021,Su=1022,Ei=1023,Ui=1026,Bi=1027,yl=1028,_l=1029,br=1030,bl=1031;var Ml=1033,No=33776,Uo=33777,Fo=33778,Oo=33779,Sl=35840,Tl=35841,wl=35842,Al=35843,El=36196,Cl=37492,Rl=37496,Pl=37488,Il=37489,Bo=37490,Ll=37491,Dl=37808,Nl=37809,Ul=37810,Fl=37811,Ol=37812,Bl=37813,zl=37814,Gl=37815,kl=37816,Vl=37817,Hl=37818,Wl=37819,Xl=37820,ql=37821,Yl=36492,Zl=36494,$l=36495,Jl=36283,jl=36284,zo=36285,Kl=36286;var oo=2300,za=2301,Ra=2302,Yc=2303,Zc=2400,$c=2401,Jc=2402;var Gf=3200;var Ns=0,kf=1,Qi="",Dt="srgb",Dr="srgb-linear",ao="linear",Wt="srgb";var Pa=7680;var Vf=519,Hf=512,Wf=513,Xf=514,Tu=515,qf=516,Yf=517,wu=518,Au=519,Zf=35044;var Eu="300 es",li=2e3,_s=2001;function Wp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Xp.Float16Array=Float16Array);function qp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function lo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function $f(){let n=lo("canvas");return n.style.display="block",n}var Ih={},bs=null;function Cu(...n){let e="THREE."+n.shift();bs?bs("log",e,...n):console.log(e,...n)}function Jf(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function it(...n){n=Jf(n);let e="THREE."+n.shift();if(bs)bs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function st(...n){n=Jf(n);let e="THREE."+n.shift();if(bs)bs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ci(...n){let e=n.join(" ");e in Ih||(Ih[e]=!0,it(...n))}function jf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Kf={[Ia]:Ia,[Da]:Fa,[Na]:Na,[ys]:Ua,[La]:La,[Fa]:Da,[Oa]:Oa,[Ua]:ys},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yc=Math.PI/180,Ga=180/Math.PI;function Us(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function xt(n,e,t){return Math.max(e,Math.min(t,n))}function Yp(n,e){return(n%e+e)%e}function _c(n,e,t){return(1-t)*n+t*e}function Ql(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ru(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function $p(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Ru(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var se=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ui=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],d=s[o+1],p=s[o+2],x=s[o+3];if(h!==x||l!==f||c!==d||u!==p){let m=l*f+c*d+u*p+h*x;m<0&&(f=-f,d=-d,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),S=Math.sin(y);g=Math.sin(g*y)/S,a=Math.sin(a*y)/S,l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a}else{l=l*g+f*a,c=c*g+d*a,u=u*g+p*a,h=h*g+x*a;let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],d=s[o+2],p=s[o+3];return e[t]=a*p+u*h+l*d-c*f,e[t+1]=l*p+u*f+c*h-a*d,e[t+2]=c*p+u*d+a*f-l*h,e[t+3]=u*p-a*h-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),d=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"YXZ":this._x=f*u*h+c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"ZXY":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h-f*d*p;break;case"ZYX":this._x=f*u*h-c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h+f*d*p;break;case"YZX":this._x=f*u*h+c*d*p,this._y=c*d*h+f*u*p,this._z=c*u*p-f*d*h,this._w=c*u*h-f*d*p;break;case"XZY":this._x=f*u*h-c*d*p,this._y=c*d*h-f*u*p,this._z=c*u*p+f*d*h,this._w=c*u*h+f*d*p;break;default:it("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(i>a&&i>h){let d=2*Math.sqrt(1+i-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>h){let d=2*Math.sqrt(1+a-i-h);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+h-i-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bc.copy(this).projectOnVector(e),this.sub(bc)}reflect(e){return this.sub(bc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bc=new F,Lh=new ui,ut=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],d=i[5],p=i[8],x=r[0],m=r[3],g=r[6],y=r[1],S=r[4],_=r[7],w=r[2],b=r[5],v=r[8];return s[0]=o*x+a*y+l*w,s[3]=o*m+a*S+l*b,s[6]=o*g+a*_+l*v,s[1]=c*x+u*y+h*w,s[4]=c*m+u*S+h*b,s[7]=c*g+u*_+h*v,s[2]=f*x+d*y+p*w,s[5]=f*m+d*S+p*b,s[8]=f*g+d*_+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,d=c*s-o*l,p=t*h+i*f+r*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=d*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mc.makeScale(e,t)),this}rotate(e){return ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mc.makeRotation(-e)),this}translate(e,t){return ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mc=new ut,Dh=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Nh=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Jp(){let n={enabled:!0,workingColorSpace:Dr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Wt&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Wt&&(r.r=vs(r.r),r.g=vs(r.g),r.b=vs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Qi?ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Dr]:{primaries:e,whitePoint:i,transfer:ao,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:i,transfer:Wt,toXYZ:Dh,fromXYZ:Nh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),n}var Pt=Jp();function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var rs,ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{rs===void 0&&(rs=lo("canvas")),rs.width=e.width,rs.height=e.height;let r=rs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=rs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=$i(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return it("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},jp=0,Ms=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sc(r[o].image)):s.push(Sc(r[o]))}else s=Sc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Sc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(it("Texture: Unable to serialize Texture."),{})}var Kp=0,Tc=new F,Gn=class n extends Fi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Di,r=Di,s=zn,o=Xr,a=Ei,l=Hn,c=n.DEFAULT_ANISOTROPY,u=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Kp++}),this.uuid=Us(),this.name="",this.source=new Ms(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Tc).x}get height(){return this.source.getSize(Tc).y}get depth(){return this.source.getSize(Tc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){it(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nn:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case Ba:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nn:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case Ba:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=gu;Gn.DEFAULT_ANISOTROPY=1;var $t=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],d=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,_=(d+1)/2,w=(g+1)/2,b=(u+f)/4,v=(h+x)/4,M=(p+m)/4;return S>_&&S>w?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=b/i,s=v/i):_>w?_<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(_),i=b/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=v/s,r=M/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(h-x)/y,this.z=(f-u)/y,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Va=class extends Fi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Gn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:zn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ms(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends Va{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},co=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jt,this.minFilter=jt,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Et=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,h,f,d,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,d,p,x,m)}set(e,t,i,r,s,o,a,l,c,u,h,f,d,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=f,g[3]=d,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ss.setFromMatrixColumn(e,0).length(),s=1/ss.setFromMatrixColumn(e,1).length(),o=1/ss.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=d+p*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=p+d*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f+x*a,t[4]=p*a-d,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=d*a-p,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,d=l*h,p=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=p+d*a,t[1]=d+p*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,d=o*h,p=a*u,x=a*h;t[0]=l*u,t[4]=p*c-d,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=d*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=p*h+d,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*h+p,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,d=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=d*h-p,t[2]=p*h-d,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qp,e,em)}lookAt(e,t,i){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),lr.crossVectors(i,Zn),lr.lengthSq()===0&&(Math.abs(i.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),lr.crossVectors(i,Zn)),lr.normalize(),Qo.crossVectors(Zn,lr),r[0]=lr.x,r[4]=Qo.x,r[8]=Zn.x,r[1]=lr.y,r[5]=Qo.y,r[9]=Zn.y,r[2]=lr.z,r[6]=Qo.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],d=i[13],p=i[2],x=i[6],m=i[10],g=i[14],y=i[3],S=i[7],_=i[11],w=i[15],b=r[0],v=r[4],M=r[8],R=r[12],A=r[1],T=r[5],P=r[9],C=r[13],N=r[2],I=r[6],U=r[10],O=r[14],k=r[3],G=r[7],W=r[11],te=r[15];return s[0]=o*b+a*A+l*N+c*k,s[4]=o*v+a*T+l*I+c*G,s[8]=o*M+a*P+l*U+c*W,s[12]=o*R+a*C+l*O+c*te,s[1]=u*b+h*A+f*N+d*k,s[5]=u*v+h*T+f*I+d*G,s[9]=u*M+h*P+f*U+d*W,s[13]=u*R+h*C+f*O+d*te,s[2]=p*b+x*A+m*N+g*k,s[6]=p*v+x*T+m*I+g*G,s[10]=p*M+x*P+m*U+g*W,s[14]=p*R+x*C+m*O+g*te,s[3]=y*b+S*A+_*N+w*k,s[7]=y*v+S*T+_*I+w*G,s[11]=y*M+S*P+_*U+w*W,s[15]=y*R+S*C+_*O+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],d=e[14],p=e[3],x=e[7],m=e[11],g=e[15],y=l*d-c*f,S=a*d-c*h,_=a*f-l*h,w=o*d-c*u,b=o*f-l*u,v=o*h-a*u;return t*(x*y-m*S+g*_)-i*(p*y-m*w+g*b)+r*(p*S-x*w+g*v)-s*(p*_-x*b+m*v)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],d=e[11],p=e[12],x=e[13],m=e[14],g=e[15],y=t*a-i*o,S=t*l-r*o,_=t*c-s*o,w=i*l-r*a,b=i*c-s*a,v=r*c-s*l,M=u*x-h*p,R=u*m-f*p,A=u*g-d*p,T=h*m-f*x,P=h*g-d*x,C=f*g-d*m,N=y*C-S*P+_*T+w*A-b*R+v*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/N;return e[0]=(a*C-l*P+c*T)*I,e[1]=(r*P-i*C-s*T)*I,e[2]=(x*v-m*b+g*w)*I,e[3]=(f*b-h*v-d*w)*I,e[4]=(l*A-o*C-c*R)*I,e[5]=(t*C-r*A+s*R)*I,e[6]=(m*_-p*v-g*S)*I,e[7]=(u*v-f*_+d*S)*I,e[8]=(o*P-a*A+c*M)*I,e[9]=(i*A-t*P-s*M)*I,e[10]=(p*b-x*_+g*y)*I,e[11]=(h*_-u*b-d*y)*I,e[12]=(a*R-o*T-l*M)*I,e[13]=(t*T-i*R+r*M)*I,e[14]=(x*S-p*w-m*y)*I,e[15]=(u*w-h*S+f*y)*I,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,d=s*u,p=s*h,x=o*u,m=o*h,g=a*h,y=l*c,S=l*u,_=l*h,w=i.x,b=i.y,v=i.z;return r[0]=(1-(x+g))*w,r[1]=(d+_)*w,r[2]=(p-S)*w,r[3]=0,r[4]=(d-_)*b,r[5]=(1-(f+g))*b,r[6]=(m+y)*b,r[7]=0,r[8]=(p+S)*v,r[9]=(m-y)*v,r[10]=(1-(f+x))*v,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ss.set(r[0],r[1],r[2]).length(),a=ss.set(r[4],r[5],r[6]).length(),l=ss.set(r[8],r[9],r[10]).length();s<0&&(o=-o),_i.copy(this);let c=1/o,u=1/a,h=1/l;return _i.elements[0]*=c,_i.elements[1]*=c,_i.elements[2]*=c,_i.elements[4]*=u,_i.elements[5]*=u,_i.elements[6]*=u,_i.elements[8]*=h,_i.elements[9]*=h,_i.elements[10]*=h,t.setFromRotationMatrix(_i),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=li,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),d=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===li)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===_s)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=li,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),d=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===li)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===_s)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ss=new F,_i=new Et,Qp=new F(0,0,0),em=new F(1,1,1),lr=new F,Qo=new F,Zn=new F,Uh=new Et,Fh=new ui,Oi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(xt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:it("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Fh.setFromEuler(this),this.setFromQuaternion(Fh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Oi.DEFAULT_ORDER="XYZ";var uo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tm=0,Oh=new F,os=new ui,Wi=new Et,ea=new F,Js=new F,nm=new F,im=new ui,Bh=new F(1,0,0),zh=new F(0,1,0),Gh=new F(0,0,1),kh={type:"added"},rm={type:"removed"},as={type:"childadded",child:null},wc={type:"childremoved",child:null},Ac=!0,Ec=!0,Kt=class n extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Oi,i=new ui,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Et},normalMatrix:{value:new ut}}),this.matrix=new Et,this.matrixWorld=new Et,this.matrixAutoUpdate=Ac,this.matrixWorldAutoUpdate=Ec,this.matrixWorldNeedsUpdate=!1,this.layers=new uo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.multiply(os),this}rotateOnWorldAxis(e,t){return os.setFromAxisAngle(e,t),this.quaternion.premultiply(os),this}rotateX(e){return this.rotateOnAxis(Bh,e)}rotateY(e){return this.rotateOnAxis(zh,e)}rotateZ(e){return this.rotateOnAxis(Gh,e)}translateOnAxis(e,t){return Oh.copy(e).applyQuaternion(this.quaternion),this.position.add(Oh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Bh,e)}translateY(e){return this.translateOnAxis(zh,e)}translateZ(e){return this.translateOnAxis(Gh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ea.copy(e):ea.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Js,ea,this.up):Wi.lookAt(ea,Js,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),os.setFromRotationMatrix(Wi),this.quaternion.premultiply(os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),as.child=e,this.dispatchEvent(as),as.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rm),wc.child=e,this.dispatchEvent(wc),wc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,e,nm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Js,im,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),d=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ec=e}};Kt.DEFAULT_UP=new F(0,1,0);var J=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},Ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new J;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Qf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bi={h:0,s:0,l:0},Cr={h:0,s:0,l:0};function Cc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var xe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Pt.workingColorSpace){if(e=Yp(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Cc(o,s,e+1/3),this.g=Cc(o,s,e),this.b=Cc(o,s,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Dt){function i(s){s!==void 0&&parseFloat(s)<1&&it("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:it("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);it("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let i=Qf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):it("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=vs(e.r),this.g=vs(e.g),this.b=vs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Pt.workingToColorSpace(In.copy(this),e),Math.round(xt(In.r*255,0,255))*65536+Math.round(xt(In.g*255,0,255))*256+Math.round(xt(In.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(In.copy(this),t);let i=In.r,r=In.g,s=In.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=Dt){Pt.workingToColorSpace(In.copy(this),e);let t=In.r,i=In.g,r=In.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(bi),this.setHSL(bi.h+e,bi.s+t,bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bi),e.getHSL(Cr),bi.s===0&&(bi.h=Cr.h),Cr.s===0&&(Cr.h=bi.h);let i=_c(bi.h,Cr.h,t),r=_c(bi.s,Cr.s,t),s=_c(bi.l,Cr.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},In=new xe;xe.NAMES=Qf;var Ts=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new xe(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var fr=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Oi,this.environmentIntensity=1,this.environmentRotation=new Oi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Mi=new F,Xi=new F,Rc=new F,qi=new F,ls=new F,cs=new F,Vh=new F,Pc=new F,Ic=new F,Lc=new F,Dc=new $t,Nc=new $t,Uc=new $t,ho=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Mi.subVectors(e,t),r.cross(Mi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Mi.subVectors(r,t),Xi.subVectors(i,t),Rc.subVectors(e,t);let o=Mi.dot(Mi),a=Mi.dot(Xi),l=Mi.dot(Rc),c=Xi.dot(Xi),u=Xi.dot(Rc),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,d=(c*l-a*u)*f,p=(o*u-a*l)*f;return s.set(1-d-p,p,d)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qi)===null?!1:qi.x>=0&&qi.y>=0&&qi.x+qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qi.x),l.addScaledVector(o,qi.y),l.addScaledVector(a,qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Dc.setScalar(0),Nc.setScalar(0),Uc.setScalar(0),Dc.fromBufferAttribute(e,t),Nc.fromBufferAttribute(e,i),Uc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Dc,s.x),o.addScaledVector(Nc,s.y),o.addScaledVector(Uc,s.z),o}static isFrontFacing(e,t,i,r){return Mi.subVectors(i,t),Xi.subVectors(e,t),Mi.cross(Xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Mi.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),Mi.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;ls.subVectors(r,i),cs.subVectors(s,i),Pc.subVectors(e,i);let l=ls.dot(Pc),c=cs.dot(Pc);if(l<=0&&c<=0)return t.copy(i);Ic.subVectors(e,r);let u=ls.dot(Ic),h=cs.dot(Ic);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(ls,o);Lc.subVectors(e,s);let d=ls.dot(Lc),p=cs.dot(Lc);if(p>=0&&d<=p)return t.copy(s);let x=d*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(cs,a);let m=u*p-d*h;if(m<=0&&h-u>=0&&d-p>=0)return Vh.subVectors(s,r),a=(h-u)/(h-u+(d-p)),t.copy(r).addScaledVector(Vh,a);let g=1/(m+x+f);return o=x*g,a=f*g,t.copy(i).addScaledVector(ls,o).addScaledVector(cs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ta.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ta.copy(i.boundingBox)),ta.applyMatrix4(e.matrixWorld),this.union(ta)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),na.subVectors(this.max,js),us.subVectors(e.a,js),hs.subVectors(e.b,js),fs.subVectors(e.c,js),!Fc(om,us,hs,fs,na)))return!1;cr.subVectors(hs,us),ur.subVectors(fs,hs),Rr.subVectors(us,fs);let t=[0,-cr.z,cr.y,0,-ur.z,ur.y,0,-Rr.z,Rr.y,cr.z,0,-cr.x,ur.z,0,-ur.x,Rr.z,0,-Rr.x,-cr.y,cr.x,0,-ur.y,ur.x,0,-Rr.y,Rr.x,0];return Fc(t,us,hs,fs,na)?(ia.crossVectors(cr,ur),t=[ia.x,ia.y,ia.z],Fc(t,us,hs,fs,na)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yi=[new F,new F,new F,new F,new F,new F,new F,new F],Si=new F,ta=new hi,us=new F,hs=new F,fs=new F,cr=new F,ur=new F,Rr=new F,js=new F,na=new F,ia=new F,Pr=new F,om=[1,0,0,0,1,0,0,0,1];function Fc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Pr.fromArray(n,s);let a=r.x*Math.abs(Pr.x)+r.y*Math.abs(Pr.y)+r.z*Math.abs(Pr.z),l=e.dot(Pr),c=t.dot(Pr),u=i.dot(Pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var yn=new F,ra=new se,am=0,Dn=class extends Fi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:am++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=Wn,this.version=0,this._normalizationScale=e!==void 0?Ru(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):$p(e,this.array)}};var Nr=class extends Dn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Ur=class extends Dn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ye=class extends Dn{constructor(e,t,i){super(new Float32Array(e),t,i)}},lm=new hi,Ks=new F,Oc=new F,Ji=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):lm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ks.subVectors(e,this.center);let t=Ks.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ks,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ks.copy(e.center).add(Oc)),this.expandByPoint(Ks.copy(e.center).sub(Oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cm=0,ai=new Et,Bc=new Kt,ds=new F,$n=new hi,Qs=new hi,Ii=new F,sa=new F,oa=new F,Bt=class n extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wp(e)?Ur:Nr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ut().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,i){return ai.makeTranslation(e,t,i),this.applyMatrix4(ai),this}scale(e,t,i){return ai.makeScale(e,t,i),this.applyMatrix4(ai),this}lookAt(e){return Bc.lookAt(e),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&it("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(sa.addVectors(this.boundingBox.min,$n.min),oa.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(sa),this.boundingBox.expandByPoint(oa)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Qs.setFromBufferAttribute(a),this.morphTargetsRelative?(sa.addVectors($n.min,Qs.min),oa.addVectors($n.max,Qs.max),$n.expandByPoint(sa),$n.expandByPoint(oa)):($n.expandByPoint(Qs.min),$n.expandByPoint(Qs.max))}$n.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Ii.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ii));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Ii.fromBufferAttribute(a,c),l&&(ds.fromBufferAttribute(e,c),Ii.add(ds)),r=Math.max(r,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Dn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;let u=new F,h=new F,f=new F,d=new se,p=new se,x=new se,m=new F,g=new F;function y(R,A,T){c[R]=c[A]=c[T]=1,u.fromBufferAttribute(i,R),h.fromBufferAttribute(i,A),f.fromBufferAttribute(i,T),d.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,T),h.sub(u),f.sub(u),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(m.copy(h).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(P),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),a[R].add(m),a[A].add(m),a[T].add(m),l[R].add(g),l[A].add(g),l[T].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let R=0,A=S.length;R<A;++R){let T=S[R],P=T.start,C=T.count;for(let N=P,I=Math.min(e.count,P+C);N<I;N+=3)y(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let _=new F,w=new F,b=new F,v=new F;function M(R){b.fromBufferAttribute(r,R),v.copy(b);let A=a[R];_.copy(A),_.sub(b.multiplyScalar(b.dot(A))).normalize(),_.lengthSq()===0&&(Math.abs(v.x)<.9?_.set(1,0,0):_.set(0,1,0),_.crossVectors(v,_).normalize()),w.crossVectors(v,A);let P=w.dot(l[R])<0?-1:1;o.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Dn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(e)for(let f=0,d=e.count;f<d;f+=3){let p=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),d=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?d=l[x]*a.data.stride+a.offset:d=l[x]*u;for(let g=0;g<u;g++)f[p++]=c[d++]}return new Dn(f,u,h)}if(this.index===null)return it("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],d=e(f,i);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let d=c[h];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var zc=new F,um=new F,hm=new ut,Ti=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=zc.subVectors(i,t).cross(um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(zc),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||hm.getNormalMatrix(e),r=this.coplanarPoint(zc).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},fm=0,wi=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=Ls,this.side=yr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=lu,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new xe(0,0,0),this.blendAlpha=0,this.depthFunc=ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){it(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){it(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ti().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new se().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new se().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zi=new F,Gc=new F,aa=new F,la=new F,fo=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gc.copy(e).add(t).multiplyScalar(.5),aa.copy(t).sub(e).normalize(),la.copy(this.origin).sub(Gc);let s=e.distanceTo(t)*.5,o=-this.direction.dot(aa),a=la.dot(this.direction),l=-la.dot(aa),c=la.lengthSq(),u=Math.abs(1-o*o),h,f,d,p;if(u>0)if(h=o*l-a,f=o*a-l,p=s*u,h>=0)if(f>=-p)if(f<=p){let x=1/u;h*=x,f*=x,d=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),d=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),d=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),d=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Gc).addScaledVector(aa,f),d}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let i=Zi.dot(this.direction),r=Zi.dot(Zi)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,h=e.x-o.x,f=e.y-o.y,d=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,y=i.y-o.y,S=i.z-o.z,_=Math.abs(l),w=Math.abs(c),b=Math.abs(u),v,M,R,A,T,P,C,N,I,U,O,k;if(_>=w&&_>=b?(R=l,P=h,I=p,k=g,l>=0?(v=c,M=u,A=f,T=d,C=x,N=m,U=y,O=S):(v=u,M=c,A=d,T=f,C=m,N=x,U=S,O=y)):w>=b?(R=c,P=f,I=x,k=y,c>=0?(v=u,M=l,A=d,T=h,C=m,N=p,U=S,O=g):(v=l,M=u,A=h,T=d,C=p,N=m,U=g,O=S)):(R=u,P=d,I=m,k=S,u>=0?(v=l,M=c,A=h,T=f,C=p,N=x,U=g,O=y):(v=c,M=l,A=f,T=h,C=x,N=p,U=y,O=g)),R===0)return null;let G=v/R,W=M/R,te=1/R,de=A-G*P,Te=T-W*P,j=C-G*I,he=N-W*I,Re=U-G*k,we=O-W*k,fe=Re*he-we*j,Ze=de*we-Te*Re,Ot=j*Te-he*de;if(r){if(fe<0||Ze<0||Ot<0)return null}else if((fe<0||Ze<0||Ot<0)&&(fe>0||Ze>0||Ot>0))return null;let Pe=fe+Ze+Ot;if(Pe===0)return null;let et=te*(fe*P+Ze*I+Ot*k);return(Pe>0?et<0:et>0)?null:this.at(et/Pe,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hh=new Et,Ir=new fo,ca=new Ji,Wh=new F,ua=new F,ha=new F,fa=new F,Xh=new F,qh=new F,Yh=new F,da=new se,pa=new se,ma=new se,kc=new $t,ga=new $t,Zh=new F,xa=new F,Ve=class extends Kt{constructor(e=new Bt,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,u=o.length;c<u;c++){let h=l[c];h!==0&&(kc.fromBufferAttribute(o[c],t),a?ga.addScaledVector(kc,h):ga.addScaledVector(kc.sub(i),h))}i.add(ga)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(s),Ir.copy(e.ray).recast(e.near),!(ca.containsPoint(Ir.origin)===!1&&(Ir.intersectSphere(ca,Wh)===null||Ir.origin.distanceToSquared(Wh)>(e.far-e.near)**2))&&(Hh.copy(s).invert(),Ir.copy(e.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&Ir.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ir)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=S;_<w;_+=3){let b=a.getX(_),v=a.getX(_+1),M=a.getX(_+2);r=va(this,g,e,i,c,u,h,b,v,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(a.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=a.getX(m),S=a.getX(m+1),_=a.getX(m+2);r=va(this,o,e,i,c,u,h,y,S,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=f.length;p<x;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=y,w=S;_<w;_+=3){let b=_,v=_+1,M=_+2;r=va(this,g,e,i,c,u,h,b,v,M),r&&(r.faceIndex=Math.floor(_/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=p,g=x;m<g;m+=3){let y=m,S=m+1,_=m+2;r=va(this,o,e,i,c,u,h,y,S,_),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function dm(n,e,t,i,r,s,o,a){let l;if(e.side===xn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===yr,a),l===null)return null;xa.copy(a),xa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(xa);return c<t.near||c>t.far?null:{distance:c,point:xa.clone(),object:n}}function va(n,e,t,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,ua),n.getVertexAttribute("position",l,ha),n.getVertexAttribute("position",c,fa);let u=dm(n,e,t,i,ua,ha,fa,Zh);if(u){let h=new F;ho.getBarycoord(Zh,ua,ha,fa,h),r&&(n.getVertexAttribute("uv",a,da),n.getVertexAttribute("uv",l,pa),n.getVertexAttribute("uv",c,ma),u.uv=new se().addScaledVector(da,h.x).addScaledVector(pa,h.y).addScaledVector(ma,h.z)),s&&(n.getVertexAttribute("uv1",a,da),n.getVertexAttribute("uv1",l,pa),n.getVertexAttribute("uv1",c,ma),u.uv1=new se().addScaledVector(da,h.x).addScaledVector(pa,h.y).addScaledVector(ma,h.z)),o&&(n.getVertexAttribute("normal",a,Xh),n.getVertexAttribute("normal",l,qh),n.getVertexAttribute("normal",c,Yh),u.normal=new F().addScaledVector(Xh,h.x).addScaledVector(qh,h.y).addScaledVector(Yh,h.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new F,materialIndex:0};ho.getNormal(ua,ha,fa,f.normal),u.face=f,u.barycoord=h}return u}var Fr=class extends Gn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=jt,u=jt,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends Dn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ps=new Et,$h=new Et,ya=[],Jh=new hi,pm=new Et,eo=new Ve,to=new Ji,Un=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,pm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),Jh.copy(e.boundingBox).applyMatrix4(ps),this.boundingBox.union(Jh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ps),to.copy(e.boundingSphere).applyMatrix4(ps),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(i),e.ray.intersectsSphere(to)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ps),$h.multiplyMatrices(i,ps),eo.matrixWorld=$h,eo.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=s,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Fr(new Float32Array(r*this.count),r,this.count,yl,Wn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Lr=new Ji,mm=new se(.5,.5),_a=new F,dr=class{constructor(e=new Ti,t=new Ti,i=new Ti,r=new Ti,s=new Ti,o=new Ti){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=li,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],d=s[7],p=s[8],x=s[9],m=s[10],g=s[11],y=s[12],S=s[13],_=s[14],w=s[15];if(r[0].setComponents(c-o,d-u,g-p,w-y).normalize(),r[1].setComponents(c+o,d+u,g+p,w+y).normalize(),r[2].setComponents(c+a,d+h,g+x,w+S).normalize(),r[3].setComponents(c-a,d-h,g-x,w-S).normalize(),i)r[4].setComponents(l,f,m,_).normalize(),r[5].setComponents(c-l,d-f,g-m,w-_).normalize();else if(r[4].setComponents(c-l,d-f,g-m,w-_).normalize(),t===li)r[5].setComponents(c+l,d+f,g+m,w+_).normalize();else if(t===_s)r[5].setComponents(l,f,m,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Lr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Lr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Lr)}intersectsSprite(e){Lr.center.set(0,0,0);let t=mm.distanceTo(e.center);return Lr.radius=.7071067811865476+t,Lr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Lr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(_a.x=r.normal.x>0?e.max.x:e.min.x,_a.y=r.normal.y>0?e.max.y:e.min.y,_a.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new Et,Wa=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];jh.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new dr),i[r].setFromProjectionMatrix(jh,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new dr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var po=class extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new xe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Xa=new F,qa=new F,Kh=new Et,no=new fo,ba=new Ji,Vc=new F,Qh=new F,Ya=class extends Kt{constructor(e=new Bt,t=new po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Xa.fromBufferAttribute(t,r-1),qa.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Xa.distanceTo(qa);e.setAttribute("lineDistance",new Ye(i,1))}else it("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(r),ba.radius+=s,e.ray.intersectsSphere(ba)===!1)return;Kh.copy(r).invert(),no.copy(e.ray).applyMatrix4(Kh);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=u.getX(x),y=u.getX(x+1),S=Ma(this,e,no,l,g,y,x);S&&t.push(S)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(d),g=Ma(this,e,no,l,x,m,p-1);g&&t.push(g)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,m=p-1;x<m;x+=c){let g=Ma(this,e,no,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Ma(this,e,no,l,p-1,d,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ma(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Xa.fromBufferAttribute(a,r),qa.fromBufferAttribute(a,s),t.distanceSqToSegment(Xa,qa,Vc,Qh)>i)return;Vc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Vc);if(!(c<e.near||c>e.far))return{distance:c,point:Qh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var ef=new F,tf=new F,Za=class extends Ya{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)ef.fromBufferAttribute(t,r),tf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+ef.distanceTo(tf);e.setAttribute("lineDistance",new Ye(i,1))}else it("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var mo=class extends Gn{constructor(e=[],t=Ki,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dn=class extends Gn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends Gn{constructor(e,t,i=Kn,r,s,o,a=jt,l=jt,c,u=Ui,h=1){if(u!==Ui&&u!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ms(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},go=class extends Ai{constructor(e,t=Kn,i=Ki,r,s,o=jt,a=jt,l,c=Ui){let u={width:e,height:e,depth:1},h=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},xo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pt=class n extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,d=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2));function p(x,m,g,y,S,_,w,b,v,M,R){let A=_/v,T=w/M,P=_/2,C=w/2,N=b/2,I=v+1,U=M+1,O=0,k=0,G=new F;for(let W=0;W<U;W++){let te=W*T-C;for(let de=0;de<I;de++){let Te=de*A-P;G[x]=Te*y,G[m]=te*S,G[g]=N,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=b>0?1:-1,u.push(G.x,G.y,G.z),h.push(de/v),h.push(1-W/M),O+=1}}for(let W=0;W<M;W++)for(let te=0;te<v;te++){let de=f+te+I*W,Te=f+te+I*(W+1),j=f+(te+1)+I*(W+1),he=f+(te+1)+I*W;l.push(de,Te,he),l.push(Te,j,he),k+=6}a.addGroup(d,k,R),d+=k,f+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ft=class n extends Bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,h=Math.PI/2*e,f=t,d=2*h+f,p=i*2+s,x=r+1,m=new F,g=new F;for(let y=0;y<=p;y++){let S=0,_=0,w=0,b=0;if(y<=i){let R=y/i,A=R*Math.PI/2;_=-u-e*Math.cos(A),w=e*Math.sin(A),b=-e*Math.cos(A),S=R*h}else if(y<=i+s){let R=(y-i)/s;_=-u+R*t,w=e,b=0,S=h+R*f}else{let R=(y-i-s)/i,A=R*Math.PI/2;_=u+e*Math.sin(A),w=e*Math.cos(A),b=e*Math.sin(A),S=h+f+R*h}let v=Math.max(0,Math.min(1,S/d)),M=0;y===0?M=-.5/r:y===p&&(M=.5/r);for(let R=0;R<=r;R++){let A=R/r,T=A*Math.PI*2,P=Math.sin(T),C=Math.cos(T);g.x=-w*C,g.y=_,g.z=w*P,a.push(g.x,g.y,g.z),m.set(-w*C,b,w*P),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,v)}if(y>0){let R=(y-1)*x;for(let A=0;A<r;A++){let T=R+A,P=R+A+1,C=y*x+A,N=y*x+A+1;o.push(T,P,C),o.push(P,N,C)}}}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},fi=class n extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new F,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){let d=i+h/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[f]/e+1)/2,u.y=(o[f+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ye=class n extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],d=[],p=0,x=[],m=i/2,g=0;y(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(u),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function y(){let _=new F,w=new F,b=0,v=(t-e)/i;for(let M=0;M<=s;M++){let R=[],A=M/s,T=A*(t-e)+e;for(let P=0;P<=r;P++){let C=P/r,N=C*l+a,I=Math.sin(N),U=Math.cos(N);w.x=T*I,w.y=-A*i+m,w.z=T*U,h.push(w.x,w.y,w.z),_.set(I,v,U).normalize(),f.push(_.x,_.y,_.z),d.push(C,1-A),R.push(p++)}x.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){let A=x[R][M],T=x[R+1][M],P=x[R+1][M+1],C=x[R][M+1];(e>0||R!==0)&&(u.push(A,T,C),b+=3),(t>0||R!==s-1)&&(u.push(T,P,C),b+=3)}c.addGroup(g,b,0),g+=b}function S(_){let w=p,b=new se,v=new F,M=0,R=_===!0?e:t,A=_===!0?1:-1;for(let P=1;P<=r;P++)h.push(0,m*A,0),f.push(0,A,0),d.push(.5,.5),p++;let T=p;for(let P=0;P<=r;P++){let N=P/r*l+a,I=Math.cos(N),U=Math.sin(N);v.x=R*U,v.y=m*A,v.z=R*I,h.push(v.x,v.y,v.z),f.push(0,A,0),b.x=I*.5+.5,b.y=U*.5*A+.5,d.push(b.x,b.y),p++}for(let P=0;P<r;P++){let C=w+P,N=T+P;_===!0?u.push(N,N+1,C):u.push(N+1,N,C),M+=3}c.addGroup(g,M,_===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},mt=class n extends ye{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},vo=class n extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ye(s,3)),this.setAttribute("normal",new Ye(s.slice(),3)),this.setAttribute("uv",new Ye(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let S=new F,_=new F,w=new F;for(let b=0;b<t.length;b+=3)d(t[b+0],S),d(t[b+1],_),d(t[b+2],w),l(S,_,w,y)}function l(y,S,_,w){let b=w+1,v=[];for(let M=0;M<=b;M++){v[M]=[];let R=y.clone().lerp(_,M/b),A=S.clone().lerp(_,M/b),T=b-M;for(let P=0;P<=T;P++)P===0&&M===b?v[M][P]=R:v[M][P]=R.clone().lerp(A,P/T)}for(let M=0;M<b;M++)for(let R=0;R<2*(b-M)-1;R++){let A=Math.floor(R/2);R%2===0?(f(v[M][A+1]),f(v[M+1][A]),f(v[M][A])):(f(v[M][A+1]),f(v[M+1][A+1]),f(v[M+1][A]))}}function c(y){let S=new F;for(let _=0;_<s.length;_+=3)S.x=s[_+0],S.y=s[_+1],S.z=s[_+2],S.normalize().multiplyScalar(y),s[_+0]=S.x,s[_+1]=S.y,s[_+2]=S.z}function u(){let y=new F;for(let S=0;S<s.length;S+=3){y.x=s[S+0],y.y=s[S+1],y.z=s[S+2];let _=m(y)/2/Math.PI+.5,w=g(y)/Math.PI+.5;o.push(_,1-w)}p(),h()}function h(){for(let y=0;y<o.length;y+=6){let S=o[y+0],_=o[y+2],w=o[y+4],b=Math.max(S,_,w),v=Math.min(S,_,w);b>.9&&v<.1&&(S<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function f(y){s.push(y.x,y.y,y.z)}function d(y,S){let _=y*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function p(){let y=new F,S=new F,_=new F,w=new F,b=new se,v=new se,M=new se;for(let R=0,A=0;R<s.length;R+=9,A+=6){y.set(s[R+0],s[R+1],s[R+2]),S.set(s[R+3],s[R+4],s[R+5]),_.set(s[R+6],s[R+7],s[R+8]),b.set(o[A+0],o[A+1]),v.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),w.copy(y).add(S).add(_).divideScalar(3);let T=m(w);x(b,A+0,y,T),x(v,A+2,S,T),x(M,A+4,_,T)}}function x(y,S,_,w){w<0&&y.x===1&&(o[S]=y.x-1),_.x===0&&_.z===0&&(o[S]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},Or=class n extends vo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var Jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){it("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],f=i[r+1]-u,d=(o-u)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new se:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,l=new Et;for(let d=0;d<=e;d++){let p=d/e;r[d]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,p))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(xt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],d*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Jn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new se){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*u-d*h+this.aX,c=f*h+d*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$a=class extends As{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Pu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,h){let f=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+h)+(l-a)/h;f*=u,d*=u,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var nf=new F,rf=new F,Hc=new Pu,Wc=new Pu,Xc=new Pu,ln=class extends Jn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(rf.subVectors(r[0],r[1]).add(r[0]),c=rf);let h=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(nf.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=nf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(h),d),x=Math.pow(h.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(u),d);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Hc.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,p,x,m),Wc.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,p,x,m),Xc.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(Hc.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Wc.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),Xc.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Hc.calc(l),Wc.calc(l),Xc.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function sf(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function gm(n,e){let t=1-n;return t*t*e}function xm(n,e){return 2*(1-n)*n*e}function vm(n,e){return n*n*e}function ro(n,e,t,i){return gm(n,e)+xm(n,t)+vm(n,i)}function ym(n,e){let t=1-n;return t*t*t*e}function _m(n,e){let t=1-n;return 3*t*t*n*e}function bm(n,e){return 3*(1-n)*n*n*e}function Mm(n,e){return n*n*n*e}function so(n,e,t,i,r){return ym(n,e)+_m(n,t)+bm(n,i)+Mm(n,r)}var yo=class extends Jn{constructor(e=new se,t=new se,i=new se,r=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new se){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(so(e,r.x,s.x,o.x,a.x),so(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ja=class extends Jn{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(so(e,r.x,s.x,o.x,a.x),so(e,r.y,s.y,o.y,a.y),so(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_o=class extends Jn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=class extends Jn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bo=class extends Jn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ro(e,r.x,s.x,o.x),ro(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ji=class extends Jn{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(ro(e,r.x,s.x,o.x),ro(e,r.y,s.y,o.y),ro(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},di=class extends Jn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],h=r[o>r.length-3?r.length-1:o+2];return i.set(sf(a,l.x,c.x,u.x,h.x),sf(a,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new se().fromArray(r))}return this}},Ka=Object.freeze({__proto__:null,ArcCurve:$a,CatmullRomCurve3:ln,CubicBezierCurve:yo,CubicBezierCurve3:Ja,EllipseCurve:As,LineCurve:_o,LineCurve3:ja,QuadraticBezierCurve:bo,QuadraticBezierCurve3:ji,SplineCurve:di}),Qa=class extends Jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ka[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ka[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Br=class extends Qa{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new _o(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new bo(this.currentPoint.clone(),new se(e,t),new se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new yo(this.currentPoint.clone(),new se(e,t),new se(i,r),new se(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new di(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new As(e,t,i,r,s,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},qt=class extends Br{constructor(e){super(e),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Br().fromJSON(r))}return this}};function Sm(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=ed(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Cm(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,h=l;for(let f=t;f<r;f+=t){let d=n[f],p=n[f+1];d<a&&(a=d),p<l&&(l=p),d>u&&(u=d),p>h&&(h=p)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return Mo(s,o,t,a,l,c,0),o}function ed(n,e,t,i,r){let s;if(r===zm(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=of(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=of(o/i|0,n[o],n[o+1],s);return s&&Es(s,s.next)&&(To(s),s=s.next),s}function zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Es(t,t.next)||an(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Mo(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Dm(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?wm(n,i,r,s):Tm(n)){e.push(l.i,n.i,c.i),To(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Am(zr(n),e),Mo(n,e,t,i,r,s,2)):o===2&&Em(n,e,t,i,r,s):Mo(zr(n),e,t,i,r,s,1);break}}}function Tm(n){let e=n.prev,t=n,i=n.next;if(an(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),d=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=h&&p.y<=d&&io(r,a,s,l,o,c,p.x,p.y)&&an(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function wm(n,e,t,i){let r=n.prev,s=n,o=n.next;if(an(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,d=Math.min(a,l,c),p=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),g=jc(d,p,e,t,i),y=jc(x,m,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=g&&_&&_.z<=y;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&io(a,u,l,h,c,f,S.x,S.y)&&an(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==r&&_!==o&&io(a,u,l,h,c,f,_.x,_.y)&&an(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=g;){if(S.x>=d&&S.x<=x&&S.y>=p&&S.y<=m&&S!==r&&S!==o&&io(a,u,l,h,c,f,S.x,S.y)&&an(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=y;){if(_.x>=d&&_.x<=x&&_.y>=p&&_.y<=m&&_!==r&&_!==o&&io(a,u,l,h,c,f,_.x,_.y)&&an(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Am(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Es(i,r)&&nd(i,t,t.next,r)&&So(i,r)&&So(r,i)&&(e.push(i.i,t.i,r.i),To(t),To(t.next),t=n=r),t=t.next}while(t!==n);return zr(t)}function Em(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Fm(o,a)){let l=id(o,a);o=zr(o,o.next),l=zr(l,l.next),Mo(o,e,t,i,r,s,0),Mo(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Cm(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=ed(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Um(c))}r.sort(Rm);for(let s=0;s<r.length;s++)t=Pm(r[s],t);return t}function Rm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Pm(n,e){let t=Im(n,e);if(!t)return e;let i=id(t,n);return zr(i,i.next),zr(t,t.next)}function Im(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Es(n,t))return t;do{if(Es(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&td(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);So(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&Lm(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function Lm(n,e){return an(n.prev,n,e.prev)<0&&an(e.next,n,n.next)<0}function Dm(n,e,t,i){let r=n;do r.z===0&&(r.z=jc(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Nm(r)}function Nm(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function jc(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Um(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function td(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function io(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&td(n,e,t,i,r,s,o,a)}function Fm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Om(n,e)&&(So(n,e)&&So(e,n)&&Bm(n,e)&&(an(n.prev,n,e.prev)||an(n,e.prev,e))||Es(n,e)&&an(n.prev,n,n.next)>0&&an(e.prev,e,e.next)>0)}function an(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Es(n,e){return n.x===e.x&&n.y===e.y}function nd(n,e,t,i){let r=Ta(an(n,e,t)),s=Ta(an(n,e,i)),o=Ta(an(t,i,n)),a=Ta(an(t,i,e));return!!(r!==s&&o!==a||r===0&&Sa(n,t,e)||s===0&&Sa(n,i,e)||o===0&&Sa(t,n,i)||a===0&&Sa(t,e,i))}function Sa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ta(n){return n>0?1:n<0?-1:0}function Om(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&nd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function So(n,e){return an(n.prev,n,n.next)<0?an(n,e,n.next)>=0&&an(n,n.prev,e)>=0:an(n,e,n.prev)<0||an(n,n.next,e)<0}function Bm(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function id(n,e){let t=Kc(n.i,n.x,n.y),i=Kc(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function of(n,e,t,i){let r=Kc(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Kc(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zm(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Qc=class{static triangulate(e,t,i=2){return Sm(e,t,i)}},Ni=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];af(e),lf(i,e);let o=e.length;t.forEach(af);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,lf(i,t[l]);let a=Qc.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function af(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function lf(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Vn=class n extends Bt{constructor(e=new qt([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Gm,S,_=!1,w,b,v,M;if(g){S=g.getSpacedPoints(u),_=!0,f=!1;let le=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(u,le),b=new F,v=new F,M=new F}f||(m=0,d=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,T=R.holes;!Ni.isClockWise(A)&&(A=A.reverse());for(let le=0,Ee=T.length;le<Ee;le++){let be=T[le];Ni.isClockWise(be)&&(T[le]=be.reverse())}function C(le){let be=10000000000000001e-36,ze=le[0];for(let Se=1;Se<=le.length;Se++){let ct=Se%le.length,qe=le[ct],ht=qe.x-ze.x,_t=qe.y-ze.y,At=ht*ht+_t*_t,X=Math.max(Math.abs(qe.x),Math.abs(qe.y),Math.abs(ze.x),Math.abs(ze.y)),hn=be*X*X;if(At<=hn){le.splice(ct,1),Se--;continue}ze=qe}}C(A),T.forEach(C);let N=T.length,I=A;for(let le=0;le<N;le++){let Ee=T[le];A=A.concat(Ee)}function U(le,Ee,be){return Ee||st("ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector(Ee,be)}let O=A.length;function k(le,Ee,be){let ze,Se,ct,qe=le.x-Ee.x,ht=le.y-Ee.y,_t=be.x-le.x,At=be.y-le.y,X=qe*qe+ht*ht,hn=qe*At-ht*_t;if(Math.abs(hn)>Number.EPSILON){let ft=Math.sqrt(X),kt=Math.sqrt(_t*_t+At*At),Ae=Ee.x-ht/ft,Qt=Ee.y+qe/ft,Ke=be.x-At/kt,rt=be.y+_t/kt,B=((Ke-Ae)*At-(rt-Qt)*_t)/(qe*At-ht*_t);ze=Ae+qe*B-le.x,Se=Qt+ht*B-le.y;let E=ze*ze+Se*Se;if(E<=2)return new se(ze,Se);ct=Math.sqrt(E/2)}else{let ft=!1;qe>Number.EPSILON?_t>Number.EPSILON&&(ft=!0):qe<-Number.EPSILON?_t<-Number.EPSILON&&(ft=!0):Math.sign(ht)===Math.sign(At)&&(ft=!0),ft?(ze=-ht,Se=qe,ct=Math.sqrt(X)):(ze=qe,Se=ht,ct=Math.sqrt(X/2))}return new se(ze/ct,Se/ct)}let G=[];for(let le=0,Ee=I.length,be=Ee-1,ze=le+1;le<Ee;le++,be++,ze++)be===Ee&&(be=0),ze===Ee&&(ze=0),G[le]=k(I[le],I[be],I[ze]);let W=[],te,de=G.concat();for(let le=0,Ee=N;le<Ee;le++){let be=T[le];te=[];for(let ze=0,Se=be.length,ct=Se-1,qe=ze+1;ze<Se;ze++,ct++,qe++)ct===Se&&(ct=0),qe===Se&&(qe=0),te[ze]=k(be[ze],be[ct],be[qe]);W.push(te),de=de.concat(te)}let Te;if(m===0)Te=Ni.triangulateShape(I,T);else{let le=[],Ee=[];for(let be=0;be<m;be++){let ze=be/m,Se=d*Math.cos(ze*Math.PI/2),ct=p*Math.sin(ze*Math.PI/2)+x;for(let qe=0,ht=I.length;qe<ht;qe++){let _t=U(I[qe],G[qe],ct);Ze(_t.x,_t.y,-Se),ze===0&&le.push(_t)}for(let qe=0,ht=N;qe<ht;qe++){let _t=T[qe];te=W[qe];let At=[];for(let X=0,hn=_t.length;X<hn;X++){let ft=U(_t[X],te[X],ct);Ze(ft.x,ft.y,-Se),ze===0&&At.push(ft)}ze===0&&Ee.push(At)}}Te=Ni.triangulateShape(le,Ee)}let j=Te.length,he=p+x;for(let le=0;le<O;le++){let Ee=f?U(A[le],de[le],he):A[le];_?(v.copy(w.normals[0]).multiplyScalar(Ee.x),b.copy(w.binormals[0]).multiplyScalar(Ee.y),M.copy(S[0]).add(v).add(b),Ze(M.x,M.y,M.z)):Ze(Ee.x,Ee.y,0)}for(let le=1;le<=u;le++)for(let Ee=0;Ee<O;Ee++){let be=f?U(A[Ee],de[Ee],he):A[Ee];_?(v.copy(w.normals[le]).multiplyScalar(be.x),b.copy(w.binormals[le]).multiplyScalar(be.y),M.copy(S[le]).add(v).add(b),Ze(M.x,M.y,M.z)):Ze(be.x,be.y,h/u*le)}for(let le=m-1;le>=0;le--){let Ee=le/m,be=d*Math.cos(Ee*Math.PI/2),ze=p*Math.sin(Ee*Math.PI/2)+x;for(let Se=0,ct=I.length;Se<ct;Se++){let qe=U(I[Se],G[Se],ze);Ze(qe.x,qe.y,h+be)}for(let Se=0,ct=T.length;Se<ct;Se++){let qe=T[Se];te=W[Se];for(let ht=0,_t=qe.length;ht<_t;ht++){let At=U(qe[ht],te[ht],ze);_?Ze(At.x,At.y+S[u-1].y,S[u-1].x+be):Ze(At.x,At.y,h+be)}}}Re(),we();function Re(){let le=r.length/3;if(f){let Ee=0,be=O*Ee;for(let ze=0;ze<j;ze++){let Se=Te[ze];Ot(Se[2]+be,Se[1]+be,Se[0]+be)}Ee=u+m*2,be=O*Ee;for(let ze=0;ze<j;ze++){let Se=Te[ze];Ot(Se[0]+be,Se[1]+be,Se[2]+be)}}else{for(let Ee=0;Ee<j;Ee++){let be=Te[Ee];Ot(be[2],be[1],be[0])}for(let Ee=0;Ee<j;Ee++){let be=Te[Ee];Ot(be[0]+O*u,be[1]+O*u,be[2]+O*u)}}i.addGroup(le,r.length/3-le,0)}function we(){let le=r.length/3,Ee=0;fe(I,Ee),Ee+=I.length;for(let be=0,ze=T.length;be<ze;be++){let Se=T[be];fe(Se,Ee),Ee+=Se.length}i.addGroup(le,r.length/3-le,1)}function fe(le,Ee){let be=le.length;for(;--be>=0;){let ze=be,Se=be-1;Se<0&&(Se=le.length-1);for(let ct=0,qe=u+m*2;ct<qe;ct++){let ht=O*ct,_t=O*(ct+1),At=Ee+ze+ht,X=Ee+Se+ht,hn=Ee+Se+_t,ft=Ee+ze+_t;Pe(At,X,hn,ft)}}}function Ze(le,Ee,be){l.push(le),l.push(Ee),l.push(be)}function Ot(le,Ee,be){et(le),et(Ee),et(be);let ze=r.length/3,Se=y.generateTopUV(i,r,ze-3,ze-2,ze-1);wt(Se[0]),wt(Se[1]),wt(Se[2])}function Pe(le,Ee,be,ze){et(le),et(Ee),et(ze),et(Ee),et(be),et(ze);let Se=r.length/3,ct=y.generateSideWallUV(i,r,Se-6,Se-3,Se-2,Se-1);wt(ct[0]),wt(ct[1]),wt(ct[3]),wt(ct[1]),wt(ct[2]),wt(ct[3])}function et(le){r.push(l[le*3+0]),r.push(l[le*3+1]),r.push(l[le*3+2])}function wt(le){s.push(le.x),s.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return km(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ka[r.type]().fromJSON(r)),new n(i,e.options)}},Gm={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new se(s,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],d=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(f,1-p),new se(x,1-g)]:[new se(a,1-l),new se(u,1-h),new se(d,1-p),new se(m,1-g)]}};function km(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var nn=class n extends vo{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},zt=class n extends Bt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=xt(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,h=new F,f=new se,d=new F,p=new F,x=new F,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,x.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,d.x=g*1,d.y=-m,d.z=g*0,p.copy(d),d.x+=x.x,d.y+=x.y,d.z+=x.z,d.normalize(),l.push(d.x,d.y,d.z),x.copy(p)}for(let y=0;y<=t;y++){let S=i+y*u*r,_=Math.sin(S),w=Math.cos(S);for(let b=0;b<=e.length-1;b++){h.x=e[b].x*_,h.y=e[b].y,h.z=e[b].x*w,o.push(h.x,h.y,h.z),f.x=y/t,f.y=b/(e.length-1),a.push(f.x,f.y);let v=l[3*b+0]*_,M=l[3*b+1],R=l[3*b+0]*w;c.push(v,M,R)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){let _=S+y*e.length,w=_,b=_+e.length,v=_+e.length+1,M=_+1;s.push(w,b,M),s.push(v,M,b)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var It=class n extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,d=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let y=g*f-o;for(let S=0;S<c;S++){let _=S*h-s;p.push(_,-y,0),x.push(0,0,1),m.push(S/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let S=y+c*g,_=y+c*(g+1),w=y+1+c*(g+1),b=y+1+c*g;d.push(S,_,b),d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pr=class n extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],h=e,f=(t-e)/r,d=new F,p=new se;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;d.x=h*Math.cos(g),d.y=h*Math.sin(g),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/t+1)/2,p.y=(d.y/t+1)/2,u.push(p.x,p.y)}h+=f}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let y=g+m,S=y,_=y+i+1,w=y+i+2,b=y+1;a.push(S,_,b),a.push(_,w,b)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},pi=class n extends Bt{constructor(e=new qt([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(s,3)),this.setAttribute("uv",new Ye(o,2));function c(u){let h=r.length/3,f=u.extractPoints(t),d=f.shape,p=f.holes;Ni.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,g=p.length;m<g;m++){let y=p[m];Ni.isClockWise(y)===!0&&(p[m]=y.reverse())}let x=Ni.triangulateShape(d,p);for(let m=0,g=p.length;m<g;m++){let y=p[m];d=d.concat(y)}for(let m=0,g=d.length;m<g;m++){let y=d[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=x.length;m<g;m++){let y=x[m],S=y[0]+h,_=y[1]+h,w=y[2]+h;i.push(S,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Vm(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Vm(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var ue=class n extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new F,f=new F,d=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let y=[],S=g/i,_=o+S*a,w=e*Math.cos(_),b=Math.sqrt(e*e-w*w),v=0;g===0&&o===0?v=.5/t:g===i&&l===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let R=M/t,A=r+R*s;h.x=-b*Math.cos(A),h.y=w,h.z=b*Math.sin(A),p.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(R+v,1-S),y.push(c++)}u.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let S=u[g][y+1],_=u[g][y],w=u[g+1][y],b=u[g+1][y+1];(g!==0||o>0)&&d.push(S,_,b),(g!==i-1||l<Math.PI)&&d.push(_,w,b)}this.setIndex(d),this.setAttribute("position",new Ye(p,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var He=class n extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],h=[],f=new F,d=new F,p=new F;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=r;g++){let y=g/r*s;d.x=(e+t*Math.cos(m))*Math.cos(y),d.y=(e+t*Math.cos(m))*Math.sin(y),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),p.subVectors(d,f).normalize(),u.push(p.x,p.y,p.z),h.push(g/r),h.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,y=(r+1)*(x-1)+m-1,S=(r+1)*(x-1)+m,_=(r+1)*x+m;l.push(g,y,_),l.push(y,S,_)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var sn=class n extends Bt{constructor(e=new ji(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new se,u=new F,h=[],f=[],d=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(f,3)),this.setAttribute("uv",new Ye(d,2));function x(){for(let S=0;S<t;S++)m(S);m(s===!1?t:0),y(),g()}function m(S){u=e.getPointAt(S/t,u);let _=o.normals[S],w=o.binormals[S];for(let b=0;b<=r;b++){let v=b/r*Math.PI*2,M=Math.sin(v),R=-Math.cos(v);l.x=R*_.x+M*w.x,l.y=R*_.y+M*w.y,l.z=R*_.z+M*w.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,h.push(a.x,a.y,a.z)}}function g(){for(let S=1;S<=t;S++)for(let _=1;_<=r;_++){let w=(r+1)*(S-1)+(_-1),b=(r+1)*S+(_-1),v=(r+1)*S+_,M=(r+1)*(S-1)+_;p.push(w,b,M),p.push(b,v,M)}}function y(){for(let S=0;S<=t;S++)for(let _=0;_<=r;_++)c.x=S/t,c.y=_/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ka[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Yr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(cf(r))r.isRenderTargetTexture?(it("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(cf(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=Yr(n[t]);for(let r in i)e[r]=i[r]}return e}function cf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Hm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Iu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Pt.workingColorSpace}var rd={clone:Yr,merge:Fn},Wm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,kn=class extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wm,this.fragmentShader=Xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Yr(e.uniforms),this.uniformsGroups=Hm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new xe().setHex(r.value);break;case"v2":this.uniforms[i].value=new se().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new $t().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ut().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Et().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},el=class extends kn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new xe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gn=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new xe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new xe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new xe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Cs=class extends wi{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},wo=class extends wi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new xe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ns,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Oi,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},tl=class extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nl=class extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ms(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function wa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var mr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends mr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zc,endingEnd:Zc}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case $c:s=e,a=2*t-i;break;case Jc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $c:o=e,l=2*i-t;break;case Jc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-f*m+2*f*x-f*p,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*p+1,S=(-1-d)*m+(1.5+d)*x+.5*p,_=d*m-d*x;for(let w=0;w!==a;++w)s[w]=g*o[u+w]+y*o[c+w]+S*o[l+w]+_*o[h+w];return s}},rl=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},sl=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ol=class extends mr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,h=this.outTangents;if(!u||!h){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let f=a*2,d=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=d*f+p*2,y=h[g],S=h[g+1],_=e*f+p*2,w=u[_],b=u[_+1],v=Ym(i,t,y,w,r);s[p]=sd(v,x,S,b,m)}return s}};function sd(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function qm(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function Ym(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=sd(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=qm(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var jn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ms(t,this.TimeBufferType),this.values=ms(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ms(e.times,Array),values:ms(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),wa(e.settings)&&(i.settings={inTangents:ms(e.settings.inTangents,Array),outTangents:ms(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new sl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ol(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case oo:t=this.InterpolantFactoryMethodDiscrete;break;case za:t=this.InterpolantFactoryMethodLinear;break;case Ra:t=this.InterpolantFactoryMethodSmooth;break;case Yc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return it("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return oo;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ra;case this.InterpolantFactoryMethodBezier:return Yc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;wa(this.settings)&&(uf(this.settings.inTangents,e),uf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;wa(this.settings)&&(hf(this.settings.inTangents,e),hf(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&qp(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ra,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,d=h+i;for(let p=0;p!==i;++p){let x=t[h+p];if(x!==t[f+p]||x!==t[d+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let d=0;d!==i;++d)t[f+d]=t[h+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,wa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function uf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function hf(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=za;var gr=class extends jn{constructor(e,t,i){super(e,t,i)}};gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=oo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};al.prototype.ValueTypeName="color";var ll=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};ll.prototype.ValueTypeName="number";var cl=class extends mr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)ui.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ao=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new cl(this.times,this.values,this.getValueSize(),e)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var xr=class extends jn{constructor(e,t,i){super(e,t,i)}};xr.prototype.ValueTypeName="string";xr.prototype.ValueBufferType=Array;xr.prototype.DefaultInterpolation=oo;xr.prototype.InterpolantFactoryMethodLinear=void 0;xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends jn{constructor(e,t,i,r){super(e,t,i,r)}};ul.prototype.ValueTypeName="vector";var hl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let d=c[h],p=c[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},od=new hl,fl=class{constructor(e){this.manager=e!==void 0?e:od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=class extends Kt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new xe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Eo=class extends Rs{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new xe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},qc=new Et,ff=new F,df=new F,Co=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.mapType=Hn,this.map=null,this.mapPass=null,this.matrix=new Et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ff.setFromMatrixPosition(e.matrixWorld),t.position.copy(ff),df.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(df),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qc,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===_s||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Aa=new F,Ea=new ui,Li=new F,Ro=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Et,this.projectionMatrix=new Et,this.projectionMatrixInverse=new Et,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Aa,Ea,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,Li.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Aa,Ea,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,Li.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hr=new F,pf=new se,mf=new se,Ln=class extends Ro{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ga*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,t){return this.getViewBounds(e,pf,mf),t.subVectors(mf,pf)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var eu=class extends Co{constructor(){super(new Ln(90,1,.5,500)),this.isPointLightShadow=!0}},Gr=class extends Rs{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new eu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},kr=class extends Ro{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tu=class extends Co{constructor(){super(new kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},vr=class extends Rs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Kt.DEFAULT_UP),this.updateMatrix(),this.target=new Kt,this.shadow=new tu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var gs=-90,xs=1,Ps=class extends Kt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ln(gs,xs,e,t);r.layers=this.layers,this.add(r);let s=new Ln(gs,xs,e,t);s.layers=this.layers,this.add(s);let o=new Ln(gs,xs,e,t);o.layers=this.layers,this.add(o);let a=new Ln(gs,xs,e,t);a.layers=this.layers,this.add(a);let l=new Ln(gs,xs,e,t);l.layers=this.layers,this.add(l);let c=new Ln(gs,xs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===_s)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(h,f,d),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},dl=class extends Ln{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Lu="\\[\\]\\.:\\/",Zm=new RegExp("["+Lu+"]","g"),Du="[^"+Lu+"]",$m="[^"+Lu.replace("\\.","")+"]",Jm=/((?:WC+[\/:])*)/.source.replace("WC",Du),jm=/(WCOD+)?/.source.replace("WCOD",$m),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Du),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Du),e0=new RegExp("^"+Jm+jm+Km+Qm+"$"),t0=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],nu=class{constructor(e,t,i){let r=i||tn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},tn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Zm,"")}static parseTrackName(e){let t=e0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);t0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){it("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(i)||Ca.includes(t.objectIndex)||Ca.includes(r)||Ca.includes(s)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=nu;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wv=new Float32Array(1);var iu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var Po=class extends Za{constructor(e=10,t=10,i=4473924,r=8947848){i=new xe(i),r=new xe(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,d=0,p=-a;f<=t;f++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=f===s?i:r;x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3,x.toArray(c,d),d+=3}let u=new Bt;u.setAttribute("position",new Ye(l,3)),u.setAttribute("color",new Ye(c,3));let h=new po({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Nu(n,e,t,i){let r=n0(i);switch(t){case Mu:return n*e;case yl:return n*e/r.components*r.byteLength;case _l:return n*e/r.components*r.byteLength;case br:return n*e*2/r.components*r.byteLength;case bl:return n*e*2/r.components*r.byteLength;case Su:return n*e*3/r.components*r.byteLength;case Ei:return n*e*4/r.components*r.byteLength;case Ml:return n*e*4/r.components*r.byteLength;case No:case Uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Fo:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Tl:case Al:return Math.max(n,16)*Math.max(e,8)/4;case Sl:case wl:return Math.max(n,8)*Math.max(e,8)/2;case El:case Cl:case Pl:case Il:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Rl:case Bo:case Ll:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ul:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Ol:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Gl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Vl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Wl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Xl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ql:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Yl:case Zl:case $l:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Jl:case jl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zo:case Kl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function n0(n){switch(n){case Hn:case vu:return{byteLength:1,components:1};case Ds:case yu:case Qn:return{byteLength:2,components:1};case xl:case vl:return{byteLength:2,components:4};case Kn:case gl:case Wn:return{byteLength:4,components:1};case _u:case bu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?it("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Cd(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u0(n){let e=new WeakMap;function t(l,c){let u=l.array,h=l.usage,f=u.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,u,h),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,u){let h=c.array,f=c.updateRanges;if(n.bindBuffer(u,l),f.length===0)n.bufferSubData(u,0,h);else{f.sort(r);let d=0;for(let p=1;p<f.length;p++){let x=f[d],m=f[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let m=f[p];n.bufferSubData(u,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=e.get(l);(!h||h.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f0=`#ifdef USE_ALPHAHASH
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
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x0=`#ifdef USE_AOMAP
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
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,y0=`#ifdef USE_BATCHING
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
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,b0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S0=`float G_BlinnPhong_Implicit( ) {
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
#endif`,w0=`#ifdef USE_BUMPMAP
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
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,N0=`#define PI 3.141592653589793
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
} // validated`,U0=`vec3 transformedNormal = objectNormal;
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
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,z0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G0="gl_FragColor = linearToOutputTexel( gl_FragColor );",k0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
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
#endif`,X0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q0=`#ifdef USE_ENVMAP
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
#endif`,Y0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j0=`#ifdef USE_GRADIENTMAP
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
}`,K0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,e1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,n1=`#ifdef USE_ANISOTROPY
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
#endif`,i1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,r1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a1=`PhysicalMaterial material;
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
#endif`,l1=`uniform sampler2D dfgLUT;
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
}`,c1=`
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
#endif`,u1=`#if defined( RE_IndirectDiffuse )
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
#endif`,h1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,d1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,p1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,x1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_1=`#if defined( USE_POINTS_UV )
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
#endif`,b1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,T1=`#if defined( USE_MORPHCOLORS )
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
#endif`,w1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A1=`#ifdef USE_MORPHTARGETS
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
#endif`,E1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,R1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,P1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,D1=`#ifdef USE_NORMALMAP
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
#endif`,N1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,F1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,B1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,z1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,G1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,k1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,V1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,q1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Z1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$1=`float getShadowMask() {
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
}`,J1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j1=`#ifdef USE_SKINNING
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
#endif`,K1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Q1=`#ifdef USE_SKINNING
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
#endif`,eg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ng=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rg=`#ifdef USE_TRANSMISSION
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
#endif`,sg=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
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
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`#include <common>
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
}`,xg=`#if DEPTH_PACKING == 3200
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
}`,vg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,Tg=`#include <common>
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
}`,wg=`uniform vec3 diffuse;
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
}`,Ag=`#define LAMBERT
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
}`,Eg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Rg=`#define MATCAP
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
}`,Pg=`#define NORMAL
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
}`,Ig=`#define NORMAL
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
}`,Lg=`#define PHONG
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
}`,Dg=`#define PHONG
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
}`,Ng=`#define STANDARD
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Bg=`uniform float size;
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
}`,zg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,kg=`uniform vec3 color;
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
}`,Vg=`uniform float rotation;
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
}`,Hg=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:h0,alphahash_pars_fragment:f0,alphamap_fragment:d0,alphamap_pars_fragment:p0,alphatest_fragment:m0,alphatest_pars_fragment:g0,aomap_fragment:x0,aomap_pars_fragment:v0,batching_pars_vertex:y0,batching_vertex:_0,begin_vertex:b0,beginnormal_vertex:M0,bsdfs:S0,iridescence_fragment:T0,bumpmap_pars_fragment:w0,clipping_planes_fragment:A0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:C0,clipping_planes_vertex:R0,color_fragment:P0,color_pars_fragment:I0,color_pars_vertex:L0,color_vertex:D0,common:N0,defaultnormal_vertex:U0,displacementmap_pars_vertex:F0,displacementmap_vertex:O0,emissivemap_fragment:B0,emissivemap_pars_fragment:z0,colorspace_fragment:G0,colorspace_pars_fragment:k0,envmap_fragment:V0,envmap_common_pars_fragment:H0,envmap_pars_fragment:W0,envmap_pars_vertex:X0,envmap_physical_pars_fragment:n1,envmap_vertex:q0,fog_vertex:Y0,fog_pars_vertex:Z0,fog_fragment:$0,fog_pars_fragment:J0,gradientmap_pars_fragment:j0,lightmap_pars_fragment:K0,lights_lambert_fragment:Q0,lights_lambert_pars_fragment:e1,lights_pars_begin:t1,lights_toon_fragment:i1,lights_toon_pars_fragment:r1,lights_phong_fragment:s1,lights_phong_pars_fragment:o1,lights_physical_fragment:a1,lights_physical_pars_fragment:l1,lights_fragment_begin:c1,lights_fragment_maps:u1,lights_fragment_end:h1,lightprobes_pars_fragment:f1,logdepthbuf_fragment:d1,logdepthbuf_pars_fragment:p1,logdepthbuf_pars_vertex:m1,logdepthbuf_vertex:g1,map_fragment:x1,map_pars_fragment:v1,map_particle_fragment:y1,map_particle_pars_fragment:_1,metalnessmap_fragment:b1,metalnessmap_pars_fragment:M1,morphinstance_vertex:S1,morphcolor_vertex:T1,morphnormal_vertex:w1,morphtarget_pars_vertex:A1,morphtarget_vertex:E1,normal_fragment_begin:C1,normal_fragment_maps:R1,normal_pars_fragment:P1,normal_pars_vertex:I1,normal_vertex:L1,normalmap_pars_fragment:D1,clearcoat_normal_fragment_begin:N1,clearcoat_normal_fragment_maps:U1,clearcoat_pars_fragment:F1,iridescence_pars_fragment:O1,opaque_fragment:B1,packing:z1,premultiplied_alpha_fragment:G1,project_vertex:k1,dithering_fragment:V1,dithering_pars_fragment:H1,roughnessmap_fragment:W1,roughnessmap_pars_fragment:X1,shadowmap_pars_fragment:q1,shadowmap_pars_vertex:Y1,shadowmap_vertex:Z1,shadowmask_pars_fragment:$1,skinbase_vertex:J1,skinning_pars_vertex:j1,skinning_vertex:K1,skinnormal_vertex:Q1,specularmap_fragment:eg,specularmap_pars_fragment:tg,tonemapping_fragment:ng,tonemapping_pars_fragment:ig,transmission_fragment:rg,transmission_pars_fragment:sg,uv_pars_fragment:og,uv_pars_vertex:ag,uv_vertex:lg,worldpos_vertex:cg,background_vert:ug,background_frag:hg,backgroundCube_vert:fg,backgroundCube_frag:dg,cube_vert:pg,cube_frag:mg,depth_vert:gg,depth_frag:xg,distance_vert:vg,distance_frag:yg,equirect_vert:_g,equirect_frag:bg,linedashed_vert:Mg,linedashed_frag:Sg,meshbasic_vert:Tg,meshbasic_frag:wg,meshlambert_vert:Ag,meshlambert_frag:Eg,meshmatcap_vert:Cg,meshmatcap_frag:Rg,meshnormal_vert:Pg,meshnormal_frag:Ig,meshphong_vert:Lg,meshphong_frag:Dg,meshphysical_vert:Ng,meshphysical_frag:Ug,meshtoon_vert:Fg,meshtoon_frag:Og,points_vert:Bg,points_frag:zg,shadow_vert:Gg,shadow_frag:kg,sprite_vert:Vg,sprite_frag:Hg},Vo=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new mo(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new pt(5,5,5),s=new kn({name:"CubemapFromEquirect",uniforms:Yr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:xn,blending:Hr});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),a=t.minFilter;return t.minFilter===Xr&&(t.minFilter=zn),new Ps(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},nc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Ps(1,10,null),this._boxMesh=new Ve(new pt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===Ki||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ld(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ic(n,e,t){return new Vo(n,{minFilter:Xr,generateMipmaps:e,type:Qn,colorSpace:Dr,depthBuffer:t})}function Bs(n,e,t){return new kn({name:n,uniforms:e,vertexShader:vt.cube_vert,fragmentShader:t,side:xn,blending:Hr,depthTest:!1,depthWrite:!1})}function ad(n){return Bs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function ld(n){return Bs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wg=256,cd=256,Xg=512,Ou=class{constructor(e){this._cubeMapGenerator=new nc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(Ql(6/s),16),Wg),a=Math.min(2*o,cd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=ic(o,!1,!1),i.texture.minFilter=zn);let h=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=qg());let f=this._blurMaterial.uniforms;return f.envMap.value=h.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(h.width/a),f.sourceSize.value=a,f.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===Ki||e.mapping===_r?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(Ql(r),cd),Xg);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ic(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function qg(){return Bs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Fe={common:{diffuse:{value:new xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new xe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new xe(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Gi={basic:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xe(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Fn([Fe.common,Fe.specularmap,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,Fe.lights,{emissive:{value:new xe(0)},specular:{value:new xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Fn([Fe.common,Fe.envmap,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.roughnessmap,Fe.metalnessmap,Fe.fog,Fe.lights,{emissive:{value:new xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Fn([Fe.common,Fe.aomap,Fe.lightmap,Fe.emissivemap,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.gradientmap,Fe.fog,Fe.lights,{emissive:{value:new xe(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Fn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,Fe.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Fn([Fe.points,Fe.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Fn([Fe.common,Fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Fn([Fe.common,Fe.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Fn([Fe.common,Fe.bumpmap,Fe.normalmap,Fe.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Fn([Fe.sprite,Fe.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Fn([Fe.common,Fe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Fn([Fe.lights,Fe.fog,{color:{value:new xe(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};Gi.physical={uniforms:Fn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new xe(0)},specularColor:{value:new xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};var ec={r:0,b:0,g:0},Yg=new Et,Rd=new ut;Rd.set(-1,0,0,0,1,0,0,0,1);function Zg(n,e,t,i,r,s){let o=new xe(0),a=r===!0?0:1,l,c,u=null,h=0,f=null,d=new WeakMap,p=null;function x(w){let b=w.isScene===!0?w.background:null;if(b&&b.isTexture){let v=b.mapping;(v===Ki||v===_r||v===Lo||v===Do)&&w.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=m(w):b=e.get(b)}return b}function m(w){let b=w.background,v=d.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},d.set(w,v));let M=w.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==M){let R=b.image;if(!(R&&(b.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Ou(n)),v.renderTarget=p.fromTexture(b,M,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function g(w){let b=!1,v=x(w);v===null?S(o,a):v&&v.isColor&&(S(v,1),b=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(w,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new Ve(new pt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Yr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Rd),c.material.toneMapped=Pt.getTransfer(v.colorSpace)!==Wt,(u!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ve(new It(2,2),new kn({name:"BackgroundMaterial",uniforms:Yr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:yr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Pt.getTransfer(v.colorSpace)!==Wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,h=v.version,f=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function S(w,b){w.getRGB(ec,Iu(n)),t.buffers.color.setClear(ec.r,ec.g,ec.b,b,s)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,b=1){o.set(w),a=b,S(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,S(o,a)},render:g,addToRenderList:y,dispose:_}}function $g(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(T,P,C,N,I){let U=!1,O=h(T,N,C,P);s!==O&&(s=O,c(s.object)),U=d(T,N,C,I),U&&p(T,N,C,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,_(T,P,C,N),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function h(T,P,C,N){let I=N.wireframe===!0,U=i[P.id];U===void 0&&(U={},i[P.id]=U);let O=T.isInstancedMesh===!0?T.id:0,k=U[O];k===void 0&&(k={},U[O]=k);let G=k[C.id];G===void 0&&(G={},k[C.id]=G);let W=G[I];return W===void 0&&(W=f(l()),G[I]=W),W}function f(T){let P=[],C=[],N=[];for(let I=0;I<t;I++)P[I]=0,C[I]=0,N[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:C,attributeDivisors:N,object:T,attributes:{},index:null}}function d(T,P,C,N){let I=s.attributes,U=P.attributes,O=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let te=I[G],de=U[G];if(de===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(de=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(de=T.instanceColor)),te===void 0||te.attribute!==de||de&&te.data!==de.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function p(T,P,C,N){let I={},U=P.attributes,O=0,k=C.getAttributes();for(let G in k)if(k[G].location>=0){let te=U[G];te===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(te=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(te=T.instanceColor));let de={};de.attribute=te,te&&te.data&&(de.data=te.data),I[G]=de,O++}s.attributes=I,s.attributesNum=O,s.index=N}function x(){let T=s.newAttributes;for(let P=0,C=T.length;P<C;P++)T[P]=0}function m(T){g(T,0)}function g(T,P){let C=s.newAttributes,N=s.enabledAttributes,I=s.attributeDivisors;C[T]=1,N[T]===0&&(n.enableVertexAttribArray(T),N[T]=1),I[T]!==P&&(n.vertexAttribDivisor(T,P),I[T]=P)}function y(){let T=s.newAttributes,P=s.enabledAttributes;for(let C=0,N=P.length;C<N;C++)P[C]!==T[C]&&(n.disableVertexAttribArray(C),P[C]=0)}function S(T,P,C,N,I,U,O){O===!0?n.vertexAttribIPointer(T,P,C,I,U):n.vertexAttribPointer(T,P,C,N,I,U)}function _(T,P,C,N){x();let I=N.attributes,U=C.getAttributes(),O=P.defaultAttributeValues;for(let k in U){let G=U[k];if(G.location>=0){let W=I[k];if(W===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let te=W.normalized,de=W.itemSize,Te=e.get(W);if(Te===void 0)continue;let j=Te.buffer,he=Te.type,Re=Te.bytesPerElement,we=he===n.INT||he===n.UNSIGNED_INT||W.gpuType===gl;if(W.isInterleavedBufferAttribute){let fe=W.data,Ze=fe.isInterleavedBuffer===!0?fe.stride:fe.itemSize,Ot=W.offset;if(fe.isInstancedInterleavedBuffer||fe.isInstancedBufferAttribute){for(let Pe=0;Pe<G.locationSize;Pe++)g(G.location+Pe,fe.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Pe=0;Pe<G.locationSize;Pe++)m(G.location+Pe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Pe=0;Pe<G.locationSize;Pe++)S(G.location+Pe,de/G.locationSize,he,te,Ze*Re,(Ot+de/G.locationSize*Pe)*Re,we)}else{if(W.isInstancedBufferAttribute){for(let fe=0;fe<G.locationSize;fe++)g(G.location+fe,W.meshPerAttribute);T.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let fe=0;fe<G.locationSize;fe++)m(G.location+fe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let fe=0;fe<G.locationSize;fe++)S(G.location+fe,de/G.locationSize,he,te,de*Re,de/G.locationSize*fe*Re,we)}}else if(O!==void 0){let te=O[k];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(G.location,te);break;case 3:n.vertexAttrib3fv(G.location,te);break;case 4:n.vertexAttrib4fv(G.location,te);break;default:n.vertexAttrib1fv(G.location,te)}}}}y()}function w(){R();for(let T in i){let P=i[T];for(let C in P){let N=P[C];for(let I in N){let U=N[I];for(let O in U)u(U[O].object),delete U[O];delete N[I]}}delete i[T]}}function b(T){if(i[T.id]===void 0)return;let P=i[T.id];for(let C in P){let N=P[C];for(let I in N){let U=N[I];for(let O in U)u(U[O].object),delete U[O];delete N[I]}}delete i[T.id]}function v(T){for(let P in i){let C=i[P];for(let N in C){let I=C[N];if(I[T.id]===void 0)continue;let U=I[T.id];for(let O in U)u(U[O].object),delete U[O];delete I[T.id]}}}function M(T){for(let P in i){let C=i[P],N=T.isInstancedMesh===!0?T.id:0,I=C[N];if(I!==void 0){for(let U in I){let O=I[U];for(let k in O)u(O[k].object),delete O[k];delete I[U]}delete C[N],Object.keys(C).length===0&&delete i[P]}}}function R(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Jg(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let f=0;for(let d=0;d<u;d++)f+=c[d];t.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function jg(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(v){return!(v!==Ei&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let M=v===Qn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Hn&&v!==Wn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(it("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&h===!1;t.reversedDepthBuffer===!0&&h===!1&&it("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&h===!0&&it("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:_,maxSamples:w,samples:b}}function Kg(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ti,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let d=h.length!==0||f||i!==0||r;return r=f,i=h.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,d){let p=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,g=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let y=s?0:i,S=y*4,_=g.clippingState||null;l.value=_,_=u(p,f,S,d);for(let w=0;w!==S;++w)_[w]=t[w];g.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,d,p){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=d+x*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,_=d;S!==x;++S,_+=4)o.copy(h[S]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var ud=256,Qg=3,ex=20,Pd=256,Id=16,tx=3,nx=new F,ix=new xe,Os=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new nc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=nx}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(ix));let m=new Ps(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=h,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ud,Ql(e))}_fromTexture(e,t){e.mapping===Ki||e.mapping===_r?this._setSize(e.image.length===0?ud:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ic(e,!1,!1),i=Math.log2(e)-Qg;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ic(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rx(),this._integrationMaterial=sx());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Id);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-tx)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Pd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ox());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function rx(){return Bs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pd}u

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
	`)}function sx(){return Bs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function ox(){return Bs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ex}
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
	`)}function ax(n){let e=new WeakMap,t=new WeakMap,i=null;function r(f,d=!1){return f==null?null:d?o(f):s(f)}function s(f){if(f&&f.isTexture){let d=f.mapping;if(d===Lo||d===Do)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let x=new Vo(p.height);return x.fromEquirectangularTexture(n,f),e.set(f,x),f.addEventListener("dispose",c),a(x.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===Lo||d===Do,x=d===Ki||d===_r;if(p||x){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new Os(n)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new Os(n)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,d){return d===Lo?f.mapping=Ki:d===Do&&(f.mapping=_r),f}function l(f){let d=0,p=6;for(let x=0;x<p;x++)f[x]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(f){let d=f.target;d.removeEventListener("dispose",u);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function lx(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&ci("WebGLRenderer: "+i+" extension not supported."),r}}}function cx(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function h(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=x!==null?x.count:m.count-1,S=m.count>=65535?Ur:Nr,_=new S(Math.ceil(y/3)*6,1),w=_.array;if(x!==null){let v=x.array;g=x.version;for(let M=0,R=0;M<y;M+=3){let A=v[M+0],T=v[M+1],P=v[M+2];w[R++]=A,w[R++]=T,w[R++]=T,w[R++]=P,w[R++]=P,w[R++]=A}}else{g=m.version;for(let v=0,M=0;v<y;v+=3){let R=v+0,A=v+1,T=v+2;w[M++]=R,w[M++]=A,w[M++]=A,w[M++]=T,w[M++]=T,w[M++]=R}}_.version=g;let b=s.get(p);b&&e.remove(b),s.set(p,_)}function f(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&h(p)}else h(p);return s.get(p)}function d(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:f,dispose:d}}function ux(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*o),t.update(f,i,1)}function c(h,f,d){d!==0&&(n.drawElementsInstanced(i,f,s,h*o,d),t.update(f,i,d))}function u(h,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,d);let x=0;for(let m=0;m<d;m++)x+=f[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function hx(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function fx(n,e,t){let i=new WeakMap,r=new $t;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let R=function(){v.dispose(),i.delete(a),a.removeEventListener("dispose",R)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),x===!0&&(S=3);let _=a.attributes.position.count*S,w=1;_>e.maxTextureSize&&(w=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let b=new Float32Array(_*w*4*h),v=new co(b,_,w,h);v.type=Wn,v.needsUpdate=!0;let M=S*4;for(let A=0;A<h;A++){let T=m[A],P=g[A],C=y[A],N=_*w*4*A;for(let I=0;I<T.count;I++){let U=I*M;d===!0&&(r.fromBufferAttribute(T,I),b[N+U+0]=r.x,b[N+U+1]=r.y,b[N+U+2]=r.z,b[N+U+3]=0),p===!0&&(r.fromBufferAttribute(P,I),b[N+U+4]=r.x,b[N+U+5]=r.y,b[N+U+6]=r.z,b[N+U+7]=0),x===!0&&(r.fromBufferAttribute(C,I),b[N+U+8]=r.x,b[N+U+9]=r.y,b[N+U+10]=r.z,b[N+U+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:v,size:new se(_,w)},i.set(a,f),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let p=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function dx(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,h=c.geometry,f=e.get(c,h);if(s.get(f)!==u&&(e.update(f),s.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==u&&(d.update(),s.set(d,u))}return f}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var px={[cu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[hu]:"CINEON_TONE_MAPPING",[fu]:"ACES_FILMIC_TONE_MAPPING",[pu]:"AGX_TONE_MAPPING",[mu]:"NEUTRAL_TONE_MAPPING",[du]:"CUSTOM_TONE_MAPPING"};function mx(n,e,t,i,r,s){let o=new mn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Bt;u.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let h=new el({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ve(u,h),d=new kr(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,y=null,S=[],_=!1,w=performance.now();this.setSize=function(b,v){o.setSize(b,v),a!==null&&a.setSize(b,v),l!==null&&l.setSize(b,v);for(let M=0;M<S.length;M++){let R=S[M];R.setSize&&R.setSize(b,v)}},this.setEffects=function(b){S=b,_=S.length>0&&S[0].isRenderPass===!0;let v=o.width,M=o.height;S.length>0&&a===null&&(a=new mn(v,M,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new mn(v,M,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&S.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ai(v,M),s===!0&&(c.format=Bi,c.type=qr)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<S.length;A++){let T=S[A];T.setSize&&T.setSize(v,M),R&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(b,v){if(m||b.toneMapping===mi&&S.length===0)return!1;if(y=v,v!==null){let M=v.width,R=v.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return _===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=mi,!0},this.hasRenderPass=function(){return _},this.end=function(b){b.toneMapping=g,m=!0;let v=performance.now(),M=(v-w)/1e3;w=v;let R=o,A=a;for(let T=0;T<S.length;T++){let P=S[T];P.enabled!==!1&&(P.render(b,A,R,M),P.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==b.outputColorSpace||x!==b.toneMapping){p=b.outputColorSpace,x=b.toneMapping,h.defines={},Pt.getTransfer(p)===Wt&&(h.defines.SRGB_TRANSFER="");let T=px[x];T&&(h.defines[T]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=R.texture,b.setRenderTarget(y),b.render(f,d),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),h.dispose()}}var Ld=new Gn,Dd=new Ai(1,1),Nd=new go(1),Ud=new co,Fd=new Ha,Od=new mo,hd=[],fd=[],dd=new Float32Array(16),pd=new Float32Array(9),md=new Float32Array(4);function zs(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=hd[r];if(s===void 0&&(s=new Float32Array(r),hd[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Sn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sc(n,e){let t=fd[e];t===void 0&&(t=new Int32Array(e),fd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gx(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2fv(this.addr,e),Tn(t,e)}}function vx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Sn(t,e))return;n.uniform3fv(this.addr,e),Tn(t,e)}}function yx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4fv(this.addr,e),Tn(t,e)}}function _x(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,i))return;md.set(i),n.uniformMatrix2fv(this.addr,!1,md),Tn(t,i)}}function bx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,i))return;pd.set(i),n.uniformMatrix3fv(this.addr,!1,pd),Tn(t,i)}}function Mx(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Sn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(Sn(t,i))return;dd.set(i),n.uniformMatrix4fv(this.addr,!1,dd),Tn(t,i)}}function Sx(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Tx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2iv(this.addr,e),Tn(t,e)}}function wx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3iv(this.addr,e),Tn(t,e)}}function Ax(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4iv(this.addr,e),Tn(t,e)}}function Ex(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Cx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Sn(t,e))return;n.uniform2uiv(this.addr,e),Tn(t,e)}}function Rx(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Sn(t,e))return;n.uniform3uiv(this.addr,e),Tn(t,e)}}function Px(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Sn(t,e))return;n.uniform4uiv(this.addr,e),Tn(t,e)}}function oc(n){return n.version===0&&(n.compareFunction=Au,n.needsUpdate=!0),n}function Ix(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=oc(Dd):s=Ld,t.setTexture2D(e||s,r)}function Lx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Fd,r)}function Dx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=oc(Nd):s=Od,t.setTextureCube(e||s,r)}function Nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Ud,r)}function Ux(n){switch(n){case 5126:return gx;case 35664:return xx;case 35665:return vx;case 35666:return yx;case 35674:return _x;case 35675:return bx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return Tx;case 35668:case 35672:return wx;case 35669:case 35673:return Ax;case 5125:return Ex;case 36294:return Cx;case 36295:return Rx;case 36296:return Px;case 35678:case 36198:case 36298:case 36306:case 35682:return Ix;case 35679:case 36299:case 36307:return Lx;case 35680:case 36300:case 36308:case 36293:return Dx;case 36289:case 36303:case 36311:case 36292:return Nx}}function Fx(n,e){n.uniform1fv(this.addr,e)}function Ox(n,e){let t=zs(e,this.size,2);n.uniform2fv(this.addr,t)}function Bx(n,e){let t=zs(e,this.size,3);n.uniform3fv(this.addr,t)}function zx(n,e){let t=zs(e,this.size,4);n.uniform4fv(this.addr,t)}function Gx(n,e){let t=zs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function kx(n,e){let t=zs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vx(n,e){let t=zs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Hx(n,e){n.uniform1iv(this.addr,e)}function Wx(n,e){n.uniform2iv(this.addr,e)}function Xx(n,e){n.uniform3iv(this.addr,e)}function qx(n,e){n.uniform4iv(this.addr,e)}function Yx(n,e){n.uniform1uiv(this.addr,e)}function Zx(n,e){n.uniform2uiv(this.addr,e)}function $x(n,e){n.uniform3uiv(this.addr,e)}function Jx(n,e){n.uniform4uiv(this.addr,e)}function jx(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=oc(Dd):o=Ld;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Kx(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Fd,s[o])}function Qx(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=oc(Nd):o=Od;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function e2(n,e,t){let i=this.cache,r=e.length,s=sc(t,r);Sn(i,s)||(n.uniform1iv(this.addr,s),Tn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Ud,s[o])}function t2(n){switch(n){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return Gx;case 35675:return kx;case 35676:return Vx;case 5124:case 35670:return Hx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return Zx;case 36295:return $x;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return Kx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return e2}}var Bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ux(t.type)}},zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t2(t.type)}},Gu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Uu=/(\w+)(\])?(\[|\.)?/g;function gd(n,e){n.seq.push(e),n.map[e.id]=e}function n2(n,e,t){let i=n.name,r=i.length;for(Uu.lastIndex=0;;){let s=Uu.exec(i),o=Uu.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){gd(t,c===void 0?new Bu(a,n,e):new zu(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new Gu(a),gd(t,h)),t=h}}}var Fs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);n2(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i2=37297,r2=0;function s2(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var vd=new ut;function o2(n){Pt._getMatrix(vd,Pt.workingColorSpace,n);let e=`mat3( ${vd.elements.map(t=>t.toFixed(4))} )`;switch(Pt.getTransfer(n)){case ao:return[e,"LinearTransferOETF"];case Wt:return[e,"sRGBTransferOETF"];default:return it("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yd(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s2(n.getShaderSource(e),a)}else return s}function a2(n,e){let t=o2(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var l2={[cu]:"Linear",[uu]:"Reinhard",[hu]:"Cineon",[fu]:"ACESFilmic",[pu]:"AgX",[mu]:"Neutral",[du]:"Custom"};function c2(n,e){let t=l2[e];return t===void 0?(it("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tc=new F;function u2(){Pt.getLuminanceCoefficients(tc);let n=tc.x.toFixed(4),e=tc.y.toFixed(4),t=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ko).join(`
`)}function f2(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function d2(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ko(n){return n!==""}function _d(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(p2,m2)}function m2(n,e){let t=vt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ku(t)}var g2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Md(n){return n.replace(g2,x2)}function x2(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Sd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var v2={[Vr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function y2(n){return v2[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _2={[_r]:"ENVMAP_MODE_REFRACTION"};function b2(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":_2[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var M2={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Of]:"ENVMAP_BLENDING_MIX",[Bf]:"ENVMAP_BLENDING_ADD"};function S2(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":M2[n.combine]||"ENVMAP_BLENDING_NONE"}function T2(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=y2(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=b2(t),h=S2(t),f=h2(t),d=f2(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ko).join(`
`),m.length>0&&(m+=`
`)):(x=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ko).join(`
`),m=[Sd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?vt.tonemapping_pars_fragment:"",t.toneMapping!==mi?c2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,a2("linearToOutputTexel",t.outputColorSpace),u2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ko).join(`
`)),o=ku(o),o=_d(o,t),o=bd(o,t),a=ku(a),a=_d(a,t),a=bd(a,t),o=Md(o),a=Md(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+x+o,S=g+m+a,_=xd(r,r.VERTEX_SHADER,y),w=xd(r,r.FRAGMENT_SHADER,S);r.attachShader(p,_),r.attachShader(p,w),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function b(A){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(p)||"",P=r.getShaderInfoLog(_)||"",C=r.getShaderInfoLog(w)||"",N=T.trim(),I=P.trim(),U=C.trim(),O=!0,k=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,_,w);else{let G=yd(r,_,"vertex"),W=yd(r,w,"fragment");st("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+G+`
`+W)}else N!==""?it("WebGLProgram: Program Info Log:",N):(I===""||U==="")&&(k=!1);k&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:I,prefix:x},fragmentShader:{log:U,prefix:m}})}r.deleteShader(_),r.deleteShader(w),v=new Fs(r,p),M=d2(r,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let M;this.getAttributes=function(){return M===void 0&&b(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,i2)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r2++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=_,this.fragmentShader=w,this}var w2=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hu(e),t.set(e,i)),i}},Hu=class{constructor(e){this.id=w2++,this.code=e,this.usedTimes=0}};function A2(n){return n===br||n===Bo||n===zo}function E2(n,e,t,i,r,s){let o=new uo,a=new Vu,l=new Set,c=[],u=new Map,h=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,R,A,T,P){let C=A.fog,N=T.geometry,I=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?A.environment:null,U=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,O=e.get(v.envMap||I,U),k=f[v.type],G=i.precision;v.precision!==null&&(G=i.getMaxPrecision(v.precision),G!==v.precision&&it("WebGLProgram.getParameters:",v.precision,"not supported, using",G,"instead."));let W=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=W!==void 0?W.length:0,de=0;N.morphAttributes.position!==void 0&&(de=1),N.morphAttributes.normal!==void 0&&(de=2),N.morphAttributes.color!==void 0&&(de=3);let Te,j,he,Re;if(k){let Ue=Gi[k];Te=Ue.vertexShader,j=Ue.fragmentShader}else{Te=v.vertexShader,j=v.fragmentShader;let Ue=a.getVertexShaderStage(v),gt=a.getFragmentShaderStage(v);a.update(v,Ue,gt),he=Ue.id,Re=gt.id}let we=n.getRenderTarget(),fe=n.state.buffers.depth.getReversed(),Ze=T.isInstancedMesh===!0,Ot=T.isBatchedMesh===!0,Pe=!!v.map,et=!!v.matcap,wt=!!O,le=wt&&O.isPMREMTexture===!0,Ee=!!v.aoMap,be=!!v.lightMap,ze=!!v.bumpMap&&v.wireframe===!1,Se=!!v.normalMap,ct=!!v.displacementMap,qe=!!v.emissiveMap,ht=!!v.metalnessMap,_t=!!v.roughnessMap,At=v.anisotropy>0,X=v.clearcoat>0,hn=v.diffuseRoughness>0,ft=v.dispersion>0,kt=v.retroreflectivity>0,Ae=v.iridescence>0,Qt=v.sheen>0,Ke=v.transmission>0,rt=At&&!!v.anisotropyMap,B=X&&!!v.clearcoatMap,E=X&&!!v.clearcoatNormalMap,z=X&&!!v.clearcoatRoughnessMap,Z=hn&&!!v.diffuseRoughnessMap,$=Ae&&!!v.iridescenceMap,oe=Ae&&!!v.iridescenceThicknessMap,ce=Qt&&!!v.sheenColorMap,Q=Qt&&!!v.sheenRoughnessMap,re=!!v.specularMap,Ce=!!v.specularColorMap,ke=!!v.specularIntensityMap,H=Ke&&!!v.transmissionMap,ae=Ke&&!!v.thicknessMap,pe=!!v.gradientMap,Me=!!v.alphaMap,De=v.alphaTest>0,Ne=!!v.alphaHash,ot=!!v.extensions,me=mi;v.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(me=n.toneMapping);let dt=le?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,Je={shaderID:k,shaderType:v.type,shaderName:v.name,vertexShader:Te,fragmentShader:j,defines:v.defines,customVertexShaderID:he,customFragmentShaderID:Re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:G,batching:Ot,batchingColor:Ot&&T._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&T.instanceColor!==null,instancingMorph:Ze&&T.morphTexture!==null,outputColorSpace:we===null?n.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pe,matcap:et,envMap:wt,envMapMode:wt&&O.mapping,envMapPMREM:le,envMapMaxLod:le?dt.length-1:null,envMapSize:le?dt[0].width:null,aoMap:Ee,lightMap:be,bumpMap:ze,normalMap:Se,displacementMap:ct,emissiveMap:qe,normalMapObjectSpace:Se&&v.normalMapType===kf,normalMapTangentSpace:Se&&v.normalMapType===Ns,packedNormalMap:Se&&v.normalMapType===Ns&&A2(v.normalMap.format),metalnessMap:ht,roughnessMap:_t,anisotropy:At,anisotropyMap:rt,clearcoat:X,clearcoatMap:B,clearcoatNormalMap:E,clearcoatRoughnessMap:z,diffuseRoughness:hn,diffuseRoughnessMap:Z,dispersion:ft,retroreflection:kt,iridescence:Ae,iridescenceMap:$,iridescenceThicknessMap:oe,sheen:Qt,sheenColorMap:ce,sheenRoughnessMap:Q,specularMap:re,specularColorMap:Ce,specularIntensityMap:ke,transmission:Ke,transmissionMap:H,thicknessMap:ae,gradientMap:pe,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:Me,alphaTest:De,alphaHash:Ne,combine:v.combine,mapUv:Pe&&d(v.map.channel),aoMapUv:Ee&&d(v.aoMap.channel),lightMapUv:be&&d(v.lightMap.channel),bumpMapUv:ze&&d(v.bumpMap.channel),normalMapUv:Se&&d(v.normalMap.channel),displacementMapUv:ct&&d(v.displacementMap.channel),emissiveMapUv:qe&&d(v.emissiveMap.channel),metalnessMapUv:ht&&d(v.metalnessMap.channel),roughnessMapUv:_t&&d(v.roughnessMap.channel),anisotropyMapUv:rt&&d(v.anisotropyMap.channel),clearcoatMapUv:B&&d(v.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&d(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Z&&d(v.diffuseRoughnessMap.channel),iridescenceMapUv:$&&d(v.iridescenceMap.channel),iridescenceThicknessMapUv:oe&&d(v.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&d(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&d(v.sheenRoughnessMap.channel),specularMapUv:re&&d(v.specularMap.channel),specularColorMapUv:Ce&&d(v.specularColorMap.channel),specularIntensityMapUv:ke&&d(v.specularIntensityMap.channel),transmissionMapUv:H&&d(v.transmissionMap.channel),thicknessMapUv:ae&&d(v.thicknessMap.channel),alphaMapUv:Me&&d(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Se||At),vertexNormals:!!N.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!N.attributes.uv&&(Pe||Me),fog:!!C,useFog:v.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||N.attributes.normal===void 0&&Se===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:fe,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:de,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:P.filter(Ue=>Ue.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:me,decodeVideoTexture:Pe&&v.map.isVideoTexture===!0&&Pt.getTransfer(v.map.colorSpace)===Wt,decodeVideoTextureEmissive:qe&&v.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(v.emissiveMap.colorSpace)===Wt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mt,flipSided:v.side===xn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ot&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ot&&v.extensions.multiDraw===!0||Ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Je.vertexUv1s=l.has(1),Je.vertexUv2s=l.has(2),Je.vertexUv3s=l.has(3),l.clear(),Je}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let R in v.defines)M.push(R),M.push(v.defines[R]);return v.isRawShaderMaterial===!1&&(m(M,v),g(M,v)),M.push(v.customProgramCacheKey),M.join()}function m(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function g(v,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let M=f[v.type],R;if(M){let A=Gi[M];R=rd.clone(A.uniforms)}else R=v.uniforms;return R}function S(v,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new T2(n,M,v,r),c.push(R),u.set(M,R)),R}function _(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function w(v){a.remove(v)}function b(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:y,acquireProgram:S,releaseProgram:_,releaseShaderCache:w,programs:c,dispose:b}}function C2(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function R2(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Td(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function wd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function a(f,d,p,x,m,g){let y=n[e];return y===void 0?(y={id:f.id,object:f,geometry:d,material:p,materialVariant:o(f),groupOrder:x,renderOrder:f.renderOrder,z:m,group:g},n[e]=y):(y.id=f.id,y.object=f,y.geometry=d,y.material=p,y.materialVariant=o(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,d,p,x,m,g,y){y.reversedDepth===!0&&(m=-m);let S=a(f,d,p,x,m,g);p.transmission>0?i.push(S):p.transparent===!0?r.push(S):t.push(S)}function c(f,d,p,x,m,g){let y=a(f,d,p,x,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?r.unshift(y):t.unshift(y)}function u(f,d){t.length>1&&t.sort(f||R2),i.length>1&&i.sort(d||Td),r.length>1&&r.sort(d||Td)}function h(){for(let f=e,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:h,sort:u}}function P2(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new wd,n.set(i,[o])):r>=s.length?(o=new wd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function I2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new xe};break;case"SpotLight":t={position:new F,direction:new F,color:new xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new xe,groundColor:new xe};break;case"RectAreaLight":t={color:new xe,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function L2(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var D2=0;function N2(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U2(n){let e=new I2,t=L2(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Et,o=new Et;function a(c){let u=0,h=0,f=0,d=0,p=0,x=0,m=0,g=0,y=0,S=0,_=0,w=0,b=0,v=0,M=0,R=0;c.sort(N2);for(let T=0,P=c.length;T<P;T++){let C=c[T],N=C.color,I=C.intensity,U=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===br?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*I,h+=N.g*I,f+=N.b*I;else if(C.isSunLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,W=t.get(C);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[p]=W,i.sunShadowMap[p]=O;let te=G.getViewportCount();for(let de=0;de<te;de++)i.sunShadowMatrix[x+de]=G.getMatrix(de),i.sunShadowCascade[x+de]=G._cascadeData[de];x+=te,p++}i.sun[d]=k,d++}else if(C.isDirectionalLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let G=C.shadow,W=t.get(C);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=C.shadow.matrix,w++}i.directional[m]=k,m++}else if(C.isSpotLight){let k=e.get(C);k.position.setFromMatrixPosition(C.matrixWorld),k.color.copy(N).multiplyScalar(I),k.distance=U,k.coneCos=Math.cos(C.angle),k.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),k.decay=C.decay,i.spot[y]=k;let G=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,G.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[y]=G.matrix,C.castShadow){let W=t.get(C);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,i.spotShadow[y]=W,i.spotShadowMap[y]=O,v++}y++}else if(C.isRectAreaLight){let k=e.get(C);k.color.copy(N).multiplyScalar(I),k.halfWidth.set(C.width*.5,0,0),k.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=k,S++}else if(C.isPointLight){let k=e.get(C);if(k.color.copy(C.color).multiplyScalar(C.intensity),k.distance=C.distance,k.decay=C.decay,C.castShadow){let G=C.shadow,W=t.get(C);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=C.shadow.matrix,b++}i.point[g]=k,g++}else if(C.isHemisphereLight){let k=e.get(C);k.skyColor.copy(C.color).multiplyScalar(I),k.groundColor.copy(C.groundColor).multiplyScalar(I),i.hemi[_]=k,_++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Fe.LTC_FLOAT_1,i.rectAreaLTC2=Fe.LTC_FLOAT_2):(i.rectAreaLTC1=Fe.LTC_HALF_1,i.rectAreaLTC2=Fe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let A=i.hash;(A.sunLength!==d||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==y||A.rectAreaLength!==S||A.hemiLength!==_||A.numSunShadows!==p||A.numDirectionalShadows!==w||A.numPointShadows!==b||A.numSpotShadows!==v||A.numSpotMaps!==M)&&(i.sun.length=d,i.directional.length=m,i.spot.length=y,i.rectArea.length=S,i.point.length=g,i.hemi.length=_,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,A.sunLength=d,A.directionalLength=m,A.pointLength=g,A.spotLength=y,A.rectAreaLength=S,A.hemiLength=_,A.numSunShadows=p,A.numDirectionalShadows=w,A.numPointShadows=b,A.numSpotShadows=v,A.numSpotMaps=M,i.version=D2++)}function l(c,u){let h=0,f=0,d=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let y=0,S=c.length;y<S;y++){let _=c[y];if(_.isSunLight){let w=i.sun[h];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),h++}else if(_.isDirectionalLight){let w=i.directional[f];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),f++}else if(_.isSpotLight){let w=i.spot[p];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let w=i.rectArea[x];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),o.identity(),s.copy(_.matrixWorld),s.premultiply(g),o.extractRotation(s),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(_.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(g),d++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Ad(n){let e=new U2(n),t=[],i=[],r=[];function s(h){u.camera=h,t.length=0,i.length=0,r.length=0}function o(h){h.isLightProbeGrid?r.push(h):t.push(h)}function a(h){i.push(h)}function l(){e.setup(t),r.sort((h,f)=>h.priority-f.priority||h.id-f.id)}function c(h){e.setupView(t,h)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function F2(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ad(n),e.set(r,[a])):s>=o.length?(a=new Ad(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var O2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B2=`uniform sampler2D shadow_pass;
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
}`,z2=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],G2=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Ed=new Et,Go=new F,Fu=new F;function k2(n,e,t){let i=new dr,r=new se,s=new se,o=new $t,a=new tl,l=new nl,c={},u=t.maxTextureSize,h={[yr]:xn,[xn]:yr,[Mt]:Mt},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:O2,fragmentShader:B2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new Dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ve(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vr;let g=this.type;this.render=function(b,v,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===vf&&(it("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),P=n.state;P.setBlending(Hr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let C=g!==this.type;C&&v.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(I=>I.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,I=b.length;N<I;N++){let U=b[N],O=U.shadow;if(O===void 0){it("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let k=O.getFrameExtents();r.multiply(k),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/k.x),r.x=s.x*k.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/k.y),r.y=s.y*k.y,O.mapSize.y=s.y));let G=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=G,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Is){if(U.isPointLight){it("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new mn(r.x,r.y,{format:br,type:Qn,minFilter:zn,magFilter:zn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Ai(r.x,r.y,Wn),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Ui,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt}else U.isPointLight?(O.map=new Vo(r.x),O.map.depthTexture=new go(r.x,Kn)):(O.map=new mn(r.x,r.y),O.map.depthTexture=new Ai(r.x,r.y,Kn)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Ui,this.type===Vr?(O.map.depthTexture.compareFunction=G?wu:Tu,O.map.depthTexture.minFilter=zn,O.map.depthTexture.magFilter=zn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=jt,O.map.depthTexture.magFilter=jt);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let W=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,M);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let de=0;de<W;de++){let Te=O.getCamera(de);if(U.isPointLight){let j=O.camera,he=O.matrix,Re=U.distance||j.far;Re!==j.far&&(j.far=Re,j.updateProjectionMatrix()),Go.setFromMatrixPosition(U.matrixWorld),j.position.copy(Go),Fu.copy(j.position),Fu.add(z2[de]),j.up.copy(G2[de]),j.lookAt(Fu),j.updateMatrixWorld(),he.makeTranslation(-Go.x,-Go.y,-Go.z),Ed.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Ed,j.coordinateSystem,j.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,de),n.clear();else{de===0&&(n.setRenderTarget(O.map),n.clear());let j=O.getViewport(de);o.set(s.x*j.x,s.y*j.y,s.x*j.z,s.y*j.w),P.viewport(o)}i=O.getFrustum(de),_(v,M,Te,U,te,this.type)}O.isPointLightShadow!==!0&&this.type===Is&&y(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,T)};function y(b,v){let M=e.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new mn(r.x,r.y,{format:br,type:Qn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(v,null,M,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(v,null,M,d,x,null)}function S(b,v,M,R){let A=null,T=M.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)A=T;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let P=A.uuid,C=v.uuid,N=c[P];N===void 0&&(N={},c[P]=N);let I=N[C];I===void 0&&(I=A.clone(),N[C]=I,v.addEventListener("dispose",w)),A=I}if(A.visible=v.visible,A.wireframe=v.wireframe,R===Is?A.side=v.shadowSide!==null?v.shadowSide:v.side:A.side=v.shadowSide!==null?v.shadowSide:h[v.side],A.alphaMap=v.alphaMap,A.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,A.map=v.map,A.clipShadows=v.clipShadows,A.clippingPlanes=v.clippingPlanes,A.clipIntersection=v.clipIntersection,A.displacementMap=v.displacementMap,A.displacementScale=v.displacementScale,A.displacementBias=v.displacementBias,A.wireframeLinewidth=v.wireframeLinewidth,A.linewidth=v.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let P=n.properties.get(A);P.light=M}return A}function _(b,v,M,R,A,T){if(b.visible===!1)return;if(b.layers.test(A)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&T===Is)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,b.matrixWorld);let N=e.update(b),I=b.material;if(Array.isArray(I)){let U=N.groups;for(let O=0,k=U.length;O<k;O++){let G=U[O],W=I[G.materialIndex];if(W&&W.visible){let te=S(b,W,R,T);b.onBeforeShadow(n,b,v,M,N,te,G),n.renderBufferDirect(M,null,N,te,b,G),b.onAfterShadow(n,b,v,M,N,te,G)}}}else if(I.visible){let U=S(b,I,R,T);b.onBeforeShadow(n,b,v,M,N,U,null),n.renderBufferDirect(M,null,N,U,b,null),b.onAfterShadow(n,b,v,M,N,U,null)}}let C=b.children;for(let N=0,I=C.length;N<I;N++)_(C[N],v,M,R,A,T)}function w(b){b.target.removeEventListener("dispose",w);for(let M in c){let R=c[M],A=b.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function V2(n,e){function t(){let H=!1,ae=new $t,pe=null,Me=new $t(0,0,0,0);return{setMask:function(De){pe!==De&&!H&&(n.colorMask(De,De,De,De),pe=De)},setLocked:function(De){H=De},setClear:function(De,Ne,ot,me,dt){dt===!0&&(De*=me,Ne*=me,ot*=me),ae.set(De,Ne,ot,me),Me.equals(ae)===!1&&(n.clearColor(De,Ne,ot,me),Me.copy(ae))},reset:function(){H=!1,pe=null,Me.set(-1,0,0,0)}}}function i(){let H=!1,ae=!1,pe=null,Me=null,De=null;return{setReversed:function(Ne){if(ae!==Ne){let ot=e.get("EXT_clip_control");Ne?ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.ZERO_TO_ONE_EXT):ot.clipControlEXT(ot.LOWER_LEFT_EXT,ot.NEGATIVE_ONE_TO_ONE_EXT),ae=Ne;let me=De;De=null,this.setClear(me)}},getReversed:function(){return ae},setTest:function(Ne){Ne?fe(n.DEPTH_TEST):Ze(n.DEPTH_TEST)},setMask:function(Ne){pe!==Ne&&!H&&(n.depthMask(Ne),pe=Ne)},setFunc:function(Ne){if(ae&&(Ne=Kf[Ne]),Me!==Ne){switch(Ne){case Ia:n.depthFunc(n.NEVER);break;case La:n.depthFunc(n.ALWAYS);break;case Da:n.depthFunc(n.LESS);break;case ys:n.depthFunc(n.LEQUAL);break;case Na:n.depthFunc(n.EQUAL);break;case Ua:n.depthFunc(n.GEQUAL);break;case Fa:n.depthFunc(n.GREATER);break;case Oa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Me=Ne}},setLocked:function(Ne){H=Ne},setClear:function(Ne){De!==Ne&&(De=Ne,ae&&(Ne=1-Ne),n.clearDepth(Ne))},reset:function(){H=!1,pe=null,Me=null,De=null,ae=!1}}}function r(){let H=!1,ae=null,pe=null,Me=null,De=null,Ne=null,ot=null,me=null,dt=null;return{setTest:function(Je){H||(Je?fe(n.STENCIL_TEST):Ze(n.STENCIL_TEST))},setMask:function(Je){ae!==Je&&!H&&(n.stencilMask(Je),ae=Je)},setFunc:function(Je,Ue,gt){(pe!==Je||Me!==Ue||De!==gt)&&(n.stencilFunc(Je,Ue,gt),pe=Je,Me=Ue,De=gt)},setOp:function(Je,Ue,gt){(Ne!==Je||ot!==Ue||me!==gt)&&(n.stencilOp(Je,Ue,gt),Ne=Je,ot=Ue,me=gt)},setLocked:function(Je){H=Je},setClear:function(Je){dt!==Je&&(n.clearStencil(Je),dt=Je)},reset:function(){H=!1,ae=null,pe=null,Me=null,De=null,Ne=null,ot=null,me=null,dt=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},h={},f={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,_=null,w=null,b=null,v=null,M=new xe(0,0,0),R=0,A=!1,T=null,P=null,C=null,N=null,I=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,k=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=k>=2);let W=null,te={},de=n.getParameter(n.SCISSOR_BOX),Te=n.getParameter(n.VIEWPORT),j=new $t().fromArray(de),he=new $t().fromArray(Te);function Re(H,ae,pe,Me){let De=new Uint8Array(4),Ne=n.createTexture();n.bindTexture(H,Ne),n.texParameteri(H,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(H,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ot=0;ot<pe;ot++)H===n.TEXTURE_3D||H===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Me,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(ae+ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return Ne}let we={};we[n.TEXTURE_2D]=Re(n.TEXTURE_2D,n.TEXTURE_2D,1),we[n.TEXTURE_CUBE_MAP]=Re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[n.TEXTURE_2D_ARRAY]=Re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),we[n.TEXTURE_3D]=Re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),fe(n.DEPTH_TEST),o.setFunc(ys),Se(!1),ct(ru),fe(n.CULL_FACE),be(Hr);function fe(H){u[H]!==!0&&(n.enable(H),u[H]=!0)}function Ze(H){u[H]!==!1&&(n.disable(H),u[H]=!1)}function Ot(H,ae){return H===n.FRAMEBUFFER?f[n.DRAW_FRAMEBUFFER]===ae&&f[n.READ_FRAMEBUFFER]===ae?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ae),f[n.DRAW_FRAMEBUFFER]=ae,f[n.READ_FRAMEBUFFER]=ae,!0):f[H]===ae?!1:(n.bindFramebuffer(H,ae),f[H]=ae,!0)}function Pe(H){return H===n.FRAMEBUFFER&&(H=n.DRAW_FRAMEBUFFER),f[H]||null}function et(H,ae){let pe=p,Me=!1;if(H){pe=d.get(ae),pe===void 0&&(pe=[],d.set(ae,pe));let De=H.textures;if(pe.length!==De.length||pe[0]!==n.COLOR_ATTACHMENT0){for(let Ne=0,ot=De.length;Ne<ot;Ne++)pe[Ne]=n.COLOR_ATTACHMENT0+Ne;pe.length=De.length,Me=!0}}else pe[0]!==n.BACK&&(pe[0]=n.BACK,Me=!0);Me&&n.drawBuffers(pe)}function wt(H){return x!==H?(n.useProgram(H),x=H,!0):!1}let le={[Wr]:n.FUNC_ADD,[_f]:n.FUNC_SUBTRACT,[bf]:n.FUNC_REVERSE_SUBTRACT};le[Mf]=n.MIN,le[Sf]=n.MAX;let Ee={[Tf]:n.ZERO,[wf]:n.ONE,[Af]:n.SRC_COLOR,[au]:n.SRC_ALPHA,[Lf]:n.SRC_ALPHA_SATURATE,[Pf]:n.DST_COLOR,[Cf]:n.DST_ALPHA,[Ef]:n.ONE_MINUS_SRC_COLOR,[lu]:n.ONE_MINUS_SRC_ALPHA,[If]:n.ONE_MINUS_DST_COLOR,[Rf]:n.ONE_MINUS_DST_ALPHA,[Df]:n.CONSTANT_COLOR,[Nf]:n.ONE_MINUS_CONSTANT_COLOR,[Uf]:n.CONSTANT_ALPHA,[Ff]:n.ONE_MINUS_CONSTANT_ALPHA};function be(H,ae,pe,Me,De,Ne,ot,me,dt,Je){if(H===Hr){m===!0&&(Ze(n.BLEND),m=!1);return}if(m===!1&&(fe(n.BLEND),m=!0),H!==yf){if(H!==g||Je!==A){if((y!==Wr||w!==Wr)&&(n.blendEquation(n.FUNC_ADD),y=Wr,w=Wr),Je)switch(H){case Ls:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Io:n.blendFunc(n.ONE,n.ONE);break;case su:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ou:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:st("WebGLState: Invalid blending: ",H);break}else switch(H){case Ls:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Io:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case su:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",H);break}S=null,_=null,b=null,v=null,M.set(0,0,0),R=0,g=H,A=Je}return}De=De||ae,Ne=Ne||pe,ot=ot||Me,(ae!==y||De!==w)&&(n.blendEquationSeparate(le[ae],le[De]),y=ae,w=De),(pe!==S||Me!==_||Ne!==b||ot!==v)&&(n.blendFuncSeparate(Ee[pe],Ee[Me],Ee[Ne],Ee[ot]),S=pe,_=Me,b=Ne,v=ot),(me.equals(M)===!1||dt!==R)&&(n.blendColor(me.r,me.g,me.b,dt),M.copy(me),R=dt),g=H,A=!1}function ze(H,ae){H.side===Mt?Ze(n.CULL_FACE):fe(n.CULL_FACE);let pe=H.side===xn;ae&&(pe=!pe),Se(pe),H.blending===Ls&&H.transparent===!1?be(Hr):be(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Me=H.stencilWrite;a.setTest(Me),Me&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ht(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?fe(n.SAMPLE_ALPHA_TO_COVERAGE):Ze(n.SAMPLE_ALPHA_TO_COVERAGE)}function Se(H){T!==H&&(H?n.frontFace(n.CW):n.frontFace(n.CCW),T=H)}function ct(H){H!==gf?(fe(n.CULL_FACE),H!==P&&(H===ru?n.cullFace(n.BACK):H===xf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ze(n.CULL_FACE),P=H}function qe(H){H!==C&&(O&&n.lineWidth(H),C=H)}function ht(H,ae,pe){H?(fe(n.POLYGON_OFFSET_FILL),(N!==ae||I!==pe)&&(N=ae,I=pe,o.getReversed()&&(ae=-ae,pe=-pe),n.polygonOffset(ae,pe))):Ze(n.POLYGON_OFFSET_FILL)}function _t(H){H?fe(n.SCISSOR_TEST):Ze(n.SCISSOR_TEST)}function At(H){H===void 0&&(H=n.TEXTURE0+U-1),W!==H&&(n.activeTexture(H),W=H)}function X(H,ae,pe){pe===void 0&&(W===null?pe=n.TEXTURE0+U-1:pe=W);let Me=te[pe];Me===void 0&&(Me={type:void 0,texture:void 0},te[pe]=Me),(Me.type!==H||Me.texture!==ae)&&(W!==pe&&(n.activeTexture(pe),W=pe),n.bindTexture(H,ae||we[H]),Me.type=H,Me.texture=ae)}function hn(){let H=te[W];H!==void 0&&H.type!==void 0&&(n.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function ft(){try{n.compressedTexImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function Ae(){try{n.texSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Qt(){try{n.texSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function Ke(){try{n.compressedTexSubImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function rt(){try{n.compressedTexSubImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function B(){try{n.texStorage2D(...arguments)}catch(H){st("WebGLState:",H)}}function E(){try{n.texStorage3D(...arguments)}catch(H){st("WebGLState:",H)}}function z(){try{n.texImage2D(...arguments)}catch(H){st("WebGLState:",H)}}function Z(){try{n.texImage3D(...arguments)}catch(H){st("WebGLState:",H)}}function $(H){return h[H]!==void 0?h[H]:n.getParameter(H)}function oe(H,ae){h[H]!==ae&&(n.pixelStorei(H,ae),h[H]=ae)}function ce(H){j.equals(H)===!1&&(n.scissor(H.x,H.y,H.z,H.w),j.copy(H))}function Q(H){he.equals(H)===!1&&(n.viewport(H.x,H.y,H.z,H.w),he.copy(H))}function re(H,ae){let pe=c.get(ae);pe===void 0&&(pe=new WeakMap,c.set(ae,pe));let Me=pe.get(H);Me===void 0&&(Me=n.getUniformBlockIndex(ae,H.name),n.uniformBlockBinding(ae,Me,Me),pe.set(H,Me))}function Ce(H,ae,pe){let De=c.get(ae).get(H);l[De]!==pe&&(n.bindBufferBase(n.UNIFORM_BUFFER,De,pe),l[De]=pe)}function ke(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},h={},W=null,te={},f={},l={},d=new WeakMap,p=[],x=null,m=!1,g=null,y=null,S=null,_=null,w=null,b=null,v=null,M=new xe(0,0,0),R=0,A=!1,T=null,P=null,C=null,N=null,I=null,j.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:fe,disable:Ze,bindFramebuffer:Ot,getBoundFramebuffer:Pe,drawBuffers:et,useProgram:wt,setBlending:be,setMaterial:ze,setFlipSided:Se,setCullFace:ct,setLineWidth:qe,setPolygonOffset:ht,setScissorTest:_t,activeTexture:At,bindTexture:X,unbindTexture:hn,compressedTexImage2D:ft,compressedTexImage3D:kt,texImage2D:z,texImage3D:Z,pixelStorei:oe,getParameter:$,updateUBOMapping:re,uniformBlockBinding:Ce,texStorage2D:B,texStorage3D:E,texSubImage2D:Ae,texSubImage3D:Qt,compressedTexSubImage2D:Ke,compressedTexSubImage3D:rt,scissor:ce,viewport:Q,reset:ke}}function H2(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,u=new WeakMap,h=new Set,f,d=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,E){return m?new OffscreenCanvas(B,E):lo("canvas")}function y(B,E,z){let Z=1,$=rt(B);if(($.width>z||$.height>z)&&(Z=z/Math.max($.width,$.height)),Z<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let oe=Math.floor(Z*$.width),ce=Math.floor(Z*$.height);f===void 0&&(f=g(oe,ce));let Q=E?g(oe,ce):f;return Q.width=oe,Q.height=ce,Q.getContext("2d").drawImage(B,0,0,oe,ce),it("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+oe+"x"+ce+")."),Q}else return"data"in B&&it("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),B;return B}function S(B){return B.type===Wn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function _(B){n.generateMipmap(B)}function w(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(B,E,z,Z,$,oe=!1){if(B!==null){if(n[B]!==void 0)return n[B];it("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let ce;Z&&(ce=e.get("EXT_texture_norm16"),ce||it("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=E;if(E===n.RED&&(z===n.FLOAT&&(Q=n.R32F),z===n.HALF_FLOAT&&(Q=n.R16F),z===n.UNSIGNED_BYTE&&(Q=n.R8),z===n.UNSIGNED_SHORT&&ce&&(Q=ce.R16_EXT),z===n.SHORT&&ce&&(Q=ce.R16_SNORM_EXT)),E===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.R8UI),z===n.UNSIGNED_SHORT&&(Q=n.R16UI),z===n.UNSIGNED_INT&&(Q=n.R32UI),z===n.BYTE&&(Q=n.R8I),z===n.SHORT&&(Q=n.R16I),z===n.INT&&(Q=n.R32I)),E===n.RG&&(z===n.FLOAT&&(Q=n.RG32F),z===n.HALF_FLOAT&&(Q=n.RG16F),z===n.UNSIGNED_BYTE&&(Q=n.RG8),z===n.UNSIGNED_SHORT&&ce&&(Q=ce.RG16_EXT),z===n.SHORT&&ce&&(Q=ce.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RG8UI),z===n.UNSIGNED_SHORT&&(Q=n.RG16UI),z===n.UNSIGNED_INT&&(Q=n.RG32UI),z===n.BYTE&&(Q=n.RG8I),z===n.SHORT&&(Q=n.RG16I),z===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),z===n.UNSIGNED_INT&&(Q=n.RGB32UI),z===n.BYTE&&(Q=n.RGB8I),z===n.SHORT&&(Q=n.RGB16I),z===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),z===n.UNSIGNED_INT&&(Q=n.RGBA32UI),z===n.BYTE&&(Q=n.RGBA8I),z===n.SHORT&&(Q=n.RGBA16I),z===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(z===n.UNSIGNED_SHORT&&ce&&(Q=ce.RGB16_EXT),z===n.SHORT&&ce&&(Q=ce.RGB16_SNORM_EXT),z===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){let re=oe?ao:Pt.getTransfer($);z===n.FLOAT&&(Q=n.RGBA32F),z===n.HALF_FLOAT&&(Q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(Q=re===Wt?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT&&ce&&(Q=ce.RGBA16_EXT),z===n.SHORT&&ce&&(Q=ce.RGBA16_SNORM_EXT),z===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(B,E){let z;return B?E===null||E===Kn||E===qr?z=n.DEPTH24_STENCIL8:E===Wn?z=n.DEPTH32F_STENCIL8:E===Ds&&(z=n.DEPTH24_STENCIL8,it("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Kn||E===qr?z=n.DEPTH_COMPONENT24:E===Wn?z=n.DEPTH_COMPONENT32F:E===Ds&&(z=n.DEPTH_COMPONENT16),z}function M(B,E){return S(B)===!0||B.isFramebufferTexture&&B.minFilter!==jt&&B.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function R(B){let E=new WeakRef(B);i.get(B).__ref=E,p.add(E),x.register(B,E,E)}function A(B){let E=i.get(B).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function T(B){C(B.target)}function P(B){N(B.target)}function C(B){B.removeEventListener("dispose",T),A(B),U(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&h.delete(B)}function N(B){B.removeEventListener("dispose",P),A(B),k(B)}function I(){for(let B of p){let E=B.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):C(E))}p.clear(),h.clear()}function U(B){let E=i.get(B);if(E.__webglInit===void 0)return;let z=B.source,Z=d.get(z);if(Z){let $=Z[E.__cacheKey];$.usedTimes--,$.usedTimes===0&&O(B),Object.keys(Z).length===0&&d.delete(z)}i.remove(B)}function O(B){let E=i.get(B);n.deleteTexture(E.__webglTexture);let z=B.source,Z=d.get(z);delete Z[E.__cacheKey],o.memory.textures--}function k(B){let E=i.get(B);E.__depthDisposeCallback&&E.__depthDisposeCallback();let z=B.depthTexture;if(z&&z.renderTarget===B&&C(z),B.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(E.__webglFramebuffer[$]))for(let oe=0;oe<E.__webglFramebuffer[$].length;oe++)n.deleteFramebuffer(E.__webglFramebuffer[$][oe]);else n.deleteFramebuffer(E.__webglFramebuffer[$]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[$])}else{if(Array.isArray(E.__webglFramebuffer))for(let $=0;$<E.__webglFramebuffer.length;$++)n.deleteFramebuffer(E.__webglFramebuffer[$]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let $=0;$<E.__webglColorRenderbuffer.length;$++)E.__webglColorRenderbuffer[$]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[$]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let Z=B.textures;for(let $=0,oe=Z.length;$<oe;$++){let ce=i.get(Z[$]);ce.__webglTexture&&(n.deleteTexture(ce.__webglTexture),o.memory.textures--),i.remove(Z[$])}i.remove(B)}let G=0;function W(){G=0}function te(){return G}function de(B){G=B}function Te(){let B=G;return B>=r.maxTextures&&it("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),G+=1,B}function j(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.mipmapsAutoUpdate),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function he(B,E){let z=i.get(B);if(B.isVideoTexture&&Qt(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&z.__version!==B.version){let Z=B.image;if(Z===null)it("WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)it("WebGLRenderer: Texture marked for update but image is incomplete");else{be(z,B,E);return}}else B.isExternalTexture&&(z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+E)}function Re(B,E){let z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&z.__version!==B.version){be(z,B,E);return}else B.isExternalTexture&&(z.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+E)}function we(B,E){let z=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&z.__version!==B.version){be(z,B,E);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+E)}function fe(B,E){let z=i.get(B);if(B.version>0&&z.__version!==B.version){ze(z,B,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+E)}let Ze={[Nn]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Ba]:n.MIRRORED_REPEAT},Ot={[jt]:n.NEAREST,[ml]:n.NEAREST_MIPMAP_NEAREST,[xu]:n.NEAREST_MIPMAP_LINEAR,[zn]:n.LINEAR,[zf]:n.LINEAR_MIPMAP_NEAREST,[Xr]:n.LINEAR_MIPMAP_LINEAR},Pe={[Hf]:n.NEVER,[Au]:n.ALWAYS,[Wf]:n.LESS,[Tu]:n.LEQUAL,[Xf]:n.EQUAL,[wu]:n.GEQUAL,[qf]:n.GREATER,[Yf]:n.NOTEQUAL};function et(B,E){let z=E.magFilter,Z=E.minFilter;if(E.type===Wn&&E.format!==Ui&&E.format!==Bi&&e.has("OES_texture_float_linear")===!1&&((z!==jt||Z!==jt&&Z!==ml)&&ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=jt,Z=Z!==jt&&Z!==zn&&E.mipmaps.length>0?ml:jt),n.texParameteri(B,n.TEXTURE_WRAP_S,Ze[E.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Ze[E.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Ze[E.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,Ot[z]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,Ot[Z]),E.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,Pe[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===jt||E.minFilter!==xu&&E.minFilter!==Xr||E.type===Wn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function wt(B,E){let z=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",T),R(E));let Z=E.source,$=d.get(Z);$===void 0&&($={},d.set(Z,$));let oe=j(E);if(oe!==B.__cacheKey){$[oe]===void 0&&($[oe]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),$[oe].usedTimes++;let ce=$[B.__cacheKey];ce!==void 0&&($[B.__cacheKey].usedTimes--,ce.usedTimes===0&&O(E)),B.__cacheKey=oe,B.__webglTexture=$[oe].texture}return z}function le(B,E,z){return Math.floor(Math.floor(B/z)/E)}function Ee(B,E,z,Z){let oe=B.updateRanges;if(oe.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,z,Z,E.data);else{oe.sort((ke,H)=>ke.start-H.start);let ce=0;for(let ke=1;ke<oe.length;ke++){let H=oe[ce],ae=oe[ke],pe=H.start+H.count,Me=le(ae.start,E.width,4),De=le(H.start,E.width,4);ae.start<=pe+1&&Me===De&&le(ae.start+ae.count-1,E.width,4)===Me?H.count=Math.max(H.count,ae.start+ae.count-H.start):(++ce,oe[ce]=ae)}oe.length=ce+1;let Q=t.getParameter(n.UNPACK_ROW_LENGTH),re=t.getParameter(n.UNPACK_SKIP_PIXELS),Ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ke=0,H=oe.length;ke<H;ke++){let ae=oe[ke],pe=Math.floor(ae.start/4),Me=Math.ceil(ae.count/4),De=pe%E.width,Ne=Math.floor(pe/E.width),ot=Me,me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,De),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne),t.texSubImage2D(n.TEXTURE_2D,0,De,Ne,ot,me,z,Z,E.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,Q),t.pixelStorei(n.UNPACK_SKIP_PIXELS,re),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ce)}}function be(B,E,z){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);let $=wt(B,E),oe=E.source;t.bindTexture(Z,B.__webglTexture,n.TEXTURE0+z);let ce=i.get(oe);if(oe.version!==ce.__version||$===!0){if(t.activeTexture(n.TEXTURE0+z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let me=Pt.getPrimaries(Pt.workingColorSpace),dt=E.colorSpace===Qi?null:Pt.getPrimaries(E.colorSpace),Je=E.colorSpace===Qi||me===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let re=y(E.image,!1,r.maxTextureSize);re=Ke(E,re);let Ce=s.convert(E.format,E.colorSpace),ke=s.convert(E.type),H=b(E.internalFormat,Ce,ke,E.normalized,E.colorSpace,E.isVideoTexture);et(Z,E);let ae,pe=E.mipmaps,Me=E.isVideoTexture!==!0,De=ce.__version===void 0||$===!0,Ne=oe.dataReady,ot=M(E,re);if(E.isDepthTexture)H=v(E.format===Bi,E.type),De&&(Me?t.texStorage2D(n.TEXTURE_2D,1,H,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,H,re.width,re.height,0,Ce,ke,null));else if(E.isDataTexture)if(pe.length>0){Me&&De&&t.texStorage2D(n.TEXTURE_2D,ot,H,pe[0].width,pe[0].height);for(let me=0,dt=pe.length;me<dt;me++)ae=pe[me],Me?Ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,Ce,ke,ae.data):t.texImage2D(n.TEXTURE_2D,me,H,ae.width,ae.height,0,Ce,ke,ae.data);E.generateMipmaps=!1}else Me?(De&&t.texStorage2D(n.TEXTURE_2D,ot,H,re.width,re.height),Ne&&Ee(E,re,Ce,ke)):t.texImage2D(n.TEXTURE_2D,0,H,re.width,re.height,0,Ce,ke,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Me&&De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,H,pe[0].width,pe[0].height,re.depth);for(let me=0,dt=pe.length;me<dt;me++)if(ae=pe[me],E.format!==Ei)if(Ce!==null)if(Me){if(Ne)if(E.layerUpdates.size>0){let Je=Nu(ae.width,ae.height,E.format,E.type);for(let Ue of E.layerUpdates){let gt=ae.data.subarray(Ue*Je/ae.data.BYTES_PER_ELEMENT,(Ue+1)*Je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,Ue,ae.width,ae.height,1,Ce,gt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,re.depth,Ce,ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,me,H,ae.width,ae.height,re.depth,0,ae.data,0,0);else it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Ne&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,me,0,0,0,ae.width,ae.height,re.depth,Ce,ke,ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,me,H,ae.width,ae.height,re.depth,0,Ce,ke,ae.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Me&&De&&t.texStorage2D(n.TEXTURE_2D,ot,H,pe[0].width,pe[0].height);for(let me=0,dt=pe.length;me<dt;me++)ae=pe[me],E.format!==Ei?Ce!==null?Me?Ne&&t.compressedTexSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,Ce,ae.data):t.compressedTexImage2D(n.TEXTURE_2D,me,H,ae.width,ae.height,0,ae.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,ae.width,ae.height,Ce,ke,ae.data):t.texImage2D(n.TEXTURE_2D,me,H,ae.width,ae.height,0,Ce,ke,ae.data)}else if(E.isDataArrayTexture)if(Me){if(De&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ot,H,re.width,re.height,re.depth),Ne)if(E.layerUpdates.size>0){let me=Nu(re.width,re.height,E.format,E.type);for(let dt of E.layerUpdates){let Je=re.data.subarray(dt*me/re.data.BYTES_PER_ELEMENT,(dt+1)*me/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,dt,re.width,re.height,1,Ce,ke,Je)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Ce,ke,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,H,re.width,re.height,re.depth,0,Ce,ke,re.data);else if(E.isData3DTexture)Me?(De&&t.texStorage3D(n.TEXTURE_3D,ot,H,re.width,re.height,re.depth),Ne&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Ce,ke,re.data)):t.texImage3D(n.TEXTURE_3D,0,H,re.width,re.height,re.depth,0,Ce,ke,re.data);else if(E.isFramebufferTexture){if(De)if(Me)t.texStorage2D(n.TEXTURE_2D,ot,H,re.width,re.height);else{let me=re.width,dt=re.height;for(let Je=0;Je<ot;Je++)t.texImage2D(n.TEXTURE_2D,Je,H,me,dt,0,Ce,ke,null),me>>=1,dt>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let me=n.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),re.hasAttribute("drawable")||re.setAttribute("drawable",""),re.parentNode!==me){me.appendChild(re),h.add(E),me.onpaint=gt=>{let vn=gt.changedElements;for(let vi of h)vn.includes(vi.image)&&(vi.needsUpdate=!0)},me.requestPaint();return}let dt;try{dt=me.getElementImageDefaultSize(re)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;me.requestPaint();return}let Je=Math.ceil(dt.width),Ue=Math.ceil(dt.height);if(Je===0||Ue===0)return;(De||B.__width!==Je||B.__height!==Ue)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Je,Ue,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=Je,B.__height=Ue),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,re,{width:Je,height:Ue}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(pe.length>0){if(Me&&De){let me=rt(pe[0]);t.texStorage2D(n.TEXTURE_2D,ot,H,me.width,me.height)}for(let me=0,dt=pe.length;me<dt;me++)ae=pe[me],Me?Ne&&t.texSubImage2D(n.TEXTURE_2D,me,0,0,Ce,ke,ae):t.texImage2D(n.TEXTURE_2D,me,H,Ce,ke,ae);E.generateMipmaps=!1}else if(Me){if(De){let me=rt(re);t.texStorage2D(n.TEXTURE_2D,ot,H,me.width,me.height)}Ne&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,ke,re)}else t.texImage2D(n.TEXTURE_2D,0,H,Ce,ke,re);S(E)&&E.mipmapsAutoUpdate===!0&&_(Z),ce.__version=oe.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function ze(B,E,z){if(E.image.length!==6)return;let Z=wt(B,E),$=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+z);let oe=i.get($);if($.version!==oe.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);let ce=Pt.getPrimaries(Pt.workingColorSpace),Q=E.colorSpace===Qi?null:Pt.getPrimaries(E.colorSpace),re=E.colorSpace===Qi||ce===Q?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Ce=E.isCompressedTexture||E.image[0].isCompressedTexture,ke=E.image[0]&&E.image[0].isDataTexture,H=[];for(let Ue=0;Ue<6;Ue++)!Ce&&!ke?H[Ue]=y(E.image[Ue],!0,r.maxCubemapSize):H[Ue]=ke?E.image[Ue].image:E.image[Ue],H[Ue]=Ke(E,H[Ue]);let ae=H[0],pe=s.convert(E.format,E.colorSpace),Me=s.convert(E.type),De=b(E.internalFormat,pe,Me,E.normalized,E.colorSpace),Ne=E.isVideoTexture!==!0,ot=oe.__version===void 0||Z===!0,me=$.dataReady,dt=M(E,ae);et(n.TEXTURE_CUBE_MAP,E);let Je;if(E.isDepthTexture){if(De=v(E.format===Bi,E.type),ot)if(Ne)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,De,ae.width,ae.height);else for(let Ue=0;Ue<6;Ue++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,ae.width,ae.height,0,pe,Me,null)}else if(Ce){Ne&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,De,ae.width,ae.height);for(let Ue=0;Ue<6;Ue++){Je=H[Ue].mipmaps;for(let gt=0;gt<Je.length;gt++){let vn=Je[gt];E.format!==Ei?pe!==null?Ne?me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt,0,0,vn.width,vn.height,pe,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt,De,vn.width,vn.height,0,vn.data):it("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt,0,0,vn.width,vn.height,pe,Me,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt,De,vn.width,vn.height,0,pe,Me,vn.data)}}}else{if(Je=E.mipmaps,Ne&&ot){Je.length>0&&dt++;let Ue=rt(H[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,dt,De,Ue.width,Ue.height)}for(let Ue=0;Ue<6;Ue++)if(ke){Ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,H[Ue].width,H[Ue].height,pe,Me,H[Ue].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,H[Ue].width,H[Ue].height,0,pe,Me,H[Ue].data);for(let gt=0;gt<Je.length;gt++){let vi=Je[gt].image[Ue].image;Ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt+1,0,0,vi.width,vi.height,pe,Me,vi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt+1,De,vi.width,vi.height,0,pe,Me,vi.data)}}else{Ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,0,0,pe,Me,H[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,De,pe,Me,H[Ue]);for(let gt=0;gt<Je.length;gt++){let vn=Je[gt];Ne?me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt+1,0,0,pe,Me,vn.image[Ue]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,gt+1,De,pe,Me,vn.image[Ue])}}}S(E)&&E.mipmapsAutoUpdate===!0&&_(n.TEXTURE_CUBE_MAP),oe.__version=$.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function Se(B,E,z,Z,$,oe){let ce=s.convert(z.format,z.colorSpace),Q=s.convert(z.type),re=b(z.internalFormat,ce,Q,z.normalized,z.colorSpace),Ce=i.get(E),ke=i.get(z);if(ke.__renderTarget=E,!Ce.__hasExternalTextures){let H=Math.max(1,E.width>>oe),ae=Math.max(1,E.height>>oe);$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?t.texImage3D($,oe,re,H,ae,E.depth,0,ce,Q,null):t.texImage2D($,oe,re,H,ae,0,ce,Q,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Ae(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,$,ke.__webglTexture,0,kt(E)):($===n.TEXTURE_2D||$>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,$,ke.__webglTexture,oe),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(B,E,z){if(n.bindRenderbuffer(n.RENDERBUFFER,B),E.depthBuffer){let Z=E.depthTexture,$=Z&&Z.isDepthTexture?Z.type:null,oe=v(E.stencilBuffer,$),ce=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ae(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),oe,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,B)}else{let Z=E.textures;for(let $=0;$<Z.length;$++){let oe=Z[$],ce=s.convert(oe.format,oe.colorSpace),Q=s.convert(oe.type),re=b(oe.internalFormat,ce,Q,oe.normalized,oe.colorSpace);Ae(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),re,E.width,E.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),re,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,re,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function qe(B,E,z){let Z=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=i.get(E.depthTexture);$.__renderTarget=E;let oe=Z?E.depthTexture.image[0]:E.depthTexture.image;(!$.__webglTexture||oe.width!==E.width||oe.height!==E.height)&&(oe.width=E.width,oe.height=E.height,E.depthTexture.needsUpdate=!0),Z?fe(E.depthTexture,0):he(E.depthTexture,0);let ce=$.__webglTexture,Q=kt(E),re=Z?n.TEXTURE_CUBE_MAP_POSITIVE_X+z:n.TEXTURE_2D,Ce=E.depthTexture.format===Bi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Ui)Ae(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,re,ce,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,re,ce,0);else if(E.depthTexture.format===Bi)Ae(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ce,re,ce,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,Ce,re,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ht(B){let E=i.get(B),z=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let Z=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let $=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",$)};Z.addEventListener("dispose",$),E.__depthDisposeCallback=$}E.__boundDepthTexture=Z}if(B.depthTexture&&!E.__autoAllocateDepthBuffer)if(z)for(let Z=0;Z<6;Z++)qe(E.__webglFramebuffer[Z],B,Z);else B.texture.mipmaps.length>0?qe(E.__webglFramebuffer[0],B,0):qe(E.__webglFramebuffer,B,0);else if(z){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),ct(E.__webglDepthbuffer[Z],B,!1);else{let $=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,oe)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ct(E.__webglDepthbuffer,B,!1);else{let $=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,oe),n.framebufferRenderbuffer(n.FRAMEBUFFER,$,n.RENDERBUFFER,oe)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function _t(B,E,z){let Z=i.get(B);E!==void 0&&Se(Z.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&ht(B)}function At(B){let E=B.texture,z=i.get(B),Z=i.get(E);B.addEventListener("dispose",P),R(B);let $=B.textures,oe=B.isWebGLCubeRenderTarget===!0,ce=$.length>1;if(ce||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),oe){z.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0){z.__webglFramebuffer[Q]=[];for(let re=0;re<E.mipmaps.length;re++)z.__webglFramebuffer[Q][re]=n.createFramebuffer()}else z.__webglFramebuffer[Q]=n.createFramebuffer()}else{if(E.mipmaps.length>0){z.__webglFramebuffer=[];for(let Q=0;Q<E.mipmaps.length;Q++)z.__webglFramebuffer[Q]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(ce)for(let Q=0,re=$.length;Q<re;Q++){let Ce=i.get($[Q]);Ce.__webglTexture===void 0&&(Ce.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Ae(B)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let Q=0;Q<$.length;Q++){let re=$[Q];z.__webglColorRenderbuffer[Q]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[Q]);let Ce=s.convert(re.format,re.colorSpace),ke=s.convert(re.type),H=b(re.internalFormat,Ce,ke,re.normalized,re.colorSpace,B.isXRRenderTarget===!0),ae=kt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,H,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Q,n.RENDERBUFFER,z.__webglColorRenderbuffer[Q])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(z.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(oe){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),et(n.TEXTURE_CUBE_MAP,E);for(let Q=0;Q<6;Q++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Se(z.__webglFramebuffer[Q][re],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,re);else Se(z.__webglFramebuffer[Q],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(E)?_(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let Q=0,re=$.length;Q<re;Q++){let Ce=$[Q],ke=i.get(Ce),H=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(H=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,ke.__webglTexture),et(H,Ce),Se(z.__webglFramebuffer,B,Ce,n.COLOR_ATTACHMENT0+Q,H,0),S(Ce)&&_(H)}t.unbindTexture()}else{let Q=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(Q=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Q,Z.__webglTexture),et(Q,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Se(z.__webglFramebuffer[re],B,E,n.COLOR_ATTACHMENT0,Q,re);else Se(z.__webglFramebuffer,B,E,n.COLOR_ATTACHMENT0,Q,0);S(E)?_(Q):E.mipmaps.length>0&&n.texParameteri(Q,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&ht(B)}function X(B){let E=B.textures;for(let z=0,Z=E.length;z<Z;z++){let $=E[z];if(S($)&&$.mipmapsAutoUpdate===!0){let oe=w(B),ce=i.get($).__webglTexture;t.bindTexture(oe,ce),_(oe),t.unbindTexture()}}}let hn=[];function ft(B){if(B.samples>0){if(Ae(B)===!1){let E=B.textures,z=B.width,Z=B.height,$=n.COLOR_BUFFER_BIT,oe=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=i.get(B),Q=E.length>1;if(Q)for(let Ce=0;Ce<E.length;Ce++)t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let Ce=0;Ce<E.length;Ce++){if(B.resolveDepthBuffer&&(B.depthBuffer&&($|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&($|=n.STENCIL_BUFFER_BIT)),Q){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Ce]);let ke=i.get(E[Ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ke,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,$,n.NEAREST),l===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+Ce),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&hn.push(oe),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Q)for(let Ce=0;Ce<E.length;Ce++){t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.RENDERBUFFER,ce.__webglColorRenderbuffer[Ce]);let ke=i.get(E[Ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ce,n.TEXTURE_2D,ke,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let E=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function kt(B){return Math.min(r.maxSamples,B.samples)}function Ae(B){let E=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qt(B){let E=o.render.frame;u.get(B)!==E&&(u.set(B,E),B.update())}function Ke(B,E){let z=B.colorSpace,Z=B.format,$=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||z!==Dr&&z!==Qi&&(Pt.getTransfer(z)===Wt?(Z!==Ei||$!==Hn)&&it("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",z)),E}function rt(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Te,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=de,this.setTexture2D=he,this.setTexture2DArray=Re,this.setTexture3D=we,this.setTextureCube=fe,this.rebindTextures=_t,this.setupRenderTarget=At,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=ht,this.setupFrameBufferTexture=Se,this.useMultisampledRTT=Ae,this.dispose=I}function W2(n,e){function t(i,r=Qi){let s,o=Pt.getTransfer(r);if(i===Hn)return n.UNSIGNED_BYTE;if(i===xl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===vl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_u)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===bu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vu)return n.BYTE;if(i===yu)return n.SHORT;if(i===Ds)return n.UNSIGNED_SHORT;if(i===gl)return n.INT;if(i===Kn)return n.UNSIGNED_INT;if(i===Wn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===Mu)return n.ALPHA;if(i===Su)return n.RGB;if(i===Ei)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===Bi)return n.DEPTH_STENCIL;if(i===yl)return n.RED;if(i===_l)return n.RED_INTEGER;if(i===br)return n.RG;if(i===bl)return n.RG_INTEGER;if(i===Ml)return n.RGBA_INTEGER;if(i===No||i===Uo||i===Fo||i===Oo)if(o===Wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===No)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===No)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Uo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sl||i===Tl||i===wl||i===Al)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Tl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Al)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===El||i===Cl||i===Rl||i===Pl||i===Il||i===Bo||i===Ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===El||i===Cl)return o===Wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Rl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Pl)return s.COMPRESSED_R11_EAC;if(i===Il)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Bo)return s.COMPRESSED_RG11_EAC;if(i===Ll)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Dl||i===Nl||i===Ul||i===Fl||i===Ol||i===Bl||i===zl||i===Gl||i===kl||i===Vl||i===Hl||i===Wl||i===Xl||i===ql)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Dl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Nl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ul)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ol)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===zl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Gl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===kl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Vl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Wl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Xl)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ql)return o===Wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Yl||i===Zl||i===$l)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Yl)return o===Wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Zl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===$l)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Jl||i===jl||i===zo||i===Kl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Jl)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Kl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var X2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q2=`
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

}`,Wu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new kn({vertexShader:X2,fragmentShader:q2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new It(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Xu=class extends Fi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,d=null,p=null,x=typeof XRWebGLBinding<"u",m=new Wu,g={},y=t.getContextAttributes(),S=null,_=null,w=[],b=[],v=new se,M=null,R=null,A=new Ln;A.viewport=new $t;let T=new Ln;T.viewport=new $t;let P=[A,T],C=new dl,N=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let he=w[j];return he===void 0&&(he=new Ss,w[j]=he),he.getTargetRaySpace()},this.getControllerGrip=function(j){let he=w[j];return he===void 0&&(he=new Ss,w[j]=he),he.getGripSpace()},this.getHand=function(j){let he=w[j];return he===void 0&&(he=new Ss,w[j]=he),he.getHandSpace()};function U(j){let he=b.indexOf(j.inputSource);if(he===-1)return;let Re=w[he];Re!==void 0&&(Re.update(j.inputSource,j.frame,c||o),Re.dispatchEvent({type:j.type,data:j.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",k);for(let j=0;j<w.length;j++){let he=b[j];he!==null&&(b[j]=null,w[j].disconnect(he))}N=null,I=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(S),d=null,f=null,h=null,r=null,_=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(v.width,v.height,!1),R!==null){let j=R.camera;j.fov=R.fov,j.zoom=R.zoom,j.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&it("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,i.isPresenting===!0&&it("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Re=null,we=null,fe=null;y.depth&&(fe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Re=y.stencil?Bi:Ui,we=y.stencil?qr:Kn);let Ze={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Ze),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new mn(f.textureWidth,f.textureHeight,{format:Ei,type:Hn,depthTexture:new Ai(f.textureWidth,f.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,Re),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Re={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,Re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new mn(d.framebufferWidth,d.framebufferHeight,{format:Ei,type:Hn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(j){for(let he=0;he<j.removed.length;he++){let Re=j.removed[he],we=b.indexOf(Re);we>=0&&(b[we]=null,w[we].disconnect(Re))}for(let he=0;he<j.added.length;he++){let Re=j.added[he],we=b.indexOf(Re);if(we===-1){for(let Ze=0;Ze<w.length;Ze++)if(Ze>=b.length){b.push(Re),we=Ze;break}else if(b[Ze]===null){b[Ze]=Re,we=Ze;break}if(we===-1)break}let fe=w[we];fe&&fe.connect(Re)}}function G(j,he){he===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(he.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let he=j.near,Re=j.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(Re=m.depthFar)),C.near=T.near=A.near=he,C.far=T.far=A.far=Re,(N!==C.near||I!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,I=C.far),C.layers.mask=j.layers.mask|6,A.layers.mask=C.layers.mask&-5,T.layers.mask=C.layers.mask&-3;let we=j.parent,fe=C.cameras;G(C,we);for(let Ze=0;Ze<fe.length;Ze++)G(fe[Ze],we);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&j.isPerspectiveCamera&&(R={camera:j,fov:j.fov,zoom:j.zoom}),W(j,C,we)};function W(j,he,Re){Re===null?j.matrix.copy(he.matrixWorld):(j.matrix.copy(Re.matrixWorld),j.matrix.invert(),j.matrix.multiply(he.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(he.projectionMatrix),j.projectionMatrixInverse.copy(he.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ga*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(j){l=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(j){return g[j]};let te=null;function de(j,he){if(u=he.getViewerPose(c||o),p=he,u!==null){let Re=u.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let we=!1;Re.length!==C.cameras.length&&(C.cameras.length=0,we=!0);for(let Pe=0;Pe<Re.length;Pe++){let et=Re[Pe],wt=null;if(d!==null)wt=d.getViewport(et);else{let Ee=h.getViewSubImage(f,et);wt=Ee.viewport,Pe===0&&(e.setRenderTargetTextures(_,Ee.colorTexture,Ee.depthStencilTexture),e.setRenderTarget(_))}let le=P[Pe];le===void 0&&(le=new Ln,le.layers.enable(Pe),le.viewport=new $t,P[Pe]=le),le.matrix.fromArray(et.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(et.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(wt.x,wt.y,wt.width,wt.height),Pe===0&&(C.matrix.copy(le.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),we===!0&&C.cameras.push(le)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let Pe=h.getDepthInformation(Re[0]);Pe&&Pe.isValid&&Pe.texture&&m.init(Pe,r.renderState)}if(fe&&fe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let Pe=0;Pe<Re.length;Pe++){let et=Re[Pe].camera;if(et){let wt=g[et];wt||(wt=new xo,g[et]=wt);let le=h.getCameraImage(et);wt.sourceTexture=le}}}}for(let Re=0;Re<w.length;Re++){let we=b[Re],fe=w[Re];we!==null&&fe!==void 0&&fe.update(we,he,c||o)}te&&te(j,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Te=new Cd;Te.setAnimationLoop(de),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}},Y2=new Et,Bd=new ut;Bd.set(-1,0,0,0,1,0,0,0,1);function Z2(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Iu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,y,S,_){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),h(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,_)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===xn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===xn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),S=y.envMap,_=y.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Y2.makeRotationFromEuler(_)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Bd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function h(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===xn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function $2(n,e,t,i){let r={},s={};function o(y,S){let _=S.program;i.uniformBlockBinding(y,_,r[y.id])}function a(y,S){let _=r[y.id];_===void 0&&(p(y),_=l(y),r[y.id]=_,y.addEventListener("dispose",m));let w=S.program;i.updateUBOMapping(y,w);let b=e.render.frame;s[y.id]!==b&&(c(y),s[y.id]=b)}function l(y){let S=n.createBuffer(),_=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(y){let S=r[y.id],_=y.uniforms,w=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let b=0,v=_.length;b<v;b++){let M=_[b];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)u(M[R],b,R,w);else u(M,b,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,S,_,w){if(f(y,S,_,w)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let M=0;for(let R=0;R<v.length;R++){let A=v[R],T=x(A,!0);h(A,y.__data,M),M+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(v,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function h(y,S,_){typeof y=="number"||typeof y=="boolean"?S[_]=y:y.isMatrix3?(S[_]=y.elements[0],S[_+1]=y.elements[1],S[_+2]=y.elements[2],S[_+3]=0,S[_+4]=y.elements[3],S[_+5]=y.elements[4],S[_+6]=y.elements[5],S[_+7]=0,S[_+8]=y.elements[6],S[_+9]=y.elements[7],S[_+10]=y.elements[8],S[_+11]=0):ArrayBuffer.isView(y)?S.set(y.subarray(0,S.length-_),_):y.toArray(S,_)}function f(y,S,_,w){let b=y.value,v=S+"_"+_;if(Array.isArray(b)){w[v]===void 0&&(w[v]=[]);let M=w[v],R=!1;for(let A=0;A<b.length;A++)d(b[A],M,A)===!0&&(R=!0);return R}return d(b,w,v)}function d(y,S,_){if(S[_]===void 0)return typeof y=="number"||typeof y=="boolean"?S[_]=y:ArrayBuffer.isView(y)?S[_]=y.slice():S[_]=y.clone(),!0;{let w=S[_];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return S[_]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function p(y){let S=y.uniforms,_=0,w=16;for(let v=0,M=S.length;v<M;v++){let R=Array.isArray(S[v])?S[v]:[S[v]];for(let A=0,T=R.length;A<T;A++){let P=R[A],C=Array.isArray(P.value)?P.value:[P.value],N=Array.isArray(S[v])||Array.isArray(P.value),I=_;for(let O=0,k=C.length;O<k;O++){let G=C[O],W=x(G,N),te=_%w,de=te%W.boundary,Te=te+de;_+=de,Te!==0&&w-Te<W.storage&&(_+=w-Te),O===0&&(I=_),_+=W.storage}let U=P.type==="int"?Int32Array:P.type==="uint"?Uint32Array:Float32Array;P.__data=new U((_-I)/Float32Array.BYTES_PER_ELEMENT),P.__offset=I}}let b=_%w;return b>0&&(_+=w-b),y.__size=_,y.__cache={},this}function x(y,S){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=16,_.storage=48):y.isMatrix4?(_.boundary=16,_.storage=64):y.isTexture?it("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):it("WebGLRenderer: Unsupported uniform value type.",y),S===!0&&(_.boundary=16,_.storage=Math.ceil(_.storage/16)*16),_}function m(y){let S=y.target;S.removeEventListener("dispose",m),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function g(){for(let y in r)n.deleteBuffer(r[y]);r={},s={}}return{bind:o,update:a,dispose:g}}var J2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zi=null;function j2(){return zi===null&&(zi=new Fr(J2,16,16,br,Qn),zi.name="DFG_LUT",zi.minFilter=zn,zi.magFilter=zn,zi.wrapS=Di,zi.wrapT=Di,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}var rc=class{constructor(e={}){let{canvas:t=$f(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Hn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=d,m=new Set([Ml,bl,_l]),g=new Set([Hn,Kn,Ds,qr,xl,vl]),y=new Uint32Array(4),S=new Int32Array(4),_={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,b=null,v=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,T=!1,P=null,C=null,N=null,I=null;this._outputColorSpace=Dt;let U=0,O=0,k=null,G=-1,W=null,te=new $t,de=new $t,Te=null,j=new xe(0),he=0,Re=t.width,we=t.height,fe=1,Ze=null,Ot=null,Pe=new $t(0,0,Re,we),et=new $t(0,0,Re,we),wt=!1,le=new dr,Ee=new Wa,be=!1,ze=!1,Se=new Et,ct=new F,qe=new $t,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function At(){return k===null?fe:1}let X=i;function hn(D,q){return t.getContext(D,q)}let ft,kt,Ae,Qt,Ke,rt,B,E,z,Z,$,oe,ce,Q,re,Ce,ke,H,ae,pe,Me,De,Ne;try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",dt,!1),t.addEventListener("webglcontextrestored",Je,!1),t.addEventListener("webglcontextcreationerror",Ue,!1),X===null){let q="webgl2";if(X=hn(q,D),X===null)throw hn(q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ot()}catch(D){throw t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),st("WebGLRenderer: "+D.message),D}function ot(){ft=new lx(X),ft.init(),Me=new W2(X,ft),kt=new jg(X,ft,e,Me),Ae=new V2(X,ft),kt.reversedDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),C=X.createFramebuffer(),N=X.createFramebuffer(),I=X.createFramebuffer(),Qt=new hx(X),Ke=new C2,rt=new H2(X,ft,Ae,Ke,kt,Me,Qt),B=new ax(A),E=new u0(X),De=new $g(X,E),z=new cx(X,E,Qt,De),Z=new dx(X,z,E,De,Qt),H=new fx(X,kt,rt),re=new Kg(Ke),$=new E2(A,B,ft,kt,De,re),oe=new Z2(A,Ke),ce=new P2,Q=new F2(ft),ke=new Zg(A,B,Ae,Z,p,l),Ce=new k2(A,Z,kt),Ne=new $2(X,Qt,kt,Ae),ae=new Jg(X,ft,Qt),pe=new ux(X,ft,Qt),Qt.programs=$.programs,A.capabilities=kt,A.extensions=ft,A.properties=Ke,A.renderLists=ce,A.shadowMap=Ce,A.state=Ae,A.info=Qt}x!==Hn&&(R=new mx(x,t.width,t.height,a,r,s));let me=new Xu(A,X);this.xr=me,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let D=ft.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=ft.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(D){D===void 0||D===fe||(fe=D,this.setSize(Re,we,!1))},this.getSize=function(D){return D.set(Re,we)},this.setSize=function(D,q,ie=!0){if(me.isPresenting){it("WebGLRenderer: Can't change size while VR device is presenting.");return}Re=D,we=q,t.width=Math.floor(D*fe),t.height=Math.floor(q*fe),ie===!0&&(t.style.width=D+"px",t.style.height=q+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.getDrawingBufferSize=function(D){return D.set(Re*fe,we*fe).floor()},this.setDrawingBufferSize=function(D,q,ie){Re=D,we=q,fe=ie,t.width=Math.floor(D*ie),t.height=Math.floor(q*ie),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,q)},this.setEffects=function(D){if(x===Hn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let q=0;q<D.length;q++)if(D[q].isOutputPass===!0){it("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(te)},this.getViewport=function(D){return D.copy(Pe)},this.setViewport=function(D,q,ie,K){D.isVector4?Pe.set(D.x,D.y,D.z,D.w):Pe.set(D,q,ie,K),Ae.viewport(te.copy(Pe).multiplyScalar(At()).round())},this.getScissor=function(D){return D.copy(et)},this.setScissor=function(D,q,ie,K){D.isVector4?et.set(D.x,D.y,D.z,D.w):et.set(D,q,ie,K),Ae.scissor(de.copy(et).multiplyScalar(At()).round())},this.getScissorTest=function(){return wt},this.setScissorTest=function(D){Ae.setScissorTest(wt=D)},this.setOpaqueSort=function(D){Ze=D},this.setTransparentSort=function(D){Ot=D},this.getClearColor=function(D){return D.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor(...arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha(...arguments)},this.clear=function(D=!0,q=!0,ie=!0){let K=0;if(D){let ee=!1;if(k!==null){let Ie=k.texture.format;ee=m.has(Ie)}if(ee){let Ie=k.texture.type,We=g.has(Ie),Le=ke.getClearColor(),Be=ke.getClearAlpha(),Qe=Le.r,lt=Le.g,Rt=Le.b;We?(y[0]=Qe,y[1]=lt,y[2]=Rt,y[3]=Be,X.clearBufferuiv(X.COLOR,0,y)):(S[0]=Qe,S[1]=lt,S[2]=Rt,S[3]=Be,X.clearBufferiv(X.COLOR,0,S))}else K|=X.COLOR_BUFFER_BIT}q&&(K|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ie&&(K|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K!==0&&X.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),P=D},this.dispose=function(){t.removeEventListener("webglcontextlost",dt,!1),t.removeEventListener("webglcontextrestored",Je,!1),t.removeEventListener("webglcontextcreationerror",Ue,!1),R!==null&&R.dispose(),ke.dispose(),ce.dispose(),Q.dispose(),rt.dispose(),Ke.dispose(),B.dispose(),Z.dispose(),z.dispose(),De.dispose(),Ne.dispose(),$.dispose(),me.dispose(),me.removeEventListener("sessionstart",bh),me.removeEventListener("sessionend",Mh),wr.stop()};function dt(D){D.preventDefault(),Cu("WebGLRenderer: Context Lost."),T=!0}function Je(){Cu("WebGLRenderer: Context Restored."),T=!1;let D=Qt.autoReset,q=Ce.enabled,ie=Ce.autoUpdate,K=Ce.needsUpdate,ee=Ce.type;ot(),Qt.autoReset=D,Ce.enabled=q,Ce.autoUpdate=ie,Ce.needsUpdate=K,Ce.type=ee}function Ue(D){st("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function gt(D){let q=D.target;q.removeEventListener("dispose",gt),vn(q)}function vn(D){vi(D),Ke.remove(D)}function vi(D){let q=Ke.get(D).programs;q!==void 0&&(q.forEach(function(ie){$.releaseProgram(ie)}),(D.isShaderMaterial||D.isNodeMaterial)&&$.releaseShaderCache(D))}this.renderBufferDirect=function(D,q,ie,K,ee,Ie){q===null&&(q=ht);let We=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Le=kp(D,q,ie,K,ee);Ae.setMaterial(K,We);let Be=ie.index,Qe=1;if(K.wireframe===!0){if(Be=z.getWireframeAttribute(ie),Be===void 0)return;Qe=2}let lt=ie.drawRange,Rt=ie.attributes.position,$e=lt.start*Qe,bt=(lt.start+lt.count)*Qe;Ie!==null&&($e=Math.max($e,Ie.start*Qe),bt=Math.min(bt,(Ie.start+Ie.count)*Qe)),Be!==null?($e=Math.max($e,0),bt=Math.min(bt,Be.count)):Rt!=null&&($e=Math.max($e,0),bt=Math.min(bt,Rt.count));let fn=bt-$e;if(fn<0||fn===1/0)return;De.setup(ee,K,Le,ie,Be);let Jt,Zt=ae;if(Be!==null&&(Jt=E.get(Be),Zt=pe,Zt.setIndex(Jt)),ee.isMesh)K.wireframe===!0?(Ae.setLineWidth(K.wireframeLinewidth*At()),Zt.setMode(X.LINES)):Zt.setMode(X.TRIANGLES);else if(ee.isLine){let Cn=K.linewidth;Cn===void 0&&(Cn=1),Ae.setLineWidth(Cn*At()),ee.isLineSegments?Zt.setMode(X.LINES):ee.isLineLoop?Zt.setMode(X.LINE_LOOP):Zt.setMode(X.LINE_STRIP)}else ee.isPoints?Zt.setMode(X.POINTS):ee.isSprite&&Zt.setMode(X.TRIANGLES);if(ee.isBatchedMesh)if(ft.get("WEBGL_multi_draw"))Zt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let Cn=ee._multiDrawStarts,Xe=ee._multiDrawCounts,Bn=ee._multiDrawCount,Vt=Be?E.get(Be).bytesPerElement:1,Ar=Ke.get(K).currentProgram.getUniforms();for(let Rn=0;Rn<Bn;Rn++)Ar.setValue(X,"_gl_DrawID",Rn),Zt.render(Cn[Rn]/Vt,Xe[Rn])}else if(ee.isInstancedMesh)Zt.renderInstances($e,fn,ee.count);else if(ie.isInstancedBufferGeometry){let Cn=ie._maxInstanceCount!==void 0?ie._maxInstanceCount:1/0,Xe=Math.min(ie.instanceCount,Cn);Zt.renderInstances($e,fn,Xe)}else Zt.render($e,fn)};function _h(D,q,ie,K){P!==null&&D.isNodeMaterial&&P.setObject(K,D),be===!0&&re.setState(D,ie,!1),D.transparent===!0&&D.side===Mt&&D.forceSinglePass===!1?(D.side=xn,D.needsUpdate=!0,$s(D,q,K),D.side=yr,D.needsUpdate=!0,$s(D,q,K),D.side=Mt):$s(D,q,K)}this.compile=function(D,q,ie=null){ie===null&&(ie=D),P!==null&&P.renderStart(D,q,ie),b=Q.get(ie),b.init(q),M.push(b),ie.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),D!==ie&&D.traverseVisible(function(ee){ee.isLight&&ee.layers.test(q.layers)&&(b.pushLight(ee),ee.castShadow&&b.pushShadow(ee))}),b.setupLights(),P!==null&&P.updateLights(b.state.lightsArray),ze=this.localClippingEnabled,be=re.init(this.clippingPlanes,ze),be===!0&&re.setGlobalState(this.clippingPlanes,q),P!==null&&Ce.render(b.state.shadowsArray,ie,q);let K=new Set;return D.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let Ie=ee.material;if(Ie)if(Array.isArray(Ie))for(let We=0;We<Ie.length;We++){let Le=Ie[We];_h(Le,ie,q,ee),K.add(Le)}else _h(Ie,ie,q,ee),K.add(Ie)}),b=M.pop(),P!==null&&P.renderEnd(),K},this.compileAsync=function(D,q,ie=null){let K=this.compile(D,q,ie);return new Promise(ee=>{function Ie(){if(K.forEach(function(We){let Be=Ke.get(We).currentProgram;(Be===void 0||Be.isReady())&&K.delete(We)}),K.size===0){ee(D);return}setTimeout(Ie,10)}ft.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let xc=null;function zp(D){xc&&xc(D)}function bh(){wr.stop()}function Mh(){wr.start()}let wr=new Cd;wr.setAnimationLoop(zp),typeof self<"u"&&wr.setContext(self),this.setAnimationLoop=function(D){xc=D,me.setAnimationLoop(D),D===null?wr.stop():wr.start()},me.addEventListener("sessionstart",bh),me.addEventListener("sessionend",Mh),this.render=function(D,q){if(q!==void 0&&q.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;P!==null&&P.renderStart(D,q);let ie=me.enabled===!0&&me.isPresenting===!0,K=R!==null&&(k===null||ie)&&R.begin(A,k);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),q.parent===null&&q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(q),q=me.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,q,k),b=Q.get(D,M.length),b.init(q),b.state.textureUnits=rt.getTextureUnits(),M.push(b),Se.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),q.isArrayCamera?Ee.setFromArrayCamera(q):le.setFromProjectionMatrix(Se,li,q.reversedDepth),ze=this.localClippingEnabled,be=re.init(this.clippingPlanes,ze),w=ce.get(D,v.length),w.init(),v.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let We=A.xr.getDepthSensingMesh();We!==null&&vc(We,q,-1/0,A.sortObjects)}vc(D,q,0,A.sortObjects),w.finish(),P!==null&&P.updateLights(b.state.lightsArray),A.sortObjects===!0&&w.sort(Ze,Ot),_t=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,_t&&ke.addToRenderList(w,D),this.info.autoReset===!0&&this.info.reset(),be===!0&&re.beginShadows();let ee=b.state.shadowsArray;if(Ce.render(ee,D,q),be===!0&&re.endShadows(),(K&&R.hasRenderPass())===!1){let We=w.opaque,Le=w.transmissive;if(b.setupLights(),q.isArrayCamera){let Be=q.cameras;if(Le.length>0)for(let Qe=0,lt=Be.length;Qe<lt;Qe++){let Rt=Be[Qe];Th(We,Le,D,Rt)}_t&&ke.render(D);for(let Qe=0,lt=Be.length;Qe<lt;Qe++){let Rt=Be[Qe];Sh(w,D,Rt,Rt.viewport)}}else Le.length>0&&Th(We,Le,D,q),_t&&ke.render(D),Sh(w,D,q)}k!==null&&O===0&&(rt.updateMultisampleRenderTarget(k),rt.updateRenderTargetMipmap(k)),K&&R.end(A),D.isScene===!0&&D.onAfterRender(A,D,q),De.resetDefaultState(),G=-1,W=null,M.pop(),M.length>0?(b=M[M.length-1],rt.setTextureUnits(b.state.textureUnits),be===!0&&re.setGlobalState(A.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,P!==null&&P.renderEnd()};function vc(D,q,ie,K){if(D.visible===!1)return;if(D.layers.test(q.layers)){if(D.isGroup)ie=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(q);else if(D.isLight)b.pushLight(D),D.castShadow&&b.pushShadow(D);else if(D.isSprite){let We=q.isArrayCamera?Ee:le;if(!D.frustumCulled||D.intersectsFrustum(We)){K&&qe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(Se);let Le=Z.update(D),Be=D.material;Be.visible&&w.push(D,Le,Be,ie,qe.z,null,q)}}else if(D.isMesh||D.isLine||D.isPoints){let We=q.isArrayCamera?Ee:le;if(!D.frustumCulled||D.intersectsFrustum(We)){let Le=Z.update(D),Be=D.material;if(K&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),qe.copy(D.boundingSphere.center)):(Le.boundingSphere===null&&Le.computeBoundingSphere(),qe.copy(Le.boundingSphere.center)),qe.applyMatrix4(D.matrixWorld).applyMatrix4(Se)),Array.isArray(Be)){let Qe=Le.groups;for(let lt=0,Rt=Qe.length;lt<Rt;lt++){let $e=Qe[lt],bt=Be[$e.materialIndex];bt&&bt.visible&&w.push(D,Le,bt,ie,qe.z,$e,q)}}else Be.visible&&w.push(D,Le,Be,ie,qe.z,null,q)}}}let Ie=D.children;for(let We=0,Le=Ie.length;We<Le;We++)vc(Ie[We],q,ie,K)}function Sh(D,q,ie,K){let{opaque:ee,transmissive:Ie,transparent:We}=D;b.setupLightsView(ie),be===!0&&re.setGlobalState(A.clippingPlanes,ie),K&&Ae.viewport(te.copy(K)),ee.length>0&&jo(ee,q,ie),Ie.length>0&&jo(Ie,q,ie),We.length>0&&jo(We,q,ie),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Th(D,q,ie,K){if((ie.isScene===!0?ie.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[K.id]===void 0){let $e=ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[K.id]=new mn(1,1,{generateMipmaps:!0,type:$e?Qn:Hn,minFilter:Xr,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let Ie=b.state.transmissionRenderTarget[K.id],We=K.viewport||te;Ie.setSize(We.z*A.transmissionResolutionScale,We.w*A.transmissionResolutionScale);let Le=A.getRenderTarget(),Be=A.getActiveCubeFace(),Qe=A.getActiveMipmapLevel();A.setRenderTarget(Ie),A.getClearColor(j),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),_t&&ke.render(ie);let lt=A.toneMapping;A.toneMapping=mi;let Rt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),b.setupLightsView(K),be===!0&&re.setGlobalState(A.clippingPlanes,K),jo(D,ie,K),rt.updateMultisampleRenderTarget(Ie),rt.updateRenderTargetMipmap(Ie),ft.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let bt=0,fn=q.length;bt<fn;bt++){let Jt=q[bt],{object:Zt,geometry:Cn,material:Xe,group:Bn}=Jt;if(Xe.side===Mt&&Zt.layers.test(K.layers)){let Vt=Xe.side;Xe.side=xn,Xe.needsUpdate=!0,wh(Zt,ie,K,Cn,Xe,Bn),Xe.side=Vt,Xe.needsUpdate=!0,$e=!0}}$e===!0&&(rt.updateMultisampleRenderTarget(Ie),rt.updateRenderTargetMipmap(Ie))}A.setRenderTarget(Le,Be,Qe),A.setClearColor(j,he),Rt!==void 0&&(K.viewport=Rt),A.toneMapping=lt}function jo(D,q,ie){let K=q.isScene===!0?q.overrideMaterial:null;for(let ee=0,Ie=D.length;ee<Ie;ee++){let We=D[ee],{object:Le,geometry:Be,group:Qe}=We,lt=We.material;lt.allowOverride===!0&&K!==null&&(lt=K),Le.layers.test(ie.layers)&&wh(Le,q,ie,Be,lt,Qe)}}function wh(D,q,ie,K,ee,Ie){P!==null&&ee.isNodeMaterial&&P.setObject(D,ee),D.onBeforeRender(A,q,ie,K,ee,Ie),D.modelViewMatrix.multiplyMatrices(ie.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ee.onBeforeRender(A,q,ie,K,D,Ie),ee.transparent===!0&&ee.side===Mt&&ee.forceSinglePass===!1?(ee.side=xn,ee.needsUpdate=!0,A.renderBufferDirect(ie,q,K,ee,D,Ie),ee.side=yr,ee.needsUpdate=!0,A.renderBufferDirect(ie,q,K,ee,D,Ie),ee.side=Mt):A.renderBufferDirect(ie,q,K,ee,D,Ie),D.onAfterRender(A,q,ie,K,ee,Ie)}function Ah(D){let q=0;for(let ie of D)ie.texture!==null&&q++;return q}function $s(D,q,ie){q.isScene!==!0&&(q=ht);let K=Ke.get(D),ee=b.state.lights,Ie=b.state.shadowsArray,We=ee.state.version,Le=$.getParameters(D,ee.state,Ie,q,ie,b.state.lightProbeGridArray),Be=$.getProgramCacheKey(Le),Qe=K.programs;K.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?q.environment:null,K.fog=q.fog;let lt=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;K.envMap=B.get(D.envMap||K.environment,lt),K.envMapRotation=K.environment!==null&&D.envMap===null?q.environmentRotation:D.envMapRotation,Qe===void 0&&(D.addEventListener("dispose",gt),Qe=new Map,K.programs=Qe,K.programVariants=new Map);let Rt=Qe.get(Be);if(Rt!==void 0){if(K.currentProgram===Rt&&K.lightsStateVersion===We)return Ch(D,Le),Rt}else Le.uniforms=$.getUniforms(D),P!==null&&D.isNodeMaterial&&P.build(D,ie,Le),D.onBeforeCompile(Le,A),Rt=$.acquireProgram(Le,Be),Qe.set(Be,Rt),K.uniforms=Le.uniforms;let $e=K.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&($e.clippingPlanes=re.uniform),Ch(D,Le),K.needsLights=Hp(D),K.lightsStateVersion=We,K.needsLights&&($e.ambientLightColor.value=ee.state.ambient,$e.sunLights.value=ee.state.sun,$e.sunLightShadows.value=ee.state.sunShadow,$e.directionalLights.value=ee.state.directional,$e.directionalLightShadows.value=ee.state.directionalShadow,$e.spotLights.value=ee.state.spot,$e.spotLightShadows.value=ee.state.spotShadow,$e.rectAreaLights.value=ee.state.rectArea,$e.ltc_1.value=ee.state.rectAreaLTC1,$e.ltc_2.value=ee.state.rectAreaLTC2,$e.pointLights.value=ee.state.point,$e.pointLightShadows.value=ee.state.pointShadow,$e.hemisphereLights.value=ee.state.hemi,$e.sunShadowMatrix.value=ee.state.sunShadowMatrix,$e.sunShadowCascade.value=ee.state.sunShadowCascade,$e.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,$e.spotLightMatrix.value=ee.state.spotLightMatrix,$e.spotLightMap.value=ee.state.spotLightMap,$e.pointShadowMatrix.value=ee.state.pointShadowMatrix),K.numLightProbeGrids=Ah(b.state.lightProbeGridArray),K.currentProgram=Rt,K.uniformsList=null,Rt}function Gp(D,q,ie,K,ee){let Ie=Ke.get(D),We=Ie.currentProgram.id+","+K+","+ee,Le=Ie.programVariants.get(We);return Le===void 0?(Le=$s(D,q,ie),Ie.programVariants.set(We,Le)):(Ie.currentProgram=Le,Ie.uniformsList=null,Ie.outputColorSpace=K,Ie.toneMapping=ee),Le}function Eh(D){if(D.uniformsList===null){let q=D.currentProgram.getUniforms();D.uniformsList=Fs.seqWithValue(q.seq,D.uniforms)}return D.uniformsList}function Ch(D,q){let ie=Ke.get(D);ie.outputColorSpace=q.outputColorSpace,ie.batching=q.batching,ie.batchingColor=q.batchingColor,ie.instancing=q.instancing,ie.instancingColor=q.instancingColor,ie.instancingMorph=q.instancingMorph,ie.skinning=q.skinning,ie.morphTargets=q.morphTargets,ie.morphNormals=q.morphNormals,ie.morphColors=q.morphColors,ie.morphTargetsCount=q.morphTargetsCount,ie.numClippingPlanes=q.numClippingPlanes,ie.numIntersection=q.numClipIntersection,ie.vertexAlphas=q.vertexAlphas,ie.vertexTangents=q.vertexTangents,ie.toneMapping=q.toneMapping}function kp(D,q,ie,K,ee){q.isScene!==!0&&(q=ht),rt.resetTextureUnits();let Ie=q.fog,We=K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial?q.environment:null,Le=k===null?A.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Pt.workingColorSpace,Be=K.isMeshStandardMaterial||K.isMeshLambertMaterial&&!K.envMap||K.isMeshPhongMaterial&&!K.envMap,Qe=B.get(K.envMap||We,Be),lt=K.vertexColors===!0&&!!ie.attributes.color&&ie.attributes.color.itemSize===4,Rt=!!ie.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),$e=!!ie.morphAttributes.position,bt=!!ie.morphAttributes.normal,fn=!!ie.morphAttributes.color,Jt=mi;K.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Jt=A.toneMapping);let Zt=ie.morphAttributes.position||ie.morphAttributes.normal||ie.morphAttributes.color,Cn=Zt!==void 0?Zt.length:0,Xe=Ke.get(K),Bn=b.state.lights;if(be===!0&&(ze===!0||D!==W)){let en=D===W&&K.id===G;re.setState(K,D,en)}let Vt=!1,Ar=!1;K.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==Bn.state.version||ee.isBatchedMesh&&Xe.batching===!1||!ee.isBatchedMesh&&Xe.batching===!0||ee.isBatchedMesh&&Xe.batchingColor===!0&&ee._colorsTexture===null||ee.isBatchedMesh&&Xe.batchingColor===!1&&ee._colorsTexture!==null||ee.isInstancedMesh&&Xe.instancing===!1||!ee.isInstancedMesh&&Xe.instancing===!0||ee.isSkinnedMesh&&Xe.skinning===!1||!ee.isSkinnedMesh&&Xe.skinning===!0||ee.isInstancedMesh&&Xe.instancingColor===!0&&ee.instanceColor===null||ee.isInstancedMesh&&Xe.instancingColor===!1&&ee.instanceColor!==null||ee.isInstancedMesh&&Xe.instancingMorph===!0&&ee.morphTexture===null||ee.isInstancedMesh&&Xe.instancingMorph===!1&&ee.morphTexture!==null||Xe.envMap!==Qe||K.fog===!0&&Xe.fog!==Ie||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==re.numPlanes||Xe.numIntersection!==re.numIntersection)||Xe.vertexAlphas!==lt||Xe.vertexTangents!==Rt||Xe.morphTargets!==$e||Xe.morphNormals!==bt||Xe.morphColors!==fn||Xe.morphTargetsCount!==Cn||Xe.numLightProbeGrids!==Ah(b.state.lightProbeGridArray)?Vt=!0:(Xe.outputColorSpace!==Le||Xe.toneMapping!==Jt)&&(Ar=!0):(Vt=!0,Xe.__version=K.version);let Rn=Xe.currentProgram;(Vt===!0||Ar===!0)&&(Rn=Ar===!0?Gp(K,q,ee,Le,Jt):$s(K,q,ee),P&&K.isNodeMaterial&&P.onUpdateProgram(K,Rn,Xe));let Ko=!1,ar=!1,Er=!1,Ut=Rn.getUniforms(),An=Xe.uniforms;if(Ae.useProgram(Rn.program)&&(Ko=!0,ar=!0,Er=!0),K.id!==G&&(G=K.id,ar=!0),Ko||W!==D){Ae.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ut.setValue(X,"projectionMatrix",D.projectionMatrix),Ut.setValue(X,"viewMatrix",D.matrixWorldInverse);let Mn=Ut.map.cameraPosition;Mn!==void 0&&Mn.setValue(X,ct.setFromMatrixPosition(D.matrixWorld)),kt.logarithmicDepthBuffer&&Ut.setValue(X,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ut.setValue(X,"isOrthographic",D.isOrthographicCamera===!0),W!==D&&(W=D,ar=!0,Er=!0)}if(Xe.needsLights&&(Bn.state.sunShadowMap.length>0&&Ut.setValue(X,"sunShadowMap",Bn.state.sunShadowMap,rt),Bn.state.directionalShadowMap.length>0&&Ut.setValue(X,"directionalShadowMap",Bn.state.directionalShadowMap,rt),Bn.state.spotShadowMap.length>0&&Ut.setValue(X,"spotShadowMap",Bn.state.spotShadowMap,rt),Bn.state.pointShadowMap.length>0&&Ut.setValue(X,"pointShadowMap",Bn.state.pointShadowMap,rt)),ee.isSkinnedMesh){Ut.setOptional(X,ee,"bindMatrix"),Ut.setOptional(X,ee,"bindMatrixInverse");let en=ee.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),Ut.setValue(X,"boneTexture",en.boneTexture,rt))}ee.isBatchedMesh&&(Ut.setOptional(X,ee,"batchingTexture"),Ut.setValue(X,"batchingTexture",ee._matricesTexture,rt),Ut.setOptional(X,ee,"batchingIdTexture"),Ut.setValue(X,"batchingIdTexture",ee._indirectTexture,rt),Ut.setOptional(X,ee,"batchingColorTexture"),ee._colorsTexture!==null&&Ut.setValue(X,"batchingColorTexture",ee._colorsTexture,rt));let yi=ie.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&H.update(ee,ie,Rn),(ar||Xe.receiveShadow!==ee.receiveShadow)&&(Xe.receiveShadow=ee.receiveShadow,Ut.setValue(X,"receiveShadow",ee.receiveShadow)),(K.isMeshStandardMaterial||K.isMeshLambertMaterial||K.isMeshPhongMaterial)&&K.envMap===null&&q.environment!==null&&(An.envMapIntensity.value=q.environmentIntensity),An.dfgLUT!==void 0&&(An.dfgLUT.value=j2()),ar){if(Ut.setValue(X,"toneMappingExposure",A.toneMappingExposure),Xe.needsLights&&Vp(An,Er),Ie&&K.fog===!0&&oe.refreshFogUniforms(An,Ie),oe.refreshMaterialUniforms(An,K,fe,we,b.state.transmissionRenderTarget[D.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let en=_,Mn=0;for(let Pi of b.state.lightProbeGridArray)Pi.texture!==null&&(en.textures[Mn]=Pi.texture,en.min[Mn]=Pi.boundingBox.min,en.max[Mn]=Pi.boundingBox.max,en.resolution[Mn]=Pi.resolution,en.intensity[Mn]=Pi.intensity,Mn++);for(let Pi in en)en[Pi].length=Mn;An.probesSH.value=en.textures,An.probesMin.value=en.min,An.probesMax.value=en.max,An.probesResolution.value=en.resolution,An.probesIntensity.value=en.intensity}Fs.upload(X,Eh(Xe),An,rt)}if(K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(Fs.upload(X,Eh(Xe),An,rt),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ut.setValue(X,"center",ee.center),Ut.setValue(X,"modelViewMatrix",ee.modelViewMatrix),Ut.setValue(X,"normalMatrix",ee.normalMatrix),Ut.setValue(X,"modelMatrix",ee.matrixWorld),K.uniformsGroups!==void 0){let en=K.uniformsGroups;for(let Mn=0,Pi=en.length;Mn<Pi;Mn++){let Ph=en[Mn];Ne.update(Ph,Rn),Ne.bind(Ph,Rn)}}return Rn}function Vp(D,q){D.ambientLightColor.needsUpdate=q,D.sunLights.needsUpdate=q,D.sunLightShadows.needsUpdate=q,D.directionalLights.needsUpdate=q,D.directionalLightShadows.needsUpdate=q,D.pointLights.needsUpdate=q,D.pointLightShadows.needsUpdate=q,D.spotLights.needsUpdate=q,D.spotLightShadows.needsUpdate=q,D.rectAreaLights.needsUpdate=q,D.hemisphereLights.needsUpdate=q}function Hp(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(D,q,ie){let K=Ke.get(D);K.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),Ke.get(D.texture).__webglTexture=q,Ke.get(D.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:ie,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,q){let ie=Ke.get(D);ie.__webglFramebuffer=q,ie.__useDefaultFramebuffer=q===void 0},this.setRenderTarget=function(D,q=0,ie=0){k=D,U=q,O=ie;let K=null,ee=!1,Ie=!1;if(D){let Le=Ke.get(D);if(Le.__useDefaultFramebuffer!==void 0){Ae.bindFramebuffer(X.FRAMEBUFFER,Le.__webglFramebuffer),te.copy(D.viewport),de.copy(D.scissor),Te=D.scissorTest,Ae.viewport(te),Ae.scissor(de),Ae.setScissorTest(Te),G=-1;return}else if(Le.__webglFramebuffer===void 0)rt.setupRenderTarget(D);else if(Le.__hasExternalTextures)rt.rebindTextures(D,Ke.get(D.texture).__webglTexture,Ke.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let lt=D.depthTexture;if(Le.__boundDepthTexture!==lt){if(lt!==null&&Ke.has(lt)&&(D.width!==lt.image.width||D.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");rt.setupDepthRenderbuffer(D)}}let Be=D.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);let Qe=Ke.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Qe[q])?K=Qe[q][ie]:K=Qe[q],ee=!0):D.samples>0&&rt.useMultisampledRTT(D)===!1?K=Ke.get(D).__webglMultisampledFramebuffer:Array.isArray(Qe)?K=Qe[ie]:K=Qe,te.copy(D.viewport),de.copy(D.scissor),Te=D.scissorTest}else te.copy(Pe).multiplyScalar(fe).round(),de.copy(et).multiplyScalar(fe).round(),Te=wt;if(ie!==0&&(K=C),Ae.bindFramebuffer(X.FRAMEBUFFER,K)&&Ae.drawBuffers(D,K),Ae.viewport(te),Ae.scissor(de),Ae.setScissorTest(Te),ee){let Le=Ke.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+q,Le.__webglTexture,ie)}else if(Ie){let Le=q;for(let Be=0;Be<D.textures.length;Be++){let Qe=Ke.get(D.textures[Be]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Be,Qe.__webglTexture,ie,Le)}}else if(D!==null&&ie!==0){let Le=Ke.get(D.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Le.__webglTexture,ie)}G=-1};function Rh(D){let q=Ke.get(D);return(q.__readFormat!==D.format||q.__readType!==D.type)&&(q.__readFormat=D.format,q.__readType=D.type,q.__formatReadable=kt.textureFormatReadable(D.format),q.__typeReadable=kt.textureTypeReadable(D.type)),q}this.readRenderTargetPixels=function(D,q,ie,K,ee,Ie,We,Le=0){if(!(D&&D.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be){let Qe=Ae.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,Be);try{let lt=D.textures[Le],Rt=lt.format,$e=lt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Le);let bt=Rh(lt);if(bt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}q>=0&&q<=D.width-K&&ie>=0&&ie<=D.height-ee&&X.readPixels(q,ie,K,ee,Me.convert(Rt),Me.convert($e),Ie)}finally{Ae.bindFramebuffer(X.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(D,q,ie,K,ee,Ie,We,Le=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Ke.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&We!==void 0&&(Be=Be[We]),Array.isArray(Be)&&(Be=Be[0]),Be)if(q>=0&&q<=D.width-K&&ie>=0&&ie<=D.height-ee){let Qe=Ae.getBoundFramebuffer(X.READ_FRAMEBUFFER);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,Be);let lt=D.textures[Le],Rt=lt.format,$e=lt.type;D.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Le);let bt=Rh(lt);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,fn),X.bufferData(X.PIXEL_PACK_BUFFER,Ie.byteLength,X.STREAM_READ),X.readPixels(q,ie,K,ee,Me.convert(Rt),Me.convert($e),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),Ae.bindFramebuffer(X.READ_FRAMEBUFFER,Qe);let Jt=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await jf(X,Jt,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,fn),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ie),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(fn),X.deleteSync(Jt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,q=null,ie=0){let K=Math.pow(2,-ie),ee=Math.floor(D.image.width*K),Ie=Math.floor(D.image.height*K),We=q!==null?q.x:0,Le=q!==null?q.y:0;rt.setTexture2D(D,0),Ae.activeTexture(X.TEXTURE0),X.copyTexSubImage2D(X.TEXTURE_2D,ie,0,0,We,Le,ee,Ie),Ae.unbindTexture()},this.copyTextureToTexture=function(D,q,ie=null,K=null,ee=0,Ie=0){let We,Le,Be,Qe,lt,Rt,$e,bt,fn,Jt=D.isCompressedTexture?D.mipmaps[Ie]:D.image;if(ie!==null)We=ie.max.x-ie.min.x,Le=ie.max.y-ie.min.y,Be=ie.isBox3?ie.max.z-ie.min.z:1,Qe=ie.min.x,lt=ie.min.y,Rt=ie.isBox3?ie.min.z:0;else{let Ut=Math.pow(2,-ee);We=Math.floor(D.width*Ut),Le=Math.floor(D.height*Ut),D.isDataArrayTexture?Be=Jt.depth:D.isData3DTexture?Be=Math.floor(Jt.depth*Ut):Be=1,Qe=0,lt=0,Rt=0}K!==null?($e=K.x,bt=K.y,fn=K.z):($e=0,bt=0,fn=0);let Zt=Me.convert(q.format),Cn=Me.convert(q.type),Xe;q.isData3DTexture?(rt.setTexture3D(q,0),Xe=X.TEXTURE_3D):q.isDataArrayTexture||q.isCompressedArrayTexture?(rt.setTexture2DArray(q,0),Xe=X.TEXTURE_2D_ARRAY):(rt.setTexture2D(q,0),Xe=X.TEXTURE_2D),Ae.activeTexture(X.TEXTURE0),Ae.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,q.flipY),Ae.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),Ae.pixelStorei(X.UNPACK_ALIGNMENT,q.unpackAlignment);let Bn=Ae.getParameter(X.UNPACK_ROW_LENGTH),Vt=Ae.getParameter(X.UNPACK_IMAGE_HEIGHT),Ar=Ae.getParameter(X.UNPACK_SKIP_PIXELS),Rn=Ae.getParameter(X.UNPACK_SKIP_ROWS),Ko=Ae.getParameter(X.UNPACK_SKIP_IMAGES);Ae.pixelStorei(X.UNPACK_ROW_LENGTH,Jt.width),Ae.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Jt.height),Ae.pixelStorei(X.UNPACK_SKIP_PIXELS,Qe),Ae.pixelStorei(X.UNPACK_SKIP_ROWS,lt),Ae.pixelStorei(X.UNPACK_SKIP_IMAGES,Rt);let ar=D.isDataArrayTexture||D.isData3DTexture,Er=q.isDataArrayTexture||q.isData3DTexture;if(D.isDepthTexture){let Ut=Ke.get(D),An=Ke.get(q),yi=Ke.get(Ut.__renderTarget),en=Ke.get(An.__renderTarget);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,yi.__webglFramebuffer),Ae.bindFramebuffer(X.DRAW_FRAMEBUFFER,en.__webglFramebuffer);for(let Mn=0;Mn<Be;Mn++)ar&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ke.get(D).__webglTexture,ee,Rt+Mn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ke.get(q).__webglTexture,Ie,fn+Mn)),X.blitFramebuffer(Qe,lt,Qe+We,lt+Le,$e,bt,$e+We,bt+Le,X.DEPTH_BUFFER_BIT,X.NEAREST);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(ee!==0||D.isRenderTargetTexture||Ke.has(D)){let Ut=Ke.get(D),An=Ke.get(q);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,N),Ae.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let yi=0;yi<Be;yi++)ar?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Ut.__webglTexture,ee,Rt+yi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Ut.__webglTexture,ee),Er?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,An.__webglTexture,Ie,fn+yi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,An.__webglTexture,Ie),ee!==0?X.blitFramebuffer(Qe,lt,Qe+We,lt+Le,$e,bt,$e+We,bt+Le,X.COLOR_BUFFER_BIT,X.NEAREST):Er?X.copyTexSubImage3D(Xe,Ie,$e,bt,fn+yi,Qe,lt,We,Le):X.copyTexSubImage2D(Xe,Ie,$e,bt,Qe,lt,We,Le);Ae.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Er?D.isDataTexture||D.isData3DTexture?X.texSubImage3D(Xe,Ie,$e,bt,fn,We,Le,Be,Zt,Cn,Jt.data):q.isCompressedArrayTexture?X.compressedTexSubImage3D(Xe,Ie,$e,bt,fn,Jt.width,Jt.height,Be,Zt,Jt.data):X.texSubImage3D(Xe,Ie,$e,bt,fn,We,Le,Be,Zt,Cn,Jt):D.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ie,$e,bt,We,Le,Zt,Cn,Jt.data):D.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ie,$e,bt,Jt.width,Jt.height,Zt,Jt.data):X.texSubImage2D(X.TEXTURE_2D,Ie,$e,bt,We,Le,Zt,Cn,Jt);Ae.pixelStorei(X.UNPACK_ROW_LENGTH,Bn),Ae.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Vt),Ae.pixelStorei(X.UNPACK_SKIP_PIXELS,Ar),Ae.pixelStorei(X.UNPACK_SKIP_ROWS,Rn),Ae.pixelStorei(X.UNPACK_SKIP_IMAGES,Ko),Ie===0&&q.generateMipmaps===!0&&q.mipmapsAutoUpdate===!0&&X.generateMipmap(Xe),Ae.unbindTexture()},this.initRenderTarget=function(D){Ke.get(D).__webglFramebuffer===void 0&&rt.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?rt.setTextureCube(D,0):D.isData3DTexture?rt.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?rt.setTexture2DArray(D,0):rt.setTexture2D(D,0),Ae.unbindTexture()},this.resetState=function(){U=0,O=0,k=null,Ae.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}};var ac=class extends fr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new pt;e.deleteAttribute("uv");let t=new _n({side:xn}),i=new _n,r=new Gr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ve(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Un(e,i,6),a=new Kt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new Ve(e,Gs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Ve(e,Gs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new Ve(e,Gs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let h=new Ve(e,Gs(43));h.position.set(-.462,8.89,14.52),h.scale.set(4.38,5.441,.088),this.add(h);let f=new Ve(e,Gs(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let d=new Ve(e,Gs(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Gs(n){return new wo({color:0,emissive:16777215,emissiveIntensity:n})}var kd=new Float64Array(1),zd=new Int32Array(kd.buffer);function Vd(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),r=0;for(let b of i)r+=b.itemSize;let s=i.length>0?i[0].count:0,o=t?t.count:s,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(s*r),h=0;for(let b of i){let v=b.itemSize;for(let M=0;M<s;M++)for(let R=0;R<v;R++){let A=Math.trunc(b.getComponent(M,R)*l+c)+0;u[M*r+h+R]=A===A?A:.5}h+=v}let f=1;for(;f<s*2;)f<<=1;let d=f-1,p=new Uint32Array(f).fill(4294967295),x=new Uint32Array(s).fill(4294967295),m=new Uint32Array(s),g=new Uint32Array(o),y=0;for(let b=0;b<o;b++){let v=t?t.getX(b):b,M=x[v];if(M===4294967295){let R=v*r,A=-2128831035;for(let P=0;P<r;P++)kd[0]=u[R+P],A^=zd[0]^zd[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let T=A&d;for(;;){let P=p[T];if(P===4294967295){m[y]=v,M=y++,p[T]=v;break}let C=P*r,N=!0;for(let I=0;I<r;I++)if(u[C+I]!==u[R+I]){N=!1;break}if(N){M=x[P];break}T=T+1&d}x[v]=M}g[b]=M}let S=m.subarray(0,y),_=new Map,w=n.clone();for(let b in n.attributes)w.setAttribute(b,Gd(n.attributes[b],S,_));for(let b in n.morphAttributes)w.morphAttributes[b]=n.morphAttributes[b].map(v=>Gd(v,S,_));return w.setIndex(y>65535?new Ur(g.buffer,1):new Nr(g,1)),w}function Gd(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Ho=new F;function gi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ho.copy(e),Ho[i]=0,Ho.normalize();let c=.5*o/(o+a),u=1-Ho.angleTo(n)/l;return Math.sign(Ho[t])===1?u*c:a/(o+a)+c+c*(1-u)}var lc=class n extends pt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(s),h=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,x=new F,m=.5/o;for(let g=0,y=0;g<h.length;g+=3,y+=2)switch(l.fromArray(h,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=u.x*Math.sign(l.x)+c.x*s,h[g+1]=u.y*Math.sign(l.y)+c.y*s,h[g+2]=u.z*Math.sign(l.z)+c.z*s,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),d[y+0]=gi(x,c,"z","y",s,i),d[y+1]=1-gi(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),d[y+0]=1-gi(x,c,"z","y",s,i),d[y+1]=1-gi(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),d[y+0]=1-gi(x,c,"x","z",s,e),d[y+1]=gi(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),d[y+0]=1-gi(x,c,"x","z",s,e),d[y+1]=1-gi(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),d[y+0]=1-gi(x,c,"x","y",s,e),d[y+1]=1-gi(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),d[y+0]=gi(x,c,"x","y",s,e),d[y+1]=1-gi(x,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var cn=n=>{let e=[...String(n)].reduce((t,i)=>Math.imul(t^i.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},L=(n,{r:e=.8,m:t=0,e:i,ei:r=1,mapa:s,relieve:o,rep:a,dos:l,plano:c}={})=>{let u=new _n({color:n,roughness:e,metalness:t,...i&&{emissive:i,emissiveIntensity:r},...l&&{side:Mt},flatShading:!!c});return s&&(u.map=a?K2(s,a):s,o&&(u.bumpMap=u.map,u.bumpScale=o)),u},K2=(n,[e,t])=>{let i=n.clone();return i.wrapS=i.wrapT=Nn,i.repeat.set(e,t),i.needsUpdate=!0,i},Oe=(n,e="#cccccc")=>n==="metal"?L(e,{m:1,r:.24}):n==="oro"?L("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):n==="cristal"?new gn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:Mt,depthWrite:!1}):n==="luz"?L(e,{e,ei:2.2}):n==="madera"?L("#ffffff",{mapa:Lt("madera"),r:.75,relieve:1}):n==="mate"?L(e,{r:1}):new gn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function V(n,e,t,i,r=.02){let s=new Ve(r>.004?new lc(n,e,t,3,Math.min(r,n/2.01,e/2.01,t/2.01)):new pt(n,e,t),i);return s.castShadow=s.receiveShadow=!0,s}var Y=(n,e,t=0,i=0,r=0)=>{let s=new Ve(n,e);return s.castShadow=s.receiveShadow=!0,s.position.set(t,i,r),s};function St(n,e,t,i=!0){let r=new Un(n,e,t.length),s=new Kt;return t.forEach((o,a)=>{s.position.set(...o.p),s.rotation.set(...o.r??[0,0,0]),s.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),s.updateMatrix(),r.setMatrixAt(a,s.matrix),o.c&&r.setColorAt(a,new xe(o.c))}),r.castShadow=i,r.receiveShadow=!0,r.frustumCulled=!1,r}var qu=new Map;function Lt(n){if(qu.has(n))return qu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),r=cn(n),s=(a,l)=>{for(let c=0;c<a;c++){i.fillStyle=r()<.5?`rgba(0,0,0,${l*r()})`:`rgba(255,255,255,${l*r()})`;let u=1+r()*5;i.fillRect(r()*e,r()*e,u,u)}};if(n==="huellas"){i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=r()*e,c=r()*e;i.strokeStyle=`rgba(${r()<.5?60:190},${r()<.5?60:190},120,.3)`,i.lineWidth=3;for(let u=1;u<7;u++)i.beginPath(),i.ellipse(l,c,u*7,u*9,a,0,5),i.stroke()}for(let a=0;a<60;a++){let l=r()*e,c=r()*e,u=i.createRadialGradient(l,c,0,l,c,50);u.addColorStop(0,r()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),u.addColorStop(1,"rgba(128,128,128,0)"),i.fillStyle=u,i.fillRect(l-50,c-50,100,100)}}if(n==="adoquin"){i.fillStyle="#4d525b",i.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+r()*60;i.fillStyle=`rgb(${c},${c+3},${c+10})`,i.beginPath(),i.roundRect(l*57+(a%2?28:0)-14+r()*4,a*57+3+r()*4,48+r()*5,48+r()*4,14),i.fill()}s(3e3,.12)}else if(n==="madera"){i.fillStyle="#9a6b3f",i.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=r()*20-10;i.fillStyle=`rgb(${154+l},${107+l},${63+l})`,i.fillRect(a*128,0,125,e),i.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){i.beginPath();let u=a*128+r()*122;i.moveTo(u,0),i.bezierCurveTo(u+8*r(),170,u-8*r(),340,u,e),i.lineWidth=.6+r()*1.6,i.stroke()}i.fillStyle="#3a2412",i.fillRect(a*128+125,0,3,e)}}else if(n==="ladrillo"){i.fillStyle="#c9bfae",i.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=r()*34;i.fillStyle=`rgb(${228-c},${219-c},${200-c})`,i.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}s(2500,.08)}else if(n==="hierba"){i.fillStyle="#5aa236",i.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)i.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][r()*4|0],i.fillRect(r()*e,r()*e,2,3+r()*7)}else if(n==="arena"){i.fillStyle="#ecd29a",i.fillRect(0,0,e,e),s(9e3,.1),i.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){i.lineWidth=3,i.beginPath();let l=a*20;i.moveTo(0,l),i.bezierCurveTo(170,l+14,340,l-14,e,l),i.stroke()}}else if(n==="roca"){i.fillStyle="#8b8d92",i.fillRect(0,0,e,e),s(9e3,.16);for(let a=0;a<40;a++)i.fillStyle=`rgba(0,0,0,${r()*.1})`,i.beginPath(),i.ellipse(r()*e,r()*e,20+r()*60,10+r()*30,r()*3,0,7),i.fill()}else if(n==="asfalto")i.fillStyle="#4a4e56",i.fillRect(0,0,e,e),s(12e3,.13);else if(n==="baldosa"){i.fillStyle="#d9dde3",i.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+r()*14;i.fillStyle=`rgb(${c},${c},${c+3})`,i.fillRect(l*128+3,a*128+3,122,122)}}else if(n==="teja"){i.fillStyle="#ffffff",i.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+r()*60;i.fillStyle=`rgb(${c},${c},${c})`,i.beginPath(),i.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),i.fill(),i.strokeStyle="#0005",i.lineWidth=3,i.stroke()}}else if(n==="ventanas"||n==="ventanas-luz"){let a=n!=="ventanas";i.fillStyle=a?"#000":"#cfd3da",i.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=r()<.5;i.fillStyle=a?u?["#ffd98a","#ffc66b","#fff0c4"][r()*3|0]:"#000":u?"#8fa5c0":"#6f86a3",i.fillRect(c*64+12,l*64+12,40,44),a||(i.fillStyle="#ffffff35",i.fillRect(c*64+12,l*64+12,40,10))}}else if(n==="planeta"){i.fillStyle="#2f6fc4",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){i.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][r()*3|0];let l=r()*e,c=90+r()*330;for(let u=0;u<14;u++)i.beginPath(),i.ellipse(l+(r()-.5)*90,c+(r()-.5)*70,10+r()*26,8+r()*18,r()*3,0,7),i.fill()}i.fillStyle="#fff",i.fillRect(0,0,e,26),i.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)i.fillStyle=`rgba(255,255,255,${.25+r()*.4})`,i.beginPath(),i.ellipse(r()*e,r()*e,20+r()*50,4+r()*9,0,0,7),i.fill()}else if(n==="crateres"){i.fillStyle="#b4b6bb",i.fillRect(0,0,e,e),s(9e3,.1);for(let a=0;a<46;a++){let l=r()*e,c=r()*e,u=5+r()*r()*50;i.fillStyle="#8d9097",i.beginPath(),i.arc(l,c,u,0,7),i.fill(),i.fillStyle="#c9cbd0",i.beginPath(),i.arc(l+u*.14,c+u*.16,u*.84,0,7),i.fill(),i.fillStyle="#a4a7ad",i.beginPath(),i.arc(l+u*.05,c+u*.06,u*.74,0,7),i.fill()}}let o=new dn(t);return o.colorSpace=Dt,o.wrapS=o.wrapT=Nn,o.anisotropy=8,o.userData.n=n,qu.set(n,o),o}function er(n,{fondo:e="#ffffff",letra:t="#14181f",w:i=512,h:r=320,fuente:s="Montserrat"}={}){let o=new OffscreenCanvas(i,r),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,r),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${s}, sans-serif`,c=[];let h="";for(let f of String(n).split(/\s+/)){let d=h?h+" "+f:f;a.measureText(d).width>i*.88&&h?(c.push(h),h=f):h=d}if(c.push(h),c.length*l*1.12<r*.86&&c.every(f=>a.measureText(f).width<=i*.9))break}c.forEach((h,f)=>a.fillText(h,i/2,r/2+(f-(c.length-1)/2)*l*1.12));let u=new dn(o);return u.colorSpace=Dt,u.anisotropy=8,u}function Hd(n){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,128,140);let i=new dn(e);return i.colorSpace=Dt,i}var Zr=Math.sin,ks=Math.cos,un=Math.PI,bn=(n,e,t=0,i=0,r=0,s)=>{let o=new Ve(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,r),s&&o.scale.set(...Array.isArray(s)?s:[s,s,s]),o.userData.hecho=!0,o},Yu=(n,e)=>"#"+new xe(n).multiplyScalar(e).getHexString(),Wd={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},$r=n=>!!(n.armadura||n.tunica||n.bata||n.traje);function Q2(n,e,t,i,r,s,o,a=40,l=18){let c=new Bt,u=[],h=[];for(let f=0;f<=l;f++)for(let d=0;d<=a;d++){let p=f/l,x=un+(d/a*2-1)*s*(1-.12*p),m=(e+(t-e)*p**.8)*(1+.075*p*Zr(d/a*un*9));u.push(Zr(x)*m,i+(r-i)*p,ks(x)*m*o)}for(let f=0;f<l;f++)for(let d=0;d<a;d++){let p=f*(a+1)+d;h.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Ye(u,3)),c.setIndex(h),c.computeVertexNormals(),bn(c,n)}function Vs(n,e,t,i){let r=i.mascara,s=Yu(r,.42),o="#0c0d10";n.clearRect(0,0,256,256),n.lineCap="round",n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.moveTo(128,20),n.lineTo(128,74),n.stroke();for(let a of[-1,1]){n.save(),n.translate(128+a*46,110),n.scale(a,1),n.fillStyle=o,n.beginPath(),n.moveTo(-26,4),n.lineTo(26,e==="triste"||e==="miedo"?0:-16),n.lineTo(30,14),n.lineTo(-18,20),n.closePath(),n.fill(),t&&(n.fillStyle="#ffffff",n.beginPath(),n.ellipse(2,5,11,6,-.12,0,7),n.fill(),n.fillStyle=i.brillo??"#3a2a1c",n.beginPath(),n.arc(0,5,5.5,0,7),n.fill()),n.strokeStyle=s,n.lineWidth=7,n.beginPath(),n.moveTo(-32,-8),n.lineTo(32,e==="triste"?-16:-32),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-14,40),n.lineTo(38,66),n.stroke(),n.fillStyle=s;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])n.beginPath(),n.arc(l,c,5,0,7),n.fill();n.restore()}n.fillStyle=o,n.beginPath(),n.roundRect(86,186,84,28,7),n.fill(),n.fillStyle=r;for(let a=1;a<6;a++)n.fillRect(86+a*14-2,186,4,28)}var ev=n=>{let e=new qt;for(let t=0;t<10;t++){let i=un/2+t*un/5,r=t%2?n*.42:n;e[t?"lineTo":"moveTo"](ks(i)*r,Zr(i)*r)}return new Vn(e,{depth:n*.12,bevelEnabled:!1})};function Hs(n,{K:e,tr:t,cab:i,cad:r,bra:s,pie:o,cy:a,P:l,M:c}){let[u,h,f]=e.cab,d=e.ez??.6,p=Math.max(...l.filter(_=>_[1]>e.hy*.5).map(_=>_[0]),.1),x=Math.max(e.sb+e.brazo[2],p),m=_=>(_.side=Mt,_),g=e.cad+e.hy,y=()=>Oe("oro"),S=_=>{for(let w=1;w<l.length;w++)if(l[w][1]>=_){let[b,v]=l[w-1],[M,R]=l[w];return(b+(M-b)*(_-v)/Math.max(.001,R-v))*d}return p*d};if(n.armadura){let _=c(n.armadura,{m:.72,r:.34}),w=c(Yu(n.armadura,.5),{m:.6,r:.45});for(let b of[0,1]){let v=bn(new ue(1,24,14,0,2*un,0,un*.56),_,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),M=bn(new ye(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),_,0,-e.brazo[1]*.52,0),R=bn(new He(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),w,0,-e.brazo[1]*.18,0);R.rotation.x=un/2,s[b].add(v),s[b].b.add(M,R);let[,A,,T]=e.pierna,P=bn(new ye(T*1.75,T*1.5,A*.74,20),_,0,-A*.5,0),C=bn(new ue(T*1.7,18,12),w,0,0,T*.35);o[b].b.add(P,C)}for(let b of[.12,.3]){let v=bn(new He(S(e.hy*b)/d*1.02,p*.035,8,40),w,0,e.hy*b,0);v.rotation.x=un/2,v.scale.y=d,t.add(v)}}if(n.tunica){let _=m(c(n.toga??n.tunica)),w=["sentado","cae","corre"].includes(n.hace),b=Math.max(l[2][0],.12)*1.08,v=Math.max(b*1.32,(e.sp+e.pierna[2])*1.3),M=e.cad*(w?.42:.9),R=bn(new zt([[b,.12],[Math.max(b*1.1,v*.86),0],[v*.92,-M*.22],[v*.94,-M*.7],[v,-M]].reverse().map(T=>new se(...T)),36),_);R.scale.z=1,r.traverse(T=>{T.isMesh&&T!==R&&T.parent===r&&(T.visible=!1)});let A=bn(new He(b*1.03,b*.13,8,36),c(n.cinturon??Yu(n.tunica,.5)),0,e.cinto??.08,0);A.rotation.x=un/2,A.scale.y=Math.max(d,.75),r.add(R,A)}if(n.pecho){let _=e.hy*.7,w=S(_)+.006,b=c(n.pecho_color??"#ffffff",{r:.5}),v=n.pecho==="estrella"?bn(ev(p*.42),b,0,_,w):n.pecho==="franjas"?new J:bn(new ye(p*.34,p*.34,.02,32),b,0,_,w);if(n.pecho==="circulo"?v.rotation.x=un/2-.2:v.rotation.x=-.16,n.pecho==="franjas"){v.rotation.x=0;for(let M=-2;M<=2;M++){let R=M*.3,A=l[3]?l[3][0]*1.03:p*.9,T=bn(new Ft(p*.055,e.hy*.26,4,8),b,Zr(R)*A,e.hy*.22,ks(R)*A*d);T.rotation.y=R,v.add(T)}}t.add(v)}if(n.capa){let _=m(c(n.capa,{r:.95})),w=new J,b=e.hy+e.brazo[2]*.6;w.position.y=b,w.add(Q2(_,x*1.02,x*1.5,0,-g*.93,un*.4,.72)),t.add(w),w.userData.capa=!0;let v=bn(new He(p*.72,e.brazo[2]*.75,12,36),_,0,Math.min(e.cuello,b+e.brazo[2]*.3),-.01);v.rotation.x=un/2+.12,v.scale.y=Math.max(d,.7)*1.05,t.add(v);for(let M of[-1,1]){let R=bn(new ye(p*.13,p*.13,p*.08,22),y(),M*p*.55,b-e.brazo[2]*.3,p*d*.86+.02);R.rotation.x=un/2-.25,t.add(R)}}if(n.capucha){let _=m(c(n.capucha,{r:.95})),w=.86,b=bn(new ue(1,40,24,un/2+w,2*un-2*w,0,un*.86),_,0,a+h*.06,-f*.08,[u*1.27,h*1.27,f*1.34]);i.add(b);let v=[];for(let R=0;R<=24;R++){let A=.1+R/24*un*.76,T=Zr(A);v.push([-ks(un/2+w)*T*u*1.27,ks(A)*h*1.27,Zr(un/2+w)*T*f*1.34])}let M=[...v].reverse().map(([R,A,T])=>new F(-R,A,T)).concat(v.map(R=>new F(...R)));i.add(bn(new sn(new ln(M),80,u*.13,10),_,0,a+h*.06,-f*.08)),i.add(bn(new ue(1,28,14,0,2*un,0,un/2),_,0,a+h*.5,-f*.3,[u*1.1,h*.92,f*1.12]))}if(n.corona){let _=y(),w=a+h*.72,b=9;i.add(bn(new ye(u*.98,u*.92,h*.26,36,1,!0),m(_),0,w,-f*.04));for(let v=0;v<b;v++){let M=v/b*2*un;i.add(bn(new mt(u*.17,h*.42,8),_,Zr(M)*u*.97,w+h*.32,ks(M)*u*.97-f*.04))}}if(n.escudo){let _=new J,w=e.brazo[1]*1.15;[[1,n.escudo],[.76,"#f1f1ee"],[.54,n.escudo],[.32,"#f1f1ee"]].forEach(([b,v],M)=>{let R=bn(new ye(w*b,w*b,.03,48),c(v,{m:.35,r:.4}),0,M*.012,0);_.add(R)}),_.rotation.z=un/2,_.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),s[0].b.add(_)}}var Gt=Math.PI,Tt=Math.sin,wn=Math.cos,jr=(n,e)=>"#"+new xe(n).multiplyScalar(e).getHexString(),Zd=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03)*.27+n3(p*4.1)*.15+n3(p*8.3)*.08;}`;function ni(n,e="mundo",t=!1){if(n.userData.gastado||!n.isMeshStandardMaterial)return n;n.userData.gastado=e;let i=e==="mundo",r=n.onBeforeCompile;n.onBeforeCompile=(o,a)=>{r?.call(n,o,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?`vec4 gw=vec4(transformed,1.);
#ifdef USE_INSTANCING
gw=instanceMatrix*gw;
#endif
vGp=(modelMatrix*gw).xyz;`:"vGp=position;"}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGp;
`+Zd).replace("#include <color_fragment>",`#include <color_fragment>
`+(i?`float gA=fb(vGp*1.1),gB=fb(vec3(vGp.x*7.,vGp.y*.9,vGp.z*7.)),gC=n3(vGp*38.);diffuseColor.rgb*=${t?".85+.22":".66+.5"}*gA;diffuseColor.rgb*=1.-${t?".07":".3"}*smoothstep(.5,.78,gB);diffuseColor.rgb*=.93+.14*gC;diffuseColor.rgb*=mix(${t?".86":".62"},1.,smoothstep(-.05,.9,vGp.y+gA*.5));`:e==="tela"?"float gA=fb(vGp*7.),gC=n3(vGp*150.);diffuseColor.rgb*=.88+.22*gA;diffuseColor.rgb*=.96+.08*gC;":"float gA=fb(vGp*9.);diffuseColor.rgb*=.93+.13*gA;")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(${i?".72+.6*gB":".9+.2*gA"}),.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float gh=${i?"fb(vGp*9.)*.02+gC*.004":e==="tela"?"gC*.0005+fb(vGp*14.)*.004":"fb(vGp*40.)*.0008"};vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);vec3 r1=cross(gy,normal),r2=cross(normal,gx);float dt=dot(gx,r1);vec3 gg=sign(dt)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(dt)*normal-gg);}`)};let s=n.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>"gastado"+e+t+(s?.()??""),n.needsUpdate=!0,n}var tr=(n,e=.92)=>ni(L(n,{r:e}),"tela"),Xd=n=>ni(L(n,{r:.55}),"piel"),qd=new Map;function pn(n,e,t,i,{r=.035,arruga:s=.009,canale:o=0,s:a=0,baja:l=0}={}){let c=[n,e,t,r,s,o,a,l].join(),u=qd.get(c);if(!u){u=new pt(n,e,t,o?48:18,o?3:26,o?24:12),u.deleteAttribute("uv"),u.deleteAttribute("normal"),u=Vd(u,1e-5);let f=u.attributes.position,d=new F,p=new F,x=[n/2-r,e/2-r,t/2-r];for(let m=0;m<f.count;m++){d.fromBufferAttribute(f,m);let g=new F(...["x","y","z"].map((b,v)=>Math.max(-x[v],Math.min(x[v],d[b]))));p.copy(d).sub(g),p.lengthSq()>1e-10&&(p.normalize(),d.copy(g).addScaledVector(p,r));let y=Math.atan2(d.x/n,d.z/t),S=d.y/e,_=s*(Tt(S*23+1.7*Tt(y*2+a)+a)*.55+Tt(S*41+2.3*Tt(y*3+a*2)+a*3)*.3+Tt(y*5+S*9+a)*.35)*(.5+.8*Math.max(0,l?.5-S:.6)),w=new F(p.x,p.y*.3,p.z);d.addScaledVector(w,_+(o?o*Tt(Math.abs(p.z)>Math.abs(p.x)?d.x*190:d.z*190):0)),f.setXYZ(m,d.x,d.y,d.z)}u.computeVertexNormals(),qd.set(c,u)}let h=new Ve(u,i);return h.castShadow=h.receiveShadow=!0,h.userData.hecho=!0,h}function tv(n,e,t,i,r){n.clearRect(0,0,256,256);let s="#17120f",o=124,a=e==="miedo"||e==="sorpresa";n.lineCap=n.lineJoin="round";for(let c of[-1,1]){let u=128+c*37;if(!t||e==="feliz"&&i>.5)n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.moveTo(u-12,o+3),n.quadraticCurveTo(u,o+(t?-11:9),u+12,o+3),n.stroke();else if(a&&(n.fillStyle="#f7f3ec",n.beginPath(),n.ellipse(u,o,17,23,0,0,7),n.fill(),n.strokeStyle=s,n.lineWidth=3,n.stroke()),n.fillStyle=s,n.beginPath(),n.ellipse(u,o,a?7:10.5,a?9:20,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u-3,o-(a?4:8),a?2:3.2,a?2.4:4.6,0,0,7),n.fill(),e==="enfado"||e==="triste"){n.globalCompositeOperation="destination-out",n.beginPath();let p=e==="enfado"?1:-1;n.moveTo(u-c*20,o-8+p*8),n.lineTo(u+c*20,o-14-p*4),n.lineTo(u+c*20,o-32),n.lineTo(u-c*20,o-32),n.closePath(),n.fill(),n.globalCompositeOperation="source-over"}let[h,f]={enfado:[10,-7],triste:[-9,5],miedo:[-11,1],sorpresa:[-12,-12],duda:c<0?[2,2]:[-9,-12],feliz:[-3,-2]}[e]??[0,0],d=o-37;n.strokeStyle=jr(r.pelo,.55),n.lineWidth=6,n.beginPath(),n.moveTo(u-c*14,d+h),n.lineTo(u+c*15,d+f),n.stroke(),n.strokeStyle="#d8574a88",n.lineWidth=3;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(u+c*14+p*7,o+25),n.lineTo(u+c*14+p*7-4,o+36),n.stroke();r.gafas&&(n.strokeStyle="#1d2026",n.lineWidth=5,n.beginPath(),n.roundRect(u-26,o-25,52,50,14),n.stroke())}r.gafas&&(n.beginPath(),n.moveTo(117,o-3),n.lineTo(139,o-3),n.stroke());let l=171;if(n.strokeStyle=s,n.lineWidth=5,r.barba){let c=u=>190-46*Math.min(1,Math.abs(u-128)/128)**2.4*1;n.fillStyle=r.pelo,n.beginPath(),n.moveTo(0,256);for(let u=0;u<=256;u+=8)n.lineTo(u,c(u)+(u/8%2?5:-3));n.lineTo(256,256),n.closePath(),n.fill(),n.lineWidth=2;for(let u=0;u<190;u++){let h=u*61.8%256,f=c(h)+4+u*37%70;n.strokeStyle=u%2?"#ffffff2c":"#00000038",n.beginPath(),n.moveTo(h,f),n.lineTo(h+(h-128)*.03,f+13),n.stroke()}n.fillStyle=r.pelo,n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.ellipse(128,l-11,27,6,0,0,7),n.fill()}if(i>.15)n.fillStyle="#3a0f12",n.beginPath(),n.ellipse(128,l,a?9:13,3+10*i,0,0,7),n.fill(),i>.5&&(n.fillStyle="#b84a50",n.beginPath(),n.ellipse(128,l+6*i,7,3.4*i,0,0,7),n.fill());else{let c={feliz:11,triste:-9,enfado:-5,miedo:-4,sorpresa:0}[e]??1;n.beginPath(),n.moveTo(113,l-c*.3),n.quadraticCurveTo(128,l+c,143,l-c*.3-(e==="duda"?5:0)),n.stroke()}}var nv=(()=>{let n;return()=>{if(n)return n;n=new mt(1,1,6,7),n.translate(0,.5,0);let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),r=(i<.35,1);e.setXYZ(t,e.getX(t)*r*(1.15-.15*i),i,e.getZ(t)*.42-.42*i*i*4)}return n.computeVertexNormals(),n}})(),ti=.272,cc=.25,Jr=.25;function iv(n,e,t){let i=e.peinado??"revuelto",r=[],s=new xe(e.pelo),o=new F(0,1,0),a=(f,d)=>{let p=new F(Tt(d)*Tt(f),wn(d),Tt(d)*wn(f)),x=y=>{let S=new F(Tt(y)*Tt(f),wn(y),Tt(y)*wn(f)),_=((Math.abs(Tt(y))/ti)**4+(Math.abs(wn(y))/cc)**4)**-.25;return S.multiplyScalar(_)},m=x(d),g=x(d+.05).sub(m).normalize();return{P:m,t:g,n:p}},l=(f,d,p,x,m,g=0)=>{let{P:y,t:S,n:_}=a(f,d),w=new F().crossVectors(_,S),b=S.clone().multiplyScalar(wn(m)).addScaledVector(_,Tt(m)).addScaledVector(w,g).normalize(),v=new F().crossVectors(b,_).normalize(),M=new F().crossVectors(v,b),R=new Et().makeBasis(v,b,M),A={};s.getHSL(A),r.push({q:new ui().setFromRotationMatrix(R),p:y.addScaledVector(_,-.012),s:[x,p,x],c:new xe().setHSL(A.h+(t()-.5)*.02,A.s*(.8+.3*t()),Math.min(.92,A.l*(.62+.75*t())))})},c=e.gorro,u=f=>Math.abs(Math.atan2(Tt(f),wn(f)))<1.05,h=()=>{let f=[[ti+.012,.375],[ti+.012,.425]];for(let p=1;p<=8;p++)f.push([ti-.073+.085*wn(p/8*Gt/2),.427+.085*Tt(p/8*Gt/2)]);f.push([.001,.515]),n.add(Y(new zt(f.map(p=>new se(...p)),40),ni(L(jr(e.pelo,.7),{r:.85}),"piel")));let d=Y(new ye(ti*1.02,ti*.98,.26,28,1,!0,Gt*.5+.5,Gt-1),tr(jr(e.pelo,.5)),0,Jr+.02,0);n.add(d)};if(i==="rizado"){h();let f=[];for(let d=0;d<230;d++){let p=t()*2*Gt,x=Math.abs(Math.atan2(Tt(p),wn(p)))<1.35?t()*1.02:t()*1.62;if(c&&x<1)continue;let{P:m,n:g}=a(p,x);f.push({p:m.addScaledVector(g,.01+t()*.045).toArray().map((y,S)=>y+(S===1?Jr:0)),s:.03+t()*.032,c:s.clone().multiplyScalar(.6+.8*t())})}n.add(St(new nn(1,2),ni(L("#ffffff",{r:.8}),"tela"),f))}else if(i!=="calvo"){let f=i==="corto"||i==="mono",d=i==="cresta",p=[[.12,10],[.38,16],[.66,22],[.95,26],[1.25,24],[1.55,20],[1.8,16]];for(let[g,y]of p)for(let S=0;S<y;S++){let _=S/y*2*Gt+t()*.3,w=g+(t()-.5)*.2;if(u(_)&&w>.8||c&&w<1.05)continue;if(d&&Math.abs(Tt(_))*Tt(w)>.42&&w<1.1){l(_,w,.09,.03,.1);continue}let v=i==="largo"&&w>.9?.42+t()*.18:d?.24+t()*.08:f?.13+t()*.05:.19+t()*.11,M=d?1.15:i==="largo"?.08+t()*.12:f?.12+t()*.2:w<.8?.35+t()*.6:.2+t()*.4;l(_,w,v,.062+t()*.034,M,(t()-.5)*(f||i==="largo"?.4:.9))}if(!d)for(let g=0;g<15;g++){let y=(g/14-.5)*2.3+(t()-.5)*.08;l(y,c?1:.82+t()*.12,(f?.09:.105)+t()*.065,.058+t()*.026,.12+t()*.16,(t()-.5)*.5)}let x=new Un(nv(),ni(L("#ffffff",{r:.7,dos:!0}),"piel"),r.length),m=new Et;if(r.forEach((g,y)=>{m.compose(g.p.setY(g.p.y+Jr),g.q,new F(...g.s)),x.setMatrixAt(y,m),x.setColorAt(y,g.c)}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x),h(),i==="mono"){let g=[];for(let y=0;y<60;y++){let S=t()*7,_=Math.acos(2*t()-1);g.push({p:[Tt(_)*wn(S)*.1,.55+wn(_)*.09,-.16+Tt(_)*Tt(S)*.1],s:[.035,.05,.035],r:[S,_,0],c:s.clone().multiplyScalar(.6+.7*t())})}n.add(St(new nn(1,1),ni(L("#ffffff",{r:.7}),"tela"),g))}}if(c){let f=tr(typeof e.gorro=="string"?e.gorro:jr(e.ropa,.7)),d=new zt([[.001,.3],[.1,.29],[.2,.25],[.275,.16],[.295,.04]].reverse().map(g=>new se(...g)),60),p=d.attributes.position;for(let g=0;g<p.count;g++){let y=Math.atan2(p.getX(g),p.getZ(g)),S=1+.014*Tt(y*34);p.setX(g,p.getX(g)*S),p.setZ(g,p.getZ(g)*S)}d.computeVertexNormals();let x=Y(d,f,0,Jr+.07,-.01),m=Y(new He(.29,.034,10,60),f,0,Jr+.13,-.01);m.rotation.x=Gt/2,m.scale.z=1.7,n.add(x,m)}}var Yd=["sudadera","chaqueta","sudadera","jersey","camiseta"];function $d(n){let e=n,t=cn(n.nombre+"barrio"),i=$r(n),r=new J,s=[...String(n.nombre)].reduce((k,G)=>k*31+G.codePointAt(0)>>>0,7);i&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&jr(n.armadura,.55))??n.pantalon});let o=i?n.traje&&!n.pecho&&!n.tunica&&!n.bata?"traje":"liso":Yd.includes(n.prenda)?n.prenda:n.pecho?"jersey":n.nombre?.startsWith("Vecino")?Yd[s%5]:"sudadera",a=n.armadura&&!n.tunica?ni(L(n.ropa,{m:.7,r:.4}),"piel"):tr(n.ropa),l=tr(jr(n.ropa,.74)),c=tr(n.pantalon,.95),u=Xd(n.mascara??n.piel),h=n.armadura?ni(L(jr(n.armadura,.55),{m:.6,r:.45}),"piel"):Xd(n.piel),f=tr("#e4ddd0"),d=new J;d.position.y=.8,r.add(d);let p=new J;d.add(p);let x=(k,G,W=0,te=0,de=0,Te=0,j=0)=>(G.position.set(W,te,de),G.rotation.set(Te,0,j),k.add(G),G);if(o==="chaqueta"||o==="traje"){x(p,pn(.76,.79,.38,o==="traje"?tr("#e9e6de"):f,{s:s%7,arruga:.005}),0,.4,0);for(let k of[-1,1])x(p,pn(o==="traje"?.335:.3,.82,.44,a,{s:k+s%5,r:.04,arruga:o==="traje"?.003:.011}),k*(o==="traje"?.244:.262),.4,0),o==="traje"&&x(p,pn(.09,.44,.03,l,{r:.012,arruga:0}),k*.1,.56,.222,0,k*-.2);if(x(p,pn(.8,.82,.2,a,{s:3,arruga:.006}),0,.4,-.125),o==="traje"){let k=ni(L("#8f2226",{r:.5}),"tela");x(p,pn(.085,.46,.02,k,{r:.008,arruga:0}),0,.47,.2),x(p,pn(.1,.07,.035,k,{r:.012,arruga:0}),0,.73,.2)}else{let k=Y(new He(.235,.05,10,40,Gt*1.45),a,0,.8,-.02);k.rotation.set(Gt/2,0,Gt*.77+Gt/2+0),p.add(k);for(let G of[-1,1])for(let W=0;W<14;W++)x(p,V(.012,.02,.012,L("#b9b4a6",{m:.8,r:.35}),.002),G*.118,.04+W*.055,.226)}}else if(x(p,pn(.8,.8,.41,a,{s:s%7,r:.045,arruga:o==="camiseta"?.006:.011,baja:1}),0,.4,0),o!=="liso"&&o!=="camiseta"&&x(p,pn(.79,.085,.405,l,{canale:.004,arruga:0,r:.03}),0,.03,0),o==="sudadera"){let k=x(p,pn(.46,.2,.035,a,{r:.016,arruga:.003}),0,.2,.213);k.scale.y=1;for(let W of[-1,1])x(p,pn(.012,.17,.02,l,{r:.004,arruga:0}),W*.222,.215,.225,0,W*-.22);let G=Y(new He(.235,.062,12,44),a,0,.8,-.015);G.rotation.x=Gt/2-.16,G.scale.set(1.12,.86,1.1),p.add(G),x(p,pn(.5,.3,.13,a,{r:.06,arruga:.012,s:2}),0,.67,-.25,.1);for(let W of[-1,1])x(p,Y(new ye(.0095,.0095,.23,8),f),W*.085,.6,.222,-.02,W*.05),x(p,Y(new ye(.013,.013,.035,8),L("#8d8a82",{m:.8,r:.3})),W*.091,.475,.224)}else if(o==="jersey"||o==="camiseta"){let k=Y(new He(.225,.028,10,40),l,0,.8,0);if(k.rotation.x=Gt/2,k.scale.y=.78,p.add(k),o==="jersey"&&!n.pecho)for(let G of[.42,.5])x(p,pn(.808,.05,.42,G<.45?f:l,{r:.03,arruga:.006}),0,G,0)}let m=new J;m.position.y=.8,p.add(m);let g=.085,y=[[.001,0],[ti-g,0]];for(let k=1;k<=8;k++)y.push([ti-g+g*Tt(k/8*Gt/2),g-g*wn(k/8*Gt/2)]);for(let k=0;k<=8;k++)y.push([ti-g+g*wn(k/8*Gt/2),cc*2-g+g*Tt(k/8*Gt/2)]);y.push([.001,cc*2]);let S=Y(new zt(y.map(k=>new se(...k)),48),u);m.add(S);let _=new OffscreenCanvas(512,512),w=_.getContext("2d");w.scale(2,2);let b=new dn(_);b.colorSpace=Dt,b.anisotropy=8;let v=1.86,M=new Ve(new ye(ti+.002,ti+.002,.46,40,1,!0,-v/2,v),new _n({map:b,transparent:!0,depthWrite:!1,roughness:.6}));M.position.y=Jr,m.add(M),!n.capucha&&!n.mascara&&iv(m,n,t);let R=(k,G)=>{let W=new J,te=new J;return te.position.y=-k,W.add(te),W.b=te,W},A=o==="camiseta",T=o==="traje"||A?.004:.013,P=[-1,1].map(k=>{let G=R(.2,.4);x(G,pn(.385,.44,.4,a,{s:k+3,r:.045,arruga:T}),0,-.02,0);let W=G.b;return A?x(W,pn(.35,.4,.365,h,{r:.045,arruga:0}),0,-.2,0):(x(W,pn(.375,.3,.39,a,{s:k+9,r:.045,arruga:T*1.2,baja:1}),0,-.125,0),x(W,pn(.35,.07,.365,l,{canale:o==="traje"?0:.004,r:.025,arruga:0}),0,-.285,0),x(W,pn(.325,.13,.34,h,{r:.045,arruga:0}),0,-.36,0)),G.position.set(k*.597,.6,0),p.add(G),G}),C=tr(["#2b2a2c","#7a2a26","#3c4a63","#5a4532"][s%4],.7),N=ni(L("#ded8ca",{r:.8}),"tela"),I=[-1,1].map(k=>{let G=R(.4,.4);return x(G,pn(.392,.43,.4,c,{s:k+5,r:.04,arruga:.008}),0,-.195,0),x(G.b,pn(.4,.31,.41,c,{s:k+11,r:.04,arruga:.015,baja:1}),0,-.14,0),x(G.b,pn(.37,.1,.46,C,{r:.04,arruga:0}),0,-.325,.03),x(G.b,pn(.385,.04,.48,N,{r:.012,arruga:0}),0,-.38,.03),G.position.set(k*.2,0,0),d.add(G),G});(i||n.pecho||n.capa||n.corona||n.escudo||n.capucha)&&Hs({...e,traje:e.traje},{K:{cinto:.15,cab:[ti,cc,ti],cuello:.8,hy:.8,sb:.6,brazo:[.4,.4,.21,.2],pierna:[.4,.4,.2,.2],sp:.2,cad:.8,ez:.52},tr:p,cab:m,cad:d,bra:P,pie:I,cy:Jr,P:[[0,-.05],[.38,-.02],[.4,.05],[.4,.4],[.4,.74],[.24,.8],[0,.81]],M:(k,G={})=>ni(L(k,{r:.85,...G}),"tela")}),n.mochila&&x(p,pn(.56,.6,.24,tr("#8a6a3c"),{r:.07}),0,.4,-.33),n.ser==="nino"&&r.scale.setScalar(.74);let U="";return{g:r,cad:d,tr:p,cab:m,bra:P,pie:I,pinta:(k,G,W)=>{let te=k+G+W.toFixed(1);te!==U&&(U=te,n.mascara?Vs(w,k,G,n):tv(w,k,G,W,n),b.needsUpdate=!0)},alto:n.ser==="nino"?1.55:2.1}}var Zu=new Map;function rv(n){if(Zu.has(n))return Zu.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),r=cn(n),s=a=>`rgb(${a},${a},${a})`;if(n==="tablones")for(let a=0;a<16;a++){i.fillStyle=s(205+r()*40),i.fillRect(0,a*32,e,32);let l=i.createLinearGradient(0,a*32,0,a*32+32);l.addColorStop(0,"#0009"),l.addColorStop(.16,"#0000"),l.addColorStop(1,"#fff3"),i.fillStyle=l,i.fillRect(0,a*32,e,32);for(let c=0;c<12;c++)i.fillStyle=`rgba(0,0,0,${r()*.12})`,i.fillRect(r()*e,a*32+4+r()*26,40+r()*160,1)}if(n==="pizarras")for(let a=0;a<16;a++)for(let l=-1;l<12;l++)i.fillStyle=s(110+r()*110),i.fillRect(l*46+(a%2?23:0),a*32,45,31),i.fillStyle="#0007",i.fillRect(l*46+(a%2?23:0),a*32+27,45,5);if(n==="cesped"){i.fillStyle="#5a6a3a",i.fillRect(0,0,e,e);for(let a=0;a<15e3;a++)i.fillStyle=["#6f7c43","#4b5b30","#808a4e","#3f4c2a","#8d8a55"][r()*5|0],i.fillRect(r()*e,r()*e,1.4,3+r()*6)}if(n==="losas")for(let a=0;a<4;a++)for(let l=0;l<4;l++){i.fillStyle=s(165+r()*35),i.fillRect(l*128,a*128,128,128),i.strokeStyle="#0008",i.lineWidth=4,i.strokeRect(l*128,a*128,128,128);for(let c=0;c<160;c++)i.fillStyle=`rgba(0,0,0,${r()*.13})`,i.fillRect(l*128+r()*124,a*128+r()*124,2,2)}let o=new dn(t);return o.colorSpace=Dt,o.wrapS=o.wrapT=Nn,o.anisotropy=8,Zu.set(n,o),o}var Mr=(n,e,t,i,r=.9)=>{let s=rv(e).clone();s.repeat.set(t,i),s.needsUpdate=!0;let o=L(n,{r});return o.map=o.bumpMap=s,o.bumpScale=2.4,o},Xt=(n,e,t=0,i=0,r=0,s=0)=>(e.position.set(t,i,r),e.rotation.y=s,n.add(e),e);function sv(n,e){let t=new J,i=3.6+n()*1.2,r=2.9+(n()<.5?1.7:0),s=4.4+n(),o=1.5+n()*.7,a=["#8f9c8a","#a08a6a","#6f8590","#9a6a58","#b3aa94","#5f7468"][n()*6|0],l=Mr(a,"tablones",1,r/2.2),c=L("#d6cfbf",{r:.85}),u=Mr(["#5d4a44","#4a4f57","#7a4238"][n()*3|0],"pizarras",2,1.6);Xt(t,V(i,r,s,l,0),0,r/2,0),Xt(t,V(i+.12,.3,s+.12,L("#77736a",{r:1}),0),0,.15,0);for(let g of[-1,1])for(let y of[-1,1])Xt(t,V(.12,r,.12,c,0),g*i/2,r/2,y*s/2);let h=new qt;h.moveTo(-i/2,0),h.lineTo(i/2,0),h.lineTo(0,o),h.closePath();let f=new Ve(new Vn(h,{depth:s,bevelEnabled:!1}),Mr(a,"tablones",.45,.45));f.castShadow=!0,Xt(t,f,0,r,-s/2);let d=Math.hypot(i/2+.3,o*(1+.6/i)),p=Math.atan2(o,i/2);for(let g of[-1,1]){let y=V(d,.1,s+.7,u,0);y.rotation.z=-g*p,y.position.set(g*(i/4+.06),r+o/2-.01,0),t.add(y)}let x=(g,y,S,_,w=1)=>{let b=new J,v=e&&n()<.62,M=v?L("#ffcf85",{e:"#ff9d3a",ei:1.5+n()}):L("#26323c",{r:.12,m:.3});Xt(b,V(.72*w,.95*w,.05,M,0));for(let[R,A,T,P]of[[.86,.08,0,.5],[.92,.1,0,-.5],[.08,1.05,-.4,0],[.08,1.05,.4,0],[.72,.035,0,0],[.035,.95,0,0]])Xt(b,V(R*w,A*w,.1,c,0),T*w,P*w,.03);Xt(t,b,g,y,S,_)};for(let g of r>4?[1.55,3.7]:[1.55]){x(-i*.28,g,s/2+.02,0),x(i*.28,g,s/2+.02,0);for(let y of[-s*.25,s*.2])x(i/2+.02,g,y,Gt/2),x(-i/2-.02,g,y,-Gt/2)}x(0,r+o*.36,s/2+.02,0,.62),Xt(t,V(.95,2,.08,L(["#5b2f24","#2f4a4a","#4a3a28"][n()*3|0],{r:.7}),.01),0,1.2,s/2+.04);for(let g of[-.54,.54])Xt(t,V(.1,2.1,.12,c,0),g,1.2,s/2+.06);Xt(t,V(2,.12,1.1,L("#8a8478",{r:1}),0),0,.2,s/2+.5);let m=V(2.2,.08,1.2,u,0);m.rotation.x=.18,m.position.set(0,2.55,s/2+.5),t.add(m);for(let g of[-.95,.95])Xt(t,V(.1,2.3,.1,c,0),g,1.35,s/2+.95);return Xt(t,V(.5,1.5,.5,Mr("#8a5a48","pizarras",.5,1),0),i*.26,r+o*.75,-s*.2),t}function $u(n){let e=new J,t=1.5+n()*.8,i=Y(new ye(.09,.17,t+.5,9),L("#4d3d2e",{r:1}),0,t/2,0),r=[],s=["#4a5f34","#5b6b35","#3f5531","#6d7038"][n()*4|0];e.add(i);let o=[...Array(6)].map(()=>[(n()-.5)*1.3,t+.5+n()*1.2,(n()-.5)*1.3,.55+n()*.4]);for(let a=0;a<620;a++){let l=o[a%6],c=n()*7,u=Math.acos(2*n()-1),h=l[3]*(.75+.3*n());r.push({p:[l[0]+Tt(u)*wn(c)*h,l[1]+wn(u)*h*.85,l[2]+Tt(u)*Tt(c)*h],r:[n()*6,n()*6,n()*6],s:.1+n()*.09,c:new xe(s).multiplyScalar(.55+.8*n())})}return e.add(St(new fi(1,5),L("#ffffff",{r:1,dos:!0}),r)),e}function Jd(n,e,t){let i=new J,r=[],s=e.noche,o=Y(new It(160,160),Mr("#a6a58e","cesped",40,40,1));o.rotation.x=-Gt/2,i.add(o);let a=Y(new It(6.4,120),L("#d2d2d6",{mapa:Lt("asfalto"),rep:[2,38],r:e.clima==="lluvia"?.22:.8,relieve:1.5}),0,.012,-40);a.rotation.x=-Gt/2,i.add(a);let l=[];for(let y=0;y<16;y++)l.push({p:[0,.02,9-y*4.4]});i.add(St(new pt(.13,.008,1.7),L("#b8b19c",{r:1}),l,!1));let c=[];for(let y of[-1,1]){let S=V(1.7,.16,120,Mr("#a9a59b","losas",1.3,90,1),0);Xt(i,S,y*4.05,.06,-40);for(let _=-2;_<7;_++){let w=2-_*6.6;Xt(i,sv(n,s),y*(9.2+n()*.8),0,w,-y*Gt/2),Xt(i,$u(n),y*(5.7+n()*.5),0,w+3.3),_%2===0&&(Xt(i,t(s),y*3.5,.1,w+1.6),r.push([y*3.5,3.1,w+1.6]));for(let b=0;b<9;b++)Math.abs(b-4)>1&&c.push({p:[y*5.1,.5,w-2.2+b*.55],s:[.05,.8,.16]});for(let b of[.35,.68])for(let v of[-1.65,1.65])c.push({p:[y*5.13,b,w+v],s:[.04,.07,1.35]})}for(let _=0;_<5;_++){let w=4-_*9;Xt(i,Y(new ye(.09,.12,6.4,8),L("#54483a",{r:1})),y*4.75,3.2,w),Xt(i,V(1.3,.1,.1,L("#54483a",{r:1}),0),y*4.75,6,w);for(let b of[-.5,.5])if(_<4){let v=new ln([[0,6.08,w],[0,5.5,w-4.5],[0,6.08,w-9]].map(M=>new F(y*4.75+b,M[1],M[2])));i.add(new Ve(new sn(v,14,.014,4),L("#15161a",{r:1})))}}}i.add(St(new pt(1,1,1),L("#cfc8b8",{r:.95}),c));let u=new J,h=Mr("#a8a18c","losas",1.2,4),f=Mr("#4d5560","pizarras",2,3),d=L("#8b8472",{r:1});Xt(u,V(3.2,11,3.2,h,0),0,5.5,0);for(let y of[4.2,7.6,11])Xt(u,V(3.5,.28,3.5,d,0),0,y,0);for(let y of[-1,1])for(let S of[-1,1])Xt(u,V(.42,11.4,.42,d,0),y*1.6,5.7,S*1.6),Xt(u,Y(new mt(.3,1.3,4),f),y*1.6,12,S*1.6,Gt/4);Xt(u,Y(new mt(2.05,6.2,4),f),0,14.2,0,Gt/4),Xt(u,V(.07,1.1,.07,L("#b99a4a",{m:.7,r:.4}),0),0,17.7,0),Xt(u,V(.55,.07,.07,L("#b99a4a",{m:.7,r:.4}),0),0,17.9,0);for(let y=0;y<6;y++)Xt(u,V(.95,.09,.1,L("#2a2622"),0),0,8.4+y*.3,1.66);let p=Y(new ye(1.05,1.05,.12,48),L("#d9cfae",{r:.7,...s&&{e:"#ffc873",ei:.55}}),0,6,1.64);p.rotation.x=Gt/2,u.add(p);let x=Y(new He(1.08,.1,10,48),L("#4b3b2a",{r:.8}),0,6,1.7);u.add(x);for(let y=0;y<12;y++){let S=y*Gt/6,_=V(.06,y%3?.16:.28,.04,L("#2a211a"),0);_.position.set(Tt(S)*.84,6+wn(S)*.84,1.72),_.rotation.z=-S,u.add(_)}for(let[y,S]of[[.52,-.12],[.76,.02]]){let _=V(.07,y,.05,L("#1d1712"),0);_.position.set(Tt(S)*y/2,6+wn(S)*y/2,1.76),_.rotation.z=-S,u.add(_)}Xt(u,V(1.3,2.5,.12,L("#4a3423",{r:.9}),0),0,1.25,1.64),Xt(u,V(5.4,4.6,8,h,0),0,2.3,-5);let m=new qt;m.moveTo(-2.9,0),m.lineTo(2.9,0),m.lineTo(0,2.6),m.closePath();let g=new Ve(new Vn(m,{depth:8.4,bevelEnabled:!1}),f);return g.castShadow=!0,Xt(u,g,0,4.6,-9.2),Xt(i,u,0,0,-24),{g:i,luces:r,viejo:!0}}function jd(n){let e=new J,t={t:{value:0}},i=new kn({side:Mt,fog:!1,uniforms:t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;${Zd}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
float red(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h2(n+g);o=.5+.45*sin(t*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float d=length(w-cameraPosition);vec2 p=w.xz*.42+vec2(fb(vec3(w.xz*.35,t*.12)),fb(vec3(w.zx*.35,t*.1+9.)))*2.6;float r1=red(p),r2=red(p*2.3+4.),n=fb(vec3(w.xz*.22,t*.06)),fi=fb(vec3(w.xz*2.6,t*.3));vec3 c=mix(vec3(.012,.085,.115),vec3(.05,.27,.32),n*1.25);float l=smoothstep(.09,.0,r1)*smoothstep(.38,.7,n+.25*fi)+.38*smoothstep(.1,.0,r2)*smoothstep(.35,.7,fi);c+=vec3(.5,.82,.82)*l*.85+vec3(.05,.14,.15)*fi;c=mix(c,vec3(.03,.16,.2),smoothstep(14.,62.,d)*.92);gl_FragColor=vec4(c,1.);}`}),r=new Ve(new It(170,170),i);r.rotation.x=Gt/2,r.position.set(0,n,-20),r.userData.cielo=!0,e.add(r);let s=new rn({color:"#0a2830",transparent:!0,opacity:.8,fog:!1}),o=new J,a=new Ve(new zt([[.001,-4.4],[.16,-4.2],[.22,-3.2],[.5,-2],[.95,-.4],[1.12,1.1],[.98,2.5],[.55,3.5],[.001,3.85]].map(p=>new se(...p)),30),s);a.rotation.x=Gt/2,a.scale.z=.55,o.add(a);let l=(p,x,m,g)=>{let y=new qt;y.moveTo(0,.3),y.quadraticCurveTo(m*.6,.35,m,-.55),y.quadraticCurveTo(m*.5,-.35,0,-.35);let S=new Ve(new pi(y,12),s.clone());return S.material.side=Mt,S.rotation.set(Gt/2,0,0),S.position.set(p,0,x),g&&(S.scale.x=-1),o.add(S),S},c=[l(.85,1.3,2.5),l(-.85,1.3,2.5,1)],u=[l(.05,-4.2,1.35),l(-.05,-4.2,1.35,1)];e.add(o);let h=160,f=new Un(new ue(1,8,6),s,h),d=new Kt;return f.frustumCulled=!1,e.add(f),e.traverse(p=>{p.castShadow=!1,p.userData.adorno=!0}),{g:e,pon(p){t.t.value=p,o.position.set(-6+p*.55,n-1.25+.15*Tt(p*.5),-15),o.rotation.set(.05*Tt(p*.7),Gt/2-.35,.12*Tt(p*.5)),c.forEach((x,m)=>{x.rotation.y=(m?-1:1)*.28*Tt(p*.9)}),u.forEach(x=>{x.rotation.x=Gt/2+.3*Tt(p*1.1)});for(let x=0;x<h;x++){let m=x*2.399,g=.4+2.6*Math.sqrt(x/h),y=p*.25+x%2*2.6;d.position.set(5+Tt(y)*3+wn(m)*g,n-2.2+Tt(m*3+p)*.35,-22+wn(y)*2+Tt(m)*g*.6),d.rotation.y=y+Gt/2,d.scale.set(.05,.06,.17),d.updateMatrix(),f.setMatrixAt(x,d.matrix)}f.instanceMatrix.needsUpdate=!0}}}var En=Math.sin,Kr=Math.cos,Ht=Math.PI,Kd="#d9ccb6",ki=(n,e,t=0,i=0,r=0)=>{let s=new Ve(n,e);return s.castShadow=s.receiveShadow=!0,s.position.set(t,i,r),s.userData.hecho=!0,s};function uc(n,e,t,i=0){let r=new ln(n.map(u=>new F(...u))),s=48,o=12,a=new sn(r,s,e,o),l=a.attributes.position,c=new F;for(let u=0;u<=s;u++){let h=u/s,f=.3+.7*En(Ht*(.1+.8*h));r.getPointAt(h,c);for(let d=0;d<=o;d++){let p=u*(o+1)+d,x=d/o*2*Ht,m=f*(1+.2*En(x*3+h*8+i)+.1*En(x*7-h*14));l.setXYZ(p,c.x+(l.getX(p)-c.x)*m,c.y+(l.getY(p)-c.y)*m,c.z+(l.getZ(p)-c.z)*m)}}return a.computeVertexNormals(),ki(a,t)}function hc(n,e,t=44,i=20){let r=[],s=[];for(let a=0;a<=i;a++)for(let l=0;l<=t;l++)r.push(...e(l/t,a/i));for(let a=0;a<i;a++)for(let l=0;l<t;l++){let c=a*(t+1)+l;s.push(c,c+t+1,c+1,c+1,c+t+1,c+t+2)}let o=new Bt;return o.setAttribute("position",new Ye(r,3)),o.setIndex(s),o.computeVertexNormals(),ki(o,n)}function Qd(n,{K:e,tr:t,cad:i,P:r,M:s}){let o=e.ez??.6,a=s(n.toga,{r:.95}),l=s("#4c164e",{r:.8});a.side=Mt;let c=x=>{for(let m=1;m<r.length;m++)if(r[m][1]>=x){let[g,y]=r[m-1],[S,_]=r[m];return g+(S-g)*(x-y)/Math.max(.001,_-y)}return r.at(-2)?.[0]??.2},u=(x,m)=>Math.sqrt(Math.max(4e-4,c(m)**2-x*x))*o+.022,h=e.hy+.04;for(let x=0;x<6;x++){let m=.05-x*.028,g=Array.from({length:7},(y,S)=>{let _=S/6,w=.15-.31*_,b=Math.max(-.04,Math.min(h,h-(h-.03)*_**1.15+m*En(Ht*Math.min(1,_*1.2))));return[w,b,u(w,b)+.006*(x%3)+.004]});t.add(uc(g,.016+.008*(x*7%3)/2,a,x*1.7))}for(let x of[1,-1])t.add(hc(a,(m,g)=>{let y=.07+m*(.15+.03*g),S=h+.035-g*(x>0?.5:.6)-.02*m,_=u(Math.min(y,c(S)*.9),S),w=.016*En(m*Ht*7+g*2)*(.3+g);return[y,S,x*(_+.008+w)]}));t.add(uc([[.16,h-.03,u(.1,h)-.01],[.15,h+.045,0],[.16,h-.03,-u(.1,h)+.01]],.048,a));for(let x of[-.072,.05])t.add(uc(Array.from({length:6},(m,g)=>{let y=-.02+g/5*h;return[x,y,u(x,y)-.012]}),.012,l));t.add(uc(Array.from({length:6},(x,m)=>{let g=.06+m/5*(h-.06),y=.07;return[y,g,u(y,g)+.032]}),.009,l));let f=["sentado","escribe"].includes(n.hace),d=Math.max(r[1]?.[0]??.16,.15)*1.12,p=Math.max(e.sp+e.pierna[2]*1.5,d);if(f){let x=e.pierna[0]*1.02;i.add(hc(a,(m,g)=>{let y=(m*2-1)*Ht*.62,S=-.02+g*x,_=1+.045*En(m*Ht*9+g*3)*(.4+g);return[En(y)*p*1.08*_,Kr(y)*(e.pierna[2]*1.55)*_+.02,S]})),i.add(hc(a,(m,g)=>{let y=(m*2-1)*Ht*.62,S=1+.09*En(m*Ht*11)*g;return[En(y)*p*1.08*S,Kr(y)*e.pierna[2]*1.55*S*(1-g)+.02-g*e.cad*.6,x-.07*g+.075*En(m*Ht*9)**2*g*.5+Kr(y)*.05*(1-g)-.02]}))}else{let x=e.cad*.9,m=Math.max(r[2][0],.12)*1.08,g=Math.max(m*1.32,(e.sp+e.pierna[2])*1.3);i.add(hc(a,(y,S)=>{let _=y*2*Ht,w=(m*1.12+(g*1.1-m*1.12)*Math.min(1,S*2.2))*(1.02+.06*S*En(y*Ht*28)+.02*En(y*Ht*14+S*5));return[En(_)*w,.08-S*x,Kr(_)*w]},112,16))}}function ep({K:n,cab:e,cy:t}){let[i,r,s]=n.cab,o=[L("#2f6b1d",{r:.5}),L("#4c8c28",{r:.5})],a=t+r*.46,l=.93;for(let d of o)d.side=Mt;let c=[],u=[];for(let d=0;d<=8;d++){let p=d/8,x=.26*En(Ht*p**.8),m=.18*En(Ht*p);c.push(p,m+x*.35,-x,p,m,0,p,m+x*.35,x)}for(let d=0;d<8;d++)for(let p of[0,1]){let x=d*3+p;u.push(x,x+3,x+4,x,x+4,x+1)}let h=new Bt;h.setAttribute("position",new Ye(c,3)),h.setIndex(u),h.computeVertexNormals();let f=d=>new F(En(d)*i*l,a+Kr(d)*r*.1,Kr(d)*s*l);for(let d of[-1,1])for(let p=0;p<20;p++){let x=d*(Ht-.15-p/20*(Ht-.55)),m=f(x),g=f(x-d*.1).sub(m).normalize(),y=new F(m.x,0,m.z).normalize();for(let S of[-1,1]){let _=g.clone().addScaledVector(y,.15).add(new F(0,S*(.45+.2*En(p*3)),0)).normalize(),w=y.clone().addScaledVector(_,-y.dot(_)).normalize(),b=ki(h,o[(p+(S>0))%2]);b.position.copy(m).addScaledVector(y,.004),b.scale.setScalar(i*.42),b.quaternion.setFromRotationMatrix(new Et().makeBasis(_,w,_.clone().cross(w))),e.add(b)}}}function tp({K:n,cab:e,cy:t}){let[i,r,s]=n.cab,o=L("#b08a3e",{m:.8,r:.32}),a=L("#1b140c",{r:.6}),l=L("#8c1f1f",{r:.8}),c=new J;c.position.set(0,t,0),o.side=Mt;let u=ki(new ue(1,36,18,0,2*Ht,0,Ht*.5),o,0,r*.12);u.scale.set(i*1.14,r*1.08,s*1.14),c.add(u);let h=ki(new He(1,.09,10,44),o,0,r*.13);h.rotation.x=Ht/2,h.scale.set(i*1.26,s*1.26,i*1.1),c.add(h);let f=ki(new ye(1,1.12,r*.95,30,1,!0,Ht*.42,Ht*1.16),o,0,-r*.34);f.scale.set(i*1.1,1,s*1.1),c.add(f);let d=ki(new ye(1,.92,r*.9,30,1,!0,-Ht*.36,Ht*.72),a,0,-r*.32);d.scale.set(i*1.08,1,s*1.1),c.add(d);for(let m of[-.3,-.15,0,.15,.3])c.add(ki(new ye(i*(m?.04:.07),i*(m?.04:.07),r*.9,8),o,En(Ht*m)*i*1.09,-r*.32,Kr(Ht*m)*s*1.11));let p=ki(new He(1,.05,8,30,Ht*.72),o,0,-r*.26);p.rotation.set(Ht/2,0,Ht*.14),p.scale.set(i*1.11,s*1.13,i),c.add(p);let x=ki(new He(1,.14,10,30,Ht*.9),l,0,r*.2);x.rotation.set(0,Ht/2,Ht*.05),x.scale.set(s*1.12,r*1.18,i*.9),c.add(x),e.add(c)}var ii=Math.sin,Qr=Math.cos,Ct=Math.PI,Ci={maniqui:"humano",ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},th=n=>{let e=new xe(n.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},nr={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},Ku={humano:nr,malla:{...nr,lados:7},abrigo:{...nr,faldon:[.19,.31,.5],solapa:!0},chistera:{...nr,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...nr,faldon:[.2,.4,.62],gola:!0},heroe:{...nr,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...nr,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...nr,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},Qu={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};Ku.manga={...Ku.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};Qu.manga=Qu.heroe;var ov={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},_e=(n,e,t=0,i=0,r=0,s)=>{let o=new Ve(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,r),s&&o.scale.set(...Array.isArray(s)?s:[s,s,s]),o.userData.hecho=!0,o},Ju=(n,e,t,i=1)=>{let r=n.map(([o,a])=>new se(Math.max(o,1e-4),a)),s=_e(new zt(t>9?new di(r).getPoints(28).map(o=>new se(Math.max(o.x,1e-4),o.y)):r,t),e);return s.scale.z=i,t===4&&(s.rotation.y=Ct/4),s},eh=(n,e,t,i,r)=>{let s=[];for(let o=0;o<=6;o++)s.push([e*ii(o/6*Ct/2),e*Qr(o/6*Ct/2)]);s.push([(e+t)/2,-n/2]);for(let o=0;o<=6;o++)s.push([t*Qr(o/6*Ct/2),-n-t*ii(o/6*Ct/2)]);return _e(new zt(s.map(([o,a])=>new se(Math.max(o,1e-4),a)).reverse(),r),i)};function np([n,e,t,i],r){let s=new J,o=new J,a=16,l=12,c=new Bt,u=new Float32Array((a+1)*(l+1)*3),h=new Float32Array(u.length),f=[];o.position.y=-n,s.add(o);for(let w=0;w<a;w++)for(let b=0;b<l;b++){let v=w*(l+1)+b;f.push(v,v+1,v+l+1,v+1,v+l+2,v+l+1)}c.setAttribute("position",new Dn(u,3)),c.setAttribute("normal",new Dn(h,3)),c.setAttribute("uv",new Dn(new Float32Array(u.length/3*2),2)),c.setIndex(f);let d=_e(c,r);d.frustumCulled=!1,s.add(d,_e(new ue(t,14,10),r)),s.b=o;let p=new F,x=new F,m=new F,g=new F,y=new F,S=new F(1,0,0),_=new F;return s.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=n;let w=-n*1.12;for(let b=0;b<=a;b++){let v=b/a,M=1-v,R=t+(i-t)*v;x.set(p.x*v*v,2*v*M*w+p.y*v*v,p.z*v*v),m.set(2*v*p.x,2*(M-v)*w+2*v*p.y,2*v*p.z).normalize(),y.crossVectors(m,S).normalize(),g.crossVectors(y,m);for(let A=0;A<=l;A++){let T=A/l*2*Ct,P=(b*(l+1)+A)*3;_.copy(g).multiplyScalar(Qr(T)).addScaledVector(y,ii(T)),u[P]=x.x+_.x*R,u[P+1]=x.y+_.y*R,u[P+2]=x.z+_.z*R,h[P]=_.x,h[P+1]=_.y,h[P+2]=_.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},s.dobla(),s}function ip([n,e,t,i],r,s,o,a){let l=new J,c=new J,u=(t+i)/2;if(c.position.y=-n,a){let h=V(t*2,n+t*.4,t*2,r,.015),f=V(i*1.96,e,i*1.96,s,.015);h.position.y=-n/2,f.position.y=-e/2,l.add(h),c.add(f)}else l.add(eh(n,t,u,r,o)),c.add(eh(e,u,i,s,o));return l.add(c),l.b=c,l}var rp={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},av={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function lv(n,e,t,i,r,s,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",u=(A,T,P,C,N,I)=>{n.beginPath(),n.ellipse(A,T,P,C,0,0,7),N&&(n.fillStyle=N,n.fill()),I&&(n.lineWidth=I,n.strokeStyle=c,n.stroke())},h=(A,T,P=c)=>{n.strokeStyle=P,n.lineWidth=T,n.beginPath(),n.moveTo(A[0],A[1]),A.length>4?n.quadraticCurveTo(A[2],A[3],A[4],A[5]):n.lineTo(A[2],A[3]),n.stroke()};n.clearRect(0,0,256,256),n.lineCap=n.lineJoin="round";let f=av[t]??9,[d,p]=rp[t]??[0,0],[x,m]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],g={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],y=new xe(s.piel),S=A=>"#"+A.getHexString(),_=S(y.clone().multiplyScalar(.62)),w=S(y.clone().multiplyScalar(.72).lerp(new xe("#b0323a"),.35)),b=["tubo","hueco","palo"].includes(a)?c:s.pelo;if(s.barba&&(n.fillStyle=s.pelo,n.beginPath(),n.moveTo(26,128),n.quadraticCurveTo(44,160,84,158),n.quadraticCurveTo(128,142,172,158),n.quadraticCurveTo(212,160,230,128),n.lineTo(236,256),n.lineTo(20,256),n.fill()),["punto","toon","barro","anime"].includes(a))for(let A of[-1,1])u(128+A*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(u(202,150,20,20,"#e8564a66"),u(54,150,20,20,"#e8564a66"));for(let A of[-1,1]){let T=128+A*x,P=m;if(a==="goma"||a==="toon"){let U=a==="goma"?32:33,O=(a==="goma"?46:38)*(l?1.12:1);if(!i)u(T,P,U,O,a==="goma"?"#fff":S(y),6),h([T-U+4,P+8,T,P+24,T+U-4,P+8],7);else{u(T,P,U,O,"#fff",6);let k=T-A*7,G=P+9,W=l?.62:1;u(k,G,13*W,(a==="goma"?24:15)*W,c),a==="goma"?(n.fillStyle="#fff",n.beginPath(),n.moveTo(k,G-2),n.lineTo(k+20,G-22),n.lineTo(k+22,G-4),n.fill()):u(k+4,G-5,4.5,4.5,"#fff")}}else if(a==="anime"){let O=l?45:41;if(!i)h([T-32,P+8,T,P+26,T+32,P+8],8);else{n.save(),u(T,P,32,O,"#fff"),n.clip();let k=s.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],G=n.createLinearGradient(0,P-40,0,P+40);G.addColorStop(0,"#1a1430"),G.addColorStop(.45,k),G.addColorStop(1,"#f4f7ff"),n.fillStyle=G,n.beginPath(),n.ellipse(T-A*3,P+3,25,O-2,0,0,7),n.fill(),u(T-A*3,P+5,l?7:11,l?11:17,"#160f22"),n.restore(),u(T+8,P-16,10,12,"#fff"),u(T-10,P+18,5,6,"#ffffffdd"),h([T-32-2,P-14,T,P-O-14,T+32+2,P-14],9),h([T+A*32,P-14,T+A*42,P-22],7)}}else if(a==="humano"||a==="ukiyo"){let O=l?15:a==="ukiyo"?6:10.5;i?(n.save(),n.beginPath(),n.moveTo(T-21,P+1),n.quadraticCurveTo(T,P-O*1.7,T+21,P),n.quadraticCurveTo(T,P+O*1.35,T-21,P+1),n.fillStyle="#f7f4ef",n.fill(),n.clip(),u(T,P-1,10.5,10.5,s.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),u(T,P-1,5,5,"#0d0a0a"),u(T+3.5,P-5,2.6,2.6,"#fff"),n.restore(),h([T-21-1,P,T,P-O*1.75,T+21+1,P-1],5),a==="humano"&&h([T-21+2,P-9,T,P-O*1.7-9,T+21-2,P-9],2,_)):h([T-21,P+1,T,P+8,T+21,P+1],4,_)}else if(a==="heroe")i?(n.fillStyle="#fff",n.beginPath(),n.moveTo(T-A*21,P+9),n.lineTo(T-A*19,P-4),n.lineTo(T+A*24,P-(l?18:11)),n.lineTo(T+A*14,P+13),n.closePath(),n.fill(),u(T,P+1,l?5:8,l?5:9,"#1d4fa0"),u(T,P+1,4,4,c),h([T-A*22,P-3,T+A*26,P-(l?21:13)],7)):h([T-22,P+4,T+22,P+4],7),h([T+A*34,150,T+A*22,176],3,_);else if(a!=="barro")if(a==="hueco")i?(n.fillStyle=c,n.beginPath(),n.moveTo(T-24,P),n.quadraticCurveTo(T,P-(l?40:22),T+24,P),n.quadraticCurveTo(T,P+(l?30:12),T-24,P),n.fill()):h([T-22,P,T+22,P],8);else if(a==="tubo")i?(n.lineWidth=11,n.strokeStyle=c,n.beginPath(),t==="feliz"?n.arc(T,P+10,19,Ct,2*Ct):n.ellipse(T,P,l?20:13,l?24:19,0,0,7),n.stroke()):h([T-20,P+4,T+20,P+4],11);else{let U=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);i?(l&&u(T,P,21*U,25*U,"#fff",5),u(T,P,(l?8:11)*U,(l?8:a==="recorte"?11:14)*U,c),!l&&a!=="recorte"&&u(T+4*U,P-5*U,3.6*U,3.6*U,"#fff")):h([T-14*U,P,T,P+10,T+14*U,P],8)}let C={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,N={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,I=a==="anime"?24:21;if(rp[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let U=a==="goma"?c:b;h([T-A*I,P-C+(t==="duda"&&A>0?2:d),T,P-C-6+(d+p)/2,T+A*I,P-C+(t==="duda"&&A>0?4:p)],N,U)}if(s.gafas){let U={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;n.lineWidth=a==="humano"?5:8,n.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",n.beginPath(),n.ellipse(T,P,Math.min(U,x+(U>40?6:-3)),U*.86,0,0,7),n.stroke(),A>0&&h([128-x+U*.9,P-4,128+x-U*.9,P-4],6)}}a==="goma"&&u(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(n.fillStyle=_,n.beginPath(),n.moveTo(128,116),n.lineTo(146,152),n.lineTo(118,152),n.fill()),a==="anime"&&h([128,168,125,172],4,_),a==="ukiyo"&&h([134,108,140,152,124,156],4,_);let v={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],M=a==="tubo"||a==="hueco"?c:"#5b1420",R=l?Math.max(r,.55):r;if(R>.15){let A=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*R,T=v*(l?.6:.9);n.fillStyle=M,n.beginPath(),["goma","toon","anime"].includes(a)&&!l?(n.moveTo(128-T,g-4),n.quadraticCurveTo(128,g+3,128+T,g-4),n.quadraticCurveTo(128+T*.7,g+A*1.25,128,g+A*1.25),n.quadraticCurveTo(128-T*.7,g+A*1.25,128-T,g-4)):n.ellipse(128,g,T,4+A*.8,0,0,7),n.fill(),M!==c&&(n.save(),n.clip(),u(128,g+A*1.1,T*.6,A*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(n.fillStyle="#fff",n.fillRect(128-T*.8,g-4-A,T*1.6,A*.95)),n.restore()),a==="humano"&&(n.lineWidth=6,n.strokeStyle=w,n.stroke())}else{let A=f*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),T={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(h([128-v,g-A*.4,128,g+A,128+v,g-A*.4-(t==="duda"?7:0)],T,["humano","ukiyo"].includes(a)?w:c),a==="goma"&&f>0)for(let P of[-1,1])h([128+P*v-8,g-A*.4-8,128+P*(v+8),g-A*.4+2],6);a==="humano"&&h([116,g+14,128,g+17,140,g+14],3,_)}}function sp(n,e,t,i,r,s){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,u=e.pelo==="puas",h=(x,m,g,y)=>n.add(_e(e.facetas?new nn(1,0):new ue(1,16,12),s,x*o,r+m*a,g*l,Array.isArray(y)?y:o*y)),f=(x,m,g,y,S,_,w)=>{let b=_e(new mt(S*o,y*a,e.facetas?4:10),s,x*o,r+m*a,g*l);b.rotation.set(_,0,w),n.add(b)};if(t.peinado==="calvo")return;let d=new J;d.position.y=r,d.rotation.x=-.5;let p=_e(new ue(1,c,14,0,2*Ct,0,1.42),s);if(p.scale.set(o*1.07,a*1.07,l*1.09),s.side=Mt,d.add(p),n.add(d),e.mono){h(0,1.12,-.35,[o*.34,a*.28,l*.34]),h(0,.98,-.3,o*.3);return}if(u){for(let x=0;x<7;x++){let m=(x-3)/3;f(m*.82,.62-Math.abs(m)*.22,.82-Math.abs(m)*.42,.62+i()*.3,.24,Ct+.32,m*.5+(i()-.5)*.3)}for(let x of[-1,1])f(x*1.02,.05,.3,1.15,.2,Ct,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let m=x/9*2*Ct;f(Qr(m)*.62,1+i()*.16,ii(m)*.5-.18,.62+i()*.35,.3,ii(m)*.7-.45,-Qr(m)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)h((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+i()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=_e(new ue(1,c,16),s,0,r-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(n.add(x),!u)for(let m of[-1,1])n.add(_e(new ue(1,14,12),s,m*o*(e.fina?.99:.97),r-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!u){h(0,.84,.3,[o*.82,a*.26,l*.6]);for(let m=0;m<8;m++){let g=(m-3.5)*.25;h(g,.84-g*g*.42+(g>.2?.05:0),.62-Math.abs(g)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)f(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let m=i()*2*Ct,g=.22+i()*.8,y=Math.sqrt(Math.max(0,1.1-g*g)),S=ii(m)*y;S>.45&&g<.62||h(Qr(m)*y,g,S-.05,.24+i()*.1)}}function ju(n,e,t,i,r){let[s,o,a]=e.cab,l=(u,h,f,d,p=28)=>n.add(_e(new ye(u,h,f,p),i,0,d,-a*.05)),c=t+o*.72;if(r==="chistera")l(s*1.8,s*1.8,.02,c),l(s*1.12,s*1.02,o*1.7,c+o*.85);else if(r==="cono")l(.004,s*2.1,o*.95,c+o*.3,32);else{let u=_e(new ue(1,28,12,0,2*Ct,0,Ct/2),i,0,t+o*.3,-a*.04,[s*1.14,o*.92,a*1.16]),h=_e(new ye(1,1,.16,24),i,0,t+o*.36,a*.9,[s*.85,o*.4,a*.75]);n.add(u,h)}}function ir(n,e,t,i,r=1){let s=new di(t.map(([u,h])=>new se(h*r,-u*e))).getPoints(20).reverse(),[o,a]=t[0],[l,c]=t.at(-1);n.add(_e(new zt(s,24),i),_e(new ue(a*r,18,14),i,0,-o*e,0),_e(new ue(c*r,18,14),i,0,-l*e,0))}var cv=[[0,.058],[.14,.066],[.34,.055],[.6,.059],[.85,.045],[1,.042]],uv=[[0,.042],[.2,.052],[.45,.044],[.78,.031],[1,.027]],hv=[[0,.078],[.22,.088],[.55,.078],[.82,.061],[1,.056]],fv=[[0,.056],[.22,.067],[.42,.061],[.72,.041],[1,.034]];function dv(n,e){let t=new J,i=(s,o,a,l,c,u,h=0)=>{let f=new J,d=new J;f.position.set(s,o,a),f.rotation.set(h,0,-n*u),f.add(_e(new Ft(c,l*.5,4,8),e,0,-l*.27,0)),d.position.y=-l*.54,d.rotation.z=-n*u*1.3,d.add(_e(new Ft(c*.88,l*.4,4,8),e,0,-l*.22,0)),f.add(d),t.add(f)},r=V(.03,.074,.07,e,.014);r.position.y=-.038,r.userData.hecho=!0,t.add(r);for(let s=0;s<4;s++)i(0,-.07,(s-1.5)*.0175,[.058,.07,.074,.066][3-s],.0092,.16+(3-s)*.03,(1.5-s)*.05);return i(-n*.008,-.018,.032,.058,.0112,.22,-.6),t}function pv([n,e],t,i,r){let s=new J,o=new J;return o.position.y=-n,ir(s,n,cv,t,r),ir(o,e,uv,t,r),i?ir(s,n,[[0,.064],[.14,.072],[.34,.062],[.55,.067]],i,r):s.add(_e(new ue(1,18,14),t,0,-.035,0,[.064*r,.082*r,.062*r])),s.add(o),s.b=o,s}function mv([n,e],t,i,r,s){let o=new J,a=new J;return a.position.y=-n,r?(ir(o,n,hv,t,s),ir(a,e,fv,t,s),ir(o,n,[[0,.095],[.3,.098],[.74,.083]],i,s),ir(a,e,[[.56,.056],[.78,.043],[1,.041]],r,s)):(ir(o,n,[[0,.098],[.25,.096],[.6,.08],[1,.064]],i,s),ir(a,e,[[0,.064],[.3,.065],[.7,.053],[1,.046]],i,s)),o.add(a),o.b=a,o}function gv([n,e,t],i,r){let s=new J,o=_e(new Ft(n*.55,t*.5,8,16),i,0,0,0,[1,1,.78]);o.rotation.x=Ct/2;let a=V(n*1.04,e*.24,t*.9,r,e*.11);return a.position.y=-e*.34,a.userData.hecho=!0,s.add(o,a,_e(new ye(n*.5,n*.56,e*.8,18),i,0,e*.42,-t*.18)),s}function xv(n,e,t,i,r,s){let o=_e(new He(e.rc*1.22,.013,8,32),r,0,.622,0);if(o.rotation.x=Ct/2,o.scale.y=.8,n.add(o),t.dorsal==null)return;let a=new OffscreenCanvas(256,256),l=a.getContext("2d");l.fillStyle="#"+r.color.getHexString(),l.font='900 190px "Arial Narrow", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(String(t.dorsal),128,140,236);let c=new dn(a);c.colorSpace=Dt,c.anisotropy=4;let u=new _n({map:c,transparent:!0,depthWrite:!1,roughness:.85});for(let[h,f,d]of[[0,.17,.39],[Ct,.22,.38]]){let p=new Ve(new ye(.23,.19,f,24,1,!0,h-.55,1.1),u);p.position.y=d,p.scale.z=e.ez*1.04,p.renderOrder=2,p.receiveShadow=!0,p.userData.hecho=!0,n.add(p)}}function op(n,e){let t=e==="maniqui";t&&(n={...n,piel:Kd,peinado:"calvo",gafas:!1,barba:!1,gorro:!1});let i=n.peinado==="largo"&&["persona","nino"].includes(n.ser),r={...Ku[Ci[e]],...i&&Qu[Ci[e]],...$r(n)&&Wd,...n.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=$r(n),o=cn(n.nombre+e),a=Math.floor(cn("forma"+n.nombre)()*3),l=n.ser==="robot",c=n.ser==="astronauta",u=r.lados??28,h=r.luz,f=(E,z={})=>{r.varillas&&(E="#0b0809");let Z=h?L("#0c1220",{r:.4,e:new xe(E).lerp(new xe("#ffffff"),.12),ei:1.7}):L(E,{r:.85,...z});return r.facetas&&(Z.flatShading=!0),r.plano&&(Z.side=Mt),Z};r.blanca&&(n={...n,piel:"#fdfcf8"}),t&&Object.assign(r,{ojos:!1,orejas:!1});let d=c?"#eef0f3":l?"#c9d2dc":n.bata??n.tunica??n.traje??n.armadura??n.ropa,p=c?"#dfe3e8":l?"#8d99a8":n.traje??(n.armadura&&"#"+new xe(n.armadura).multiplyScalar(.55).getHexString())??n.pantalon,x=l||n.armadura&&!n.tunica?{m:.7,r:.35}:{},m=f(d,x),g=f(p,x),y=n.armadura?f("#"+new xe(n.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):f(c?"#eef0f3":l?"#aeb9c6":n.piel,{r:.62,...l&&x}),S=n.mascara?f(n.mascara,{m:.72,r:.32}):f(l?"#aeb9c6":n.piel,{r:.62,...l&&x}),_=f(c?"#5a6470":l?"#59636f":r.negro?"#17151a":"#33291f",{r:.5}),w=f("#"+new xe(d).multiplyScalar(.68).getHexString()),b=f("#fbfaf6",{r:.7}),v=f("#17151a"),M=f(n.pelo,{r:.75}),R=new J,A=new J,T=new J,P=new J;A.position.y=r.cad,R.add(A),A.add(T),P.position.y=r.cuello,T.add(P);let[C,N,I]=r.cab.map((E,z)=>Ci[e]==="toon"?E*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][a][z]:E),U=ov[r.torso]?.[a]??r.torso,O=N*(r.miembro==="goma"||r.cubo?.92:.96);if(r.torso==="cubo"){let E=new Ve(new ye(.4,.5,.6,4),m);E.rotation.y=Ct/4,E.scale.z=1;let z=new J;z.add(E),z.scale.z=.56,z.position.y=.3,E.castShadow=E.receiveShadow=!0,T.add(z);let Z=V(.66,.12,.37,_,.01);Z.position.y=.02,A.add(Z);let $=V(.26,.2,.03,b,.01);$.position.set(0,.36,.185),$.rotation.x=-.07,T.add($)}else if(r.torso==="aro"){let E=new ln([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([z,Z])=>new F(z,Z,0)),!0);T.add(_e(new sn(E,60,.034,10,!0),m)),T.add(_e(new ye(.03,.03,.1,10),m,0,.54,0))}else T.add(Ju(U,m,u,r.ez)),!r.hilo&&!r.faldon&&!r.mangas&&!r.sinPies&&!r.varillas&&U[1][1]>-.17&&A.add(_e(new ue(1,u,12),g,0,-.01,0,[Math.min(U[2][0],r.torso==="geo"?.19:9)*1.02,.11,Math.min(U[2][0],.4)*r.ez*1.04]));let k=r.rc&&!r.luz&&_e(new ye(r.rc,r.rc*1.12,.16,u),y,0,r.cuello-.01,0);if(k&&T.add(k),r.faldon&&!c&&!l){let[E,z,Z]=r.faldon,$=_e(new zt([[E,.12],[(E+z)/2,-Z*.4],[z,-Z]].map(([oe,ce])=>new se(oe,ce)),28,i?0:.42,i?2*Ct:2*Ct-.84),m);$.scale.z=.72,A.add($),i||A.add(_e(new ue(1,u,12),g,0,-.01,0,[.172,.11,.11])),m.side=Mt,A.add(_e(new He(E*.98,.018,8,28),w,0,.07,0,[1,1,1])),A.children.at(-1).rotation.x=Ct/2,A.children.at(-1).scale.y=.7}if(r.solapa&&!c&&!l){let E=_e(new mt(.075,.3,3),b,0,.42,.115);E.rotation.set(Ct+.12,0,0),E.scale.z=.35,T.add(E),T.add(_e(new ue(1,12,8),v,0,.54,.125,[.045,.025,.02]))}let G=Ci[e]==="humano"&&!c&&!l,W=G&&!s,te=W&&n.dorsal!=null,de=i?.84:1,Te=W&&(new xe(d).getHSL({}).l>.6?f("#1d2f6f"):f("#f6f3ec"));if(W){xv(T,r,n,m,Te,f);for(let Z of[-1,1]){let $=_e(new Ft(.038,.1,6,12),te?y:m,Z*.085,.592,-.02);$.rotation.z=Z*1.12,T.add($)}let E=_e(new ye(.163,.172,.08,40,1,!0),g,0,-.01,0);E.scale.z=r.ez*1.06,g.side=Mt;let z=_e(new He(.163,.007,8,40),te?Te:v,0,.03,0);z.rotation.x=Ct/2,z.scale.y=r.ez*1.06,T.add(E,z),A.add(_e(new ue(1,28,16),g,0,-.035,0,[.176,.12,.112]))}if(r.correa&&!c&&!l){let[E,z]=r.correa,Z=_e(new He(E,.026,8,36),f("#4a2f1c",{r:.5}),0,z,0),$=_e(new pt(.085,.075,.03),f("#e8b64c",{r:.35}),0,z,E*r.ez+.02);Z.rotation.x=Ct/2,Z.scale.set(1,r.ez,1.4),T.add(Z,$)}if(r.alambre&&!c&&!l){let E=_e(new ye(.243,.238,.25,36),g,0,-.03,0);E.scale.z=r.ez,T.add(E);let z=_e(new pt(.2,.17,.03),g,0,.16,.172);z.rotation.x=-.04,T.add(z);for(let Z of[-1,1]){let $=_e(new Ft(.021,.2,5,10),g,Z*.095,.3,.148);$.rotation.set(-.3,0,Z*.12),T.add($,_e(new ue(.02,12,10),f("#ffd34d",{r:.4}),Z*.08,.215,.192))}}if(r.gola&&!c&&!l)for(let E=0;E<22;E++){let z=E/22*2*Ct;T.add(_e(new ue(1,10,8),b,Qr(z)*.13,.64,ii(z)*.115,[.035,.04,.035]))}if(r.bufanda&&!c&&!l){let E=f("#"+new xe(d).offsetHSL(.45,.05,.06).getHexString()),z=_e(new He(.15,.065,12,28),E,0,.66,.01);z.rotation.x=Ct/2+.12;let Z=_e(new Ft(.055,.26,6,12),E,.1,.47,.22);Z.rotation.set(-.28,0,.12),T.add(z,Z)}if(r.obi&&!c&&!l){let E=f("#"+new xe(d).offsetHSL(.5,0,.1).getHexString());T.add(Ju([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],E,u,.76));for(let z of[-1,1]){let Z=_e(new Ft(.018,.28,4,8),b,z*.055,.48,.148);Z.rotation.set(-.12,0,z*-.42),T.add(Z)}}if(r.cinto&&!c&&!l){let E=_e(new He(.185,.035,10,28),v,0,.03,0);E.rotation.x=Ct/2,E.scale.y=.62,T.add(E,_e(new ye(.05,.05,.03,20),f("#ffc53d"),0,.03,.13)),T.children.at(-1).rotation.x=Ct/2;let z=_e(new ye(.1,.1,.02,5),b,0,.46,.19);z.rotation.x=Ct/2-.25,T.add(z)}if(r.negro&&!c&&!l)for(let E of[.06,.2])T.add(_e(new ue(.035,14,10),b,0,E,.262-E*.1));if(Ci[e]==="anime"&&!s&&!c&&!l){for(let E of[-1,1]){let z=_e(new mt(.055,.16,4),b,E*.05,.4,.1);z.rotation.set(Ct,0,E*.5),T.add(z)}T.add(_e(new mt(.03,.2,4),f("#d8343f"),0,.3,.1)),T.children.at(-1).rotation.x=Ct}if(r.remaches)for(let E of[-1,1])T.add(_e(new ye(.018,.018,.02,12),v,E*r.sb,r.hy,.75));for(let E of r.remaches?T.children.slice(-2):[])E.rotation.x=Ct/2;let j=r.atleta&&!c&&!l,he=j&&!i&&(n.hace==="boxea"||n.boxeador),Re=j&&(he?f(d,{r:.5}):g),we=j&&(he?b:m);if(j){let E=he?y:m,z=T.children.length;if(T.traverse($=>{he&&$.material===m&&($.material=y)}),i)for(let $ of[-1,1])T.add(_e(new ue(1,18,14),m,$*.07,.4,.062,[.085,.085,.055]));else{for(let $ of[-1,1]){let oe=_e(new ue(1,20,14),E,$*.1,.43,.098,he?[.112,.085,.058]:[.11,.085,.042]);oe.rotation.z=$*.22,T.add(oe);let ce=_e(new Ft(.05,.13,6,12),y,$*.125,.625,-.015);ce.rotation.z=$*1.05,T.add(ce);let Q=_e(new ue(1,16,12),E,$*.175,.3,-.01,[.062,.17,.09]);Q.rotation.z=$*-.28,T.add(Q)}if(he)for(let $ of[-1,1])for(let oe=0;oe<3;oe++)T.add(_e(new ue(1,12,10),E,$*.042,.125+oe*.08,.074+oe*.013,[.046,.043,.026]))}for(let $ of T.children.slice(z))$.userData.bulto=!0;let Z=_e(new ye(i?.165:.19,i?.205:.238,.11,32,1,!0),we,0,.085,0);we.side=Mt,Z.scale.z=.74,A.add(Z,_e(new ue(1,28,16),Re,0,-.03,0,[i?.195:.213,.15,i?.14:.155]))}let fe=r.cubo||l?null:r.facetas?new nn(1,1):new ue(1,r.lados?10:36,r.lados?8:26);if(fe&&r.menton&&!r.facetas){let E=fe.attributes.position;for(let z=0;z<E.count;z++){let Z=E.getY(z);if(Z<0){let $=r.menton<1?1-.42*Z*Z:1+.16*-Z*(1+Z);E.setX(z,E.getX(z)*$),r.menton<1&&E.setZ(z,E.getZ(z)*(1-.15*Z*Z))}}fe.computeVertexNormals()}let Ze=r.cubo||l?V(C*2,N*2,I*2,S,l?.05:.02):_e(fe,S,0,0,0,[C,N,I]);if(Ze.position.y=O,Ze.userData.hecho=!0,h&&!l){Ze.geometry=new fi(1,40),Ze.material=new _n({color:"#070b14",roughness:1,side:Mt});let E=_e(new He(1,.13,12,60),f(n.piel),0,O,0,[C,N,C]);P.add(E)}P.add(Ze);let Ot=new OffscreenCanvas(256,256),Pe=Ot.getContext("2d"),et=new dn(Ot);et.colorSpace=Dt,et.anisotropy=4;let wt=r.cubo||l||h,le=1.06,Ee=wt?new It(2*C*.92,2*C*.92):new ue(1,28,24,Ct/2-le,2*le,Ct/2-le*.92,2*le*.92),be=h||r.cara==="hueco"||l,ze=new _n({map:et,transparent:!0,depthWrite:!1,roughness:.8,...be&&{emissive:"#ffffff",emissiveMap:et,emissiveIntensity:h?1.6:.8}}),Se=new Ve(Ee,ze);if(Se.renderOrder=2,Se.receiveShadow=!0,wt)Se.position.set(0,O,h&&!l?.02:I+.006);else{Se.position.y=O;let E=r.facetas?1:1.012;if(Se.scale.set(C*E,N*E,I*(r.facetas?1.03:E)),fe&&r.menton&&!r.facetas){let z=Ee.attributes.position;for(let Z=0;Z<z.count;Z++){let $=z.getY(Z);if($<0){let oe=r.menton<1?1-.42*$*$:1+.16*-$*(1+$);z.setX(Z,z.getX(Z)*oe),r.menton<1&&z.setZ(Z,z.getZ(Z)*(1-.15*$*$))}}}}t||P.add(Se);let ct=[];if(r.cara==="barro"&&!l&&(ct=[-1,1].map(E=>{let z=new J;return z.position.set(E*C*.36,O+N*.26,I*.86),z.add(_e(new ue(C*.3,22,18),f("#fdfcf7",{r:.35})),_e(new ue(C*.125,16,12),f("#141216",{r:.2}),-E*C*.05,0,C*.22)),P.add(z),z})),!l){if(r.ojos&&!r.lados&&Ci[e]!=="heroe"||Ci[e]==="heroe"){let E=_e(new mt(C*.17,N*.5,10),S,0,O-N*.02,I*.99);E.rotation.x=-.2,E.scale.z=.9,P.add(E,_e(new ue(C*.15,12,10),S,0,O-N*.22,I*1.06,[1.15,.8,1]))}else r.nariz&&P.add(_e(new ue(r.nariz,18,14),f("#"+new xe(n.piel).lerp(new xe("#e0605a"),.3).getHexString()),0,O-N*(r.cara==="barro"?.12:.1),I*1.03,[1,.85,1]));if(r.ojos||r.orejas||r.cara==="heroe")for(let E of[-1,1])P.add(_e(new ue(1,14,12),S,E*C*.99,O-N*.02,-I*.02,r.orejas?[C*.2,N*.24,I*.14]:[C*.12,N*.26,I*.22]))}if(c){let E=Math.max(C,N,I)*1.42,z=new Ve(new ue(E,32,24),new gn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),Z=_e(new He(E*.68,E*.14,12,32),_,0,O-E*.72,0);z.renderOrder=3,z.position.y=O,Z.rotation.x=Ct/2,P.add(z,Z)}else if(l){let E=_e(new ye(.015,.015,.2),_,0,O+N+.08,0);P.add(E,_e(new ue(.05),L("#ff5a4f",{e:"#ff5a4f",ei:2}),0,O+N+.2,0))}else if(r.cubo){for(let[E,z]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])n.peinado==="calvo"&&P.add(_e(new ye(.07,.07,.06,18),S,E*C,O+N+.03,z*I));if(n.peinado!=="calvo"){let E=(z,Z,$,oe,ce,Q)=>{let re=V(z,Z,$,n.gorro?w:M,.012);re.position.set(oe,ce,Q),P.add(re)};E(C*2.12,.16,I*2.12,0,O+N,0),E(C*2.12,N*1.2,.1,0,O+N*.3,-I-.01);for(let z of[-1,1])E(.05,N*.7,I*1.3,z*(C+.015),O+N*.55,-I*.35);n.peinado==="largo"&&E(C*2.12,N*2.3,.14,0,O-N*.5,-I-.03);for(let z of[-.5,.5])for(let Z of[-.5,.5])P.add(_e(new ye(.07,.07,.06,18),n.gorro?w:M,z*C*1.05,O+N+.11,Z*I*1.05));n.gorro&&E(C*1.9,.05,.24,0,O+N*.82,I+.1),n.peinado==="cresta"&&E(.12,.24,I*1.8,0,O+N+.16,0)}}else if(h){let E=f(n.pelo==="#1b1719"?"#ff4fd8":n.pelo),z=n.peinado==="calvo"?[]:n.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:n.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];z.length&&P.add(_e(new sn(new ln(z.map(([Z,$])=>new F(Z*C,O+$*N,.01))),50,.028,10),E))}else if(r.hilo){let E=f(n.gorro?d:n.pelo);if(n.gorro)ju(P,r,O,E);else if(n.peinado!=="calvo"){let z=n.peinado==="largo"?9:5;for(let Z=0;Z<z;Z++){let $=(Z-(z-1)/2)/((z-1)/2),ce=n.peinado==="largo"?[[$*.5,.95,0],[$*1.2,.7,-.2],[$*1.35,-.6,-.2]]:[[$*.35,.92,.1],[$*.7,1.2,.1],[$*1.05+.12,1.32,.1]];P.add(_e(new sn(new ln(ce.map(([Q,re,Ce])=>new F(Q*C,O+re*N,Ce*I))),14,.022,8),E))}}}else r.sombrero&&!(r.sombrero==="chistera"&&n.peinado==="largo")?(r.sombrero==="chistera"&&sp(P,r,n,o,O,M),ju(P,r,O,r.sombrero==="cono"?w:v,r.sombrero)):(n.capucha||sp(P,r,n,o,O,M),n.gorro&&ju(P,r,O,w));let qe=r.falda&&n.peinado==="largo"&&!c&&!l,ht=r.cubo,_t=r.negro&&!l&&!c||r.hilo||r.alambre?v:m,At=r.negro&&!l&&!c||r.hilo||r.alambre?v:h?f(p):qe?y:g,X=!c&&!l&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(Ci[e])&&!qe&&Ci[e]!=="heroe",hn=E=>{if(G)return dv(E,y);let[z,Z,$]=r.mano,oe=new J,ce=r.guante&&!l?b:h?m:r.hilo||r.alambre?v:c?_:y;if(oe.add(ht?Object.assign(V(z*1.9,Z*2,$*1.9,ce,.015)):_e(r.facetas?new nn(1,0):new ue(1,16,12),ce,0,-Z*.75,0,[z,Z,$])),r.guante||r.dedos){for(let re of[-1,0,1])oe.add(_e(new Ft(z*.3,Z*.42,5,10),ce,re*z*.58,-Z*1.62,0));let Q=_e(new Ft(z*.28,Z*.35,5,10),ce,-E*z*.95,-Z*.8,$*.4);Q.rotation.z=-E*.8,oe.add(Q)}else if(r.ojos){let Q=_e(new Ft(z*.32,Z*.5,5,8),ce,-E*z*.8,-Z*.6,$*.6);Q.rotation.z=-E*.4,oe.add(Q)}if(r.guante){let Q=_e(new He(z*.5,z*.24,10,20),ce,0,0,0);Q.rotation.x=Ct/2,oe.add(Q)}return oe},ft=[-1,1].map(E=>{let z=r.brazo,Z=r.miembro==="goma"?np(z,_t):W||t&&G?pv(z,y,te?null:m,de):ip(z,m,X?y:m,u,ht);if(j){let oe=i?.72:1;Z.traverse(ce=>{ce.material===m&&(ce.material=y)}),Z.add(_e(new ue(1,18,14),y,E*.012,-.03,0,[.1*oe,.115*oe,.098*oe]),_e(new ue(1,14,12),y,0,-.17,.026,[.064*oe,.1*oe,.064*oe])),Z.b.add(_e(new ue(1,14,12),y,0,-.075,0,[.066*oe,.1,.064*oe]))}Z.position.set(E*r.sb,r.hy,0);let $=hn(E);if($.position.y=-z[1],Z.b.add($),Z.b.punta=$,n.hace==="boxea"&&!l){let[oe,ce]=r.mano,Q=Math.max(oe*1.9,.1),re=f(th(n),{r:.35});$.add(_e(new ue(1,20,16),re,0,-ce*.85,Q*.12,[Q,Q*1.12,Q*1.08]),_e(new ye(Q*.72,Q*.8,Q*.7,18),re,0,Q*.42,0))}if(r.mangas&&!c&&!l){let oe=_e(new ye(.075,.17,.3,20,1,!0),m,0,-.1,0);m.side=Mt,oe.scale.z=.5,Z.b.add(oe)}return T.add(Z),Z}),kt=[-1,1].map(E=>{let z=r.pierna,Z=r.miembro==="goma"?np(z,At):W||t&&G?mv(z,y,t&&s&&!n.traje&&!n.armadura?y:g,te&&b,de):ip(z,j?y:At,j?y:At,u,ht);if(Z.position.set(E*r.sp,0,0),j){let[,,$]=z,oe=_e(new zt([[$*1.07,0],[$*1.2,-.08],[$*1.42,-.27],[$*1.38,-.275]].map(Q=>new se(...Q)),24),Re);Re.side=Mt;let ce=V(.012,.3,.05,we,.004);ce.position.set(E*$*1.36,-.12,0),ce.rotation.z=E*.1,ce.userData.hecho=!0,Z.add(oe,ce,_e(new ue($*1.07,24,16),Re,0,0,0)),Z.b.add(_e(new ue(1,14,12),y,0,-.13,-.032,[.066,.12,.062]))}if(G){let[,$,oe]=r.pie,ce=gv(r.pie,te?b:t&&n.toga?f("#8d1c17",{r:.5}):_,te?v:b);ce.position.set(0,-z[1]-$*.28,oe*.2),Z.b.add(ce),Z.b.punta=ce}else if(r.sinPies)Z.visible=!1;else{let[$,oe,ce]=r.pie,Q=r.hilo?v:h?At:_,re=ht?V($,oe,ce,Q,.012):_e(r.facetas?new pt(1,1,1):new ue(.5,20,14),Q,0,0,0,r.facetas?[$,oe,ce]:[$*1.05,oe*1.35,ce*1.05]);re.position.set(0,-z[1]-oe*.28,ce*.22),Z.b.add(re),Z.b.punta=re,r.botas&&Z.b.add(eh(z[1]*.45,z[3]*1.5,z[3]*1.45,Q,u).translateY(-z[1]*.5))}return A.add(Z),Z});if(qe&&(A.add(Ju([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],g,28,.85)),g.side=Mt),r.base&&R.add(_e(new ye(.42,.46,.06,40),f(d,{r:.5}),0,.03,0)),r.varillas&&R.add(_e(new ye(.012,.012,1.2,8),v,.02,.3,-.4)),r.plano){for(let[E,z]of[[0,-1],[1,1]])ft[E].position.z=z*.5,kt[E].position.z=z*.22;P.position.z=.1}if(n.mochila||c){let E=r.brazo[2]+r.sb,z=V(E*1.1,.46,.2,f(c?"#e3e7ec":"#c9964a",{r:.9}),.06);z.position.set(0,r.hy*.62,-(U[3]?.[0]??.2)*(r.ez??.6)-.1),T.add(z)}let Ae=Array.isArray(U?.[0])&&U.length>3?U:nr.torso;Hs(n,{K:r,tr:T,cab:P,cad:A,bra:ft,pie:kt,cy:O,P:Ae,M:f}),n.toga&&!c&&!l&&Qd(n,{K:r,tr:T,cad:A,P:Ae,M:f}),n.laurel&&!c&&!l&&ep({K:r,cab:P,cy:O}),t&&n.armadura&&!c&&!l&&tp({K:r,cab:P,cy:O});let Qt=r.cad+r.cuello+O+N,Ke=n.ser==="nino";Ke&&(R.scale.setScalar(.72),P.scale.setScalar(1.18)),r.plano&&(R.scale.z*=r.plano);let rt="";return{e:{g:R,cad:A,tr:T,cab:P,bra:ft,pie:kt,pinta:(E,z,Z)=>{let $=E+z+Z.toFixed(1);if($!==rt){rt=$,n.mascara&&!l?Vs(Pe,E,z,n):lv(Pe,l?{cara:"tubo"}:r,E,z,Z,n,Math.floor(cn("ojo"+n.nombre)()*5)),l&&(Pe.globalCompositeOperation="destination-over",Pe.fillStyle="#10151d",Pe.beginPath(),Pe.roundRect(14,34,228,190,40),Pe.fill(),Pe.globalCompositeOperation="source-over"),et.needsUpdate=!0;for(let oe of ct)oe.scale.set(E==="sorpresa"||E==="miedo"?1.2:1,z?E==="sorpresa"||E==="miedo"?1.2:1:.12,1)}}},K:r,ca:Se,alto:Ke?Qt*.75:Qt,libro:1.12*(r.cad+r.hy)/1.36-(r.cab[0]>.26&&!r.plano&&!r.rigido?.1:0)}}function ap({e:n,K:e,ca:t},i,r,s){let{g:o,cad:a,tr:l,cab:c,bra:u,pie:h}=n,f=i.hace,d=f==="camina"||f==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(f)&&(u[1].rotation.z-=.62,f==="celebra"&&(u[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&f==="lee")for(let p of u)p.rotation.x+=.42;if(e.plano){let p=s||0,x=(m,g,y)=>{let S=d&&!p?-Math.abs(m.rotation.x)*.8:m.rotation.x;m.rotation.set(0,0,m.rotation.z-S*(p||-g*y))};for(let[m,g]of[[0,-1],[1,1]])x(u[m],g,-.8),x(u[m].b,g,-.8),x(h[m],g,-.45),x(h[m].b,g,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,d&&(l.rotation.z+=.05*ii(r*7))}if(e.rigido){for(let p of h)p.b.rotation.x=["sentado","escribe","trepa"].includes(f)?p.b.rotation.x:0;for(let p of u)p.b.rotation.set(-.35,0,0);d&&(a.rotation.z=.07*ii(r*(f==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(f))if(a.rotation.x=0,d){let p=r*(f==="corre"?9.7:6);o.position.y=.16*Math.abs(ii(p)),o.rotation.z=.13*ii(p)}else["sentado","escribe"].includes(f)&&(o.position.y=0);if(e.brio){let p=e.brio*(f==="corre"||f==="celebra"||f==="baila"||f==="salta"?1.4:1),x=d?r*(f==="corre"?19.5:11.9):r*5.2,m=f==="duerme"?.01:.022*p*ii(x);l.scale.set(1-m*.7,1+m,1-m*.7),c.scale.set((1-m*.5)*(i.ser==="nino"?1.18:1),(1+m*.8)*(i.ser==="nino"?1.18:1),(1-m*.5)*(i.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*ii(x*.5),d&&(o.position.y*=1+.5*p)}for(let p of[...u,...h])p.dobla?.()}var ve=Math.sin,Ws=Math.cos,Xn=Math.PI,fc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Wo=n=>(n=fc(n),n*n*(3-2*n));function vv(n,e,t,i,r){n.clearRect(0,0,256,256);let s=r.ser==="robot",o=s?"#7ef7e6":"#1d1a1f";s&&(n.fillStyle="#10151d",n.beginPath(),n.roundRect(18,34,220,180,40),n.fill()),n.strokeStyle=n.fillStyle=o,n.lineWidth=10,n.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let u of[-1,1]){let h=128+u*48;t?l?(n.fillStyle=s?o:"#fff",n.beginPath(),n.ellipse(h,a,24,30,0,0,7),n.fill(),n.lineWidth=5,n.stroke(),n.lineWidth=10,n.fillStyle=s?"#10151d":o,n.beginPath(),n.arc(h,a+2,9,0,7),n.fill()):(n.fillStyle=o,n.beginPath(),n.ellipse(h,a,13,20,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(h+4,a-8,5,0,7),n.fill()):(n.beginPath(),n.moveTo(h-17,a+2),n.quadraticCurveTo(h,a+12,h+17,a+2),n.stroke());let[f,d]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:u<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];n.strokeStyle=s?o:r.pelo,n.lineWidth=11,n.beginPath(),n.moveTo(h-u*22,a-40+d*-.2+(e==="enfado"?14:f*.6)),n.lineTo(h+u*22,a-40+(e==="enfado"?-6:d)),n.stroke(),n.strokeStyle=o,n.lineWidth=10}let c=176;if(i>.15)n.fillStyle=s?o:"#5b1820",n.beginPath(),n.ellipse(128,c,l?17:26,6+19*i,0,0,7),n.fill(),!s&&i>.5&&(n.fillStyle="#e8717a",n.beginPath(),n.ellipse(128,c+11*i,14,7*i,0,0,7),n.fill());else{let u={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(n.fillStyle=s?o:"#5b1820",n.beginPath(),n.ellipse(128,c,13,17,0,0,7),n.fill()):(n.beginPath(),n.moveTo(98,c-u*.2),n.quadraticCurveTo(128,c+u,158,c-u*.2-(e==="duda"?8:0)),n.stroke())}if(!s){n.fillStyle="#ff5a5a30";for(let u of[-1,1])n.beginPath(),n.ellipse(128+u*76,146,18,11,0,0,7),n.fill()}if(r.gafas){n.strokeStyle="#20242c",n.lineWidth=8;for(let u of[-1,1])n.beginPath(),n.roundRect(128+u*48-34,a-28,68,56,18),n.stroke();n.beginPath(),n.moveTo(114,a),n.lineTo(142,a),n.stroke()}r.barba&&(n.fillStyle=r.pelo,n.beginPath(),n.moveTo(128,154),n.quadraticCurveTo(176,150,172,168),n.quadraticCurveTo(128,160,84,168),n.quadraticCurveTo(80,150,128,154),n.fill(),n.beginPath(),n.ellipse(128,212,40,20,0,0,7),n.fill())}function rh(n,e,t,i,r,s,o){let a=new J,l=new J,c=V(n,e+n*.3,n,i,n*.3),u=V(n*.94,t,n*.94,r,n*.3);if(c.position.y=-e/2,l.position.y=-e,u.position.y=-t/2,l.add(u),s){let h=V(...s,o,Math.min(...s)*.35);h.position.set(0,-t-s[1]*.1,s[2]>n*1.2?n*.3:0),l.add(h),l.punta=h}return a.add(c,l),a.b=l,a}function sh(n,e){if(Ci[e]){let I=op(n,e),U=nh(I.e,n),O={e:I.e,K:I.K,g:I.e.g,mano:I.e.bra[1].b,alto:I.alto,libro:I.libro,plano:!!I.K.plano,lado:0,pon:(k,G)=>{let W=U(k,G);return ap(I,n,k,O.lado),W}};return O}if(e==="barrio"&&!["robot","astronauta"].includes(n.ser)){let I=$d(n);return{e:I,g:I.g,mano:I.bra[1].b,alto:I.alto,pon:nh(I,n)}}let t=$r(n),i=I=>"#"+new xe(I).multiplyScalar(.55).getHexString(),r=n;t&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&i(n.armadura))??n.pantalon});let s=n.armadura&&!n.tunica,o=new J,a=cn(n.nombre),l=n.ser==="robot",c=n.ser==="astronauta",u=L(c?"#eef0f3":l?"#c9d2dc":n.ropa,l||s?{m:.7,r:.35}:{r:.85}),h=L(c?"#dfe3e8":l?"#8d99a8":n.pantalon,l?{m:.7,r:.4}:{r:.9}),f=L(c?"#eef0f3":l?"#aeb9c6":n.mascara??n.piel,n.mascara?{m:.7,r:.32}:{r:.7}),d=n.armadura?L(i(n.armadura),{m:.6,r:.4}):L(c||l?"#aeb9c6":n.piel,{r:.7}),p=L(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=L(new xe(c?"#d5dae0":n.ropa).multiplyScalar(.72),{r:.9}),m=new J;m.position.y=.76,o.add(m);let g=new J;m.add(g);let y=V(.66,.66,.38,u,.09);y.position.y=.33,g.add(y);let S=V(.68,.1,.4,l||c?p:L("#4a3020"),.03);if(S.position.y=.05,g.add(S),r.traje&&!r.pecho&&!r.escudo&&!r.tunica&&!r.bata&&!r.armadura&&!l&&!c){let I=(O,k,G,W,te,de,Te,j=0)=>{let he=V(O,k,G,W,.012);he.position.set(te,de,Te),he.rotation.z=j,g.add(he)},U=L(i(r.traje),{r:.8});I(.24,.44,.02,L("#f4f1ea",{r:.9}),0,.43,.19),I(.075,.36,.025,L("#a5262c",{r:.6}),0,.4,.203),I(.1,.08,.035,L("#a5262c",{r:.6}),0,.6,.203);for(let O of[-1,1])I(.11,.46,.03,U,O*.145,.43,.2,O*-.16);for(let O of[.13,.05])I(.04,.04,.03,U,0,O+.08,.205)}else if(!(t&&!n.bata&&!l&&!c))if(!l&&!c){let I=V(.2,.56,.03,L("#f4f1ea"),.01);I.position.set(0,.37,.19),g.add(I);for(let U of[-1,1]){let O=V(.13,.13,.03,x,.02);O.position.set(U*.22,.42,.195),g.add(O)}}else{let I=V(.3,.18,.04,L(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);I.position.set(0,.4,.2),g.add(I)}let _=new J;_.position.y=.68,g.add(_);let w=V(.56,.54,.52,f,l?.06:.13);w.position.y=.28,_.add(w);let b=new OffscreenCanvas(256,256),v=b.getContext("2d"),M=new dn(b);M.colorSpace=Dt;let R=new Ve(new It(.5,.5),new _n({map:M,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:M,emissiveIntensity:.8}}));if(R.position.set(0,.28,.263),_.add(R),c){let I=new Ve(new ue(.44,32,24),new gn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));I.renderOrder=3,I.position.y=.3;let U=new Ve(new He(.3,.06,12,32),p);U.rotation.x=Xn/2,U.position.y=.02,_.add(I,U),w.material=L(n.piel,{r:.7})}else if(l){let I=new Ve(new ye(.015,.015,.2),p),U=new Ve(new ue(.05),L("#ff5a4f",{e:"#ff5a4f",ei:2}));I.position.y=.64,U.position.y=.76,_.add(I,U)}else{let I=L(n.pelo,{r:.95}),U=(k,G,W,te,de,Te,j=0,he=0)=>{let Re=V(k,G,W,I,Math.min(k,G,W)*.35);Re.position.set(te,de,Te),Re.rotation.set(he,0,j),_.add(Re)};if(n.capucha&&(n={...n,peinado:"calvo"}),n.peinado!=="calvo"){U(.6,.16,.56,0,.56,-.01),U(.6,.34,.12,0,.4,-.25);for(let k of[-1,1])U(.07,.2,.4,k*.285,.42,-.06);for(let k=0;k<6;k++)U(.16,.12+a()*.07,.17,-.24+k*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(n.peinado==="largo"){U(.62,.7,.14,0,.16,-.27);for(let k of[-1,1])U(.1,.52,.3,k*.3,.2,-.12)}if(n.peinado==="cresta")for(let k=0;k<7;k++)U(.15,.24,.15,(a()-.5)*.3,.66,.2-k*.075,(a()-.5)*.6,-.3);if(n.peinado==="rizado")for(let k=0;k<20;k++){let G=new Ve(new ue(.09+a()*.04,10,8),I);G.castShadow=!0,G.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),_.add(G)}if(n.gorro){let k=L(x.color.clone().multiplyScalar(1.2),{r:.9}),G=V(.62,.2,.58,k,.09),W=V(.5,.05,.26,k,.02);G.position.y=.62,W.position.set(0,.55,.38),_.add(G,W)}let O=V(.07,.08,.06,f,.02);O.position.set(0,.23,.28),_.add(O)}let A=[-1,1].map(I=>{let U=rh(.2,.33,.31,u,l||c?u:x,[.19,.17,.19],c?p:l?f:d);return U.position.set(I*.44,.6,0),g.add(U),U}),T=[-1,1].map(I=>{let U=rh(.25,.37,.32,h,h,[.25,.13,.36],p);return U.position.set(I*.17,0,0),m.add(U),U});if(!l&&!c&&Hs(r,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:g,cab:_,cad:m,bra:A,pie:T,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(I,U={})=>L(I,{r:.85,...U})}),n.mochila||c){let I=V(.5,.56,.24,L(c?"#e3e7ec":"#c9964a",{r:.9}),.07);I.position.set(0,.38,-.32),g.add(I)}if(n.ser==="nino"&&o.scale.setScalar(.72),n.hace==="boxea"||n.boxeador)for(let I of A){let U=V(.29,.28,.3,L(th(n),{r:.45}),.11);U.position.set(0,-.34,.02),I.b.add(U)}let P="",N={g:o,cad:m,tr:g,cab:_,bra:A,pie:T,pinta:(I,U,O)=>{let k=I+U+O.toFixed(1);k!==P&&(P=k,n.mascara?Vs(v,I,U,n):vv(v,I,U,O,n),M.needsUpdate=!0)}};return{e:N,g:o,mano:A[1].b,alto:n.ser==="nino"?1.45:2,pon:nh(N,n)}}function nh(n,e){let t=[[n.g,0],[n.cad,0],[n.tr,.02],[n.cab,.07],...n.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...n.pie.flatMap(o=>[[o,0],[o.b,.01]])],i=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],r=()=>{},s=e.hace==="duerme";return(o,a)=>{if(s)return ih(n,e,o,a);let l=0,c=t.map(()=>[0,0,0]),u=[...new Set(t.flatMap(([,f])=>i.map(([d])=>+(d-f).toFixed(3))))];for(let f of u){let d=t.map(([,x],m)=>[m,i.find(([g])=>+(g-x).toFixed(3)===f)?.[1]]).filter(x=>x[1]);ih({...n,pinta:r},e,o+f,a);let p=i.find(([x])=>x===f)?.[1]??0;l+=n.g.position.y*p;for(let[x,m]of d){let g=t[x][0].rotation;c[x][0]+=g.x*m,c[x][1]+=g.y*m,c[x][2]+=g.z*m}}let h=ih(n,e,o,a);return n.g.position.y=l,t.forEach(([f],d)=>f.rotation.set(...c[d])),h}}function ih(n,e,t,i){let{g:r,cad:s,tr:o,cab:a,bra:[l,c],pie:[u,h]}=n,f=[...e.nombre].reduce((T,P)=>T+P.codePointAt(0),0)%17,d=t+f*.37,p=e.hace,x=0,m=0,g=0,y=e.cara,S=0,_=0,w=(T,P=0,C=0,N=0)=>T.rotation.set(P,C,N),b=(T,P)=>{T.b.rotation.set(-P,0,0)},v=(T,P)=>{T.b.rotation.set(P,0,0)};w(s),w(o,.02*ve(d*1.7),.04*ve(d*.6)),w(a,.05*ve(d*1.1),.16*ve(d*.7)+.08*ve(d*1.9),.03*ve(d*.9)),w(l,.05*ve(d*1.5),0,-.1),w(c,-.05*ve(d*1.5+1),0,.1),b(l,.22),b(c,.22),w(u,0,0,-.04),w(h,0,0,.04),v(u,0),v(h,0),o.scale.set(1,1+.008*ve(d*2.2),1),r.rotation.x=r.rotation.z=0;let M=["habla","explica","saluda","senala"].includes(p),R=M?fc(ve(d*13)*.5+ve(d*7.3)*.5+.25)*(ve(d*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let T=p==="corre",P=d*2*Xn*(T?1.55:.95),C=T?.95:.55,N=(I,U)=>{w(I,-C*ve(P+U)),v(I,(T?1.5:.85)*Math.max(0,Ws(P+U))+.08)};N(u,0),N(h,Xn),w(l,C*ve(P),0,-.08),w(c,-C*ve(P),0,.08),b(l,T?1.5:.4),b(c,T?1.5:.4),w(o,T?.22:.06,.1*ve(P)),x=(T?.1:.04)*Math.abs(Ws(P)),m=t*(T?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let T=p==="explica"?1:.6;w(c,-.55*T-.4*T*ve(d*2.1),0,.25+.15*ve(d*1.3)),b(c,1.1+.45*ve(d*2.7)),w(l,-.45*T-.35*T*ve(d*1.7+2),0,-.22),b(l,1+.4*ve(d*2.3+1)),a.rotation.x+=.07*ve(d*3.1),s.rotation.y=.1*ve(d*.8)}else if(p==="saluda")w(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*ve(d*9)),a.rotation.z=.1;else if(p==="senala"){let T=Wo(t/.35);w(c,-1.45*T,-.25,.35*T),b(c,.05),w(l,.1,0,-.35),b(l,1.2),o.rotation.y=-.15*T,c.rotation.x+=.05*ve(d*5)}else if(p==="piensa")w(c,-1,-.45,0),b(c,2.1),w(l,-.5,.5,0),b(l,1.5),a.rotation.set(-.12+.06*ve(d),.3*ve(d*.8),.14);else if(p==="celebra"){let T=d*2*Xn*1.6;x=.34*Math.abs(ve(T/2)),w(l,0,0,-2.7+.25*ve(T)),w(c,0,0,2.7-.25*ve(T)),b(l,.2),b(c,.2),v(u,.5*Math.abs(ve(T/2))),v(h,.5*Math.abs(ve(T/2)))}else if(p==="salta"){let T=(t%1.15+1.15)%1.15/1.15,P=fc((T-.22)/.56),C=4*P*(1-P);x=C*1.05-(T<.22?.16*ve(T/.22*Xn):T>.78?.16*ve((T-.78)/.22*Xn):0);let N=T<.22||T>.78?1:0;v(u,N*.7+C*.9),v(h,N*.7+C*.4),w(u,-N*.4-C*.5),w(h,-N*.4+C*.2),w(l,0,0,-.4-C*2),w(c,0,0,.4+C*2)}else if(p==="baila"){let T=d*2*Xn*.95;x=.09*ve(T)**2,w(s,0,.42*ve(T/2),.12*ve(T)),o.rotation.y+=.22*ve(T/2-.5),o.rotation.z=-.1*ve(T-.3),w(l,-1.2-.6*ve(T),0,-.5),w(c,-1.2+.6*ve(T),0,.5),b(l,1.3),b(c,1.3),v(u,.3+.3*ve(T)),v(h,.3-.3*ve(T)),w(u,-.15-.15*ve(T)),w(h,-.15+.15*ve(T)),a.rotation.z=.15*ve(T)}else if(p==="boxea"){let T=0,P=0,C=1;for(let G of[...e.golpea??[],...e.recibe??[]])C=Math.min(C,Wo(Math.abs(t-G.c)/.3-.6));for(let G of e.golpea??[]){let W=t-G.c,te=W<0?Wo(1+W/.2):Wo(1-(W-.08)/.3);te>T&&(T=te,P=G.zona==="cuerpo"?1:0)}let N=d*.62%1,I=(G,W)=>{let te=(N-G)/W;return Math.abs(te)<1?Wo(1-Math.abs(te)):0},U=Math.max(I(.2,.1),I(.42,.1))*C,O=Math.max(I(.62,.13)*C,T),k=ve(d*7.8);x=.035*Math.abs(k)-.05-.12*T*P,S=.24*T,w(o,.16+.08*O,.3-.28*U-.85*O,.03*k),w(a,-.02,-.22+.25*U+.7*O,.05*ve(d*3.9)),w(l,-.75-.82*U,-.1,-.12*(1-U)),b(l,2.05-1.95*U),w(c,-.7-(.87-.5*P)*O-.42*T*(1-P),.1,.14*(1-O)),b(c,2.15-(2.05-.75*P)*O),w(u,-.34-.1*U,0,-.1),v(u,.36+.1*k),w(h,.22+.12*O,0,.1),v(h,.3-.1*k)}else if(p==="cae")r.rotation.x=-.5+.25*ve(d*2),r.rotation.z=.5*ve(d*1.6),x=1.6+.2*ve(d*2),w(l,-.6+ve(d*11)*.7,0,-1.9),w(c,-.6+ve(d*11+2)*.7,0,1.9),w(u,.5*ve(d*9)),w(h,-.5*ve(d*9)),v(u,.8),v(h,.6);else if(p==="sentado"||p==="escribe")x=.52-s.position.y,w(u,-1.5,0,-.05),w(h,-1.5,0,.05),v(u,1.5),v(h,1.5),p==="escribe"&&(w(l,-.95+.05*ve(d*17),.15,0),w(c,-.95+.05*ve(d*19+1),-.15,0),b(l,.55+.1*ve(d*23)),b(c,.55+.1*ve(d*21)),o.rotation.x=.1,a.rotation.x=.1+.04*ve(d*2));else if(p==="trepa"){let T=d*2*Xn*.8;g=t*.75,w(l,-2.6+.35*ve(T),0,-.05),w(c,-2.6-.35*ve(T),0,.05),b(l,.5+.4*ve(T)),b(c,.5-.4*ve(T)),w(u,-.9+.4*ve(T+Xn)),w(h,-.9+.4*ve(T)),v(u,1.3-.3*ve(T)),v(h,1.3+.3*ve(T)),a.rotation.x=-.35}else if(p==="mira-arriba")w(a,(e.peinado==="largo"?-.14:-.5)+.04*ve(d),.12*ve(d*.7)),o.rotation.x=-.1,w(c,-2.1,-.5,.2),b(c,1.5);else if(p==="asustado"){let T=.022*ve(t*23)+.012*ve(t*37);r.rotation.z=T,w(l,-1.5,.3,-.2),w(c,-1.5,-.3,.2),b(l,1.9),b(c,1.9),o.rotation.x=-.12,v(u,.25),v(h,.25),w(u,-.15),w(h,-.12)}else if(p==="triste")o.rotation.x=.22,w(a,.42+.04*ve(d),.1*ve(d*.6)),w(l,-.12),w(c,-.12),b(l,.1),b(c,.1);else if(p==="empuja"){let T=d*5;w(o,.4),w(l,-1.75),w(c,-1.75),b(l,.25),b(c,.25),w(u,-.5*ve(T)),w(h,.5*ve(T)),v(u,.3+.4*Math.max(0,Ws(T))),v(h,.3+.4*Math.max(0,-Ws(T))),m=t*.5}else p==="lee"?(w(l,-.9,.3,0),w(c,-.9,-.3,0),b(l,1.1),b(c,1.1),w(a,.3+.03*ve(d),.12*ve(d*1.1))):p==="flota"?(x=.7+.18*ve(d*.9),r.rotation.z=.16*ve(d*.5),r.rotation.x=-.15+.12*ve(d*.7),w(l,-.3+.3*ve(d*.8),0,-.75),w(c,-.3+.3*ve(d*.8+2),0,.75),w(u,-.3+.2*ve(d)),w(h,.1+.2*ve(d+2)),v(u,.5),v(h,.7)):p==="duerme"&&(r.rotation.x=-Xn/2,x=.25,o.scale.z=1+.05*ve(d*1.6),a.rotation.set(0,0,0));for(let T of e.recibe??[]){let P=t-T.c;if(P<=0)continue;let C=(1-Math.exp(-P*26))*(T.que==="ko"?1:Math.exp(-P*2.3)),N=T.zona==="cuerpo";if(!(C<.01)){o.rotation.x+=(N?.6:-.5)*C,a.rotation.x+=(N?.35:-.85)*C,a.rotation.y+=.5*C,a.rotation.z+=.25*C,S-=(N?.16:.26)*C;for(let[I,U]of[[l,-1],[c,1]])I.rotation.z+=U*.75*C,I.rotation.x*=1-.4*C,I.b.rotation.x*=1-.6*C;if(y=P<.5||T.que==="ko"?"miedo":y,T.que==="ko"){let I=fc(P/.7),U=I*I;r.rotation.x=-Xn/2*U,x=.2*U+(P>.7?.12*Math.abs(ve((P-.7)*9))*Math.exp(-(P-.7)*5):0),o.rotation.x+=.42*U,a.rotation.x+=.5*U;for(let O of[u,h])O.rotation.x*=1-U,O.b.rotation.x*=1-U;_=I}}}s.position.z=S,r.position.y=x+g;let A=p==="duerme"||(t+f*.4)%3.1<.12;return n.pinta(y,!A&&_<.8,R),m}function lp(n){let e=new J,t=n.ser==="gato",i=L(n.pelo,{r:.95}),r=L(new xe(n.pelo).lerp(new xe("#fff"),.55),{r:.95}),s=L("#1b1719",{r:.4}),o=new J;o.position.y=.46,e.add(o);let a=V(.36,.34,.82,i,.12);o.add(a);let l=new J;l.position.set(0,.26,.46),o.add(l),l.add(V(.4,.36,.36,i,.12));let c=V(.2,.16,t?.1:.24,r,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let u=V(.08,.06,.05,s,.02);u.position.set(0,-.02,t?.26:.38),l.add(u);let h=[-1,1].map(x=>{let m=new Ve(new ue(.036,12,10),s);m.position.set(x*.1,.05,.18),l.add(m);let g=t?new Ve(new mt(.08,.17,4),i):V(.1,.24,.06,i,.03);return g.position.set(x*(t?.13:.21),t?.24:.06,0),g.castShadow=!0,l.add(g),m}),f=new J;f.position.set(0,.12,-.42);let d=V(.08,.42,.08,i,.035);d.position.y=.2,f.add(d),o.add(f);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,m])=>{let g=rh(.12,.2,.2,i,r,[.13,.07,.17],r);return g.position.set(x,-.08,m),o.add(g),g});return{g:e,mano:l,alto:.95,pon(x){let m=n.hace,g=m==="corre",y=g||m==="camina",S=x*2*Xn*(g?2.2:1.2);p.forEach((w,b)=>{let v=[0,Xn,Xn,0][b];w.rotation.x=y?-(g?.9:.5)*ve(S+v):0,w.b.rotation.x=y?.9*Math.max(0,Ws(S+v)):0}),f.rotation.set(-.6,0,.5*ve(x*(t?2:9))),l.rotation.set(.06*ve(x*2),.25*ve(x*.9),.12*ve(x*1.3)),h.forEach(w=>{w.scale.y=x%2.9<.1?.1:1});let _=y?.05*Math.abs(Ws(S)):0;if(m==="salta"||m==="celebra"){let w=x%.8/.8;_=1.6*w*(1-w)}return o.rotation.x=0,m==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=_,y?x*(g?3.6:1.35):0}}}var Nt=Math.PI,on=Math.sin,Sr=Math.cos,dc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),es=n=>(n=dc(n),n*n*(3-2*n)),Xo={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},oh=new Map;function yv(n){if(oh.has(n))return oh.get(n);let[e,t,i]=Xo[n],r=512,s=new OffscreenCanvas(r,r),o=s.getContext("2d"),a=cn("capa"+n),l=u=>{for(let h of[-r,0,r])for(let f of[-r,0,r])o.save(),o.translate(h,f),u(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,r,r),o.strokeStyle=o.fillStyle=t,i==="celdas")for(let u=0;u<8;u++)for(let h=0;h<8;h++){let f=[h*64+(u%2?32:0)+a()*8,u*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...f,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(f[0],f[1],7,0,7),o.fill()})}if(i==="bolas")for(let u=0;u<70;u++){let h=[a()*r,a()*r,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...h,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...h,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(h[0]-h[2]*.35,h[1]-h[2]*.35,h[2]*.18,0,7),o.fill(),o.restore()})}if(i==="fibras")for(let u=0;u<26;u++){let h=u/26*r;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let f=0;f<=r;f+=16)o.lineTo(f,h+5*on(f/r*Nt*4+u));o.stroke(),o.globalAlpha=.3;for(let f=a()*30;f<r;f+=26)o.fillRect(f,h+6,3,10)}if(i==="poros")for(let u=0;u<90;u++){let h=[a()*r,a()*r,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...h,0,7),o.fill()})}if(i==="motas")for(let u=0;u<520;u++){o.globalAlpha=.25+a()*.5;let h=3+a()*a()*22;o.beginPath(),o.ellipse(a()*r,a()*r,h,h*.7,a()*3,0,7),o.fill()}if(i==="ondas")for(let u=0;u<12;u++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let h=0;h<=r;h+=8)o.lineTo(h,u/12*r+9*on(h/r*Nt*6+u*2));o.stroke()}if(i==="ladrillos"){o.lineWidth=8;for(let u=0;u<8;u++){o.beginPath(),o.moveTo(0,u*64),o.lineTo(r,u*64);for(let h=0;h<5;h++)o.moveTo(h*128+(u%2?64:0),u*64),o.lineTo(h*128+(u%2?64:0),u*64+64);o.stroke()}}if(i==="liso"){o.globalAlpha=.35;for(let u=0;u<5;u++)o.fillRect(0,u*104+20,r,10+a()*20)}let c=new dn(s);return c.colorSpace=Dt,c.wrapS=c.wrapT=Nn,c.repeat.set(.72,.72),c.anisotropy=8,oh.set(n,c),c}var Yt=(n,e,t,i,r=0,s=32)=>Y(new ye(n,e,t,s),i,0,r,0),pc={flecha:()=>{let n=new J,e=Y(new mt(.2,.55,4),Oe("metal","#dfe5ec"),0,.275,0);e.rotation.x=Nt,e.scale.z=.35,n.add(e,Yt(.06,.06,.16,L("#4a4f58",{m:.6,r:.4}),.6),Yt(.045,.045,2.6,L("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let i=new J,r=V(.02,.55,.2,L("#d8353b",{r:.7}),.005);r.position.set(0,3,.12),i.add(r),i.rotation.y=t*Nt*2/3,n.add(i)}return n},aguja:()=>{let n=new J,e=Oe("metal","#e3e9f0"),t=Y(new mt(.05,.4,20),e,0,.2,0);return t.rotation.x=Nt,n.add(t,Yt(.05,.05,1.2,e,1),Yt(.13,.1,.2,L("#2f8fe0"),1.68),Yt(.24,.24,1.3,new gn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Yt(.21,.21,.8,L("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),n},clavo:()=>{let n=new J,e=Oe("metal","#b9c2cc"),t=Y(new mt(.1,.35,24),e,0,.175,0);return t.rotation.x=Nt,n.add(t,Yt(.1,.1,1.7,e,1.2),Yt(.28,.28,.1,e,2.1)),n},taladro:()=>{let n=new J,e=Oe("metal","#cfd7e0"),t=Y(new mt(.17,.3,28),e,0,.15,0);t.rotation.x=Nt,n.add(t,Yt(.1,.1,2,e,1.3));let i=[];for(let r=0;r<=90;r++)i.push(new F(Sr(r/90*Nt*12)*.13,.3+r/90*1.9,on(r/90*Nt*12)*.13));return n.add(Y(new sn(new ln(i),220,.05,8),e),Yt(.28,.2,.5,L("#2b2f38",{r:.5}),2.5),Yt(.42,.36,.7,L("#f5b81f",{r:.4}),3.1)),n.giro=16,n},raiz:()=>{let n=new J,e=L("#8a6239",{r:1}),t=cn("raiz");for(let i=0;i<9;i++){let r=i/9*Nt*2,s=i?.5+t()*.7:0,o=i?.5+t()*1.2:2.4;n.add(Y(new sn(new ln([new F(0,i?o+.5:2.6,0),new F(Sr(r)*s*.5,o,on(r)*.1),new F(Sr(r)*s,i?o-.45:0,on(r)*.1)]),24,i?.035:.09,8),e))}return n.add(Y(new nn(.6,1),L("#4c9a3c",{plano:!0}),0,3,0)),n},gota:()=>{let n=[];for(let t=0;t<=24;t++){let i=t/24;n.push(new se(on(i*Nt)*.3*(1-i*.62)+.001,i))}let e=new J;return e.add(Y(new zt(n,32),L("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let n=new J;return n.add(Yt(.05,.05,4,new rn({color:new xe("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),Y(new ue(.13,24,16),new rn({color:new xe("#fff0c0").multiplyScalar(5),toneMapped:!1}))),n}};function cp(n){let e=new J,t=3.3,i=.62,r=n.capas,s=2.9,o=r.reduce((p,x)=>p+Xo[x.capa][3],0),a=(p,x)=>p===0?0:(p===r.length?.035:.055)*(on(x*3.1+p*2.3)+.5*on(x*7.3+p)),l=[],c=0;[...r].reverse().forEach((p,x)=>{let[m,,,g]=Xo[p.capa],y=g/o*s,S=new qt,_=40,w=A=>(A/_-.5)*t;for(let A=0;A<=_;A++)S[A?"lineTo":"moveTo"](w(A),c+a(x,w(A)));for(let A=_;A>=0;A--)S.lineTo(w(A),c+y+a(x+1,w(A)));let b=yv(p.capa),v=L("#ffffff",{mapa:b,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),M=L(m,{r:.8}),R=new Ve(new Vn(S,{depth:i*2,bevelEnabled:!1}),[v,M]);R.position.z=-i,R.castShadow=R.receiveShadow=!0,e.add(R),l.push({...p,a:c,b:c+y}),c+=y}),e.marcas=[];let u=n.entra?l[Math.max(0,l.length-1-dc(Math.round(n.hasta??r.length-2),0,r.length-1))]:null,h=u?(u.a+u.b)/2:0,f=p=>Math.min(1.1,p*.3);if(u){let p=(pc[n.entra]??pc.flecha)(),x=new J;x.add(p),x.position.z=i+.02,e.add(x);let m=new qt;m.moveTo(-.3,0),m.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),m.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let g=new Ve(new pi(m,16),new rn({color:r[0].capa==="piel"?"#4a0d18":"#1d1512"}));g.position.set(0,s+.03,i+.012),e.add(g);let y=r[0].capa==="piel"?"#c81e2d":Xo[r[Math.min(1,r.length-1)].capa][0],S=new Un(new nn(.045,0),L(y,{r:.4}),46),_=new Kt;S.frustumCulled=!1,e.add(S);let w=n.fase??"entra",b=s-h,v=w==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((R,A)=>{let T=[w==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[w]??22,{cura:40,tapa:150}[w]??14][A],P=new Un(A?new ue(A===1?.1:.055,16,12):new ue(.07,14,10),L(R,{r:.4,e:R,ei:.15}),T);return P.frustumCulled=!1,e.add(P),P}),M=w==="cura"?[...Array(19)].map((R,A)=>{let T=h+(A+.5)/19*b,P=.08+.42*(A+.5)/19,C=Y(new sn(new ji(new F(-P,T+.025*(A%2?1:-1),0),new F(0,T-.06,.05),new F(P,T+.025*(A%2?-1:1),0)),16,.066,8),L("#f7c1c6",{r:.6}),0,0,i+.03);return C.userData.i=A,e.add(C),C}):[];e.anima=(R,A)=>{let T=R-(w==="entra"?f(A):w==="sale"?n.sale??A*.42:0),P=w==="cura"?es((R-.4)/Math.max(1,A-1.1)):0,C=w==="dentro"?h+.03*on(R*6):w==="sale"?T<0?h:h+7*T*T:["cura","tapa","limpia"].includes(w)?99:T<0?s+2.6*Math.pow(-T/f(A),1.6):s-b*(1-Math.exp(-T*9));x.position.y=C,x.visible=C<9,p.giro&&(p.rotation.y=-R*p.giro);let N=w==="entra"?s-C:b*(1-P);if(g.scale.set(dc(N/1.4,.001,["sale","cura","tapa","limpia"].includes(w)?1.3:.72)*(1-P*.5),Math.max(.001,N),1),M.forEach(I=>{I.scale.x=Math.max(.001,es((P*21-I.userData.i)/2))}),v?.forEach((I,U)=>{for(let O=0;O<I.count;O++){let k=Te=>{let j=on(O*12.98+U*37.7+Te*78.2)*43758.5;return j-Math.floor(j)},G=(k(1)+R*(.12+.14*k(2))*(U===1?.6:1))%1,W=k(3)*b*.95,te=(.06+.3*(1-W/b))*(1-P*.6),de=k(4)<.5?-1:1;if(w==="tapa"&&U===2){let Te=es((R-k(1)*Math.max(1,A-1.6))/.7),j=(.05+.4*(1-W/b))*(k(6)*2-1);_.scale.setScalar(Te*(1.5+k(5))),_.position.set(j+de*1.3*(1-Te),s-W-.06,i+.06+.08*k(7)),_.updateMatrix(),I.setMatrixAt(O,_.matrix);continue}_.scale.setScalar((.6+.6*k(5))*on(G*Nt)*(U===0?1-P*.85:1)),_.position.set(de*(1.2*(1-G)**2+te*k(6)),s-W-.1+.06*on(R*3+O),i+.05+.1*k(7)),_.updateMatrix(),I.setMatrixAt(O,_.matrix)}I.instanceMatrix.needsUpdate=!0}),!(w!=="entra"&&(S.visible=w==="sale"&&T>0,!S.visible))){e.position.x=T>0&&T<.5?.05*on(T*80)*(1-T*2):0;for(let I=0;I<46;I++){let U=k=>{let G=on(I*12.98+k*78.2)*43758.5;return G-Math.floor(G)},O=T-U(1)*.12;_.scale.setScalar(O<0||O>1.1?0:1.2-O),_.position.set((U(2)-.5)*3.4*O,s+(1.5+U(3)*2.6)*O-4.6*O*O,i+U(4)*.9*O),_.updateMatrix(),S.setMatrixAt(I,_.matrix)}S.instanceMatrix.needsUpdate=!0}},w==="entra"&&e.marcas.push({foco:.3,de:R=>f(R)+.1,dura:.7,en:()=>new F(0,x.position.y,i+.1)})}let d=l.length;return l.forEach((p,x)=>{let m=d-1-x;e.marcas.push({texto:p.etiqueta??Xo[p.capa][4],de:g=>(u?f(g)+.25:.35)+m*Math.min(.45,g*.55/d),en:()=>new F((m%2?-1:1)*t*.33,(p.a+p.b)/2,i)})}),e.alto=s+(u?.75:.1),e.ancho=t,e}function up(n){let e=new J,t=L(n.color??"#e6a883",{r:.7}),i=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new se(...p)),r=L("#6d7a4a",{r:.95}),s=L("#2f3440",{r:.6}),o=n.fase??"dentro";e.add(Y(new zt(new di(i).getPoints(60),48),t),Yt(.47,.43,1.1,r,2.85,40),Yt(.225,.215,.34,L("#f2f0ea",{r:.95}),.46));let a=V(.5,.3,.95,s,.13);a.position.set(0,.2,.2);let l=V(.54,.1,1,L("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=Y(new He(.262+.012*p,.05,10,48),L(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Nt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(pc[n.entra]??pc.flecha)(),u=new J;c.scale.setScalar(.62),u.add(c),u.rotation.z=-Nt/2+.12,e.add(u);let h=Y(new ue(.09,20,14),L("#8f1424",{r:.4}),.27,1.3,.06),f=new Un(new ue(.035,12,10),L("#c81e2d",{r:.25}),16),d=new Kt;return h.scale.set(.4,1,1),f.frustumCulled=!1,e.add(h,f),e.anima=(p,x)=>{let m=o==="entra"?.45:-1,g=p-m;u.position.set(g<0?-.14+9*-g:-.14,1.3-.1*Math.max(0,-g),.04),u.rotation.y=g>0?.1*on(g*40)*Math.exp(-g*2.2)+.012*on(p*5):0,h.visible=g>0,e.rotation.y=.06*on(p*.9);for(let y=0;y<16;y++){let S=on(y*12.98)*43758.5,_=S-Math.floor(S),w=(_+p*.32)%1,b=g>_*1.2;d.scale.set(b?1:0,b?1.5:0,b?1:0),d.position.set(.3-.06*w+.02*_,1.24-.85*w*w,.1*(_-.3)),d.updateMatrix(),f.setMatrixAt(y,d.matrix)}f.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new F(.28,1.3,.1))}),e}var _v={carcasa:[.62,n=>{let e=new J,t=L(n??"#f5b81f",{r:.4,dos:!0}),i=Y(new ye(.62,.62,.62,48,1,!0,.5,Nt*2-1.5),t);e.add(i);for(let r of[-.31,.31]){let s=Y(new He(.62,.035,10,60),t,0,r,0);s.rotation.x=Nt/2,e.add(s)}return e}],tapa:[.2,n=>{let e=new J,t=L(n??"#2b2f38",{r:.45});e.add(Yt(.6,.64,.16,t,0,48));for(let i=0;i<6;i++)e.add(Y(new ye(.05,.05,.05,16),Oe("metal"),Sr(i*Nt/3)*.47,.1,on(i*Nt/3)*.47));return e}],engranaje:[.24,n=>{let e=new J,t=Oe("metal",n??"#e0803a");e.add(Yt(.44,.44,.2,t,0,48),Yt(.16,.16,.26,Oe("metal","#dfe5ec"),0));for(let i=0;i<16;i++){let r=new J,s=V(.15,.2,.1,t,.015);s.position.x=.49,r.add(s),r.rotation.y=i*Nt/8,e.add(r)}return e.gira=1.6,e}],muelle:[.62,n=>{let e=[];for(let t=0;t<=160;t++)e.push(new F(Sr(t/160*Nt*11)*.34,(t/160-.5)*.58,on(t/160*Nt*11)*.34));return Y(new sn(new ln(e),320,.045,10),Oe("metal",n??"#cfd8e2"))}],iman:[.36,n=>{let e=new J;for(let t=0;t<4;t++)e.add(Y(new ye(.44,.44,.34,16,1,!1,t*Nt/2+.04,Nt/2-.08),L(t%2?"#2f6fe0":n??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,n=>{let e=new J,t=Oe("metal",n??"#d9803a");e.add(Yt(.2,.2,.5,L("#4a505b",{m:.5,r:.5})));for(let i=0;i<9;i++){let r=Y(new He(.36,.036,10,48),t,0,-.2+i*.05,0);r.rotation.x=Nt/2,e.add(r)}return e}],eje:[.7,n=>Yt(.09,.09,.7,Oe("metal",n??"#dfe5ec"))],aro:[.14,n=>{let e=Y(new He(.46,.07,14,56),Oe("metal",n??"#b9c4d0")),t=new J;return e.rotation.x=Nt/2,t.add(e),t}],rodamiento:[.2,n=>{let e=new J,t=Oe("metal",n??"#cfd8e2");for(let i of[.5,.26]){let r=Y(new He(i,.05,12,56),t);r.rotation.x=Nt/2,e.add(r)}for(let i=0;i<9;i++)e.add(Y(new ue(.085,20,14),Oe("metal","#ffffff"),Sr(i*Nt/4.5)*.38,0,on(i*Nt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,n=>Yt(.42,.42,.5,Oe("plastico",n??"#4f8bff"))],piston:[.6,n=>{let e=new J,t=Oe("metal",n??"#cfd8e2");e.add(Yt(.4,.4,.3,t,.14,40),Yt(.09,.09,.4,t,-.14));for(let i of[.08,.2]){let r=Y(new He(.4,.02,8,48),L("#2b2f38"),0,i,0);r.rotation.x=Nt/2,e.add(r)}return e.bombea=.1,e}],ventilador:[.18,n=>{let e=new J,t=L(n??"#39c0d8",{r:.4,dos:!0});e.add(Yt(.13,.13,.16,L("#2b2f38")));for(let i=0;i<7;i++){let r=new J,s=V(.42,.02,.2,t,.005);s.position.x=.32,s.rotation.x=.5,r.add(s),r.rotation.y=i*Nt/3.5,e.add(r)}return e.gira=8,e}],pila:[.6,n=>{let e=new J;return e.add(Yt(.3,.3,.5,L(n??"#2fae5a",{r:.35})),Yt(.305,.305,.14,Oe("oro"),.16),Yt(.1,.1,.08,Oe("metal"),.29)),e}],chip:[.12,n=>{let e=new J;e.add(V(1,.06,1,L(n??"#1d6b46",{r:.5}),.02));let t=V(.42,.08,.42,L("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let i=0;i<24;i++){let r=i>>2>>1,s=V(.03,.02,.12,Oe("oro"),.002),o=i%4*Nt/2;s.position.set(Sr(o)*.28+on(o)*(r-1)*.13,.05,on(o)*.28-Sr(o)*(r-1)*.13),s.rotation.y=Nt/2-o,e.add(s)}return e}],lente:[.16,n=>{let e=Y(new ue(.48,48,24),new gn({color:n??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new J,i=Y(new He(.48,.04,12,56),L("#23262e",{r:.4}));return i.rotation.x=Nt/2,t.add(e,i),t}],pantalla:[.08,n=>{let e=new J;e.add(V(.72,.05,1.2,L("#15171d",{r:.15}),.02));let t=V(.64,.01,1.1,L(n??"#2f7bff",{e:n??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,n=>{let e=new J;return e.add(Y(new mt(.3,.5,40),Oe("metal",n??"#e6ebf1"),0,.05,0),Yt(.3,.3,.1,Oe("metal","#aab4c0"),-.25)),e}],bola:[.6,n=>Y(new ue(.3,40,28),Oe("plastico",n??"#ff5a4f"))],caja:[.5,n=>V(.95,.5,.95,Oe("plastico",n??"#8a93a3"),.06)],tornillo:[.5,n=>{let e=new J,t=Oe("metal",n??"#c4ccd6");e.add(Yt(.09,.09,.42,t,-.04),Y(new ye(.2,.2,.1,6),t,0,.2,0));for(let i=0;i<6;i++){let r=Y(new He(.095,.016,6,24),t,0,-.22+i*.06,0);r.rotation.x=Nt/2,e.add(r)}return e}]};function hp(n){let e=new J,t=n.piezas.map(f=>{let[d,p]=_v[f.pieza],x=new J,m=p(f.color);return x.add(m),e.add(x),{...f,h:d,q:x,x:m}}),i=t.reduce((f,d)=>f+d.h*.8,0),r=Math.min(1.35,2.1/i),s=Math.min(.34,1.7/t.length),o=t.length,a=(f,d)=>es((f-Math.min(.7,d*.14))/.7)*(1-es((f-d+.75)/.55));e.marcas=[];let l=(f,d)=>{let p=a(f,d),x=0;e.alto=i*r+p*s*(o-1)+.25,[...t].reverse().forEach((m,g)=>{let y=m.h*.8*r;m.q.position.y=x+y/2+.06,x+=y+p*s,m.q.scale.setScalar(r),m.x.gira&&(m.x.rotation.y=f*m.x.gira),m.x.bombea&&(m.x.position.y=m.x.bombea*on(f*9)*p)}),t.forEach((m,g)=>{let y=h(g,f,d);m.q.position.z=y*.5,m.q.scale.setScalar(r*(1+y*.16))}),e.rotation.y=.5+f*.35,e.rotation.z=.07},c=f=>Math.max(.3,(f-2.1)/o),u=(f,d)=>Math.min(.7,d*.14)+.55+f*c(d),h=(f,d,p)=>es((d-u(f,p))/.2)*(1-es((d-u(f,p)-c(p))/.2))*a(d,p);return t.forEach((f,d)=>{let p=()=>f.q.getWorldPosition(new F);f.etiqueta&&e.marcas.push({texto:f.etiqueta,lado:d%2?-1:1,aparte:.62*r,de:x=>u(d,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,f.h*.7)*r,de:x=>u(d,x),dura:.55,en:p})}),e.anima=l,e.alto=i*r,e.ancho=1.9,l(0,4),e}var fp=n=>{let e=new J,t=.25+1.75*dc(n.alto??1),i=Oe(n.material??"plastico",n.color??"#ffb02e"),r=V(.62,t,.62,i,.07);return r.position.y=t/2,e.add(r),e};var tt=Math.PI,Ge=(...n)=>{let e=new J;return e.add(...n.filter(Boolean)),e},je=(n,e,t,i,r=0,s=0,o=0,a=28)=>Y(new ye(n,e,t,a),i,r,s,o),rr=(n,e,t=0,i=0,r=0)=>Y(new ue(n,32,24),e,t,i,r),ge=(n,e,t,i)=>(n.position.set(e,t,i),n),xi=n=>(n.castShadow=!1,n),ts=(n,e,t,i=.03)=>{let r=new Vn(n,{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:24});return r.center(),Y(r,t)},dp={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},bv={cubos:"cubo",barrio:"hojas",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ri,mp=n=>{ri=bv[n]};function qo(n,e){if(ri==="hojas")return $u(n);if(ri){let s=new J,o=1+n()*.8,a=L(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:ri==="cono"}),l=L("#6f4a2c",{r:1}),c=(u,h,f,d,p)=>{let x=Y(u,a,h,f,d);p&&x.scale.set(...p),s.add(x)};if(s.add(ri==="cubo"?V(.26,o,.26,l,.01).translateY(o/2):je(.07,ri==="bola"?.2:.11,o,l,0,o/2,0,ri==="cono"?5:14)),ri==="disco")c(new ue(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ri==="bola")for(let[u,h,f,d]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new ue(d,26,18),u,o+h,f);else if(ri==="cubo")for(let[u,h,f,d]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=V(d,d*.8,d,a,.01);p.position.set(u,o+h,f),s.add(p)}else if(ri==="capas")for(let u=0;u<4;u++)c(new ue(1,24,14),(u%2?-.35:.3)*(1-u*.15),o*.75+u*.36,0,[.9-u*.15,.17,.62-u*.1]);else for(let u=0;u<2;u++)c(new mt(.82-u*.22,1.25,6),0,o+.4+u*.62,0);return s}let t=new J,i=1+n()*.8,r=L(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:!0});t.add(je(.09,.15,i,L("#6f4a2c",{r:1}),0,i/2,0,8));for(let s=0;s<6;s++){let o=Y(new nn(.45+n()*.3,1),r,(n()-.5)*.9,i+.25+n()*.7,(n()-.5)*.9);o.rotation.set(n()*3,n()*3,0),t.add(o)}return t}function lh(n){let e=new J,t=L(["#2f6b41","#27593a","#397a48"][n()*3|0],{r:1,plano:!0}),i=.5;e.add(je(.09,.13,i,L("#5a3c25"),0,i/2,0,8));for(let r=0;r<4;r++)e.add(je(.02,.85-r*.17,.85,t,0,i+.3+r*.5,0,9));return e}function ch(n,e){let t=new J,i=2.4+n()*.8,r=2.4+(n()*2|0)*1.3,s=2.6,o=L(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][n()*5|0],{r:.95}),a=L("#5b3b22",{r:.9}),l=L(["#c0432f","#a8392c","#8f4a2a","#b65a34"][n()*4|0],{mapa:Lt("teja"),rep:[3,2],r:.9,relieve:2});t.add(ge(V(i,r,s,o,0),0,r/2,0));let c=new qt([[-i/2-.25,0],[i/2+.25,0],[0,1.5]].map(p=>new se(...p))),u=new Vn(c,{depth:s+.3,bevelEnabled:!1}),h=Y(u,o,0,r,-s/2-.15);h.scale.set(.96,.96,.98),t.add(h);let f=Math.hypot(i/2+.3,1.5);for(let p of[-1,1]){let x=V(f+.15,.14,s+.55,l,.02);x.position.set(p*(i/4+.07),r+.78,0),x.rotation.z=-p*Math.atan2(1.5,i/2+.25),t.add(x)}let d=(p,x,m)=>{if(t.add(ge(V(.62,.8,.06,a,.01),p,x,s/2+.02),ge(V(.5,.68,.07,L(m?"#ffd27a":"#86a5bf",m?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,s/2+.035),ge(V(.04,.68,.08,a,0),p,x,s/2+.045)),n()<.6){t.add(ge(V(.66,.14,.2,a,.02),p,x-.48,s/2+.12));for(let g=0;g<5;g++)t.add(rr(.07,L(["#ff5d8f","#ffd23f","#ff7a45"][g%3]),p-.24+g*.12,x-.36,s/2+.15))}};t.add(ge(V(.7,1.35,.08,L("#6d4526",{mapa:Lt("madera")}),.02),-i*.22,.68,s/2+.03)),d(i*.24,1.15,n()<.7);for(let p=2.35;p<r;p+=1.3)d(-i*.22,p+.05,n()<.5),d(i*.24,p+.05,n()<.7);for(let p=1.85;p<r;p+=1.3)t.add(ge(V(i+.04,.11,s+.04,a,.01),0,p,0));for(let p of[-i/2,i/2])t.add(ge(V(.13,r,.13,a,.01),p,r/2,s/2));return t}function Yo(n,e=8+n()*14,t){let i=2.6+n()*1.8,r=new _n({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][n()*5|0],roughness:.55,metalness:.15}),s=Math.round(i),o=Math.max(1,Math.round(e/4));r.map=Lt("ventanas").clone(),r.emissiveMap=Lt("ventanas-luz").clone();for(let l of[r.map,r.emissiveMap])l.wrapS=l.wrapT=Nn,l.repeat.set(s/3,o/2),l.offset.set((n()*8|0)/8,(n()*8|0)/8),l.needsUpdate=!0;r.emissive.set("#ffffff"),r.emissiveIntensity=t?1.25:.05;let a=Ge(ge(V(i,e,i,r,0),0,e/2,0),ge(V(i+.12,.24,i+.12,L("#8b93a0"),0),0,e,0));return n()<.5&&a.add(je(.03,.03,1.6,L("#555c66"),0,e+.9,0,8)),a.add(ge(V(.8,.5,.8,L("#7c8590"),.02),i*.2,e+.3,-i*.1)),a}function Zo(n){let e=L("#23272e",{m:.5,r:.5});return Ge(je(.05,.08,3,e,0,1.5,0,10),ge(V(.34,.06,.34,e,.01),0,3.35,0),xi(ge(V(.24,.36,.24,L("#ffe2a0",{e:"#ffb347",ei:n?3.2:.3}),.02),0,3.14,0)),je(.14,.16,.1,e,0,.05,0,12))}function gp(n,e,t){let i=new J,r=14,s=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new qt([[-.17,0],[.17,0],[0,-.42]].map(l=>new se(...l))),a=new pi(o);for(let l=0;l<r;l++){let c=(l+.5)/r,u=Y(a,L(s[l%6],{dos:!0}));u.position.set(n[0]+(e[0]-n[0])*c,n[1]+(e[1]-n[1])*c-Math.sin(c*tt)*.8,n[2]+(e[2]-n[2])*c),u.userData.ond=l*.7,i.add(u)}return i}function ns(n,e=9,t="#ffffff"){let i=[];for(let s=0;s<e;s++){let o=(n()-.5)*90,a=15+n()*12,l=-22-n()*45,c=1.6+n()*2.2;for(let u=0;u<11;u++)i.push({p:[o+(n()-.5)*8*c*.6,a+n()*1.3*c*.5,l+(n()-.5)*3],s:[c*(.7+n()*.7),c*(.55+n()*.4),c*.8]})}let r=St(ri==="cubo"?new pt(1.7,1.3,1.7):ri==="cono"?new nn(1,0):new nn(1,2),L(t,{r:1,e:t,ei:.22}),i,!1);return r.receiveShadow=!1,r}var pp=(n=10,e=.7,t=.2)=>{let i=new qt;for(let s=0;s<=n*4;s++){let o=s/(n*4)*2*tt,a=s%4<2?e+t:e;i[s?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let r=new Br;return r.absarc(0,0,e*.32,0,2*tt,!0),i.holes.push(r),i},Mv=n=>{let e=new J,t=je(.5,.5,.1,n,0,0,0,48),i=Y(new He(.46,.045,12,48),n);i.rotation.x=tt/2,t.castShadow=!0;let r=V(.12,.14,.44,n,.03);return e.add(t,i,r),e.rotation.x=tt/2,Ge(ge(e,0,.55,0))};function Sv(n,e){let t=new J,i=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(u=>new se(Math.max(u[0],.001),u[1])),r=n.color??"#6a22b8",s=tt*.62,o=L(r,{m:.85,r:.22,dos:!0}),a=L("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(u=>L(u,{r:.9}));t.add(Y(new zt(i,56,s/2,tt*2-s),o),Y(new He(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=tt/2;let c=[[],[],[]];for(let u=0;u<900;u++){let h=.1+e()*.72,f=(.55-(h-.1)*.135)*Math.sqrt(e())*.98,d=e()*tt*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(d)*f,h,Math.sin(d)*f],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((u,h)=>t.add(St(new nn(1,0),l[h],u,!1)));for(let u=-3;u<=3;u++)for(let h=-3;h<=3;h++)u*u+h*h<=10&&t.add(Y(new pt(.09,.06,.09),a,u*.15,-.05,h*.15));for(let u of[-.15,.15]){let h=Y(new mt(.045,.34,4),a,u,1.34,.05);h.rotation.x=tt,t.add(h)}return t.add(Y(new ye(.34,.34,.16,48),L("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,Ge(t)}var yt={capsula:Sv,arbol:(n,e)=>qo(e,n.color),casa:(n,e)=>ch(e,n.color),edificio:(n,e,t)=>Yo(e,9,t.noche),farola:(n,e,t)=>Zo(t.noche),coche:(n,e)=>{let t=Oe("plastico",n.color??"#e0452f"),i=L("#1d2733",{r:.1,m:.4}),r=L("#17181b",{r:.9}),s=Ge(ge(V(1.5,.5,3.4,t,.14),0,.62,0),ge(V(1.3,.52,1.8,t,.16),0,1.06,-.15),ge(V(1.32,.36,1.5,i,.08),0,1.08,-.15),ge(V(1.16,.36,1.84,i,.08),0,1.08,-.15));s.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new J,c=je(.34,.34,.24,r),u=je(.18,.18,.26,L("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=u.rotation.z=tt/2,l.add(c,u),l.position.set(o,.34,a),s.add(l),s.ruedas.push(l)}for(let o of[-.5,.5])s.add(ge(V(.3,.14,.06,L("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),ge(V(.3,.12,.06,L("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return s},barco:n=>{let e=new qt;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=ts(e,.7,Oe("plastico",n.color??"#d9512c"),.06);t.rotation.x=-tt/2,t.rotation.z=tt,t.position.set(0,.3,0);let i=new qt([[0,0],[1.5,0],[0,3]].map(s=>new se(...s))),r=Y(new pi(i),L("#fbf7ec",{dos:!0}),0,1,-.2);return r.rotation.y=tt/2,Ge(t,ge(V(.9,.1,2.6,L("#b98a56"),.02),0,.68,0),je(.05,.06,3.6,L("#6b4a2d"),0,2.3,.1,8),r)},avion:n=>{let e=Oe("plastico","#f4f6fa"),t=Oe("plastico",n.color??"#e0452f"),i=Y(new Ft(.36,2.6,8,24),e,0,1,0);i.rotation.x=tt/2;let r=Ge(i,ge(V(4.2,.07,.8,e,.03),0,.95,.1),ge(V(1.5,.06,.42,e,.03),0,1.15,-1.45),ge(V(.07,.8,.5,t,.03),0,1.6,-1.5),ge(V(.5,.16,.4,L("#17202b",{r:.1}),.06),0,1.22,1.35));for(let s of[-1.1,1.1]){let o=je(.17,.14,.6,t,s,.76,.3);o.rotation.x=tt/2,r.add(o)}return r},cohete:n=>{let e=Oe("plastico","#f2f4f8"),t=Oe("plastico",n.color??"#e0452f"),i=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new se(...o)),r=Ge(Y(new zt(i.reverse(),36),e),Y(new ue(.24,24,18),L("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),je(.3,.4,.22,L("#545c68",{m:.8,r:.35}),0,.42,0));r.add(Y(new zt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new se(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new qt;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=ts(a,.06,t,.02),c=new J;l.position.set(.72,.72,0),c.rotation.y=o*2*tt/3+tt/2,c.add(l),r.add(c)}let s=xi(Y(new mt(.3,1.5,24),L("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return s.rotation.x=tt,r.llama=s,r.add(s),r},satelite:()=>{let n=L("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=Ge(ge(V(.8,.9,.8,Oe("oro"),.05),0,1,0));for(let i of[-1,1]){e.add(ge(V(.4,.06,.06,L("#ccd2da"),0),i*.6,1,0));for(let r=0;r<3;r++)e.add(ge(V(.58,.8,.04,n,.01),i*(1.1+r*.62),1,0))}let t=Y(new ue(.42,24,12,0,2*tt,0,1),L("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:n=>{let e=n.color?L(n.color,{r:.85,mapa:Lt("roca")}):L("#ffffff",{mapa:Lt("planeta"),r:.7}),t=xi(Y(new ue(1.06,48,32),new rn({color:n.color??"#7ec8ff",transparent:!0,opacity:.16,side:xn})));return Ge(ge(Ge(rr(1,e),t),0,1,0))},sol:()=>Ge(xi(rr(1,L("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>Ge(rr(1,L("#ffffff",{mapa:Lt("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>Mv(Oe("oro")),monedas:(n,e)=>{let t=Oe("oro"),i=new J;for(let[r,s,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=je(.29,.29,.07,t,r+(e()-.5)*.05,.036+a*.074,s+(e()-.5)*.05,32);i.add(l)}return i},billetes:(n,e)=>{let t=new J,i=L("#6fae6a",{r:.9}),r=L("#f0ead2");for(let s=0;s<5;s++){let o=Ge(ge(V(1.1,.15,.52,i,.02),0,0,0),ge(V(.16,.16,.53,r,.01),0,0,0));o.position.set((e()-.5)*.12,.08+s*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:n=>Ge(ge(V(1,1,1,n.color?Oe(n.material??"plastico",n.color):L("#ffffff",{mapa:Lt("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let n=L("#a8713f",{mapa:Lt("madera")}),e=Oe("oro"),t=new J,i=je(.5,.5,1.4,n);i.rotation.z=tt/2,i.scale.set(1,1,1);let r=Y(new ye(.5,.5,1.4,24,1,!1,0,tt),n);r.rotation.z=tt/2,t.add(r,ge(V(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,r.position.z=.5,t.position.set(0,.7,-.5);let s=Ge(ge(V(1.4,.7,1,n,.02),0,.35,0),t,xi(ge(V(1.2,.1,.8,L("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])s.add(ge(V(.12,.72,1.03,e,.02),o,.36,0));return s.abre=t,s},movil:n=>ah(Ge(ge(V(.92,1.9,.1,L("#15171b",{r:.25,m:.6}),.05),0,1,0)),er(n.texto??"\u2665",{fondo:n.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:n=>ah(Ge(ge(V(2.9,1.75,.1,L("#1a1d23",{r:.4}),.04),0,1.9,0),ge(V(.1,1.1,.1,L("#30353d"),0),0,.5,-.06),ge(V(1.1,.06,.5,L("#30353d"),.02),0,.03,0)),er(n.texto??"\u2582\u2584\u2586\u2588",{fondo:n.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:n=>{let e=L(n.color??"#565d5a",{r:.7}),t=L("#2e6b45",{r:.9}),i=Ge(ge(V(1.3,.55,1.1,e,.04),0,.28,0),ge(V(1.05,.1,.9,t,.04),0,.58,.04),ge(V(1.3,2.3,.22,e,.04),0,1.4,-.5),ge(V(.9,1.5,.06,t,.03),0,1.4,-.37));for(let r of[-1,1])i.add(ge(V(.2,.5,1.1,e,.04),r*.62,.78,0),ge(Y(new mt(.16,.7,4),e),r*.55,2.85,-.5));return i.add(ge(Y(new mt(.2,.95,4),e),0,3,-.5)),i},pizarra:n=>{let e=L("#ffffff",{mapa:Lt("madera")}),t=Ge(ge(V(2.5,1.55,.07,e,.02),0,1.75,0),ge(Y(new It(2.34,1.4),L("#ffffff",{r:1,mapa:er(n.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let i of[-1,1])t.add(ge(V(.08,2.2,.08,e,0),i*1.05,1.1,-.06));return t},maquina:n=>{let e=Oe("metal","#6b7480"),t=L(n.color??"#5fe3ff",{e:n.color??"#5fe3ff",ei:2.2}),i=Ge(ge(Y(new ye(1.15,1.3,.3,36),e),0,.15,0),ge(Y(new He(1.05,.13,16,60),e),0,1.55,0),ge(Y(new He(.9,.035,10,60),t),0,1.55,.06),ge(Y(new ue(.34,32,20),t),0,1.55,0));for(let r=0;r<8;r++){let s=r/8*2*Math.PI,o=V(.26,.3,.34,L("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(s)*1.05,1.55+Math.sin(s)*1.05,0),o.rotation.z=s,i.add(o)}for(let r of[-1,1])i.add(ge(V(.2,1.2,.3,e,.03),r*1.02,.75,0));return i},cartel:n=>{let e=ge(V(1.7,1.05,.08,L("#e8dcc0"),.02),0,1.75,0),t=Y(new It(1.6,.95),L("#ffffff",{mapa:er(n.texto??"!",{fondo:n.color??"#fff7e2",letra:n.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),i=L("#ffffff",{mapa:Lt("madera")});return Ge(e,t,ge(V(.12,1.4,.1,i,0),-.5,.6,-.05),ge(V(.12,1.4,.1,i,0),.5,.6,-.05))},libro:(n,e)=>Ge(ge(V(1,.2,1.3,L(n.color??"#b23a48"),.03),0,.12,0),ge(V(.95,.15,1.24,L("#f5efdf"),.01),.04,.12,0)),libros:(n,e)=>{let t=new J,i=0;for(let r of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let s=.16+e()*.1,o=yt.libro({color:r},e);o.scale.set(1,s/.2,1),o.position.set((e()-.5)*.2,i,0),o.rotation.y=(e()-.5)*.5,i+=s*1.15,t.add(o)}return t},bombilla:()=>{let n=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(i=>new se(...i)).reverse(),e=xi(Y(new zt(new di(n).getPoints(40),48),new gn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=Ge(e,xi(Y(new He(.14,.025,8,24),L("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let i=0;i<4;i++)t.add(je(.23-i*.015,.23-i*.015,.09,L("#aab1bb",{m:1,r:.3}),0,.46-i*.11,0));return t},reloj:()=>{let n=new J,e=je(.95,.95,.14,L("#ffffff",{r:.5}),0,0,0,56),t=Y(new He(.95,.09,14,56),L("#2a2f38",{m:.6,r:.3}));e.rotation.x=tt/2,n.add(e,t);for(let s=0;s<12;s++){let o=V(.05,s%3?.1:.2,.03,L("#20242b"),.005),a=s*tt/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,n.add(o)}let i=(s,o,a)=>{let l=new J;return l.add(ge(V(o,s,.03,L(a),.01),0,s/2-.06,.11)),n.add(l),l},r=Ge(ge(n,0,1.05,0));return r.agujas=[i(.72,.06,"#20242b"),i(.48,.09,"#20242b"),i(.8,.025,"#e0322b")],r},taza:n=>{let e=Oe("plastico",n.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(r=>new se(...r)),i=Y(new He(.24,.06,12,24,tt),e,.48,.5,0);return i.rotation.z=-tt/2,Ge(Y(new zt(t,40),e),je(.46,.46,.02,L("#4a2a17",{r:.15}),0,.8,0),i)},maceta:(n,e)=>{let t=Ge(je(.36,.26,.5,L("#c9683d",{r:.9}),0,.25,0),je(.32,.32,.04,L("#4a3222"),0,.5,0)),i=L(n.color??"#3f9a4a",{r:.7,dos:!0});for(let r=0;r<11;r++){let s=Y(new ue(.5,12,8),i);s.scale.set(.16,.62+e()*.4,.05);let o=new J,a=r/11*2*tt+e();s.position.y=.4,o.add(s),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=r,t.add(o)}return t},mesa:n=>{let e=L(n.color??"#ffffff",{mapa:Lt("madera")}),t=Ge(ge(V(2,.1,.95,e,.02),0,.78,0));for(let i of[-.9,.9])for(let r of[-.38,.38])t.add(ge(V(.1,.75,.1,e,.01),i,.37,r));return t},silla:n=>{let e=L(n.color??"#3d4657"),t=Ge(ge(V(.6,.1,.6,e,.03),0,.48,0),ge(V(.6,.75,.1,e,.03),0,.95,-.27));for(let i of[-.24,.24])for(let r of[-.24,.24])t.add(ge(V(.07,.46,.07,e,0),i,.23,r));return t},flecha:n=>{let e=new qt([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(i=>new se(...i))),t=ts(e,.2,Oe(n.material??"plastico",n.color??"#37c26b"),.05);return t.position.y=.95,Ge(t)},engranaje:n=>{let e=ts(pp(),.22,Oe(n.material??"metal",n.color??"#aeb7c4"),.03),t=ts(pp(8,.45,.16),.2,Oe("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let i=Ge(e,t);return i.dientes=[e,t],i},nube:n=>{let e=new J,t=L(n.color??"#ffffff",{r:1,e:n.color??"#ffffff",ei:.15});for(let[i,r,s]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(rr(s,t,i,r,0));return e},fuego:(n,e)=>{let t=new J;t.fuego=[];for(let i=0;i<16;i++){let r=xi(Y(new mt(.2+e()*.12,.9+e()*.6,7),L(["#ffd23f","#ff8a1f","#ff4a1f"][i%3],{e:["#ffc21f","#ff7a12","#ff3a10"][i%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(r),t.add(r)}for(let i of[-.5,.5,1.6]){let r=je(.09,.09,1.2,L("#4a2f1d"),0,.08,0,8);r.rotation.set(tt/2,i,0),t.add(r)}return t},volcan:(n,e)=>{let t=new ye(.7,3,3.4,40,14,!0),i=t.attributes.position;for(let s=0;s<i.count;s++){let o=Math.atan2(i.getZ(s),i.getX(s)),a=1+.09*Math.sin(o*5+i.getY(s)*1.3)+.06*Math.sin(o*11-i.getY(s)*2.1);i.setX(s,i.getX(s)*a),i.setZ(s,i.getZ(s)*a)}t.computeVertexNormals();let r=Ge(Y(t,L("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),xi(je(.62,.62,.05,L("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let s=0;s<4;s++){let o=new J,a=2+e()*1.6,l=xi(V(.3,a,.22,L("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=s*1.7-1,o.add(l),r.add(o)}return r.chispas=3.4,r},servidor:(n,e)=>{let t=Ge(ge(V(1,2.1,.9,L("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let i=0;i<9;i++){t.add(ge(V(.86,.16,.04,L("#333b47",{m:.6,r:.4}),.01),0,.25+i*.21,.45));for(let r=0;r<4;r++){let s=xi(ge(V(.05,.05,.03,L("#3dff9a",{e:r%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+r*.11,.25+i*.21,.475));t.leds.push(s),t.add(s)}}return t},corazon:n=>{let e=new qt;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=ts(e,.3,Oe(n.material??"plastico",n.color??"#ff3b5c"),.12);return t.position.y=1,Ge(t)},estrella:n=>{let e=new qt;for(let i=0;i<10;i++){let r=tt/2+i*tt/5,s=i%2?.42:.95;e[i?"lineTo":"moveTo"](Math.cos(r)*s,Math.sin(r)*s)}let t=ts(e,.22,Oe(n.material??"oro",n.color??"#ffd23f"),.06);return t.position.y=1,Ge(t)},ola:n=>{let e=new qt;e.moveTo(-1.7,0),e.bezierCurveTo(-1.1,.5,-.9,1.9,.15,2.1),e.bezierCurveTo(.75,2.2,1.05,1.75,.95,1.35),e.bezierCurveTo(.8,1.7,.4,1.75,.2,1.35),e.bezierCurveTo(-.05,.8,.3,.25,1,0);let t=9,i=new Vn(e,{depth:t,steps:48,bevelEnabled:!1,curveSegments:18}),r=i.attributes.position,s=h=>1+.1*Math.sin(h*1.1)+.06*Math.sin(h*2.7+1);for(let h=0;h<r.count;h++){let f=r.getZ(h);r.setY(h,r.getY(h)*s(f)),r.setX(h,r.getX(h)+.16*Math.sin(f*.9))}i.computeVertexNormals();let o=new J,a=Y(i,new gn({color:n.color??"#1f7fc0",roughness:.18,clearcoat:.7,emissive:"#0b4a7a",emissiveIntensity:.45,side:Mt})),l=[],c=[];for(let h=0;h<900;h++){let f=(h+.5)/900*t,d=h%3,p=.12*Math.sin(h*12.9),x=.12*Math.sin(h*7.7);l.push({p:[t/2-f,[2.1,1.98,1.5][d]*s(f)+p,[.25,.72,.95][d]+x+.16*Math.sin(f*.9)],s:.025+.075*Math.abs(Math.sin(h*7.3))**3}),d&&c.push({p:[t/2-f,.05+.1*Math.abs(p),1.05+.45*Math.sin(h*3.1)],s:.03+.08*Math.abs(Math.sin(h*5.1))**3})}a.rotation.y=-tt/2,a.position.x=t/2;let u=St(new ue(1,12,9),L("#f4fbff",{r:.9,e:"#9fd4ee",ei:.25}),[...l,...c]);return o.add(a,u),o.anima=h=>{o.rotation.x=.035*Math.sin(h*1.6),u.position.y=.03*Math.sin(h*3.1)},o},charco:n=>{let e=n.material==="cristal",t=1.1,i=(r,s,o,a)=>{let l=Y(new ye(t*r,t*r*1.02,s,40),L(o,a),0,s/2,0);return l.scale.z=.72,l};return Ge(i(1.12,.05,"#8a6a42",{r:1}),i(1,.075,n.color??(e?"#d8f3ff":"#3fa9d6"),{r:.06,m:.1,e:e?"#7fcdf0":"#1b6f96",ei:.35}))},agujero:n=>{let e=new J,t=Y(new He(.95,.2,10,40),L(n.color??"#a87a45",{r:1}),0,.06,0),i=Y(new fi(.9,40),new rn({color:"#0c0705"}),0,.07,0);t.rotation.x=i.rotation.x=-tt/2,t.scale.z=.7,e.add(t,i);for(let r=0;r<16;r++){let s=r*2.4,o=1.05+.25*Math.abs(Math.sin(r*5.3));e.add(Y(new Or(.07+.07*Math.abs(Math.sin(r*3.7)),0),L(n.color??"#a87a45",{r:1,plano:!0}),Math.cos(s)*o,.08,Math.sin(s)*o))}return e},globo:n=>{let e=Y(new ue(.55,28,22),Oe("plastico",n.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,Ge(e,je(.008,.008,1.1,L("#dddddd"),0,.5,0,5))},pez:n=>{let e=Oe("plastico",n.color??"#ff8a2b"),t=Y(new ue(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let i=Y(new mt(.3,.5,4),e,0,1,-.68);i.rotation.x=tt/2,i.scale.x=.25;let r=Ge(t,i);for(let s of[-.17,.17])r.add(rr(.06,L("#ffffff"),s,1.1,.32),rr(.035,L("#111111"),s*1.2,1.1,.36));return r.cola=i,r},roca:(n,e)=>{let t=new nn(.8,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let s=new F().fromBufferAttribute(i,r),o=1+.18*Math.sin(s.x*5+1)*Math.sin(s.y*6)+.1*Math.sin(s.z*9);i.setXYZ(r,s.x*o,s.y*o*.75,s.z*o)}return t.computeVertexNormals(),Ge(Y(t,L(n.color??"#9a9ca2",{plano:!0,mapa:Lt("roca")}),0,.5,0))},muro:n=>Ge(ge(V(3.4,2.4,.4,L(n.color??"#ffffff",{mapa:Lt("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:n=>{let e=/^\D*(\d{1,6})(\D*)$/.exec(String(n.texto??""));if(n.mueve==="cuenta"&&e){let u=[...Array(13)].map((f,d)=>yt.numero({...n,mueve:"crece",texto:Math.round(+e[1]*d/12)+e[2]})),h=new J;return h.add(...u),h.cifras=f=>{let d=Math.round(12*(1-(1-Math.min(1,Math.max(0,f/1.2)))**3));u.forEach((p,x)=>{p.visible=x===d})},h.cifras(9),h}let t=new J,i=new gn({color:n.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),r=[...String(n.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,o=new ue(.2,24,18),a=u=>/[.,]/.test(u)?.46:s,c=-(r.reduce((u,h)=>u+a(h),0)||s)/2;return(r.length?r:["1"]).forEach(u=>{let h=new J;h.position.x=c+a(u)/2,c+=a(u);for(let f of dp[u.toLowerCase()]??dp[1]){let d=f.map(([x,m])=>new F(x*.62,.2+m*1.35,0)),p=new ln(d,!1,"centripetal");h.add(Y(new sn(p,48,.2,20),i));for(let x of[d[0],d.at(-1)])h.add(Y(o,i,x.x,x.y,0))}t.add(h)}),t},corte:cp,despiece:hp,columna:fp,pierna:up,faro:(n,e,t)=>{let i=new J,r=L("#f4efe6",{r:.6}),s=L(n.color??"#d33a35",{r:.6}),o=L("#2b2f38",{m:.4,r:.5}),a=3.6;i.add(Y(new ye(1.15,1.5,.4,9),L("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let u=c/6,h=f=>.62-.24*f;i.add(je(h(u+1/6),h(u),a/6,c%2?s:r,0,.4+a*(u+1/12),0))}i.add(je(.52,.52,.08,o,0,a+.44,0),je(.25,.25,.5,L("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),Y(new mt(.42,.4,28),s,0,a+1.16,0));let l=i.haz=new J;l.position.y=a+.72;for(let c of[-1,1]){let u=new mt(1.5,11,32,12,!0),h=u.attributes.position;u.setAttribute("color",new Ye([...Array(h.count)].flatMap((d,p)=>Array(3).fill(((h.getY(p)+5.5)/11)**1.6)),3));let f=new Ve(u,new rn({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:Io,depthWrite:!1,side:Mt,fog:!1}));f.rotation.z=c*tt/2,f.position.x=c*5.5,f.userData.adorno=!0,l.add(f)}return i.add(l),i},torre:n=>{let e=new J,t=L(n.color??"#8a5f3c",{m:.35,r:.6}),i=a=>1.75*Math.pow(1-a/10,2.1)+.1,r=(a,l,c)=>{let u=l.clone().sub(a),h=je(c,c,u.length(),t,0,0,0,6);h.position.copy(a).addScaledVector(u,.5),h.quaternion.setFromUnitVectors(new F(0,1,0),u.normalize()),e.add(h)},s=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new F(s[a%4][0]*i(l),l,s[a%4][1]*i(l));for(let a=0;a<4;a++){e.add(Y(new sn(new ln([...Array(12)].map((f,d)=>o(a,d/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let f=0;f<l.length-1;f++)r(o(a,l[f]),o(a+1,l[f+1]),.035),r(o(a+1,l[f]),o(a,l[f+1]),.035);let c=o(a,.25),u=o(a+1,.25),h=c.clone().add(u).multiplyScalar(.5);h.y=3.05,e.add(Y(new sn(new ji(c,h,u),24,.06,6),t)),e.add(ge(V(.62,.3,.62,L("#cbbfae"),.03),s[a][0]*i(0),.15,s[a][1]*i(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(ge(V(i(a)*2+l,c,i(a)*2+l,t,.03),0,a,0));return e.add(je(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let n=L("#d6a45c",{mapa:Lt("madera")}),e=new J;for(let t of[-.36,.36])e.add(je(.05,.05,9,n,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let i=je(.04,.04,.78,n,0,t,0,10);i.rotation.z=tt/2,e.add(i)}return e},gota:n=>{let e=[];for(let t=0;t<=24;t++){let i=t/24;e.push(new se(Math.sin(i*tt)*.55*(1-i*.62)+.001,i*1.7))}return Ge(Y(new zt(e,32),new gn({color:n.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:n=>{let e=new J,t=cn("at");for(let i=0;i<9;i++)e.add(rr(.17,Oe("plastico",i%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let i=0;i<3;i++){let r=new J,s=Y(new He(.95,.014,8,72),L("#9fd0ff",{e:"#6fb4ff",ei:1})),o=xi(rr(.09,L("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new J;a.add(o),r.add(s,a),r.rotation.set(1.1,i*tt/3,i*1.05),e.orb.push(a),e.add(r)}return Object.assign(Ge(ge(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let n=Oe("plastico","#e0322b"),e=Oe("metal","#dfe4ea"),t=Y(new He(.55,.2,18,36,tt),n,0,.95,0);return Ge(t,je(.2,.2,.5,n,-.55,.72,0),je(.2,.2,.5,n,.55,.72,0),je(.205,.205,.26,e,-.55,.36,0),je(.205,.205,.26,e,.55,.36,0))},pila:n=>Ge(je(.42,.42,1.5,Oe("plastico","#22262e"),0,.75,0),je(.425,.425,.5,Oe("oro"),0,1.25,0),je(.15,.15,.14,Oe("metal"),0,1.57,0)),balon:n=>{let t=Oe("plastico",n.color??"#f7f8fa"),i=L("#1b1f28",{r:.5}),r=Ge(Y(new ue(.42,48,32),t,0,.42,0)),s=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*s],[o,a*s,0],[a*s,0,o]]){let c=new F(...l).normalize(),u=Y(new ye(.15,.15,.02,5),i);u.position.copy(c).multiplyScalar(.42*.955).add(new F(0,.42,0)),u.quaternion.setFromUnitVectors(new F(0,1,0),c),u.scale.y=2,r.add(u)}return r},"balon-baloncesto":n=>{let t=Ge(Y(new ue(.2,48,32),L(n.color??"#d2641e",{r:.6}),0,.2,0)),i=L("#1a0f0a",{r:.7});for(let[r,s,o,a]of[[0,0,.2,0],[0,tt/2,.2,0],[tt/2,0,.2,0],[0,tt/2,.2*.72,.2*.7],[0,tt/2,.2*.72,-.2*.7]]){let l=Y(new He(o*1.002,.006,6,56),i,a,.2,0);l.rotation.set(r,s,0),t.add(l)}return t.rotation.set(.3,.5,.2),t},trono:()=>{let n=new J,e=L("#3c1d0e",{r:.35}),t=L("#7d1716",{r:.45}),i=Oe("oro"),r=(s,o,a,l,c,u,h)=>{let f=V(s,o,a,l,.02);f.position.set(c,u,h),n.add(f)};r(.9,.1,.6,t,0,.37,-.05),r(.95,.08,.65,e,0,.29,-.05),r(.78,1.15,.09,t,0,1,-.36),r(.86,.11,.11,e,0,1.62,-.36),r(.74,.03,.02,i,0,1.52,-.3);for(let s of[-1,1]){r(.09,1.7,.1,e,s*.45,.85,-.36),r(.11,.07,.62,e,s*.46,.66,-.05),r(.09,.66,.09,e,s*.45,.33,.22),n.add(Ge(Y(new ue(.07,20,14),i,s*.45,1.77,-.36)),Ge(Y(new ue(.055,16,12),i,s*.46,.66,.27)));for(let o=0;o<10;o++)n.add(Y(new ue(.016,8,6),i,s*.34,.55+o*.1,-.31))}return n},espada:n=>{let e=L(n.color??"#cfd4da",n.color?{r:.7}:{m:.85,r:.25}),t=L("#4a2c17",{r:.6}),i=Oe("oro"),r=Y(new mt(.13,.4,4),e,0,2.15,0);return r.scale.z=.35,Ge(ge(V(.22,1.45,.06,e,.02),0,1.22,0),r,ge(V(.62,.12,.18,i,.03),0,.46,0),je(.08,.08,.4,t,0,.2,0,16),Y(new ue(.12,20,14),i,0,-.04,0))},rotulador:n=>{let e=L(n.color??"#d9dde2",{m:.5,r:.35}),t=L("#16181d",{r:.45});return Ge(je(.14,.14,1.3,e,0,.85,0,24),je(.15,.15,.45,t,0,1.7,0,24),ge(V(.05,.5,.05,e,.01),0,1.65,.18),je(.14,.07,.16,t,0,.12,0,24),je(.04,.02,.1,t,0,0,0,12))},sobre:n=>{let e=L(n.color??"#f1ead8",{r:.9}),t=L("#b9ae93",{r:.9}),i=L("#b5302a",{r:.7}),r=Ge(ge(V(1.5,.95,.05,e,.01),0,.75,0),ge(V(.24,.28,.02,i,.005),.52,.99,.04));for(let s of[-1,1]){let o=ge(V(.88,.025,.02,t,.005),s*.37,.98,.035);o.rotation.z=s*.56,r.add(o)}for(let s=0;s<2;s++)r.add(ge(V(.62-s*.14,.04,.02,t,.005),-.05-s*.07,.52-s*.14,.035));return r},"modulo-lunar":()=>{let n=Oe("oro"),e=L("#b9bec6",{m:.55,r:.45}),t=L("#1a1d24",{r:.35,m:.4}),i=Ge(ge(V(1.7,.8,1.7,n,.06),0,1,0),ge(V(1.25,.9,1.25,e,.22),0,1.86,0),ge(V(.34,.3,.04,t,.01),-.28,1.98,.64),ge(V(.34,.3,.04,t,.01),.28,1.98,.64),ge(V(.42,.42,.06,t,.02),0,1.55,.66),je(.16,.34,.3,t,0,.45,0),je(.03,.03,.6,e,.3,2.55,0,8),Y(new ue(.14,16,10),e,.3,2.9,0));for(let r of[-1,1])for(let s of[-1,1]){let o=je(.05,.05,1.25,e,r*1.08,.55,s*1.08,10);o.rotation.set(-s*.42,0,r*.42),i.add(o,je(.2,.24,.07,e,r*1.34,.04,s*1.34,20))}for(let r=0;r<5;r++)i.add(ge(V(.42,.03,.05,e,.005),0,.18+r*.17,1.28-r*.09));return i},panel:n=>{let e=L("#5b616b",{m:.4,r:.55}),t=L("#15171c",{r:.5}),i=L("#e8e8e4",{r:.4}),r=L("#ffb327",{e:"#ff9a00",ei:1.4}),s=L("#ff3b2f",{e:"#ff2a1a",ei:1.8}),o=Ge(ge(V(1.9,1.5,.18,e,.05),0,1.15,0),ge(V(.5,.06,.5,e,.02),0,.03,0),je(.07,.07,.4,e,0,.22,0,12));for(let a=0;a<4;a++)for(let l=0;l<6;l++){let c=-.72+l*.29,u=1.65-a*.33,h=a===2&&l===3;if(o.add(je(.085,.085,.04,h?s:t,c,u,.11,18)),o.children.at(-1).rotation.x=tt/2,!h){let f=je(.028,.034,.16,i,c,u+.03,.17,10);f.rotation.x=tt/2-.45,o.add(f)}a||o.add(ge(V(.08,.05,.03,r,.008),c,1.83,.11))}return o},balanza:()=>{let n=new J,e=Oe("oro");n.add(Y(new ye(.22,.26,.08,32),e,0,.04,0),Y(new ye(.03,.04,1.15,16),e,0,.62,0),Y(new ue(.07,20,14),e,0,1.23,0));let t=new J;t.position.y=1.18,t.rotation.z=.16,t.add(Y(new pt(1.1,.035,.035),e));for(let i of[-1,1]){for(let r of[-1,1]){let s=Y(new ye(.005,.005,.5,6),e,i*.53+r*.08,-.24,0);s.rotation.z=r*.32,t.add(s)}t.add(Y(new ye(.2,.13,.05,32),e,i*.53,-.49,0))}return n.add(t),n},"balon-americano":n=>{let e=[];for(let s=0;s<=24;s++){let o=s/24*2-1;e.push(new se(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=L(n.color??"#8a4a24",{r:.75}),i=L("#f6f1e6",{r:.8}),r=new J;r.add(Y(new zt(e,40),t));for(let s of[-.38,.38]){let o=Y(new He(.225,.02,10,40),i,0,s,0);o.rotation.x=tt/2,r.add(o)}r.add(ge(V(.03,.34,.03,i,.01),0,0,.335));for(let s=0;s<6;s++)r.add(ge(V(.13,.025,.03,i,.01),0,-.14+s*.056,.335));return r.rotation.z=-tt/2+.35,r.position.y=.45,Ge(r)},porteria:n=>{let e=L(n.color??"#ffffff",{r:.4}),t=Ge(je(.06,.06,2.4,e,-2.4,1.2,0,16),je(.06,.06,2.4,e,2.4,1.2,0,16)),i=je(.06,.06,4.92,e,0,2.4,0,16);i.rotation.z=tt/2,t.add(i);let r=L("#e9eef5",{r:1}),s=(a,l)=>{let c=l.clone().sub(a),u=Y(new ye(.009,.009,c.length(),4),r);u.position.copy(a).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),u.castShadow=!1,t.add(u)},o=(a,l,c)=>new F(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;s(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;s(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])s(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:n=>{let e=Oe("oro",n.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(r=>new se(...r)),i=Ge(Y(new zt(t,48),e),je(.07,.1,.34,e,0,.46,0,24),je(.2,.26,.12,e,0,.27,0,32),ge(V(.62,.22,.62,L("#2b2e38",{r:.4}),.03),0,.11,0));for(let r of[-1,1]){let s=Y(new He(.2,.032,12,32,tt),e,r*.4,1.17,0);s.rotation.z=-r*tt/2,i.add(s)}return i},cubo:n=>Ge(ge(V(1,1,1,Oe(n.material??"plastico",n.color??"#4f8bff"),.06),0,.5,0)),esfera:n=>Ge(Y(new ue(.6,48,32),Oe(n.material??"plastico",n.color??"#ff6a4f"),0,.6,0)),cilindro:n=>Ge(je(.5,.5,1.2,Oe(n.material??"plastico",n.color??"#37c26b"),0,.6,0,48)),cono:n=>Ge(Y(new mt(.6,1.3,48),Oe(n.material??"plastico",n.color??"#ffb02e"),0,.65,0)),aro:n=>Ge(Y(new He(.6,.16,20,60),Oe(n.material??"metal",n.color??"#c9d2dc"),0,.8,0)),torno:n=>Ge(Y(new zt(n.perfil.map(e=>new se(Math.abs(e[0]),e[1])),72),Object.assign(Oe(n.material??"plastico",n.color??"#7a3ff0"),{side:Mt}))),tubo:n=>Ge(Y(new sn(new ln(n.puntos.map(e=>new F(e[0],e[1]??0,e[2]??0))),120,.12,18),Oe(n.material??"plastico",n.color??"#4f8bff")))};function ah(n,e,t,i,r,s){let o=Y(new It(t,i),new rn({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,r,s),n.add(o),n}yt.ordenador=n=>{let e=L("#22262d",{r:.4,m:.3});return ah(Ge(ge(V(1.5,.95,.07,e,.03),0,.98,0),ge(V(.12,.5,.08,e,.02),0,.3,-.05),ge(V(.6,.05,.36,e,.02),0,.03,0)),er(n.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};yt.invento=n=>{let e=t=>new F(t[0],t[1]??0,t[2]??0);return Ge(...n.forma.map(t=>{let[i,r,s]=t.tam,o=t.material&&t.material!=="mate"?Oe(t.material,t.color):L(t.color,{r:t.material==="mate"?.95:.55}),a=t.forma==="caja"?V(i,r,s,o,Math.min(i,r,s)*.12):t.forma==="esfera"?Y(new ue(.5,32,24),o):t.forma==="cilindro"?Y(new ye(.5,.5,1,28),o):t.forma==="cono"?Y(new mt(.5,1,28),o):t.forma==="aro"?Y(new He(i/2,r/2,14,48),o):t.forma==="tubo"?Y(new sn(new ln(t.puntos.map(e)),60,i/2,14),o):Y(new zt(t.perfil.map(l=>new se(Math.abs(l[0]),l[1])),48),Object.assign(o.clone(),{side:Mt}));return["esfera","cilindro","cono"].includes(t.forma)&&a.scale.set(i,r,s),["tubo","torno"].includes(t.forma)||a.position.copy(e(t.en)),t.giro&&a.rotation.set(...t.giro.map(l=>l*tt/180)),a}))};function uh(n,e,t){let i=yt[n.cosa];if(i)return i(n,e,t);let r=Hd(n.cosa),s=new J;for(let o=0;o<5;o++){let a=Y(new It(1.5,1.5),new _n({map:r,alphaTest:.4,side:Mt,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,s.add(a)}return s}function mc(n,e,t=0){n.haz&&(n.haz.rotation.y=e*.9+.5),n.agujas&&(n.agujas[0].rotation.z=-e*1.4,n.agujas[1].rotation.z=-e*.25-1,n.agujas[2].rotation.z=-Math.floor(e*4)*tt/15),n.dientes&&(n.dientes[0].rotation.z=e*.9,n.dientes[1].rotation.z=-e*1.18+.2),n.llama&&n.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),n.fuego?.forEach((i,r)=>{i.scale.y=.75+.4*Math.sin(e*9+r*2.1),i.position.y=.48*i.scale.y,i.rotation.z=.16*Math.sin(e*7+r)}),n.leds?.forEach((i,r)=>{i.visible=Math.sin(e*(5+r%7)+r*1.9)>-.3}),n.orb?.forEach((i,r)=>{i.rotation.z=e*(3+r*.6)+r}),n.ruedas?.forEach(i=>{i.rotation.x=t*2.9}),n.cola&&(n.cola.rotation.z=.5*Math.sin(e*9))}var at=Math.PI,ne=(n,e,t,i,r=0)=>(n.position.set(e,t,i),n.rotation.y=r,n),qn=(n,e,t="#ffffff",i=160,r={})=>{let s=Y(new It(i,i,r.seg??1,r.seg??1),L(t,{mapa:n&&Lt(n),rep:n&&[e,e],r:r.r??1,relieve:n&&1.5,m:r.m??0}));return s.rotation.x=-at/2,s.castShadow=!1,s};function xp(n,e,t,i=["#6cc23a","#55a831","#86d44a","#4a9630"]){let r=new Bt;r.setAttribute("position",new Ye([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),r.setIndex([0,1,2,1,3,2,2,3,4]),r.setAttribute("normal",new Ye(Array(5).fill([0,1,0]).flat(),3));let s=L("#ffffff",{r:1,dos:!0}),o={value:0};s.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let u=n()*2*at,h=Math.sqrt(n())*t,f=Math.cos(u)*h,d=Math.sin(u)*h-2,p=(.16+n()*.26)*(Math.hypot(f,d)<1.6?.5:1);a.push({p:[f,0,d],r:[0,n()*6,0],s:[1,p,1],c:i[n()*i.length|0]})}let l=St(r,s,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function Tv(n,e,t){let i=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],r=[],s=[];for(let a=0;a<e;a++){let l=n()*2*at,c=1.8+n()*t,u=Math.cos(l)*c,h=Math.sin(l)*c-1;if(h>1&&Math.abs(u)<3.5)continue;let f=.28+n()*.2;r.push({p:[u,f/2,h],s:[1,f,1]}),s.push({p:[u,f,h],s:.07+n()*.04,c:i[n()*5|0]})}let o=new J;return o.add(St(new ye(.012,.012,1,5),L("#3f8a35"),r,!1),St(new nn(1,1),L("#ffffff",{r:.8}),s)),o}function vp(n,e,t=0){let i=new gn({color:n,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),r={value:0},s={value:new xe(e)};i.onBeforeCompile=a=>{a.uniforms.uT=r,a.uniforms.uK=s,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=Y(new It(150,150,220,220),i,0,t,-40);return o.rotation.x=-at/2,o.castShadow=!1,o.userData.viento=r,o}var Tr=(n,e,t)=>{let i=-(e+40);return .16*Math.sin(n*.55+t*1.1)+.12*Math.sin(i*.8-t*1.5+n*.3)+.05*Math.sin(n*2.1+i*1.7+t*2.6)};function yp(n,e,t=9,i=45,r=7){let s=new J;for(let o=0;o<t;o++){let a=-at*(.08+.84*o/(t-1)),l=11+n()*10,c=Y(new ue(1,28,16),L(e[o%e.length],{r:1}),Math.cos(a)*i,-1.5,Math.sin(a)*i);c.scale.set(l,r*(.6+n()*.7),l*.7),c.castShadow=!1,s.add(c)}return s}function wv(n,e,t,i=11,r=42,s=20){let o=new J;for(let a=0;a<i;a++){let l=-at*(.04+.92*a/(i-1)),c=s*(.55+n()*.7),u=new mt(c*.62,c,9,7),h=u.attributes.position,f=[],d=new xe(e),p=new xe(t);for(let g=0;g<h.count;g++){let y=h.getY(g)/c+.5,S=1+Math.sin(h.getX(g)*3.1+a)*Math.cos(h.getZ(g)*2.7)*.16;h.setX(g,h.getX(g)*S),h.setZ(g,h.getZ(g)*S);let _=d.clone().lerp(p,y>.52+.08*Math.sin(g*2.3)?1:0);f.push(_.r,_.g,_.b)}u.setAttribute("color",new Ye(f,3)),u.computeVertexNormals();let x=L("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let m=Y(u,x,Math.cos(l)*r,c/2-1.5,Math.sin(l)*r-4);m.castShadow=!1,o.add(m)}return o}function $o(n,e,t,i,r){let s=new J,o=7.5,a=4.4,l=7,c=Y(new It(o,14),L("#ffffff",{mapa:Lt(n),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-at/2;let u=L(e,{r:.95}),h=L(t,{r:.8});return s.add(c,ne(V(o,a,.1,u,0),0,a/2,-3.2),ne(V(.1,a,12,u,0),-o/2,a/2,2.2),ne(V(.1,a,12,u,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([f,d,p,x])=>{let m=ne(V(f,5,d,u,0),p,a+2.5,x);return m.castShadow=!1,m}),ne(V(o,.16,.16,h,.02),0,.08,-3.1),ne(V(.16,.16,12,h,.02),-o/2+.06,.08,2.2),ne(V(.16,.16,12,h,.02),o/2-.06,.08,2.2)),s}function hh(n,e=1.9,t=1.7){let i=new J,r=new OffscreenCanvas(256,256),s=r.getContext("2d"),o=s.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[n.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),s.fillStyle=o,s.fillRect(0,0,256,256);let c=cn("vent");for(let d=0;d<9;d++){let p=d*30,x=50+c()*110;s.fillStyle=n.noche?"#101a38":"#6f8fb8",s.fillRect(p,256-x,28,x);for(let m=0;m<14;m++)c()<.5&&(s.fillStyle=n.noche?"#ffd27a":"#dcebf8",s.fillRect(p+4+m%3*8,262-x+(m/3|0)*16,5,8))}let u=new dn(r);u.colorSpace=Dt;let h=new Ve(new It(e,t),new rn({map:u})),f=L("#f5f2ea");i.add(h);for(let[d,p,x,m]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])i.add(ne(V(x,m,.12,f,.01),d,p,.03));return i}var _p=n=>{let e=new J,t=L("#ffffff",{mapa:Lt("madera")}),i=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let r of[-.72,.72])e.add(ne(V(.08,2.5,.38,t,.01),r,1.25,0));e.add(ne(V(1.44,2.5,.04,L("#5b3b22"),0),0,1.25,-.17));for(let r=0;r<5;r++)if(e.add(ne(V(1.44,.06,.38,t,.01),0,.05+r*.6,0)),r<4){let s=-.62;for(;s<.55;){let o=.06+n()*.07,a=.3+n()*.17,l=V(o,a,.26,L(i[n()*7|0]),.01);l.position.set(s+o/2,.08+r*.6+a/2,.02),n()<.12&&(l.rotation.z=.22,s+=.06),e.add(l),s+=o+.008,n()<.1&&(s+=.16)}}return e},fh=n=>{let e=new J;e.add(ne(Y(new ye(.012,.012,1.2),L("#222")),0,.75,0),Y(new ye(.12,.42,.32,32,1,!0),L("#e04f38",{dos:!0,r:.5})));let t=Y(new ue(.11),L("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var Av={pueblo(n,e){if(e.dibujo==="barrio")return Jd(n,e,Zo);let t=new J,i=[],r=ns(n);t.add(qn("hierba",40));let s=Y(new It(7,90),L("#ffffff",{mapa:Lt("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);s.rotation.x=-at/2,t.add(s,r);for(let u of[-1,1])for(let h=-5;h<8;h++)t.add(ne(ch(n),u*(5+n()*.4),0,1.5-h*3.6,-u*at/2)),h%2&&(h>0&&i.push([u*3.1,3.1,-h*3.6+3]),t.add(ne(Zo(e.noche),u*3.1,0,-h*3.6+3)));for(let u=-3;u<4;u++)t.add(gp([-3.7,4.6,-1.5-u*5],[3.7,4.6,-3.5-u*5],n));let o=L("#ffffff",{mapa:Lt("ladrillo"),rep:[1,5],relieve:2}),a=new J;a.add(ne(V(3,13,3,o,0),0,6.5,0),ne(V(3.4,.4,3.4,L("#d8cdb8"),0),0,10,0),ne(Y(new mt(2.5,4.4,4),L("#2f9c84",{r:.6})),0,15.2,0,at/4));let l=yt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new J;for(let[u,h,f]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let d=new J;for(let p of[-.75,.75])d.add(ne(V(.08,2,.08,L("#6d4526"),0),p,1,.4));d.add(ne(V(1.7,.8,.8,L("#ffffff",{mapa:Lt("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=V(.3,.05,1.2,L(p%2?"#ffffff":f),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,d.add(x)}for(let p=0;p<9;p++)d.add(ne(Y(new ue(.11,12,10),L(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(ne(d,u,0,h,u<0?.7:-.7))}return t.add(c),{g:t,luces:i,nubes:r}},ciudad(n,e){let t=new J,i=[],r=e.noche?null:ns(n,7),s=L("#ffffff",{mapa:Lt("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=Y(new It(9,120),s,0,0,-40);o.rotation.x=-at/2,t.add(qn("baldosa",60,"#b9bfc8"),ne(new J,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let u of[-1.5,1.5])a.push({p:[u,.02,8-c*3.4]});t.add(St(new pt(.13,.01,1.4),L("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(ne(V(3,.16,120,L("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let u=-5;u<12;u++)t.add(ne(Yo(n,7+n()*17,e.noche),c*(9.2+n()),0,3-u*5));t.add(ne(Yo(n,16,e.noche),c*2.6,0,34));for(let u=-3;u<6;u++)t.add(ne(Zo(e.noche),c*4.9,.1,1-u*7)),u>=0&&i.push([c*4.9,3.2,1-u*7]),(!e.noche||u%2)&&t.add(ne(qo(n),c*6.3,.1,-2.5-u*7))}for(let c=0;c<9;c++)t.add(ne(Yo(n,18+n()*24,e.noche),(c-4)*5.5,0,-62-n()*9));let l=[];for(let c=0;c<6;c++){let u=yt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},n),h=c%2?1:-1;u.rotation.y=h>0?at:0,u.userData.va={x:h*3,z0:-c*11,v:-h*(5+n()*3)},t.add(u),l.push(u)}return r&&t.add(r),{g:t,luces:i,coches:l,nubes:r}},campo(n,e){let t=new J,i=ns(n);t.add(qn("hierba",44),xp(n,14e3,17),Tv(n,150,13),yp(n,["#6fae45","#5b9c3f","#83bd52"]),i);for(let s=0;s<16;s++){let o=-at*n(),a=9+n()*22;t.add(ne(qo(n),Math.cos(o)*a,0,Math.sin(o)*a-3))}let r=L("#ffffff",{mapa:Lt("madera")});for(let s=0;s<12;s++)if(t.add(ne(V(.13,1,.13,r,.02),-11+s*2,.5,-6)),s<11)for(let o of[.45,.8])t.add(ne(V(2,.11,.06,r,.01),-10+s*2,o,-6));return{g:t,nubes:i,pajaros:9}},bosque(n,e){let t=new J;t.add(qn("hierba",44,"#9fbf8a"),xp(n,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let i=0;i<90;i++){let r=n()*2*at,s=4.4+n()*24,o=Math.cos(r)*s,a=Math.sin(r)*s-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=n()<.72?lh(n):qo(n);l.scale.setScalar(1.3+n()*1.4),t.add(ne(l,o,0,a,n()*6))}for(let i=0;i<14;i++){let r=new J;r.add(ne(Y(new ye(.05,.07,.22,10),L("#f3ead8")),0,.11,0),ne(Y(new ue(.16,18,10,0,2*at,0,at/2),L("#e0322b",{r:.5})),0,.19,0)),t.add(ne(r,(n()-.5)*8,0,-1-n()*6))}for(let i=0;i<9;i++)t.add(ne(yt.roca({},n),(n()-.5)*14,-.15,-3-n()*9,n()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(n){let e=new J,t=ns(n,7),i=vp("#1fa3c9","#d9fbff",-.12);i.position.z=-80,e.add(qn("arena",26),i,t),e.children[0].position.z=70;let r=Y(new It(150,2.2),L("#ffffff",{r:1}),0,.03,-5.6);r.rotation.x=-at/2,r.material.transparent=!0,r.material.opacity=.75,r.userData.espuma=!0,e.add(r);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new J,u=L("#a87a4a",{r:1}),h=0;for(let f=0;f<9;f++)h+=.05*f*.5,c.add(ne(Y(new ye(.13,.17,.52,10),u),h,.25+f*.47,0));for(let f=0;f<9;f++){let d=Y(new ue(1,14,6),L("#3f9c42",{dos:!0,r:.8}));d.scale.set(1.15,.06,.24);let p=new J;d.position.x=1,p.add(d),p.position.set(h,4.4,0),p.rotation.set(0,f*2*at/9,-.42),p.userData.ond=f,c.add(p)}c.scale.setScalar(l),e.add(ne(c,o,0,a,n()*6))}let s=new J;s.add(ne(Y(new ye(.04,.04,2.6),L("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)s.add(ne(Y(new mt(1.4,.6,5,1,!0,o*at/4,at/4),L(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(ne(s,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(n,e){let t=new J,i=vp("#0f63a8","#bfe9ff"),r=ns(n,9),s=new J;i.position.z+=22,t.add(i,r);for(let o=0;o<7;o++)s.add(ne(V(.42,.16,3,L("#ffffff",{mapa:Lt("madera")}),.04),-1.32+o*.44,0,0));return s.add(ne(V(3.2,.12,.2,L("#6d4526"),.02),0,.12,-1.1),ne(V(3.2,.12,.2,L("#6d4526"),.02),0,.12,1.1)),t.add(s),{g:t,nubes:r,balsa:s,pajaros:5}},submarino(n){let e=new J;e.add(qn("arena",26,"#7fb7c4"));for(let i=0;i<26;i++){let r=yt.roca({color:["#53707e","#6a5a7e","#4d6672"][i%3]},n);r.scale.setScalar(.6+n()*2.2);let s=-at*n(),o=4+n()*20;e.add(ne(r,Math.cos(s)*o,-.2,Math.sin(s)*o-1,n()*6))}for(let i=0;i<60;i++){let r=new J,s=1+n()*3,o=L(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][n()*4|0],{dos:!0}),a=Y(new ue(1,10,10),o,0,s/2,0);a.scale.set(.12,s/2,.05),r.add(a),r.userData.ond=n()*6;let l=n()*2*at,c=2.2+n()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(ne(r,Math.cos(l)*c,0,Math.sin(l)*c-2,n()*6))}let t=[];for(let i=0;i<16;i++){let r=yt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][i%4]});r.scale.setScalar(.35+n()*.5),r.userData.nada={r:2.5+n()*7,y:.6+n()*4,v:.25+n()*.3,f:n()*6},t.push(r),e.add(r)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(n){let e=new J,t=ns(n,8);e.add(qn(null,1,"#eef4fb",160),wv(n,"#6f7888","#ffffff"),t);for(let i=0;i<40;i++){let r=-at*n(),s=6+n()*24,o=lh(n);o.scale.setScalar(1+n()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=L("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(ne(o,Math.cos(r)*s,0,Math.sin(r)*s-3))}for(let i=0;i<9;i++)e.add(ne(yt.roca({},n),(n()-.5)*15,-.1,-2-n()*9,n()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(n){let e=new J;e.add(qn("arena",30,"#ffdfae"),yp(n,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,i,r,s]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new J,a=0;for(let l=0;l<5;l++){let c=s*(.12+n()*.16),u=r*(1-l*.07)*(.92+n()*.16);o.add(ne(Y(new ye(u*.96,u,c,11),L(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(ne(o,t,0,i,n()*6))}for(let t=0;t<12;t++){let i=new J,r=L("#4d8f4a",{r:.9});i.add(ne(Y(new Ft(.2,1.5,6,14),r),0,.9,0));for(let s of[-1,1])i.add(ne(Y(new Ft(.12,.4,6,12),r),s*.42,1.25+n()*.3,0));e.add(ne(i,(n()<.5?-1:1)*(2.8+n()*11),0,-1-n()*15,n()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(n,e){let t=$o("madera","#8fb7c9","#f5f2ea",n,e),i=L("#ffffff",{mapa:Lt("madera")}),r=fh(e);t.add(ne(hh(e),-1.3,2.3,-3.12),ne(_p(n),2.6,0,-2.85),ne(r,0,3.35,-1.2));let s=new J;s.add(ne(V(1.5,.35,2.3,i,.03),0,.25,0),ne(V(1.4,.25,2.2,L("#f4f1ea"),.1),0,.52,0),ne(V(1.46,.16,1.5,L("#d9534a"),.07),0,.63,.35),ne(V(1,.2,.5,L("#ffffff"),.09),0,.72,-.8),ne(V(1.5,1.1,.1,i,.03),0,.55,-1.15)),t.add(ne(s,-2.75,0,-1.5),ne(yt.maceta({},n),1.4,0,-2.6));let o=Y(new ye(1.3,1.3,.03,48),L("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(ne(V(.5,.62,.04,L(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:r}},oficina(n,e){let t=$o("baldosa","#5b4a9e","#3f3278",n,e),i=fh(e),r=new J;t.add(ne(hh(e,2.3,1.8),-1.2,2.4,-3.12),ne(_p(n),2.7,0,-2.85),ne(i,0,3.35,-1.2));let s=yt.mesa({});s.scale.x=1.15;let o=yt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),r.add(s,ne(o,.1,.83,-.15),ne(V(.7,.03,.22,L("#e9ecf1"),.01),0,.85,.25));let a=yt.taza({color:"#ff7a45"},n);a.scale.setScalar(.22),r.add(ne(a,.85,.83,.15)),t.add(ne(r,.3,0,-2.1),ne(yt.maceta({},n),-3.1,0,-2.5),ne(yt.silla({}),-1.3,0,-1.7,.6));let l=yt.reloj();return l.scale.setScalar(.36),t.add(ne(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:i}},aula(n,e){let t=$o("madera","#f0e2c2","#8a5f38",n,e),i=new J;i.add(V(4,1.9,.08,L("#8a5f38"),.02),ne(V(3.8,1.7,.1,L("#22543d",{r:1}),.01),0,0,.01),ne(Y(new It(3.6,1.6),L("#ffffff",{r:1,mapa:er(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(ne(i,0,2.3,-3.1));for(let[s,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=yt.mesa({});a.scale.set(.6,.9,.7),t.add(ne(a,s,0,o),ne(yt.silla({color:"#3f6fd9"}),s,0,o+.75,at));let l=yt.libros({},n);l.scale.setScalar(.3),t.add(ne(l,s+.2,.75,o))}let r=yt.planeta({});return r.scale.setScalar(.32),t.add(ne(r,1.9,.85,-2.5),ne(yt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(n,e){let t=$o("baldosa","#dfe9f0","#7fa3b8",n,e),i=L("#f7fafc",{r:.35});for(let[s,o,a]of[[0,-2.6,0],[-3.1,-.4,at/2],[3.1,-.4,-at/2]]){let l=new J;l.add(ne(V(3.2,.1,.8,i,.02),0,.95,0),ne(V(3.1,.9,.7,L("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let u=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],h=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],f=new J;f.add(Y(new zt(h.map(d=>new se(...d)),24),Oe("cristal","#e8f6ff")),ne(Y(new ye(c%2?.1:.08,c%2?.155:.08,.16,20),L(u,{e:u,ei:.8})),0,.09,0)),l.add(ne(f,-1.3+c*.5,1,0))}t.add(ne(l,s,0,o,a))}let r=yt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return r.scale.setScalar(.8),t.add(ne(r,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},nubes(n,e){let t=new J,i=[],r=new xe;for(let o=0;o<5200;o++){let a=n()*7,l=34*n()**.62,c=(o%5?.16+n()*.3:.5+n()*.7)+l*.03,u=Math.cos(a)*l,h=Math.sin(a)*l-6,f=l<3?0:Math.max(0,Math.sin(u*.5+1)*Math.cos(h*.42))*Math.min(2.2,l*.09);i.push({p:[u,f-c*(o%5?.45:.72),h],s:[c*1.25,c*.8,c],c:r.setScalar(.86+n()*.14).clone()})}let s=St(new nn(1,3),L("#ffffff",{r:1}),i);return s.userData.adorno=!0,t.add(s),{g:t,pajaros:5}},castillo(n,e){let t=new J,i=L("#6d7470",{r:.95}),r=L("#4a504e",{r:.95}),s=L("#ffffff",{mapa:Lt("adoquin"),rep:[4,7],r:.55,relieve:2}),o=Y(new It(14,26),s,0,0,1),a=Y(new It(2.6,20),L("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-at/2,t.add(o,a,ne(V(14,11,.3,r,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(ne(V(.3,11,26,r,0),p*7,5.5,1));for(let x=0;x<5;x++){let m=-6.4+x*3.4;t.add(ne(Y(new ye(.42,.48,9,20),i),p*4.3,4.5,m),ne(V(1.3,.5,1.3,i,.04),p*4.3,.25,m),ne(V(1.2,.4,1.2,i,.04),p*4.3,7.6,m))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),u=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let m=x*56+p%2*28-28,g=p*56;c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(m+28,g),c.lineTo(m+56,g+28),c.lineTo(m+28,g+56),c.lineTo(m,g+28),c.closePath(),c.fill(),c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(m+56,g+28),c.lineTo(m+84,g+56),c.lineTo(m+56,g+84),c.lineTo(m+28,g+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let h=new dn(l);h.colorSpace=Dt;let f=new rn({map:h,transparent:!0});for(let[p,x,m]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(ne(new Ve(new It(x,m),f),p,1.7+m/2,-8.02));for(let p=0;p<3;p++)t.add(ne(V(5.4-p*.8,.2,3-p*.5,i,.02),0,.1+p*.2,-6));t.add(ne(yt.trono({}),0,.6,-6.1));let d=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let m=Y(new mt(.13,.42,12),L("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);m.castShadow=!1,t.add(m,ne(Y(new ye(.26,.1,.22,16),Oe("metal","#3a3d40")),p,1.68,x),ne(Y(new ye(.04,.06,1.6,10),Oe("metal","#3a3d40")),p,.8,x)),d.push([p,2.1,x])}return{g:t,dentro:!0,luces:[[0,4.6,1.5],...d.slice(0,2)],motas:"#d9f5de"}},cocina(n,e){let t=$o("baldosa","#f7dfb8","#d98a4a",n,e),i=L("#3f8f86",{r:.6}),r=L("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(ne(V(1.16,.9,.8,i,.02),-3+a*1.2,.45,-2.7),ne(V(.4,.04,.05,Oe("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(ne(V(1.16,1,.5,i,.02),-3+a*1.2,2.9,-2.9));t.add(ne(V(7.3,.1,.9,r,.02),0,.95,-2.68),ne(hh(e,1.9,1.4),0,2.6,-3.12));let s=yt.mesa({});t.add(ne(s,2.3,0,-.9));for(let a=0;a<6;a++)t.add(ne(Y(new ue(.12,16,12),L(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(ne(Y(new ye(.24,.22,.28,28),L(l,{m:.5,r:.35})),a,1.14,-2.6));let o=fh(e);return t.add(ne(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(n){let e=new J,t=Y(new It(160,160,120,120),L("#c3c5ca",{mapa:Lt("crateres"),rep:[9,9],r:1,relieve:5})),i=t.geometry.attributes.position;for(let s=0;s<i.count;s++){let o=i.getX(s),a=i.getY(s),l=Math.hypot(o,a);i.setZ(s,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-at/2;let r=yt.planeta({});r.scale.setScalar(5.5),e.add(t,ne(r,9,11,-46));for(let s=0;s<16;s++){let o=yt.roca({color:"#a3a5aa"},n);o.scale.setScalar(.3+n()*1.1),e.add(ne(o,(n()-.5)*24,-.1,-2-n()*18,n()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:r}},espacio(n){let e=new J,t=yt.planeta({});t.scale.setScalar(9),e.add(ne(t,-7,-9,-30));let i=yt.luna({});i.scale.setScalar(1.6),e.add(ne(i,9,8,-34));for(let r=0;r<26;r++){let s=yt.roca({color:"#8a7f78"},n);s.scale.setScalar(.15+n()*.6),s.userData.rueda=.2+n(),e.add(ne(s,(n()-.5)*26,(n()-.3)*12,-5-n()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(n){let e=new J;e.add(qn(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new Po(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let i=[],r=[];for(let s=0;s<170;s++){let o=n()*2*at,a=5+n()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let u=.6+n()*n()*7;i.push({p:[l,u/2,c],s:[.9+n(),u,.9+n()]}),r.push({p:[l,u+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][n()*3|0]})}return e.add(St(new pt(1,1,1),L("#152244",{r:.35,m:.5}),i),St(new pt(1,1,1),new rn({color:"#ffffff",toneMapped:!1}),r,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(n,e){let t=new J,i=[],r=L("#f4f7f2",{r:1}),s=(d,p,x,m)=>{let g=V(d,.012,p,r,0);g.castShadow=!1,t.add(ne(g,x,.012,m))};t.add(qn("hierba",40,"#cfe8c4"));for(let d=0;d<16;d+=2){let p=Y(new It(36,3.4),L("#8fd05f",{mapa:Lt("hierba"),rep:[9,1],r:1}),0,.006,12-d*3.4);p.rotation.x=-at/2,p.castShadow=!1,t.add(p)}s(.12,46,-17,-15),s(.12,46,17,-15),s(34,.12,0,-37),s(34,.12,0,-12),s(.12,8,-8,-33),s(.12,8,8,-33),s(16,.12,0,-29);let o=Y(new pr(4.4,4.52,64),r,0,.014,-12);o.rotation.x=-at/2,o.castShadow=!1,t.add(o);let a=yt.porteria({});a.scale.setScalar(1.5),t.add(ne(a,0,0,-37));let l=L("#5d6678",{r:1}),c=[],u=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],h=(d,p,x,m)=>{let g=new J;for(let _=0;_<9;_++)g.add(ne(V(m,.8,1.3,l,0),0,1.3+_*.8,-_*1.3));t.add(ne(g,d,0,p,x));let y=Math.cos(x),S=Math.sin(x);for(let _=0;_<9;_++)for(let w=-m/2+.4;w<m/2;w+=.75){if(n()<.1)continue;let b=-_*1.3+.1,v=w+n()*.2;c.push({p:[d+v*y+b*S,2.05+_*.8+n()*.12,p-v*S+b*y],r:[0,x,0],c:u[n()*u.length|0]})}};h(0,-42,0,46),h(-22,-15,at/2,48),h(22,-15,-at/2,48),t.add(St(new Ft(.24,.42,3,8),L("#ffffff",{r:1}),c,!1),St(new ue(.17,8,6),L("#ffffff",{r:1}),c.map(d=>({...d,p:[d.p[0],d.p[1]+.55,d.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][n()*4|0]})),!1));let f=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let d=0;d<12;d++)t.add(ne(V(3.6,.8,.12,L(f[d%4],{r:.5}),.02),-20.5+d*3.7,.42,-39.6));for(let[d,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new J;x.add(ne(V(.5,16,.5,L("#aab2bf",{m:.5,r:.4}),.02),0,8,0),ne(V(4.6,2.4,.4,L("#39404d"),.03),0,16.6,0));for(let m=0;m<8;m++)x.add(ne(V(.8,.8,.1,L("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+m%4*1.1,16.1+(m>>2),.26));x.rotation.y=Math.atan2(-d,-12-p),x.position.set(d,0,p),t.add(x)}return i.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:i,nubes:null}},cancha(n,e){let t=new J,i=L("#f4f1e8",{r:.6}),r=(b,v,M,R)=>{let A=V(b,.008,v,i,0);A.castShadow=!1,t.add(ne(A,M,.012,R))},s=(b,v,M,R=0,A=2*at)=>{let T=Y(new pr(b-.04,b+.04,72,1,R,A),i,v,.014,M);T.rotation.x=-at/2,T.castShadow=!1,t.add(T)};t.add(qn(null,1,"#191c28"));let o=["#c98f52","#bd834a","#d39a5c","#b77d45"],a=[];for(let b=-31;b<=31;b++)for(let v=-10.5+n()*1.6;v<12;v+=2.6)a.push({p:[b*.24,.002,v],s:[.232,.004,2.57],c:o[n()*o.length|0]});t.add(St(new pt(1,1,1),L("#ffffff",{r:.28}),a,!1));let l=Y(new It(3.6,4.6),L("#24408f",{r:.35}),0,.008,-6.2);l.rotation.x=-at/2,l.castShadow=!1,t.add(l),r(.08,4.6,-1.8,-6.2),r(.08,4.6,1.8,-6.2),r(3.68,.08,0,-3.9),r(15,.08,0,-8.5),r(.08,21,-7.4,1.8),r(.08,21,7.4,1.8),r(14.8,.08,0,5.2),s(1.8,0,-3.9),s(6,0,-8.2,at,at),s(1.8,0,5.2);let c=L("#2a3350",{m:.5,r:.4}),u=L("#ee5a1c",{r:.35}),h=L("#f4f4f4",{r:.9}),f=3.05,d=-7.2;t.add(ne(V(.24,3.3,.24,c,.04),0,1.65,d-.85),ne(V(.16,.16,.8,c,.03),0,3.3,d-.48),ne(V(.5,1.1,.5,L("#1c3f94",{r:.7}),.08),0,.55,d-.85));let p=ne(V(1.9,1.15,.05,new gn({color:"#dbeaff",roughness:.08,transparent:!0,opacity:.22,depthWrite:!1}),.01),0,f+.4,d-.08);p.castShadow=!1,t.add(p);for(let[b,v,M,R]of[[1.9,.07,0,.975],[1.9,.07,0,-.175],[.07,1.15,-.915,.4],[.07,1.15,.915,.4],[.66,.05,0,.5],[.66,.05,0,.06],[.05,.46,-.31,.28],[.05,.46,.31,.28]])t.add(ne(V(b,v,.04,i,.008),M,f+R,d-.04));let x=Y(new He(.32,.028,10,48),u,0,f,d+.34);x.rotation.x=at/2,t.add(x,ne(V(.14,.06,.12,u,.02),0,f-.01,d));let m=(b,v)=>{let M=v.clone().sub(b),R=Y(new ye(.007,.007,M.length(),4),h);R.position.copy(b).add(v).multiplyScalar(.5),R.quaternion.setFromUnitVectors(new F(0,1,0),M.normalize()),t.add(R)};for(let b=0;b<12;b++)for(let v of[-1,1]){let M=R=>{let A=(b+v*R*.55)/12*2*at,T=.31-R*.055;return new F(Math.cos(A)*T,f-R*.22,d+.34+Math.sin(A)*T)};for(let R=0;R<2;R++)m(M(R),M(R+1))}let g=L("#252a3b",{r:1}),y=[],S=["#a9413a","#c99a3a","#c4cad8","#3f66a8","#a39684","#8a3d5c","#343a4e"],_=(b,v,M,R)=>{let A=Math.cos(M),T=Math.sin(M),P=new J;for(let C=0;C<10;C++)P.add(ne(V(R,.7,1.1,g,0),0,.35+C*.6,-C*1.05));t.add(ne(P,b,0,v,M));for(let C=0;C<10;C++)for(let N=-R/2+.3;N<R/2;N+=.66){if(n()<.08)continue;let I=-C*1.05+.1,U=N+n()*.2;y.push({p:[b+U*A+I*T,.98+C*.6+n()*.1,v-U*T+I*A],r:[0,M,0],c:S[n()*S.length|0]})}};_(0,-12.6,0,28),_(-10,-1,at/2,22),_(10,-1,-at/2,22),t.add(St(new Ft(.21,.34,3,8),L("#ffffff",{r:1}),y,!1),St(new ue(.15,8,6),L("#ffffff",{r:1}),y.map(b=>({...b,p:[b.p[0],b.p[1]+.46,b.p[2]],c:["#e8bd96","#a86b43","#7a4a2c","#f0cdae"][n()*4|0]})),!1));let w=["#1c3f94","#c9252c","#1f7a52","#d08a1e"];for(let b=0;b<8;b++)t.add(ne(V(1.9,.6,.1,L(w[b%4],{r:.5}),.02),-7+b*2,.3,-11.4));for(let b=0;b<7;b++)t.add(ne(V(.8,.25,.1,L("#ffffff",{e:"#fff1cf",ei:4}),.02),-7.2+b*2.4,7.8,-11));return{g:t,cielo:["#070912","#161b30"],luces:[[-3,5,2.5],[3,5,2],[0,5.5,-5]],colorLuz:["#ffe8c4","#fff4e0","#c4d6ff"],nubes:null}},senado(n,e){let t=new J,i=[],r=L("#ded5c4",{r:.3}),s=L("#6e241f",{r:.28}),o=L("#18382b",{r:.28}),a=L("#b98b45",{r:.4}),l=Oe("oro"),c=L("#3c1d0e",{r:.4}),u=L("#d9ccb6",{r:.6});t.add(qn(null,1,"#cfc4b0",80,{r:.25}));let h=[[],[]];for(let S=-9;S<=9;S++)for(let _=-16;_<10;_++)S+_&1&&h[_%4?0:1].push({p:[S*.6,.004,_*.6],s:[.58,.008,.58]});t.add(St(new pt(1,1,1),o,h[0],!1),St(new pt(1,1,1),s,h[1],!1));let f=-9.4,d=(S,_,w,b,v,M,R)=>t.add(ne(V(S,_,w,b,.02),v,M,R));d(20,8,.4,a,0,4,f-.3),d(20,1.4,.5,s,0,.7,f-.1);for(let[S,_,w]of[[1.45,.08,l],[1.6,.2,r],[4.9,.34,r],[5.14,.07,l],[5.3,.16,r]])d(20,_,.6,w,0,S,f);d(2.1,3.1,.2,L("#7d5f2f",{r:.4,m:.8}),0,3.2,f);for(let S=0;S<6;S++)for(let _=0;_<9;_++)t.add(ne(Y(new ue(.05,10,8),l),-.75+S*.3,1.95+_*.31,f+.12));for(let S of[-4.6,-2.7,2.7,4.6])d(1,1.7,.12,c,S,2.9,f-.02),t.add(ne(Y(new fi(.5,40),c),S,3.75,f+.05),ne(Y(new He(.53,.06,10,40,Math.PI),r),S,3.75,f+.08)),d(.6,.14,.3,r,S,2.2,f+.12),t.add(ne(Y(new Ft(.2,.14,6,16),r),S,2.55,f+.14),ne(Y(new ue(.17,20,16),r),S,2.98,f+.14));let p=(S,_,w,b)=>{t.add(ne(Y(new ye(.24,.28,b,24),w),S,b/2,_)),d(.8,.22,.8,r,S,.11,_),d(.78,.24,.78,r,S,b+.12,_),t.add(ne(Y(new ye(.3,.3,.1,24),l),S,b-.08,_))};for(let S of[-1.55,1.55])p(S,f+.45,s,4.6);for(let S of[-3.65,3.65])p(S,f+.45,o,4.6);for(let S of[-6.6,6.6])for(let _ of[-7.6,-3.8,0])p(S,_,r,5.6);let x=[],m=[],g=[],y=[];for(let S of[-1,1])for(let _=0;_<4;_++){let w=S*(2.9+_*.78),b=.34+_*.42;d(.8,b,8.4,r,w+S*.12,b/2,-4.4),d(.52,.08,8.4,L("#8d1c17",{r:.7}),w,b+.04,-4.4),d(.04,.08,8.4,l,w-S*.29,b-.1,-4.4);for(let v=0;v<12;v++){if(n()<.08)continue;let M=-8.2+v*.66+n()*.12,R=b+.08;x.push({p:[w,R+.36,M],s:[1,1+n()*.12,1]},{p:[w-S*.22,R+.1,M],s:[1.1,.5,1]}),m.push({p:[w-S*.02,R+.84,M+(n()-.5)*.06],s:[.92,1.2,1]}),g.push({p:[w-S*.2,R+.42,M],s:[.05,.52,.08],r:[(n()-.5)*.9,0,0]}),y.push({p:[w-S*.02,R+.94,M],r:[Math.PI/2,0,0]})}}t.add(St(new Ft(.2,.3,6,14),L("#e6dfcf",{r:.9}),x,!1),St(new ue(.12,20,16),u,m,!1),St(new pt(1,1,1),L("#4c164e",{r:.8}),g,!1),St(new He(.115,.022,8,24),L("#3b7a22",{r:.6}),y,!1));for(let S of[-2.7,2.7])d(.6,1.6,.05,L("#8d1c17",{r:.7}),S,3.9,f+.42),d(.64,.09,.07,l,S,3.05,f+.42);return i.push([-3,4.2,2],[3,4.5,-4],[0,5,-7]),{g:t,cielo:["#1a120c","#2a1d12"],luces:i,colorLuz:["#ffd098","#ffb870","#ffc98a"],nubes:null,dentro:!0}},coliseo(n,e){let t=new J,i=L("#c9b48e",{r:.95}),r=L("#3a2a1c",{r:1}),s=L("#8d1c17",{r:.8}),o=Oe("oro"),a=15,l=-3;t.add(qn(null,1,"#c99d62",90,{r:1}));let c=[];for(let m=0;m<260;m++){let g=(n()-.5)*18,y=5-n()*18;c.push({p:[g,.015,y],s:[.3+n(),.15,.3+n()],c:["#b98c54","#d7ae72","#a97d49"][n()*3|0]})}t.add(St(new ue(.08,6,4),L("#ffffff",{r:1}),c,!1));let u=[],h=[],f=[],d=[],p=46;for(let m=0;m<3;m++){let g=a+m*1.5,y=1.8+m*1.9;for(let S=0;S<=p;S++){let _=-Math.PI*.72+S/p*Math.PI*1.44,w=Math.sin(_)*g,b=l-Math.cos(_)*g,v=g*Math.PI*1.44/p,M=V(v*1.04,.45,.9,i,0);t.add(ne(M,w,y-.5,b,-_));let R=V(v*1.04,.12,.08,m?i:s,0);t.add(ne(R,Math.sin(_)*(g-.5),y-.2,l-Math.cos(_)*(g-.5),-_)),f.push({p:[Math.sin(_)*(g+.5),y+.45,l-Math.cos(_)*(g+.5)],s:[v*.6,1.3,.1],r:[0,-_,0]}),d.push({p:[Math.sin(_+v/g/2)*(g+.35),y+.4,l-Math.cos(_+v/g/2)*(g+.35)],s:[.22,1.6,.22],r:[0,-_,0]});for(let A=-1;A<=1;A++){if(n()<.12)continue;let T=_+A*v/g/3.1,P=[Math.sin(T)*(g-.1),y+.02+n()*.08,l-Math.cos(T)*(g-.1)];u.push({p:P,c:["#e6dfcf","#d8cdb6","#a9413a","#3f66a8","#c99a3a","#e6dfcf"][n()*6|0]}),h.push({p:[P[0],P[1]+.46,P[2]]})}}}t.add(St(new pt(1,1,1),r,f,!1),St(new pt(1,1,1),i,d,!1),St(new Ft(.2,.3,4,8),L("#ffffff",{r:1}),u,!1),St(new ue(.14,10,8),L("#d9ccb6",{r:.7}),h,!1));for(let m=0;m<=p;m++){let g=-Math.PI*.72+m/p*Math.PI*1.44,y=V(a*Math.PI*1.44/p*1.04,1.2,.5,i,0);t.add(ne(y,Math.sin(g)*(a-.8),.6,l-Math.cos(g)*(a-.8),-g));let S=V(.9,.05,2.6,m%2?s:L("#e6dfcf",{r:.9}),0);S.rotation.x=.25;let _=new J;_.add(S),t.add(ne(_,Math.sin(g)*(a+3.4),7.6,l-Math.cos(g)*(a+3.4),-g))}let x=l-a+1.1;t.add(ne(V(3.6,1.5,1,s,.03),0,.95,x),ne(V(3.8,.16,1.1,o,.03),0,1.76,x),ne(V(3.6,.16,1.3,L("#4c164e",{r:.8}),.03),0,3.8,x));for(let m of[-1.7,1.7])t.add(ne(Y(new ye(.1,.1,2.1,16),o),m,2.8,x+.4));return{g:t,luces:[],nubes:null}},ring(n,e){let t=new J,i=4.3,r=L("#dfe6ee",{r:.95}),s=L("#1c3f94",{r:.7}),o=L("#c9252c",{r:.7}),a=L("#f3f5f8",{r:.6}),l=L("#10131d",{r:1});t.add(ne(V(i*2+.5,.1,i*2+.5,r,.02),0,-.05,0),ne(V(i*2+.5,1.1,i*2+.5,s,.02),0,-.66,0));let c=qn(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let u=(x,m,g)=>{let y=Y(x,L(m,{r:1}),0,g,0);y.rotation.x=-at/2,y.castShadow=!1,t.add(y)};u(new fi(1.95,64),"#c9d6ea",.004),u(new pr(1.95,2.07,64),"#c9252c",.006),u(new pr(2.2,2.26,64),"#1c3f94",.006);for(let[x,m,g]of[[-i,-i,o],[i,-i,s],[-i,i,a],[i,i,a]])t.add(ne(Y(new ye(.07,.07,1.75,16),L("#3a4150",{m:.6,r:.35})),x,.85,m),ne(V(.24,1.15,.24,g,.06),x*.975,.82,m*.975));for(let[x,m]of[.45,.8,1.15,1.5].entries())for(let[g,y,S]of[[0,-i,0],[-i,0,at/2],[i,0,at/2]]){let _=Y(new ye(.028,.028,i*2,10),[o,a,s,a][x]);_.rotation.set(0,S,at/2,"YXZ"),_.position.set(g,m,y),t.add(_)}let h=[],f=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],d=(x,m,g,y)=>{let S=Math.cos(g),_=Math.sin(g),w=new J;for(let b=0;b<11;b++)w.add(ne(V(y,.75,1.1,l,0),0,-1+b*.62,-b*1.05));t.add(ne(w,x,0,m,g));for(let b=0;b<11;b++)for(let v=-y/2;v<y/2;v+=.62){if(n()<.06)continue;let M=-b*1.05,R=v+n()*.2;h.push({p:[x+R*S+M*_,-.28+b*.62+n()*.12,m-R*_+M*S],r:[0,g,0],c:f[n()*f.length|0]})}};d(0,-7.6,0,30),d(-8.4,0,at/2,26),d(8.4,0,-at/2,26),t.add(St(new Ft(.22,.4,3,8),L("#ffffff",{r:1}),h,!1),St(new ue(.155,8,6),L("#ffffff",{r:1}),h.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][n()*4|0]})),!1));let p=Y(new It(14,1),L("#ffffff",{r:.8,mapa:er(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let m=new J;m.add(V(.9,.5,.3,l,.04),ne(V(.75,.36,.06,L("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),m.rotation.x=.6,m.position.set(-6.2+x*2.5,7.4,-7.5),t.add(m)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(n,e){let t=new J,i=new xe(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),r=[];for(let h=0;h<=20;h++){let f=h/20*at/2;r.push([Math.sin(f)*5,5-Math.cos(f)*5])}new qt().moveTo(14,0);let o=new Bt,a=[],l=[],c=[[22,0],[0,0],...r.map(([h,f])=>[-h-3,f]),[-8,30]];c.forEach(([h,f])=>a.push(-40,f,h,40,f,h));for(let h=0;h<c.length-1;h++)l.push(h*2,h*2+1,h*2+2,h*2+1,h*2+3,h*2+2);o.setAttribute("position",new Ye(a,3)),o.setIndex(l),o.computeVertexNormals();let u=Y(o,L(i,{r:1,dos:!0}));return u.castShadow=!1,t.add(u),{g:t,cielo:["#"+i.clone().multiplyScalar(.5).getHexString(),"#"+i.getHexString()],estudio:!0}}},bp=(n,e,t)=>Av[n](e,t);var is=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Xs="Montserrat, sans-serif",qs="#ffd23f",dh=(n,e)=>{let[t,i]=n.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(i?","+i:"")};function Mp(n,e,t,i,r,s,o,a){let l=Math.min(e,t)/1080,c=d=>{let p=d.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},u=[];n.save(),n.textBaseline="middle",n.lineJoin="round";for(let d of o.cosas){for(let p of d.g.marcas??[])u.push({...p,de:p.de(r),hasta:p.hasta?.(r)??r+1,radio:p.foco&&p.foco*d.o.tam});d.o.etiqueta&&u.push({texto:d.o.etiqueta,de:(d.o.cuando??.08+d.i*.16)+.25,hasta:r+1,encima:1,en:()=>d.w.position.clone().add(new F(0,d.alto*1.04,0))})}for(let d of u){if(!d.radio||i<d.de||i>d.de+d.dura)continue;let p=d.en(),x=c(p);if(!x)continue;let m=new F().setFromMatrixColumn(a.matrixWorld,0),g=c(p.clone().addScaledVector(m,d.radio))??x,y=Math.max(30*l,Math.abs(g[0]-x[0])),S=(i-d.de)/d.dura;n.globalAlpha=is((1-S)*2),n.strokeStyle=qs,n.lineWidth=6*l,n.beginPath(),n.arc(...x,y*(1.7-.7*(1-(1-S)**4)),0,7),n.stroke()}let h=[],f=(e<t?40:34)*l;for(let d of u){if(!d.texto||i<d.de||i>d.hasta)continue;let p=d.en(),x=c(p);if(!x)continue;let m=is((i-d.de)/.22),g=1-(1-m)**3;n.font=`800 ${f}px ${Xs}`;let y=n.measureText(d.texto).width+f*1.1,S=f*1.6,_=x[0],w=x[1]-(d.encima?f*1.6:0);if(d.lado){let b=new F().setFromMatrixColumn(a.matrixWorld,0);_=(c(p.clone().addScaledVector(b,d.lado*d.aparte))??x)[0]+d.lado*(y/2+34*l)}_=is(_,y/2+26*l,e-y/2-26*l);for(let b=0;b<6;b++){let v=h.find(M=>Math.abs(M[0]-_)<(M[2]+y)/2+8*l&&Math.abs(M[1]-w)<S+6*l);if(!v)break;w=v[1]-S-10*l}h.push([_,w,y]),n.globalAlpha=is(m*1.6),(d.lado||d.encima)&&(n.strokeStyle="#fff",n.lineWidth=4*l,n.beginPath(),n.moveTo(...x),n.lineTo(x[0]+(_-x[0])*g,x[1]+(w-x[1])*g),n.stroke(),n.fillStyle=qs,n.beginPath(),n.arc(...x,8*l,0,7),n.fill()),n.save(),n.translate(_,e<t&&w>t*.67&&w<t*.79?t*.8:w),n.scale(.7+.3*g,.7+.3*g),n.fillStyle="rgba(13,16,28,.9)",n.beginPath(),n.roundRect(-y/2,-S/2,y,S,S*.28),n.fill(),n.strokeStyle=qs,n.lineWidth=3*l,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.fillText(d.texto,0,f*.06),n.restore()}if(n.globalAlpha=1,s.progreso){let[d,p]=s.progreso,x=e*.08,m=e*.84,g=t*(e<t?.052:.035),y=10*l;n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.roundRect(x,g,m,y,y/2),n.fill(),n.fillStyle=qs,n.beginPath(),n.roundRect(x,g,Math.max(y,m*(d+(p-d)*is(i/r))),y,y/2),n.fill()}if(s.contador?.suya){let{de:d,a:p,unidad:x}=s.contador,m=is(i/r/.8),g=d+(p-d)*(1-(1-m)**2),y=(e<t?120:92)*l,S=t*(e<t?.098:.09),_=dh(g,s.contador.dec??0),w=dh(p,s.contador.dec??0);n.textAlign="left",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=20*l,n.font=`800 ${y}px ${Xs}`;let b=n.measureText(w).width,v=x?16*l:0;n.font=`800 ${y*.5}px ${Xs}`;let M=e/2-(b+v+(x?n.measureText(x).width:0))/2;x&&(n.fillStyle=qs,n.fillText(x,M+b+v,S+y*.14)),n.textAlign="right",n.font=`800 ${y}px ${Xs}`,n.fillStyle="#fff",n.fillText(_,M+b,S)}else if(s.contador){let{de:d,a:p,unidad:x}=s.contador,m=d+(p-d)*is(i/r),g=(e<t?78:64)*l,y=t*(e<t?.092:.085);n.textAlign="right",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=18*l;let S=e*.92;x&&(n.font=`800 ${g*.5}px ${Xs}`,n.fillStyle=qs,n.fillText(x,S,y+g*.14),S-=n.measureText(x).width+10*l),n.font=`800 ${g}px ${Xs}`,n.fillStyle="#fff",n.fillText(dh(m,s.contador.dec??0),S,y)}n.restore()}var Sp=Math.PI,Tp={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},wp={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},Ev=(n,e)=>{let t=new qt;t.moveTo(0,0),t.quadraticCurveTo(e,n*.45,0,n),t.quadraticCurveTo(-e,n*.45,0,0);let i=new pi(t,10),r=i.attributes.position;for(let s=0;s<r.count;s++)r.setZ(s,.35*r.getY(s)**2/n-Math.abs(r.getX(s))*.4);return i.computeVertexNormals(),i};function Ap(n){if(n.encima||n.gris||n.dibujo==="barrio"&&!["campo","bosque"].includes(n.lugar)||n.semilla%3===2)return null;let e=cn("cerca"+n.lugar+n.semilla),t=new J,i=[],r=n.semilla%2?1:-1,s=(a,l,c=1)=>{let u=new J;return u.userData.en=[a,l,c],t.add(u),i.push(u),u};if(Tp[n.lugar])for(let a of[r,-r]){let l=s(a*1.02,-1.06,a===r?1:.7),c=7;for(let u=0;u<c;u++){let h=new xe(Tp[n.lugar]).multiplyScalar(.6+.5*e()),f=Y(Ev(.5+.35*e(),.1+.05*e()),L(h,{dos:!0,r:.7}));f.rotation.set(-.2+.5*e(),.6*(e()-.5),(u/(c-1)-.5)*2.1+a*.25),l.add(f)}}else if(wp[n.lugar])for(let a of[r,-r]){let l=s(a*1.05,-1.1,a===r?1:.6);for(let c=0;c<3;c++){let u=Y(new Or(.2+.13*e(),0),L(new xe(wp[n.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);u.rotation.set(e()*3,e()*3,e()*3),l.add(u)}}else if(n.lugar==="estadio"||n.lugar==="cancha")for(let a of[-1,1]){let l=s(a*.82,-1.12),c=L(["#7a1f2b","#1f3a7a"][a>0?1:0]),u=L(["#8a5a3c","#d9a077"][a>0?1:0]),h=Y(new Ft(.2,.2,6,16),c,0,-.1,0);h.scale.set(1.25,1,.8),l.add(h,Y(new ue(.13,20,16),u,0,.24,0),Y(new ue(.137,20,16,0,7,0,1.7),L("#2a1c16"),0,.255,.005))}else if(n.lugar==="ring"){let a=s(0,-.9),l=Y(new ye(.045,.045,6,16),L("#c5252f",{r:.5}));l.rotation.z=Sp/2+r*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new F;return{g:t,pon(a,l){let u=Math.tan(a.fov*Sp/360)*.8,h=u*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),i.forEach((f,d)=>{let[p,x,m]=f.userData.en;o.set(p*h,x*u,-.8),f.position.copy(o),f.scale.setScalar(m*u*.95),f.rotation.z=.035*Math.sin(l*1.1+d*2)})}}}var oi=Math.sin,Ys=Math.cos,sr=Math.PI,Rp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ri=n=>1-(1-Rp(n))**3,si=n=>{let e=oi(n*127.1)*43758.5453;return e-Math.floor(e)},Ep={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},Cp={golpe:.2,radiografia:.34,ko:.1,cristal:0};function Pp(n){let e=n.pasa.filter(s=>Ep[s.que]).sort((s,o)=>s.cuando-o.cuando).map(s=>({...s})),t=n.quien,i=t.map((s,o)=>o).filter(s=>t[s].hace==="boxea");e.forEach((s,o)=>{let a=s.a?t.findIndex(d=>d.nombre===s.a):-1;s.v=s.que==="cristal"?-1:a>=0?a:i.length?i.at(-1):t.length-1,s.de=s.que==="cristal"?i[0]??(t.length?0:-1):i.find(d=>d!==s.v)??-1;let l=(e[o+1]?.cuando??1e9)-s.cuando,c=s.cuando-(e[o-1]?.cuando??-1e9),[u,h,f]=Ep[s.que];s.h=Math.min(u,l*.15),s.l=l<.7?0:Math.min(h,l-.3),s.k=f,s.fuerte=c>.4});let r=s=>e.reduce((o,a)=>{let l=s-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*Rp(l-a.h,0,a.l)},s);for(let s of e)s.c=r(s.cuando);return{L:e,tm:r}}function Ip(n,e,{p:t,a:i},r,s,o){for(let a of n.L){let l=e-a.cuando,c=r(a);if(a.que==="cristal"){let u=s(a),h=Ri((l+.3)/.3)*(1-Ri((l-1)/.3));if(u&&h>0&&(t.lerp(u,h),i.lerp(c,h)),l>0){let f=.3*Math.exp(-l*5);i.y+=f*1.6,t.z+=f*.4}}else{let u=a.que==="radiografia"?Cp.radiografia*Ri((l+.16)/.16)*(1-Ri((l-a.h-a.l)/.35)):l>0?Cp[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*Ri((l+.2)/.2);u&&(t.lerp(c,u),i.lerp(c,Math.max(0,u)*1.1))}if(a.que==="ko"&&l>.35){let u=o(a).sub(i).multiplyScalar(.6*Ri((l-.35)/1.1));i.add(u),t.add(u.setY(u.y*.3))}if(l>0&&l<.7){let u=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=u*oi(l*97),t.y+=u*oi(l*121+1),i.x+=u*.8*oi(l*88+2),i.y+=u*.8*oi(l*109)}}}function Lp(n,e){let t=0,i=0;for(let r of n.L){let s=e-r.cuando;r.fuerte&&s>=0&&s<.085&&(t=s<.04?2:1),r.que==="radiografia"&&(i=Math.max(i,Ri((s+.05)/.05)*(1-Ri((s-r.h-r.l)/.15))))}return{impacto:t,rayos:i}}function Dp(n,e){let t=v=>{let M=new rn({color:v,depthWrite:!1,transparent:!0,toneMapped:!1});return M.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},M.customProgramCacheKey=()=>"hueso",M},i=t("#f3fbff"),r=t("#0d3f9e"),s=[],o=(v,M,R,A,T,P,C=i,N=6)=>{let I=new Ve(M,C);return I.position.set(R,A,T),P&&I.scale.set(...P),I.renderOrder=N,I.visible=!1,I.userData.hecho=I.userData.adorno=I.userData.hueso=!0,v.add(I),s.push(I),I},[a,l,c]=e?.cab??[.27,.27,.25],u=e?l*.96:.28,h=e?.hy??.6,f=e?.sb??.44,d=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],m=new ue(1,20,14),g=Math.min(.034,p[3]*.75);o(n.cab,m,0,u+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(n.cab,new pt(1,1,1),0,u-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let v of[-1,1])o(n.cab,m,v*a*.36,u+l*.06,c*.62,[a*.23,l*.19,c*.2],r,7);o(n.cab,m,0,u-l*.2,c*.72,[a*.1,l*.13,c*.1],r,7);for(let v=-2;v<=2;v++)o(n.cab,new pt(1,1,1),v*a*.16,u-l*.52,c*.64,[a*.03,l*.22,c*.06],r,7);let y=8;for(let v=0;v<y;v++)o(n.tr,new ye(.03,.034,h/y*.72,10),0,h*(v+.5)/y,-.03);let S=[];for(let v=0;v<6;v++){let M=f*(.5+.22*oi((v+1)/6*sr)),R=o(n.tr,new He(M,.0125,6,26,sr*1.82),0,h*(.42+v*.085),.005,[1,.62,1]);R.rotation.set(sr/2+.18,0,sr*.59),S.push(R)}let _=(v,M,R,A=0,T=g)=>{o(v,new Ft(T*.62,M*.78,4,10),A,R-M/2,0);for(let P of[0,-M])o(v,m,A,R+P*.92-M*.04,0,[T*1.05,T*.95,T*1.05])};for(let v of[-1,1]){let M=o(n.tr,new Ft(.016,f*.8,4,8),v*f*.5,h+.01,.04);M.rotation.z=sr/2+v*.12;let R=o(n.cad,new He(d*.62,.026,8,20),v*d*.62,.02,0,[1,.85,1]);R.rotation.y=v*.5}n.bra.forEach(v=>{_(v,p[0],0,0,g*1.1),_(v.b,p[1],0,-g*.5,g*.72),_(v.b,p[1],0,g*.6,g*.72),o(v.b,m,0,-p[1]-.05,0,[g*1.7,g*2.1,g*1.3])}),n.pie.forEach(v=>{_(v,x[0],0,0,g*1.45),_(v.b,x[1],0,-g*.3,g*1.15),o(v.b,m,0,-x[1]-.03,.06,[g*1.4,g,g*3.2])});let w=t("#ff3a2f"),b={cabeza:s.slice(0,2),cuerpo:S.slice(0,4)};return(v,M,R)=>{for(let A of s)A.visible=v;for(let[A,T]of Object.entries(b))for(let P of T)P.material=v&&A===M?w:i;w.color.set("#ff3a2f").lerp(new xe("#ffffff"),.35+.35*oi(R*16))}}function Np(n,e,t,i,r,s,o){let a=Math.min(e,t*.7);for(let l of r.L){let c=i-l.cuando;if(c<0||c>1.6)continue;let u=s(l);if(!u)continue;let h=u[0]*e,f=u[1]*t,d=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(n.save(),n.lineJoin=n.lineCap="round",c<.24){let x=1-c/.24;n.fillStyle=`rgba(255,255,255,${.5*x*p})`,n.beginPath();let m=34,g=Math.floor(i*24);for(let y=0;y<m;y++){let S=y/m*2*sr+si(d+y+g)*.16,_=.008+.03*si(y*3+g),w=a*(.3+.3*si(y*7+g));n.moveTo(h+Ys(S)*w,f+oi(S)*w),n.lineTo(h+Ys(S-_)*(e+t),f+oi(S-_)*(e+t)),n.lineTo(h+Ys(S+_)*(e+t),f+oi(S+_)*(e+t))}n.fill()}if(l.fuerte&&c>.08&&c<.2&&(n.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,n.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*Ri(c/.42)),m=1-c/.42;n.strokeStyle=`rgba(255,255,255,${m})`,n.lineWidth=a*.014*m+1,n.beginPath(),n.arc(h,f,x,0,7),n.stroke()}if(c<.62)for(let x=0;x<13;x++){let m=-sr*si(d+x*5)*1.1+.15,g=a*(.35+.75*si(d+x*9)),y=h+Ys(m)*g*c,S=f+oi(m)*g*c+a*1.3*c*c,_=a*(.004+.009*si(x+d))*(1-c/.62);n.fillStyle=o?"#fff":"#d9f1ff",n.beginPath(),n.arc(y,S,Math.max(.1,_),0,7),n.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*Ri((c-.05)/.25)),m=(g,y=11)=>{n.beginPath();for(let S=0;S<y*2;S++){let _=S/y*sr+d+c*2,w=x*g*(S%2?.42:.8+.35*si(d+S));n[S?"lineTo":"moveTo"](h+Ys(_)*w,f+oi(_)*w)}n.closePath()};m(1),n.lineWidth=a*.012,n.strokeStyle="#1c0f08",n.stroke(),n.fillStyle=o?"#fff":"#ffb800",n.fill(),m(.72),n.fillStyle=o?"#fff":"#fff27a",n.fill(),m(.4),n.fillStyle="#fff",n.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,m=[];for(let g=0;g<15;g++){let y=g/15*2*sr+si(d+g)*.3,S=a*.02,_=[[h,f]],w=(e+t)*(.22+.5*si(d+g*4));for(;S<w*Ri((c+.03)/.07);)S+=a*(.05+.09*si(d+S+g)),y+=(si(d+S*3+g)-.5)*.2,_.push([h+Ys(y)*S,f+oi(y)*S]);m.push(_)}for(let[g,y]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){n.strokeStyle=g,n.lineWidth=Math.max(1,a/1080*y*1.6),n.beginPath();for(let S of m)S.forEach((_,w)=>n[w?"lineTo":"moveTo"](..._));for(let S=1;S<5;S++)m.forEach((_,w)=>{let b=_[S],v=m[(w+1)%m.length][S];b&&v&&si(d+w*3+S)>.28&&(n.moveTo(...b),n.lineTo(...v))});n.stroke()}n.fillStyle=`rgba(255,255,255,${.35*x})`;for(let g=0;g<9;g++){let y=m[g][1+g%3],S=m[(g+1)%15][1+g%3];y&&S&&(n.beginPath(),n.moveTo(h,f),n.lineTo(...y),n.lineTo(...S),si(g+d)>.6&&n.fill())}}n.restore()}}var or=Math.PI,nt=Math.sin,Yn=Math.cos,Hi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Jo=n=>(n=Hi(n),n*n*(3-2*n)),Zs=n=>1-(1-Hi(n))**3,Cv=n=>(n=Hi(n),n===0?0:n===1?1:2**(-9*n)*nt((n*9-.75)*2*or/3)+1),gc=(n,e,t)=>n+(e-n)*t,Rv={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},Up={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},Pv={dia:1.05,atardecer:.85,noche:.55,gris:1.15},Iv={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},ph={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},Lv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",Dv="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",Nv="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",Fp=new F(0,1,0),Uv=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
float d=dist(p);vec3 c=texture2D(a,p).rgb;if(modo<2||modo==2||modo==39||modo==40||(modo>7&&modo<17))c*=mix(1.,ao(p,d),(modo==40?1.3:modo==39?1.35:modo==9?1.2:.9)*quieto);float f=clamp(abs(d-foco)/max(foco,.6)-.12,0.,1.)*nitido;if(modo==8)f=max(f,smoothstep(.2,.55,abs(v.y-.5))*.8);if(modo<2||modo==39||modo==40||(modo>7&&modo<13))c=mix(c,texture2D(g,p).rgb,clamp(f*1.5,0.,1.));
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
else if(modo==40){vec3 k=c*c*(3.-2.*c);k=mix(c,k,.45);k=satura(k,1.06);float L_=dot(k,vec3(.299,.587,.114));k*=mix(vec3(.86,.82,.86),vec3(1.1,1.0,.86),smoothstep(.06,.6,L_));k+=texture2D(b,p).rgb*vec3(.28,.18,.08);vec2 q=v-.5;k*=1.-.75*dot(q,q);r=k+(az(v*vec2(913.,517.)+fract(t))-.5)*.022;}
else if(modo==39){vec3 k=pow(c,vec3(.8));k=mix(k,k*k*(3.-2.*k),.45);k=satura(k,1.02);float L_=dot(k,vec3(.299,.587,.114));k*=mix(vec3(.78,.98,1.06),vec3(1.08,1.01,.9),smoothstep(.05,.55,L_));k+=texture2D(b,p).rgb*vec3(.3,.24,.17);k=mix(k,vec3(.02,.035,.04),.05);vec2 q=v-.5;k*=1.-.5*dot(q,q);r=k+(az(v*vec2(913.,517.)+fract(t))-.5)*.038;}
else r=mix(vec3(l),c,1.16);
vec2 w=v-.5;r*=1.-dot(w,w)*(modo==1?.62:.24);r=mix(r,r*vec3(.26,.32,.5),rayos*smoothstep(foco*1.12,foco*1.7,d));if(impacto>.5){float q=smoothstep(.3,.36,l)*(1.-borde(v,3.*max(esc,.5)));if(d>foco*1.7)q=0.;if(impacto>1.5)q=1.-q;r=mix(vec3(.05,.01,.03),vec3(1.,.97,.92),q);}{float q=dot(r,vec3(.299,.587,.114));r=mix(r,(vec3(q)*.6+.2)*vec3(.95,.99,1.04),gris);}r=mix(r,luzc,destello);gl_FragColor=vec4(r,1.);}`.replace(`vec3 color(vec2 p){vec3 c=texture2D(a,p).rgb;float d=dist(p);float k=cl_(d);return c;}
`,""),Fv={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38,barrio:39,maniqui:40},Ov=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],mh={},Op=n=>(n.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(n.image,0,0,1,1);let[i,r,s]=t.getImageData(0,0,1,1).data;return[i/255,r/255,s/255]})(),new xe().setRGB(...n.userData.media,Dt)),Bv=(n,e)=>{let t=e!=="plastilina",i=e==="retro"?".04":e==="poligonos"?".0004":".12";n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${i}+${e==="facetas"?".5":".02"})*${i};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},n.customProgramCacheKey=()=>"amasa"+e},zv=n=>{let e=n.geometry;if(!e||n.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function Gv(n,e,t,i){if(e==="barrio"){let s=new Set,o={};n.traverse(a=>{if(!(a.userData.cielo||a.userData.adorno))for(let l of[a.material].flat())!l?.isMeshStandardMaterial||s.has(l)||l.transparent||l.isMeshPhysicalMaterial||(s.add(l),!l.userData.gastado&&(l.vertexColors||(l.color.getHSL(o),l.color.setHSL(o.h,o.s*.74,o.l*.95)),l.roughness=Math.max(.35,l.roughness),ni(l,"mundo",i)))});return}if(e==="cubos"&&kv(n),e==="macro"){let s=new Set;n.traverse(o=>{for(let a of[o.material].flat())a?.isMeshStandardMaterial&&!s.has(a)&&!o.userData.cielo&&(s.add(a),a.envMapIntensity=1.6,a.roughness=Math.max(.08,a.roughness*.42),a.metalness=Math.min(1,a.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let s=new Map;n.traverse(o=>{o.userData.cielo||o.userData.hecho||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry?.type==="PlaneGeometry"||!zv(o)||(s.has(o.material)||s.set(o.material,[e,"facetas"].map(a=>{let l=o.material.clone();return Bv(l,a),l})),o.material=s.get(o.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(o.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let r=new Set;n.traverse(s=>{if(!s.userData.cielo)for(let o of[s.material].flat()){if(!o||r.has(o)||!o.isMeshStandardMaterial)continue;if(r.add(o),e==="realista"){if(o.envMapIntensity=1,o.roughness=Math.max(.12,o.roughness*(o.map&&t,.8)),o.color&&!o.map){let l={};o.color.getHSL(l),o.color.setHSL(l.h,l.s*.82,l.l*.96)}continue}let a=o.transparent&&o.map;if(e==="inflado"){if(a)continue;o.map&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(o.map.userData.n)&&(o.color.multiply(Op(o.map)),o.map=null),o.bumpMap=null,o.flatShading=!1,o.metalness=0,o.roughness=.3,o.envMapIntensity=1.5;let l={};o.color.getHSL(l),o.color.setHSL(l.h,Math.min(1,l.s*1.05),l.l+(.72-l.l)*.38),o.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&o.map&&!a&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(o.map.userData.n)&&(o.color.multiply(Op(o.map)),o.map=null,o.bumpMap=null),e==="plastilina"?(o.roughness=.82,o.metalness*=.2,!a&&!o.map&&(o.bumpMap=Lt("huellas"),o.bumpScale=5)):e==="poligonos"?(o.flatShading=!0,o.roughness=1,o.map&&!a&&!o.emissiveMap&&(o.bumpMap=null)):(o.roughness=1,o.metalness=0,o.bumpMap=null,e!=="ladrillos"&&(o.envMapIntensity=.3)),o.needsUpdate=!0}})}var Bp,gh=new Map;function kv(n){Bp??=(()=>{let i=cn("grano"),r=8,s=new Uint8Array(r*r*4);for(let a=0;a<r*r;a++){let l=190+i()*65;s.set([l,l,l,255],a*4)}let o=new Fr(s,r,r);return o.colorSpace=Dt,o.magFilter=o.minFilter=jt,o.wrapS=o.wrapT=Nn,o.needsUpdate=!0,o})();let e=i=>{if(!gh.has(i)){let r=new OffscreenCanvas(24,24);r.getContext("2d").drawImage(i.image,0,0,24,24);let s=new dn(r);s.colorSpace=Dt,s.magFilter=s.minFilter=jt,s.wrapS=s.wrapT=Nn,s.repeat.copy(i.repeat),gh.set(i,s)}return gh.get(i)};n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.geometry||i.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(i.geometry.type+i.geometry.constructor.name)||i.userData.cielo)return;let r=i.geometry;r.computeBoundingBox();let s=r.boundingBox,o=s.getSize(new F);if(o.length()>1.6)return;let a=s.getCenter(new F);i.geometry=new pt(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;n.traverse(i=>{if(!i.userData.cielo)for(let r of[i.material].flat())!r?.isMeshStandardMaterial||t.has(r)||r.transparent||r.emissiveMap||(t.add(r),r.map?r.map.userData.n&&(r.map=e(r.map)):r.map=Bp,r.bumpMap=null,r.roughness=.9,r.metalness*=.3,r.needsUpdate=!0)})}function Vv(n){let e=cn(n),t=new J,i=new pt(1,1,1),r={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,u=a<0?r.rojo:r.azul,h=e()*.06;u.push({p:[l,.62+h,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+h,c+.17],s:[.3,.4,.06]}),r.piel.push({p:[l,1.03+h,c],s:[.3,.3,.3]}),r.casco.push({p:[l,1.2+h,c],s:[.35,.14,.35]}),r.pluma.push({p:[l,1.34+h,c],s:[.07,.2,.24]});let f=(e()-.5)*.5;r.palo.push({p:[l+.25,1.25,c],r:[f,0,(e()-.5)*.25],s:[.04,2,.04]}),r.punta.push({p:[l+.25,2.25,c+f],s:[.09,.18,.09]})}let s={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(r))t.add(St(i,L(s[o],{r:.9}),a,o!=="punta"));return t}function On(n,e,t,i){let r=new Un(e,t,n),s=new Kt;return r.frustumCulled=!1,r.userData.adorno=!0,{o:r,pon(o,a){for(let l=0;l<n;l++)s.scale.setScalar(1),s.rotation.set(0,0,0),i(s,l,o,a),s.updateMatrix(),r.setMatrixAt(l,s.matrix);r.instanceMatrix.needsUpdate=!0}}}var Vi=(n,e=1)=>new rn({color:new xe(n).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),xh=n=>n.scale.setScalar(0),vh=class{constructor(e,t,i){this.m=e,this.D=t,mp(e.dibujo);let r=cn(e.lugar+e.semilla),s=this.sc=new fr,o=e.hora==="noche",a=this.st=bp(e.lugar,r,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(M=>M.texto&&(M.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(M=>M.cosa==="planeta")&&(a.gira.visible=!1),s.add(a.g);let[u,h]=a.cielo??Rv[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let f=new Ve(new ue(180,32,24),new kn({side:xn,depthWrite:!1,fog:!1,uniforms:{a:{value:new xe(u)},b:{value:new xe(h)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new F(...Up[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));f.userData.cielo=!0,s.add(f),this.cu=f,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(s.fog=new Ts(h,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[d,p,x]=Up[e.hora],m=this.sol=new vr(a.luz??d,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,m.castShadow=!0,m.shadow.mapSize.set(2048,2048);let g=c?6:13;if(Object.assign(m.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.5,far:60}),m.shadow.bias=-4e-4,m.shadow.normalBias=.035,m.shadow.radius=4,s.add(m,m.target),s.add(new Eo(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),s.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let M=new vr(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);M.position.set(-6,4,-6),s.add(M)}e.quien.length&&!a.colorLuz&&(this.relleno=new vr("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:e.dibujo==="barrio"?c?.9:o?.95:.5:c?.75:o?.4:.3),s.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((M,R)=>{if(!o&&!c&&!a.colorLuz)return;let A=new Gr(a.colorLuz?.[R]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);A.position.set(...M),s.add(A)});let y=this.G=Pp(e);if(this.gente=e.quien.map((M,R)=>{let A={...M,ser:M.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":M.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(M.hace),golpea:y.L.filter(te=>te.de===R),recibe:y.L.filter(te=>te.v===R)},T=["perro","gato"].includes(A.ser)?lp(A):sh(A,e.dibujo),P=["camina","corre","empuja"].includes(A.hace),C=new J,N=A.hace==="sentado"&&e.cosas.some(te=>te.cosa==="trono"&&te.en&&Math.hypot(te.en[0]-A.en[0],te.en[1]-A.en[1])<1),I=new J;I.add(T.g),N&&I.position.set(0,.3,.22),C.add(I),s.add(C);let U=["pueblo","ciudad","bosque"].includes(e.lugar),O=A.hacia??(A.hace==="trepa"?"fondo":P?U?"camara":"derecha":null),k=O==="derecha"?1.2:O==="izquierda"?-1.2:O==="fondo"?or:O==="camara"?0:T.plano&&["escribe","sentado"].includes(A.hace)?A.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(A.en[0]||.01)*(A.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(A.hace)?.5:.16;T.plano&&(T.lado=A.hace==="empuja"?Math.sign(nt(k))||1:Math.abs(nt(k))>.6?Math.sign(nt(k)):0),C.rotation.y=k;let G=P?T.pon(t,t):0,W=c&&G>4.4?4.4/G:1;if(A.lleva){let te=uh({cosa:A.lleva,forma:A.forma_mano,tam:1},r,{noche:o});te.scale.setScalar(.34),te.position.set(0,-.42,.16),T.mano.add(te)}if(A.hace==="trepa"){let te=yt.escalera();te.position.set(0,0,.5),C.add(te)}if(["escribe","sentado"].includes(A.hace)&&(N||C.add(yt.silla({})),A.hace==="escribe")){let te=yt.mesa({}),de=yt.ordenador({});te.scale.set(.8,.95,.72),te.position.z=.92,de.scale.setScalar(.42),de.rotation.y=or,de.position.set(0,.8,1.02),C.add(te,de)}if(A.hace==="lee"){let te=yt.libro({});te.scale.set(.42,.3,.36),te.rotation.x=-.7,te.position.set(0,T.libro??1.12,.5),C.add(te)}return A.talla&&(C.scale.setScalar(A.talla),T.alto*=A.talla),{q:A,p:T,w:C,dir:[nt(k),Yn(k)],fre:W,tot:G*W,x:A.en[0],z:A.en[1],y:A.en[2]??(l?.4:0)}}),this.vecinos=(e.vecinos??[]).map((M,R)=>{let A=sh(M,e.dibujo),T=new J,P=M.hace==="camina",C=R%2?1:-1;return T.add(A.g),T.rotation.y=P?R%4<2?0:or:-C*(.9+.3*nt(R*3)),T.position.set(M.en[0],0,M.en[1]),s.add(T),{p:A,w:T,z:M.en[1],an:P?R%4<2?1:-1:0,f:R*1.7}}),e.cielo==="mar")this.techo=jd(e.lugar==="ciudad"?15:11.5),s.add(this.techo.g),s.fog&&(s.fog=new Ts("#0f3e49",.022)),f.material.uniforms.a.value.set("#062028"),f.material.uniforms.b.value.set("#0f3e49"),f.material.uniforms.q.value=f.material.uniforms.k.value=0,a.nubes&&(a.nubes.visible=!1),this.sol.color.set("#8fd6dc"),this.sol.intensity*=o?1.6:.7;else if(e.cielo){let M=new xe(e.cielo);f.material.uniforms.a.value.copy(M).multiplyScalar(.5),f.material.uniforms.b.value.copy(M),s.fog&&s.fog.color.copy(M),this.sol.color.lerp(M,.4)}if(e.dibujo==="barrio"&&!a.estudio){let M=new vr(o||e.cielo==="mar"?"#6fa8c8":"#ffd9a0",o?1.1:.9);M.position.set(-5,5,-7),s.add(M),s.environmentIntensity*=o?.7:.8,this.sol.shadow.radius=7,a.nubes&&(a.nubes.visible=!1),s.fog&&e.cielo!=="mar"&&(s.fog.density*=o?2.4:1.7)}this.cosas=e.cosas.map((M,R)=>{let A=uh(M,r,{noche:o}),T=new J;T.add(A),T.position.set(M.en[0],M.en[2]??0,M.en[1]);let P;M.mueve==="lluvia"&&(P=[...Array(26)].map((I,U)=>{let O=A.clone();return O.scale.setScalar(.3),O.position.set((U*.618%1-.5)*1.4,0,(U*.377%1-.5)*1.1),O}),A.visible=!1,T.add(...P)),T.rotation.y=(M.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[M.cosa]??0)*or/180,s.add(T),A.anima?.(0,t);let C=new hi().setFromObject(A);A.ancho&&(C.min.set(-A.ancho/2,0,-.6),C.max.set(A.ancho/2,A.alto,.6));let N=["ola","charco","agujero","arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(M.cosa);return{o:M,g:A,w:T,i:R,gotas:P,alto:Math.max(.3,C.max.y)*M.tam,ancho:Math.max(.3,C.max.x-C.min.x,(C.max.z-C.min.z)*.85)*M.tam,hondo:(C.max.z-C.min.z)*M.tam/2,mueve:M.mueve??(M.cosa==="avion"?"pasa":N?"quieto":"balancea")}}),this.nub=[];let S=[],_=new nn(1,1),w=new pt(1,1,1),b=(M,R)=>{let A=nt(M*12.9898+R*78.233)*43758.5453;return A-Math.floor(A)},v=e.clima??a.clima;v==="lluvia"&&S.push(On(700,w,Vi("#b9d6ff",.8),(M,R,A,T)=>{let P=9-(b(R,1)*9+A*13)%9;M.position.set(T.x+(b(R,2)-.5)*15-P*.08,P,T.z+(b(R,3)-.55)*15),M.scale.set(.011,.42,.011),M.rotation.z=.08}),On(130,new He(1,.06,4,18),Vi("#cfe2ff",.5),(M,R,A,T)=>{let P=(A*1.9+b(R,4))%1,C=Math.floor(A*1.9+b(R,4));M.position.set(T.x+(b(R+C*7,5)-.5)*9,.03,T.z+(b(R+C*3,6)-.5)*9),M.rotation.x=or/2,M.scale.setScalar((c?0:.2)*P)})),v==="nieve"&&S.push(On(520,_,Vi("#ffffff"),(M,R,A,T)=>{M.position.set(T.x+(b(R,2)-.5)*16+nt(A*.8+R)*.4,8-(b(R,1)*8+A*(.8+b(R,7)))%8,T.z+(b(R,3)-.55)*15),M.scale.setScalar(.022+b(R,9)*.035)})),v==="viento"&&S.push(On(120,w,L("#e79a3a",{dos:!0}),(M,R,A,T)=>{M.position.set(T.x-9+(b(R,1)*18+A*(3+2*b(R,5)))%18,.3+b(R,2)*4+nt(A*2+R)*.4,T.z+(b(R,3)-.5)*10),M.rotation.set(A*4+R,A*3+R,R),M.scale.set(.13,.01,.09)})),(v==="chispas"||a.motas)&&S.push(On(110,_,Vi(v==="chispas"?"#ffa53a":a.motas,v==="chispas"?3:1.4),(M,R,A,T)=>{let P=v==="chispas"?.9:.12;M.position.set(T.x+(b(R,1)-.5)*9+nt(A*.6+R)*.4,.1+(b(R,2)*5+A*P*(.5+b(R,4)))%5,T.z+(b(R,3)-.5)*9),M.scale.setScalar((.009+.014*b(R,5))*(.6+.4*nt(A*3+R)))})),a.burbujas&&S.push(On(120,_,Object.assign(Vi("#d8f8ff"),{opacity:.55}),(M,R,A,T)=>{M.position.set((b(R%9,1)-.5)*9+nt(A*2+R)*.12,(b(R,2)*7+A*1.1)%7,-4+(b(R%9,3)-.5)*9),M.scale.setScalar(.02+b(R,5)*.05)})),a.pajaros&&!o&&S.push(On(a.pajaros*2,w,L("#ffffff",{r:1}),(M,R,A)=>{let T=R>>1,P=R%2?1:-1,C=A*.22+T*.5,N=.55*nt(A*9+T*2);M.position.set(Yn(C)*(9+T)+P*.17*Yn(N),7.4+T*.5+nt(A+T)*.3+.17*nt(N),-15+nt(C)*6),M.rotation.set(0,0,P*N),M.scale.set(.36,.025,.13)})),a.paquetes&&S.push(On(a.paquetes,w,Vi("#5ff0ff",2.6),(M,R,A)=>{let T=R%2,P=(b(R,1)*50+A*(6+b(R,2)*8))%50-25,C=Math.round((b(R,3)-.5)*14)*1.5;M.position.set(T?P:C,.1,T?C-6:P-8),M.scale.set(T?.8:.08,.08,T?.08:.8)})),a.vapor&&S.push(On(26,_,Object.assign(Vi("#ffffff",.9),{opacity:.13}),(M,R,A)=>{let T=(b(R,1)+A*.35)%1;M.position.set(a.vapor[0]+nt(A+R)*.1*T+(R%2-.5)*.7,a.vapor[1]+T*1.2,a.vapor[2]),M.scale.setScalar(.06+T*.2)})),e.cosas.forEach((M,R)=>{if(M.cosa==="volcan"||M.cosa==="fuego"){let A=M.cosa==="volcan";S.push(On(A?90:34,_,Vi("#ff9a2a",2.6),(T,P,C)=>{let N=(b(P,1)+C*(A?.55:.8))%1,I=b(P,2)*7,U=A?1.8*b(P,3):.35;T.position.set(M.en[0]+Yn(I)*U*N*M.tam,(A?3.2+4.5*N-5.5*N*N:.5+N*1.7)*M.tam,M.en[1]+nt(I)*U*N*M.tam),T.scale.setScalar((A?.075:.03)*(1-N)*M.tam)}))}});for(let M of e.pasa){let R=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},A=Math.min(0,...this.gente.map(T=>T.z-Math.max(0,T.dir[1])*T.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(M.que==="explosion"&&S.push(On(90,new nn(1,0),L("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(T,P,C)=>{let N=C-M.cuando;if(N<0||N>1.8)return xh(T);let I=b(P,1)*7,U=2+b(P,2)*6;T.position.set(R.x+Yn(I)*U*N,Math.max(.05,.8+(2+b(P,3)*6)*N-5.5*N*N),A+nt(I)*U*N),T.rotation.set(N*9,P,N*7),T.scale.setScalar((.05+b(P,4)*.17)*(1-N/1.8))})),(M.que==="humo"||M.que==="explosion")&&S.push(On(40,_,L("#8b8f96",{r:1}),(T,P,C)=>{let N=C-M.cuando;if(N<0||N>2.6)return xh(T);let I=b(P,1)*7;T.position.set(R.x+Yn(I)*N*(.5+b(P,2)),.3+N*(.7+b(P,3)),A+nt(I)*N*.7),T.scale.setScalar((.2+.55*Zs(N))*(1-N/2.6)*(.6+b(P,5)))})),M.que==="confeti"){let T=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((P,C)=>On(60,w,L(P,{r:.6,dos:!0}),(N,I,U,O)=>{let k=U-M.cuando;if(k<0)return xh(N);I+=C*60;let G=b(I,1)*7,W=.8+b(I,2)*2.6;N.position.set(O.x+Yn(G)*W*Zs(k*.7),Math.max(.02,1.4+4.8*Zs(k*1.2)*(.5+b(I,3)*.5)-1.1*k*k*.7),O.z+nt(G)*W*Zs(k*.7)+.4),N.rotation.set(k*7+I,k*5+I,I),N.scale.set(.07,.012,.045)}));S.push(...T)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&s.add(Vv(e.lugar+e.semilla)),e.dibujo==="manga"&&(S.push(On(70,w,L("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(M,R,A,T)=>{let P=5-(b(R,1)*5+A*(.5+b(R,6)*.6))%5;M.position.set(T.x+(b(R,2)-.5)*9+nt(A*1.6+R)*.5,P,T.z+(b(R,3)-.45)*7),M.scale.set(.11,.012,.055),M.rotation.set(A*2+R,R,A*1.4)})),S.push(On(60,_,Vi("#c8fff0",1.6),(M,R,A,T)=>{M.position.set(T.x+(b(R,4)-.5)*10+nt(A*.5+R)*.3,.2+b(R,5)*3.6,T.z-b(R,7)*6),M.scale.setScalar(.008+b(R,8)*.022)}))),e.dibujo==="macro"&&S.push(On(90,_,Vi("#ffd9a0",1.3),(M,R,A,T)=>{M.position.set(T.x+(b(R,4)-.5)*6+nt(A*.4+R)*.2,.2+(b(R,5)*3+A*.12)%3,T.z+(b(R,7)-.5)*4),M.scale.setScalar(.004+b(R,8)*.012)})),this.e=S,S.forEach(M=>s.add(M.o)),this.ond=[],this.viento=[],s.traverse(M=>{M.userData.ond!=null&&this.ond.push([M,M.rotation.clone()]),M.userData.viento&&this.viento.push(M.userData.viento)}),this.marco=Ap(e),this.marco&&s.add(this.marco.g),this.planos(i)}planos(e){let t=this.m,i=this.D,r=this.gente[0]?.q,s=t.camara;if(!s.length){let o=t.encima?Math.max(1,Math.round(i/4)):Math.max(1,Math.round(i/1.8)),a=t.semilla,l=r?.hace,c=t.encima?["medio","orbita","lateral"]:!r&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!r&&t.cosas[0]?.cosa==="corte"?["medio"]:!r&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!r&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(u=>["invento","modulo-lunar","panel"].includes(u.cosa)||u.fila||u.mueve==="lluvia")?["general","medio","general"]:t.cosas.some(u=>u.etiqueta||["corte","despiece"].includes(u.cosa))?["medio","medio","bajo"]:t.cosas.some(u=>u.cosa==="numero")?["medio","bajo","general"]:r?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(u=>u.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];s=[...Array(o)].map((u,h)=>c[(h+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(s[0]="zambullida"),t.pasa.some(u=>u.que==="explosion"||u.que==="confeti")&&o>1&&(s[o-1]="general")}t.cielo==="mar"&&!t.camara.length&&(s=s.map((o,a)=>a?{dron:"general",cenital:"bajo",orbita:"bajo",zambullida:"general"}[o]??o:"general")),t.gris&&(s=[s[0]==="zambullida"?"medio":s[0]]),this.L=s,this.asp=e}pon(e,t){let i=this.D,r=this.m,s=r.lugar==="mar";for(let C of this.viento)C.value=e;for(let[C,N]of this.ond){let I=C.userData.ond;C.rotation.z=N.z+.07*nt(e*1.9+I*1.3),C.rotation.x=N.x+.05*nt(e*1.5+I)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*nt(e*1.4)),o.coches?.forEach((C,N)=>{let I=C.userData.va;C.position.set(I.x,.02,((I.z0+I.v*e-14)%78-78)%78+10),Math.abs(C.position.x-(this.gente[0]?.x??99))<1.7&&(C.position.z-=22),mc(C,e,Math.abs(I.v)*e)}),o.peces?.forEach(C=>{let N=C.userData.nada,I=e*N.v+N.f;C.position.set(Yn(I)*N.r,N.y+.2*nt(e+N.f),-3.5+nt(I)*N.r*.6),C.rotation.y=-I,mc(C,e+N.f)}),this.st.g.children.forEach(C=>{C.userData.rueda&&C.rotation.set(e*C.userData.rueda,e*.3,0),C.userData.espuma&&(C.position.z=-5.6+.7*nt(e*.8))}),o.balsa&&(o.balsa.position.y=Tr(0,0,e)+.1,o.balsa.rotation.set((Tr(0,1,e)-Tr(0,-1,e))*.4,0,(Tr(1,0,e)-Tr(-1,0,e))*.4));for(let C of this.vecinos??[]){let N=C.p.pon(e+C.f,i);C.an&&(C.w.position.z=C.z+C.an*(N-C.f*1.35))}this.techo?.pon(e);let a=new F,l=9,c=-9,u=0,h=0;for(let C of this.gente){let N=C.p.pon(this.G.tm(e),i)*C.fre,I=C.x+C.dir[0]*(N-C.tot/2),U=C.z+C.dir[1]*(N-C.tot/2);if(C.w.position.set(I,C.y+(s?Tr(I,U,e)+.2:0),U),Math.abs(C.z)<3||this.gente.length<2){a.x+=I,a.z+=U,a.y+=C.w.position.y+(C.q.hace==="trepa"?e*.75:C.q.hace==="cae"?1.4:C.q.hace==="flota"?.7:0);let O=r.dibujo==="inflado"?.72:.55;l=Math.min(l,I-O),c=Math.max(c,I+O),u=Math.max(u,C.p.alto*(C.q.hace==="duerme"?.7:1)),h++}}for(let C of this.cosas){let N=C.o,I=e-(N.cuando??(C.mueve==="crece"||C.mueve==="balancea"?.08+C.i*.16:0)),U=C.w,O=C.g,k=N.tam,G=0,W=0,te=0,de=I;if((N.cuando!=null||C.mueve==="crece"||C.mueve==="balancea"||C.mueve==="cuenta")&&(k*=Math.max(1e-4,Cv(I/.8))),O.cifras?.(I),C.mueve==="lluvia")C.gotas.forEach((Te,j)=>{let he=(e*.7+j*.618)%1;Te.position.y=3.4*(1-he*he),Te.rotation.set(he*5+j,j,he*3)});else if(C.mueve==="gira")O.rotation.y=e*1.3;else if(C.mueve==="balancea")O.rotation.y=.5*nt(e*1.3+C.i),G=.06+.06*nt(e*2+C.i);else if(C.mueve==="flota")G=.35+.16*nt(e*1.6+C.i),O.rotation.y=.4*nt(e*.8+C.i);else if(C.mueve==="late")k*=1+.12*Math.max(0,nt(e*7))**3;else if(C.mueve==="tiembla")W=.025*nt(e*61),O.rotation.z=.03*nt(e*53);else if(C.mueve==="rebota")G=1.1*Math.abs(nt(e*3.4+C.i));else if(C.mueve==="cae"){let Te=6-9*Math.max(0,I)**2;G=Te>0?Te:.35*Math.abs(nt((I-.816)*6))*Math.exp(-(I-.816)*3.5),O.rotation.x=Te>0?Te*.22:0}else if(C.mueve==="pasa"){let Te=13/i;W=-6.5+Te*e-N.en[0],de=Math.abs(Te)*e,U.rotation.y=or/2,N.cosa==="avion"&&(G=1.6+.1*nt(e*2))}else if(C.mueve==="sube"){let Te=Math.max(0,e-.35);G=Te*Te*1.4,W=Te<.6?.015*nt(e*70):0}else C.mueve==="se-abre"&&!O.abre&&O.children.forEach((Te,j)=>{Te.userData.p0??=Te.position.clone(),Te.position.copy(Te.userData.p0).add(new F((j%3-1)*.5,.18*j,j%2*.4).multiplyScalar(Jo((I-.4)/1.2)))});O.abre&&(O.abre.rotation.x=C.mueve==="quieto"?0:-1.9*Zs((I-.5)/.7)),s&&(N.cosa==="barco"||C.mueve!=="pasa")&&(G+=Tr(N.en[0]+W,N.en[1],e)),U.position.set(N.en[0]+W,(N.en[2]??0)+G,N.en[1]+te),U.scale.setScalar(k),N.cosa==="barco"&&(U.rotation.z=.07*nt(e*1.2)),O.llama&&(O.llama.visible=C.mueve==="sube"||C.mueve==="pasa"||C.mueve==="flota"),O.anima&&(O.anima(e,i),C.alto=O.alto*N.tam),mc(O,e+C.i,N.cosa==="coche"&&C.mueve!=="pasa"?0:de),this.gente.length?Math.abs(N.en[1])<2.2&&(C.ancho<2.6||["numero","corte","despiece"].includes(N.cosa))&&C.mueve!=="pasa"&&(l=Math.min(l,U.position.x-C.ancho/2),c=Math.max(c,U.position.x+C.ancho/2),O.anima&&(u=Math.max(u,C.alto))):(a.x+=U.position.x,a.z+=U.position.z,a.y+=Math.min(G,C.mueve==="cae"?0:99)*(C.mueve==="rebota"?.3:1),l=Math.min(l,U.position.x-C.ancho/2),c=Math.max(c,U.position.x+C.ancho/2),u=Math.max(u,C.alto),h++)}if(h)a.multiplyScalar(1/h);else{let C=this.cosas[0];u=2,c=C?.o.cosa==="numero"?(u=Math.max(1.4,C.alto),C.ancho/2+.15):1,l=-c}r.globo&&(u*=1.55);for(let C of this.e)C.pon(e,a);let f=this.L.length,d=this.asp<1?46:36,p=Math.tan(d*or/360),x=(C,N)=>{let I=this.L[C],U=gc(N,Jo(N),.3),O=u/2/p*1.12,k=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),G=["primer-plano","detalle"].includes(I),W=Math.max(O,G?0:k)*Iv[I]*(r.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(Pe=>Pe.hondo))),te=u,de=this.gente[G?C%Math.max(1,this.gente.length):0],Te=G&&de?de.w.position.clone():a.clone(),j=de?.dir??[0,1],he=(r.semilla+C)%2?-1:1;G&&de&&(Te.y=a.y);let Re=Te.clone(),we=Te.clone(),fe=Pe=>{Re.y+=Pe*te*(r.globo?.84:1)},Ze=this.gente.some(Pe=>Pe.tot>0),Ot=r.cielo==="mar";if(I==="general")fe(Ot?1.45:.62),we.add(new F(he*(1-U*.7)*W*.3,te*(Ot?.34:.9-.2*U),W*(1.06-.14*U)));else if(I==="medio")fe(.6),we.add(new F(he*W*(.24-.16*U),te*.74,W*(1.05-.15*U)));else if(G){fe(de?.8:.55);let Pe=Math.atan2(j[0],j[1])*(de?.75:0)+he*(.3-.16*U),et=Math.max(W,.95)*(1.08-.16*U);we.add(new F(nt(Pe)*et,te*(de?.84:.62),Yn(Pe)*et))}else if(I==="bajo")fe(Ot?1.02:.66),we.add(new F(he*W*(.42-.3*U),te*.13,W*(.98-.08*U)));else if(I==="orbita"){fe(.55);let Pe=he*(-.62+1.24*U);we.add(new F(nt(Pe)*W,te*(.8+.15*U),Yn(Pe)*W))}else if(I==="dron")fe(.3),we.add(new F(he*W*.3*(1-U),W*(.5+.22*U),W*(.86+.12*U)));else if(I==="cenital")fe(.2),we.add(new F(.01,W*(1.05-.2*U),W*.32));else if(I==="espalda")we.add(new F(-j[0]*W+he*.45,te*1.05,-j[1]*W)),Re.add(new F(j[0]*5,te*(de?.q.hace==="mira-arriba"?1.6:.62),j[1]*5));else if(I==="seguir"){fe(.6);let Pe=Math.atan2(j[0],j[1])*.72+he*.34;we.add(new F(nt(Pe)*W,te*(.72+.06*U),Yn(Pe)*W))}else if(I==="zambullida"){fe(.62);let Pe=1-Zs(N*1.25),et=this.st.dentro?.55:1;we.add(new F(he*Pe*5*et,te*.8+Pe*8*et,W+Pe*13*et))}else if(I==="revelar"){fe(.62);let Pe=gc(.32,1.25,Jo(N));we.add(new F(he*.3,te*(.75+.7*U),W*Pe))}else fe(.58),we.add(new F(he*W*(.62-1.24*U),te*.68,W*.95));return this.st.dentro?(we.x=Hi(we.x,-3.4,3.4),we.z=Hi(we.z,-2.8,8),we.y=Math.min(we.y,I==="zambullida"||I==="dron"||I==="cenital"?9:4)):["pueblo","ciudad"].includes(r.lugar)&&we.y<6&&(we.x=Hi(we.x,-3.2,3.2)),we.y=Math.max(we.y,s?.7:["campo","bosque"].includes(r.lugar)?.62:.16),I==="espalda"&&de&&this.st.dentro&&(we.z=Math.max(we.z,-2.6)),{p:we,a:Re,P:Te,q:I}},m=C=>{let N=Hi(C/i)*f,I=Math.min(f-1,Math.floor(N)),U=x(I,N-I),O=Math.min(.42,.3*i/f)*f/i,k=Math.round(N);if(k<1||k>=f||Math.abs(N-k)>=O)return U;let G=[k-1,k].map(fe=>fe===I?U:x(fe,N-fe)),W=Jo((N-k+O)/(2*O)),te=G.map(fe=>fe.p.clone().sub(fe.P)),de=te.map(fe=>Math.atan2(fe.x,fe.z)),Te=Math.atan2(nt(de[1]-de[0]),Yn(de[1]-de[0]));if(Math.abs(Te)>1.9||G.some(fe=>fe.q==="espalda"))return U;let j=te.map(fe=>Math.hypot(fe.x,fe.z)),he=j[0]**(1-W)*j[1]**W,Re=de[0]+Te*W,we=G[0].P.clone().lerp(G[1].P,W);return{P:we,a:G[0].a.clone().lerp(G[1].a,W),p:we.clone().add(new F(nt(Re)*he,gc(te[0].y,te[1].y,W),Yn(Re)*he)),q:G[W<.5?0:1].q,mezcla:[G[0].q,G[1].q,W]}},g=({p:C,a:N},I)=>{let[U,O]=r.enlace??[];for(let[k,G]of[[O,I>i-.28?((I-i+.28)/.28)**2.4:0],[U,I<.4?-((1-I/.4)**2.6):0]]){if(!G||!k||k==="corte")continue;let W=N.clone().sub(C);if(k==="empuje")C.addScaledVector(W,G>0?.62*G:.75*G);else{let te=k==="sube"?0:k==="derecha"?-1.05:1.05;te?W.applyAxisAngle(Fp,te*G):W.applyAxisAngle(new F().crossVectors(W,Fp).normalize(),.75*G),N.copy(C).add(W)}}},y=0,S=({p:C,a:N},I)=>{let U=.012;y=0;for(let k of r.pasa){let G=I-k.cuando;G>=0&&(k.que==="temblor"&&(U+=.13*Math.exp(-G*1.4)),k.que==="explosion"&&(U+=.3*Math.exp(-G*3),y=Math.max(y,.85*Math.exp(-G*9))),k.que==="destello"&&(y=Math.max(y,Math.exp(-G*6))),k.que==="rayo"&&(y=Math.max(y,.75*Math.exp(-G*8)+.5*Math.exp(-Math.abs(G-.22)*26))))}let O=U>.03?31:1.3;C.x+=U*nt(I*O),C.y+=U*nt(I*O*1.3+1),N.x+=U*.6*nt(I*O*.9+2),N.y+=U*.5*nt(I*O*1.1)},_=C=>{if(r.gris)return{...x(0,.5),mezcla:null};let N=m(C);return S(N,C),this.G.L.length&&Ip(this.G,C,N,I=>this.punto(I),I=>{let U=this.gente[I.de];return U&&new F(U.w.position.x+U.dir[0]*1.32,U.p.alto*.86,U.w.position.z+U.dir[1]*1.32)},I=>{let U=this.gente[I.v],O=this.gente[I.de];if(!U)return this.punto(I);let k=U.w.position.clone(),G=O?k.clone().sub(O.w.position).setY(0).normalize():new F(-U.dir[0],0,-U.dir[1]);return k.addScaledVector(G,.55).setY(k.y+.45)}),g(N,C),this.st.dentro&&(N.p.x=Hi(N.p.x,-3.4,3.4),N.p.z=Math.min(N.p.z,8)),s||(N.p.y=Math.max(N.p.y,.12)),N},w=({p:C,a:N})=>{let I=this.sc.fog;I&&r.lugar==="pueblo"&&r.clima!=="niebla"&&(this.fo_??=I.density,I.density=this.fo_*Math.min(1,Math.max(.3,11/C.distanceTo(N)))),t.position.copy(C),t.up.set(0,1,0),t.lookAt(N)},{p:b,a:v,P:M,q:R,mezcla:A}=_(e),T=_(e-.016),P=u;this.vista=()=>{w(T),t.updateMatrixWorld();let C=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return w({p:b,a:v}),t.updateMatrixWorld(),C};for(let C of this.gente)if(C.p.plano){let N=Math.atan2(b.x-C.w.position.x,b.z-C.w.position.z),I=nt(N)*C.dir[0]+Yn(N)*C.dir[1]<-.5;C.p.g.rotation.order="YXZ",C.p.g.rotation.y=N+(I?or:0)-C.w.rotation.y}if(this.prisa=Math.max(b.distanceTo(T.p)/Math.max(.6,b.distanceTo(M)),v.clone().sub(b).angleTo(T.a.clone().sub(T.p))),t.fov=d,t.aspect=this.asp,w({p:b,a:v}),r.encima){let C=1e3*this.asp;this.asp>1.05?t.setViewOffset(C,1e3,-.235*C,0,C,1e3):t.setViewOffset(C,1e3,0,-240,C,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(b),this.relleno&&(this.relleno.position.copy(b).setY(b.y+.6),this.relleno.target.position.copy(v)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:b.distanceTo(M.clone().setY(M.y+P*.6)),nitido:r.dibujo==="cine"||r.dibujo==="macro"||r.dibujo==="maniqui"?1:r.dibujo==="realista"?.55:(A?gc(ph[A[0]]??.15,ph[A[1]]??.15,A[2]):ph[R]??.15)*.85,destello:y}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],i=t?.w.position??this.cosas[0]?.w.position??new F(0,1,0),r=this.gente[e.de]?.w.position;if(!t)return i.clone().setY(i.y+.8);let s=i.clone();if(s.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return s;let o=r?r.clone().sub(i).setY(0).normalize():new F(t.dir[0],0,t.dir[1]);return s.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let i=this.gente[t.v];if(!i?.p.e)continue;let r=e-t.cuando,s=r>-.02&&r<t.h+t.l+.06;if(i.hueso||(i.hueso=Dp(i.p.e,i.p.K),i.azul=new rn({color:"#0f4fc4"})),s!==!!i.radio&&(i.radio=s,i.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(s?(o.userData.suyo=o.material,o.material=i.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),i.hueso(s,t.zona,e),s)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},yh=class{constructor(){let e=this.r=new rc({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Vr,e.outputColorSpace=Dr,e.toneMapping=mi;let t=this.pm=new Os(e);this.amb=t.fromScene(new ac,.04).texture,this.cam=new Ln,this.ya=new Map,this.sq=new fr,this.qc=new kr(-1,1,1,-1,0,1),this.tri=new Ve(new It(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let i=(r,s)=>new kn({vertexShader:Lv,fragmentShader:r,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(s).map(([o,a])=>[o,{value:a}]))});this.mb=i(Dv,{a:null,d:new se,corte:0}),this.mf=i(Uv,{a:null,b:null,g:null,n:null,z:null,px:new se,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new xe("#fffdf4")}),this.mn=new Cs,this.me=i(Nv,{a:null,z:null,inv:new Et,antes:new Et})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let s of["A","N","E","b1","b2","g1","g2"])this[s]?.dispose();let i={type:Qn};this.A=new mn(e,t,{...i,samples:4,depthTexture:new Ai(e,t,Kn)}),this.N=new mn(e,t,{samples:4}),this.E=new mn(e,t,i);let r=s=>[Math.max(8,e/s|0),Math.max(8,t/s|0)];this.b1=new mn(...r(5),i),this.b2=new mn(...r(5),i),this.g1=new mn(...r(2.5),i),this.g2=new mn(...r(2.5),i)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,i,r){let s=r.width,o=r.height,a=JSON.stringify([e,t,+(s/o).toFixed(3)]);this.medida(s,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new vh(e,t,s/o),l.sc.environment=this.amb,Gv(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro,!!l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let _ of l.gente)_.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new F(0,1.4,1)});for(let _ of l.gente)_.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[_,w]=this.ya.entries().next().value;w.fuera(),this.ya.delete(_)}}this.ya.set(a,l);let c=this.r,u=l.pon(mh[e.dibujo]?Math.floor(Hi(i,0,t)*mh[e.dibujo]+.001)/mh[e.dibujo]:Hi(i,0,t),this.cam),h=(l.radio(i),Fv[e.dibujo]??0),f=this.mf.uniforms,d=Lp(l.G,i),p=Ov.includes(h);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let _=[];l.sc.traverse(b=>{b.visible&&(b.userData.hierba||b.userData.adorno||b.userData.cielo)&&(b.visible=!1,_.push(b))});let w=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=h===22?this.mf_??=new Cs({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=w,_.forEach(b=>{b.visible=!0})}let x=this.mb.uniforms,m=(_,w,b,v,M)=>{x.a.value=_.texture,x.corte.value=v,x.d.value.set(M/w.width,0),this.pasa(this.mb,w),x.a.value=w.texture,x.corte.value=0,x.d.value.set(0,M/w.height),this.pasa(this.mb,b)},g=this.A,y=l.prisa;if(y>.0025){let _=this.me.uniforms;_.antes.value.copy(l.vista()),_.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),_.a.value=this.A.texture,_.z.value=this.A.depthTexture,this.pasa(this.me,g=this.E)}f.quieto.value=1-Jo((y-.01)/.05),m(g,this.b1,this.b2,1.7,1.5),m(g,this.g1,this.g2,0,.95),f.a.value=g.texture,f.z.value=this.A.depthTexture,f.b.value=this.b2.texture,f.g.value=this.g2.texture,f.n.value=this.N.texture,f.px.value.set(1/s,1/o),f.modo.value=h,f.foco.value=u.foco,f.nitido.value=e.encima?.7:u.nitido,f.t.value=i,f.destello.value=u.destello,f.impacto.value=d.impacto,f.rayos.value=d.rayos,f.gris.value=e.gris?.94:0,f.exp_.value=(Pv[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),f.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let S=r.getContext("2d");S.drawImage(c.domElement,0,0),Mp(S,s,o,i,t,e,l,this.cam),l.G.L.length&&Np(S,s,o,i,l.G,_=>{if(_.que==="cristal")return[.5,.43];let w=l.punto(_).project(this.cam);return w.z<1&&[w.x*.5+.5,.5-w.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},Hv,IM=()=>Hv??=new yh;export{yh as Mundo,IM as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
