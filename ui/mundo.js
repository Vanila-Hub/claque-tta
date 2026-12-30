var qu=0,zc=1,Yu=2;var As=1,Zu=2,cr=3,is=0,on=1,zt=2,Es=0,hr=1,uo=2,Gc=3,kc=4,Ju=5;var Cs=100,$u=101,ju=102,Ku=103,Qu=104,ef=200,tf=201,nf=202,sf=203,Vc=204,Hc=205,rf=206,of=207,af=208,lf=209,cf=210,hf=211,uf=212,ff=213,df=214,fa=0,da=1,pa=2,Qs=3,ma=4,ga=5,xa=6,_a=7,Ja=0,pf=1,mf=2,Kn=0,Wc=1,Xc=2,qc=3,Yc=4,Zc=5,Jc=6,$c=7;var jc=300,ki=301,ss=302,fo=303,po=304,Ln=1e3,yi=1001,va=1002,Ht=1003,$a=1004;var Kc=1005;var Pn=1006,gf=1007;var Rs=1008;var Dn=1009,Qc=1010,eh=1011,ur=1012,ja=1013,Vn=1014,Hn=1015,Wn=1016,Ka=1017,Qa=1018,Ps=1020,th=35902,nh=35899,ih=1021,sh=1022,fi=1023,Mi=1026,Ci=1027,el=1028,tl=1029,rs=1030,nl=1031;var il=1033,mo=33776,go=33777,xo=33778,_o=33779,sl=35840,rl=35841,ol=35842,al=35843,ll=36196,cl=37492,hl=37496,ul=37488,fl=37489,vo=37490,dl=37491,pl=37808,ml=37809,gl=37810,xl=37811,_l=37812,vl=37813,yl=37814,bl=37815,Ml=37816,Sl=37817,Tl=37818,wl=37819,Al=37820,El=37821,Cl=36492,Rl=36494,Pl=36495,Il=36283,Ll=36284,yo=36285,Dl=36286;var Fr=2300,ya=2301,ha=2302,Cc=2303,Rc=2400,Pc=2401,Ic=2402;var xf=3200;var fr=0,_f=1,Vi="",Ut="srgb",xs="srgb-linear",Or="linear",Ft="srgb";var ua=7680;var vf=519,yf=512,bf=513,Mf=514,rh=515,Sf=516,Tf=517,oh=518,ah=519,wf=35044;var lh="300 es",Jn=2e3,er=2001;function lp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cp.Float16Array=Float16Array);function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Af(){let i=Br("canvas");return i.style.display="block",i}var lu={},tr=null;function ch(...i){let e="THREE."+i.shift();tr?tr("log",e,...i):console.log(e,...i)}function Ef(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function nt(...i){i=Ef(i);let e="THREE."+i.shift();if(tr)tr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function st(...i){i=Ef(i);let e="THREE."+i.shift();if(tr)tr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $n(...i){let e=i.join(" ");e in lu||(lu[e]=!0,nt(...i))}function Cf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Rf={[fa]:fa,[pa]:xa,[ma]:ma,[Qs]:ga,[da]:da,[xa]:pa,[_a]:_a,[ga]:Qs},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ec=Math.PI/180,ba=180/Math.PI;function dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function xt(i,e,t){return Math.max(e,Math.min(t,i))}function up(i,e){return(i%e+e)%e}function tc(i,e,t){return(1-t)*i+t*e}function Nl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function dp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],p=r[o+2],x=r[o+3];if(u!==x||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*x;m<0&&(d=-d,f=-f,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let b=Math.acos(m),A=Math.sin(b);g=Math.sin(g*b)/A,a=Math.sin(a*b)/A,l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a}else{l=l*g+d*a,c=c*g+f*a,h=h*g+p*a,u=u*g+x*a;let b=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=b,c*=b,h*=b,u*=b}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],p=r[o+3];return e[t]=a*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-a*f,e[t+2]=c*p+h*f+a*d-l*u,e[t+3]=h*p-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:nt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nc.copy(this).projectOnVector(e),this.sub(nc)}reflect(e){return this.sub(nc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(xt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nc=new F,cu=new Ti,ht=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],x=s[0],m=s[3],g=s[6],b=s[1],A=s[4],y=s[7],w=s[2],v=s[5],_=s[8];return r[0]=o*x+a*b+l*w,r[3]=o*m+a*A+l*v,r[6]=o*g+a*y+l*_,r[1]=c*x+h*b+u*w,r[4]=c*m+h*A+u*v,r[7]=c*g+h*y+u*_,r[2]=d*x+f*b+p*w,r[5]=d*m+f*A+p*v,r[8]=d*g+f*y+p*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*c-h*n)*x,e[2]=(a*n-s*o)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $n("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(e,t)),this}rotate(e){return $n("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-e)),this}translate(e,t){return $n("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ic=new ht,hu=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pp(){let i={enabled:!0,workingColorSpace:xs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(s.r=Bi(s.r),s.g=Bi(s.g),s.b=Bi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Or:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[xs]:{primaries:e,whitePoint:n,transfer:Or,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),i}var At=pp();function Bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Ma=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=Br("canvas")),Bs.width=e.width,Bs.height=e.height;let s=Bs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Br("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Bi(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Bi(t[n]/255)*255):t[n]=Bi(t[n]);return{data:t,width:e.width,height:e.height}}else return nt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},mp=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sc(s[o].image)):r.push(sc(s[o]))}else r=sc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ma.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(nt("Texture: Unable to serialize Texture."),{})}var gp=0,rc=new F,In=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=yi,s=yi,r=Pn,o=Rs,a=fi,l=Dn,c=i.DEFAULT_ANISOTROPY,h=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gp++}),this.uuid=dr(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){nt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ln:e.x=e.x-Math.floor(e.x);break;case yi:e.x=e.x<0?0:1;break;case va:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ln:e.y=e.y-Math.floor(e.y);break;case yi:e.y=e.y<0?0:1;break;case va:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=jc;In.DEFAULT_ANISOTROPY=1;var Wt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=xt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,y=(f+1)/2,w=(g+1)/2,v=(h+d)/4,_=(u+x)/4,S=(p+m)/4;return A>y&&A>w?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=v/n,r=_/n):y>w?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=v/s,r=S/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=S/r),this.set(n,s,r,t),this}let b=Math.sqrt((m-p)*(m-p)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-p)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(xt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Sa=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new In({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends Sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},zr=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ta=class extends In{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Ht,this.minFilter=Ht,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Lt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/zs.setFromMatrixColumn(e,0).length(),r=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d+x*a,t[4]=p*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=p+f*a,t[1]=f+p*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,p=a*h,x=a*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=p*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,f=o*c,p=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(xp,e,_p)}lookAt(e,t,n){let s=this.elements;return Fn.subVectors(e,t),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),Zi.crossVectors(n,Fn),Zi.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),Zi.crossVectors(n,Fn)),Zi.normalize(),No.crossVectors(Fn,Zi),s[0]=Zi.x,s[4]=No.x,s[8]=Fn.x,s[1]=Zi.y,s[5]=No.y,s[9]=Fn.y,s[2]=Zi.z,s[6]=No.z,s[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],x=n[6],m=n[10],g=n[14],b=n[3],A=n[7],y=n[11],w=n[15],v=s[0],_=s[4],S=s[8],C=s[12],M=s[1],T=s[5],R=s[9],E=s[13],D=s[2],L=s[6],N=s[10],B=s[14],k=s[3],G=s[7],W=s[11],te=s[15];return r[0]=o*v+a*M+l*D+c*k,r[4]=o*_+a*T+l*L+c*G,r[8]=o*S+a*R+l*N+c*W,r[12]=o*C+a*E+l*B+c*te,r[1]=h*v+u*M+d*D+f*k,r[5]=h*_+u*T+d*L+f*G,r[9]=h*S+u*R+d*N+f*W,r[13]=h*C+u*E+d*B+f*te,r[2]=p*v+x*M+m*D+g*k,r[6]=p*_+x*T+m*L+g*G,r[10]=p*S+x*R+m*N+g*W,r[14]=p*C+x*E+m*B+g*te,r[3]=b*v+A*M+y*D+w*k,r[7]=b*_+A*T+y*L+w*G,r[11]=b*S+A*R+y*N+w*W,r[15]=b*C+A*E+y*B+w*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],x=e[7],m=e[11],g=e[15],b=l*f-c*d,A=a*f-c*u,y=a*d-l*u,w=o*f-c*h,v=o*d-l*h,_=o*u-a*h;return t*(x*b-m*A+g*y)-n*(p*b-m*w+g*v)+s*(p*A-x*w+g*_)-r*(p*y-x*v+m*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],x=e[13],m=e[14],g=e[15],b=t*a-n*o,A=t*l-s*o,y=t*c-r*o,w=n*l-s*a,v=n*c-r*a,_=s*c-r*l,S=h*x-u*p,C=h*m-d*p,M=h*g-f*p,T=u*m-d*x,R=u*g-f*x,E=d*g-f*m,D=b*E-A*R+y*T+w*M-v*C+_*S;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return e[0]=(a*E-l*R+c*T)*L,e[1]=(s*R-n*E-r*T)*L,e[2]=(x*_-m*v+g*w)*L,e[3]=(d*v-u*_-f*w)*L,e[4]=(l*M-o*E-c*C)*L,e[5]=(t*E-s*M+r*C)*L,e[6]=(m*y-p*_-g*A)*L,e[7]=(h*_-d*y+f*A)*L,e[8]=(o*R-a*M+c*S)*L,e[9]=(n*M-t*R-r*S)*L,e[10]=(p*v-x*y+g*b)*L,e[11]=(u*y-h*v-f*b)*L,e[12]=(a*C-o*T-l*S)*L,e[13]=(t*T-n*C+s*S)*L,e[14]=(x*A-p*w-m*b)*L,e[15]=(h*w-u*A+d*b)*L,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,p=r*u,x=o*h,m=o*u,g=a*u,b=l*c,A=l*h,y=l*u,w=n.x,v=n.y,_=n.z;return s[0]=(1-(x+g))*w,s[1]=(f+y)*w,s[2]=(p-A)*w,s[3]=0,s[4]=(f-y)*v,s[5]=(1-(d+g))*v,s[6]=(m+b)*v,s[7]=0,s[8]=(p+A)*_,s[9]=(m-b)*_,s[10]=(1-(d+x))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),si.copy(this);let c=1/o,h=1/a,u=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=h,si.elements[5]*=h,si.elements[6]*=h,si.elements[8]*=u,si.elements[9]*=u,si.elements[10]*=u,t.setFromRotationMatrix(si),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,x;if(l)p=r/(o-r),x=o*r/(o-r);else if(a===Jn)p=-(o+r)/(o-r),x=-2*o*r/(o-r);else if(a===er)p=-o/(o-r),x=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Jn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,x;if(l)p=1/(o-r),x=o/(o-r);else if(a===Jn)p=-2/(o-r),x=-(o+r)/(o-r);else if(a===er)p=-1/(o-r),x=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new F,si=new Lt,xp=new F(0,0,0),_p=new F(1,1,1),Zi=new F,No=new F,Fn=new F,fu=new Lt,du=new Ti,wi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:nt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return du.setFromEuler(this),this.setFromQuaternion(du,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},vp=0,pu=new F,Gs=new Ti,Di=new Lt,Uo=new F,Ar=new F,yp=new F,bp=new Ti,mu=new F(1,0,0),gu=new F(0,1,0),xu=new F(0,0,1),_u={type:"added"},Mp={type:"removed"},ks={type:"childadded",child:null},oc={type:"childremoved",child:null},ac=!0,lc=!0,Jt=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new wi,n=new Ti,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Lt},normalMatrix:{value:new ht}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=ac,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(mu,e)}rotateY(e){return this.rotateOnAxis(gu,e)}rotateZ(e){return this.rotateOnAxis(xu,e)}translateOnAxis(e,t){return pu.copy(e).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mu,e)}translateY(e){return this.translateOnAxis(gu,e)}translateZ(e){return this.translateOnAxis(xu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Uo.copy(e):Uo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Ar,Uo,this.up):Di.lookAt(Uo,Ar,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),Gs.setFromRotationMatrix(Di),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(st("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_u),ks.child=e,this.dispatchEvent(ks),ks.child=null):st("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Mp),oc.child=e,this.dispatchEvent(oc),oc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Di.multiply(e.parent.matrixWorld)),e.applyMatrix4(Di),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_u),ks.child=e,this.dispatchEvent(ks),ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,yp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,bp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac}static set DEFAULT_MATRIX_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),ac=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return $n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){$n('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=e}};Jt.DEFAULT_UP=new F(0,1,0);var K=class extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sp={type:"move"},ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new K,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new K,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new K,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Sp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new K;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Pf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},fs={h:0,s:0,l:0};function cc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Se=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=At.workingColorSpace){if(e=up(e,1),t=xt(t,0,1),n=xt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=cc(o,r,e+1/3),this.g=cc(o,r,e),this.b=cc(o,r,e-1/3)}return At.colorSpaceToWorking(this,s),this}setStyle(e,t=Ut){function n(r){r!==void 0&&parseFloat(r)<1&&nt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:nt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);nt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let n=Pf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):nt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Bi(e.r),this.g=Bi(e.g),this.b=Bi(e.b),this}copyLinearToSRGB(e){return this.r=Ks(e.r),this.g=Ks(e.g),this.b=Ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return At.workingToColorSpace(Sn.copy(this),e),Math.round(xt(Sn.r*255,0,255))*65536+Math.round(xt(Sn.g*255,0,255))*256+Math.round(xt(Sn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=Ut){At.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(ri),this.setHSL(ri.h+e,ri.s+t,ri.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ri),e.getHSL(fs),ri.s===0&&(ri.h=fs.h),fs.s===0&&(fs.h=ri.h);let n=tc(ri.h,fs.h,t),s=tc(ri.s,fs.s,t),r=tc(ri.l,fs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new Se;Se.NAMES=Pf;var kr=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Se(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ki=class extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wi,this.environmentIntensity=1,this.environmentRotation=new wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},oi=new F,Ni=new F,hc=new F,Ui=new F,Vs=new F,Hs=new F,vu=new F,uc=new F,fc=new F,dc=new F,pc=new Wt,mc=new Wt,gc=new Wt,Vr=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),oi.subVectors(e,t),s.cross(oi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){oi.subVectors(s,t),Ni.subVectors(n,t),hc.subVectors(e,t);let o=oi.dot(oi),a=oi.dot(Ni),l=oi.dot(hc),c=Ni.dot(Ni),h=Ni.dot(hc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,p=(o*h-a*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(o,Ui.y),l.addScaledVector(a,Ui.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(e,t),mc.fromBufferAttribute(e,n),gc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(pc,r.x),o.addScaledVector(mc,r.y),o.addScaledVector(gc,r.z),o}static isFrontFacing(e,t,n,s){return oi.subVectors(n,t),Ni.subVectors(e,t),oi.cross(Ni).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return oi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),oi.cross(Ni).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Vs.subVectors(s,n),Hs.subVectors(r,n),uc.subVectors(e,n);let l=Vs.dot(uc),c=Hs.dot(uc);if(l<=0&&c<=0)return t.copy(n);fc.subVectors(e,s);let h=Vs.dot(fc),u=Hs.dot(fc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Vs,o);dc.subVectors(e,r);let f=Vs.dot(dc),p=Hs.dot(dc);if(p>=0&&f<=p)return t.copy(r);let x=f*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(Hs,a);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return vu.subVectors(r,s),a=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(vu,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(n).addScaledVector(Vs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},jn=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ai):ai.fromBufferAttribute(r,o),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Fo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fo.copy(n.boundingBox)),Fo.applyMatrix4(e.matrixWorld),this.union(Fo)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Oo.subVectors(this.max,Er),Ws.subVectors(e.a,Er),Xs.subVectors(e.b,Er),qs.subVectors(e.c,Er),!xc(Tp,Ws,Xs,qs,Oo)))return!1;Ji.subVectors(Xs,Ws),$i.subVectors(qs,Xs),ds.subVectors(Ws,qs);let t=[0,-Ji.z,Ji.y,0,-$i.z,$i.y,0,-ds.z,ds.y,Ji.z,0,-Ji.x,$i.z,0,-$i.x,ds.z,0,-ds.x,-Ji.y,Ji.x,0,-$i.y,$i.x,0,-ds.y,ds.x,0];return xc(t,Ws,Xs,qs,Oo)?(Bo.crossVectors(Ji,$i),t=[Bo.x,Bo.y,Bo.z],xc(t,Ws,Xs,qs,Oo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Fi=[new F,new F,new F,new F,new F,new F,new F,new F],ai=new F,Fo=new jn,Ws=new F,Xs=new F,qs=new F,Ji=new F,$i=new F,ds=new F,Er=new F,Oo=new F,Bo=new F,ps=new F,Tp=[1,0,0,0,1,0,0,0,1];function xc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ps.fromArray(i,r);let a=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),h=n.dot(ps);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var ln=new F,zo=new ae,wp=0,Rn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=wf,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zo.fromBufferAttribute(this,t),zo.applyMatrix3(e),this.setXY(t,zo.x,zo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):dp(e,this.array)}};var Hr=class extends Rn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends Rn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends Rn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Ap=new jn,Cr=new F,_c=new F,zi=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Ap.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Cr.subVectors(e,this.center);let t=Cr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Cr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(_c.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Cr.copy(e.center).add(_c)),this.expandByPoint(Cr.copy(e.center).sub(_c))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ep=0,Zn=new Lt,vc=new Jt,Ys=new F,On=new jn,Rr=new jn,_i=new F,Go=new F,ko=new F,Bt=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lp(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return vc.lookAt(e),vc.updateMatrix(),this.applyMatrix4(vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&nt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Go.addVectors(this.boundingBox.min,On.min),ko.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Go),this.boundingBox.expandByPoint(ko)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&st('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){st("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Go.addVectors(On.min,Rr.min),ko.addVectors(On.max,Rr.max),On.expandByPoint(Go),On.expandByPoint(ko)):(On.expandByPoint(Rr.min),On.expandByPoint(Rr.max))}On.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)_i.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(_i));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)_i.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),_i.add(Ys)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&st('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){st("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Rn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)a[C]=new F,l[C]=new F;let h=new F,u=new F,d=new F,f=new ae,p=new ae,x=new ae,m=new F,g=new F;function b(C,M,T){c[C]=c[M]=c[T]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,T),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,M),x.fromBufferAttribute(r,T),u.sub(h),d.sub(h),p.sub(f),x.sub(f);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(m.copy(u).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(R),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[C].add(m),a[M].add(m),a[T].add(m),l[C].add(g),l[M].add(g),l[T].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let C=0,M=A.length;C<M;++C){let T=A[C],R=T.start,E=T.count;for(let D=R,L=Math.min(e.count,R+E);D<L;D+=3)b(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new F,w=new F,v=new F,_=new F;function S(C){v.fromBufferAttribute(s,C),_.copy(v);let M=a[C];y.copy(M),y.sub(v.multiplyScalar(v.dot(M))).normalize(),y.lengthSq()===0&&(Math.abs(_.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(_,y).normalize()),w.crossVectors(_,M);let R=w.dot(l[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,R)}for(let C=0,M=n.count;C<M;++C)c[C]&&S(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Rn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_i.fromBufferAttribute(e,t),_i.normalize(),e.setXYZ(t,_i.x,_i.y,_i.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Rn(d,h,u)}if(this.index===null)return nt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new F,Cp=new F,Rp=new ht,li=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=yc.subVectors(n,t).cross(Cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Rp.getNormalMatrix(e),s=this.coplanarPoint(yc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Pp=0,ci=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=dr(),this.name="",this.type="Material",this.blending=hr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vc,this.blendDst=Hc,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Qs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ua,this.stencilZFail=ua,this.stencilZPass=ua,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){nt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){nt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new li().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Oi=new F,bc=new F,Vo=new F,Ho=new F,Xr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Oi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Oi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Oi.copy(this.origin).addScaledVector(this.direction,t),Oi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){bc.copy(e).add(t).multiplyScalar(.5),Vo.copy(t).sub(e).normalize(),Ho.copy(this.origin).sub(bc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Vo),a=Ho.dot(this.direction),l=-Ho.dot(Vo),c=Ho.lengthSq(),h=Math.abs(1-o*o),u,d,f,p;if(h>0)if(u=o*l-a,d=o*a-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let x=1/h;u*=x,d*=x,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bc).addScaledVector(Vo,d),f}intersectSphere(e,t){if(e.radius<0)return null;Oi.subVectors(e.center,this.origin);let n=Oi.dot(this.direction),s=Oi.dot(Oi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Oi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=n.x-o.x,b=n.y-o.y,A=n.z-o.z,y=Math.abs(l),w=Math.abs(c),v=Math.abs(h),_,S,C,M,T,R,E,D,L,N,B,k;if(y>=w&&y>=v?(C=l,R=u,L=p,k=g,l>=0?(_=c,S=h,M=d,T=f,E=x,D=m,N=b,B=A):(_=h,S=c,M=f,T=d,E=m,D=x,N=A,B=b)):w>=v?(C=c,R=d,L=x,k=b,c>=0?(_=h,S=l,M=f,T=u,E=m,D=p,N=A,B=g):(_=l,S=h,M=u,T=f,E=p,D=m,N=g,B=A)):(C=h,R=f,L=m,k=A,h>=0?(_=l,S=c,M=u,T=d,E=p,D=x,N=g,B=b):(_=c,S=l,M=d,T=u,E=x,D=p,N=b,B=g)),C===0)return null;let G=_/C,W=S/C,te=1/C,ue=M-G*R,Ae=T-W*R,j=E-G*L,fe=D-W*L,Ce=N-G*k,Te=B-W*k,he=Ce*fe-Te*j,je=ue*Te-Ae*Ce,ot=j*Ae-fe*ue;if(s){if(he<0||je<0||ot<0)return null}else if((he<0||je<0||ot<0)&&(he>0||je>0||ot>0))return null;let Ze=he+je+ot;if(Ze===0)return null;let lt=te*(he*R+je*L+ot*k);return(Ze>0?lt<0:lt>0)?null:this.at(lt/Ze,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ja,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yu=new Lt,ms=new Xr,Wo=new zi,bu=new F,Xo=new F,qo=new F,Yo=new F,Mu=new F,Su=new F,Tu=new F,Zo=new ae,Jo=new ae,$o=new ae,Mc=new Wt,jo=new Wt,wu=new F,Ko=new F,tt=class extends Jt{constructor(e=new Bt,t=new sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){jo.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(Mc.fromBufferAttribute(o[c],t),a?jo.addScaledVector(Mc,u):jo.addScaledVector(Mc.sub(n),u))}n.add(jo)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(r),ms.copy(e.ray).recast(e.near),!(Wo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Wo,bu)===null||ms.origin.distanceToSquared(bu)>(e.far-e.near)**2))&&(yu.copy(r).invert(),ms.copy(e.ray).applyMatrix4(yu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,w=A;y<w;y+=3){let v=a.getX(y),_=a.getX(y+1),S=a.getX(y+2);s=Qo(this,g,e,n,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=a.getX(m),A=a.getX(m+1),y=a.getX(m+2);s=Qo(this,o,e,n,c,h,u,b,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],b=Math.max(m.start,f.start),A=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=b,w=A;y<w;y+=3){let v=y,_=y+1,S=y+2;s=Qo(this,g,e,n,c,h,u,v,_,S),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let p=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=p,g=x;m<g;m+=3){let b=m,A=m+1,y=m+2;s=Qo(this,o,e,n,c,h,u,b,A,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ip(i,e,t,n,s,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===is,a),l===null)return null;Ko.copy(a),Ko.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ko);return c<t.near||c>t.far?null:{distance:c,point:Ko.clone(),object:i}}function Qo(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,Xo),i.getVertexAttribute("position",l,qo),i.getVertexAttribute("position",c,Yo);let h=Ip(i,e,t,n,Xo,qo,Yo,wu);if(h){let u=new F;Vr.getBarycoord(wu,Xo,qo,Yo,u),s&&(i.getVertexAttribute("uv",a,Zo),i.getVertexAttribute("uv",l,Jo),i.getVertexAttribute("uv",c,$o),h.uv=new ae().addScaledVector(Zo,u.x).addScaledVector(Jo,u.y).addScaledVector($o,u.z)),r&&(i.getVertexAttribute("uv1",a,Zo),i.getVertexAttribute("uv1",l,Jo),i.getVertexAttribute("uv1",c,$o),h.uv1=new ae().addScaledVector(Zo,u.x).addScaledVector(Jo,u.y).addScaledVector($o,u.z)),o&&(i.getVertexAttribute("normal",a,Mu),i.getVertexAttribute("normal",l,Su),i.getVertexAttribute("normal",c,Tu),h.normal=new F().addScaledVector(Mu,u.x).addScaledVector(Su,u.y).addScaledVector(Tu,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};Vr.getNormal(Xo,qo,Yo,d.normal),h.face=d,h.barycoord=u}return h}var _s=class extends In{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Ht,h=Ht,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qr=class extends Rn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Lt,Au=new Lt,ea=[],Eu=new jn,Lp=new Lt,Pr=new tt,Ir=new zi,Bn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new qr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Eu.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(Eu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),Ir.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Ir)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Pr.geometry=this.geometry,Pr.material=this.material,Pr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ir.copy(this.boundingSphere),Ir.applyMatrix4(n),e.ray.intersectsSphere(Ir)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),Au.multiplyMatrices(n,Zs),Pr.matrixWorld=Au,Pr.raycast(e,ea);for(let o=0,a=ea.length;o<a;o++){let l=ea[o];l.instanceId=r,l.object=this,t.push(l)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new qr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,el,Hn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},gs=new zi,Dp=new ae(.5,.5),ta=new F,Qi=class{constructor(e=new li,t=new li,n=new li,s=new li,r=new li,o=new li){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],x=r[9],m=r[10],g=r[11],b=r[12],A=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,f-h,g-p,w-b).normalize(),s[1].setComponents(c+o,f+h,g+p,w+b).normalize(),s[2].setComponents(c+a,f+u,g+x,w+A).normalize(),s[3].setComponents(c-a,f-u,g-x,w-A).normalize(),n)s[4].setComponents(l,d,m,y).normalize(),s[5].setComponents(c-l,f-d,g-m,w-y).normalize();else if(s[4].setComponents(c-l,f-d,g-m,w-y).normalize(),t===Jn)s[5].setComponents(c+l,f+d,g+m,w+y).normalize();else if(t===er)s[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Dp.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ta.x=s.normal.x>0?e.max.x:e.min.x,ta.y=s.normal.y>0?e.max.y:e.min.y,ta.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new Lt,wa=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Yr=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Aa=new F,Ea=new F,Ru=new Lt,Lr=new Xr,na=new zi,Sc=new F,Pu=new F,Ca=class extends Jt{constructor(e=new Bt,t=new Yr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Aa.fromBufferAttribute(t,s-1),Ea.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Aa.distanceTo(Ea);e.setAttribute("lineDistance",new Ke(n,1))}else nt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,e.ray.intersectsSphere(na)===!1)return;Ru.copy(s).invert(),Lr.copy(e.ray).applyMatrix4(Ru);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=h.getX(x),b=h.getX(x+1),A=ia(this,e,Lr,l,g,b,x);A&&t.push(A)}if(this.isLineLoop){let x=h.getX(p-1),m=h.getX(f),g=ia(this,e,Lr,l,x,m,p-1);g&&t.push(g)}}else{let f=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=f,m=p-1;x<m;x+=c){let g=ia(this,e,Lr,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=ia(this,e,Lr,l,p-1,f,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function ia(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Aa.fromBufferAttribute(a,s),Ea.fromBufferAttribute(a,r),t.distanceSqToSegment(Aa,Ea,Sc,Pu)>n)return;Sc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sc);if(!(c<e.near||c>e.far))return{distance:c,point:Pu.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Iu=new F,Lu=new F,Ra=class extends Ca{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Iu.fromBufferAttribute(t,s),Lu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Iu.distanceTo(Lu);e.setAttribute("lineDistance",new Ke(n,1))}else nt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Zr=class extends In{constructor(e=[],t=ki,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xn=class extends In{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var hi=class extends In{constructor(e,t,n=Vn,s,r,o,a=Ht,l=Ht,c,h=Mi,u=1){if(h!==Mi&&h!==Ci)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Jr=class extends hi{constructor(e,t=Vn,n=ki,s,r,o=Ht,a=Ht,l,c=Mi){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$r=class extends In{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ot=class i extends Bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,s,o,2),p("x","z","y",1,-1,e,n,-t,s,o,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function p(x,m,g,b,A,y,w,v,_,S,C){let M=y/_,T=w/S,R=y/2,E=w/2,D=v/2,L=_+1,N=S+1,B=0,k=0,G=new F;for(let W=0;W<N;W++){let te=W*T-E;for(let ue=0;ue<L;ue++){let Ae=ue*M-R;G[x]=Ae*b,G[m]=te*A,G[g]=D,c.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[g]=v>0?1:-1,h.push(G.x,G.y,G.z),u.push(ue/_),u.push(1-W/S),B+=1}}for(let W=0;W<S;W++)for(let te=0;te<_;te++){let ue=d+te+L*W,Ae=d+te+L*(W+1),j=d+(te+1)+L*(W+1),fe=d+(te+1)+L*W;l.push(ue,Ae,fe),l.push(Ae,j,fe),k+=6}a.addGroup(f,k,C),f+=k,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Yt=class i extends Bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+r,x=s+1,m=new F,g=new F;for(let b=0;b<=p;b++){let A=0,y=0,w=0,v=0;if(b<=n){let C=b/n,M=C*Math.PI/2;y=-h-e*Math.cos(M),w=e*Math.sin(M),v=-e*Math.cos(M),A=C*u}else if(b<=n+r){let C=(b-n)/r;y=-h+C*t,w=e,v=0,A=u+C*d}else{let C=(b-n-r)/n,M=C*Math.PI/2;y=h+e*Math.sin(M),w=e*Math.cos(M),v=e*Math.sin(M),A=u+d+C*u}let _=Math.max(0,Math.min(1,A/f)),S=0;b===0?S=-.5/s:b===p&&(S=.5/s);for(let C=0;C<=s;C++){let M=C/s,T=M*Math.PI*2,R=Math.sin(T),E=Math.cos(T);g.x=-w*E,g.y=y,g.z=w*R,a.push(g.x,g.y,g.z),m.set(-w*E,v,w*R),m.normalize(),l.push(m.x,m.y,m.z),c.push(M+S,_)}if(b>0){let C=(b-1)*x;for(let M=0;M<s;M++){let T=C+M,R=C+M+1,E=b*x+M,D=b*x+M+1;o.push(T,R,E),o.push(R,D,E)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vs=class i extends Bt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},He=class i extends Bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,x=[],m=n/2,g=0;b(),o===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function b(){let y=new F,w=new F,v=0,_=(t-e)/n;for(let S=0;S<=r;S++){let C=[],M=S/r,T=M*(t-e)+e;for(let R=0;R<=s;R++){let E=R/s,D=E*l+a,L=Math.sin(D),N=Math.cos(D);w.x=T*L,w.y=-M*n+m,w.z=T*N,u.push(w.x,w.y,w.z),y.set(L,_,N).normalize(),d.push(y.x,y.y,y.z),f.push(E,1-M),C.push(p++)}x.push(C)}for(let S=0;S<s;S++)for(let C=0;C<r;C++){let M=x[C][S],T=x[C+1][S],R=x[C+1][S+1],E=x[C][S+1];(e>0||C!==0)&&(h.push(M,T,E),v+=3),(t>0||C!==r-1)&&(h.push(T,R,E),v+=3)}c.addGroup(g,v,0),g+=v}function A(y){let w=p,v=new ae,_=new F,S=0,C=y===!0?e:t,M=y===!0?1:-1;for(let R=1;R<=s;R++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),p++;let T=p;for(let R=0;R<=s;R++){let D=R/s*l+a,L=Math.cos(D),N=Math.sin(D);_.x=C*N,_.y=m*M,_.z=C*L,u.push(_.x,_.y,_.z),d.push(0,M,0),v.x=L*.5+.5,v.y=N*.5*M+.5,f.push(v.x,v.y),p++}for(let R=0;R<s;R++){let E=w+R,D=T+R;y===!0?h.push(D,D+1,E):h.push(D+1,D,E),S+=3}c.addGroup(g,S,y===!0?1:2),g+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},St=class i extends He{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jr=class i extends Bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){let A=new F,y=new F,w=new F;for(let v=0;v<t.length;v+=3)f(t[v+0],A),f(t[v+1],y),f(t[v+2],w),l(A,y,w,b)}function l(b,A,y,w){let v=w+1,_=[];for(let S=0;S<=v;S++){_[S]=[];let C=b.clone().lerp(y,S/v),M=A.clone().lerp(y,S/v),T=v-S;for(let R=0;R<=T;R++)R===0&&S===v?_[S][R]=C:_[S][R]=C.clone().lerp(M,R/T)}for(let S=0;S<v;S++)for(let C=0;C<2*(v-S)-1;C++){let M=Math.floor(C/2);C%2===0?(d(_[S][M+1]),d(_[S+1][M]),d(_[S][M])):(d(_[S][M+1]),d(_[S+1][M+1]),d(_[S+1][M]))}}function c(b){let A=new F;for(let y=0;y<r.length;y+=3)A.x=r[y+0],A.y=r[y+1],A.z=r[y+2],A.normalize().multiplyScalar(b),r[y+0]=A.x,r[y+1]=A.y,r[y+2]=A.z}function h(){let b=new F;for(let A=0;A<r.length;A+=3){b.x=r[A+0],b.y=r[A+1],b.z=r[A+2];let y=m(b)/2/Math.PI+.5,w=g(b)/Math.PI+.5;o.push(y,1-w)}p(),u()}function u(){for(let b=0;b<o.length;b+=6){let A=o[b+0],y=o[b+2],w=o[b+4],v=Math.max(A,y,w),_=Math.min(A,y,w);v>.9&&_<.1&&(A<.2&&(o[b+0]+=1),y<.2&&(o[b+2]+=1),w<.2&&(o[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function f(b,A){let y=b*3;A.x=e[y+0],A.y=e[y+1],A.z=e[y+2]}function p(){let b=new F,A=new F,y=new F,w=new F,v=new ae,_=new ae,S=new ae;for(let C=0,M=0;C<r.length;C+=9,M+=6){b.set(r[C+0],r[C+1],r[C+2]),A.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),v.set(o[M+0],o[M+1]),_.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),w.copy(b).add(A).add(y).divideScalar(3);let T=m(w);x(v,M+0,b,T),x(_,M+2,A,T),x(S,M+4,y,T)}}function x(b,A,y,w){w<0&&b.x===1&&(o[A]=b.x-1),y.x===0&&y.z===0&&(o[A]=w/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function g(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Kr=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){nt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(o-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ae:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new F,s=[],r=[],o=[],a=new F,l=new Lt;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new F)}r[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,p))}o[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(xt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),o[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sr=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pa=class extends sr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,f*=h,s(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Du=new F,Nu=new F,Tc=new uh,wc=new uh,Ac=new uh,_n=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new F){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Nu.subVectors(s[0],s[1]).add(s[0]),c=Nu);let u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Du.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Du),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),Tc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,x,m),wc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,x,m),Ac.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,x,m)}else this.curveType==="catmullrom"&&(Tc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),wc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ac.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Tc.calc(l),wc.calc(l),Ac.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new F().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Uu(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function Np(i,e){let t=1-i;return t*t*e}function Up(i,e){return 2*(1-i)*i*e}function Fp(i,e){return i*i*e}function Nr(i,e,t,n){return Np(i,e)+Up(i,t)+Fp(i,n)}function Op(i,e){let t=1-i;return t*t*t*e}function Bp(i,e){let t=1-i;return 3*t*t*i*e}function zp(i,e){return 3*(1-i)*i*i*e}function Gp(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return Op(i,e)+Bp(i,t)+zp(i,n)+Gp(i,s)}var Qr=class extends zn{constructor(e=new ae,t=new ae,n=new ae,s=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ia=class extends zn{constructor(e=new F,t=new F,n=new F,s=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(e,s.x,r.x,o.x,a.x),Ur(e,s.y,r.y,o.y,a.y),Ur(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eo=class extends zn{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},La=class extends zn{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends zn{constructor(e=new ae,t=new ae,n=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gi=class extends zn{constructor(e=new F,t=new F,n=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new F){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Nr(e,s.x,r.x,o.x),Nr(e,s.y,r.y,o.y),Nr(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ui=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Uu(a,l.x,c.x,h.x,u.x),Uu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ae().fromArray(s))}return this}},Da=Object.freeze({__proto__:null,ArcCurve:Pa,CatmullRomCurve3:_n,CubicBezierCurve:Qr,CubicBezierCurve3:Ia,EllipseCurve:sr,LineCurve:eo,LineCurve3:La,QuadraticBezierCurve:to,QuadraticBezierCurve3:Gi,SplineCurve:ui}),Na=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Da[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Da[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ys=class extends Na{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new eo(this.currentPoint.clone(),new ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new to(this.currentPoint.clone(),new ae(e,t),new ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Qr(this.currentPoint.clone(),new ae(e,t),new ae(n,s),new ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ui(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new sr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$t=class extends ys{constructor(e){super(e),this.uuid=dr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ys().fromJSON(s))}return this}};function kp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=If(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qp(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<a&&(a=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return no(r,o,t,a,l,c,0),o}function If(i,e,t,n,s){let r;if(s===im(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Fu(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Fu(o/n|0,i[o],i[o+1],r);return r&&rr(r,r.next)&&(so(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(rr(t,t.next)||Kt(t.prev,t,t.next)===0)){if(so(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function no(i,e,t,n,s,r,o){if(!i)return;!o&&r&&jp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Hp(i,n,s,r):Vp(i)){e.push(l.i,i.i,c.i),so(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=Wp(bs(i),e),no(i,e,t,n,s,r,2)):o===2&&Xp(i,e,t,n,s,r):no(bs(i),e,t,n,s,r,1);break}}}function Vp(i){let e=i.prev,t=i,n=i.next;if(Kt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),d=Math.max(s,r,o),f=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&Dr(s,a,r,l,o,c,p.x,p.y)&&Kt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Hp(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Kt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,f=Math.min(a,l,c),p=Math.min(h,u,d),x=Math.max(a,l,c),m=Math.max(h,u,d),g=Lc(f,p,e,t,n),b=Lc(x,m,e,t,n),A=i.prevZ,y=i.nextZ;for(;A&&A.z>=g&&y&&y.z<=b;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Dr(a,h,l,u,c,d,A.x,A.y)&&Kt(A.prev,A,A.next)>=0||(A=A.prevZ,y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Dr(a,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;A&&A.z>=g;){if(A.x>=f&&A.x<=x&&A.y>=p&&A.y<=m&&A!==s&&A!==o&&Dr(a,h,l,u,c,d,A.x,A.y)&&Kt(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;y&&y.z<=b;){if(y.x>=f&&y.x<=x&&y.y>=p&&y.y<=m&&y!==s&&y!==o&&Dr(a,h,l,u,c,d,y.x,y.y)&&Kt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Wp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!rr(n,s)&&Df(n,t,t.next,s)&&io(n,s)&&io(s,n)&&(e.push(n.i,t.i,s.i),so(t),so(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function Xp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&em(o,a)){let l=Nf(o,a);o=bs(o,o.next),l=bs(l,l.next),no(o,e,t,n,s,r,0),no(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function qp(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,c=If(i,a,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Qp(c))}s.sort(Yp);for(let r=0;r<s.length;r++)t=Zp(s[r],t);return t}function Yp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Zp(i,e){let t=Jp(i,e);if(!t)return e;let n=Nf(t,i);return bs(n,n.next),bs(t,t.next)}function Jp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(rr(i,t))return t;do{if(rr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,o=t.x<t.next.x?t:t.next,u===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Lf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);io(t,i)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&$p(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function $p(i,e){return Kt(i.prev,i,e.prev)<0&&Kt(e.next,i,i.next)<0}function jp(i,e,t,n){let s=i;do s.z===0&&(s.z=Lc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Kp(s)}function Kp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Lc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Qp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Lf(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Dr(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Lf(i,e,t,n,s,r,o,a)}function em(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!tm(i,e)&&(io(i,e)&&io(e,i)&&nm(i,e)&&(Kt(i.prev,i,e.prev)||Kt(i,e.prev,e))||rr(i,e)&&Kt(i.prev,i,i.next)>0&&Kt(e.prev,e,e.next)>0)}function Kt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function rr(i,e){return i.x===e.x&&i.y===e.y}function Df(i,e,t,n){let s=ra(Kt(i,e,t)),r=ra(Kt(i,e,n)),o=ra(Kt(t,n,i)),a=ra(Kt(t,n,e));return!!(s!==r&&o!==a||s===0&&sa(i,t,e)||r===0&&sa(i,n,e)||o===0&&sa(t,i,n)||a===0&&sa(t,e,n))}function sa(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ra(i){return i>0?1:i<0?-1:0}function tm(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Df(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function io(i,e){return Kt(i.prev,i,i.next)<0?Kt(i,e,i.next)>=0&&Kt(i,i.prev,e)>=0:Kt(i,e,i.prev)<0||Kt(i,i.next,e)<0}function nm(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Nf(i,e){let t=Dc(i.i,i.x,i.y),n=Dc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Fu(i,e,t,n){let s=Dc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function so(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Dc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function im(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Nc=class{static triangulate(e,t,n=2){return kp(e,t,n)}},bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ou(e),Bu(n,e);let o=e.length;t.forEach(Ou);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Bu(n,t[l]);let a=Nc.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Ou(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ai=class i extends Bt{constructor(e=new $t([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:sm,A,y=!1,w,v,_,S;if(g){A=g.getSpacedPoints(h),y=!0,d=!1;let ce=g.isCatmullRomCurve3?g.closed:!1;w=g.computeFrenetFrames(h,ce),v=new F,_=new F,S=new F}d||(m=0,f=0,p=0,x=0);let C=a.extractPoints(c),M=C.shape,T=C.holes;!bi.isClockWise(M)&&(M=M.reverse());for(let ce=0,Me=T.length;ce<Me;ce++){let ye=T[ce];bi.isClockWise(ye)&&(T[ce]=ye.reverse())}function E(ce){let ye=10000000000000001e-36,ke=ce[0];for(let Re=1;Re<=ce.length;Re++){let ct=Re%ce.length,Ye=ce[ct],pt=Ye.x-ke.x,yt=Ye.y-ke.y,Ct=pt*pt+yt*yt,V=Math.max(Math.abs(Ye.x),Math.abs(Ye.y),Math.abs(ke.x),Math.abs(ke.y)),tn=ye*V*V;if(Ct<=tn){ce.splice(ct,1),Re--;continue}ke=Ye}}E(M),T.forEach(E);let D=T.length,L=M;for(let ce=0;ce<D;ce++){let Me=T[ce];M=M.concat(Me)}function N(ce,Me,ye){return Me||st("ExtrudeGeometry: vec does not exist"),ce.clone().addScaledVector(Me,ye)}let B=M.length;function k(ce,Me,ye){let ke,Re,ct,Ye=ce.x-Me.x,pt=ce.y-Me.y,yt=ye.x-ce.x,Ct=ye.y-ce.y,V=Ye*Ye+pt*pt,tn=Ye*Ct-pt*yt;if(Math.abs(tn)>Number.EPSILON){let Y=Math.sqrt(V),ne=Math.sqrt(yt*yt+Ct*Ct),X=Me.x-pt/Y,ge=Me.y+Ye/Y,xe=ye.x-Ct/ne,Fe=ye.y+yt/ne,U=((xe-X)*Ct-(Fe-ge)*yt)/(Ye*Ct-pt*yt);ke=X+Ye*U-ce.x,Re=ge+pt*U-ce.y;let P=ke*ke+Re*Re;if(P<=2)return new ae(ke,Re);ct=Math.sqrt(P/2)}else{let Y=!1;Ye>Number.EPSILON?yt>Number.EPSILON&&(Y=!0):Ye<-Number.EPSILON?yt<-Number.EPSILON&&(Y=!0):Math.sign(pt)===Math.sign(Ct)&&(Y=!0),Y?(ke=-pt,Re=Ye,ct=Math.sqrt(V)):(ke=Ye,Re=pt,ct=Math.sqrt(V/2))}return new ae(ke/ct,Re/ct)}let G=[];for(let ce=0,Me=L.length,ye=Me-1,ke=ce+1;ce<Me;ce++,ye++,ke++)ye===Me&&(ye=0),ke===Me&&(ke=0),G[ce]=k(L[ce],L[ye],L[ke]);let W=[],te,ue=G.concat();for(let ce=0,Me=D;ce<Me;ce++){let ye=T[ce];te=[];for(let ke=0,Re=ye.length,ct=Re-1,Ye=ke+1;ke<Re;ke++,ct++,Ye++)ct===Re&&(ct=0),Ye===Re&&(Ye=0),te[ke]=k(ye[ke],ye[ct],ye[Ye]);W.push(te),ue=ue.concat(te)}let Ae;if(m===0)Ae=bi.triangulateShape(L,T);else{let ce=[],Me=[];for(let ye=0;ye<m;ye++){let ke=ye/m,Re=f*Math.cos(ke*Math.PI/2),ct=p*Math.sin(ke*Math.PI/2)+x;for(let Ye=0,pt=L.length;Ye<pt;Ye++){let yt=N(L[Ye],G[Ye],ct);je(yt.x,yt.y,-Re),ke===0&&ce.push(yt)}for(let Ye=0,pt=D;Ye<pt;Ye++){let yt=T[Ye];te=W[Ye];let Ct=[];for(let V=0,tn=yt.length;V<tn;V++){let Y=N(yt[V],te[V],ct);je(Y.x,Y.y,-Re),ke===0&&Ct.push(Y)}ke===0&&Me.push(Ct)}}Ae=bi.triangulateShape(ce,Me)}let j=Ae.length,fe=p+x;for(let ce=0;ce<B;ce++){let Me=d?N(M[ce],ue[ce],fe):M[ce];y?(_.copy(w.normals[0]).multiplyScalar(Me.x),v.copy(w.binormals[0]).multiplyScalar(Me.y),S.copy(A[0]).add(_).add(v),je(S.x,S.y,S.z)):je(Me.x,Me.y,0)}for(let ce=1;ce<=h;ce++)for(let Me=0;Me<B;Me++){let ye=d?N(M[Me],ue[Me],fe):M[Me];y?(_.copy(w.normals[ce]).multiplyScalar(ye.x),v.copy(w.binormals[ce]).multiplyScalar(ye.y),S.copy(A[ce]).add(_).add(v),je(S.x,S.y,S.z)):je(ye.x,ye.y,u/h*ce)}for(let ce=m-1;ce>=0;ce--){let Me=ce/m,ye=f*Math.cos(Me*Math.PI/2),ke=p*Math.sin(Me*Math.PI/2)+x;for(let Re=0,ct=L.length;Re<ct;Re++){let Ye=N(L[Re],G[Re],ke);je(Ye.x,Ye.y,u+ye)}for(let Re=0,ct=T.length;Re<ct;Re++){let Ye=T[Re];te=W[Re];for(let pt=0,yt=Ye.length;pt<yt;pt++){let Ct=N(Ye[pt],te[pt],ke);y?je(Ct.x,Ct.y+A[h-1].y,A[h-1].x+ye):je(Ct.x,Ct.y,u+ye)}}}Ce(),Te();function Ce(){let ce=s.length/3;if(d){let Me=0,ye=B*Me;for(let ke=0;ke<j;ke++){let Re=Ae[ke];ot(Re[2]+ye,Re[1]+ye,Re[0]+ye)}Me=h+m*2,ye=B*Me;for(let ke=0;ke<j;ke++){let Re=Ae[ke];ot(Re[0]+ye,Re[1]+ye,Re[2]+ye)}}else{for(let Me=0;Me<j;Me++){let ye=Ae[Me];ot(ye[2],ye[1],ye[0])}for(let Me=0;Me<j;Me++){let ye=Ae[Me];ot(ye[0]+B*h,ye[1]+B*h,ye[2]+B*h)}}n.addGroup(ce,s.length/3-ce,0)}function Te(){let ce=s.length/3,Me=0;he(L,Me),Me+=L.length;for(let ye=0,ke=T.length;ye<ke;ye++){let Re=T[ye];he(Re,Me),Me+=Re.length}n.addGroup(ce,s.length/3-ce,1)}function he(ce,Me){let ye=ce.length;for(;--ye>=0;){let ke=ye,Re=ye-1;Re<0&&(Re=ce.length-1);for(let ct=0,Ye=h+m*2;ct<Ye;ct++){let pt=B*ct,yt=B*(ct+1),Ct=Me+ke+pt,V=Me+Re+pt,tn=Me+Re+yt,Y=Me+ke+yt;Ze(Ct,V,tn,Y)}}}function je(ce,Me,ye){l.push(ce),l.push(Me),l.push(ye)}function ot(ce,Me,ye){lt(ce),lt(Me),lt(ye);let ke=s.length/3,Re=b.generateTopUV(n,s,ke-3,ke-2,ke-1);Mt(Re[0]),Mt(Re[1]),Mt(Re[2])}function Ze(ce,Me,ye,ke){lt(ce),lt(Me),lt(ke),lt(Me),lt(ye),lt(ke);let Re=s.length/3,ct=b.generateSideWallUV(n,s,Re-6,Re-3,Re-2,Re-1);Mt(ct[0]),Mt(ct[1]),Mt(ct[3]),Mt(ct[1]),Mt(ct[2]),Mt(ct[3])}function lt(ce){s.push(l[ce*3+0]),s.push(l[ce*3+1]),s.push(l[ce*3+2])}function Mt(ce){r.push(ce.x),r.push(ce.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return rm(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Da[s.type]().fromJSON(s)),new i(n,e.options)}},sm={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new ae(r,o),new ae(a,l),new ae(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[s*3],f=e[s*3+1],p=e[s*3+2],x=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-u),new ae(d,1-p),new ae(x,1-g)]:[new ae(a,1-l),new ae(h,1-u),new ae(f,1-p),new ae(m,1-g)]}};function rm(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var rn=class i extends jr{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zt=class i extends Bt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=xt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,d=new ae,f=new F,p=new F,x=new F,m=0,g=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[b+1].x-e[b].x,g=e[b+1].y-e[b].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(p)}for(let b=0;b<=t;b++){let A=n+b*h*s,y=Math.sin(A),w=Math.cos(A);for(let v=0;v<=e.length-1;v++){u.x=e[v].x*y,u.y=e[v].y,u.z=e[v].x*w,o.push(u.x,u.y,u.z),d.x=b/t,d.y=v/(e.length-1),a.push(d.x,d.y);let _=l[3*v+0]*y,S=l[3*v+1],C=l[3*v+0]*w;c.push(_,S,C)}}for(let b=0;b<t;b++)for(let A=0;A<e.length-1;A++){let y=A+b*e.length,w=y,v=y+e.length,_=y+e.length+1,S=y+1;r.push(w,v,S),r.push(_,S,v)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Nt=class i extends Bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],p=[],x=[],m=[];for(let g=0;g<h;g++){let b=g*d-o;for(let A=0;A<c;A++){let y=A*u-r;p.push(y,-b,0),x.push(0,0,1),m.push(A/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let b=0;b<a;b++){let A=b+c*g,y=b+c*(g+1),w=b+1+c*(g+1),v=b+1+c*g;f.push(A,y,v),f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ms=class i extends Bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/s,f=new F,p=new ae;for(let x=0;x<=s;x++){for(let m=0;m<=n;m++){let g=r+m/n*o;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let x=0;x<s;x++){let m=x*(n+1);for(let g=0;g<n;g++){let b=g+m,A=b,y=b+n+1,w=b+n+2,v=b+1;a.push(A,y,v),a.push(y,w,v)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ei=class i extends Bt{constructor(e=new $t([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;bi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let b=p[m];bi.isClockWise(b)===!0&&(p[m]=b.reverse())}let x=bi.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let b=p[m];f=f.concat(b)}for(let m=0,g=f.length;m<g;m++){let b=f[m];s.push(b.x,b.y,0),r.push(0,0,1),o.push(b.x,b.y)}for(let m=0,g=x.length;m<g;m++){let b=x[m],A=b[0]+u,y=b[1]+u,w=b[2]+u;n.push(A,y,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return om(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function om(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var ve=class i extends Bt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],p=[],x=[],m=[];for(let g=0;g<=n;g++){let b=[],A=g/n,y=o+A*a,w=e*Math.cos(y),v=Math.sqrt(e*e-w*w),_=0;g===0&&o===0?_=.5/t:g===n&&l===Math.PI&&(_=-.5/t);for(let S=0;S<=t;S++){let C=S/t,M=s+C*r;u.x=-v*Math.cos(M),u.y=w,u.z=v*Math.sin(M),p.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+_,1-A),b.push(c++)}h.push(b)}for(let g=0;g<n;g++)for(let b=0;b<t;b++){let A=h[g][b+1],y=h[g][b],w=h[g+1][b],v=h[g+1][b+1];(g!==0||o>0)&&f.push(A,y,v),(g!==n-1||l<Math.PI)&&f.push(y,w,v)}this.setIndex(f),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ut=class i extends Bt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,p=new F;for(let x=0;x<=n;x++){let m=o+x/n*a;for(let g=0;g<=s;g++){let b=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(b),f.y=(e+t*Math.cos(m))*Math.sin(b),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(b),d.y=e*Math.sin(b),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(x/n)}}for(let x=1;x<=n;x++)for(let m=1;m<=s;m++){let g=(s+1)*x+m-1,b=(s+1)*(x-1)+m-1,A=(s+1)*(x-1)+m,y=(s+1)*x+m;l.push(g,b,y),l.push(b,A,y)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var fn=class i extends Bt{constructor(e=new Gi(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ae,h=new F,u=[],d=[],f=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function x(){for(let A=0;A<t;A++)m(A);m(r===!1?t:0),b(),g()}function m(A){h=e.getPointAt(A/t,h);let y=o.normals[A],w=o.binormals[A];for(let v=0;v<=s;v++){let _=v/s*Math.PI*2,S=Math.sin(_),C=-Math.cos(_);l.x=C*y.x+S*w.x,l.y=C*y.y+S*w.y,l.z=C*y.z+S*w.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function g(){for(let A=1;A<=t;A++)for(let y=1;y<=s;y++){let w=(s+1)*(A-1)+(y-1),v=(s+1)*A+(y-1),_=(s+1)*A+y,S=(s+1)*(A-1)+y;p.push(w,v,S),p.push(v,_,S)}}function b(){for(let A=0;A<=t;A++)for(let y=0;y<=s;y++)c.x=A/t,c.y=y/s,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Da[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function Is(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(zu(s))s.isRenderTargetTexture?(nt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(zu(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=Is(i[t]);for(let s in n)e[s]=n[s]}return e}function zu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}var Uf={clone:Is,merge:wn},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Is(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Wt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ht().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Lt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ua=class extends Gn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},vn=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dn=class extends vn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return $n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){$n('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var or=class extends ci{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},ro=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fr,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wi,this.combine=Ja,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fa=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Oa=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Js(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ba=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Pc:r=e,a=2*t-n;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Pc:o=e,l=2*n-t;break;case Ic:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,b=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,A=(-1-f)*m+(1.5+f)*x+.5*p,y=f*m-f*x;for(let w=0;w!==a;++w)r[w]=g*o[h+w]+b*o[c+w]+A*o[l+w]+y*o[u+w];return r}},za=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},Ga=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ka=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),x=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*x+o[l+m]*p;return r}let d=a*2,f=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=f*d+p*2,b=u[g],A=u[g+1],y=e*d+p*2,w=h[y],v=h[y+1],_=um(n,t,b,w,s);r[p]=Ff(_,x,A,v,m)}return r}};function Ff(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function um(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Ff(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oa(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ga(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new za(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ka(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case ya:t=this.InterpolantFactoryMethodLinear;break;case ha:t=this.InterpolantFactoryMethodSmooth;break;case Cc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return nt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return ha;case this.InterpolantFactoryMethodBezier:return Cc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oa(this.settings)&&(Gu(this.settings.inTangents,e),Gu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oa(this.settings)&&(ku(this.settings.inTangents,e),ku(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(st("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(st("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){st("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){st("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&hp(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){st("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ha,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[d+p]||x!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ku(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ya;var ts=class extends kn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Va.prototype.ValueTypeName="color";var Ha=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Ha.prototype.ValueTypeName="number";var Wa=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Ti.slerpFlat(r,0,o,c-a,o,c,l);return r}},oo=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Wa(this.times,this.values,this.getValueSize(),e)}};oo.prototype.ValueTypeName="quaternion";oo.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends kn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};Xa.prototype.ValueTypeName="vector";var qa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Of=new qa,Ya=class{constructor(e){this.manager=e!==void 0?e:Of,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var ar=class extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ao=class extends ar{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ec=new Lt,Vu=new F,Hu=new F,lo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Dn,this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Vu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Vu),Hu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ec.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ec,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===er||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Ec)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},aa=new F,la=new Ti,vi=new F,co=class extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(aa,la,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(aa,la,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aa,la,vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ji=new F,Wu=new ae,Xu=new ae,Tn=class extends co{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ba*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ec*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(ec*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ji.x,ji.y).multiplyScalar(-e/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ji.x,ji.y).multiplyScalar(-e/ji.z)}getViewSize(e,t){return this.getViewBounds(e,Wu,Xu),t.subVectors(Xu,Wu)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ec*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Uc=class extends lo{constructor(){super(new Tn(90,1,.5,500)),this.isPointLightShadow=!0}},Ss=class extends ar{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Ts=class extends co{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Fc=class extends lo{constructor(){super(new Ts(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends ar{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new Fc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var $s=-90,js=1,lr=class extends Jt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Tn($s,js,e,t);s.layers=this.layers,this.add(s);let r=new Tn($s,js,e,t);r.layers=this.layers,this.add(r);let o=new Tn($s,js,e,t);o.layers=this.layers,this.add(o);let a=new Tn($s,js,e,t);a.layers=this.layers,this.add(a);let l=new Tn($s,js,e,t);l.layers=this.layers,this.add(l);let c=new Tn($s,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=x,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Za=class extends Tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",fm=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",dm="[^"+dh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",ph),mm=/(WCOD+)?/.source.replace("WCOD",dm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),_m=new RegExp("^"+pm+mm+gm+xm+"$"),vm=["material","materials","bones","map"],ca=["__proto__","constructor","prototype"],Oc=class{constructor(e,t,n){let s=n||qt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},qt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(fm,"")}static parseTrackName(e){let t=_m.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){nt("PropertyBinding: No target node found for track: "+this.path+".");return}if(ca.includes(n)||ca.includes(t.objectIndex)||ca.includes(s)||ca.includes(r)){st("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){st("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){st("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){st("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){st("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){st("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){st("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;st("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){st("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){st("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};qt.Composite=Oc;qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qt.prototype.GetterByBindingType=[qt.prototype._getValue_direct,qt.prototype._getValue_array,qt.prototype._getValue_arrayElement,qt.prototype._getValue_toArray];qt.prototype.SetterByBindingTypeAndVersioning=[[qt.prototype._setValue_direct,qt.prototype._setValue_direct_setNeedsUpdate,qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_array,qt.prototype._setValue_array_setNeedsUpdate,qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_arrayElement,qt.prototype._setValue_arrayElement_setNeedsUpdate,qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qt.prototype._setValue_fromArray,qt.prototype._setValue_fromArray_setNeedsUpdate,qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var Bc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};var ho=class extends Ra{constructor(e=10,t=10,n=4473924,s=8947848){n=new Se(n),s=new Se(s);let r=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,f=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===r?n:s;x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3,x.toArray(c,f),f+=3}let h=new Bt;h.setAttribute("position",new Ke(l,3)),h.setAttribute("color",new Ke(c,3));let u=new Yr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function mh(i,e,t,n){let s=ym(n);switch(t){case ih:return i*e;case el:return i*e/s.components*s.byteLength;case tl:return i*e/s.components*s.byteLength;case rs:return i*e*2/s.components*s.byteLength;case nl:return i*e*2/s.components*s.byteLength;case sh:return i*e*3/s.components*s.byteLength;case fi:return i*e*4/s.components*s.byteLength;case il:return i*e*4/s.components*s.byteLength;case mo:case go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case rl:case al:return Math.max(i,16)*Math.max(e,8)/4;case sl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case ll:case cl:case ul:case fl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case hl:case vo:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case vl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Rl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Il:case Ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case yo:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ym(i){switch(i){case Dn:case Qc:return{byteLength:1,components:1};case ur:case eh:case Wn:return{byteLength:2,components:1};case Ka:case Qa:return{byteLength:2,components:4};case Vn:case ja:case Hn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?nt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function rd(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Mm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let x=d[f],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}var Sm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Em=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Rm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Im=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,Om=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,a0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,f0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ANISOTROPY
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
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,_0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,v0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
}`,b0=`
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
#endif`,M0=`#if defined( RE_IndirectDiffuse )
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
#endif`,S0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,E0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,R0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,I0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,O0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,z0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,J0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ag=`float getShadowMask() {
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,_g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sg=`uniform sampler2D t2D;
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
}`,Tg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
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
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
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
}`,Rg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ig=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,Og=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,zg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Vg=`#define NORMAL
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
}`,Hg=`#define NORMAL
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
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Zg=`#define TOON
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
}`,Jg=`#define TOON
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
}`,$g=`uniform float size;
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
}`,jg=`uniform vec3 diffuse;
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
}`,Kg=`#include <common>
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
}`,Qg=`uniform vec3 color;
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
}`,e1=`uniform float rotation;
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
}`,t1=`uniform vec3 diffuse;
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
}`,_t={alphahash_fragment:Sm,alphahash_pars_fragment:Tm,alphamap_fragment:wm,alphamap_pars_fragment:Am,alphatest_fragment:Em,alphatest_pars_fragment:Cm,aomap_fragment:Rm,aomap_pars_fragment:Pm,batching_pars_vertex:Im,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Nm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:Om,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:zm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:km,color_fragment:Vm,color_pars_fragment:Hm,color_pars_vertex:Wm,color_vertex:Xm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Zm,displacementmap_vertex:Jm,emissivemap_fragment:$m,emissivemap_pars_fragment:jm,colorspace_fragment:Km,colorspace_pars_fragment:Qm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:o0,fog_fragment:a0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:f0,lights_pars_begin:d0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:_0,lights_physical_fragment:v0,lights_physical_pars_fragment:y0,lights_fragment_begin:b0,lights_fragment_maps:M0,lights_fragment_end:S0,lightprobes_pars_fragment:T0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:E0,logdepthbuf_vertex:C0,map_fragment:R0,map_pars_fragment:P0,map_particle_fragment:I0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:N0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:O0,morphtarget_pars_vertex:B0,morphtarget_vertex:z0,normal_fragment_begin:G0,normal_fragment_maps:k0,normal_pars_fragment:V0,normal_pars_vertex:H0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:Z0,iridescence_pars_fragment:J0,opaque_fragment:$0,packing:j0,premultiplied_alpha_fragment:K0,project_vertex:Q0,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:og,shadowmask_pars_fragment:ag,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:fg,specularmap_pars_fragment:dg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:_g,uv_pars_vertex:vg,uv_vertex:yg,worldpos_vertex:bg,background_vert:Mg,background_frag:Sg,backgroundCube_vert:Tg,backgroundCube_frag:wg,cube_vert:Ag,cube_frag:Eg,depth_vert:Cg,depth_frag:Rg,distance_vert:Pg,distance_frag:Ig,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Ng,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:Og,meshlambert_vert:Bg,meshlambert_frag:zg,meshmatcap_vert:Gg,meshmatcap_frag:kg,meshnormal_vert:Vg,meshnormal_frag:Hg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Zg,meshtoon_frag:Jg,points_vert:$g,points_frag:jg,shadow_vert:Kg,shadow_frag:Qg,sprite_vert:e1,sprite_frag:t1},So=class extends nn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ot(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Es});r.uniforms.tEquirect.value=t;let o=new tt(s,r),a=t.minFilter;return t.minFilter===Rs&&(t.minFilter=Pn),new lr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new lr(1,10,null),this._boxMesh=new tt(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ki||e.mapping===ss?(this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(i,e,t){return new So(i,{minFilter:Rs,generateMipmaps:e,type:Wn,colorSpace:xs,depthBuffer:t})}function gr(i,e,t){return new Gn({name:i,uniforms:e,vertexShader:_t.cube_vert,fragmentShader:t,side:on,blending:Es,depthTest:!1,depthWrite:!1})}function Bf(i){return gr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function zf(i){return gr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var n1=256,Gf=256,i1=512,_h=class{constructor(e){this._cubeMapGenerator=new Ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Nl(6/r),16),n1),a=Math.min(2*o,Gf),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Bl(o,!1,!1),n.texture.minFilter=Pn);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=s1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ki||e.mapping===ss?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Nl(s),Gf),i1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function s1(){return gr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ze={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},Pi={basic:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:_t.meshbasic_vert,fragmentShader:_t.meshbasic_frag},lambert:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:_t.meshlambert_vert,fragmentShader:_t.meshlambert_frag},phong:{uniforms:wn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_t.meshphong_vert,fragmentShader:_t.meshphong_frag},standard:{uniforms:wn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag},toon:{uniforms:wn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Se(0)}}]),vertexShader:_t.meshtoon_vert,fragmentShader:_t.meshtoon_frag},matcap:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:_t.meshmatcap_vert,fragmentShader:_t.meshmatcap_frag},points:{uniforms:wn([ze.points,ze.fog]),vertexShader:_t.points_vert,fragmentShader:_t.points_frag},dashed:{uniforms:wn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_t.linedashed_vert,fragmentShader:_t.linedashed_frag},depth:{uniforms:wn([ze.common,ze.displacementmap]),vertexShader:_t.depth_vert,fragmentShader:_t.depth_frag},normal:{uniforms:wn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:_t.meshnormal_vert,fragmentShader:_t.meshnormal_frag},sprite:{uniforms:wn([ze.sprite,ze.fog]),vertexShader:_t.sprite_vert,fragmentShader:_t.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_t.background_vert,fragmentShader:_t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:_t.backgroundCube_vert,fragmentShader:_t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_t.cube_vert,fragmentShader:_t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_t.equirect_vert,fragmentShader:_t.equirect_frag},distance:{uniforms:wn([ze.common,ze.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_t.distance_vert,fragmentShader:_t.distance_frag},shadow:{uniforms:wn([ze.lights,ze.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:_t.shadow_vert,fragmentShader:_t.shadow_frag}};Pi.physical={uniforms:wn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ht},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:_t.meshphysical_vert,fragmentShader:_t.meshphysical_frag};var Ul={r:0,b:0,g:0},r1=new Lt,od=new ht;od.set(-1,0,0,0,1,0,0,0,1);function o1(i,e,t,n,s,r){let o=new Se(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function x(w){let v=w.isScene===!0?w.background:null;if(v&&v.isTexture){let _=v.mapping;(_===ki||_===ss||_===fo||_===po)&&w.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=m(w):v=e.get(v)}return v}function m(w){let v=w.background,_=f.get(w);_===void 0&&(_={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){_.texture.removeEventListener("dispose",_.onTextureDispose),_.texture=null,_.renderTarget.dispose(),_.renderTarget=null}},f.set(w,_));let S=w.backgroundBlurriness;if(_.texture!==v||_.version!==v.pmremVersion||_.blurriness!==S){let C=v.image;if(!(C&&(v.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;p===null&&(p=new _h(i)),_.renderTarget=p.fromTexture(v,S,_.renderTarget),_.texture!==v&&(_.texture!==null&&_.texture.removeEventListener("dispose",_.onTextureDispose),v.addEventListener("dispose",_.onTextureDispose),_.texture=v),_.version=v.pmremVersion,_.blurriness=S}return _.renderTarget.texture}function g(w){let v=!1,_=x(w);_===null?A(o,a):_&&_.isColor&&(A(_,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function b(w,v){let _=x(v);_&&_.isCubeTexture?(c===void 0&&(c=new tt(new Ot(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Is(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,C,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(v.backgroundRotation)).transpose(),_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(od),c.material.toneMapped=At.getTransfer(_.colorSpace)!==Ft,(h!==_||u!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new tt(new Nt(2,2),new Gn({name:"BackgroundMaterial",uniforms:Is(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=At.getTransfer(_.colorSpace)!==Ft,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||u!==_.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=_,u=_.version,d=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function A(w,v){w.getRGB(Ul,fh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,v,r)}function y(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(w,v=1){o.set(w),a=v,A(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,A(o,a)},render:g,addToRenderList:b,dispose:y}}function a1(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(T,R,E,D,L){let N=!1,B=u(T,D,E,R);r!==B&&(r=B,c(r.object)),N=f(T,D,E,L),N&&p(T,D,E,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,y(T,R,E,D),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function c(T){return i.bindVertexArray(T)}function h(T){return i.deleteVertexArray(T)}function u(T,R,E,D){let L=D.wireframe===!0,N=n[R.id];N===void 0&&(N={},n[R.id]=N);let B=T.isInstancedMesh===!0?T.id:0,k=N[B];k===void 0&&(k={},N[B]=k);let G=k[E.id];G===void 0&&(G={},k[E.id]=G);let W=G[L];return W===void 0&&(W=d(l()),G[L]=W),W}function d(T){let R=[],E=[],D=[];for(let L=0;L<t;L++)R[L]=0,E[L]=0,D[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:E,attributeDivisors:D,object:T,attributes:{},index:null}}function f(T,R,E,D){let L=r.attributes,N=R.attributes,B=0,k=E.getAttributes();for(let G in k)if(k[G].location>=0){let te=L[G],ue=N[G];if(ue===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(ue=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(ue=T.instanceColor)),te===void 0||te.attribute!==ue||ue&&te.data!==ue.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(T,R,E,D){let L={},N=R.attributes,B=0,k=E.getAttributes();for(let G in k)if(k[G].location>=0){let te=N[G];te===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(te=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(te=T.instanceColor));let ue={};ue.attribute=te,te&&te.data&&(ue.data=te.data),L[G]=ue,B++}r.attributes=L,r.attributesNum=B,r.index=D}function x(){let T=r.newAttributes;for(let R=0,E=T.length;R<E;R++)T[R]=0}function m(T){g(T,0)}function g(T,R){let E=r.newAttributes,D=r.enabledAttributes,L=r.attributeDivisors;E[T]=1,D[T]===0&&(i.enableVertexAttribArray(T),D[T]=1),L[T]!==R&&(i.vertexAttribDivisor(T,R),L[T]=R)}function b(){let T=r.newAttributes,R=r.enabledAttributes;for(let E=0,D=R.length;E<D;E++)R[E]!==T[E]&&(i.disableVertexAttribArray(E),R[E]=0)}function A(T,R,E,D,L,N,B){B===!0?i.vertexAttribIPointer(T,R,E,L,N):i.vertexAttribPointer(T,R,E,D,L,N)}function y(T,R,E,D){x();let L=D.attributes,N=E.getAttributes(),B=R.defaultAttributeValues;for(let k in N){let G=N[k];if(G.location>=0){let W=L[k];if(W===void 0&&(k==="instanceMatrix"&&T.instanceMatrix&&(W=T.instanceMatrix),k==="instanceColor"&&T.instanceColor&&(W=T.instanceColor)),W!==void 0){let te=W.normalized,ue=W.itemSize,Ae=e.get(W);if(Ae===void 0)continue;let j=Ae.buffer,fe=Ae.type,Ce=Ae.bytesPerElement,Te=fe===i.INT||fe===i.UNSIGNED_INT||W.gpuType===ja;if(W.isInterleavedBufferAttribute){let he=W.data,je=he.isInterleavedBuffer===!0?he.stride:he.itemSize,ot=W.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ze=0;Ze<G.locationSize;Ze++)g(G.location+Ze,he.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ze=0;Ze<G.locationSize;Ze++)m(G.location+Ze);i.bindBuffer(i.ARRAY_BUFFER,j);for(let Ze=0;Ze<G.locationSize;Ze++)A(G.location+Ze,ue/G.locationSize,fe,te,je*Ce,(ot+ue/G.locationSize*Ze)*Ce,Te)}else{if(W.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)g(G.location+he,W.meshPerAttribute);T.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);i.bindBuffer(i.ARRAY_BUFFER,j);for(let he=0;he<G.locationSize;he++)A(G.location+he,ue/G.locationSize,fe,te,ue*Ce,ue/G.locationSize*he*Ce,Te)}}else if(B!==void 0){let te=B[k];if(te!==void 0)switch(te.length){case 2:i.vertexAttrib2fv(G.location,te);break;case 3:i.vertexAttrib3fv(G.location,te);break;case 4:i.vertexAttrib4fv(G.location,te);break;default:i.vertexAttrib1fv(G.location,te)}}}}b()}function w(){C();for(let T in n){let R=n[T];for(let E in R){let D=R[E];for(let L in D){let N=D[L];for(let B in N)h(N[B].object),delete N[B];delete D[L]}}delete n[T]}}function v(T){if(n[T.id]===void 0)return;let R=n[T.id];for(let E in R){let D=R[E];for(let L in D){let N=D[L];for(let B in N)h(N[B].object),delete N[B];delete D[L]}}delete n[T.id]}function _(T){for(let R in n){let E=n[R];for(let D in E){let L=E[D];if(L[T.id]===void 0)continue;let N=L[T.id];for(let B in N)h(N[B].object),delete N[B];delete L[T.id]}}}function S(T){for(let R in n){let E=n[R],D=T.isInstancedMesh===!0?T.id:0,L=E[D];if(L!==void 0){for(let N in L){let B=L[N];for(let k in B)h(B[k].object),delete B[k];delete L[N]}delete E[D],Object.keys(E).length===0&&delete n[R]}}}function C(){M(),o=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:_,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function l1(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function c1(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==fi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let S=_===Wn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Dn&&_!==Hn&&!S&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(nt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&nt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&nt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:b,maxVaryings:A,maxFragmentUniforms:y,maxSamples:w,samples:v}}function h1(i){let e=this,t=null,n=0,s=!1,r=!1,o=new li,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let b=r?0:n,A=b*4,y=g.clippingState||null;l.value=y,y=h(p,d,A,f);for(let w=0;w!==A;++w)y[w]=t[w];g.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=f+x*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,y=f;A!==x;++A,y+=4)o.copy(u[A]).applyMatrix4(b,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var kf=256,u1=3,f1=20,ad=256,ld=16,d1=3,p1=new F,m1=new Se,mr=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=p1}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(m1));let m=new lr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=x,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(kf,Nl(e))}_fromTexture(e,t){e.mapping===ki||e.mapping===ss?this._setSize(e.image.length===0?kf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),n=Math.log2(e)-u1;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=x1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ld);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-d1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(ad*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function g1(){return gr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ad}u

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
	`)}function x1(){return gr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ld}},`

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
	`)}function _1(){return gr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f1}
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
	`)}function v1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===fo||f===po)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new So(p.height);return x.fromEquirectangularTexture(i,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===fo||f===po,x=f===ki||f===ss;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new mr(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let b=d.image;return p&&b&&b.height>0||x&&b&&l(b)?(n===null&&(n=new mr(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function a(d,f){return f===fo?d.mapping=ki:f===po&&(d.mapping=ss),d}function l(d){let f=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function y1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$n("WebGLRenderer: "+n+" extension not supported."),s}}}function b1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(p=>delete s[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete s[p.id],o.unregister(p);let x=r.get(p);x&&(e.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",a),s[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function h(p){let x=p.attributes;for(let m in x)e.update(x[m],i.ARRAY_BUFFER)}function u(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let b=x!==null?x.count:m.count-1,A=m.count>=65535?Wr:Hr,y=new A(Math.ceil(b/3)*6,1),w=y.array;if(x!==null){let _=x.array;g=x.version;for(let S=0,C=0;S<b;S+=3){let M=_[S+0],T=_[S+1],R=_[S+2];w[C++]=M,w[C++]=T,w[C++]=T,w[C++]=R,w[C++]=R,w[C++]=M}}else{g=m.version;for(let _=0,S=0;_<b;_+=3){let C=_+0,M=_+1,T=_+2;w[S++]=C,w[S++]=M,w[S++]=M,w[S++]=T,w[S++]=T,w[S++]=C}}y.version=g;let v=r.get(p);v&&e.remove(v),r.set(p,y)}function d(p){let x=r.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function M1(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let x=0;for(let m=0;m<f;m++)x+=d[m];t.update(x,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function S1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:st("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function T1(i,e,t){let n=new WeakMap,s=new Wt;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let C=function(){_.dispose(),n.delete(a),a.removeEventListener("dispose",C)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let y=a.attributes.position.count*A,w=1;y>e.maxTextureSize&&(w=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let v=new Float32Array(y*w*4*u),_=new zr(v,y,w,u);_.type=Hn,_.needsUpdate=!0;let S=A*4;for(let M=0;M<u;M++){let T=m[M],R=g[M],E=b[M],D=y*w*4*M;for(let L=0;L<T.count;L++){let N=L*S;f===!0&&(s.fromBufferAttribute(T,L),v[D+N+0]=s.x,v[D+N+1]=s.y,v[D+N+2]=s.z,v[D+N+3]=0),p===!0&&(s.fromBufferAttribute(R,L),v[D+N+4]=s.x,v[D+N+5]=s.y,v[D+N+6]=s.z,v[D+N+7]=0),x===!0&&(s.fromBufferAttribute(E,L),v[D+N+8]=s.x,v[D+N+9]=s.y,v[D+N+10]=s.z,v[D+N+11]=E.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new ae(y,w)},n.set(a,d),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let p=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function w1(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}var A1={[Wc]:"LINEAR_TONE_MAPPING",[Xc]:"REINHARD_TONE_MAPPING",[qc]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[Jc]:"AGX_TONE_MAPPING",[$c]:"NEUTRAL_TONE_MAPPING",[Zc]:"CUSTOM_TONE_MAPPING"};function E1(i,e,t,n,s,r){let o=new nn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Bt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let u=new Ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new tt(h,u),f=new Ts(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,b=null,A=[],y=!1,w=performance.now();this.setSize=function(v,_){o.setSize(v,_),a!==null&&a.setSize(v,_),l!==null&&l.setSize(v,_);for(let S=0;S<A.length;S++){let C=A[S];C.setSize&&C.setSize(v,_)}},this.setEffects=function(v){A=v,y=A.length>0&&A[0].isRenderPass===!0;let _=o.width,S=o.height;A.length>0&&a===null&&(a=new nn(_,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(_,S,{type:Wn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&A.some(M=>M.needsDepthTexture===!0);C!==(o.depthTexture!==null)&&(C===!0&&c===null&&(c=new hi(_,S),r===!0&&(c.format=Ci,c.type=Ps)),o.dispose(),o.depthTexture=C?c:null,o.resolveDepthBuffer=C,o.storeMultisampledDepthBuffer=C);for(let M=0;M<A.length;M++){let T=A[M];T.setSize&&T.setSize(_,S),C&&T.needsDepthTexture===!0&&T.setDepthTexture&&T.setDepthTexture(c)}},this.begin=function(v,_){if(m||v.toneMapping===Kn&&A.length===0)return!1;if(b=_,_!==null){let S=_.width,C=_.height;(o.width!==S||o.height!==C)&&this.setSize(S,C)}return y===!1&&v.setRenderTarget(o),g=v.toneMapping,v.toneMapping=Kn,!0},this.hasRenderPass=function(){return y},this.end=function(v){v.toneMapping=g,m=!0;let _=performance.now(),S=(_-w)/1e3;w=_;let C=o,M=a;for(let T=0;T<A.length;T++){let R=A[T];R.enabled!==!1&&(R.render(v,M,C,S),R.needsSwap!==!1&&(C=M,M=M===a?l:a))}if(p!==v.outputColorSpace||x!==v.toneMapping){p=v.outputColorSpace,x=v.toneMapping,u.defines={},At.getTransfer(p)===Ft&&(u.defines.SRGB_TRANSFER="");let T=A1[x];T&&(u.defines[T]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,v.setRenderTarget(b),v.render(d,f),b=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var cd=new In,hd=new hi(1,1),ud=new Jr(1),fd=new zr,dd=new Ta,pd=new Zr,Vf=[],Hf=[],Wf=new Float32Array(16),Xf=new Float32Array(9),qf=new Float32Array(4);function xr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Vf[s];if(r===void 0&&(r=new Float32Array(s),Vf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Gl(i,e){let t=Hf[e];t===void 0&&(t=new Int32Array(e),Hf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function P1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function I1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function L1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;qf.set(n),i.uniformMatrix2fv(this.addr,!1,qf),mn(t,n)}}function D1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Xf.set(n),i.uniformMatrix3fv(this.addr,!1,Xf),mn(t,n)}}function N1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,n))return;Wf.set(n),i.uniformMatrix4fv(this.addr,!1,Wf),mn(t,n)}}function U1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function F1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function O1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function B1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function z1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function k1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function V1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function kl(i){return i.version===0&&(i.compareFunction=ah,i.needsUpdate=!0),i}function H1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=kl(hd):r=cd,t.setTexture2D(e||r,s)}function W1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dd,s)}function X1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=kl(ud):r=pd,t.setTextureCube(e||r,s)}function q1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fd,s)}function Y1(i){switch(i){case 5126:return C1;case 35664:return R1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return z1;case 36294:return G1;case 36295:return k1;case 36296:return V1;case 35678:case 36198:case 36298:case 36306:case 35682:return H1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function Z1(i,e){i.uniform1fv(this.addr,e)}function J1(i,e){let t=xr(e,this.size,2);i.uniform2fv(this.addr,t)}function $1(i,e){let t=xr(e,this.size,3);i.uniform3fv(this.addr,t)}function j1(i,e){let t=xr(e,this.size,4);i.uniform4fv(this.addr,t)}function K1(i,e){let t=xr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q1(i,e){let t=xr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ex(i,e){let t=xr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tx(i,e){i.uniform1iv(this.addr,e)}function nx(i,e){i.uniform2iv(this.addr,e)}function ix(i,e){i.uniform3iv(this.addr,e)}function sx(i,e){i.uniform4iv(this.addr,e)}function rx(i,e){i.uniform1uiv(this.addr,e)}function ox(i,e){i.uniform2uiv(this.addr,e)}function ax(i,e){i.uniform3uiv(this.addr,e)}function lx(i,e){i.uniform4uiv(this.addr,e)}function cx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=kl(hd):o=cd;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function hx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dd,r[o])}function ux(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=kl(ud):o=pd;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function fx(i,e,t){let n=this.cache,s=e.length,r=Gl(t,s);pn(n,r)||(i.uniform1iv(this.addr,r),mn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fd,r[o])}function dx(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return j1;case 35674:return K1;case 35675:return Q1;case 35676:return ex;case 5124:case 35670:return tx;case 35667:case 35671:return nx;case 35668:case 35672:return ix;case 35669:case 35673:return sx;case 5125:return rx;case 36294:return ox;case 36295:return ax;case 36296:return lx;case 35678:case 36198:case 36298:case 36306:case 35682:return cx;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return ux;case 36289:case 36303:case 36311:case 36292:return fx}}var vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y1(t.type)}},yh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dx(t.type)}},bh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Yf(i,e){i.seq.push(e),i.map[e.id]=e}function px(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),o=gh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yf(t,c===void 0?new vh(a,i,e):new yh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new bh(a),Yf(t,u)),t=u}}}var pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);px(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mx=37297,gx=0;function xx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Jf=new ht;function _x(i){At._getMatrix(Jf,At.workingColorSpace,i);let e=`mat3( ${Jf.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Or:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return nt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function $f(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+xx(i.getShaderSource(e),a)}else return r}function vx(i,e){let t=_x(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yx={[Wc]:"Linear",[Xc]:"Reinhard",[qc]:"Cineon",[Yc]:"ACESFilmic",[Jc]:"AgX",[$c]:"Neutral",[Zc]:"Custom"};function bx(i,e){let t=yx[e];return t===void 0?(nt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new F;function Mx(){At.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Mo).join(`
`)}function Tx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Mo(i){return i!==""}function jf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ax=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(Ax,Ex)}function Ex(i,e){let t=_t[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Qf(i){return i.replace(Cx,Rx)}function Rx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ed(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Px={[As]:"SHADOWMAP_TYPE_PCF",[cr]:"SHADOWMAP_TYPE_VSM"};function Ix(i){return Px[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lx={[ss]:"ENVMAP_MODE_REFRACTION"};function Dx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nx={[Ja]:"ENVMAP_BLENDING_MULTIPLY",[pf]:"ENVMAP_BLENDING_MIX",[mf]:"ENVMAP_BLENDING_ADD"};function Ux(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nx[i.combine]||"ENVMAP_BLENDING_NONE"}function Fx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ix(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Dx(t),u=Ux(t),d=Sx(t),f=Tx(r),p=s.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Mo).join(`
`),m.length>0&&(m+=`
`)):(x=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Mo).join(`
`),m=[ed(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?_t.tonemapping_pars_fragment:"",t.toneMapping!==Kn?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",_t.colorspace_pars_fragment,vx("linearToOutputTexel",t.outputColorSpace),Mx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Mo).join(`
`)),o=Mh(o),o=jf(o,t),o=Kf(o,t),a=Mh(a),a=jf(a,t),a=Kf(a,t),o=Qf(o),a=Qf(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let b=g+x+o,A=g+m+a,y=Zf(s,s.VERTEX_SHADER,b),w=Zf(s,s.FRAGMENT_SHADER,A);s.attachShader(p,y),s.attachShader(p,w),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function v(M){if(i.debug.checkShaderErrors){let T=s.getProgramInfoLog(p)||"",R=s.getShaderInfoLog(y)||"",E=s.getShaderInfoLog(w)||"",D=T.trim(),L=R.trim(),N=E.trim(),B=!0,k=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,y,w);else{let G=$f(s,y,"vertex"),W=$f(s,w,"fragment");st("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+D+`
`+G+`
`+W)}else D!==""?nt("WebGLProgram: Program Info Log:",D):(L===""||N==="")&&(k=!1);k&&(M.diagnostics={runnable:B,programLog:D,vertexShader:{log:L,prefix:x},fragmentShader:{log:N,prefix:m}})}s.deleteShader(y),s.deleteShader(w),_=new pr(s,p),S=wx(s,p)}let _;this.getUniforms=function(){return _===void 0&&v(this),_};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(p,mx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=w,this}var Ox=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Th(e),t.set(e,n)),n}},Th=class{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}};function Bx(i){return i===rs||i===vo||i===yo}function zx(i,e,t,n,s,r){let o=new Gr,a=new Sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,S,C,M,T,R){let E=M.fog,D=T.geometry,L=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?M.environment:null,N=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=e.get(_.envMap||L,N),k=d[_.type],G=n.precision;_.precision!==null&&(G=n.getMaxPrecision(_.precision),G!==_.precision&&nt("WebGLProgram.getParameters:",_.precision,"not supported, using",G,"instead."));let W=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,te=W!==void 0?W.length:0,ue=0;D.morphAttributes.position!==void 0&&(ue=1),D.morphAttributes.normal!==void 0&&(ue=2),D.morphAttributes.color!==void 0&&(ue=3);let Ae,j,fe,Ce;if(k){let Be=Pi[k];Ae=Be.vertexShader,j=Be.fragmentShader}else{Ae=_.vertexShader,j=_.fragmentShader;let Be=a.getVertexShaderStage(_),gt=a.getFragmentShaderStage(_);a.update(_,Be,gt),fe=Be.id,Ce=gt.id}let Te=i.getRenderTarget(),he=i.state.buffers.depth.getReversed(),je=T.isInstancedMesh===!0,ot=T.isBatchedMesh===!0,Ze=!!_.map,lt=!!_.matcap,Mt=!!B,ce=Mt&&B.isPMREMTexture===!0,Me=!!_.aoMap,ye=!!_.lightMap,ke=!!_.bumpMap&&_.wireframe===!1,Re=!!_.normalMap,ct=!!_.displacementMap,Ye=!!_.emissiveMap,pt=!!_.metalnessMap,yt=!!_.roughnessMap,Ct=_.anisotropy>0,V=_.clearcoat>0,tn=_.diffuseRoughness>0,Y=_.dispersion>0,ne=_.retroreflectivity>0,X=_.iridescence>0,ge=_.sheen>0,xe=_.transmission>0,Fe=Ct&&!!_.anisotropyMap,U=V&&!!_.clearcoatMap,P=V&&!!_.clearcoatNormalMap,Z=V&&!!_.clearcoatRoughnessMap,de=tn&&!!_.diffuseRoughnessMap,le=X&&!!_.iridescenceMap,we=X&&!!_.iridescenceThicknessMap,Ie=ge&&!!_.sheenColorMap,se=ge&&!!_.sheenRoughnessMap,oe=!!_.specularMap,Ee=!!_.specularColorMap,We=!!_.specularIntensityMap,z=xe&&!!_.transmissionMap,ie=xe&&!!_.thicknessMap,pe=!!_.gradientMap,be=!!_.alphaMap,Ue=_.alphaTest>0,Oe=!!_.alphaHash,rt=!!_.extensions,me=Kn;_.toneMapped&&(Te===null||Te.isXRRenderTarget===!0)&&(me=i.toneMapping);let mt=ce?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,$e={shaderID:k,shaderType:_.type,shaderName:_.name,vertexShader:Ae,fragmentShader:j,defines:_.defines,customVertexShaderID:fe,customFragmentShaderID:Ce,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:G,batching:ot,batchingColor:ot&&T._colorsTexture!==null,instancing:je,instancingColor:je&&T.instanceColor!==null,instancingMorph:je&&T.morphTexture!==null,outputColorSpace:Te===null?i.outputColorSpace:Te.isXRRenderTarget===!0?Te.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ze,matcap:lt,envMap:Mt,envMapMode:Mt&&B.mapping,envMapPMREM:ce,envMapMaxLod:ce?mt.length-1:null,envMapSize:ce?mt[0].width:null,aoMap:Me,lightMap:ye,bumpMap:ke,normalMap:Re,displacementMap:ct,emissiveMap:Ye,normalMapObjectSpace:Re&&_.normalMapType===_f,normalMapTangentSpace:Re&&_.normalMapType===fr,packedNormalMap:Re&&_.normalMapType===fr&&Bx(_.normalMap.format),metalnessMap:pt,roughnessMap:yt,anisotropy:Ct,anisotropyMap:Fe,clearcoat:V,clearcoatMap:U,clearcoatNormalMap:P,clearcoatRoughnessMap:Z,diffuseRoughness:tn,diffuseRoughnessMap:de,dispersion:Y,retroreflection:ne,iridescence:X,iridescenceMap:le,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Ie,sheenRoughnessMap:se,specularMap:oe,specularColorMap:Ee,specularIntensityMap:We,transmission:xe,transmissionMap:z,thicknessMap:ie,gradientMap:pe,opaque:_.transparent===!1&&_.blending===hr&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:Ue,alphaHash:Oe,combine:_.combine,mapUv:Ze&&f(_.map.channel),aoMapUv:Me&&f(_.aoMap.channel),lightMapUv:ye&&f(_.lightMap.channel),bumpMapUv:ke&&f(_.bumpMap.channel),normalMapUv:Re&&f(_.normalMap.channel),displacementMapUv:ct&&f(_.displacementMap.channel),emissiveMapUv:Ye&&f(_.emissiveMap.channel),metalnessMapUv:pt&&f(_.metalnessMap.channel),roughnessMapUv:yt&&f(_.roughnessMap.channel),anisotropyMapUv:Fe&&f(_.anisotropyMap.channel),clearcoatMapUv:U&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:P&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:de&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:le&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:we&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:se&&f(_.sheenRoughnessMap.channel),specularMapUv:oe&&f(_.specularMap.channel),specularColorMapUv:Ee&&f(_.specularColorMap.channel),specularIntensityMapUv:We&&f(_.specularIntensityMap.channel),transmissionMapUv:z&&f(_.transmissionMap.channel),thicknessMapUv:ie&&f(_.thicknessMap.channel),alphaMapUv:be&&f(_.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Re||Ct),vertexNormals:!!D.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!D.attributes.uv&&(Ze||be),fog:!!E,useFog:_.fog===!0,fogExp2:!!E&&E.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||D.attributes.normal===void 0&&Re===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:he,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ue,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:R.filter(Be=>Be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:Ze&&_.map.isVideoTexture===!0&&At.getTransfer(_.map.colorSpace)===Ft,decodeVideoTextureEmissive:Ye&&_.emissiveMap.isVideoTexture===!0&&At.getTransfer(_.emissiveMap.colorSpace)===Ft,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zt,flipSided:_.side===on,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:rt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&_.extensions.multiDraw===!0||ot)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return $e.vertexUv1s=l.has(1),$e.vertexUv2s=l.has(2),$e.vertexUv3s=l.has(3),l.clear(),$e}function x(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let C in _.defines)S.push(C),S.push(_.defines[C]);return _.isRawShaderMaterial===!1&&(m(S,_),g(S,_)),S.push(_.customProgramCacheKey),S.join()}function m(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapPMREM),_.push(S.envMapMaxLod),_.push(S.envMapSize),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.diffuseRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.numSunLights),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numSunLightShadows),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbeGrids),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function g(_,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function b(_){let S=d[_.type],C;if(S){let M=Pi[S];C=Uf.clone(M.uniforms)}else C=_.uniforms;return C}function A(_,S){let C=h.get(S);return C!==void 0?++C.usedTimes:(C=new Fx(i,S,_,s),c.push(C),h.set(S,C)),C}function y(_){if(--_.usedTimes===0){let S=c.indexOf(_);c[S]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function v(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:b,acquireProgram:A,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:v}}function Gx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function kx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function td(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function nd(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,p,x,m,g){let b=i[e];return b===void 0?(b={id:d.id,object:d,geometry:f,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},i[e]=b):(b.id=d.id,b.object=d,b.geometry=f,b.material=p,b.materialVariant=o(d),b.groupOrder=x,b.renderOrder=d.renderOrder,b.z=m,b.group=g),e++,b}function l(d,f,p,x,m,g,b){b.reversedDepth===!0&&(m=-m);let A=a(d,f,p,x,m,g);p.transmission>0?n.push(A):p.transparent===!0?s.push(A):t.push(A)}function c(d,f,p,x,m,g){let b=a(d,f,p,x,m,g);p.transmission>0?n.unshift(b):p.transparent===!0?s.unshift(b):t.unshift(b)}function h(d,f){t.length>1&&t.sort(d||kx),n.length>1&&n.sort(f||td),s.length>1&&s.sort(f||td)}function u(){for(let d=e,f=i.length;d<f;d++){let p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Vx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new nd,i.set(n,[o])):s>=r.length?(o=new nd,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Se};break;case"SpotLight":t={position:new F,direction:new F,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Se,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":t={color:new Se,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Wx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xx=0;function qx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yx(i){let e=new Hx,t=Wx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new Lt,o=new Lt;function a(c){let h=0,u=0,d=0,f=0,p=0,x=0,m=0,g=0,b=0,A=0,y=0,w=0,v=0,_=0,S=0,C=0;c.sort(qx);for(let T=0,R=c.length;T<R;T++){let E=c[T],D=E.color,L=E.intensity,N=E.distance,B=null;if(E.shadow&&E.shadow.map&&(E.shadow.map.texture.format===rs?B=E.shadow.map.texture:B=E.shadow.map.depthTexture||E.shadow.map.texture),E.isAmbientLight)h+=D.r*L,u+=D.g*L,d+=D.b*L;else if(E.isSunLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[p]=W,n.sunShadowMap[p]=B;let te=G.getViewportCount();for(let ue=0;ue<te;ue++)n.sunShadowMatrix[x+ue]=G.getMatrix(ue),n.sunShadowCascade[x+ue]=G._cascadeData[ue];x+=te,p++}n.sun[f]=k,f++}else if(E.isDirectionalLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.directionalShadow[m]=W,n.directionalShadowMap[m]=B,n.directionalShadowMatrix[m]=E.shadow.matrix,w++}n.directional[m]=k,m++}else if(E.isSpotLight){let k=e.get(E);k.position.setFromMatrixPosition(E.matrixWorld),k.color.copy(D).multiplyScalar(L),k.distance=N,k.coneCos=Math.cos(E.angle),k.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),k.decay=E.decay,n.spot[b]=k;let G=E.shadow;if(E.map&&(n.spotLightMap[S]=E.map,S++,G.updateMatrices(E),E.castShadow&&C++),n.spotLightMatrix[b]=G.matrix,E.castShadow){let W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,n.spotShadow[b]=W,n.spotShadowMap[b]=B,_++}b++}else if(E.isRectAreaLight){let k=e.get(E);k.color.copy(D).multiplyScalar(L),k.halfWidth.set(E.width*.5,0,0),k.halfHeight.set(0,E.height*.5,0),n.rectArea[A]=k,A++}else if(E.isPointLight){let k=e.get(E);if(k.color.copy(E.color).multiplyScalar(E.intensity),k.distance=E.distance,k.decay=E.decay,E.castShadow){let G=E.shadow,W=t.get(E);W.shadowIntensity=G.intensity,W.shadowBias=G.bias,W.shadowNormalBias=G.normalBias,W.shadowRadius=G.radius,W.shadowMapSize=G.mapSize,W.shadowCameraNear=G.camera.near,W.shadowCameraFar=G.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=B,n.pointShadowMatrix[g]=E.shadow.matrix,v++}n.point[g]=k,g++}else if(E.isHemisphereLight){let k=e.get(E);k.skyColor.copy(E.color).multiplyScalar(L),k.groundColor.copy(E.groundColor).multiplyScalar(L),n.hemi[y]=k,y++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ze.LTC_FLOAT_1,n.rectAreaLTC2=ze.LTC_FLOAT_2):(n.rectAreaLTC1=ze.LTC_HALF_1,n.rectAreaLTC2=ze.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let M=n.hash;(M.sunLength!==f||M.directionalLength!==m||M.pointLength!==g||M.spotLength!==b||M.rectAreaLength!==A||M.hemiLength!==y||M.numSunShadows!==p||M.numDirectionalShadows!==w||M.numPointShadows!==v||M.numSpotShadows!==_||M.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=m,n.spot.length=b,n.rectArea.length=A,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+S-C,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=C,M.sunLength=f,M.directionalLength=m,M.pointLength=g,M.spotLength=b,M.rectAreaLength=A,M.hemiLength=y,M.numSunShadows=p,M.numDirectionalShadows=w,M.numPointShadows=v,M.numSpotShadows=_,M.numSpotMaps=S,n.version=Xx++)}function l(c,h){let u=0,d=0,f=0,p=0,x=0,m=0,g=h.matrixWorldInverse;for(let b=0,A=c.length;b<A;b++){let y=c[b];if(y.isSunLight){let w=n.sun[u];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),d++}else if(y.isSpotLight){let w=n.spot[p];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let w=n.rectArea[x];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),x++}else if(y.isPointLight){let w=n.point[f];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function id(i){let e=new Yx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Zx(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new id(i),e.set(s,[a])):r>=o.length?(a=new id(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,jx=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],Kx=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],sd=new Lt,bo=new F,xh=new F;function Qx(i,e,t){let n=new Qi,s=new ae,r=new ae,o=new Wt,a=new Fa,l=new Oa,c={},h=t.maxTextureSize,u={[is]:on,[on]:is,[zt]:zt},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:Jx,fragmentShader:$x}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new Rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new tt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let g=this.type;this.render=function(v,_,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;this.type===Zu&&(nt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let C=i.getRenderTarget(),M=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Es),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let E=g!==this.type;E&&_.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(L=>L.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,L=v.length;D<L;D++){let N=v[D],B=N.shadow;if(B===void 0){nt("WebGLShadowMap:",N,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let k=B.getFrameExtents();s.multiply(k),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,B.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=G,B.map===null||E===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===cr){if(N.isPointLight){nt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new nn(s.x,s.y,{format:rs,type:Wn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),B.map.texture.name=N.name+".shadowMap",B.map.depthTexture=new hi(s.x,s.y,Hn),B.map.depthTexture.name=N.name+".shadowMapDepth",B.map.depthTexture.format=Mi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht}else N.isPointLight?(B.map=new So(s.x),B.map.depthTexture=new Jr(s.x,Vn)):(B.map=new nn(s.x,s.y),B.map.depthTexture=new hi(s.x,s.y,Vn)),B.map.depthTexture.name=N.name+".shadowMap",B.map.depthTexture.format=Mi,this.type===As?(B.map.depthTexture.compareFunction=G?oh:rh,B.map.depthTexture.minFilter=Pn,B.map.depthTexture.magFilter=Pn):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ht,B.map.depthTexture.magFilter=Ht);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let W=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();N.isPointLight!==!0&&B.updateMatrices(N,S);let te=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:S.layers;for(let ue=0;ue<W;ue++){let Ae=B.getCamera(ue);if(N.isPointLight){let j=B.camera,fe=B.matrix,Ce=N.distance||j.far;Ce!==j.far&&(j.far=Ce,j.updateProjectionMatrix()),bo.setFromMatrixPosition(N.matrixWorld),j.position.copy(bo),xh.copy(j.position),xh.add(jx[ue]),j.up.copy(Kx[ue]),j.lookAt(xh),j.updateMatrixWorld(),fe.makeTranslation(-bo.x,-bo.y,-bo.z),sd.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),B._frustum.setFromProjectionMatrix(sd,j.coordinateSystem,j.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ue),i.clear();else{ue===0&&(i.setRenderTarget(B.map),i.clear());let j=B.getViewport(ue);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),R.viewport(o)}n=B.getFrustum(ue),y(_,S,Ae,N,te,this.type)}B.isPointLightShadow!==!0&&this.type===cr&&b(B,S),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(C,M,T)};function b(v,_){let S=e.update(x);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,f.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),v.mapPass===null?v.mapPass=new nn(s.x,s.y,{format:rs,type:Wn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),d.uniforms.shadow_pass.value=v.map.depthTexture,d.uniforms.resolution.value.set(v.map.width,v.map.height),d.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(_,null,S,d,x,null),f.uniforms.shadow_pass.value=v.mapPass.texture,f.uniforms.resolution.value.set(v.map.width,v.map.height),f.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(_,null,S,f,x,null)}function A(v,_,S,C){let M=null,T=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)M=T;else if(M=S.isPointLight===!0?l:a,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let R=M.uuid,E=_.uuid,D=c[R];D===void 0&&(D={},c[R]=D);let L=D[E];L===void 0&&(L=M.clone(),D[E]=L,_.addEventListener("dispose",w)),M=L}if(M.visible=_.visible,M.wireframe=_.wireframe,C===cr?M.side=_.shadowSide!==null?_.shadowSide:_.side:M.side=_.shadowSide!==null?_.shadowSide:u[_.side],M.alphaMap=_.alphaMap,M.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,M.map=_.map,M.clipShadows=_.clipShadows,M.clippingPlanes=_.clippingPlanes,M.clipIntersection=_.clipIntersection,M.displacementMap=_.displacementMap,M.displacementScale=_.displacementScale,M.displacementBias=_.displacementBias,M.wireframeLinewidth=_.wireframeLinewidth,M.linewidth=_.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=i.properties.get(M);R.light=S}return M}function y(v,_,S,C,M,T){if(v.visible===!1)return;if(v.layers.test(M)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&T===cr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let D=e.update(v),L=v.material;if(Array.isArray(L)){let N=D.groups;for(let B=0,k=N.length;B<k;B++){let G=N[B],W=L[G.materialIndex];if(W&&W.visible){let te=A(v,W,C,T);v.onBeforeShadow(i,v,_,S,D,te,G),i.renderBufferDirect(S,null,D,te,v,G),v.onAfterShadow(i,v,_,S,D,te,G)}}}else if(L.visible){let N=A(v,L,C,T);v.onBeforeShadow(i,v,_,S,D,N,null),i.renderBufferDirect(S,null,D,N,v,null),v.onAfterShadow(i,v,_,S,D,N,null)}}let E=v.children;for(let D=0,L=E.length;D<L;D++)y(E[D],_,S,C,M,T)}function w(v){v.target.removeEventListener("dispose",w);for(let S in c){let C=c[S],M=v.target.uuid;M in C&&(C[M].dispose(),delete C[M])}}}function e_(i,e){function t(){let z=!1,ie=new Wt,pe=null,be=new Wt(0,0,0,0);return{setMask:function(Ue){pe!==Ue&&!z&&(i.colorMask(Ue,Ue,Ue,Ue),pe=Ue)},setLocked:function(Ue){z=Ue},setClear:function(Ue,Oe,rt,me,mt){mt===!0&&(Ue*=me,Oe*=me,rt*=me),ie.set(Ue,Oe,rt,me),be.equals(ie)===!1&&(i.clearColor(Ue,Oe,rt,me),be.copy(ie))},reset:function(){z=!1,pe=null,be.set(-1,0,0,0)}}}function n(){let z=!1,ie=!1,pe=null,be=null,Ue=null;return{setReversed:function(Oe){if(ie!==Oe){let rt=e.get("EXT_clip_control");Oe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ie=Oe;let me=Ue;Ue=null,this.setClear(me)}},getReversed:function(){return ie},setTest:function(Oe){Oe?he(i.DEPTH_TEST):je(i.DEPTH_TEST)},setMask:function(Oe){pe!==Oe&&!z&&(i.depthMask(Oe),pe=Oe)},setFunc:function(Oe){if(ie&&(Oe=Rf[Oe]),be!==Oe){switch(Oe){case fa:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case Qs:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}be=Oe}},setLocked:function(Oe){z=Oe},setClear:function(Oe){Ue!==Oe&&(Ue=Oe,ie&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){z=!1,pe=null,be=null,Ue=null,ie=!1}}}function s(){let z=!1,ie=null,pe=null,be=null,Ue=null,Oe=null,rt=null,me=null,mt=null;return{setTest:function($e){z||($e?he(i.STENCIL_TEST):je(i.STENCIL_TEST))},setMask:function($e){ie!==$e&&!z&&(i.stencilMask($e),ie=$e)},setFunc:function($e,Be,gt){(pe!==$e||be!==Be||Ue!==gt)&&(i.stencilFunc($e,Be,gt),pe=$e,be=Be,Ue=gt)},setOp:function($e,Be,gt){(Oe!==$e||rt!==Be||me!==gt)&&(i.stencilOp($e,Be,gt),Oe=$e,rt=Be,me=gt)},setLocked:function($e){z=$e},setClear:function($e){mt!==$e&&(i.clearStencil($e),mt=$e)},reset:function(){z=!1,ie=null,pe=null,be=null,Ue=null,Oe=null,rt=null,me=null,mt=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,A=null,y=null,w=null,v=null,_=null,S=new Se(0,0,0),C=0,M=!1,T=null,R=null,E=null,D=null,L=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,k=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(G)[1]),B=k>=1):G.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),B=k>=2);let W=null,te={},ue=i.getParameter(i.SCISSOR_BOX),Ae=i.getParameter(i.VIEWPORT),j=new Wt().fromArray(ue),fe=new Wt().fromArray(Ae);function Ce(z,ie,pe,be){let Ue=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(z,Oe),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let rt=0;rt<pe;rt++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,be,0,i.RGBA,i.UNSIGNED_BYTE,Ue):i.texImage2D(ie+rt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ue);return Oe}let Te={};Te[i.TEXTURE_2D]=Ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Te[i.TEXTURE_CUBE_MAP]=Ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Te[i.TEXTURE_2D_ARRAY]=Ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Te[i.TEXTURE_3D]=Ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(i.DEPTH_TEST),o.setFunc(Qs),Re(!1),ct(zc),he(i.CULL_FACE),ye(Es);function he(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function je(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function ot(z,ie){return z===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===ie&&d[i.READ_FRAMEBUFFER]===ie?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ie),d[i.DRAW_FRAMEBUFFER]=ie,d[i.READ_FRAMEBUFFER]=ie,!0):d[z]===ie?!1:(i.bindFramebuffer(z,ie),d[z]=ie,!0)}function Ze(z){return z===i.FRAMEBUFFER&&(z=i.DRAW_FRAMEBUFFER),d[z]||null}function lt(z,ie){let pe=p,be=!1;if(z){pe=f.get(ie),pe===void 0&&(pe=[],f.set(ie,pe));let Ue=z.textures;if(pe.length!==Ue.length||pe[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,rt=Ue.length;Oe<rt;Oe++)pe[Oe]=i.COLOR_ATTACHMENT0+Oe;pe.length=Ue.length,be=!0}}else pe[0]!==i.BACK&&(pe[0]=i.BACK,be=!0);be&&i.drawBuffers(pe)}function Mt(z){return x!==z?(i.useProgram(z),x=z,!0):!1}let ce={[Cs]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};ce[Ku]=i.MIN,ce[Qu]=i.MAX;let Me={[ef]:i.ZERO,[tf]:i.ONE,[nf]:i.SRC_COLOR,[Vc]:i.SRC_ALPHA,[cf]:i.SRC_ALPHA_SATURATE,[af]:i.DST_COLOR,[rf]:i.DST_ALPHA,[sf]:i.ONE_MINUS_SRC_COLOR,[Hc]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[of]:i.ONE_MINUS_DST_ALPHA,[hf]:i.CONSTANT_COLOR,[uf]:i.ONE_MINUS_CONSTANT_COLOR,[ff]:i.CONSTANT_ALPHA,[df]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(z,ie,pe,be,Ue,Oe,rt,me,mt,$e){if(z===Es){m===!0&&(je(i.BLEND),m=!1);return}if(m===!1&&(he(i.BLEND),m=!0),z!==Ju){if(z!==g||$e!==M){if((b!==Cs||w!==Cs)&&(i.blendEquation(i.FUNC_ADD),b=Cs,w=Cs),$e)switch(z){case hr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFunc(i.ONE,i.ONE);break;case Gc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case kc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:st("WebGLState: Invalid blending: ",z);break}else switch(z){case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case uo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gc:st("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case kc:st("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:st("WebGLState: Invalid blending: ",z);break}A=null,y=null,v=null,_=null,S.set(0,0,0),C=0,g=z,M=$e}return}Ue=Ue||ie,Oe=Oe||pe,rt=rt||be,(ie!==b||Ue!==w)&&(i.blendEquationSeparate(ce[ie],ce[Ue]),b=ie,w=Ue),(pe!==A||be!==y||Oe!==v||rt!==_)&&(i.blendFuncSeparate(Me[pe],Me[be],Me[Oe],Me[rt]),A=pe,y=be,v=Oe,_=rt),(me.equals(S)===!1||mt!==C)&&(i.blendColor(me.r,me.g,me.b,mt),S.copy(me),C=mt),g=z,M=!1}function ke(z,ie){z.side===zt?je(i.CULL_FACE):he(i.CULL_FACE);let pe=z.side===on;ie&&(pe=!pe),Re(pe),z.blending===hr&&z.transparent===!1?ye(Es):ye(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),r.setMask(z.colorWrite);let be=z.stencilWrite;a.setTest(be),be&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(i.SAMPLE_ALPHA_TO_COVERAGE):je(i.SAMPLE_ALPHA_TO_COVERAGE)}function Re(z){T!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),T=z)}function ct(z){z!==qu?(he(i.CULL_FACE),z!==R&&(z===zc?i.cullFace(i.BACK):z===Yu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):je(i.CULL_FACE),R=z}function Ye(z){z!==E&&(B&&i.lineWidth(z),E=z)}function pt(z,ie,pe){z?(he(i.POLYGON_OFFSET_FILL),(D!==ie||L!==pe)&&(D=ie,L=pe,o.getReversed()&&(ie=-ie,pe=-pe),i.polygonOffset(ie,pe))):je(i.POLYGON_OFFSET_FILL)}function yt(z){z?he(i.SCISSOR_TEST):je(i.SCISSOR_TEST)}function Ct(z){z===void 0&&(z=i.TEXTURE0+N-1),W!==z&&(i.activeTexture(z),W=z)}function V(z,ie,pe){pe===void 0&&(W===null?pe=i.TEXTURE0+N-1:pe=W);let be=te[pe];be===void 0&&(be={type:void 0,texture:void 0},te[pe]=be),(be.type!==z||be.texture!==ie)&&(W!==pe&&(i.activeTexture(pe),W=pe),i.bindTexture(z,ie||Te[z]),be.type=z,be.texture=ie)}function tn(){let z=te[W];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Y(){try{i.compressedTexImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function X(){try{i.texSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function ge(){try{i.texSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function U(){try{i.texStorage2D(...arguments)}catch(z){st("WebGLState:",z)}}function P(){try{i.texStorage3D(...arguments)}catch(z){st("WebGLState:",z)}}function Z(){try{i.texImage2D(...arguments)}catch(z){st("WebGLState:",z)}}function de(){try{i.texImage3D(...arguments)}catch(z){st("WebGLState:",z)}}function le(z){return u[z]!==void 0?u[z]:i.getParameter(z)}function we(z,ie){u[z]!==ie&&(i.pixelStorei(z,ie),u[z]=ie)}function Ie(z){j.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function se(z){fe.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),fe.copy(z))}function oe(z,ie){let pe=c.get(ie);pe===void 0&&(pe=new WeakMap,c.set(ie,pe));let be=pe.get(z);be===void 0&&(be=i.getUniformBlockIndex(ie,z.name),i.uniformBlockBinding(ie,be,be),pe.set(z,be))}function Ee(z,ie,pe){let Ue=c.get(ie).get(z);l[Ue]!==pe&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ue,pe),l[Ue]=pe)}function We(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},W=null,te={},d={},l={},f=new WeakMap,p=[],x=null,m=!1,g=null,b=null,A=null,y=null,w=null,v=null,_=null,S=new Se(0,0,0),C=0,M=!1,T=null,R=null,E=null,D=null,L=null,j.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:je,bindFramebuffer:ot,getBoundFramebuffer:Ze,drawBuffers:lt,useProgram:Mt,setBlending:ye,setMaterial:ke,setFlipSided:Re,setCullFace:ct,setLineWidth:Ye,setPolygonOffset:pt,setScissorTest:yt,activeTexture:Ct,bindTexture:V,unbindTexture:tn,compressedTexImage2D:Y,compressedTexImage3D:ne,texImage2D:Z,texImage3D:de,pixelStorei:we,getParameter:le,updateUBOMapping:oe,uniformBlockBinding:Ee,texStorage2D:U,texStorage3D:P,texSubImage2D:X,texSubImage3D:ge,compressedTexSubImage2D:xe,compressedTexSubImage3D:Fe,scissor:Ie,viewport:se,reset:We}}function t_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,x=new FinalizationRegistry(U=>p.delete(U)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,P){return m?new OffscreenCanvas(U,P):Br("canvas")}function b(U,P,Z){let de=1,le=Fe(U);if((le.width>Z||le.height>Z)&&(de=Z/Math.max(le.width,le.height)),de<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let we=Math.floor(de*le.width),Ie=Math.floor(de*le.height);d===void 0&&(d=g(we,Ie));let se=P?g(we,Ie):d;return se.width=we,se.height=Ie,se.getContext("2d").drawImage(U,0,0,we,Ie),nt("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+we+"x"+Ie+")."),se}else return"data"in U&&nt("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function A(U){return U.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:U.generateMipmaps}function y(U){i.generateMipmap(U)}function w(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(U,P,Z,de,le,we=!1){if(U!==null){if(i[U]!==void 0)return i[U];nt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Ie;de&&(Ie=e.get("EXT_texture_norm16"),Ie||nt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let se=P;if(P===i.RED&&(Z===i.FLOAT&&(se=i.R32F),Z===i.HALF_FLOAT&&(se=i.R16F),Z===i.UNSIGNED_BYTE&&(se=i.R8),Z===i.UNSIGNED_SHORT&&Ie&&(se=Ie.R16_EXT),Z===i.SHORT&&Ie&&(se=Ie.R16_SNORM_EXT)),P===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.R8UI),Z===i.UNSIGNED_SHORT&&(se=i.R16UI),Z===i.UNSIGNED_INT&&(se=i.R32UI),Z===i.BYTE&&(se=i.R8I),Z===i.SHORT&&(se=i.R16I),Z===i.INT&&(se=i.R32I)),P===i.RG&&(Z===i.FLOAT&&(se=i.RG32F),Z===i.HALF_FLOAT&&(se=i.RG16F),Z===i.UNSIGNED_BYTE&&(se=i.RG8),Z===i.UNSIGNED_SHORT&&Ie&&(se=Ie.RG16_EXT),Z===i.SHORT&&Ie&&(se=Ie.RG16_SNORM_EXT)),P===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RG8UI),Z===i.UNSIGNED_SHORT&&(se=i.RG16UI),Z===i.UNSIGNED_INT&&(se=i.RG32UI),Z===i.BYTE&&(se=i.RG8I),Z===i.SHORT&&(se=i.RG16I),Z===i.INT&&(se=i.RG32I)),P===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGB16UI),Z===i.UNSIGNED_INT&&(se=i.RGB32UI),Z===i.BYTE&&(se=i.RGB8I),Z===i.SHORT&&(se=i.RGB16I),Z===i.INT&&(se=i.RGB32I)),P===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(se=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(se=i.RGBA16UI),Z===i.UNSIGNED_INT&&(se=i.RGBA32UI),Z===i.BYTE&&(se=i.RGBA8I),Z===i.SHORT&&(se=i.RGBA16I),Z===i.INT&&(se=i.RGBA32I)),P===i.RGB&&(Z===i.UNSIGNED_SHORT&&Ie&&(se=Ie.RGB16_EXT),Z===i.SHORT&&Ie&&(se=Ie.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(se=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(se=i.R11F_G11F_B10F)),P===i.RGBA){let oe=we?Or:At.getTransfer(le);Z===i.FLOAT&&(se=i.RGBA32F),Z===i.HALF_FLOAT&&(se=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(se=oe===Ft?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Ie&&(se=Ie.RGBA16_EXT),Z===i.SHORT&&Ie&&(se=Ie.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(se=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(se=i.RGB5_A1)}return(se===i.R16F||se===i.R32F||se===i.RG16F||se===i.RG32F||se===i.RGBA16F||se===i.RGBA32F)&&e.get("EXT_color_buffer_float"),se}function _(U,P){let Z;return U?P===null||P===Vn||P===Ps?Z=i.DEPTH24_STENCIL8:P===Hn?Z=i.DEPTH32F_STENCIL8:P===ur&&(Z=i.DEPTH24_STENCIL8,nt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Vn||P===Ps?Z=i.DEPTH_COMPONENT24:P===Hn?Z=i.DEPTH_COMPONENT32F:P===ur&&(Z=i.DEPTH_COMPONENT16),Z}function S(U,P){return A(U)===!0||U.isFramebufferTexture&&U.minFilter!==Ht&&U.minFilter!==Pn?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function C(U){let P=new WeakRef(U);n.get(U).__ref=P,p.add(P),x.register(U,P,P)}function M(U){let P=n.get(U).__ref;P!==void 0&&(p.delete(P),x.unregister(P))}function T(U){E(U.target)}function R(U){D(U.target)}function E(U){U.removeEventListener("dispose",T),M(U),N(U),U.isVideoTexture&&h.delete(U),U.isHTMLTexture&&u.delete(U)}function D(U){U.removeEventListener("dispose",R),M(U),k(U)}function L(){for(let U of p){let P=U.deref();P!==void 0&&(P.isRenderTarget===!0?D(P):E(P))}p.clear(),u.clear()}function N(U){let P=n.get(U);if(P.__webglInit===void 0)return;let Z=U.source,de=f.get(Z);if(de){let le=de[P.__cacheKey];le.usedTimes--,le.usedTimes===0&&B(U),Object.keys(de).length===0&&f.delete(Z)}n.remove(U)}function B(U){let P=n.get(U);i.deleteTexture(P.__webglTexture);let Z=U.source,de=f.get(Z);delete de[P.__cacheKey],o.memory.textures--}function k(U){let P=n.get(U);P.__depthDisposeCallback&&P.__depthDisposeCallback();let Z=U.depthTexture;if(Z&&Z.renderTarget===U&&E(Z),U.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(P.__webglFramebuffer[le]))for(let we=0;we<P.__webglFramebuffer[le].length;we++)i.deleteFramebuffer(P.__webglFramebuffer[le][we]);else i.deleteFramebuffer(P.__webglFramebuffer[le]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[le])}else{if(Array.isArray(P.__webglFramebuffer))for(let le=0;le<P.__webglFramebuffer.length;le++)i.deleteFramebuffer(P.__webglFramebuffer[le]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let le=0;le<P.__webglColorRenderbuffer.length;le++)P.__webglColorRenderbuffer[le]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[le]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let de=U.textures;for(let le=0,we=de.length;le<we;le++){let Ie=n.get(de[le]);Ie.__webglTexture&&(i.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(de[le])}n.remove(U)}let G=0;function W(){G=0}function te(){return G}function ue(U){G=U}function Ae(){let U=G;return U>=s.maxTextures&&nt("WebGLTextures: Trying to use "+(U+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,U}function j(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.mipmapsAutoUpdate),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function fe(U,P){let Z=n.get(U);if(U.isVideoTexture&&ge(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&Z.__version!==U.version){let de=U.image;if(de===null)nt("WebGLRenderer: Texture marked for update but no image data found.");else if(de.complete===!1)nt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(Z,U,P);return}}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+P)}function Ce(U,P){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ye(Z,U,P);return}else U.isExternalTexture&&(Z.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+P)}function Te(U,P){let Z=n.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&Z.__version!==U.version){ye(Z,U,P);return}t.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+P)}function he(U,P){let Z=n.get(U);if(U.version>0&&Z.__version!==U.version){ke(Z,U,P);return}t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+P)}let je={[Ln]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[va]:i.MIRRORED_REPEAT},ot={[Ht]:i.NEAREST,[$a]:i.NEAREST_MIPMAP_NEAREST,[Kc]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[gf]:i.LINEAR_MIPMAP_NEAREST,[Rs]:i.LINEAR_MIPMAP_LINEAR},Ze={[yf]:i.NEVER,[ah]:i.ALWAYS,[bf]:i.LESS,[rh]:i.LEQUAL,[Mf]:i.EQUAL,[oh]:i.GEQUAL,[Sf]:i.GREATER,[Tf]:i.NOTEQUAL};function lt(U,P){let Z=P.magFilter,de=P.minFilter;if(P.type===Hn&&P.format!==Mi&&P.format!==Ci&&e.has("OES_texture_float_linear")===!1&&((Z!==Ht||de!==Ht&&de!==$a)&&$n("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Ht,de=de!==Ht&&de!==Pn&&P.mipmaps.length>0?$a:Ht),i.texParameteri(U,i.TEXTURE_WRAP_S,je[P.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,je[P.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,je[P.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,ot[Z]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,ot[de]),P.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,Ze[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Ht||P.minFilter!==Kc&&P.minFilter!==Rs||P.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let le=e.get("EXT_texture_filter_anisotropic");i.texParameterf(U,le.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,s.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Mt(U,P){let Z=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",T),C(P));let de=P.source,le=f.get(de);le===void 0&&(le={},f.set(de,le));let we=j(P);if(we!==U.__cacheKey){le[we]===void 0&&(le[we]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),le[we].usedTimes++;let Ie=le[U.__cacheKey];Ie!==void 0&&(le[U.__cacheKey].usedTimes--,Ie.usedTimes===0&&B(P)),U.__cacheKey=we,U.__webglTexture=le[we].texture}return Z}function ce(U,P,Z){return Math.floor(Math.floor(U/Z)/P)}function Me(U,P,Z,de){let we=U.updateRanges;if(we.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,Z,de,P.data);else{we.sort((We,z)=>We.start-z.start);let Ie=0;for(let We=1;We<we.length;We++){let z=we[Ie],ie=we[We],pe=z.start+z.count,be=ce(ie.start,P.width,4),Ue=ce(z.start,P.width,4);ie.start<=pe+1&&be===Ue&&ce(ie.start+ie.count-1,P.width,4)===be?z.count=Math.max(z.count,ie.start+ie.count-z.start):(++Ie,we[Ie]=ie)}we.length=Ie+1;let se=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let We=0,z=we.length;We<z;We++){let ie=we[We],pe=Math.floor(ie.start/4),be=Math.ceil(ie.count/4),Ue=pe%P.width,Oe=Math.floor(pe/P.width),rt=be,me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Ue,Oe,rt,me,Z,de,P.data)}U.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,se),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ee)}}function ye(U,P,Z){let de=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(de=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(de=i.TEXTURE_3D);let le=Mt(U,P),we=P.source;t.bindTexture(de,U.__webglTexture,i.TEXTURE0+Z);let Ie=n.get(we);if(we.version!==Ie.__version||le===!0){if(t.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&P.image instanceof ImageBitmap)===!1){let me=At.getPrimaries(At.workingColorSpace),mt=P.colorSpace===Vi?null:At.getPrimaries(P.colorSpace),$e=P.colorSpace===Vi||me===mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment);let oe=b(P.image,!1,s.maxTextureSize);oe=xe(P,oe);let Ee=r.convert(P.format,P.colorSpace),We=r.convert(P.type),z=v(P.internalFormat,Ee,We,P.normalized,P.colorSpace,P.isVideoTexture);lt(de,P);let ie,pe=P.mipmaps,be=P.isVideoTexture!==!0,Ue=Ie.__version===void 0||le===!0,Oe=we.dataReady,rt=S(P,oe);if(P.isDepthTexture)z=_(P.format===Ci,P.type),Ue&&(be?t.texStorage2D(i.TEXTURE_2D,1,z,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,z,oe.width,oe.height,0,Ee,We,null));else if(P.isDataTexture)if(pe.length>0){be&&Ue&&t.texStorage2D(i.TEXTURE_2D,rt,z,pe[0].width,pe[0].height);for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,We,ie.data):t.texImage2D(i.TEXTURE_2D,me,z,ie.width,ie.height,0,Ee,We,ie.data);P.generateMipmaps=!1}else be?(Ue&&t.texStorage2D(i.TEXTURE_2D,rt,z,oe.width,oe.height),Oe&&Me(P,oe,Ee,We)):t.texImage2D(i.TEXTURE_2D,0,z,oe.width,oe.height,0,Ee,We,oe.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){be&&Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,pe[0].width,pe[0].height,oe.depth);for(let me=0,mt=pe.length;me<mt;me++)if(ie=pe[me],P.format!==fi)if(Ee!==null)if(be){if(Oe)if(P.layerUpdates.size>0){let $e=mh(ie.width,ie.height,P.format,P.type);for(let Be of P.layerUpdates){let gt=ie.data.subarray(Be*$e/ie.data.BYTES_PER_ELEMENT,(Be+1)*$e/ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,Be,ie.width,ie.height,1,Ee,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,oe.depth,Ee,ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,me,z,ie.width,ie.height,oe.depth,0,ie.data,0,0);else nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,me,0,0,0,ie.width,ie.height,oe.depth,Ee,We,ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,me,z,ie.width,ie.height,oe.depth,0,Ee,We,ie.data);P.layerUpdates.size>0&&P.clearLayerUpdates()}else{be&&Ue&&t.texStorage2D(i.TEXTURE_2D,rt,z,pe[0].width,pe[0].height);for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],P.format!==fi?Ee!==null?be?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,ie.data):t.compressedTexImage2D(i.TEXTURE_2D,me,z,ie.width,ie.height,0,ie.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,ie.width,ie.height,Ee,We,ie.data):t.texImage2D(i.TEXTURE_2D,me,z,ie.width,ie.height,0,Ee,We,ie.data)}else if(P.isDataArrayTexture)if(be){if(Ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,z,oe.width,oe.height,oe.depth),Oe)if(P.layerUpdates.size>0){let me=mh(oe.width,oe.height,P.format,P.type);for(let mt of P.layerUpdates){let $e=oe.data.subarray(mt*me/oe.data.BYTES_PER_ELEMENT,(mt+1)*me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,oe.width,oe.height,1,Ee,We,$e)}P.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ee,We,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,z,oe.width,oe.height,oe.depth,0,Ee,We,oe.data);else if(P.isData3DTexture)be?(Ue&&t.texStorage3D(i.TEXTURE_3D,rt,z,oe.width,oe.height,oe.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ee,We,oe.data)):t.texImage3D(i.TEXTURE_3D,0,z,oe.width,oe.height,oe.depth,0,Ee,We,oe.data);else if(P.isFramebufferTexture){if(Ue)if(be)t.texStorage2D(i.TEXTURE_2D,rt,z,oe.width,oe.height);else{let me=oe.width,mt=oe.height;for(let $e=0;$e<rt;$e++)t.texImage2D(i.TEXTURE_2D,$e,z,me,mt,0,Ee,We,null),me>>=1,mt>>=1}}else if(P.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let me=i.canvas;if(me.getAttribute("content")!=="drawable"&&me.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==me){me.appendChild(oe),u.add(P),me.onpaint=gt=>{let an=gt.changedElements;for(let ni of u)an.includes(ni.image)&&(ni.needsUpdate=!0)},me.requestPaint();return}let mt;try{mt=me.getElementImageDefaultSize(oe)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;me.requestPaint();return}let $e=Math.ceil(mt.width),Be=Math.ceil(mt.height);if($e===0||Be===0)return;(Ue||U.__width!==$e||U.__height!==Be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,$e,Be,0,i.RGBA,i.UNSIGNED_BYTE,null),U.__width=$e,U.__height=Be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:$e,height:Be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(pe.length>0){if(be&&Ue){let me=Fe(pe[0]);t.texStorage2D(i.TEXTURE_2D,rt,z,me.width,me.height)}for(let me=0,mt=pe.length;me<mt;me++)ie=pe[me],be?Oe&&t.texSubImage2D(i.TEXTURE_2D,me,0,0,Ee,We,ie):t.texImage2D(i.TEXTURE_2D,me,z,Ee,We,ie);P.generateMipmaps=!1}else if(be){if(Ue){let me=Fe(oe);t.texStorage2D(i.TEXTURE_2D,rt,z,me.width,me.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ee,We,oe)}else t.texImage2D(i.TEXTURE_2D,0,z,Ee,We,oe);A(P)&&P.mipmapsAutoUpdate===!0&&y(de),Ie.__version=we.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ke(U,P,Z){if(P.image.length!==6)return;let de=Mt(U,P),le=P.source;t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+Z);let we=n.get(le);if(le.version!==we.__version||de===!0){t.activeTexture(i.TEXTURE0+Z);let Ie=At.getPrimaries(At.workingColorSpace),se=P.colorSpace===Vi?null:At.getPrimaries(P.colorSpace),oe=P.colorSpace===Vi||Ie===se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ee=P.isCompressedTexture||P.image[0].isCompressedTexture,We=P.image[0]&&P.image[0].isDataTexture,z=[];for(let Be=0;Be<6;Be++)!Ee&&!We?z[Be]=b(P.image[Be],!0,s.maxCubemapSize):z[Be]=We?P.image[Be].image:P.image[Be],z[Be]=xe(P,z[Be]);let ie=z[0],pe=r.convert(P.format,P.colorSpace),be=r.convert(P.type),Ue=v(P.internalFormat,pe,be,P.normalized,P.colorSpace),Oe=P.isVideoTexture!==!0,rt=we.__version===void 0||de===!0,me=le.dataReady,mt=S(P,ie);lt(i.TEXTURE_CUBE_MAP,P);let $e;if(P.isDepthTexture){if(Ue=_(P.format===Ci,P.type),rt)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ue,ie.width,ie.height);else for(let Be=0;Be<6;Be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,ie.width,ie.height,0,pe,be,null)}else if(Ee){Oe&&rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ue,ie.width,ie.height);for(let Be=0;Be<6;Be++){$e=z[Be].mipmaps;for(let gt=0;gt<$e.length;gt++){let an=$e[gt];P.format!==fi?pe!==null?Oe?me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,an.width,an.height,pe,an.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ue,an.width,an.height,0,an.data):nt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,an.width,an.height,pe,be,an.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ue,an.width,an.height,0,pe,be,an.data)}}}else{if($e=P.mipmaps,Oe&&rt){$e.length>0&&mt++;let Be=Fe(z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,mt,Ue,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(We){Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,z[Be].width,z[Be].height,pe,be,z[Be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,z[Be].width,z[Be].height,0,pe,be,z[Be].data);for(let gt=0;gt<$e.length;gt++){let ni=$e[gt].image[Be].image;Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,ni.width,ni.height,pe,be,ni.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ue,ni.width,ni.height,0,pe,be,ni.data)}}else{Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,pe,be,z[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ue,pe,be,z[Be]);for(let gt=0;gt<$e.length;gt++){let an=$e[gt];Oe?me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,pe,be,an.image[Be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ue,pe,be,an.image[Be])}}}A(P)&&P.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),we.__version=le.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Re(U,P,Z,de,le,we){let Ie=r.convert(Z.format,Z.colorSpace),se=r.convert(Z.type),oe=v(Z.internalFormat,Ie,se,Z.normalized,Z.colorSpace),Ee=n.get(P),We=n.get(Z);if(We.__renderTarget=P,!Ee.__hasExternalTextures){let z=Math.max(1,P.width>>we),ie=Math.max(1,P.height>>we);le===i.TEXTURE_3D||le===i.TEXTURE_2D_ARRAY?t.texImage3D(le,we,oe,z,ie,P.depth,0,Ie,se,null):t.texImage2D(le,we,oe,z,ie,0,Ie,se,null)}t.bindFramebuffer(i.FRAMEBUFFER,U),X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,le,We.__webglTexture,0,ne(P)):(le===i.TEXTURE_2D||le>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,de,le,We.__webglTexture,we),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ct(U,P,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,U),P.depthBuffer){let de=P.depthTexture,le=de&&de.isDepthTexture?de.type:null,we=_(P.stencilBuffer,le),Ie=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;X(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(P),we,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(P),we,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,we,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,U)}else{let de=P.textures;for(let le=0;le<de.length;le++){let we=de[le],Ie=r.convert(we.format,we.colorSpace),se=r.convert(we.type),oe=v(we.internalFormat,Ie,se,we.normalized,we.colorSpace);X(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(P),oe,P.width,P.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(P),oe,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,oe,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ye(U,P,Z){let de=P.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(P.depthTexture);le.__renderTarget=P;let we=de?P.depthTexture.image[0]:P.depthTexture.image;(!le.__webglTexture||we.width!==P.width||we.height!==P.height)&&(we.width=P.width,we.height=P.height,P.depthTexture.needsUpdate=!0),de?he(P.depthTexture,0):fe(P.depthTexture,0);let Ie=le.__webglTexture,se=ne(P),oe=de?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,Ee=P.depthTexture.format===Ci?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(P.depthTexture.format===Mi)X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Ie,0);else if(P.depthTexture.format===Ci)X(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ee,oe,Ie,0,se):i.framebufferTexture2D(i.FRAMEBUFFER,Ee,oe,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pt(U){let P=n.get(U),Z=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let de=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),de){let le=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,de.removeEventListener("dispose",le)};de.addEventListener("dispose",le),P.__depthDisposeCallback=le}P.__boundDepthTexture=de}if(U.depthTexture&&!P.__autoAllocateDepthBuffer)if(Z)for(let de=0;de<6;de++)Ye(P.__webglFramebuffer[de],U,de);else U.texture.mipmaps.length>0?Ye(P.__webglFramebuffer[0],U,0):Ye(P.__webglFramebuffer,U,0);else if(Z){P.__webglDepthbuffer=[];for(let de=0;de<6;de++)if(t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[de]),P.__webglDepthbuffer[de]===void 0)P.__webglDepthbuffer[de]=i.createRenderbuffer(),ct(P.__webglDepthbuffer[de],U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=P.__webglDepthbuffer[de];i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}}else if(U.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ct(P.__webglDepthbuffer,U,!1);else{let le=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,we=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,we),i.framebufferRenderbuffer(i.FRAMEBUFFER,le,i.RENDERBUFFER,we)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function yt(U,P,Z){let de=n.get(U);P!==void 0&&Re(de.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&pt(U)}function Ct(U){let P=U.texture,Z=n.get(U),de=n.get(P);U.addEventListener("dispose",R),C(U);let le=U.textures,we=U.isWebGLCubeRenderTarget===!0,Ie=le.length>1;if(Ie||(de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture()),de.__version=P.version,o.memory.textures++),we){Z.__webglFramebuffer=[];for(let se=0;se<6;se++)if(P.mipmaps.length>0){Z.__webglFramebuffer[se]=[];for(let oe=0;oe<P.mipmaps.length;oe++)Z.__webglFramebuffer[se][oe]=i.createFramebuffer()}else Z.__webglFramebuffer[se]=i.createFramebuffer()}else{if(P.mipmaps.length>0){Z.__webglFramebuffer=[];for(let se=0;se<P.mipmaps.length;se++)Z.__webglFramebuffer[se]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let se=0,oe=le.length;se<oe;se++){let Ee=n.get(le[se]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=i.createTexture(),o.memory.textures++)}if(U.samples>0&&X(U)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let se=0;se<le.length;se++){let oe=le[se];Z.__webglColorRenderbuffer[se]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[se]);let Ee=r.convert(oe.format,oe.colorSpace),We=r.convert(oe.type),z=v(oe.internalFormat,Ee,We,oe.normalized,oe.colorSpace,U.isXRRenderTarget===!0),ie=ne(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,ie,z,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,Z.__webglColorRenderbuffer[se])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),ct(Z.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(we){t.bindTexture(i.TEXTURE_CUBE_MAP,de.__webglTexture),lt(i.TEXTURE_CUBE_MAP,P);for(let se=0;se<6;se++)if(P.mipmaps.length>0)for(let oe=0;oe<P.mipmaps.length;oe++)Re(Z.__webglFramebuffer[se][oe],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,oe);else Re(Z.__webglFramebuffer[se],U,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);A(P)?y(i.TEXTURE_CUBE_MAP):P.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}else if(Ie){for(let se=0,oe=le.length;se<oe;se++){let Ee=le[se],We=n.get(Ee),z=i.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(z=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(z,We.__webglTexture),lt(z,Ee),Re(Z.__webglFramebuffer,U,Ee,i.COLOR_ATTACHMENT0+se,z,0),A(Ee)&&y(z)}t.unbindTexture()}else{let se=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(se=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,de.__webglTexture),lt(se,P),P.mipmaps.length>0)for(let oe=0;oe<P.mipmaps.length;oe++)Re(Z.__webglFramebuffer[oe],U,P,i.COLOR_ATTACHMENT0,se,oe);else Re(Z.__webglFramebuffer,U,P,i.COLOR_ATTACHMENT0,se,0);A(P)?y(se):P.mipmaps.length>0&&i.texParameteri(se,i.TEXTURE_MAX_LEVEL,P.mipmaps.length-1),t.unbindTexture()}U.depthBuffer&&pt(U)}function V(U){let P=U.textures;for(let Z=0,de=P.length;Z<de;Z++){let le=P[Z];if(A(le)&&le.mipmapsAutoUpdate===!0){let we=w(U),Ie=n.get(le).__webglTexture;t.bindTexture(we,Ie),y(we),t.unbindTexture()}}}let tn=[];function Y(U){if(U.samples>0){if(X(U)===!1){let P=U.textures,Z=U.width,de=U.height,le=i.COLOR_BUFFER_BIT,we=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=n.get(U),se=P.length>1;if(se)for(let Ee=0;Ee<P.length;Ee++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),U.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ee=0;Ee<P.length;Ee++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=i.STENCIL_BUFFER_BIT)),se){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let We=n.get(P[Ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,We,0)}i.blitFramebuffer(0,0,Z,de,0,0,Z,de,le,i.NEAREST),l===!0&&(tn.length=0,tn.push(i.COLOR_ATTACHMENT0+Ee),U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&tn.push(we),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),se)for(let Ee=0;Ee<P.length;Ee++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ee]);let We=n.get(P[Ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ee,i.TEXTURE_2D,We,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.storeMultisampledDepthBuffer===!1&&l){let P=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function ne(U){return Math.min(s.maxSamples,U.samples)}function X(U){let P=n.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ge(U){let P=o.render.frame;h.get(U)!==P&&(h.set(U,P),U.update())}function xe(U,P){let Z=U.colorSpace,de=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||Z!==xs&&Z!==Vi&&(At.getTransfer(Z)===Ft?(de!==fi||le!==Dn)&&nt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):st("WebGLTextures: Unsupported texture color space:",Z)),P}function Fe(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=W,this.getTextureUnits=te,this.setTextureUnits=ue,this.setTexture2D=fe,this.setTexture2DArray=Ce,this.setTexture3D=Te,this.setTextureCube=he,this.rebindTextures=yt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=Y,this.setupDepthRenderbuffer=pt,this.setupFrameBufferTexture=Re,this.useMultisampledRTT=X,this.dispose=L}function n_(i,e){function t(n,s=Vi){let r,o=At.getTransfer(s);if(n===Dn)return i.UNSIGNED_BYTE;if(n===Ka)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Qc)return i.BYTE;if(n===eh)return i.SHORT;if(n===ur)return i.UNSIGNED_SHORT;if(n===ja)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===Hn)return i.FLOAT;if(n===Wn)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===fi)return i.RGBA;if(n===Mi)return i.DEPTH_COMPONENT;if(n===Ci)return i.DEPTH_STENCIL;if(n===el)return i.RED;if(n===tl)return i.RED_INTEGER;if(n===rs)return i.RG;if(n===nl)return i.RG_INTEGER;if(n===il)return i.RGBA_INTEGER;if(n===mo||n===go||n===xo||n===_o)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===mo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_o)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sl||n===rl||n===ol||n===al)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===vo||n===dl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ll||n===cl)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ul)return r.COMPRESSED_R11_EAC;if(n===fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===vo)return r.COMPRESSED_RG11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===pl||n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===bl||n===Ml||n===Sl||n===Tl||n===wl||n===Al||n===El)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===pl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ml)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===gl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===_l)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ml)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wl)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Rl||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Il||n===Ll||n===yo||n===Dl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var i_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,s_=`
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

}`,wh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $r(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gn({vertexShader:i_,fragmentShader:s_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Nt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ah=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,x=typeof XRWebGLBinding<"u",m=new wh,g={},b=t.getContextAttributes(),A=null,y=null,w=[],v=[],_=new ae,S=null,C=null,M=new Tn;M.viewport=new Wt;let T=new Tn;T.viewport=new Wt;let R=[M,T],E=new Za,D=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let fe=w[j];return fe===void 0&&(fe=new ir,w[j]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(j){let fe=w[j];return fe===void 0&&(fe=new ir,w[j]=fe),fe.getGripSpace()},this.getHand=function(j){let fe=w[j];return fe===void 0&&(fe=new ir,w[j]=fe),fe.getHandSpace()};function N(j){let fe=v.indexOf(j.inputSource);if(fe===-1)return;let Ce=w[fe];Ce!==void 0&&(Ce.update(j.inputSource,j.frame,c||o),Ce.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",k);for(let j=0;j<w.length;j++){let fe=v[j];fe!==null&&(v[j]=null,w[j].disconnect(fe))}D=null,L=null,m.reset();for(let j in g)delete g[j];if(e.setRenderTarget(A),f=null,d=null,u=null,s=null,y=null,Ae.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(_.width,_.height,!1),C!==null){let j=C.camera;j.fov=C.fov,j.zoom=C.zoom,j.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&nt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&x&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(_),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ce=null,Te=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ce=b.stencil?Ci:Mi,Te=b.stencil?Ps:Vn);let je={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(je),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new nn(d.textureWidth,d.textureHeight,{format:fi,type:Dn,depthTexture:new hi(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,Ce),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ce={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new nn(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Dn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ae.setContext(s),Ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(j){for(let fe=0;fe<j.removed.length;fe++){let Ce=j.removed[fe],Te=v.indexOf(Ce);Te>=0&&(v[Te]=null,w[Te].disconnect(Ce))}for(let fe=0;fe<j.added.length;fe++){let Ce=j.added[fe],Te=v.indexOf(Ce);if(Te===-1){for(let je=0;je<w.length;je++)if(je>=v.length){v.push(Ce),Te=je;break}else if(v[je]===null){v[je]=Ce,Te=je;break}if(Te===-1)break}let he=w[Te];he&&he.connect(Ce)}}function G(j,fe){fe===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(fe.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let fe=j.near,Ce=j.far;m.texture!==null&&(m.depthNear>0&&(fe=m.depthNear),m.depthFar>0&&(Ce=m.depthFar)),E.near=T.near=M.near=fe,E.far=T.far=M.far=Ce,(D!==E.near||L!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,L=E.far),E.layers.mask=j.layers.mask|6,M.layers.mask=E.layers.mask&-5,T.layers.mask=E.layers.mask&-3;let Te=j.parent,he=E.cameras;G(E,Te);for(let je=0;je<he.length;je++)G(he[je],Te);E.projectionMatrix.copy(M.projectionMatrix),E.projectionMatrixInverse.copy(M.projectionMatrixInverse),C===null&&j.isPerspectiveCamera&&(C={camera:j,fov:j.fov,zoom:j.zoom}),W(j,E,Te)};function W(j,fe,Ce){Ce===null?j.matrix.copy(fe.matrixWorld):(j.matrix.copy(Ce.matrixWorld),j.matrix.invert(),j.matrix.multiply(fe.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(fe.projectionMatrix),j.projectionMatrixInverse.copy(fe.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=ba*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(j){return g[j]};let te=null;function ue(j,fe){if(h=fe.getViewerPose(c||o),p=fe,h!==null){let Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Te=!1;Ce.length!==E.cameras.length&&(E.cameras.length=0,Te=!0);for(let Ze=0;Ze<Ce.length;Ze++){let lt=Ce[Ze],Mt=null;if(f!==null)Mt=f.getViewport(lt);else{let Me=u.getViewSubImage(d,lt);Mt=Me.viewport,Ze===0&&(e.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),e.setRenderTarget(y))}let ce=R[Ze];ce===void 0&&(ce=new Tn,ce.layers.enable(Ze),ce.viewport=new Wt,R[Ze]=ce),ce.matrix.fromArray(lt.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(lt.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),Ze===0&&(E.matrix.copy(ce.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Te===!0&&E.cameras.push(ce)}let he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){u=n.getBinding();let Ze=u.getDepthInformation(Ce[0]);Ze&&Ze.isValid&&Ze.texture&&m.init(Ze,s.renderState)}if(he&&he.includes("camera-access")&&x){e.state.unbindTexture(),u=n.getBinding();for(let Ze=0;Ze<Ce.length;Ze++){let lt=Ce[Ze].camera;if(lt){let Mt=g[lt];Mt||(Mt=new $r,g[lt]=Mt);let ce=u.getCameraImage(lt);Mt.sourceTexture=ce}}}}for(let Ce=0;Ce<w.length;Ce++){let Te=v[Ce],he=w[Ce];Te!==null&&he!==void 0&&he.update(Te,fe,c||o)}te&&te(j,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),p=null}let Ae=new rd;Ae.setAnimationLoop(ue),this.setAnimationLoop=function(j){te=j},this.dispose=function(){}}},r_=new Lt,md=new ht;md.set(-1,0,0,0,1,0,0,0,1);function o_(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,fh(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,b,A,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),x(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,b,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===on&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===on&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let b=e.get(g),A=b.envMap,y=b.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(md),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,b,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*b,m.scale.value=A*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,b){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===on&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let b=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,e,t,n){let s={},r={};function o(b,A){let y=A.program;n.uniformBlockBinding(b,y,s[b.id])}function a(b,A){let y=s[b.id];y===void 0&&(p(b),y=l(b),s[b.id]=y,b.addEventListener("dispose",m));let w=A.program;n.updateUBOMapping(b,w);let v=e.render.frame;r[b.id]!==v&&(c(b),r[b.id]=v)}function l(b){let A=i.createBuffer(),y=b.__size,w=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,y,w),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(b){let A=s[b.id],y=b.uniforms,w=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let v=0,_=y.length;v<_;v++){let S=y[v];if(Array.isArray(S))for(let C=0,M=S.length;C<M;C++)h(S[C],v,C,w);else h(S,v,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,A,y,w){if(d(b,A,y,w)===!0){let v=b.__offset,_=b.value;if(Array.isArray(_)){let S=0;for(let C=0;C<_.length;C++){let M=_[C],T=x(M,!0);u(M,b.__data,S),S+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,b.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,b.__data)}}function u(b,A,y){typeof b=="number"||typeof b=="boolean"?A[y]=b:b.isMatrix3?(A[y]=b.elements[0],A[y+1]=b.elements[1],A[y+2]=b.elements[2],A[y+3]=0,A[y+4]=b.elements[3],A[y+5]=b.elements[4],A[y+6]=b.elements[5],A[y+7]=0,A[y+8]=b.elements[6],A[y+9]=b.elements[7],A[y+10]=b.elements[8],A[y+11]=0):ArrayBuffer.isView(b)?A.set(b.subarray(0,A.length-y),y):b.toArray(A,y)}function d(b,A,y,w){let v=b.value,_=A+"_"+y;if(Array.isArray(v)){w[_]===void 0&&(w[_]=[]);let S=w[_],C=!1;for(let M=0;M<v.length;M++)f(v[M],S,M)===!0&&(C=!0);return C}return f(v,w,_)}function f(b,A,y){if(A[y]===void 0)return typeof b=="number"||typeof b=="boolean"?A[y]=b:ArrayBuffer.isView(b)?A[y]=b.slice():A[y]=b.clone(),!0;{let w=A[y];if(typeof b=="number"||typeof b=="boolean"){if(w!==b)return A[y]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(w.equals(b)===!1)return w.copy(b),!0}}return!1}function p(b){let A=b.uniforms,y=0,w=16;for(let _=0,S=A.length;_<S;_++){let C=Array.isArray(A[_])?A[_]:[A[_]];for(let M=0,T=C.length;M<T;M++){let R=C[M],E=Array.isArray(R.value)?R.value:[R.value],D=Array.isArray(A[_])||Array.isArray(R.value),L=y;for(let B=0,k=E.length;B<k;B++){let G=E[B],W=x(G,D),te=y%w,ue=te%W.boundary,Ae=te+ue;y+=ue,Ae!==0&&w-Ae<W.storage&&(y+=w-Ae),B===0&&(L=y),y+=W.storage}let N=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new N((y-L)/Float32Array.BYTES_PER_ELEMENT),R.__offset=L}}let v=y%w;return v>0&&(y+=w-v),b.__size=y,b.__cache={},this}function x(b,A){let y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=16,y.storage=48):b.isMatrix4?(y.boundary=16,y.storage=64):b.isTexture?nt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(y.boundary=16,y.storage=b.byteLength):nt("WebGLRenderer: Unsupported uniform value type.",b),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(b){let A=b.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let b in s)i.deleteBuffer(s[b]);s={},r={}}return{bind:o,update:a,dispose:g}}var l_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function c_(){return Ri===null&&(Ri=new _s(l_,16,16,rs,Wn),Ri.name="DFG_LUT",Ri.minFilter=Pn,Ri.magFilter=Pn,Ri.wrapS=yi,Ri.wrapT=yi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var zl=class{constructor(e={}){let{canvas:t=Af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Dn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=f,m=new Set([il,nl,tl]),g=new Set([Dn,Vn,ur,Ps,Ka,Qa]),b=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,v=null,_=[],S=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Kn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,T=!1,R=null,E=null,D=null,L=null;this._outputColorSpace=Ut;let N=0,B=0,k=null,G=-1,W=null,te=new Wt,ue=new Wt,Ae=null,j=new Se(0),fe=0,Ce=t.width,Te=t.height,he=1,je=null,ot=null,Ze=new Wt(0,0,Ce,Te),lt=new Wt(0,0,Ce,Te),Mt=!1,ce=new Qi,Me=new wa,ye=!1,ke=!1,Re=new Lt,ct=new F,Ye=new Wt,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},yt=!1;function Ct(){return k===null?he:1}let V=n;function tn(I,H){return t.getContext(I,H)}let Y,ne,X,ge,xe,Fe,U,P,Z,de,le,we,Ie,se,oe,Ee,We,z,ie,pe,be,Ue,Oe;try{let I={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",$e,!1),t.addEventListener("webglcontextcreationerror",Be,!1),V===null){let H="webgl2";if(V=tn(H,I),V===null)throw tn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(I){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),st("WebGLRenderer: "+I.message),I}function rt(){Y=new y1(V),Y.init(),be=new n_(V,Y),ne=new c1(V,Y,e,be),X=new e_(V,Y),ne.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),E=V.createFramebuffer(),D=V.createFramebuffer(),L=V.createFramebuffer(),ge=new S1(V),xe=new Gx,Fe=new t_(V,Y,X,xe,ne,be,ge),U=new v1(M),P=new Mm(V),Ue=new a1(V,P),Z=new b1(V,P,ge,Ue),de=new w1(V,Z,P,Ue,ge),z=new T1(V,ne,Fe),oe=new h1(xe),le=new zx(M,U,Y,ne,Ue,oe),we=new o_(M,xe),Ie=new Vx,se=new Zx(Y),We=new o1(M,U,X,de,p,l),Ee=new Qx(M,de,ne),Oe=new a_(V,ge,ne,X),ie=new l1(V,Y,ge),pe=new M1(V,Y,ge),ge.programs=le.programs,M.capabilities=ne,M.extensions=Y,M.properties=xe,M.renderLists=Ie,M.shadowMap=Ee,M.state=X,M.info=ge}x!==Dn&&(C=new E1(x,t.width,t.height,a,s,r));let me=new Ah(M,V);this.xr=me,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let I=Y.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Y.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(I){I===void 0||I===he||(he=I,this.setSize(Ce,Te,!1))},this.getSize=function(I){return I.set(Ce,Te)},this.setSize=function(I,H,ee=!0){if(me.isPresenting){nt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ce=I,Te=H,t.width=Math.floor(I*he),t.height=Math.floor(H*he),ee===!0&&(t.style.width=I+"px",t.style.height=H+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.getDrawingBufferSize=function(I){return I.set(Ce*he,Te*he).floor()},this.setDrawingBufferSize=function(I,H,ee){Ce=I,Te=H,he=ee,t.width=Math.floor(I*ee),t.height=Math.floor(H*ee),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,I,H)},this.setEffects=function(I){if(x===Dn){st("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let H=0;H<I.length;H++)if(I[H].isOutputPass===!0){nt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(te)},this.getViewport=function(I){return I.copy(Ze)},this.setViewport=function(I,H,ee,J){I.isVector4?Ze.set(I.x,I.y,I.z,I.w):Ze.set(I,H,ee,J),X.viewport(te.copy(Ze).multiplyScalar(Ct()).round())},this.getScissor=function(I){return I.copy(lt)},this.setScissor=function(I,H,ee,J){I.isVector4?lt.set(I.x,I.y,I.z,I.w):lt.set(I,H,ee,J),X.scissor(ue.copy(lt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Mt},this.setScissorTest=function(I){X.setScissorTest(Mt=I)},this.setOpaqueSort=function(I){je=I},this.setTransparentSort=function(I){ot=I},this.getClearColor=function(I){return I.copy(We.getClearColor())},this.setClearColor=function(){We.setClearColor(...arguments)},this.getClearAlpha=function(){return We.getClearAlpha()},this.setClearAlpha=function(){We.setClearAlpha(...arguments)},this.clear=function(I=!0,H=!0,ee=!0){let J=0;if(I){let $=!1;if(k!==null){let Le=k.texture.format;$=m.has(Le)}if($){let Le=k.texture.type,Xe=g.has(Le),De=We.getClearColor(),Ge=We.getClearAlpha(),et=De.r,at=De.g,wt=De.b;Xe?(b[0]=et,b[1]=at,b[2]=wt,b[3]=Ge,V.clearBufferuiv(V.COLOR,0,b)):(A[0]=et,A[1]=at,A[2]=wt,A[3]=Ge,V.clearBufferiv(V.COLOR,0,A))}else J|=V.COLOR_BUFFER_BIT}H&&(J|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),R=I},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",$e,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),C!==null&&C.dispose(),We.dispose(),Ie.dispose(),se.dispose(),Fe.dispose(),xe.dispose(),U.dispose(),de.dispose(),Z.dispose(),Ue.dispose(),Oe.dispose(),le.dispose(),me.dispose(),me.removeEventListener("sessionstart",Kh),me.removeEventListener("sessionend",Qh),cs.stop()};function mt(I){I.preventDefault(),ch("WebGLRenderer: Context Lost."),T=!0}function $e(){ch("WebGLRenderer: Context Restored."),T=!1;let I=ge.autoReset,H=Ee.enabled,ee=Ee.autoUpdate,J=Ee.needsUpdate,$=Ee.type;rt(),ge.autoReset=I,Ee.enabled=H,Ee.autoUpdate=ee,Ee.needsUpdate=J,Ee.type=$}function Be(I){st("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gt(I){let H=I.target;H.removeEventListener("dispose",gt),an(H)}function an(I){ni(I),xe.remove(I)}function ni(I){let H=xe.get(I).programs;H!==void 0&&(H.forEach(function(ee){le.releaseProgram(ee)}),(I.isShaderMaterial||I.isNodeMaterial)&&le.releaseShaderCache(I))}this.renderBufferDirect=function(I,H,ee,J,$,Le){H===null&&(H=pt);let Xe=$.isMesh&&$.matrixWorld.determinantAffine()<0,De=rp(I,H,ee,J,$);X.setMaterial(J,Xe);let Ge=ee.index,et=1;if(J.wireframe===!0){if(Ge=Z.getWireframeAttribute(ee),Ge===void 0)return;et=2}let at=ee.drawRange,wt=ee.attributes.position,Je=at.start*et,bt=(at.start+at.count)*et;Le!==null&&(Je=Math.max(Je,Le.start*et),bt=Math.min(bt,(Le.start+Le.count)*et)),Ge!==null?(Je=Math.max(Je,0),bt=Math.min(bt,Ge.count)):wt!=null&&(Je=Math.max(Je,0),bt=Math.min(bt,wt.count));let en=bt-Je;if(en<0||en===1/0)return;Ue.setup($,J,De,ee,Ge);let Vt,kt=ie;if(Ge!==null&&(Vt=P.get(Ge),kt=pe,kt.setIndex(Vt)),$.isMesh)J.wireframe===!0?(X.setLineWidth(J.wireframeLinewidth*Ct()),kt.setMode(V.LINES)):kt.setMode(V.TRIANGLES);else if($.isLine){let yn=J.linewidth;yn===void 0&&(yn=1),X.setLineWidth(yn*Ct()),$.isLineSegments?kt.setMode(V.LINES):$.isLineLoop?kt.setMode(V.LINE_LOOP):kt.setMode(V.LINE_STRIP)}else $.isPoints?kt.setMode(V.POINTS):$.isSprite&&kt.setMode(V.TRIANGLES);if($.isBatchedMesh)if(Y.get("WEBGL_multi_draw"))kt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let yn=$._multiDrawStarts,qe=$._multiDrawCounts,Cn=$._multiDrawCount,Dt=Ge?P.get(Ge).bytesPerElement:1,hs=xe.get(J).currentProgram.getUniforms();for(let bn=0;bn<Cn;bn++)hs.setValue(V,"_gl_DrawID",bn),kt.render(yn[bn]/Dt,qe[bn])}else if($.isInstancedMesh)kt.renderInstances(Je,en,$.count);else if(ee.isInstancedBufferGeometry){let yn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,qe=Math.min(ee.instanceCount,yn);kt.renderInstances(Je,en,qe)}else kt.render(Je,en)};function jh(I,H,ee,J){R!==null&&I.isNodeMaterial&&R.setObject(J,I),ye===!0&&oe.setState(I,ee,!1),I.transparent===!0&&I.side===zt&&I.forceSinglePass===!1?(I.side=on,I.needsUpdate=!0,wr(I,H,J),I.side=is,I.needsUpdate=!0,wr(I,H,J),I.side=zt):wr(I,H,J)}this.compile=function(I,H,ee=null){ee===null&&(ee=I),R!==null&&R.renderStart(I,H,ee),v=se.get(ee),v.init(H),S.push(v),ee.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),I!==ee&&I.traverseVisible(function($){$.isLight&&$.layers.test(H.layers)&&(v.pushLight($),$.castShadow&&v.pushShadow($))}),v.setupLights(),R!==null&&R.updateLights(v.state.lightsArray),ke=this.localClippingEnabled,ye=oe.init(this.clippingPlanes,ke),ye===!0&&oe.setGlobalState(this.clippingPlanes,H),R!==null&&Ee.render(v.state.shadowsArray,ee,H);let J=new Set;return I.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Le=$.material;if(Le)if(Array.isArray(Le))for(let Xe=0;Xe<Le.length;Xe++){let De=Le[Xe];jh(De,ee,H,$),J.add(De)}else jh(Le,ee,H,$),J.add(Le)}),v=S.pop(),R!==null&&R.renderEnd(),J},this.compileAsync=function(I,H,ee=null){let J=this.compile(I,H,ee);return new Promise($=>{function Le(){if(J.forEach(function(Xe){let Ge=xe.get(Xe).currentProgram;(Ge===void 0||Ge.isReady())&&J.delete(Xe)}),J.size===0){$(I);return}setTimeout(Le,10)}Y.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let Kl=null;function ip(I){Kl&&Kl(I)}function Kh(){cs.stop()}function Qh(){cs.start()}let cs=new rd;cs.setAnimationLoop(ip),typeof self<"u"&&cs.setContext(self),this.setAnimationLoop=function(I){Kl=I,me.setAnimationLoop(I),I===null?cs.stop():cs.start()},me.addEventListener("sessionstart",Kh),me.addEventListener("sessionend",Qh),this.render=function(I,H){if(H!==void 0&&H.isCamera!==!0){st("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;R!==null&&R.renderStart(I,H);let ee=me.enabled===!0&&me.isPresenting===!0,J=C!==null&&(k===null||ee)&&C.begin(M,k);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),me.enabled===!0&&me.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(me.cameraAutoUpdate===!0&&me.updateCamera(H),H=me.getCamera()),I.isScene===!0&&I.onBeforeRender(M,I,H,k),v=se.get(I,S.length),v.init(H),v.state.textureUnits=Fe.getTextureUnits(),S.push(v),Re.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Me.setFromArrayCamera(H):ce.setFromProjectionMatrix(Re,Jn,H.reversedDepth),ke=this.localClippingEnabled,ye=oe.init(this.clippingPlanes,ke),w=Ie.get(I,_.length),w.init(),_.push(w),this.info.render.frame++,me.enabled===!0&&me.isPresenting===!0){let Xe=M.xr.getDepthSensingMesh();Xe!==null&&Ql(Xe,H,-1/0,M.sortObjects)}Ql(I,H,0,M.sortObjects),w.finish(),R!==null&&R.updateLights(v.state.lightsArray),M.sortObjects===!0&&w.sort(je,ot),yt=me.enabled===!1||me.isPresenting===!1||me.hasDepthSensing()===!1,yt&&We.addToRenderList(w,I),this.info.autoReset===!0&&this.info.reset(),ye===!0&&oe.beginShadows();let $=v.state.shadowsArray;if(Ee.render($,I,H),ye===!0&&oe.endShadows(),(J&&C.hasRenderPass())===!1){let Xe=w.opaque,De=w.transmissive;if(v.setupLights(),H.isArrayCamera){let Ge=H.cameras;if(De.length>0)for(let et=0,at=Ge.length;et<at;et++){let wt=Ge[et];tu(Xe,De,I,wt)}yt&&We.render(I);for(let et=0,at=Ge.length;et<at;et++){let wt=Ge[et];eu(w,I,wt,wt.viewport)}}else De.length>0&&tu(Xe,De,I,H),yt&&We.render(I),eu(w,I,H)}k!==null&&B===0&&(Fe.updateMultisampleRenderTarget(k),Fe.updateRenderTargetMipmap(k)),J&&C.end(M),I.isScene===!0&&I.onAfterRender(M,I,H),Ue.resetDefaultState(),G=-1,W=null,S.pop(),S.length>0?(v=S[S.length-1],Fe.setTextureUnits(v.state.textureUnits),ye===!0&&oe.setGlobalState(M.clippingPlanes,v.state.camera)):v=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,R!==null&&R.renderEnd()};function Ql(I,H,ee,J){if(I.visible===!1)return;if(I.layers.test(H.layers)){if(I.isGroup)ee=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(H);else if(I.isLight)v.pushLight(I),I.castShadow&&v.pushShadow(I);else if(I.isSprite){let Xe=H.isArrayCamera?Me:ce;if(!I.frustumCulled||I.intersectsFrustum(Xe)){J&&Ye.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Re);let De=de.update(I),Ge=I.material;Ge.visible&&w.push(I,De,Ge,ee,Ye.z,null,H)}}else if(I.isMesh||I.isLine||I.isPoints){let Xe=H.isArrayCamera?Me:ce;if(!I.frustumCulled||I.intersectsFrustum(Xe)){let De=de.update(I),Ge=I.material;if(J&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ye.copy(I.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),Ye.copy(De.boundingSphere.center)),Ye.applyMatrix4(I.matrixWorld).applyMatrix4(Re)),Array.isArray(Ge)){let et=De.groups;for(let at=0,wt=et.length;at<wt;at++){let Je=et[at],bt=Ge[Je.materialIndex];bt&&bt.visible&&w.push(I,De,bt,ee,Ye.z,Je,H)}}else Ge.visible&&w.push(I,De,Ge,ee,Ye.z,null,H)}}}let Le=I.children;for(let Xe=0,De=Le.length;Xe<De;Xe++)Ql(Le[Xe],H,ee,J)}function eu(I,H,ee,J){let{opaque:$,transmissive:Le,transparent:Xe}=I;v.setupLightsView(ee),ye===!0&&oe.setGlobalState(M.clippingPlanes,ee),J&&X.viewport(te.copy(J)),$.length>0&&Lo($,H,ee),Le.length>0&&Lo(Le,H,ee),Xe.length>0&&Lo(Xe,H,ee),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function tu(I,H,ee,J){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[J.id]===void 0){let Je=Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[J.id]=new nn(1,1,{generateMipmaps:!0,type:Je?Wn:Dn,minFilter:Rs,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Le=v.state.transmissionRenderTarget[J.id],Xe=J.viewport||te;Le.setSize(Xe.z*M.transmissionResolutionScale,Xe.w*M.transmissionResolutionScale);let De=M.getRenderTarget(),Ge=M.getActiveCubeFace(),et=M.getActiveMipmapLevel();M.setRenderTarget(Le),M.getClearColor(j),fe=M.getClearAlpha(),fe<1&&M.setClearColor(16777215,.5),M.clear(),yt&&We.render(ee);let at=M.toneMapping;M.toneMapping=Kn;let wt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),v.setupLightsView(J),ye===!0&&oe.setGlobalState(M.clippingPlanes,J),Lo(I,ee,J),Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let bt=0,en=H.length;bt<en;bt++){let Vt=H[bt],{object:kt,geometry:yn,material:qe,group:Cn}=Vt;if(qe.side===zt&&kt.layers.test(J.layers)){let Dt=qe.side;qe.side=on,qe.needsUpdate=!0,nu(kt,ee,J,yn,qe,Cn),qe.side=Dt,qe.needsUpdate=!0,Je=!0}}Je===!0&&(Fe.updateMultisampleRenderTarget(Le),Fe.updateRenderTargetMipmap(Le))}M.setRenderTarget(De,Ge,et),M.setClearColor(j,fe),wt!==void 0&&(J.viewport=wt),M.toneMapping=at}function Lo(I,H,ee){let J=H.isScene===!0?H.overrideMaterial:null;for(let $=0,Le=I.length;$<Le;$++){let Xe=I[$],{object:De,geometry:Ge,group:et}=Xe,at=Xe.material;at.allowOverride===!0&&J!==null&&(at=J),De.layers.test(ee.layers)&&nu(De,H,ee,Ge,at,et)}}function nu(I,H,ee,J,$,Le){R!==null&&$.isNodeMaterial&&R.setObject(I,$),I.onBeforeRender(M,H,ee,J,$,Le),I.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),$.onBeforeRender(M,H,ee,J,I,Le),$.transparent===!0&&$.side===zt&&$.forceSinglePass===!1?($.side=on,$.needsUpdate=!0,M.renderBufferDirect(ee,H,J,$,I,Le),$.side=is,$.needsUpdate=!0,M.renderBufferDirect(ee,H,J,$,I,Le),$.side=zt):M.renderBufferDirect(ee,H,J,$,I,Le),I.onAfterRender(M,H,ee,J,$,Le)}function iu(I){let H=0;for(let ee of I)ee.texture!==null&&H++;return H}function wr(I,H,ee){H.isScene!==!0&&(H=pt);let J=xe.get(I),$=v.state.lights,Le=v.state.shadowsArray,Xe=$.state.version,De=le.getParameters(I,$.state,Le,H,ee,v.state.lightProbeGridArray),Ge=le.getProgramCacheKey(De),et=J.programs;J.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?H.environment:null,J.fog=H.fog;let at=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;J.envMap=U.get(I.envMap||J.environment,at),J.envMapRotation=J.environment!==null&&I.envMap===null?H.environmentRotation:I.envMapRotation,et===void 0&&(I.addEventListener("dispose",gt),et=new Map,J.programs=et,J.programVariants=new Map);let wt=et.get(Ge);if(wt!==void 0){if(J.currentProgram===wt&&J.lightsStateVersion===Xe)return ru(I,De),wt}else De.uniforms=le.getUniforms(I),R!==null&&I.isNodeMaterial&&R.build(I,ee,De),I.onBeforeCompile(De,M),wt=le.acquireProgram(De,Ge),et.set(Ge,wt),J.uniforms=De.uniforms;let Je=J.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Je.clippingPlanes=oe.uniform),ru(I,De),J.needsLights=ap(I),J.lightsStateVersion=Xe,J.needsLights&&(Je.ambientLightColor.value=$.state.ambient,Je.sunLights.value=$.state.sun,Je.sunLightShadows.value=$.state.sunShadow,Je.directionalLights.value=$.state.directional,Je.directionalLightShadows.value=$.state.directionalShadow,Je.spotLights.value=$.state.spot,Je.spotLightShadows.value=$.state.spotShadow,Je.rectAreaLights.value=$.state.rectArea,Je.ltc_1.value=$.state.rectAreaLTC1,Je.ltc_2.value=$.state.rectAreaLTC2,Je.pointLights.value=$.state.point,Je.pointLightShadows.value=$.state.pointShadow,Je.hemisphereLights.value=$.state.hemi,Je.sunShadowMatrix.value=$.state.sunShadowMatrix,Je.sunShadowCascade.value=$.state.sunShadowCascade,Je.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Je.spotLightMatrix.value=$.state.spotLightMatrix,Je.spotLightMap.value=$.state.spotLightMap,Je.pointShadowMatrix.value=$.state.pointShadowMatrix),J.numLightProbeGrids=iu(v.state.lightProbeGridArray),J.currentProgram=wt,J.uniformsList=null,wt}function sp(I,H,ee,J,$){let Le=xe.get(I),Xe=Le.currentProgram.id+","+J+","+$,De=Le.programVariants.get(Xe);return De===void 0?(De=wr(I,H,ee),Le.programVariants.set(Xe,De)):(Le.currentProgram=De,Le.uniformsList=null,Le.outputColorSpace=J,Le.toneMapping=$),De}function su(I){if(I.uniformsList===null){let H=I.currentProgram.getUniforms();I.uniformsList=pr.seqWithValue(H.seq,I.uniforms)}return I.uniformsList}function ru(I,H){let ee=xe.get(I);ee.outputColorSpace=H.outputColorSpace,ee.batching=H.batching,ee.batchingColor=H.batchingColor,ee.instancing=H.instancing,ee.instancingColor=H.instancingColor,ee.instancingMorph=H.instancingMorph,ee.skinning=H.skinning,ee.morphTargets=H.morphTargets,ee.morphNormals=H.morphNormals,ee.morphColors=H.morphColors,ee.morphTargetsCount=H.morphTargetsCount,ee.numClippingPlanes=H.numClippingPlanes,ee.numIntersection=H.numClipIntersection,ee.vertexAlphas=H.vertexAlphas,ee.vertexTangents=H.vertexTangents,ee.toneMapping=H.toneMapping}function rp(I,H,ee,J,$){H.isScene!==!0&&(H=pt),Fe.resetTextureUnits();let Le=H.fog,Xe=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?H.environment:null,De=k===null?M.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:At.workingColorSpace,Ge=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,et=U.get(J.envMap||Xe,Ge),at=J.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,wt=!!ee.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Je=!!ee.morphAttributes.position,bt=!!ee.morphAttributes.normal,en=!!ee.morphAttributes.color,Vt=Kn;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Vt=M.toneMapping);let kt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,yn=kt!==void 0?kt.length:0,qe=xe.get(J),Cn=v.state.lights;if(ye===!0&&(ke===!0||I!==W)){let Xt=I===W&&J.id===G;oe.setState(J,I,Xt)}let Dt=!1,hs=!1;J.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==Cn.state.version||$.isBatchedMesh&&qe.batching===!1||!$.isBatchedMesh&&qe.batching===!0||$.isBatchedMesh&&qe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&qe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&qe.instancing===!1||!$.isInstancedMesh&&qe.instancing===!0||$.isSkinnedMesh&&qe.skinning===!1||!$.isSkinnedMesh&&qe.skinning===!0||$.isInstancedMesh&&qe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&qe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&qe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&qe.instancingMorph===!1&&$.morphTexture!==null||qe.envMap!==et||J.fog===!0&&qe.fog!==Le||qe.numClippingPlanes!==void 0&&(qe.numClippingPlanes!==oe.numPlanes||qe.numIntersection!==oe.numIntersection)||qe.vertexAlphas!==at||qe.vertexTangents!==wt||qe.morphTargets!==Je||qe.morphNormals!==bt||qe.morphColors!==en||qe.morphTargetsCount!==yn||qe.numLightProbeGrids!==iu(v.state.lightProbeGridArray)?Dt=!0:(qe.outputColorSpace!==De||qe.toneMapping!==Vt)&&(hs=!0):(Dt=!0,qe.__version=J.version);let bn=qe.currentProgram;(Dt===!0||hs===!0)&&(bn=hs===!0?sp(J,H,$,De,Vt):wr(J,H,$),R&&J.isNodeMaterial&&R.onUpdateProgram(J,bn,qe));let Do=!1,Yi=!1,us=!1,Pt=bn.getUniforms(),gn=qe.uniforms;if(X.useProgram(bn.program)&&(Do=!0,Yi=!0,us=!0),J.id!==G&&(G=J.id,Yi=!0),Do||W!==I){X.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Pt.setValue(V,"projectionMatrix",I.projectionMatrix),Pt.setValue(V,"viewMatrix",I.matrixWorldInverse);let un=Pt.map.cameraPosition;un!==void 0&&un.setValue(V,ct.setFromMatrixPosition(I.matrixWorld)),ne.logarithmicDepthBuffer&&Pt.setValue(V,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Pt.setValue(V,"isOrthographic",I.isOrthographicCamera===!0),W!==I&&(W=I,Yi=!0,us=!0)}if(qe.needsLights&&(Cn.state.sunShadowMap.length>0&&Pt.setValue(V,"sunShadowMap",Cn.state.sunShadowMap,Fe),Cn.state.directionalShadowMap.length>0&&Pt.setValue(V,"directionalShadowMap",Cn.state.directionalShadowMap,Fe),Cn.state.spotShadowMap.length>0&&Pt.setValue(V,"spotShadowMap",Cn.state.spotShadowMap,Fe),Cn.state.pointShadowMap.length>0&&Pt.setValue(V,"pointShadowMap",Cn.state.pointShadowMap,Fe)),$.isSkinnedMesh){Pt.setOptional(V,$,"bindMatrix"),Pt.setOptional(V,$,"bindMatrixInverse");let Xt=$.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Pt.setValue(V,"boneTexture",Xt.boneTexture,Fe))}$.isBatchedMesh&&(Pt.setOptional(V,$,"batchingTexture"),Pt.setValue(V,"batchingTexture",$._matricesTexture,Fe),Pt.setOptional(V,$,"batchingIdTexture"),Pt.setValue(V,"batchingIdTexture",$._indirectTexture,Fe),Pt.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&Pt.setValue(V,"batchingColorTexture",$._colorsTexture,Fe));let ii=ee.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&z.update($,ee,bn),(Yi||qe.receiveShadow!==$.receiveShadow)&&(qe.receiveShadow=$.receiveShadow,Pt.setValue(V,"receiveShadow",$.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&H.environment!==null&&(gn.envMapIntensity.value=H.environmentIntensity),gn.dfgLUT!==void 0&&(gn.dfgLUT.value=c_()),Yi){if(Pt.setValue(V,"toneMappingExposure",M.toneMappingExposure),qe.needsLights&&op(gn,us),Le&&J.fog===!0&&we.refreshFogUniforms(gn,Le),we.refreshMaterialUniforms(gn,J,he,Te,v.state.transmissionRenderTarget[I.id]),qe.needsLights&&qe.numLightProbeGrids>0){let Xt=y,un=0;for(let xi of v.state.lightProbeGridArray)xi.texture!==null&&(Xt.textures[un]=xi.texture,Xt.min[un]=xi.boundingBox.min,Xt.max[un]=xi.boundingBox.max,Xt.resolution[un]=xi.resolution,Xt.intensity[un]=xi.intensity,un++);for(let xi in Xt)Xt[xi].length=un;gn.probesSH.value=Xt.textures,gn.probesMin.value=Xt.min,gn.probesMax.value=Xt.max,gn.probesResolution.value=Xt.resolution,gn.probesIntensity.value=Xt.intensity}pr.upload(V,su(qe),gn,Fe)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(pr.upload(V,su(qe),gn,Fe),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Pt.setValue(V,"center",$.center),Pt.setValue(V,"modelViewMatrix",$.modelViewMatrix),Pt.setValue(V,"normalMatrix",$.normalMatrix),Pt.setValue(V,"modelMatrix",$.matrixWorld),J.uniformsGroups!==void 0){let Xt=J.uniformsGroups;for(let un=0,xi=Xt.length;un<xi;un++){let au=Xt[un];Oe.update(au,bn),Oe.bind(au,bn)}}return bn}function op(I,H){I.ambientLightColor.needsUpdate=H,I.sunLights.needsUpdate=H,I.sunLightShadows.needsUpdate=H,I.directionalLights.needsUpdate=H,I.directionalLightShadows.needsUpdate=H,I.pointLights.needsUpdate=H,I.pointLightShadows.needsUpdate=H,I.spotLights.needsUpdate=H,I.spotLightShadows.needsUpdate=H,I.rectAreaLights.needsUpdate=H,I.hemisphereLights.needsUpdate=H}function ap(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(I,H,ee){let J=xe.get(I);J.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),xe.get(I.texture).__webglTexture=H,xe.get(I.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:ee,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,H){let ee=xe.get(I);ee.__webglFramebuffer=H,ee.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(I,H=0,ee=0){k=I,N=H,B=ee;let J=null,$=!1,Le=!1;if(I){let De=xe.get(I);if(De.__useDefaultFramebuffer!==void 0){X.bindFramebuffer(V.FRAMEBUFFER,De.__webglFramebuffer),te.copy(I.viewport),ue.copy(I.scissor),Ae=I.scissorTest,X.viewport(te),X.scissor(ue),X.setScissorTest(Ae),G=-1;return}else if(De.__webglFramebuffer===void 0)Fe.setupRenderTarget(I);else if(De.__hasExternalTextures)Fe.rebindTextures(I,xe.get(I.texture).__webglTexture,xe.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let at=I.depthTexture;if(De.__boundDepthTexture!==at){if(at!==null&&xe.has(at)&&(I.width!==at.image.width||I.height!==at.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(I)}}let Ge=I.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);let et=xe.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(et[H])?J=et[H][ee]:J=et[H],$=!0):I.samples>0&&Fe.useMultisampledRTT(I)===!1?J=xe.get(I).__webglMultisampledFramebuffer:Array.isArray(et)?J=et[ee]:J=et,te.copy(I.viewport),ue.copy(I.scissor),Ae=I.scissorTest}else te.copy(Ze).multiplyScalar(he).round(),ue.copy(lt).multiplyScalar(he).round(),Ae=Mt;if(ee!==0&&(J=E),X.bindFramebuffer(V.FRAMEBUFFER,J)&&X.drawBuffers(I,J),X.viewport(te),X.scissor(ue),X.setScissorTest(Ae),$){let De=xe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,De.__webglTexture,ee)}else if(Le){let De=H;for(let Ge=0;Ge<I.textures.length;Ge++){let et=xe.get(I.textures[Ge]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ge,et.__webglTexture,ee,De)}}else if(I!==null&&ee!==0){let De=xe.get(I.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,De.__webglTexture,ee)}G=-1};function ou(I){let H=xe.get(I);return(H.__readFormat!==I.format||H.__readType!==I.type)&&(H.__readFormat=I.format,H.__readType=I.type,H.__formatReadable=ne.textureFormatReadable(I.format),H.__typeReadable=ne.textureTypeReadable(I.type)),H}this.readRenderTargetPixels=function(I,H,ee,J,$,Le,Xe,De=0){if(!(I&&I.isWebGLRenderTarget)){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge){let et=X.getBoundFramebuffer(V.READ_FRAMEBUFFER);X.bindFramebuffer(V.READ_FRAMEBUFFER,Ge);try{let at=I.textures[De],wt=at.format,Je=at.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);let bt=ou(at);if(bt.__formatReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(bt.__typeReadable===!1){st("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=I.width-J&&ee>=0&&ee<=I.height-$&&V.readPixels(H,ee,J,$,be.convert(wt),be.convert(Je),Le)}finally{X.bindFramebuffer(V.READ_FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(I,H,ee,J,$,Le,Xe,De=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=xe.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Xe!==void 0&&(Ge=Ge[Xe]),Array.isArray(Ge)&&(Ge=Ge[0]),Ge)if(H>=0&&H<=I.width-J&&ee>=0&&ee<=I.height-$){let et=X.getBoundFramebuffer(V.READ_FRAMEBUFFER);X.bindFramebuffer(V.READ_FRAMEBUFFER,Ge);let at=I.textures[De],wt=at.format,Je=at.type;I.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+De);let bt=ou(at);if(bt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(bt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let en=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,en),V.bufferData(V.PIXEL_PACK_BUFFER,Le.byteLength,V.STREAM_READ),V.readPixels(H,ee,J,$,be.convert(wt),be.convert(Je),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),X.bindFramebuffer(V.READ_FRAMEBUFFER,et);let Vt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Cf(V,Vt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,en),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Le),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(en),V.deleteSync(Vt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,H=null,ee=0){let J=Math.pow(2,-ee),$=Math.floor(I.image.width*J),Le=Math.floor(I.image.height*J),Xe=H!==null?H.x:0,De=H!==null?H.y:0;Fe.setTexture2D(I,0),X.activeTexture(V.TEXTURE0),V.copyTexSubImage2D(V.TEXTURE_2D,ee,0,0,Xe,De,$,Le),X.unbindTexture()},this.copyTextureToTexture=function(I,H,ee=null,J=null,$=0,Le=0){let Xe,De,Ge,et,at,wt,Je,bt,en,Vt=I.isCompressedTexture?I.mipmaps[Le]:I.image;if(ee!==null)Xe=ee.max.x-ee.min.x,De=ee.max.y-ee.min.y,Ge=ee.isBox3?ee.max.z-ee.min.z:1,et=ee.min.x,at=ee.min.y,wt=ee.isBox3?ee.min.z:0;else{let Pt=Math.pow(2,-$);Xe=Math.floor(I.width*Pt),De=Math.floor(I.height*Pt),I.isDataArrayTexture?Ge=Vt.depth:I.isData3DTexture?Ge=Math.floor(Vt.depth*Pt):Ge=1,et=0,at=0,wt=0}J!==null?(Je=J.x,bt=J.y,en=J.z):(Je=0,bt=0,en=0);let kt=be.convert(H.format),yn=be.convert(H.type),qe;H.isData3DTexture?(Fe.setTexture3D(H,0),qe=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Fe.setTexture2DArray(H,0),qe=V.TEXTURE_2D_ARRAY):(Fe.setTexture2D(H,0),qe=V.TEXTURE_2D),X.activeTexture(V.TEXTURE0),X.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),X.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),X.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let Cn=X.getParameter(V.UNPACK_ROW_LENGTH),Dt=X.getParameter(V.UNPACK_IMAGE_HEIGHT),hs=X.getParameter(V.UNPACK_SKIP_PIXELS),bn=X.getParameter(V.UNPACK_SKIP_ROWS),Do=X.getParameter(V.UNPACK_SKIP_IMAGES);X.pixelStorei(V.UNPACK_ROW_LENGTH,Vt.width),X.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Vt.height),X.pixelStorei(V.UNPACK_SKIP_PIXELS,et),X.pixelStorei(V.UNPACK_SKIP_ROWS,at),X.pixelStorei(V.UNPACK_SKIP_IMAGES,wt);let Yi=I.isDataArrayTexture||I.isData3DTexture,us=H.isDataArrayTexture||H.isData3DTexture;if(I.isDepthTexture){let Pt=xe.get(I),gn=xe.get(H),ii=xe.get(Pt.__renderTarget),Xt=xe.get(gn.__renderTarget);X.bindFramebuffer(V.READ_FRAMEBUFFER,ii.__webglFramebuffer),X.bindFramebuffer(V.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let un=0;un<Ge;un++)Yi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.get(I).__webglTexture,$,wt+un),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.get(H).__webglTexture,Le,en+un)),V.blitFramebuffer(et,at,et+Xe,at+De,Je,bt,Je+Xe,bt+De,V.DEPTH_BUFFER_BIT,V.NEAREST);X.bindFramebuffer(V.READ_FRAMEBUFFER,null),X.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||I.isRenderTargetTexture||xe.has(I)){let Pt=xe.get(I),gn=xe.get(H);X.bindFramebuffer(V.READ_FRAMEBUFFER,D),X.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let ii=0;ii<Ge;ii++)Yi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Pt.__webglTexture,$,wt+ii):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Pt.__webglTexture,$),us?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gn.__webglTexture,Le,en+ii):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gn.__webglTexture,Le),$!==0?V.blitFramebuffer(et,at,et+Xe,at+De,Je,bt,Je+Xe,bt+De,V.COLOR_BUFFER_BIT,V.NEAREST):us?V.copyTexSubImage3D(qe,Le,Je,bt,en+ii,et,at,Xe,De):V.copyTexSubImage2D(qe,Le,Je,bt,et,at,Xe,De);X.bindFramebuffer(V.READ_FRAMEBUFFER,null),X.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else us?I.isDataTexture||I.isData3DTexture?V.texSubImage3D(qe,Le,Je,bt,en,Xe,De,Ge,kt,yn,Vt.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(qe,Le,Je,bt,en,Vt.width,Vt.height,Ge,kt,Vt.data):V.texSubImage3D(qe,Le,Je,bt,en,Xe,De,Ge,kt,yn,Vt):I.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Le,Je,bt,Xe,De,kt,yn,Vt.data):I.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Le,Je,bt,Vt.width,Vt.height,kt,Vt.data):V.texSubImage2D(V.TEXTURE_2D,Le,Je,bt,Xe,De,kt,yn,Vt);X.pixelStorei(V.UNPACK_ROW_LENGTH,Cn),X.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Dt),X.pixelStorei(V.UNPACK_SKIP_PIXELS,hs),X.pixelStorei(V.UNPACK_SKIP_ROWS,bn),X.pixelStorei(V.UNPACK_SKIP_IMAGES,Do),Le===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(qe),X.unbindTexture()},this.initRenderTarget=function(I){xe.get(I).__webglFramebuffer===void 0&&Fe.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Fe.setTextureCube(I,0):I.isData3DTexture?Fe.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Fe.setTexture2DArray(I,0):Fe.setTexture2D(I,0),X.unbindTexture()},this.resetState=function(){N=0,B=0,k=null,X.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}};var Vl=class extends Ki{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new Ot;e.deleteAttribute("uv");let t=new vn({side:on}),n=new vn,s=new Ss(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new tt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new Bn(e,n,6),a=new Jt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new tt(e,_r(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new tt(e,_r(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new tt(e,_r(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new tt(e,_r(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new tt(e,_r(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new tt(e,_r(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function _r(i){return new ro({color:0,emissive:16777215,emissiveIntensity:i})}var To=new F;function Qn(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;To.copy(e),To[n]=0,To.normalize();let c=.5*o/(o+a),h=1-To.angleTo(i)/l;return Math.sign(To[t])===1?h*c:a/(o+a)+c+c*(1-h)}var Hl=class i extends Ot{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,h=new F(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,x=new F,m=.5/o;for(let g=0,b=0;g<u.length;g+=3,b+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(l.x)+c.x*r,u[g+1]=h.y*Math.sign(l.y)+c.y*r,u[g+2]=h.z*Math.sign(l.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),f[b+0]=Qn(x,c,"z","y",r,n),f[b+1]=1-Qn(x,c,"y","z",r,t);break;case 1:x.set(-1,0,0),f[b+0]=1-Qn(x,c,"z","y",r,n),f[b+1]=1-Qn(x,c,"y","z",r,t);break;case 2:x.set(0,1,0),f[b+0]=1-Qn(x,c,"x","z",r,e),f[b+1]=Qn(x,c,"z","x",r,n);break;case 3:x.set(0,-1,0),f[b+0]=1-Qn(x,c,"x","z",r,e),f[b+1]=1-Qn(x,c,"z","x",r,n);break;case 4:x.set(0,0,1),f[b+0]=1-Qn(x,c,"x","y",r,e),f[b+1]=1-Qn(x,c,"y","x",r,t);break;case 5:x.set(0,0,-1),f[b+0]=Qn(x,c,"x","y",r,e),f[b+1]=1-Qn(x,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var cn=i=>{let e=[...String(i)].reduce((t,n)=>Math.imul(t^n.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},O=(i,{r:e=.8,m:t=0,e:n,ei:s=1,mapa:r,relieve:o,rep:a,dos:l,plano:c}={})=>{let h=new vn({color:i,roughness:e,metalness:t,...n&&{emissive:n,emissiveIntensity:s},...l&&{side:zt},flatShading:!!c});return r&&(h.map=a?h_(r,a):r,o&&(h.bumpMap=h.map,h.bumpScale=o)),h},h_=(i,[e,t])=>{let n=i.clone();return n.wrapS=n.wrapT=Ln,n.repeat.set(e,t),n.needsUpdate=!0,n},Ve=(i,e="#cccccc")=>i==="metal"?O(e,{m:1,r:.24}):i==="oro"?O("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):i==="cristal"?new dn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:zt,depthWrite:!1}):i==="luz"?O(e,{e,ei:2.2}):i==="madera"?O("#ffffff",{mapa:It("madera"),r:.75,relieve:1}):i==="mate"?O(e,{r:1}):new dn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function q(i,e,t,n,s=.02){let r=new tt(s>.004?new Hl(i,e,t,3,Math.min(s,i/2.01,e/2.01,t/2.01)):new Ot(i,e,t),n);return r.castShadow=r.receiveShadow=!0,r}var Q=(i,e,t=0,n=0,s=0)=>{let r=new tt(i,e);return r.castShadow=r.receiveShadow=!0,r.position.set(t,n,s),r};function An(i,e,t,n=!0){let s=new Bn(i,e,t.length),r=new Jt;return t.forEach((o,a)=>{r.position.set(...o.p),r.rotation.set(...o.r??[0,0,0]),r.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),r.updateMatrix(),s.setMatrixAt(a,r.matrix),o.c&&s.setColorAt(a,new Se(o.c))}),s.castShadow=n,s.receiveShadow=!0,s.frustumCulled=!1,s}var Eh=new Map;function It(i){if(Eh.has(i))return Eh.get(i);let e=512,t=new OffscreenCanvas(e,e),n=t.getContext("2d"),s=cn(i),r=(a,l)=>{for(let c=0;c<a;c++){n.fillStyle=s()<.5?`rgba(0,0,0,${l*s()})`:`rgba(255,255,255,${l*s()})`;let h=1+s()*5;n.fillRect(s()*e,s()*e,h,h)}};if(i==="huellas"){n.fillStyle="#808080",n.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=s()*e,c=s()*e;n.strokeStyle=`rgba(${s()<.5?60:190},${s()<.5?60:190},120,.3)`,n.lineWidth=3;for(let h=1;h<7;h++)n.beginPath(),n.ellipse(l,c,h*7,h*9,a,0,5),n.stroke()}for(let a=0;a<60;a++){let l=s()*e,c=s()*e,h=n.createRadialGradient(l,c,0,l,c,50);h.addColorStop(0,s()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),h.addColorStop(1,"rgba(128,128,128,0)"),n.fillStyle=h,n.fillRect(l-50,c-50,100,100)}}if(i==="adoquin"){n.fillStyle="#4d525b",n.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+s()*60;n.fillStyle=`rgb(${c},${c+3},${c+10})`,n.beginPath(),n.roundRect(l*57+(a%2?28:0)-14+s()*4,a*57+3+s()*4,48+s()*5,48+s()*4,14),n.fill()}r(3e3,.12)}else if(i==="madera"){n.fillStyle="#9a6b3f",n.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=s()*20-10;n.fillStyle=`rgb(${154+l},${107+l},${63+l})`,n.fillRect(a*128,0,125,e),n.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){n.beginPath();let h=a*128+s()*122;n.moveTo(h,0),n.bezierCurveTo(h+8*s(),170,h-8*s(),340,h,e),n.lineWidth=.6+s()*1.6,n.stroke()}n.fillStyle="#3a2412",n.fillRect(a*128+125,0,3,e)}}else if(i==="ladrillo"){n.fillStyle="#c9bfae",n.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=s()*34;n.fillStyle=`rgb(${228-c},${219-c},${200-c})`,n.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}r(2500,.08)}else if(i==="hierba"){n.fillStyle="#5aa236",n.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)n.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][s()*4|0],n.fillRect(s()*e,s()*e,2,3+s()*7)}else if(i==="arena"){n.fillStyle="#ecd29a",n.fillRect(0,0,e,e),r(9e3,.1),n.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){n.lineWidth=3,n.beginPath();let l=a*20;n.moveTo(0,l),n.bezierCurveTo(170,l+14,340,l-14,e,l),n.stroke()}}else if(i==="roca"){n.fillStyle="#8b8d92",n.fillRect(0,0,e,e),r(9e3,.16);for(let a=0;a<40;a++)n.fillStyle=`rgba(0,0,0,${s()*.1})`,n.beginPath(),n.ellipse(s()*e,s()*e,20+s()*60,10+s()*30,s()*3,0,7),n.fill()}else if(i==="asfalto")n.fillStyle="#4a4e56",n.fillRect(0,0,e,e),r(12e3,.13);else if(i==="baldosa"){n.fillStyle="#d9dde3",n.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+s()*14;n.fillStyle=`rgb(${c},${c},${c+3})`,n.fillRect(l*128+3,a*128+3,122,122)}}else if(i==="teja"){n.fillStyle="#ffffff",n.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+s()*60;n.fillStyle=`rgb(${c},${c},${c})`,n.beginPath(),n.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),n.fill(),n.strokeStyle="#0005",n.lineWidth=3,n.stroke()}}else if(i==="ventanas"||i==="ventanas-luz"){let a=i!=="ventanas";n.fillStyle=a?"#000":"#cfd3da",n.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let h=s()<.5;n.fillStyle=a?h?["#ffd98a","#ffc66b","#fff0c4"][s()*3|0]:"#000":h?"#8fa5c0":"#6f86a3",n.fillRect(c*64+12,l*64+12,40,44),a||(n.fillStyle="#ffffff35",n.fillRect(c*64+12,l*64+12,40,10))}}else if(i==="planeta"){n.fillStyle="#2f6fc4",n.fillRect(0,0,e,e);for(let a=0;a<26;a++){n.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][s()*3|0];let l=s()*e,c=90+s()*330;for(let h=0;h<14;h++)n.beginPath(),n.ellipse(l+(s()-.5)*90,c+(s()-.5)*70,10+s()*26,8+s()*18,s()*3,0,7),n.fill()}n.fillStyle="#fff",n.fillRect(0,0,e,26),n.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)n.fillStyle=`rgba(255,255,255,${.25+s()*.4})`,n.beginPath(),n.ellipse(s()*e,s()*e,20+s()*50,4+s()*9,0,0,7),n.fill()}else if(i==="crateres"){n.fillStyle="#b4b6bb",n.fillRect(0,0,e,e),r(9e3,.1);for(let a=0;a<46;a++){let l=s()*e,c=s()*e,h=5+s()*s()*50;n.fillStyle="#8d9097",n.beginPath(),n.arc(l,c,h,0,7),n.fill(),n.fillStyle="#c9cbd0",n.beginPath(),n.arc(l+h*.14,c+h*.16,h*.84,0,7),n.fill(),n.fillStyle="#a4a7ad",n.beginPath(),n.arc(l+h*.05,c+h*.06,h*.74,0,7),n.fill()}}let o=new xn(t);return o.colorSpace=Ut,o.wrapS=o.wrapT=Ln,o.anisotropy=8,o.userData.n=i,Eh.set(i,o),o}function Hi(i,{fondo:e="#ffffff",letra:t="#14181f",w:n=512,h:s=320,fuente:r="Montserrat"}={}){let o=new OffscreenCanvas(n,s),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,n,s),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${r}, sans-serif`,c=[];let u="";for(let d of String(i).split(/\s+/)){let f=u?u+" "+d:d;a.measureText(f).width>n*.88&&u?(c.push(u),u=d):u=f}if(c.push(u),c.length*l*1.12<s*.86&&c.every(d=>a.measureText(d).width<=n*.9))break}c.forEach((u,d)=>a.fillText(u,n/2,s/2+(d-(c.length-1)/2)*l*1.12));let h=new xn(o);return h.colorSpace=Ut,h.anisotropy=8,h}function gd(i){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,140);let n=new xn(e);return n.colorSpace=Ut,n}var Ls=Math.sin,vr=Math.cos,Qt=Math.PI,hn=(i,e,t=0,n=0,s=0,r)=>{let o=new tt(i,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,n,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Ch=(i,e)=>"#"+new Se(i).multiplyScalar(e).getHexString(),xd={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},wo=i=>!!(i.armadura||i.tunica||i.bata||i.traje);function u_(i,e,t,n,s,r,o,a=40,l=18){let c=new Bt,h=[],u=[];for(let d=0;d<=l;d++)for(let f=0;f<=a;f++){let p=d/l,x=Qt+(f/a*2-1)*r*(1-.12*p),m=(e+(t-e)*p**.8)*(1+.075*p*Ls(f/a*Qt*9));h.push(Ls(x)*m,n+(s-n)*p,vr(x)*m*o)}for(let d=0;d<l;d++)for(let f=0;f<a;f++){let p=d*(a+1)+f;u.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Ke(h,3)),c.setIndex(u),c.computeVertexNormals(),hn(c,i)}function Wl(i,e,t,n){let s=n.mascara,r=Ch(s,.42),o="#0c0d10";i.clearRect(0,0,256,256),i.lineCap="round",i.strokeStyle=r,i.lineWidth=5,i.beginPath(),i.moveTo(128,20),i.lineTo(128,74),i.stroke();for(let a of[-1,1]){i.save(),i.translate(128+a*46,110),i.scale(a,1),i.fillStyle=o,i.beginPath(),i.moveTo(-26,4),i.lineTo(26,e==="triste"||e==="miedo"?0:-16),i.lineTo(30,14),i.lineTo(-18,20),i.closePath(),i.fill(),t&&(i.fillStyle="#ffffff",i.beginPath(),i.ellipse(2,5,11,6,-.12,0,7),i.fill(),i.fillStyle=n.brillo??"#3a2a1c",i.beginPath(),i.arc(0,5,5.5,0,7),i.fill()),i.strokeStyle=r,i.lineWidth=7,i.beginPath(),i.moveTo(-32,-8),i.lineTo(32,e==="triste"?-16:-32),i.stroke(),i.lineWidth=4,i.beginPath(),i.moveTo(-14,40),i.lineTo(38,66),i.stroke(),i.fillStyle=r;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])i.beginPath(),i.arc(l,c,5,0,7),i.fill();i.restore()}i.fillStyle=o,i.beginPath(),i.roundRect(86,186,84,28,7),i.fill(),i.fillStyle=s;for(let a=1;a<6;a++)i.fillRect(86+a*14-2,186,4,28)}var f_=i=>{let e=new $t;for(let t=0;t<10;t++){let n=Qt/2+t*Qt/5,s=t%2?i*.42:i;e[t?"lineTo":"moveTo"](vr(n)*s,Ls(n)*s)}return new Ai(e,{depth:i*.12,bevelEnabled:!1})};function Xl(i,{K:e,tr:t,cab:n,cad:s,bra:r,pie:o,cy:a,P:l,M:c}){let[h,u,d]=e.cab,f=e.ez??.6,p=Math.max(...l.filter(y=>y[1]>e.hy*.5).map(y=>y[0]),.1),x=Math.max(e.sb+e.brazo[2],p),m=y=>(y.side=zt,y),g=e.cad+e.hy,b=()=>Ve("oro"),A=y=>{for(let w=1;w<l.length;w++)if(l[w][1]>=y){let[v,_]=l[w-1],[S,C]=l[w];return(v+(S-v)*(y-_)/Math.max(.001,C-_))*f}return p*f};if(i.armadura){let y=c(i.armadura,{m:.72,r:.34}),w=c(Ch(i.armadura,.5),{m:.6,r:.45});for(let v of[0,1]){let _=hn(new ve(1,24,14,0,2*Qt,0,Qt*.56),y,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),S=hn(new He(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),y,0,-e.brazo[1]*.52,0),C=hn(new ut(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),w,0,-e.brazo[1]*.18,0);C.rotation.x=Qt/2,r[v].add(_),r[v].b.add(S,C);let[,M,,T]=e.pierna,R=hn(new He(T*1.75,T*1.5,M*.74,20),y,0,-M*.5,0),E=hn(new ve(T*1.7,18,12),w,0,0,T*.35);o[v].b.add(R,E)}for(let v of[.12,.3]){let _=hn(new ut(A(e.hy*v)/f*1.02,p*.035,8,40),w,0,e.hy*v,0);_.rotation.x=Qt/2,_.scale.y=f,t.add(_)}}if(i.tunica){let y=m(c(i.tunica)),w=["sentado","cae","corre"].includes(i.hace),v=Math.max(l[2][0],.12)*1.08,_=Math.max(v*1.32,(e.sp+e.pierna[2])*1.3),S=e.cad*(w?.42:.9),C=hn(new Zt([[v,.12],[Math.max(v*1.1,_*.86),0],[_*.92,-S*.22],[_*.94,-S*.7],[_,-S]].reverse().map(T=>new ae(...T)),36),y);C.scale.z=1,s.traverse(T=>{T.isMesh&&T!==C&&T.parent===s&&(T.visible=!1)});let M=hn(new ut(v*1.03,v*.13,8,36),c(i.cinturon??Ch(i.tunica,.5)),0,.08,0);M.rotation.x=Qt/2,M.scale.y=Math.max(f,.75),s.add(C,M)}if(i.pecho){let y=e.hy*.7,w=A(y)+.006,v=c(i.pecho_color??"#ffffff",{r:.5}),_=i.pecho==="estrella"?hn(f_(p*.42),v,0,y,w):i.pecho==="franjas"?new K:hn(new He(p*.34,p*.34,.02,32),v,0,y,w);if(i.pecho==="circulo"?_.rotation.x=Qt/2-.2:_.rotation.x=-.16,i.pecho==="franjas"){_.rotation.x=0;for(let S=-2;S<=2;S++){let C=S*.3,M=l[3]?l[3][0]*1.03:p*.9,T=hn(new Yt(p*.055,e.hy*.26,4,8),v,Ls(C)*M,e.hy*.22,vr(C)*M*f);T.rotation.y=C,_.add(T)}}t.add(_)}if(i.capa){let y=m(c(i.capa,{r:.95})),w=new K,v=e.hy+e.brazo[2]*.6;w.position.y=v,w.add(u_(y,x*1.02,x*1.5,0,-g*.93,Qt*.4,.72)),t.add(w),w.userData.capa=!0;let _=hn(new ut(p*.72,e.brazo[2]*.75,12,36),y,0,Math.min(e.cuello,v+e.brazo[2]*.3),-.01);_.rotation.x=Qt/2+.12,_.scale.y=Math.max(f,.7)*1.05,t.add(_);for(let S of[-1,1]){let C=hn(new He(p*.13,p*.13,p*.08,22),b(),S*p*.55,v-e.brazo[2]*.3,p*f*.86+.02);C.rotation.x=Qt/2-.25,t.add(C)}}if(i.capucha){let y=m(c(i.capucha,{r:.95})),w=.86,v=hn(new ve(1,40,24,Qt/2+w,2*Qt-2*w,0,Qt*.86),y,0,a+u*.06,-d*.08,[h*1.27,u*1.27,d*1.34]);n.add(v);let _=[];for(let C=0;C<=24;C++){let M=.1+C/24*Qt*.76,T=Ls(M);_.push([-vr(Qt/2+w)*T*h*1.27,vr(M)*u*1.27,Ls(Qt/2+w)*T*d*1.34])}let S=[..._].reverse().map(([C,M,T])=>new F(-C,M,T)).concat(_.map(C=>new F(...C)));n.add(hn(new fn(new _n(S),80,h*.13,10),y,0,a+u*.06,-d*.08)),n.add(hn(new ve(1,28,14,0,2*Qt,0,Qt/2),y,0,a+u*.5,-d*.3,[h*1.1,u*.92,d*1.12]))}if(i.corona){let y=b(),w=a+u*.72,v=9;n.add(hn(new He(h*.98,h*.92,u*.26,36,1,!0),m(y),0,w,-d*.04));for(let _=0;_<v;_++){let S=_/v*2*Qt;n.add(hn(new St(h*.17,u*.42,8),y,Ls(S)*h*.97,w+u*.32,vr(S)*h*.97-d*.04))}}if(i.escudo){let y=new K,w=e.brazo[1]*1.15;[[1,i.escudo],[.76,"#f1f1ee"],[.54,i.escudo],[.32,"#f1f1ee"]].forEach(([v,_],S)=>{let C=hn(new He(w*v,w*v,.03,48),c(_,{m:.35,r:.4}),0,S*.012,0);y.add(C)}),y.rotation.z=Qt/2,y.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),r[0].b.add(y)}}var Xn=Math.sin,Ds=Math.cos,Et=Math.PI,pi={ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},Nh=i=>{let e=new Se(i.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},Wi={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},Ih={humano:Wi,malla:{...Wi,lados:7},abrigo:{...Wi,faldon:[.19,.31,.5],solapa:!0},chistera:{...Wi,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...Wi,faldon:[.2,.4,.62],gola:!0},heroe:{...Wi,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...Wi,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...Wi,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},Lh={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};Ih.manga={...Ih.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};Lh.manga=Lh.heroe;var d_={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},Pe=(i,e,t=0,n=0,s=0,r)=>{let o=new tt(i,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,n,s),r&&o.scale.set(...Array.isArray(r)?r:[r,r,r]),o.userData.hecho=!0,o},Rh=(i,e,t,n=1)=>{let s=i.map(([o,a])=>new ae(Math.max(o,1e-4),a)),r=Pe(new Zt(t>9?new ui(s).getPoints(28).map(o=>new ae(Math.max(o.x,1e-4),o.y)):s,t),e);return r.scale.z=n,t===4&&(r.rotation.y=Et/4),r},Dh=(i,e,t,n,s)=>{let r=[];for(let o=0;o<=6;o++)r.push([e*Xn(o/6*Et/2),e*Ds(o/6*Et/2)]);r.push([(e+t)/2,-i/2]);for(let o=0;o<=6;o++)r.push([t*Ds(o/6*Et/2),-i-t*Xn(o/6*Et/2)]);return Pe(new Zt(r.map(([o,a])=>new ae(Math.max(o,1e-4),a)).reverse(),s),n)};function _d([i,e,t,n],s){let r=new K,o=new K,a=16,l=12,c=new Bt,h=new Float32Array((a+1)*(l+1)*3),u=new Float32Array(h.length),d=[];o.position.y=-i,r.add(o);for(let w=0;w<a;w++)for(let v=0;v<l;v++){let _=w*(l+1)+v;d.push(_,_+1,_+l+1,_+1,_+l+2,_+l+1)}c.setAttribute("position",new Rn(h,3)),c.setAttribute("normal",new Rn(u,3)),c.setAttribute("uv",new Rn(new Float32Array(h.length/3*2),2)),c.setIndex(d);let f=Pe(c,s);f.frustumCulled=!1,r.add(f,Pe(new ve(t,14,10),s)),r.b=o;let p=new F,x=new F,m=new F,g=new F,b=new F,A=new F(1,0,0),y=new F;return r.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=i;let w=-i*1.12;for(let v=0;v<=a;v++){let _=v/a,S=1-_,C=t+(n-t)*_;x.set(p.x*_*_,2*_*S*w+p.y*_*_,p.z*_*_),m.set(2*_*p.x,2*(S-_)*w+2*_*p.y,2*_*p.z).normalize(),b.crossVectors(m,A).normalize(),g.crossVectors(b,m);for(let M=0;M<=l;M++){let T=M/l*2*Et,R=(v*(l+1)+M)*3;y.copy(g).multiplyScalar(Ds(T)).addScaledVector(b,Xn(T)),h[R]=x.x+y.x*C,h[R+1]=x.y+y.y*C,h[R+2]=x.z+y.z*C,u[R]=y.x,u[R+1]=y.y,u[R+2]=y.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},r.dobla(),r}function vd([i,e,t,n],s,r,o,a){let l=new K,c=new K,h=(t+n)/2;if(c.position.y=-i,a){let u=q(t*2,i+t*.4,t*2,s,.015),d=q(n*1.96,e,n*1.96,r,.015);u.position.y=-i/2,d.position.y=-e/2,l.add(u),c.add(d)}else l.add(Dh(i,t,h,s,o)),c.add(Dh(e,h,n,r,o));return l.add(c),l.b=c,l}var yd={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},p_={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function m_(i,e,t,n,s,r,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",h=(M,T,R,E,D,L)=>{i.beginPath(),i.ellipse(M,T,R,E,0,0,7),D&&(i.fillStyle=D,i.fill()),L&&(i.lineWidth=L,i.strokeStyle=c,i.stroke())},u=(M,T,R=c)=>{i.strokeStyle=R,i.lineWidth=T,i.beginPath(),i.moveTo(M[0],M[1]),M.length>4?i.quadraticCurveTo(M[2],M[3],M[4],M[5]):i.lineTo(M[2],M[3]),i.stroke()};i.clearRect(0,0,256,256),i.lineCap=i.lineJoin="round";let d=p_[t]??9,[f,p]=yd[t]??[0,0],[x,m]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],g={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],b=new Se(r.piel),A=M=>"#"+M.getHexString(),y=A(b.clone().multiplyScalar(.62)),w=A(b.clone().multiplyScalar(.72).lerp(new Se("#b0323a"),.35)),v=["tubo","hueco","palo"].includes(a)?c:r.pelo;if(r.barba&&(i.fillStyle=r.pelo,i.beginPath(),i.moveTo(26,128),i.quadraticCurveTo(44,160,84,158),i.quadraticCurveTo(128,142,172,158),i.quadraticCurveTo(212,160,230,128),i.lineTo(236,256),i.lineTo(20,256),i.fill()),["punto","toon","barro","anime"].includes(a))for(let M of[-1,1])h(128+M*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(h(202,150,20,20,"#e8564a66"),h(54,150,20,20,"#e8564a66"));for(let M of[-1,1]){let T=128+M*x,R=m;if(a==="goma"||a==="toon"){let N=a==="goma"?32:33,B=(a==="goma"?46:38)*(l?1.12:1);if(!n)h(T,R,N,B,a==="goma"?"#fff":A(b),6),u([T-N+4,R+8,T,R+24,T+N-4,R+8],7);else{h(T,R,N,B,"#fff",6);let k=T-M*7,G=R+9,W=l?.62:1;h(k,G,13*W,(a==="goma"?24:15)*W,c),a==="goma"?(i.fillStyle="#fff",i.beginPath(),i.moveTo(k,G-2),i.lineTo(k+20,G-22),i.lineTo(k+22,G-4),i.fill()):h(k+4,G-5,4.5,4.5,"#fff")}}else if(a==="anime"){let B=l?45:41;if(!n)u([T-32,R+8,T,R+26,T+32,R+8],8);else{i.save(),h(T,R,32,B,"#fff"),i.clip();let k=r.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],G=i.createLinearGradient(0,R-40,0,R+40);G.addColorStop(0,"#1a1430"),G.addColorStop(.45,k),G.addColorStop(1,"#f4f7ff"),i.fillStyle=G,i.beginPath(),i.ellipse(T-M*3,R+3,25,B-2,0,0,7),i.fill(),h(T-M*3,R+5,l?7:11,l?11:17,"#160f22"),i.restore(),h(T+8,R-16,10,12,"#fff"),h(T-10,R+18,5,6,"#ffffffdd"),u([T-32-2,R-14,T,R-B-14,T+32+2,R-14],9),u([T+M*32,R-14,T+M*42,R-22],7)}}else if(a==="humano"||a==="ukiyo"){let B=l?15:a==="ukiyo"?6:10.5;n?(i.save(),i.beginPath(),i.moveTo(T-21,R+1),i.quadraticCurveTo(T,R-B*1.7,T+21,R),i.quadraticCurveTo(T,R+B*1.35,T-21,R+1),i.fillStyle="#f7f4ef",i.fill(),i.clip(),h(T,R-1,10.5,10.5,r.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),h(T,R-1,5,5,"#0d0a0a"),h(T+3.5,R-5,2.6,2.6,"#fff"),i.restore(),u([T-21-1,R,T,R-B*1.75,T+21+1,R-1],5),a==="humano"&&u([T-21+2,R-9,T,R-B*1.7-9,T+21-2,R-9],2,y)):u([T-21,R+1,T,R+8,T+21,R+1],4,y)}else if(a==="heroe")n?(i.fillStyle="#fff",i.beginPath(),i.moveTo(T-M*21,R+9),i.lineTo(T-M*19,R-4),i.lineTo(T+M*24,R-(l?18:11)),i.lineTo(T+M*14,R+13),i.closePath(),i.fill(),h(T,R+1,l?5:8,l?5:9,"#1d4fa0"),h(T,R+1,4,4,c),u([T-M*22,R-3,T+M*26,R-(l?21:13)],7)):u([T-22,R+4,T+22,R+4],7),u([T+M*34,150,T+M*22,176],3,y);else if(a!=="barro")if(a==="hueco")n?(i.fillStyle=c,i.beginPath(),i.moveTo(T-24,R),i.quadraticCurveTo(T,R-(l?40:22),T+24,R),i.quadraticCurveTo(T,R+(l?30:12),T-24,R),i.fill()):u([T-22,R,T+22,R],8);else if(a==="tubo")n?(i.lineWidth=11,i.strokeStyle=c,i.beginPath(),t==="feliz"?i.arc(T,R+10,19,Et,2*Et):i.ellipse(T,R,l?20:13,l?24:19,0,0,7),i.stroke()):u([T-20,R+4,T+20,R+4],11);else{let N=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);n?(l&&h(T,R,21*N,25*N,"#fff",5),h(T,R,(l?8:11)*N,(l?8:a==="recorte"?11:14)*N,c),!l&&a!=="recorte"&&h(T+4*N,R-5*N,3.6*N,3.6*N,"#fff")):u([T-14*N,R,T,R+10,T+14*N,R],8)}let E={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,D={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(yd[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let N=a==="goma"?c:v;u([T-M*L,R-E+(t==="duda"&&M>0?2:f),T,R-E-6+(f+p)/2,T+M*L,R-E+(t==="duda"&&M>0?4:p)],D,N)}if(r.gafas){let N={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;i.lineWidth=a==="humano"?5:8,i.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",i.beginPath(),i.ellipse(T,R,Math.min(N,x+(N>40?6:-3)),N*.86,0,0,7),i.stroke(),M>0&&u([128-x+N*.9,R-4,128+x-N*.9,R-4],6)}}a==="goma"&&h(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(i.fillStyle=y,i.beginPath(),i.moveTo(128,116),i.lineTo(146,152),i.lineTo(118,152),i.fill()),a==="anime"&&u([128,168,125,172],4,y),a==="ukiyo"&&u([134,108,140,152,124,156],4,y);let _={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],S=a==="tubo"||a==="hueco"?c:"#5b1420",C=l?Math.max(s,.55):s;if(C>.15){let M=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*C,T=_*(l?.6:.9);i.fillStyle=S,i.beginPath(),["goma","toon","anime"].includes(a)&&!l?(i.moveTo(128-T,g-4),i.quadraticCurveTo(128,g+3,128+T,g-4),i.quadraticCurveTo(128+T*.7,g+M*1.25,128,g+M*1.25),i.quadraticCurveTo(128-T*.7,g+M*1.25,128-T,g-4)):i.ellipse(128,g,T,4+M*.8,0,0,7),i.fill(),S!==c&&(i.save(),i.clip(),h(128,g+M*1.1,T*.6,M*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(i.fillStyle="#fff",i.fillRect(128-T*.8,g-4-M,T*1.6,M*.95)),i.restore()),a==="humano"&&(i.lineWidth=6,i.strokeStyle=w,i.stroke())}else{let M=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),T={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(u([128-_,g-M*.4,128,g+M,128+_,g-M*.4-(t==="duda"?7:0)],T,["humano","ukiyo"].includes(a)?w:c),a==="goma"&&d>0)for(let R of[-1,1])u([128+R*_-8,g-M*.4-8,128+R*(_+8),g-M*.4+2],6);a==="humano"&&u([116,g+14,128,g+17,140,g+14],3,y)}}function bd(i,e,t,n,s,r){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,h=e.pelo==="puas",u=(x,m,g,b)=>i.add(Pe(e.facetas?new rn(1,0):new ve(1,16,12),r,x*o,s+m*a,g*l,Array.isArray(b)?b:o*b)),d=(x,m,g,b,A,y,w)=>{let v=Pe(new St(A*o,b*a,e.facetas?4:10),r,x*o,s+m*a,g*l);v.rotation.set(y,0,w),i.add(v)};if(t.peinado==="calvo")return;let f=new K;f.position.y=s,f.rotation.x=-.5;let p=Pe(new ve(1,c,14,0,2*Et,0,1.42),r);if(p.scale.set(o*1.07,a*1.07,l*1.09),r.side=zt,f.add(p),i.add(f),e.mono){u(0,1.12,-.35,[o*.34,a*.28,l*.34]),u(0,.98,-.3,o*.3);return}if(h){for(let x=0;x<7;x++){let m=(x-3)/3;d(m*.82,.62-Math.abs(m)*.22,.82-Math.abs(m)*.42,.62+n()*.3,.24,Et+.32,m*.5+(n()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,Et,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let m=x/9*2*Et;d(Ds(m)*.62,1+n()*.16,Xn(m)*.5-.18,.62+n()*.35,.3,Xn(m)*.7-.45,-Ds(m)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)u((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+n()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=Pe(new ve(1,c,16),r,0,s-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(i.add(x),!h)for(let m of[-1,1])i.add(Pe(new ve(1,14,12),r,m*o*(e.fina?.99:.97),s-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!h){u(0,.84,.3,[o*.82,a*.26,l*.6]);for(let m=0;m<8;m++){let g=(m-3.5)*.25;u(g,.84-g*g*.42+(g>.2?.05:0),.62-Math.abs(g)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let m=n()*2*Et,g=.22+n()*.8,b=Math.sqrt(Math.max(0,1.1-g*g)),A=Xn(m)*b;A>.45&&g<.62||u(Ds(m)*b,g,A-.05,.24+n()*.1)}}function Ph(i,e,t,n,s){let[r,o,a]=e.cab,l=(h,u,d,f,p=28)=>i.add(Pe(new He(h,u,d,p),n,0,f,-a*.05)),c=t+o*.72;if(s==="chistera")l(r*1.8,r*1.8,.02,c),l(r*1.12,r*1.02,o*1.7,c+o*.85);else if(s==="cono")l(.004,r*2.1,o*.95,c+o*.3,32);else{let h=Pe(new ve(1,28,12,0,2*Et,0,Et/2),n,0,t+o*.3,-a*.04,[r*1.14,o*.92,a*1.16]),u=Pe(new He(1,1,.16,24),n,0,t+o*.36,a*.9,[r*.85,o*.4,a*.75]);i.add(h,u)}}function Md(i,e){let t=i.peinado==="largo"&&["persona","nino"].includes(i.ser),n={...Ih[pi[e]],...t&&Lh[pi[e]],...wo(i)&&xd,...i.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=wo(i),r=cn(i.nombre+e),o=Math.floor(cn("forma"+i.nombre)()*3),a=i.ser==="robot",l=i.ser==="astronauta",c=n.lados??28,h=n.luz,u=(Y,ne={})=>{n.varillas&&(Y="#0b0809");let X=h?O("#0c1220",{r:.4,e:new Se(Y).lerp(new Se("#ffffff"),.12),ei:1.7}):O(Y,{r:.85,...ne});return n.facetas&&(X.flatShading=!0),n.plano&&(X.side=zt),X};n.blanca&&(i={...i,piel:"#fdfcf8"});let d=l?"#eef0f3":a?"#c9d2dc":i.bata??i.tunica??i.traje??i.armadura??i.ropa,f=l?"#dfe3e8":a?"#8d99a8":i.traje??(i.armadura&&"#"+new Se(i.armadura).multiplyScalar(.55).getHexString())??i.pantalon,p=a||i.armadura&&!i.tunica?{m:.7,r:.35}:{},x=u(d,p),m=u(f,p),g=i.armadura?u("#"+new Se(i.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):u(l?"#eef0f3":a?"#aeb9c6":i.piel,{r:.62,...a&&p}),b=i.mascara?u(i.mascara,{m:.72,r:.32}):u(a?"#aeb9c6":i.piel,{r:.62,...a&&p}),A=u(l?"#5a6470":a?"#59636f":n.negro?"#17151a":"#33291f",{r:.5}),y=u("#"+new Se(d).multiplyScalar(.68).getHexString()),w=u("#fbfaf6",{r:.7}),v=u("#17151a"),_=u(i.pelo,{r:.75}),S=new K,C=new K,M=new K,T=new K;C.position.y=n.cad,S.add(C),C.add(M),T.position.y=n.cuello,M.add(T);let[R,E,D]=n.cab.map((Y,ne)=>pi[e]==="toon"?Y*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][o][ne]:Y),L=d_[n.torso]?.[o]??n.torso,N=E*(n.miembro==="goma"||n.cubo?.92:.96);if(n.torso==="cubo"){let Y=new tt(new He(.4,.5,.6,4),x);Y.rotation.y=Et/4,Y.scale.z=1;let ne=new K;ne.add(Y),ne.scale.z=.56,ne.position.y=.3,Y.castShadow=Y.receiveShadow=!0,M.add(ne);let X=q(.66,.12,.37,A,.01);X.position.y=.02,C.add(X);let ge=q(.26,.2,.03,w,.01);ge.position.set(0,.36,.185),ge.rotation.x=-.07,M.add(ge)}else if(n.torso==="aro"){let Y=new _n([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([ne,X])=>new F(ne,X,0)),!0);M.add(Pe(new fn(Y,60,.034,10,!0),x)),M.add(Pe(new He(.03,.03,.1,10),x,0,.54,0))}else M.add(Rh(L,x,c,n.ez)),!n.hilo&&!n.faldon&&!n.mangas&&!n.sinPies&&!n.varillas&&L[1][1]>-.17&&C.add(Pe(new ve(1,c,12),m,0,-.01,0,[Math.min(L[2][0],n.torso==="geo"?.19:9)*1.02,.11,Math.min(L[2][0],.4)*n.ez*1.04]));let B=n.rc&&!n.luz&&Pe(new He(n.rc,n.rc*1.12,.16,c),g,0,n.cuello-.01,0);if(B&&M.add(B),n.faldon&&!l&&!a){let[Y,ne,X]=n.faldon,ge=Pe(new Zt([[Y,.12],[(Y+ne)/2,-X*.4],[ne,-X]].map(([xe,Fe])=>new ae(xe,Fe)),28,t?0:.42,t?2*Et:2*Et-.84),x);ge.scale.z=.72,C.add(ge),t||C.add(Pe(new ve(1,c,12),m,0,-.01,0,[.172,.11,.11])),x.side=zt,C.add(Pe(new ut(Y*.98,.018,8,28),y,0,.07,0,[1,1,1])),C.children.at(-1).rotation.x=Et/2,C.children.at(-1).scale.y=.7}if(n.solapa&&!l&&!a){let Y=Pe(new St(.075,.3,3),w,0,.42,.115);Y.rotation.set(Et+.12,0,0),Y.scale.z=.35,M.add(Y),M.add(Pe(new ve(1,12,8),v,0,.54,.125,[.045,.025,.02]))}if(pi[e]==="humano"&&!s&&!l&&!a){let Y=Pe(new ve(1,20,16),w,0,.4,.062,[.062,.2,.085]);M.add(Y);for(let X of[-1,1]){let ge=Pe(new St(.055,.3,3),y,X*.068,.43,.128);ge.rotation.set(Et+.1,0,X*-.2),ge.scale.z=.3,M.add(ge);let xe=Pe(new St(.04,.09,4),w,X*.04,.585,.07);xe.rotation.set(Et-.3,0,X*.7),M.add(xe)}for(let X of[.1,.19])M.add(Pe(new ve(.012,10,8),v,0,X,.105));let ne=Pe(new ut(.165,.02,8,32),v,0,0,0);ne.rotation.x=Et/2,ne.scale.y=.64,M.add(ne)}if(n.correa&&!l&&!a){let[Y,ne]=n.correa,X=Pe(new ut(Y,.026,8,36),u("#4a2f1c",{r:.5}),0,ne,0),ge=Pe(new Ot(.085,.075,.03),u("#e8b64c",{r:.35}),0,ne,Y*n.ez+.02);X.rotation.x=Et/2,X.scale.set(1,n.ez,1.4),M.add(X,ge)}if(n.alambre&&!l&&!a){let Y=Pe(new He(.243,.238,.25,36),m,0,-.03,0);Y.scale.z=n.ez,M.add(Y);let ne=Pe(new Ot(.2,.17,.03),m,0,.16,.172);ne.rotation.x=-.04,M.add(ne);for(let X of[-1,1]){let ge=Pe(new Yt(.021,.2,5,10),m,X*.095,.3,.148);ge.rotation.set(-.3,0,X*.12),M.add(ge,Pe(new ve(.02,12,10),u("#ffd34d",{r:.4}),X*.08,.215,.192))}}if(n.gola&&!l&&!a)for(let Y=0;Y<22;Y++){let ne=Y/22*2*Et;M.add(Pe(new ve(1,10,8),w,Ds(ne)*.13,.64,Xn(ne)*.115,[.035,.04,.035]))}if(n.bufanda&&!l&&!a){let Y=u("#"+new Se(d).offsetHSL(.45,.05,.06).getHexString()),ne=Pe(new ut(.15,.065,12,28),Y,0,.66,.01);ne.rotation.x=Et/2+.12;let X=Pe(new Yt(.055,.26,6,12),Y,.1,.47,.22);X.rotation.set(-.28,0,.12),M.add(ne,X)}if(n.obi&&!l&&!a){let Y=u("#"+new Se(d).offsetHSL(.5,0,.1).getHexString());M.add(Rh([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],Y,c,.76));for(let ne of[-1,1]){let X=Pe(new Yt(.018,.28,4,8),w,ne*.055,.48,.148);X.rotation.set(-.12,0,ne*-.42),M.add(X)}}if(n.cinto&&!l&&!a){let Y=Pe(new ut(.185,.035,10,28),v,0,.03,0);Y.rotation.x=Et/2,Y.scale.y=.62,M.add(Y,Pe(new He(.05,.05,.03,20),u("#ffc53d"),0,.03,.13)),M.children.at(-1).rotation.x=Et/2;let ne=Pe(new He(.1,.1,.02,5),w,0,.46,.19);ne.rotation.x=Et/2-.25,M.add(ne)}if(n.negro&&!l&&!a)for(let Y of[.06,.2])M.add(Pe(new ve(.035,14,10),w,0,Y,.262-Y*.1));if(pi[e]==="anime"&&!s&&!l&&!a){for(let Y of[-1,1]){let ne=Pe(new St(.055,.16,4),w,Y*.05,.4,.1);ne.rotation.set(Et,0,Y*.5),M.add(ne)}M.add(Pe(new St(.03,.2,4),u("#d8343f"),0,.3,.1)),M.children.at(-1).rotation.x=Et}if(n.remaches)for(let Y of[-1,1])M.add(Pe(new He(.018,.018,.02,12),v,Y*n.sb,n.hy,.75));for(let Y of n.remaches?M.children.slice(-2):[])Y.rotation.x=Et/2;let k=n.atleta&&!l&&!a,G=k&&!t&&(i.hace==="boxea"||i.boxeador),W=k&&(G?u(d,{r:.5}):m),te=k&&(G?w:x);if(k){let Y=G?g:x,ne=M.children.length;if(M.traverse(ge=>{G&&ge.material===x&&(ge.material=g)}),t)for(let ge of[-1,1])M.add(Pe(new ve(1,18,14),x,ge*.07,.4,.062,[.085,.085,.055]));else{for(let ge of[-1,1]){let xe=Pe(new ve(1,20,14),Y,ge*.1,.43,.098,G?[.112,.085,.058]:[.11,.085,.042]);xe.rotation.z=ge*.22,M.add(xe);let Fe=Pe(new Yt(.05,.13,6,12),g,ge*.125,.625,-.015);Fe.rotation.z=ge*1.05,M.add(Fe);let U=Pe(new ve(1,16,12),Y,ge*.175,.3,-.01,[.062,.17,.09]);U.rotation.z=ge*-.28,M.add(U)}if(G)for(let ge of[-1,1])for(let xe=0;xe<3;xe++)M.add(Pe(new ve(1,12,10),Y,ge*.042,.125+xe*.08,.074+xe*.013,[.046,.043,.026]))}for(let ge of M.children.slice(ne))ge.userData.bulto=!0;let X=Pe(new He(t?.165:.19,t?.205:.238,.11,32,1,!0),te,0,.085,0);te.side=zt,X.scale.z=.74,C.add(X,Pe(new ve(1,28,16),W,0,-.03,0,[t?.195:.213,.15,t?.14:.155]))}let ue=n.cubo||a?null:n.facetas?new rn(1,1):new ve(1,n.lados?10:36,n.lados?8:26);if(ue&&n.menton&&!n.facetas){let Y=ue.attributes.position;for(let ne=0;ne<Y.count;ne++){let X=Y.getY(ne);if(X<0){let ge=n.menton<1?1-.42*X*X:1+.16*-X*(1+X);Y.setX(ne,Y.getX(ne)*ge),n.menton<1&&Y.setZ(ne,Y.getZ(ne)*(1-.15*X*X))}}ue.computeVertexNormals()}let Ae=n.cubo||a?q(R*2,E*2,D*2,b,a?.05:.02):Pe(ue,b,0,0,0,[R,E,D]);if(Ae.position.y=N,Ae.userData.hecho=!0,h&&!a){Ae.geometry=new vs(1,40),Ae.material=new vn({color:"#070b14",roughness:1,side:zt});let Y=Pe(new ut(1,.13,12,60),u(i.piel),0,N,0,[R,E,R]);T.add(Y)}T.add(Ae);let j=new OffscreenCanvas(256,256),fe=j.getContext("2d"),Ce=new xn(j);Ce.colorSpace=Ut,Ce.anisotropy=4;let Te=n.cubo||a||h,he=1.06,je=Te?new Nt(2*R*.92,2*R*.92):new ve(1,28,24,Et/2-he,2*he,Et/2-he*.92,2*he*.92),ot=h||n.cara==="hueco"||a,Ze=new vn({map:Ce,transparent:!0,depthWrite:!1,roughness:.8,...ot&&{emissive:"#ffffff",emissiveMap:Ce,emissiveIntensity:h?1.6:.8}}),lt=new tt(je,Ze);if(lt.renderOrder=2,lt.receiveShadow=!0,Te)lt.position.set(0,N,h&&!a?.02:D+.006);else{lt.position.y=N;let Y=n.facetas?1:1.012;if(lt.scale.set(R*Y,E*Y,D*(n.facetas?1.03:Y)),ue&&n.menton&&!n.facetas){let ne=je.attributes.position;for(let X=0;X<ne.count;X++){let ge=ne.getY(X);if(ge<0){let xe=n.menton<1?1-.42*ge*ge:1+.16*-ge*(1+ge);ne.setX(X,ne.getX(X)*xe),n.menton<1&&ne.setZ(X,ne.getZ(X)*(1-.15*ge*ge))}}}}T.add(lt);let Mt=[];if(n.cara==="barro"&&!a&&(Mt=[-1,1].map(Y=>{let ne=new K;return ne.position.set(Y*R*.36,N+E*.26,D*.86),ne.add(Pe(new ve(R*.3,22,18),u("#fdfcf7",{r:.35})),Pe(new ve(R*.125,16,12),u("#141216",{r:.2}),-Y*R*.05,0,R*.22)),T.add(ne),ne})),!a){if(n.ojos&&!n.lados&&pi[e]!=="heroe"||pi[e]==="heroe"){let Y=Pe(new St(R*.17,E*.5,10),b,0,N-E*.02,D*.99);Y.rotation.x=-.2,Y.scale.z=.9,T.add(Y,Pe(new ve(R*.15,12,10),b,0,N-E*.22,D*1.06,[1.15,.8,1]))}else n.nariz&&T.add(Pe(new ve(n.nariz,18,14),u("#"+new Se(i.piel).lerp(new Se("#e0605a"),.3).getHexString()),0,N-E*(n.cara==="barro"?.12:.1),D*1.03,[1,.85,1]));if(n.ojos||n.orejas||n.cara==="heroe")for(let Y of[-1,1])T.add(Pe(new ve(1,14,12),b,Y*R*.99,N-E*.02,-D*.02,n.orejas?[R*.2,E*.24,D*.14]:[R*.12,E*.26,D*.22]))}if(l){let Y=Math.max(R,E,D)*1.42,ne=new tt(new ve(Y,32,24),new dn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),X=Pe(new ut(Y*.68,Y*.14,12,32),A,0,N-Y*.72,0);ne.renderOrder=3,ne.position.y=N,X.rotation.x=Et/2,T.add(ne,X)}else if(a){let Y=Pe(new He(.015,.015,.2),A,0,N+E+.08,0);T.add(Y,Pe(new ve(.05),O("#ff5a4f",{e:"#ff5a4f",ei:2}),0,N+E+.2,0))}else if(n.cubo){for(let[Y,ne]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])i.peinado==="calvo"&&T.add(Pe(new He(.07,.07,.06,18),b,Y*R,N+E+.03,ne*D));if(i.peinado!=="calvo"){let Y=(ne,X,ge,xe,Fe,U)=>{let P=q(ne,X,ge,i.gorro?y:_,.012);P.position.set(xe,Fe,U),T.add(P)};Y(R*2.12,.16,D*2.12,0,N+E,0),Y(R*2.12,E*1.2,.1,0,N+E*.3,-D-.01);for(let ne of[-1,1])Y(.05,E*.7,D*1.3,ne*(R+.015),N+E*.55,-D*.35);i.peinado==="largo"&&Y(R*2.12,E*2.3,.14,0,N-E*.5,-D-.03);for(let ne of[-.5,.5])for(let X of[-.5,.5])T.add(Pe(new He(.07,.07,.06,18),i.gorro?y:_,ne*R*1.05,N+E+.11,X*D*1.05));i.gorro&&Y(R*1.9,.05,.24,0,N+E*.82,D+.1),i.peinado==="cresta"&&Y(.12,.24,D*1.8,0,N+E+.16,0)}}else if(h){let Y=u(i.pelo==="#1b1719"?"#ff4fd8":i.pelo),ne=i.peinado==="calvo"?[]:i.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:i.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];ne.length&&T.add(Pe(new fn(new _n(ne.map(([X,ge])=>new F(X*R,N+ge*E,.01))),50,.028,10),Y))}else if(n.hilo){let Y=u(i.gorro?d:i.pelo);if(i.gorro)Ph(T,n,N,Y);else if(i.peinado!=="calvo"){let ne=i.peinado==="largo"?9:5;for(let X=0;X<ne;X++){let ge=(X-(ne-1)/2)/((ne-1)/2),Fe=i.peinado==="largo"?[[ge*.5,.95,0],[ge*1.2,.7,-.2],[ge*1.35,-.6,-.2]]:[[ge*.35,.92,.1],[ge*.7,1.2,.1],[ge*1.05+.12,1.32,.1]];T.add(Pe(new fn(new _n(Fe.map(([U,P,Z])=>new F(U*R,N+P*E,Z*D))),14,.022,8),Y))}}}else n.sombrero&&!(n.sombrero==="chistera"&&i.peinado==="largo")?(n.sombrero==="chistera"&&bd(T,n,i,r,N,_),Ph(T,n,N,n.sombrero==="cono"?y:v,n.sombrero)):(i.capucha||bd(T,n,i,r,N,_),i.gorro&&Ph(T,n,N,y));let ce=n.falda&&i.peinado==="largo"&&!l&&!a,Me=n.cubo,ye=n.negro&&!a&&!l||n.hilo||n.alambre?v:x,ke=n.negro&&!a&&!l||n.hilo||n.alambre?v:h?u(f):ce?g:m,Re=!l&&!a&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(pi[e])&&!ce&&pi[e]!=="heroe",ct=Y=>{let[ne,X,ge]=n.mano,xe=new K,Fe=n.guante&&!a?w:h?x:n.hilo||n.alambre?v:l?A:g;if(xe.add(Me?Object.assign(q(ne*1.9,X*2,ge*1.9,Fe,.015)):Pe(n.facetas?new rn(1,0):new ve(1,16,12),Fe,0,-X*.75,0,[ne,X,ge])),n.guante||n.dedos){for(let P of[-1,0,1])xe.add(Pe(new Yt(ne*.3,X*.42,5,10),Fe,P*ne*.58,-X*1.62,0));let U=Pe(new Yt(ne*.28,X*.35,5,10),Fe,-Y*ne*.95,-X*.8,ge*.4);U.rotation.z=-Y*.8,xe.add(U)}else if(n.ojos){let U=Pe(new Yt(ne*.32,X*.5,5,8),Fe,-Y*ne*.8,-X*.6,ge*.6);U.rotation.z=-Y*.4,xe.add(U)}if(n.guante){let U=Pe(new ut(ne*.5,ne*.24,10,20),Fe,0,0,0);U.rotation.x=Et/2,xe.add(U)}return xe},Ye=[-1,1].map(Y=>{let ne=n.brazo,X=n.miembro==="goma"?_d(ne,ye):vd(ne,x,Re?g:x,c,Me);if(k){let xe=t?.72:1;X.traverse(Fe=>{Fe.material===x&&(Fe.material=g)}),X.add(Pe(new ve(1,18,14),g,Y*.012,-.03,0,[.1*xe,.115*xe,.098*xe]),Pe(new ve(1,14,12),g,0,-.17,.026,[.064*xe,.1*xe,.064*xe])),X.b.add(Pe(new ve(1,14,12),g,0,-.075,0,[.066*xe,.1,.064*xe]))}X.position.set(Y*n.sb,n.hy,0);let ge=ct(Y);if(ge.position.y=-ne[1],X.b.add(ge),X.b.punta=ge,i.hace==="boxea"&&!a){let[xe,Fe]=n.mano,U=Math.max(xe*1.9,.1),P=u(Nh(i),{r:.35});ge.add(Pe(new ve(1,20,16),P,0,-Fe*.85,U*.12,[U,U*1.12,U*1.08]),Pe(new He(U*.72,U*.8,U*.7,18),P,0,U*.42,0))}if(n.mangas&&!l&&!a){let xe=Pe(new He(.075,.17,.3,20,1,!0),x,0,-.1,0);x.side=zt,xe.scale.z=.5,X.b.add(xe)}return M.add(X),X}),pt=[-1,1].map(Y=>{let ne=n.pierna,X=n.miembro==="goma"?_d(ne,ke):vd(ne,k?g:ke,k?g:ke,c,Me);if(X.position.set(Y*n.sp,0,0),k){let[,,ge]=ne,xe=Pe(new Zt([[ge*1.07,0],[ge*1.2,-.08],[ge*1.42,-.27],[ge*1.38,-.275]].map(U=>new ae(...U)),24),W);W.side=zt;let Fe=q(.012,.3,.05,te,.004);Fe.position.set(Y*ge*1.36,-.12,0),Fe.rotation.z=Y*.1,Fe.userData.hecho=!0,X.add(xe,Fe,Pe(new ve(ge*1.07,24,16),W,0,0,0)),X.b.add(Pe(new ve(1,14,12),g,0,-.13,-.032,[.066,.12,.062]))}if(n.sinPies)X.visible=!1;else{let[ge,xe,Fe]=n.pie,U=n.hilo?v:h?ke:A,P=Me?q(ge,xe,Fe,U,.012):Pe(n.facetas?new Ot(1,1,1):new ve(.5,20,14),U,0,0,0,n.facetas?[ge,xe,Fe]:[ge*1.05,xe*1.35,Fe*1.05]);P.position.set(0,-ne[1]-xe*.28,Fe*.22),X.b.add(P),X.b.punta=P,n.botas&&X.b.add(Dh(ne[1]*.45,ne[3]*1.5,ne[3]*1.45,U,c).translateY(-ne[1]*.5))}return C.add(X),X});if(ce&&(C.add(Rh([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],m,28,.85)),m.side=zt),n.base&&S.add(Pe(new He(.42,.46,.06,40),u(d,{r:.5}),0,.03,0)),n.varillas&&S.add(Pe(new He(.012,.012,1.2,8),v,.02,.3,-.4)),n.plano){for(let[Y,ne]of[[0,-1],[1,1]])Ye[Y].position.z=ne*.5,pt[Y].position.z=ne*.22;T.position.z=.1}if(i.mochila||l){let Y=n.brazo[2]+n.sb,ne=q(Y*1.1,.46,.2,u(l?"#e3e7ec":"#c9964a",{r:.9}),.06);ne.position.set(0,n.hy*.62,-(L[3]?.[0]??.2)*(n.ez??.6)-.1),M.add(ne)}Xl(i,{K:n,tr:M,cab:T,cad:C,bra:Ye,pie:pt,cy:N,P:Array.isArray(L?.[0])&&L.length>3?L:Wi.torso,M:u});let yt=n.cad+n.cuello+N+E,Ct=i.ser==="nino";Ct&&(S.scale.setScalar(.72),T.scale.setScalar(1.18)),n.plano&&(S.scale.z*=n.plano);let V="";return{e:{g:S,cad:C,tr:M,cab:T,bra:Ye,pie:pt,pinta:(Y,ne,X)=>{let ge=Y+ne+X.toFixed(1);if(ge!==V){V=ge,i.mascara&&!a?Wl(fe,Y,ne,i):m_(fe,a?{cara:"tubo"}:n,Y,ne,X,i,Math.floor(cn("ojo"+i.nombre)()*5)),a&&(fe.globalCompositeOperation="destination-over",fe.fillStyle="#10151d",fe.beginPath(),fe.roundRect(14,34,228,190,40),fe.fill(),fe.globalCompositeOperation="source-over"),Ce.needsUpdate=!0;for(let xe of Mt)xe.scale.set(Y==="sorpresa"||Y==="miedo"?1.2:1,ne?Y==="sorpresa"||Y==="miedo"?1.2:1:.12,1)}}},K:n,ca:lt,alto:Ct?yt*.75:yt,libro:1.12*(n.cad+n.hy)/1.36-(n.cab[0]>.26&&!n.plano&&!n.rigido?.1:0)}}function Sd({e:i,K:e,ca:t},n,s,r){let{g:o,cad:a,tr:l,cab:c,bra:h,pie:u}=i,d=n.hace,f=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(h[1].rotation.z-=.62,d==="celebra"&&(h[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of h)p.rotation.x+=.42;if(e.plano){let p=r||0,x=(m,g,b)=>{let A=f&&!p?-Math.abs(m.rotation.x)*.8:m.rotation.x;m.rotation.set(0,0,m.rotation.z-A*(p||-g*b))};for(let[m,g]of[[0,-1],[1,1]])x(h[m],g,-.8),x(h[m].b,g,-.8),x(u[m],g,-.45),x(u[m].b,g,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,f&&(l.rotation.z+=.05*Xn(s*7))}if(e.rigido){for(let p of u)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of h)p.b.rotation.set(-.35,0,0);f&&(a.rotation.z=.07*Xn(s*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,f){let p=s*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(Xn(p)),o.rotation.z=.13*Xn(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=f?s*(d==="corre"?19.5:11.9):s*5.2,m=d==="duerme"?.01:.022*p*Xn(x);l.scale.set(1-m*.7,1+m,1-m*.7),c.scale.set((1-m*.5)*(n.ser==="nino"?1.18:1),(1+m*.8)*(n.ser==="nino"?1.18:1),(1-m*.5)*(n.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*Xn(x*.5),f&&(o.position.y*=1+.5*p)}for(let p of[...h,...u])p.dobla?.()}var _e=Math.sin,yr=Math.cos,Nn=Math.PI,ql=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ao=i=>(i=ql(i),i*i*(3-2*i));function g_(i,e,t,n,s){i.clearRect(0,0,256,256);let r=s.ser==="robot",o=r?"#7ef7e6":"#1d1a1f";r&&(i.fillStyle="#10151d",i.beginPath(),i.roundRect(18,34,220,180,40),i.fill()),i.strokeStyle=i.fillStyle=o,i.lineWidth=10,i.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let h of[-1,1]){let u=128+h*48;t?l?(i.fillStyle=r?o:"#fff",i.beginPath(),i.ellipse(u,a,24,30,0,0,7),i.fill(),i.lineWidth=5,i.stroke(),i.lineWidth=10,i.fillStyle=r?"#10151d":o,i.beginPath(),i.arc(u,a+2,9,0,7),i.fill()):(i.fillStyle=o,i.beginPath(),i.ellipse(u,a,13,20,0,0,7),i.fill(),i.fillStyle="#fff",i.beginPath(),i.arc(u+4,a-8,5,0,7),i.fill()):(i.beginPath(),i.moveTo(u-17,a+2),i.quadraticCurveTo(u,a+12,u+17,a+2),i.stroke());let[d,f]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:h<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];i.strokeStyle=r?o:s.pelo,i.lineWidth=11,i.beginPath(),i.moveTo(u-h*22,a-40+f*-.2+(e==="enfado"?14:d*.6)),i.lineTo(u+h*22,a-40+(e==="enfado"?-6:f)),i.stroke(),i.strokeStyle=o,i.lineWidth=10}let c=176;if(n>.15)i.fillStyle=r?o:"#5b1820",i.beginPath(),i.ellipse(128,c,l?17:26,6+19*n,0,0,7),i.fill(),!r&&n>.5&&(i.fillStyle="#e8717a",i.beginPath(),i.ellipse(128,c+11*n,14,7*n,0,0,7),i.fill());else{let h={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(i.fillStyle=r?o:"#5b1820",i.beginPath(),i.ellipse(128,c,13,17,0,0,7),i.fill()):(i.beginPath(),i.moveTo(98,c-h*.2),i.quadraticCurveTo(128,c+h,158,c-h*.2-(e==="duda"?8:0)),i.stroke())}if(!r){i.fillStyle="#ff5a5a30";for(let h of[-1,1])i.beginPath(),i.ellipse(128+h*76,146,18,11,0,0,7),i.fill()}if(s.gafas){i.strokeStyle="#20242c",i.lineWidth=8;for(let h of[-1,1])i.beginPath(),i.roundRect(128+h*48-34,a-28,68,56,18),i.stroke();i.beginPath(),i.moveTo(114,a),i.lineTo(142,a),i.stroke()}s.barba&&(i.fillStyle=s.pelo,i.beginPath(),i.moveTo(128,154),i.quadraticCurveTo(176,150,172,168),i.quadraticCurveTo(128,160,84,168),i.quadraticCurveTo(80,150,128,154),i.fill(),i.beginPath(),i.ellipse(128,212,40,20,0,0,7),i.fill())}function Fh(i,e,t,n,s,r,o){let a=new K,l=new K,c=q(i,e+i*.3,i,n,i*.3),h=q(i*.94,t,i*.94,s,i*.3);if(c.position.y=-e/2,l.position.y=-e,h.position.y=-t/2,l.add(h),r){let u=q(...r,o,Math.min(...r)*.35);u.position.set(0,-t-r[1]*.1,r[2]>i*1.2?i*.3:0),l.add(u),l.punta=u}return a.add(c,l),a.b=l,a}function wd(i,e){if(pi[e]){let L=Md(i,e),N=Td(L.e,i),B={e:L.e,K:L.K,g:L.e.g,mano:L.e.bra[1].b,alto:L.alto,libro:L.libro,plano:!!L.K.plano,lado:0,pon:(k,G)=>{let W=N(k,G);return Sd(L,i,k,B.lado),W}};return B}let t=wo(i),n=L=>"#"+new Se(L).multiplyScalar(.55).getHexString(),s=i;t&&(i={...i,ropa:i.bata??i.tunica??i.traje??i.armadura??i.ropa,pantalon:i.traje??(i.armadura&&n(i.armadura))??i.pantalon});let r=i.armadura&&!i.tunica,o=new K,a=cn(i.nombre),l=i.ser==="robot",c=i.ser==="astronauta",h=O(c?"#eef0f3":l?"#c9d2dc":i.ropa,l||r?{m:.7,r:.35}:{r:.85}),u=O(c?"#dfe3e8":l?"#8d99a8":i.pantalon,l?{m:.7,r:.4}:{r:.9}),d=O(c?"#eef0f3":l?"#aeb9c6":i.mascara??i.piel,i.mascara?{m:.7,r:.32}:{r:.7}),f=i.armadura?O(n(i.armadura),{m:.6,r:.4}):O(c||l?"#aeb9c6":i.piel,{r:.7}),p=O(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=O(new Se(c?"#d5dae0":i.ropa).multiplyScalar(.72),{r:.9}),m=new K;m.position.y=.76,o.add(m);let g=new K;m.add(g);let b=q(.66,.66,.38,h,.09);b.position.y=.33,g.add(b);let A=q(.68,.1,.4,l||c?p:O("#4a3020"),.03);if(A.position.y=.05,g.add(A),!(t&&!i.bata&&!l&&!c))if(!l&&!c){let L=q(.2,.56,.03,O("#f4f1ea"),.01);L.position.set(0,.37,.19),g.add(L);for(let N of[-1,1]){let B=q(.13,.13,.03,x,.02);B.position.set(N*.22,.42,.195),g.add(B)}}else{let L=q(.3,.18,.04,O(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);L.position.set(0,.4,.2),g.add(L)}let y=new K;y.position.y=.68,g.add(y);let w=q(.56,.54,.52,d,l?.06:.13);w.position.y=.28,y.add(w);let v=new OffscreenCanvas(256,256),_=v.getContext("2d"),S=new xn(v);S.colorSpace=Ut;let C=new tt(new Nt(.5,.5),new vn({map:S,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:S,emissiveIntensity:.8}}));if(C.position.set(0,.28,.263),y.add(C),c){let L=new tt(new ve(.44,32,24),new dn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));L.renderOrder=3,L.position.y=.3;let N=new tt(new ut(.3,.06,12,32),p);N.rotation.x=Nn/2,N.position.y=.02,y.add(L,N),w.material=O(i.piel,{r:.7})}else if(l){let L=new tt(new He(.015,.015,.2),p),N=new tt(new ve(.05),O("#ff5a4f",{e:"#ff5a4f",ei:2}));L.position.y=.64,N.position.y=.76,y.add(L,N)}else{let L=O(i.pelo,{r:.95}),N=(k,G,W,te,ue,Ae,j=0,fe=0)=>{let Ce=q(k,G,W,L,Math.min(k,G,W)*.35);Ce.position.set(te,ue,Ae),Ce.rotation.set(fe,0,j),y.add(Ce)};if(i.capucha&&(i={...i,peinado:"calvo"}),i.peinado!=="calvo"){N(.6,.16,.56,0,.56,-.01),N(.6,.34,.12,0,.4,-.25);for(let k of[-1,1])N(.07,.2,.4,k*.285,.42,-.06);for(let k=0;k<6;k++)N(.16,.12+a()*.07,.17,-.24+k*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(i.peinado==="largo"){N(.62,.7,.14,0,.16,-.27);for(let k of[-1,1])N(.1,.52,.3,k*.3,.2,-.12)}if(i.peinado==="cresta")for(let k=0;k<7;k++)N(.15,.24,.15,(a()-.5)*.3,.66,.2-k*.075,(a()-.5)*.6,-.3);if(i.peinado==="rizado")for(let k=0;k<20;k++){let G=new tt(new ve(.09+a()*.04,10,8),L);G.castShadow=!0,G.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),y.add(G)}if(i.gorro){let k=O(x.color.clone().multiplyScalar(1.2),{r:.9}),G=q(.62,.2,.58,k,.09),W=q(.5,.05,.26,k,.02);G.position.y=.62,W.position.set(0,.55,.38),y.add(G,W)}let B=q(.07,.08,.06,d,.02);B.position.set(0,.23,.28),y.add(B)}let M=[-1,1].map(L=>{let N=Fh(.2,.33,.31,h,l||c?h:x,[.19,.17,.19],c?p:l?d:f);return N.position.set(L*.44,.6,0),g.add(N),N}),T=[-1,1].map(L=>{let N=Fh(.25,.37,.32,u,u,[.25,.13,.36],p);return N.position.set(L*.17,0,0),m.add(N),N});if(!l&&!c&&Xl(s,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:g,cab:y,cad:m,bra:M,pie:T,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(L,N={})=>O(L,{r:.85,...N})}),i.mochila||c){let L=q(.5,.56,.24,O(c?"#e3e7ec":"#c9964a",{r:.9}),.07);L.position.set(0,.38,-.32),g.add(L)}if(i.ser==="nino"&&o.scale.setScalar(.72),i.hace==="boxea"||i.boxeador)for(let L of M){let N=q(.29,.28,.3,O(Nh(i),{r:.45}),.11);N.position.set(0,-.34,.02),L.b.add(N)}let R="",D={g:o,cad:m,tr:g,cab:y,bra:M,pie:T,pinta:(L,N,B)=>{let k=L+N+B.toFixed(1);k!==R&&(R=k,i.mascara?Wl(_,L,N,i):g_(_,L,N,B,i),S.needsUpdate=!0)}};return{e:D,g:o,mano:M[1].b,alto:i.ser==="nino"?1.45:2,pon:Td(D,i)}}function Td(i,e){let t=[[i.g,0],[i.cad,0],[i.tr,.02],[i.cab,.07],...i.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...i.pie.flatMap(o=>[[o,0],[o.b,.01]])],n=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],s=()=>{},r=e.hace==="duerme";return(o,a)=>{if(r)return Uh(i,e,o,a);let l=0,c=t.map(()=>[0,0,0]),h=[...new Set(t.flatMap(([,d])=>n.map(([f])=>+(f-d).toFixed(3))))];for(let d of h){let f=t.map(([,x],m)=>[m,n.find(([g])=>+(g-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);Uh({...i,pinta:s},e,o+d,a);let p=n.find(([x])=>x===d)?.[1]??0;l+=i.g.position.y*p;for(let[x,m]of f){let g=t[x][0].rotation;c[x][0]+=g.x*m,c[x][1]+=g.y*m,c[x][2]+=g.z*m}}let u=Uh(i,e,o,a);return i.g.position.y=l,t.forEach(([d],f)=>d.rotation.set(...c[f])),u}}function Uh(i,e,t,n){let{g:s,cad:r,tr:o,cab:a,bra:[l,c],pie:[h,u]}=i,d=[...e.nombre].reduce((T,R)=>T+R.codePointAt(0),0)%17,f=t+d*.37,p=e.hace,x=0,m=0,g=0,b=e.cara,A=0,y=0,w=(T,R=0,E=0,D=0)=>T.rotation.set(R,E,D),v=(T,R)=>{T.b.rotation.set(-R,0,0)},_=(T,R)=>{T.b.rotation.set(R,0,0)};w(r),w(o,.02*_e(f*1.7),.04*_e(f*.6)),w(a,.05*_e(f*1.1),.16*_e(f*.7)+.08*_e(f*1.9),.03*_e(f*.9)),w(l,.05*_e(f*1.5),0,-.1),w(c,-.05*_e(f*1.5+1),0,.1),v(l,.22),v(c,.22),w(h,0,0,-.04),w(u,0,0,.04),_(h,0),_(u,0),o.scale.set(1,1+.008*_e(f*2.2),1),s.rotation.x=s.rotation.z=0;let S=["habla","explica","saluda","senala"].includes(p),C=S?ql(_e(f*13)*.5+_e(f*7.3)*.5+.25)*(_e(f*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let T=p==="corre",R=f*2*Nn*(T?1.55:.95),E=T?.95:.55,D=(L,N)=>{w(L,-E*_e(R+N)),_(L,(T?1.5:.85)*Math.max(0,yr(R+N))+.08)};D(h,0),D(u,Nn),w(l,E*_e(R),0,-.08),w(c,-E*_e(R),0,.08),v(l,T?1.5:.4),v(c,T?1.5:.4),w(o,T?.22:.06,.1*_e(R)),x=(T?.1:.04)*Math.abs(yr(R)),m=t*(T?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let T=p==="explica"?1:.6;w(c,-.55*T-.4*T*_e(f*2.1),0,.25+.15*_e(f*1.3)),v(c,1.1+.45*_e(f*2.7)),w(l,-.45*T-.35*T*_e(f*1.7+2),0,-.22),v(l,1+.4*_e(f*2.3+1)),a.rotation.x+=.07*_e(f*3.1),r.rotation.y=.1*_e(f*.8)}else if(p==="saluda")w(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*_e(f*9)),a.rotation.z=.1;else if(p==="senala"){let T=Ao(t/.35);w(c,-1.45*T,-.25,.35*T),v(c,.05),w(l,.1,0,-.35),v(l,1.2),o.rotation.y=-.15*T,c.rotation.x+=.05*_e(f*5)}else if(p==="piensa")w(c,-1,-.45,0),v(c,2.1),w(l,-.5,.5,0),v(l,1.5),a.rotation.set(-.12+.06*_e(f),.3*_e(f*.8),.14);else if(p==="celebra"){let T=f*2*Nn*1.6;x=.34*Math.abs(_e(T/2)),w(l,0,0,-2.7+.25*_e(T)),w(c,0,0,2.7-.25*_e(T)),v(l,.2),v(c,.2),_(h,.5*Math.abs(_e(T/2))),_(u,.5*Math.abs(_e(T/2)))}else if(p==="salta"){let T=(t%1.15+1.15)%1.15/1.15,R=ql((T-.22)/.56),E=4*R*(1-R);x=E*1.05-(T<.22?.16*_e(T/.22*Nn):T>.78?.16*_e((T-.78)/.22*Nn):0);let D=T<.22||T>.78?1:0;_(h,D*.7+E*.9),_(u,D*.7+E*.4),w(h,-D*.4-E*.5),w(u,-D*.4+E*.2),w(l,0,0,-.4-E*2),w(c,0,0,.4+E*2)}else if(p==="baila"){let T=f*2*Nn*.95;x=.09*_e(T)**2,w(r,0,.42*_e(T/2),.12*_e(T)),o.rotation.y+=.22*_e(T/2-.5),o.rotation.z=-.1*_e(T-.3),w(l,-1.2-.6*_e(T),0,-.5),w(c,-1.2+.6*_e(T),0,.5),v(l,1.3),v(c,1.3),_(h,.3+.3*_e(T)),_(u,.3-.3*_e(T)),w(h,-.15-.15*_e(T)),w(u,-.15+.15*_e(T)),a.rotation.z=.15*_e(T)}else if(p==="boxea"){let T=0,R=0,E=1;for(let G of[...e.golpea??[],...e.recibe??[]])E=Math.min(E,Ao(Math.abs(t-G.c)/.3-.6));for(let G of e.golpea??[]){let W=t-G.c,te=W<0?Ao(1+W/.2):Ao(1-(W-.08)/.3);te>T&&(T=te,R=G.zona==="cuerpo"?1:0)}let D=f*.62%1,L=(G,W)=>{let te=(D-G)/W;return Math.abs(te)<1?Ao(1-Math.abs(te)):0},N=Math.max(L(.2,.1),L(.42,.1))*E,B=Math.max(L(.62,.13)*E,T),k=_e(f*7.8);x=.035*Math.abs(k)-.05-.12*T*R,A=.24*T,w(o,.16+.08*B,.3-.28*N-.85*B,.03*k),w(a,-.02,-.22+.25*N+.7*B,.05*_e(f*3.9)),w(l,-.75-.82*N,-.1,-.12*(1-N)),v(l,2.05-1.95*N),w(c,-.7-(.87-.5*R)*B-.42*T*(1-R),.1,.14*(1-B)),v(c,2.15-(2.05-.75*R)*B),w(h,-.34-.1*N,0,-.1),_(h,.36+.1*k),w(u,.22+.12*B,0,.1),_(u,.3-.1*k)}else if(p==="cae")s.rotation.x=-.5+.25*_e(f*2),s.rotation.z=.5*_e(f*1.6),x=1.6+.2*_e(f*2),w(l,-.6+_e(f*11)*.7,0,-1.9),w(c,-.6+_e(f*11+2)*.7,0,1.9),w(h,.5*_e(f*9)),w(u,-.5*_e(f*9)),_(h,.8),_(u,.6);else if(p==="sentado"||p==="escribe")x=.52-r.position.y,w(h,-1.5,0,-.05),w(u,-1.5,0,.05),_(h,1.5),_(u,1.5),p==="escribe"&&(w(l,-.95+.05*_e(f*17),.15,0),w(c,-.95+.05*_e(f*19+1),-.15,0),v(l,.55+.1*_e(f*23)),v(c,.55+.1*_e(f*21)),o.rotation.x=.1,a.rotation.x=.1+.04*_e(f*2));else if(p==="trepa"){let T=f*2*Nn*.8;g=t*.75,w(l,-2.6+.35*_e(T),0,-.05),w(c,-2.6-.35*_e(T),0,.05),v(l,.5+.4*_e(T)),v(c,.5-.4*_e(T)),w(h,-.9+.4*_e(T+Nn)),w(u,-.9+.4*_e(T)),_(h,1.3-.3*_e(T)),_(u,1.3+.3*_e(T)),a.rotation.x=-.35}else if(p==="mira-arriba")w(a,(e.peinado==="largo"?-.14:-.5)+.04*_e(f),.12*_e(f*.7)),o.rotation.x=-.1,w(c,-2.1,-.5,.2),v(c,1.5);else if(p==="asustado"){let T=.022*_e(t*23)+.012*_e(t*37);s.rotation.z=T,w(l,-1.5,.3,-.2),w(c,-1.5,-.3,.2),v(l,1.9),v(c,1.9),o.rotation.x=-.12,_(h,.25),_(u,.25),w(h,-.15),w(u,-.12)}else if(p==="triste")o.rotation.x=.22,w(a,.42+.04*_e(f),.1*_e(f*.6)),w(l,-.12),w(c,-.12),v(l,.1),v(c,.1);else if(p==="empuja"){let T=f*5;w(o,.4),w(l,-1.75),w(c,-1.75),v(l,.25),v(c,.25),w(h,-.5*_e(T)),w(u,.5*_e(T)),_(h,.3+.4*Math.max(0,yr(T))),_(u,.3+.4*Math.max(0,-yr(T))),m=t*.5}else p==="lee"?(w(l,-.9,.3,0),w(c,-.9,-.3,0),v(l,1.1),v(c,1.1),w(a,.3+.03*_e(f),.12*_e(f*1.1))):p==="flota"?(x=.7+.18*_e(f*.9),s.rotation.z=.16*_e(f*.5),s.rotation.x=-.15+.12*_e(f*.7),w(l,-.3+.3*_e(f*.8),0,-.75),w(c,-.3+.3*_e(f*.8+2),0,.75),w(h,-.3+.2*_e(f)),w(u,.1+.2*_e(f+2)),_(h,.5),_(u,.7)):p==="duerme"&&(s.rotation.x=-Nn/2,x=.25,o.scale.z=1+.05*_e(f*1.6),a.rotation.set(0,0,0));for(let T of e.recibe??[]){let R=t-T.c;if(R<=0)continue;let E=(1-Math.exp(-R*26))*(T.que==="ko"?1:Math.exp(-R*2.3)),D=T.zona==="cuerpo";if(!(E<.01)){o.rotation.x+=(D?.6:-.5)*E,a.rotation.x+=(D?.35:-.85)*E,a.rotation.y+=.5*E,a.rotation.z+=.25*E,A-=(D?.16:.26)*E;for(let[L,N]of[[l,-1],[c,1]])L.rotation.z+=N*.75*E,L.rotation.x*=1-.4*E,L.b.rotation.x*=1-.6*E;if(b=R<.5||T.que==="ko"?"miedo":b,T.que==="ko"){let L=ql(R/.7),N=L*L;s.rotation.x=-Nn/2*N,x=.2*N+(R>.7?.12*Math.abs(_e((R-.7)*9))*Math.exp(-(R-.7)*5):0),o.rotation.x+=.42*N,a.rotation.x+=.5*N;for(let B of[h,u])B.rotation.x*=1-N,B.b.rotation.x*=1-N;y=L}}}r.position.z=A,s.position.y=x+g;let M=p==="duerme"||(t+d*.4)%3.1<.12;return i.pinta(b,!M&&y<.8,C),m}function Ad(i){let e=new K,t=i.ser==="gato",n=O(i.pelo,{r:.95}),s=O(new Se(i.pelo).lerp(new Se("#fff"),.55),{r:.95}),r=O("#1b1719",{r:.4}),o=new K;o.position.y=.46,e.add(o);let a=q(.36,.34,.82,n,.12);o.add(a);let l=new K;l.position.set(0,.26,.46),o.add(l),l.add(q(.4,.36,.36,n,.12));let c=q(.2,.16,t?.1:.24,s,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let h=q(.08,.06,.05,r,.02);h.position.set(0,-.02,t?.26:.38),l.add(h);let u=[-1,1].map(x=>{let m=new tt(new ve(.036,12,10),r);m.position.set(x*.1,.05,.18),l.add(m);let g=t?new tt(new St(.08,.17,4),n):q(.1,.24,.06,n,.03);return g.position.set(x*(t?.13:.21),t?.24:.06,0),g.castShadow=!0,l.add(g),m}),d=new K;d.position.set(0,.12,-.42);let f=q(.08,.42,.08,n,.035);f.position.y=.2,d.add(f),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,m])=>{let g=Fh(.12,.2,.2,n,s,[.13,.07,.17],s);return g.position.set(x,-.08,m),o.add(g),g});return{g:e,mano:l,alto:.95,pon(x){let m=i.hace,g=m==="corre",b=g||m==="camina",A=x*2*Nn*(g?2.2:1.2);p.forEach((w,v)=>{let _=[0,Nn,Nn,0][v];w.rotation.x=b?-(g?.9:.5)*_e(A+_):0,w.b.rotation.x=b?.9*Math.max(0,yr(A+_)):0}),d.rotation.set(-.6,0,.5*_e(x*(t?2:9))),l.rotation.set(.06*_e(x*2),.25*_e(x*.9),.12*_e(x*1.3)),u.forEach(w=>{w.scale.y=x%2.9<.1?.1:1});let y=b?.05*Math.abs(yr(A)):0;if(m==="salta"||m==="celebra"){let w=x%.8/.8;y=1.6*w*(1-w)}return o.rotation.x=0,m==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=y,b?x*(g?3.6:1.35):0}}}var Rt=Math.PI,jt=Math.sin,os=Math.cos,Yl=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ns=i=>(i=Yl(i),i*i*(3-2*i)),Eo={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},Oh=new Map;function x_(i){if(Oh.has(i))return Oh.get(i);let[e,t,n]=Eo[i],s=512,r=new OffscreenCanvas(s,s),o=r.getContext("2d"),a=cn("capa"+i),l=h=>{for(let u of[-s,0,s])for(let d of[-s,0,s])o.save(),o.translate(u,d),h(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,s,s),o.strokeStyle=o.fillStyle=t,n==="celdas")for(let h=0;h<8;h++)for(let u=0;u<8;u++){let d=[u*64+(h%2?32:0)+a()*8,h*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(n==="bolas")for(let h=0;h<70;h++){let u=[a()*s,a()*s,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...u,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...u,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(u[0]-u[2]*.35,u[1]-u[2]*.35,u[2]*.18,0,7),o.fill(),o.restore()})}if(n==="fibras")for(let h=0;h<26;h++){let u=h/26*s;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=s;d+=16)o.lineTo(d,u+5*jt(d/s*Rt*4+h));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<s;d+=26)o.fillRect(d,u+6,3,10)}if(n==="poros")for(let h=0;h<90;h++){let u=[a()*s,a()*s,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...u,0,7),o.fill()})}if(n==="motas")for(let h=0;h<520;h++){o.globalAlpha=.25+a()*.5;let u=3+a()*a()*22;o.beginPath(),o.ellipse(a()*s,a()*s,u,u*.7,a()*3,0,7),o.fill()}if(n==="ondas")for(let h=0;h<12;h++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let u=0;u<=s;u+=8)o.lineTo(u,h/12*s+9*jt(u/s*Rt*6+h*2));o.stroke()}if(n==="ladrillos"){o.lineWidth=8;for(let h=0;h<8;h++){o.beginPath(),o.moveTo(0,h*64),o.lineTo(s,h*64);for(let u=0;u<5;u++)o.moveTo(u*128+(h%2?64:0),h*64),o.lineTo(u*128+(h%2?64:0),h*64+64);o.stroke()}}if(n==="liso"){o.globalAlpha=.35;for(let h=0;h<5;h++)o.fillRect(0,h*104+20,s,10+a()*20)}let c=new xn(r);return c.colorSpace=Ut,c.wrapS=c.wrapT=Ln,c.repeat.set(.72,.72),c.anisotropy=8,Oh.set(i,c),c}var Gt=(i,e,t,n,s=0,r=32)=>Q(new He(i,e,t,r),n,0,s,0),Zl={flecha:()=>{let i=new K,e=Q(new St(.2,.55,4),Ve("metal","#dfe5ec"),0,.275,0);e.rotation.x=Rt,e.scale.z=.35,i.add(e,Gt(.06,.06,.16,O("#4a4f58",{m:.6,r:.4}),.6),Gt(.045,.045,2.6,O("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let n=new K,s=q(.02,.55,.2,O("#d8353b",{r:.7}),.005);s.position.set(0,3,.12),n.add(s),n.rotation.y=t*Rt*2/3,i.add(n)}return i},aguja:()=>{let i=new K,e=Ve("metal","#e3e9f0"),t=Q(new St(.05,.4,20),e,0,.2,0);return t.rotation.x=Rt,i.add(t,Gt(.05,.05,1.2,e,1),Gt(.13,.1,.2,O("#2f8fe0"),1.68),Gt(.24,.24,1.3,new dn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Gt(.21,.21,.8,O("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),i},clavo:()=>{let i=new K,e=Ve("metal","#b9c2cc"),t=Q(new St(.1,.35,24),e,0,.175,0);return t.rotation.x=Rt,i.add(t,Gt(.1,.1,1.7,e,1.2),Gt(.28,.28,.1,e,2.1)),i},taladro:()=>{let i=new K,e=Ve("metal","#cfd7e0"),t=Q(new St(.17,.3,28),e,0,.15,0);t.rotation.x=Rt,i.add(t,Gt(.1,.1,2,e,1.3));let n=[];for(let s=0;s<=90;s++)n.push(new F(os(s/90*Rt*12)*.13,.3+s/90*1.9,jt(s/90*Rt*12)*.13));return i.add(Q(new fn(new _n(n),220,.05,8),e),Gt(.28,.2,.5,O("#2b2f38",{r:.5}),2.5),Gt(.42,.36,.7,O("#f5b81f",{r:.4}),3.1)),i.giro=16,i},raiz:()=>{let i=new K,e=O("#8a6239",{r:1}),t=cn("raiz");for(let n=0;n<9;n++){let s=n/9*Rt*2,r=n?.5+t()*.7:0,o=n?.5+t()*1.2:2.4;i.add(Q(new fn(new _n([new F(0,n?o+.5:2.6,0),new F(os(s)*r*.5,o,jt(s)*.1),new F(os(s)*r,n?o-.45:0,jt(s)*.1)]),24,n?.035:.09,8),e))}return i.add(Q(new rn(.6,1),O("#4c9a3c",{plano:!0}),0,3,0)),i},gota:()=>{let i=[];for(let t=0;t<=24;t++){let n=t/24;i.push(new ae(jt(n*Rt)*.3*(1-n*.62)+.001,n))}let e=new K;return e.add(Q(new Zt(i,32),O("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let i=new K;return i.add(Gt(.05,.05,4,new sn({color:new Se("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),Q(new ve(.13,24,16),new sn({color:new Se("#fff0c0").multiplyScalar(5),toneMapped:!1}))),i}};function Ed(i){let e=new K,t=3.3,n=.62,s=i.capas,r=2.9,o=s.reduce((p,x)=>p+Eo[x.capa][3],0),a=(p,x)=>p===0?0:(p===s.length?.035:.055)*(jt(x*3.1+p*2.3)+.5*jt(x*7.3+p)),l=[],c=0;[...s].reverse().forEach((p,x)=>{let[m,,,g]=Eo[p.capa],b=g/o*r,A=new $t,y=40,w=M=>(M/y-.5)*t;for(let M=0;M<=y;M++)A[M?"lineTo":"moveTo"](w(M),c+a(x,w(M)));for(let M=y;M>=0;M--)A.lineTo(w(M),c+b+a(x+1,w(M)));let v=x_(p.capa),_=O("#ffffff",{mapa:v,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),S=O(m,{r:.8}),C=new tt(new Ai(A,{depth:n*2,bevelEnabled:!1}),[_,S]);C.position.z=-n,C.castShadow=C.receiveShadow=!0,e.add(C),l.push({...p,a:c,b:c+b}),c+=b}),e.marcas=[];let h=i.entra?l[Math.max(0,l.length-1-Yl(Math.round(i.hasta??s.length-2),0,s.length-1))]:null,u=h?(h.a+h.b)/2:0,d=p=>Math.min(1.1,p*.3);if(h){let p=(Zl[i.entra]??Zl.flecha)(),x=new K;x.add(p),x.position.z=n+.02,e.add(x);let m=new $t;m.moveTo(-.3,0),m.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),m.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let g=new tt(new Ei(m,16),new sn({color:s[0].capa==="piel"?"#4a0d18":"#1d1512"}));g.position.set(0,r+.03,n+.012),e.add(g);let b=s[0].capa==="piel"?"#c81e2d":Eo[s[Math.min(1,s.length-1)].capa][0],A=new Bn(new rn(.045,0),O(b,{r:.4}),46),y=new Jt;A.frustumCulled=!1,e.add(A);let w=i.fase??"entra",v=r-u,_=w==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((C,M)=>{let T=[w==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[w]??22,{cura:40,tapa:150}[w]??14][M],R=new Bn(M?new ve(M===1?.1:.055,16,12):new ve(.07,14,10),O(C,{r:.4,e:C,ei:.15}),T);return R.frustumCulled=!1,e.add(R),R}),S=w==="cura"?[...Array(19)].map((C,M)=>{let T=u+(M+.5)/19*v,R=.08+.42*(M+.5)/19,E=Q(new fn(new Gi(new F(-R,T+.025*(M%2?1:-1),0),new F(0,T-.06,.05),new F(R,T+.025*(M%2?-1:1),0)),16,.066,8),O("#f7c1c6",{r:.6}),0,0,n+.03);return E.userData.i=M,e.add(E),E}):[];e.anima=(C,M)=>{let T=C-(w==="entra"?d(M):w==="sale"?i.sale??M*.42:0),R=w==="cura"?Ns((C-.4)/Math.max(1,M-1.1)):0,E=w==="dentro"?u+.03*jt(C*6):w==="sale"?T<0?u:u+7*T*T:["cura","tapa","limpia"].includes(w)?99:T<0?r+2.6*Math.pow(-T/d(M),1.6):r-v*(1-Math.exp(-T*9));x.position.y=E,x.visible=E<9,p.giro&&(p.rotation.y=-C*p.giro);let D=w==="entra"?r-E:v*(1-R);if(g.scale.set(Yl(D/1.4,.001,["sale","cura","tapa","limpia"].includes(w)?1.3:.72)*(1-R*.5),Math.max(.001,D),1),S.forEach(L=>{L.scale.x=Math.max(.001,Ns((R*21-L.userData.i)/2))}),_?.forEach((L,N)=>{for(let B=0;B<L.count;B++){let k=Ae=>{let j=jt(B*12.98+N*37.7+Ae*78.2)*43758.5;return j-Math.floor(j)},G=(k(1)+C*(.12+.14*k(2))*(N===1?.6:1))%1,W=k(3)*v*.95,te=(.06+.3*(1-W/v))*(1-R*.6),ue=k(4)<.5?-1:1;if(w==="tapa"&&N===2){let Ae=Ns((C-k(1)*Math.max(1,M-1.6))/.7),j=(.05+.4*(1-W/v))*(k(6)*2-1);y.scale.setScalar(Ae*(1.5+k(5))),y.position.set(j+ue*1.3*(1-Ae),r-W-.06,n+.06+.08*k(7)),y.updateMatrix(),L.setMatrixAt(B,y.matrix);continue}y.scale.setScalar((.6+.6*k(5))*jt(G*Rt)*(N===0?1-R*.85:1)),y.position.set(ue*(1.2*(1-G)**2+te*k(6)),r-W-.1+.06*jt(C*3+B),n+.05+.1*k(7)),y.updateMatrix(),L.setMatrixAt(B,y.matrix)}L.instanceMatrix.needsUpdate=!0}),!(w!=="entra"&&(A.visible=w==="sale"&&T>0,!A.visible))){e.position.x=T>0&&T<.5?.05*jt(T*80)*(1-T*2):0;for(let L=0;L<46;L++){let N=k=>{let G=jt(L*12.98+k*78.2)*43758.5;return G-Math.floor(G)},B=T-N(1)*.12;y.scale.setScalar(B<0||B>1.1?0:1.2-B),y.position.set((N(2)-.5)*3.4*B,r+(1.5+N(3)*2.6)*B-4.6*B*B,n+N(4)*.9*B),y.updateMatrix(),A.setMatrixAt(L,y.matrix)}A.instanceMatrix.needsUpdate=!0}},w==="entra"&&e.marcas.push({foco:.3,de:C=>d(C)+.1,dura:.7,en:()=>new F(0,x.position.y,n+.1)})}let f=l.length;return l.forEach((p,x)=>{let m=f-1-x;e.marcas.push({texto:p.etiqueta??Eo[p.capa][4],de:g=>(h?d(g)+.25:.35)+m*Math.min(.45,g*.55/f),en:()=>new F((m%2?-1:1)*t*.33,(p.a+p.b)/2,n)})}),e.alto=r+(h?.75:.1),e.ancho=t,e}function Cd(i){let e=new K,t=O(i.color??"#e6a883",{r:.7}),n=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new ae(...p)),s=O("#6d7a4a",{r:.95}),r=O("#2f3440",{r:.6}),o=i.fase??"dentro";e.add(Q(new Zt(new ui(n).getPoints(60),48),t),Gt(.47,.43,1.1,s,2.85,40),Gt(.225,.215,.34,O("#f2f0ea",{r:.95}),.46));let a=q(.5,.3,.95,r,.13);a.position.set(0,.2,.2);let l=q(.54,.1,1,O("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=Q(new ut(.262+.012*p,.05,10,48),O(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Rt/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(Zl[i.entra]??Zl.flecha)(),h=new K;c.scale.setScalar(.62),h.add(c),h.rotation.z=-Rt/2+.12,e.add(h);let u=Q(new ve(.09,20,14),O("#8f1424",{r:.4}),.27,1.3,.06),d=new Bn(new ve(.035,12,10),O("#c81e2d",{r:.25}),16),f=new Jt;return u.scale.set(.4,1,1),d.frustumCulled=!1,e.add(u,d),e.anima=(p,x)=>{let m=o==="entra"?.45:-1,g=p-m;h.position.set(g<0?-.14+9*-g:-.14,1.3-.1*Math.max(0,-g),.04),h.rotation.y=g>0?.1*jt(g*40)*Math.exp(-g*2.2)+.012*jt(p*5):0,u.visible=g>0,e.rotation.y=.06*jt(p*.9);for(let b=0;b<16;b++){let A=jt(b*12.98)*43758.5,y=A-Math.floor(A),w=(y+p*.32)%1,v=g>y*1.2;f.scale.set(v?1:0,v?1.5:0,v?1:0),f.position.set(.3-.06*w+.02*y,1.24-.85*w*w,.1*(y-.3)),f.updateMatrix(),d.setMatrixAt(b,f.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new F(.28,1.3,.1))}),e}var __={carcasa:[.62,i=>{let e=new K,t=O(i??"#f5b81f",{r:.4,dos:!0}),n=Q(new He(.62,.62,.62,48,1,!0,.5,Rt*2-1.5),t);e.add(n);for(let s of[-.31,.31]){let r=Q(new ut(.62,.035,10,60),t,0,s,0);r.rotation.x=Rt/2,e.add(r)}return e}],tapa:[.2,i=>{let e=new K,t=O(i??"#2b2f38",{r:.45});e.add(Gt(.6,.64,.16,t,0,48));for(let n=0;n<6;n++)e.add(Q(new He(.05,.05,.05,16),Ve("metal"),os(n*Rt/3)*.47,.1,jt(n*Rt/3)*.47));return e}],engranaje:[.24,i=>{let e=new K,t=Ve("metal",i??"#e0803a");e.add(Gt(.44,.44,.2,t,0,48),Gt(.16,.16,.26,Ve("metal","#dfe5ec"),0));for(let n=0;n<16;n++){let s=new K,r=q(.15,.2,.1,t,.015);r.position.x=.49,s.add(r),s.rotation.y=n*Rt/8,e.add(s)}return e.gira=1.6,e}],muelle:[.62,i=>{let e=[];for(let t=0;t<=160;t++)e.push(new F(os(t/160*Rt*11)*.34,(t/160-.5)*.58,jt(t/160*Rt*11)*.34));return Q(new fn(new _n(e),320,.045,10),Ve("metal",i??"#cfd8e2"))}],iman:[.36,i=>{let e=new K;for(let t=0;t<4;t++)e.add(Q(new He(.44,.44,.34,16,1,!1,t*Rt/2+.04,Rt/2-.08),O(t%2?"#2f6fe0":i??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,i=>{let e=new K,t=Ve("metal",i??"#d9803a");e.add(Gt(.2,.2,.5,O("#4a505b",{m:.5,r:.5})));for(let n=0;n<9;n++){let s=Q(new ut(.36,.036,10,48),t,0,-.2+n*.05,0);s.rotation.x=Rt/2,e.add(s)}return e}],eje:[.7,i=>Gt(.09,.09,.7,Ve("metal",i??"#dfe5ec"))],aro:[.14,i=>{let e=Q(new ut(.46,.07,14,56),Ve("metal",i??"#b9c4d0")),t=new K;return e.rotation.x=Rt/2,t.add(e),t}],rodamiento:[.2,i=>{let e=new K,t=Ve("metal",i??"#cfd8e2");for(let n of[.5,.26]){let s=Q(new ut(n,.05,12,56),t);s.rotation.x=Rt/2,e.add(s)}for(let n=0;n<9;n++)e.add(Q(new ve(.085,20,14),Ve("metal","#ffffff"),os(n*Rt/4.5)*.38,0,jt(n*Rt/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,i=>Gt(.42,.42,.5,Ve("plastico",i??"#4f8bff"))],piston:[.6,i=>{let e=new K,t=Ve("metal",i??"#cfd8e2");e.add(Gt(.4,.4,.3,t,.14,40),Gt(.09,.09,.4,t,-.14));for(let n of[.08,.2]){let s=Q(new ut(.4,.02,8,48),O("#2b2f38"),0,n,0);s.rotation.x=Rt/2,e.add(s)}return e.bombea=.1,e}],ventilador:[.18,i=>{let e=new K,t=O(i??"#39c0d8",{r:.4,dos:!0});e.add(Gt(.13,.13,.16,O("#2b2f38")));for(let n=0;n<7;n++){let s=new K,r=q(.42,.02,.2,t,.005);r.position.x=.32,r.rotation.x=.5,s.add(r),s.rotation.y=n*Rt/3.5,e.add(s)}return e.gira=8,e}],pila:[.6,i=>{let e=new K;return e.add(Gt(.3,.3,.5,O(i??"#2fae5a",{r:.35})),Gt(.305,.305,.14,Ve("oro"),.16),Gt(.1,.1,.08,Ve("metal"),.29)),e}],chip:[.12,i=>{let e=new K;e.add(q(1,.06,1,O(i??"#1d6b46",{r:.5}),.02));let t=q(.42,.08,.42,O("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let n=0;n<24;n++){let s=n>>2>>1,r=q(.03,.02,.12,Ve("oro"),.002),o=n%4*Rt/2;r.position.set(os(o)*.28+jt(o)*(s-1)*.13,.05,jt(o)*.28-os(o)*(s-1)*.13),r.rotation.y=Rt/2-o,e.add(r)}return e}],lente:[.16,i=>{let e=Q(new ve(.48,48,24),new dn({color:i??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new K,n=Q(new ut(.48,.04,12,56),O("#23262e",{r:.4}));return n.rotation.x=Rt/2,t.add(e,n),t}],pantalla:[.08,i=>{let e=new K;e.add(q(.72,.05,1.2,O("#15171d",{r:.15}),.02));let t=q(.64,.01,1.1,O(i??"#2f7bff",{e:i??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,i=>{let e=new K;return e.add(Q(new St(.3,.5,40),Ve("metal",i??"#e6ebf1"),0,.05,0),Gt(.3,.3,.1,Ve("metal","#aab4c0"),-.25)),e}],bola:[.6,i=>Q(new ve(.3,40,28),Ve("plastico",i??"#ff5a4f"))],caja:[.5,i=>q(.95,.5,.95,Ve("plastico",i??"#8a93a3"),.06)],tornillo:[.5,i=>{let e=new K,t=Ve("metal",i??"#c4ccd6");e.add(Gt(.09,.09,.42,t,-.04),Q(new He(.2,.2,.1,6),t,0,.2,0));for(let n=0;n<6;n++){let s=Q(new ut(.095,.016,6,24),t,0,-.22+n*.06,0);s.rotation.x=Rt/2,e.add(s)}return e}]};function Rd(i){let e=new K,t=i.piezas.map(d=>{let[f,p]=__[d.pieza],x=new K,m=p(d.color);return x.add(m),e.add(x),{...d,h:f,q:x,x:m}}),n=t.reduce((d,f)=>d+f.h*.8,0),s=Math.min(1.35,2.1/n),r=Math.min(.34,1.7/t.length),o=t.length,a=(d,f)=>Ns((d-Math.min(.7,f*.14))/.7)*(1-Ns((d-f+.75)/.55));e.marcas=[];let l=(d,f)=>{let p=a(d,f),x=0;e.alto=n*s+p*r*(o-1)+.25,[...t].reverse().forEach((m,g)=>{let b=m.h*.8*s;m.q.position.y=x+b/2+.06,x+=b+p*r,m.q.scale.setScalar(s),m.x.gira&&(m.x.rotation.y=d*m.x.gira),m.x.bombea&&(m.x.position.y=m.x.bombea*jt(d*9)*p)}),t.forEach((m,g)=>{let b=u(g,d,f);m.q.position.z=b*.5,m.q.scale.setScalar(s*(1+b*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),h=(d,f)=>Math.min(.7,f*.14)+.55+d*c(f),u=(d,f,p)=>Ns((f-h(d,p))/.2)*(1-Ns((f-h(d,p)-c(p))/.2))*a(f,p);return t.forEach((d,f)=>{let p=()=>d.q.getWorldPosition(new F);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:f%2?-1:1,aparte:.62*s,de:x=>h(f,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*s,de:x=>h(f,x),dura:.55,en:p})}),e.anima=l,e.alto=n*s,e.ancho=1.9,l(0,4),e}var Pd=i=>{let e=new K,t=.25+1.75*Yl(i.alto??1),n=Ve(i.material??"plastico",i.color??"#ffb02e"),s=q(.62,t,.62,n,.07);return s.position.y=t/2,e.add(s),e};var dt=Math.PI,Qe=(...i)=>{let e=new K;return e.add(...i.filter(Boolean)),e},ft=(i,e,t,n,s=0,r=0,o=0,a=28)=>Q(new He(i,e,t,a),n,s,r,o),Xi=(i,e,t=0,n=0,s=0)=>Q(new ve(i,32,24),e,t,n,s),Ne=(i,e,t,n)=>(i.position.set(e,t,n),i),ei=i=>(i.castShadow=!1,i),Us=(i,e,t,n=.03)=>{let s=new Ai(i,{depth:e,bevelEnabled:!0,bevelSize:n,bevelThickness:n,bevelSegments:3,curveSegments:24});return s.center(),Q(s,t)},Id={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},v_={cubos:"cubo",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ti,Dd=i=>{ti=v_[i]};function Co(i,e){if(ti){let r=new K,o=1+i()*.8,a=O(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][i()*4|0],{r:.95,plano:ti==="cono"}),l=O("#6f4a2c",{r:1}),c=(h,u,d,f,p)=>{let x=Q(h,a,u,d,f);p&&x.scale.set(...p),r.add(x)};if(r.add(ti==="cubo"?q(.26,o,.26,l,.01).translateY(o/2):ft(.07,ti==="bola"?.2:.11,o,l,0,o/2,0,ti==="cono"?5:14)),ti==="disco")c(new ve(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ti==="bola")for(let[h,u,d,f]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new ve(f,26,18),h,o+u,d);else if(ti==="cubo")for(let[h,u,d,f]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=q(f,f*.8,f,a,.01);p.position.set(h,o+u,d),r.add(p)}else if(ti==="capas")for(let h=0;h<4;h++)c(new ve(1,24,14),(h%2?-.35:.3)*(1-h*.15),o*.75+h*.36,0,[.9-h*.15,.17,.62-h*.1]);else for(let h=0;h<2;h++)c(new St(.82-h*.22,1.25,6),0,o+.4+h*.62,0);return r}let t=new K,n=1+i()*.8,s=O(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][i()*4|0],{r:.95,plano:!0});t.add(ft(.09,.15,n,O("#6f4a2c",{r:1}),0,n/2,0,8));for(let r=0;r<6;r++){let o=Q(new rn(.45+i()*.3,1),s,(i()-.5)*.9,n+.25+i()*.7,(i()-.5)*.9);o.rotation.set(i()*3,i()*3,0),t.add(o)}return t}function zh(i){let e=new K,t=O(["#2f6b41","#27593a","#397a48"][i()*3|0],{r:1,plano:!0}),n=.5;e.add(ft(.09,.13,n,O("#5a3c25"),0,n/2,0,8));for(let s=0;s<4;s++)e.add(ft(.02,.85-s*.17,.85,t,0,n+.3+s*.5,0,9));return e}function Gh(i,e){let t=new K,n=2.4+i()*.8,s=2.4+(i()*2|0)*1.3,r=2.6,o=O(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][i()*5|0],{r:.95}),a=O("#5b3b22",{r:.9}),l=O(["#c0432f","#a8392c","#8f4a2a","#b65a34"][i()*4|0],{mapa:It("teja"),rep:[3,2],r:.9,relieve:2});t.add(Ne(q(n,s,r,o,0),0,s/2,0));let c=new $t([[-n/2-.25,0],[n/2+.25,0],[0,1.5]].map(p=>new ae(...p))),h=new Ai(c,{depth:r+.3,bevelEnabled:!1}),u=Q(h,o,0,s,-r/2-.15);u.scale.set(.96,.96,.98),t.add(u);let d=Math.hypot(n/2+.3,1.5);for(let p of[-1,1]){let x=q(d+.15,.14,r+.55,l,.02);x.position.set(p*(n/4+.07),s+.78,0),x.rotation.z=-p*Math.atan2(1.5,n/2+.25),t.add(x)}let f=(p,x,m)=>{if(t.add(Ne(q(.62,.8,.06,a,.01),p,x,r/2+.02),Ne(q(.5,.68,.07,O(m?"#ffd27a":"#86a5bf",m?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,r/2+.035),Ne(q(.04,.68,.08,a,0),p,x,r/2+.045)),i()<.6){t.add(Ne(q(.66,.14,.2,a,.02),p,x-.48,r/2+.12));for(let g=0;g<5;g++)t.add(Xi(.07,O(["#ff5d8f","#ffd23f","#ff7a45"][g%3]),p-.24+g*.12,x-.36,r/2+.15))}};t.add(Ne(q(.7,1.35,.08,O("#6d4526",{mapa:It("madera")}),.02),-n*.22,.68,r/2+.03)),f(n*.24,1.15,i()<.7);for(let p=2.35;p<s;p+=1.3)f(-n*.22,p+.05,i()<.5),f(n*.24,p+.05,i()<.7);for(let p=1.85;p<s;p+=1.3)t.add(Ne(q(n+.04,.11,r+.04,a,.01),0,p,0));for(let p of[-n/2,n/2])t.add(Ne(q(.13,s,.13,a,.01),p,s/2,r/2));return t}function Ro(i,e=8+i()*14,t){let n=2.6+i()*1.8,s=new vn({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][i()*5|0],roughness:.55,metalness:.15}),r=Math.round(n),o=Math.max(1,Math.round(e/4));s.map=It("ventanas").clone(),s.emissiveMap=It("ventanas-luz").clone();for(let l of[s.map,s.emissiveMap])l.wrapS=l.wrapT=Ln,l.repeat.set(r/3,o/2),l.offset.set((i()*8|0)/8,(i()*8|0)/8),l.needsUpdate=!0;s.emissive.set("#ffffff"),s.emissiveIntensity=t?1.25:.05;let a=Qe(Ne(q(n,e,n,s,0),0,e/2,0),Ne(q(n+.12,.24,n+.12,O("#8b93a0"),0),0,e,0));return i()<.5&&a.add(ft(.03,.03,1.6,O("#555c66"),0,e+.9,0,8)),a.add(Ne(q(.8,.5,.8,O("#7c8590"),.02),n*.2,e+.3,-n*.1)),a}function Jl(i){let e=O("#23272e",{m:.5,r:.5});return Qe(ft(.05,.08,3,e,0,1.5,0,10),Ne(q(.34,.06,.34,e,.01),0,3.35,0),ei(Ne(q(.24,.36,.24,O("#ffe2a0",{e:"#ffb347",ei:i?3.2:.3}),.02),0,3.14,0)),ft(.14,.16,.1,e,0,.05,0,12))}function Nd(i,e,t){let n=new K,s=14,r=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new $t([[-.17,0],[.17,0],[0,-.42]].map(l=>new ae(...l))),a=new Ei(o);for(let l=0;l<s;l++){let c=(l+.5)/s,h=Q(a,O(r[l%6],{dos:!0}));h.position.set(i[0]+(e[0]-i[0])*c,i[1]+(e[1]-i[1])*c-Math.sin(c*dt)*.8,i[2]+(e[2]-i[2])*c),h.userData.ond=l*.7,n.add(h)}return n}function Fs(i,e=9,t="#ffffff"){let n=[];for(let r=0;r<e;r++){let o=(i()-.5)*90,a=15+i()*12,l=-22-i()*45,c=1.6+i()*2.2;for(let h=0;h<11;h++)n.push({p:[o+(i()-.5)*8*c*.6,a+i()*1.3*c*.5,l+(i()-.5)*3],s:[c*(.7+i()*.7),c*(.55+i()*.4),c*.8]})}let s=An(ti==="cubo"?new Ot(1.7,1.3,1.7):ti==="cono"?new rn(1,0):new rn(1,2),O(t,{r:1,e:t,ei:.22}),n,!1);return s.receiveShadow=!1,s}var Ld=(i=10,e=.7,t=.2)=>{let n=new $t;for(let r=0;r<=i*4;r++){let o=r/(i*4)*2*dt,a=r%4<2?e+t:e;n[r?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let s=new ys;return s.absarc(0,0,e*.32,0,2*dt,!0),n.holes.push(s),n},y_=i=>{let e=new K,t=ft(.5,.5,.1,i,0,0,0,48),n=Q(new ut(.46,.045,12,48),i);n.rotation.x=dt/2,t.castShadow=!0;let s=q(.12,.14,.44,i,.03);return e.add(t,n,s),e.rotation.x=dt/2,Qe(Ne(e,0,.55,0))};function b_(i,e){let t=new K,n=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(h=>new ae(Math.max(h[0],.001),h[1])),s=i.color??"#6a22b8",r=dt*.62,o=O(s,{m:.85,r:.22,dos:!0}),a=O("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(h=>O(h,{r:.9}));t.add(Q(new Zt(n,56,r/2,dt*2-r),o),Q(new ut(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=dt/2;let c=[[],[],[]];for(let h=0;h<900;h++){let u=.1+e()*.72,d=(.55-(u-.1)*.135)*Math.sqrt(e())*.98,f=e()*dt*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(f)*d,u,Math.sin(f)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((h,u)=>t.add(An(new rn(1,0),l[u],h,!1)));for(let h=-3;h<=3;h++)for(let u=-3;u<=3;u++)h*h+u*u<=10&&t.add(Q(new Ot(.09,.06,.09),a,h*.15,-.05,u*.15));for(let h of[-.15,.15]){let u=Q(new St(.045,.34,4),a,h,1.34,.05);u.rotation.x=dt,t.add(u)}return t.add(Q(new He(.34,.34,.16,48),O("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,Qe(t)}var Tt={capsula:b_,arbol:(i,e)=>Co(e,i.color),casa:(i,e)=>Gh(e,i.color),edificio:(i,e,t)=>Ro(e,9,t.noche),farola:(i,e,t)=>Jl(t.noche),coche:(i,e)=>{let t=Ve("plastico",i.color??"#e0452f"),n=O("#1d2733",{r:.1,m:.4}),s=O("#17181b",{r:.9}),r=Qe(Ne(q(1.5,.5,3.4,t,.14),0,.62,0),Ne(q(1.3,.52,1.8,t,.16),0,1.06,-.15),Ne(q(1.32,.36,1.5,n,.08),0,1.08,-.15),Ne(q(1.16,.36,1.84,n,.08),0,1.08,-.15));r.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new K,c=ft(.34,.34,.24,s),h=ft(.18,.18,.26,O("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=h.rotation.z=dt/2,l.add(c,h),l.position.set(o,.34,a),r.add(l),r.ruedas.push(l)}for(let o of[-.5,.5])r.add(Ne(q(.3,.14,.06,O("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),Ne(q(.3,.12,.06,O("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return r},barco:i=>{let e=new $t;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=Us(e,.7,Ve("plastico",i.color??"#d9512c"),.06);t.rotation.x=-dt/2,t.rotation.z=dt,t.position.set(0,.3,0);let n=new $t([[0,0],[1.5,0],[0,3]].map(r=>new ae(...r))),s=Q(new Ei(n),O("#fbf7ec",{dos:!0}),0,1,-.2);return s.rotation.y=dt/2,Qe(t,Ne(q(.9,.1,2.6,O("#b98a56"),.02),0,.68,0),ft(.05,.06,3.6,O("#6b4a2d"),0,2.3,.1,8),s)},avion:i=>{let e=Ve("plastico","#f4f6fa"),t=Ve("plastico",i.color??"#e0452f"),n=Q(new Yt(.36,2.6,8,24),e,0,1,0);n.rotation.x=dt/2;let s=Qe(n,Ne(q(4.2,.07,.8,e,.03),0,.95,.1),Ne(q(1.5,.06,.42,e,.03),0,1.15,-1.45),Ne(q(.07,.8,.5,t,.03),0,1.6,-1.5),Ne(q(.5,.16,.4,O("#17202b",{r:.1}),.06),0,1.22,1.35));for(let r of[-1.1,1.1]){let o=ft(.17,.14,.6,t,r,.76,.3);o.rotation.x=dt/2,s.add(o)}return s},cohete:i=>{let e=Ve("plastico","#f2f4f8"),t=Ve("plastico",i.color??"#e0452f"),n=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new ae(...o)),s=Qe(Q(new Zt(n.reverse(),36),e),Q(new ve(.24,24,18),O("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),ft(.3,.4,.22,O("#545c68",{m:.8,r:.35}),0,.42,0));s.add(Q(new Zt([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new ae(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new $t;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=Us(a,.06,t,.02),c=new K;l.position.set(.72,.72,0),c.rotation.y=o*2*dt/3+dt/2,c.add(l),s.add(c)}let r=ei(Q(new St(.3,1.5,24),O("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return r.rotation.x=dt,s.llama=r,s.add(r),s},satelite:()=>{let i=O("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=Qe(Ne(q(.8,.9,.8,Ve("oro"),.05),0,1,0));for(let n of[-1,1]){e.add(Ne(q(.4,.06,.06,O("#ccd2da"),0),n*.6,1,0));for(let s=0;s<3;s++)e.add(Ne(q(.58,.8,.04,i,.01),n*(1.1+s*.62),1,0))}let t=Q(new ve(.42,24,12,0,2*dt,0,1),O("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:i=>{let e=i.color?O(i.color,{r:.85,mapa:It("roca")}):O("#ffffff",{mapa:It("planeta"),r:.7}),t=ei(Q(new ve(1.06,48,32),new sn({color:i.color??"#7ec8ff",transparent:!0,opacity:.16,side:on})));return Qe(Ne(Qe(Xi(1,e),t),0,1,0))},sol:()=>Qe(ei(Xi(1,O("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>Qe(Xi(1,O("#ffffff",{mapa:It("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>y_(Ve("oro")),monedas:(i,e)=>{let t=Ve("oro"),n=new K;for(let[s,r,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=ft(.29,.29,.07,t,s+(e()-.5)*.05,.036+a*.074,r+(e()-.5)*.05,32);n.add(l)}return n},billetes:(i,e)=>{let t=new K,n=O("#6fae6a",{r:.9}),s=O("#f0ead2");for(let r=0;r<5;r++){let o=Qe(Ne(q(1.1,.15,.52,n,.02),0,0,0),Ne(q(.16,.16,.53,s,.01),0,0,0));o.position.set((e()-.5)*.12,.08+r*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:i=>Qe(Ne(q(1,1,1,i.color?Ve(i.material??"plastico",i.color):O("#ffffff",{mapa:It("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let i=O("#a8713f",{mapa:It("madera")}),e=Ve("oro"),t=new K,n=ft(.5,.5,1.4,i);n.rotation.z=dt/2,n.scale.set(1,1,1);let s=Q(new He(.5,.5,1.4,24,1,!1,0,dt),i);s.rotation.z=dt/2,t.add(s,Ne(q(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,s.position.z=.5,t.position.set(0,.7,-.5);let r=Qe(Ne(q(1.4,.7,1,i,.02),0,.35,0),t,ei(Ne(q(1.2,.1,.8,O("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])r.add(Ne(q(.12,.72,1.03,e,.02),o,.36,0));return r.abre=t,r},movil:i=>Bh(Qe(Ne(q(.92,1.9,.1,O("#15171b",{r:.25,m:.6}),.05),0,1,0)),Hi(i.texto??"\u2665",{fondo:i.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:i=>Bh(Qe(Ne(q(2.9,1.75,.1,O("#1a1d23",{r:.4}),.04),0,1.9,0),Ne(q(.1,1.1,.1,O("#30353d"),0),0,.5,-.06),Ne(q(1.1,.06,.5,O("#30353d"),.02),0,.03,0)),Hi(i.texto??"\u2582\u2584\u2586\u2588",{fondo:i.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:i=>{let e=O(i.color??"#565d5a",{r:.7}),t=O("#2e6b45",{r:.9}),n=Qe(Ne(q(1.3,.55,1.1,e,.04),0,.28,0),Ne(q(1.05,.1,.9,t,.04),0,.58,.04),Ne(q(1.3,2.3,.22,e,.04),0,1.4,-.5),Ne(q(.9,1.5,.06,t,.03),0,1.4,-.37));for(let s of[-1,1])n.add(Ne(q(.2,.5,1.1,e,.04),s*.62,.78,0),Ne(Q(new St(.16,.7,4),e),s*.55,2.85,-.5));return n.add(Ne(Q(new St(.2,.95,4),e),0,3,-.5)),n},pizarra:i=>{let e=O("#ffffff",{mapa:It("madera")}),t=Qe(Ne(q(2.5,1.55,.07,e,.02),0,1.75,0),Ne(Q(new Nt(2.34,1.4),O("#ffffff",{r:1,mapa:Hi(i.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let n of[-1,1])t.add(Ne(q(.08,2.2,.08,e,0),n*1.05,1.1,-.06));return t},maquina:i=>{let e=Ve("metal","#6b7480"),t=O(i.color??"#5fe3ff",{e:i.color??"#5fe3ff",ei:2.2}),n=Qe(Ne(Q(new He(1.15,1.3,.3,36),e),0,.15,0),Ne(Q(new ut(1.05,.13,16,60),e),0,1.55,0),Ne(Q(new ut(.9,.035,10,60),t),0,1.55,.06),Ne(Q(new ve(.34,32,20),t),0,1.55,0));for(let s=0;s<8;s++){let r=s/8*2*Math.PI,o=q(.26,.3,.34,O("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(r)*1.05,1.55+Math.sin(r)*1.05,0),o.rotation.z=r,n.add(o)}for(let s of[-1,1])n.add(Ne(q(.2,1.2,.3,e,.03),s*1.02,.75,0));return n},cartel:i=>{let e=Ne(q(1.7,1.05,.08,O("#e8dcc0"),.02),0,1.75,0),t=Q(new Nt(1.6,.95),O("#ffffff",{mapa:Hi(i.texto??"!",{fondo:i.color??"#fff7e2",letra:i.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),n=O("#ffffff",{mapa:It("madera")});return Qe(e,t,Ne(q(.12,1.4,.1,n,0),-.5,.6,-.05),Ne(q(.12,1.4,.1,n,0),.5,.6,-.05))},libro:(i,e)=>Qe(Ne(q(1,.2,1.3,O(i.color??"#b23a48"),.03),0,.12,0),Ne(q(.95,.15,1.24,O("#f5efdf"),.01),.04,.12,0)),libros:(i,e)=>{let t=new K,n=0;for(let s of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let r=.16+e()*.1,o=Tt.libro({color:s},e);o.scale.set(1,r/.2,1),o.position.set((e()-.5)*.2,n,0),o.rotation.y=(e()-.5)*.5,n+=r*1.15,t.add(o)}return t},bombilla:()=>{let i=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(n=>new ae(...n)).reverse(),e=ei(Q(new Zt(new ui(i).getPoints(40),48),new dn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=Qe(e,ei(Q(new ut(.14,.025,8,24),O("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let n=0;n<4;n++)t.add(ft(.23-n*.015,.23-n*.015,.09,O("#aab1bb",{m:1,r:.3}),0,.46-n*.11,0));return t},reloj:()=>{let i=new K,e=ft(.95,.95,.14,O("#ffffff",{r:.5}),0,0,0,56),t=Q(new ut(.95,.09,14,56),O("#2a2f38",{m:.6,r:.3}));e.rotation.x=dt/2,i.add(e,t);for(let r=0;r<12;r++){let o=q(.05,r%3?.1:.2,.03,O("#20242b"),.005),a=r*dt/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,i.add(o)}let n=(r,o,a)=>{let l=new K;return l.add(Ne(q(o,r,.03,O(a),.01),0,r/2-.06,.11)),i.add(l),l},s=Qe(Ne(i,0,1.05,0));return s.agujas=[n(.72,.06,"#20242b"),n(.48,.09,"#20242b"),n(.8,.025,"#e0322b")],s},taza:i=>{let e=Ve("plastico",i.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(s=>new ae(...s)),n=Q(new ut(.24,.06,12,24,dt),e,.48,.5,0);return n.rotation.z=-dt/2,Qe(Q(new Zt(t,40),e),ft(.46,.46,.02,O("#4a2a17",{r:.15}),0,.8,0),n)},maceta:(i,e)=>{let t=Qe(ft(.36,.26,.5,O("#c9683d",{r:.9}),0,.25,0),ft(.32,.32,.04,O("#4a3222"),0,.5,0)),n=O(i.color??"#3f9a4a",{r:.7,dos:!0});for(let s=0;s<11;s++){let r=Q(new ve(.5,12,8),n);r.scale.set(.16,.62+e()*.4,.05);let o=new K,a=s/11*2*dt+e();r.position.y=.4,o.add(r),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=s,t.add(o)}return t},mesa:i=>{let e=O(i.color??"#ffffff",{mapa:It("madera")}),t=Qe(Ne(q(2,.1,.95,e,.02),0,.78,0));for(let n of[-.9,.9])for(let s of[-.38,.38])t.add(Ne(q(.1,.75,.1,e,.01),n,.37,s));return t},silla:i=>{let e=O(i.color??"#3d4657"),t=Qe(Ne(q(.6,.1,.6,e,.03),0,.48,0),Ne(q(.6,.75,.1,e,.03),0,.95,-.27));for(let n of[-.24,.24])for(let s of[-.24,.24])t.add(Ne(q(.07,.46,.07,e,0),n,.23,s));return t},flecha:i=>{let e=new $t([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(n=>new ae(...n))),t=Us(e,.2,Ve(i.material??"plastico",i.color??"#37c26b"),.05);return t.position.y=.95,Qe(t)},engranaje:i=>{let e=Us(Ld(),.22,Ve(i.material??"metal",i.color??"#aeb7c4"),.03),t=Us(Ld(8,.45,.16),.2,Ve("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let n=Qe(e,t);return n.dientes=[e,t],n},nube:i=>{let e=new K,t=O(i.color??"#ffffff",{r:1,e:i.color??"#ffffff",ei:.15});for(let[n,s,r]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(Xi(r,t,n,s,0));return e},fuego:(i,e)=>{let t=new K;t.fuego=[];for(let n=0;n<16;n++){let s=ei(Q(new St(.2+e()*.12,.9+e()*.6,7),O(["#ffd23f","#ff8a1f","#ff4a1f"][n%3],{e:["#ffc21f","#ff7a12","#ff3a10"][n%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(s),t.add(s)}for(let n of[-.5,.5,1.6]){let s=ft(.09,.09,1.2,O("#4a2f1d"),0,.08,0,8);s.rotation.set(dt/2,n,0),t.add(s)}return t},volcan:(i,e)=>{let t=new He(.7,3,3.4,40,14,!0),n=t.attributes.position;for(let r=0;r<n.count;r++){let o=Math.atan2(n.getZ(r),n.getX(r)),a=1+.09*Math.sin(o*5+n.getY(r)*1.3)+.06*Math.sin(o*11-n.getY(r)*2.1);n.setX(r,n.getX(r)*a),n.setZ(r,n.getZ(r)*a)}t.computeVertexNormals();let s=Qe(Q(t,O("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),ei(ft(.62,.62,.05,O("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let r=0;r<4;r++){let o=new K,a=2+e()*1.6,l=ei(q(.3,a,.22,O("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=r*1.7-1,o.add(l),s.add(o)}return s.chispas=3.4,s},servidor:(i,e)=>{let t=Qe(Ne(q(1,2.1,.9,O("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let n=0;n<9;n++){t.add(Ne(q(.86,.16,.04,O("#333b47",{m:.6,r:.4}),.01),0,.25+n*.21,.45));for(let s=0;s<4;s++){let r=ei(Ne(q(.05,.05,.03,O("#3dff9a",{e:s%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+s*.11,.25+n*.21,.475));t.leds.push(r),t.add(r)}}return t},corazon:i=>{let e=new $t;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=Us(e,.3,Ve(i.material??"plastico",i.color??"#ff3b5c"),.12);return t.position.y=1,Qe(t)},estrella:i=>{let e=new $t;for(let n=0;n<10;n++){let s=dt/2+n*dt/5,r=n%2?.42:.95;e[n?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}let t=Us(e,.22,Ve(i.material??"oro",i.color??"#ffd23f"),.06);return t.position.y=1,Qe(t)},globo:i=>{let e=Q(new ve(.55,28,22),Ve("plastico",i.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,Qe(e,ft(.008,.008,1.1,O("#dddddd"),0,.5,0,5))},pez:i=>{let e=Ve("plastico",i.color??"#ff8a2b"),t=Q(new ve(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let n=Q(new St(.3,.5,4),e,0,1,-.68);n.rotation.x=dt/2,n.scale.x=.25;let s=Qe(t,n);for(let r of[-.17,.17])s.add(Xi(.06,O("#ffffff"),r,1.1,.32),Xi(.035,O("#111111"),r*1.2,1.1,.36));return s.cola=n,s},roca:(i,e)=>{let t=new rn(.8,2),n=t.attributes.position;for(let s=0;s<n.count;s++){let r=new F().fromBufferAttribute(n,s),o=1+.18*Math.sin(r.x*5+1)*Math.sin(r.y*6)+.1*Math.sin(r.z*9);n.setXYZ(s,r.x*o,r.y*o*.75,r.z*o)}return t.computeVertexNormals(),Qe(Q(t,O(i.color??"#9a9ca2",{plano:!0,mapa:It("roca")}),0,.5,0))},muro:i=>Qe(Ne(q(3.4,2.4,.4,O(i.color??"#ffffff",{mapa:It("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:i=>{let e=new K,t=new dn({color:i.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),n=[...String(i.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,r=new ve(.2,24,18),o=c=>/[.,]/.test(c)?.46:s,l=-(n.reduce((c,h)=>c+o(h),0)||s)/2;return(n.length?n:["1"]).forEach(c=>{let h=new K;h.position.x=l+o(c)/2,l+=o(c);for(let u of Id[c.toLowerCase()]??Id[1]){let d=u.map(([p,x])=>new F(p*.62,.2+x*1.35,0)),f=new _n(d,!1,"centripetal");h.add(Q(new fn(f,48,.2,20),t));for(let p of[d[0],d.at(-1)])h.add(Q(r,t,p.x,p.y,0))}e.add(h)}),e},corte:Ed,despiece:Rd,columna:Pd,pierna:Cd,faro:(i,e,t)=>{let n=new K,s=O("#f4efe6",{r:.6}),r=O(i.color??"#d33a35",{r:.6}),o=O("#2b2f38",{m:.4,r:.5}),a=3.6;n.add(Q(new He(1.15,1.5,.4,9),O("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let h=c/6,u=d=>.62-.24*d;n.add(ft(u(h+1/6),u(h),a/6,c%2?r:s,0,.4+a*(h+1/12),0))}n.add(ft(.52,.52,.08,o,0,a+.44,0),ft(.25,.25,.5,O("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),Q(new St(.42,.4,28),r,0,a+1.16,0));let l=n.haz=new K;l.position.y=a+.72;for(let c of[-1,1]){let h=new St(1.5,11,32,12,!0),u=h.attributes.position;h.setAttribute("color",new Ke([...Array(u.count)].flatMap((f,p)=>Array(3).fill(((u.getY(p)+5.5)/11)**1.6)),3));let d=new tt(h,new sn({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:uo,depthWrite:!1,side:zt,fog:!1}));d.rotation.z=c*dt/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return n.add(l),n},torre:i=>{let e=new K,t=O(i.color??"#8a5f3c",{m:.35,r:.6}),n=a=>1.75*Math.pow(1-a/10,2.1)+.1,s=(a,l,c)=>{let h=l.clone().sub(a),u=ft(c,c,h.length(),t,0,0,0,6);u.position.copy(a).addScaledVector(h,.5),u.quaternion.setFromUnitVectors(new F(0,1,0),h.normalize()),e.add(u)},r=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new F(r[a%4][0]*n(l),l,r[a%4][1]*n(l));for(let a=0;a<4;a++){e.add(Q(new fn(new _n([...Array(12)].map((d,f)=>o(a,f/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)s(o(a,l[d]),o(a+1,l[d+1]),.035),s(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),h=o(a+1,.25),u=c.clone().add(h).multiplyScalar(.5);u.y=3.05,e.add(Q(new fn(new Gi(c,u,h),24,.06,6),t)),e.add(Ne(q(.62,.3,.62,O("#cbbfae"),.03),r[a][0]*n(0),.15,r[a][1]*n(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(Ne(q(n(a)*2+l,c,n(a)*2+l,t,.03),0,a,0));return e.add(ft(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let i=O("#d6a45c",{mapa:It("madera")}),e=new K;for(let t of[-.36,.36])e.add(ft(.05,.05,9,i,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let n=ft(.04,.04,.78,i,0,t,0,10);n.rotation.z=dt/2,e.add(n)}return e},gota:i=>{let e=[];for(let t=0;t<=24;t++){let n=t/24;e.push(new ae(Math.sin(n*dt)*.55*(1-n*.62)+.001,n*1.7))}return Qe(Q(new Zt(e,32),new dn({color:i.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:i=>{let e=new K,t=cn("at");for(let n=0;n<9;n++)e.add(Xi(.17,Ve("plastico",n%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let n=0;n<3;n++){let s=new K,r=Q(new ut(.95,.014,8,72),O("#9fd0ff",{e:"#6fb4ff",ei:1})),o=ei(Xi(.09,O("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new K;a.add(o),s.add(r,a),s.rotation.set(1.1,n*dt/3,n*1.05),e.orb.push(a),e.add(s)}return Object.assign(Qe(Ne(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let i=Ve("plastico","#e0322b"),e=Ve("metal","#dfe4ea"),t=Q(new ut(.55,.2,18,36,dt),i,0,.95,0);return Qe(t,ft(.2,.2,.5,i,-.55,.72,0),ft(.2,.2,.5,i,.55,.72,0),ft(.205,.205,.26,e,-.55,.36,0),ft(.205,.205,.26,e,.55,.36,0))},pila:i=>Qe(ft(.42,.42,1.5,Ve("plastico","#22262e"),0,.75,0),ft(.425,.425,.5,Ve("oro"),0,1.25,0),ft(.15,.15,.14,Ve("metal"),0,1.57,0)),balon:i=>{let t=Ve("plastico",i.color??"#f7f8fa"),n=O("#1b1f28",{r:.5}),s=Qe(Q(new ve(.42,48,32),t,0,.42,0)),r=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*r],[o,a*r,0],[a*r,0,o]]){let c=new F(...l).normalize(),h=Q(new He(.15,.15,.02,5),n);h.position.copy(c).multiplyScalar(.42*.955).add(new F(0,.42,0)),h.quaternion.setFromUnitVectors(new F(0,1,0),c),h.scale.y=2,s.add(h)}return s},"balon-americano":i=>{let e=[];for(let r=0;r<=24;r++){let o=r/24*2-1;e.push(new ae(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=O(i.color??"#8a4a24",{r:.75}),n=O("#f6f1e6",{r:.8}),s=new K;s.add(Q(new Zt(e,40),t));for(let r of[-.38,.38]){let o=Q(new ut(.225,.02,10,40),n,0,r,0);o.rotation.x=dt/2,s.add(o)}s.add(Ne(q(.03,.34,.03,n,.01),0,0,.335));for(let r=0;r<6;r++)s.add(Ne(q(.13,.025,.03,n,.01),0,-.14+r*.056,.335));return s.rotation.z=-dt/2+.35,s.position.y=.45,Qe(s)},porteria:i=>{let e=O(i.color??"#ffffff",{r:.4}),t=Qe(ft(.06,.06,2.4,e,-2.4,1.2,0,16),ft(.06,.06,2.4,e,2.4,1.2,0,16)),n=ft(.06,.06,4.92,e,0,2.4,0,16);n.rotation.z=dt/2,t.add(n);let s=O("#e9eef5",{r:1}),r=(a,l)=>{let c=l.clone().sub(a),h=Q(new He(.009,.009,c.length(),4),s);h.position.copy(a).add(l).multiplyScalar(.5),h.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),h.castShadow=!1,t.add(h)},o=(a,l,c)=>new F(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;r(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;r(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])r(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:i=>{let e=Ve("oro",i.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(s=>new ae(...s)),n=Qe(Q(new Zt(t,48),e),ft(.07,.1,.34,e,0,.46,0,24),ft(.2,.26,.12,e,0,.27,0,32),Ne(q(.62,.22,.62,O("#2b2e38",{r:.4}),.03),0,.11,0));for(let s of[-1,1]){let r=Q(new ut(.2,.032,12,32,dt),e,s*.4,1.17,0);r.rotation.z=-s*dt/2,n.add(r)}return n},cubo:i=>Qe(Ne(q(1,1,1,Ve(i.material??"plastico",i.color??"#4f8bff"),.06),0,.5,0)),esfera:i=>Qe(Q(new ve(.6,48,32),Ve(i.material??"plastico",i.color??"#ff6a4f"),0,.6,0)),cilindro:i=>Qe(ft(.5,.5,1.2,Ve(i.material??"plastico",i.color??"#37c26b"),0,.6,0,48)),cono:i=>Qe(Q(new St(.6,1.3,48),Ve(i.material??"plastico",i.color??"#ffb02e"),0,.65,0)),aro:i=>Qe(Q(new ut(.6,.16,20,60),Ve(i.material??"metal",i.color??"#c9d2dc"),0,.8,0)),torno:i=>Qe(Q(new Zt(i.perfil.map(e=>new ae(Math.abs(e[0]),e[1])),72),Object.assign(Ve(i.material??"plastico",i.color??"#7a3ff0"),{side:zt}))),tubo:i=>Qe(Q(new fn(new _n(i.puntos.map(e=>new F(e[0],e[1]??0,e[2]??0))),120,.12,18),Ve(i.material??"plastico",i.color??"#4f8bff")))};function Bh(i,e,t,n,s,r){let o=Q(new Nt(t,n),new sn({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,s,r),i.add(o),i}Tt.ordenador=i=>{let e=O("#22262d",{r:.4,m:.3});return Bh(Qe(Ne(q(1.5,.95,.07,e,.03),0,.98,0),Ne(q(.12,.5,.08,e,.02),0,.3,-.05),Ne(q(.6,.05,.36,e,.02),0,.03,0)),Hi(i.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};function kh(i,e,t){let n=Tt[i.cosa];if(n)return n(i,e,t);let s=gd(i.cosa),r=new K;for(let o=0;o<5;o++){let a=Q(new Nt(1.5,1.5),new vn({map:s,alphaTest:.4,side:zt,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,r.add(a)}return r}function $l(i,e,t=0){i.haz&&(i.haz.rotation.y=e*.9+.5),i.agujas&&(i.agujas[0].rotation.z=-e*1.4,i.agujas[1].rotation.z=-e*.25-1,i.agujas[2].rotation.z=-Math.floor(e*4)*dt/15),i.dientes&&(i.dientes[0].rotation.z=e*.9,i.dientes[1].rotation.z=-e*1.18+.2),i.llama&&i.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),i.fuego?.forEach((n,s)=>{n.scale.y=.75+.4*Math.sin(e*9+s*2.1),n.position.y=.48*n.scale.y,n.rotation.z=.16*Math.sin(e*7+s)}),i.leds?.forEach((n,s)=>{n.visible=Math.sin(e*(5+s%7)+s*1.9)>-.3}),i.orb?.forEach((n,s)=>{n.rotation.z=e*(3+s*.6)+s}),i.ruedas?.forEach(n=>{n.rotation.x=t*2.9}),i.cola&&(i.cola.rotation.z=.5*Math.sin(e*9))}var vt=Math.PI,re=(i,e,t,n,s=0)=>(i.position.set(e,t,n),i.rotation.y=s,i),mi=(i,e,t="#ffffff",n=160,s={})=>{let r=Q(new Nt(n,n,s.seg??1,s.seg??1),O(t,{mapa:i&&It(i),rep:i&&[e,e],r:s.r??1,relieve:i&&1.5,m:s.m??0}));return r.rotation.x=-vt/2,r.castShadow=!1,r};function Ud(i,e,t,n=["#6cc23a","#55a831","#86d44a","#4a9630"]){let s=new Bt;s.setAttribute("position",new Ke([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),s.setIndex([0,1,2,1,3,2,2,3,4]),s.setAttribute("normal",new Ke(Array(5).fill([0,1,0]).flat(),3));let r=O("#ffffff",{r:1,dos:!0}),o={value:0};r.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let h=i()*2*vt,u=Math.sqrt(i())*t,d=Math.cos(h)*u,f=Math.sin(h)*u-2,p=(.16+i()*.26)*(Math.hypot(d,f)<1.6?.5:1);a.push({p:[d,0,f],r:[0,i()*6,0],s:[1,p,1],c:n[i()*n.length|0]})}let l=An(s,r,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function M_(i,e,t){let n=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],s=[],r=[];for(let a=0;a<e;a++){let l=i()*2*vt,c=1.8+i()*t,h=Math.cos(l)*c,u=Math.sin(l)*c-1;if(u>1&&Math.abs(h)<3.5)continue;let d=.28+i()*.2;s.push({p:[h,d/2,u],s:[1,d,1]}),r.push({p:[h,d,u],s:.07+i()*.04,c:n[i()*5|0]})}let o=new K;return o.add(An(new He(.012,.012,1,5),O("#3f8a35"),s,!1),An(new rn(1,1),O("#ffffff",{r:.8}),r)),o}function Fd(i,e,t=0){let n=new dn({color:i,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),s={value:0},r={value:new Se(e)};n.onBeforeCompile=a=>{a.uniforms.uT=s,a.uniforms.uK=r,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=Q(new Nt(150,150,220,220),n,0,t,-40);return o.rotation.x=-vt/2,o.castShadow=!1,o.userData.viento=s,o}var as=(i,e,t)=>{let n=-(e+40);return .16*Math.sin(i*.55+t*1.1)+.12*Math.sin(n*.8-t*1.5+i*.3)+.05*Math.sin(i*2.1+n*1.7+t*2.6)};function Od(i,e,t=9,n=45,s=7){let r=new K;for(let o=0;o<t;o++){let a=-vt*(.08+.84*o/(t-1)),l=11+i()*10,c=Q(new ve(1,28,16),O(e[o%e.length],{r:1}),Math.cos(a)*n,-1.5,Math.sin(a)*n);c.scale.set(l,s*(.6+i()*.7),l*.7),c.castShadow=!1,r.add(c)}return r}function S_(i,e,t,n=11,s=42,r=20){let o=new K;for(let a=0;a<n;a++){let l=-vt*(.04+.92*a/(n-1)),c=r*(.55+i()*.7),h=new St(c*.62,c,9,7),u=h.attributes.position,d=[],f=new Se(e),p=new Se(t);for(let g=0;g<u.count;g++){let b=u.getY(g)/c+.5,A=1+Math.sin(u.getX(g)*3.1+a)*Math.cos(u.getZ(g)*2.7)*.16;u.setX(g,u.getX(g)*A),u.setZ(g,u.getZ(g)*A);let y=f.clone().lerp(p,b>.52+.08*Math.sin(g*2.3)?1:0);d.push(y.r,y.g,y.b)}h.setAttribute("color",new Ke(d,3)),h.computeVertexNormals();let x=O("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let m=Q(h,x,Math.cos(l)*s,c/2-1.5,Math.sin(l)*s-4);m.castShadow=!1,o.add(m)}return o}function Po(i,e,t,n,s){let r=new K,o=7.5,a=4.4,l=7,c=Q(new Nt(o,14),O("#ffffff",{mapa:It(i),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-vt/2;let h=O(e,{r:.95}),u=O(t,{r:.8});return r.add(c,re(q(o,a,.1,h,0),0,a/2,-3.2),re(q(.1,a,12,h,0),-o/2,a/2,2.2),re(q(.1,a,12,h,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([d,f,p,x])=>{let m=re(q(d,5,f,h,0),p,a+2.5,x);return m.castShadow=!1,m}),re(q(o,.16,.16,u,.02),0,.08,-3.1),re(q(.16,.16,12,u,.02),-o/2+.06,.08,2.2),re(q(.16,.16,12,u,.02),o/2-.06,.08,2.2)),r}function Vh(i,e=1.9,t=1.7){let n=new K,s=new OffscreenCanvas(256,256),r=s.getContext("2d"),o=r.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[i.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),r.fillStyle=o,r.fillRect(0,0,256,256);let c=cn("vent");for(let f=0;f<9;f++){let p=f*30,x=50+c()*110;r.fillStyle=i.noche?"#101a38":"#6f8fb8",r.fillRect(p,256-x,28,x);for(let m=0;m<14;m++)c()<.5&&(r.fillStyle=i.noche?"#ffd27a":"#dcebf8",r.fillRect(p+4+m%3*8,262-x+(m/3|0)*16,5,8))}let h=new xn(s);h.colorSpace=Ut;let u=new tt(new Nt(e,t),new sn({map:h})),d=O("#f5f2ea");n.add(u);for(let[f,p,x,m]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])n.add(re(q(x,m,.12,d,.01),f,p,.03));return n}var Bd=i=>{let e=new K,t=O("#ffffff",{mapa:It("madera")}),n=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let s of[-.72,.72])e.add(re(q(.08,2.5,.38,t,.01),s,1.25,0));e.add(re(q(1.44,2.5,.04,O("#5b3b22"),0),0,1.25,-.17));for(let s=0;s<5;s++)if(e.add(re(q(1.44,.06,.38,t,.01),0,.05+s*.6,0)),s<4){let r=-.62;for(;r<.55;){let o=.06+i()*.07,a=.3+i()*.17,l=q(o,a,.26,O(n[i()*7|0]),.01);l.position.set(r+o/2,.08+s*.6+a/2,.02),i()<.12&&(l.rotation.z=.22,r+=.06),e.add(l),r+=o+.008,i()<.1&&(r+=.16)}}return e},Hh=i=>{let e=new K;e.add(re(Q(new He(.012,.012,1.2),O("#222")),0,.75,0),Q(new He(.12,.42,.32,32,1,!0),O("#e04f38",{dos:!0,r:.5})));let t=Q(new ve(.11),O("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var T_={pueblo(i,e){let t=new K,n=[],s=Fs(i);t.add(mi("hierba",40));let r=Q(new Nt(7,90),O("#ffffff",{mapa:It("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);r.rotation.x=-vt/2,t.add(r,s);for(let h of[-1,1])for(let u=-5;u<8;u++)t.add(re(Gh(i),h*(5+i()*.4),0,1.5-u*3.6,-h*vt/2)),u%2&&(u>0&&n.push([h*3.1,3.1,-u*3.6+3]),t.add(re(Jl(e.noche),h*3.1,0,-u*3.6+3)));for(let h=-3;h<4;h++)t.add(Nd([-3.7,4.6,-1.5-h*5],[3.7,4.6,-3.5-h*5],i));let o=O("#ffffff",{mapa:It("ladrillo"),rep:[1,5],relieve:2}),a=new K;a.add(re(q(3,13,3,o,0),0,6.5,0),re(q(3.4,.4,3.4,O("#d8cdb8"),0),0,10,0),re(Q(new St(2.5,4.4,4),O("#2f9c84",{r:.6})),0,15.2,0,vt/4));let l=Tt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new K;for(let[h,u,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let f=new K;for(let p of[-.75,.75])f.add(re(q(.08,2,.08,O("#6d4526"),0),p,1,.4));f.add(re(q(1.7,.8,.8,O("#ffffff",{mapa:It("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=q(.3,.05,1.2,O(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,f.add(x)}for(let p=0;p<9;p++)f.add(re(Q(new ve(.11,12,10),O(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(re(f,h,0,u,h<0?.7:-.7))}return t.add(c),{g:t,luces:n,nubes:s}},ciudad(i,e){let t=new K,n=[],s=e.noche?null:Fs(i,7),r=O("#ffffff",{mapa:It("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=Q(new Nt(9,120),r,0,0,-40);o.rotation.x=-vt/2,t.add(mi("baldosa",60,"#b9bfc8"),re(new K,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let h of[-1.5,1.5])a.push({p:[h,.02,8-c*3.4]});t.add(An(new Ot(.13,.01,1.4),O("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(re(q(3,.16,120,O("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let h=-5;h<12;h++)t.add(re(Ro(i,7+i()*17,e.noche),c*(9.2+i()),0,3-h*5));t.add(re(Ro(i,16,e.noche),c*2.6,0,34));for(let h=-3;h<6;h++)t.add(re(Jl(e.noche),c*4.9,.1,1-h*7)),h>=0&&n.push([c*4.9,3.2,1-h*7]),(!e.noche||h%2)&&t.add(re(Co(i),c*6.3,.1,-2.5-h*7))}for(let c=0;c<9;c++)t.add(re(Ro(i,18+i()*24,e.noche),(c-4)*5.5,0,-62-i()*9));let l=[];for(let c=0;c<6;c++){let h=Tt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},i),u=c%2?1:-1;h.rotation.y=u>0?vt:0,h.userData.va={x:u*3,z0:-c*11,v:-u*(5+i()*3)},t.add(h),l.push(h)}return s&&t.add(s),{g:t,luces:n,coches:l,nubes:s}},campo(i,e){let t=new K,n=Fs(i);t.add(mi("hierba",44),Ud(i,14e3,17),M_(i,150,13),Od(i,["#6fae45","#5b9c3f","#83bd52"]),n);for(let r=0;r<16;r++){let o=-vt*i(),a=9+i()*22;t.add(re(Co(i),Math.cos(o)*a,0,Math.sin(o)*a-3))}let s=O("#ffffff",{mapa:It("madera")});for(let r=0;r<12;r++)if(t.add(re(q(.13,1,.13,s,.02),-11+r*2,.5,-6)),r<11)for(let o of[.45,.8])t.add(re(q(2,.11,.06,s,.01),-10+r*2,o,-6));return{g:t,nubes:n,pajaros:9}},bosque(i,e){let t=new K;t.add(mi("hierba",44,"#9fbf8a"),Ud(i,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let n=0;n<90;n++){let s=i()*2*vt,r=4.4+i()*24,o=Math.cos(s)*r,a=Math.sin(s)*r-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=i()<.72?zh(i):Co(i);l.scale.setScalar(1.3+i()*1.4),t.add(re(l,o,0,a,i()*6))}for(let n=0;n<14;n++){let s=new K;s.add(re(Q(new He(.05,.07,.22,10),O("#f3ead8")),0,.11,0),re(Q(new ve(.16,18,10,0,2*vt,0,vt/2),O("#e0322b",{r:.5})),0,.19,0)),t.add(re(s,(i()-.5)*8,0,-1-i()*6))}for(let n=0;n<9;n++)t.add(re(Tt.roca({},i),(i()-.5)*14,-.15,-3-i()*9,i()*6));return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(i){let e=new K,t=Fs(i,7),n=Fd("#1fa3c9","#d9fbff",-.12);n.position.z=-80,e.add(mi("arena",26),n,t),e.children[0].position.z=70;let s=Q(new Nt(150,2.2),O("#ffffff",{r:1}),0,.03,-5.6);s.rotation.x=-vt/2,s.material.transparent=!0,s.material.opacity=.75,s.userData.espuma=!0,e.add(s);for(let[o,a,l]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let c=new K,h=O("#a87a4a",{r:1}),u=0;for(let d=0;d<9;d++)u+=.05*d*.5,c.add(re(Q(new He(.13,.17,.52,10),h),u,.25+d*.47,0));for(let d=0;d<9;d++){let f=Q(new ve(1,14,6),O("#3f9c42",{dos:!0,r:.8}));f.scale.set(1.15,.06,.24);let p=new K;f.position.x=1,p.add(f),p.position.set(u,4.4,0),p.rotation.set(0,d*2*vt/9,-.42),p.userData.ond=d,c.add(p)}c.scale.setScalar(l),e.add(re(c,o,0,a,i()*6))}let r=new K;r.add(re(Q(new He(.04,.04,2.6),O("#ffffff")),0,1.3,0));for(let o=0;o<8;o++)r.add(re(Q(new St(1.4,.6,5,1,!0,o*vt/4,vt/4),O(o%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));return e.add(re(r,2.5,0,-2.2)),{g:e,nubes:t,pajaros:6}},mar(i,e){let t=new K,n=Fd("#0f63a8","#bfe9ff"),s=Fs(i,9),r=new K;n.position.z+=22,t.add(n,s);for(let o=0;o<7;o++)r.add(re(q(.42,.16,3,O("#ffffff",{mapa:It("madera")}),.04),-1.32+o*.44,0,0));return r.add(re(q(3.2,.12,.2,O("#6d4526"),.02),0,.12,-1.1),re(q(3.2,.12,.2,O("#6d4526"),.02),0,.12,1.1)),t.add(r),{g:t,nubes:s,balsa:r,pajaros:5}},submarino(i){let e=new K;e.add(mi("arena",26,"#7fb7c4"));for(let n=0;n<26;n++){let s=Tt.roca({color:["#53707e","#6a5a7e","#4d6672"][n%3]},i);s.scale.setScalar(.6+i()*2.2);let r=-vt*i(),o=4+i()*20;e.add(re(s,Math.cos(r)*o,-.2,Math.sin(r)*o-1,i()*6))}for(let n=0;n<60;n++){let s=new K,r=1+i()*3,o=O(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][i()*4|0],{dos:!0}),a=Q(new ve(1,10,10),o,0,r/2,0);a.scale.set(.12,r/2,.05),s.add(a),s.userData.ond=i()*6;let l=i()*2*vt,c=2.2+i()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(re(s,Math.cos(l)*c,0,Math.sin(l)*c-2,i()*6))}let t=[];for(let n=0;n<16;n++){let s=Tt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][n%4]});s.scale.setScalar(.35+i()*.5),s.userData.nada={r:2.5+i()*7,y:.6+i()*4,v:.25+i()*.3,f:i()*6},t.push(s),e.add(s)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(i){let e=new K,t=Fs(i,8);e.add(mi(null,1,"#eef4fb",160),S_(i,"#6f7888","#ffffff"),t);for(let n=0;n<40;n++){let s=-vt*i(),r=6+i()*24,o=zh(i);o.scale.setScalar(1+i()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=O("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(re(o,Math.cos(s)*r,0,Math.sin(s)*r-3))}for(let n=0;n<9;n++)e.add(re(Tt.roca({},i),(i()-.5)*15,-.1,-2-i()*9,i()*6));return{g:e,nubes:t,clima:"nieve"}},desierto(i){let e=new K;e.add(mi("arena",30,"#ffdfae"),Od(i,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[t,n,s,r]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let o=new K,a=0;for(let l=0;l<5;l++){let c=r*(.12+i()*.16),h=s*(1-l*.07)*(.92+i()*.16);o.add(re(Q(new He(h*.96,h,c,11),O(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][l],{r:1,plano:!0})),0,a+c/2,0)),a+=c}e.add(re(o,t,0,n,i()*6))}for(let t=0;t<12;t++){let n=new K,s=O("#4d8f4a",{r:.9});n.add(re(Q(new Yt(.2,1.5,6,14),s),0,.9,0));for(let r of[-1,1])n.add(re(Q(new Yt(.12,.4,6,12),s),r*.42,1.25+i()*.3,0));e.add(re(n,(i()<.5?-1:1)*(2.8+i()*11),0,-1-i()*15,i()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(i,e){let t=Po("madera","#8fb7c9","#f5f2ea",i,e),n=O("#ffffff",{mapa:It("madera")}),s=Hh(e);t.add(re(Vh(e),-1.3,2.3,-3.12),re(Bd(i),2.6,0,-2.85),re(s,0,3.35,-1.2));let r=new K;r.add(re(q(1.5,.35,2.3,n,.03),0,.25,0),re(q(1.4,.25,2.2,O("#f4f1ea"),.1),0,.52,0),re(q(1.46,.16,1.5,O("#d9534a"),.07),0,.63,.35),re(q(1,.2,.5,O("#ffffff"),.09),0,.72,-.8),re(q(1.5,1.1,.1,n,.03),0,.55,-1.15)),t.add(re(r,-2.75,0,-1.5),re(Tt.maceta({},i),1.4,0,-2.6));let o=Q(new He(1.3,1.3,.03,48),O("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(re(q(.5,.62,.04,O(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:s}},oficina(i,e){let t=Po("baldosa","#5b4a9e","#3f3278",i,e),n=Hh(e),s=new K;t.add(re(Vh(e,2.3,1.8),-1.2,2.4,-3.12),re(Bd(i),2.7,0,-2.85),re(n,0,3.35,-1.2));let r=Tt.mesa({});r.scale.x=1.15;let o=Tt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),s.add(r,re(o,.1,.83,-.15),re(q(.7,.03,.22,O("#e9ecf1"),.01),0,.85,.25));let a=Tt.taza({color:"#ff7a45"},i);a.scale.setScalar(.22),s.add(re(a,.85,.83,.15)),t.add(re(s,.3,0,-2.1),re(Tt.maceta({},i),-3.1,0,-2.5),re(Tt.silla({}),-1.3,0,-1.7,.6));let l=Tt.reloj();return l.scale.setScalar(.36),t.add(re(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:n}},aula(i,e){let t=Po("madera","#f0e2c2","#8a5f38",i,e),n=new K;n.add(q(4,1.9,.08,O("#8a5f38"),.02),re(q(3.8,1.7,.1,O("#22543d",{r:1}),.01),0,0,.01),re(Q(new Nt(3.6,1.6),O("#ffffff",{r:1,mapa:Hi(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(re(n,0,2.3,-3.1));for(let[r,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=Tt.mesa({});a.scale.set(.6,.9,.7),t.add(re(a,r,0,o),re(Tt.silla({color:"#3f6fd9"}),r,0,o+.75,vt));let l=Tt.libros({},i);l.scale.setScalar(.3),t.add(re(l,r+.2,.75,o))}let s=Tt.planeta({});return s.scale.setScalar(.32),t.add(re(s,1.9,.85,-2.5),re(Tt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(i,e){let t=Po("baldosa","#dfe9f0","#7fa3b8",i,e),n=O("#f7fafc",{r:.35});for(let[r,o,a]of[[0,-2.6,0],[-3.1,-.4,vt/2],[3.1,-.4,-vt/2]]){let l=new K;l.add(re(q(3.2,.1,.8,n,.02),0,.95,0),re(q(3.1,.9,.7,O("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let h=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],u=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new K;d.add(Q(new Zt(u.map(f=>new ae(...f)),24),Ve("cristal","#e8f6ff")),re(Q(new He(c%2?.1:.08,c%2?.155:.08,.16,20),O(h,{e:h,ei:.8})),0,.09,0)),l.add(re(d,-1.3+c*.5,1,0))}t.add(re(l,r,0,o,a))}let s=Tt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return s.scale.setScalar(.8),t.add(re(s,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},castillo(i,e){let t=new K,n=O("#6d7470",{r:.95}),s=O("#4a504e",{r:.95}),r=O("#ffffff",{mapa:It("adoquin"),rep:[4,7],r:.55,relieve:2}),o=Q(new Nt(14,26),r,0,0,1),a=Q(new Nt(2.6,20),O("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-vt/2,t.add(o,a,re(q(14,11,.3,s,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(re(q(.3,11,26,s,0),p*7,5.5,1));for(let x=0;x<5;x++){let m=-6.4+x*3.4;t.add(re(Q(new He(.42,.48,9,20),n),p*4.3,4.5,m),re(q(1.3,.5,1.3,n,.04),p*4.3,.25,m),re(q(1.2,.4,1.2,n,.04),p*4.3,7.6,m))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),h=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let m=x*56+p%2*28-28,g=p*56;c.fillStyle=h[i()*h.length|0],c.beginPath(),c.moveTo(m+28,g),c.lineTo(m+56,g+28),c.lineTo(m+28,g+56),c.lineTo(m,g+28),c.closePath(),c.fill(),c.fillStyle=h[i()*h.length|0],c.beginPath(),c.moveTo(m+56,g+28),c.lineTo(m+84,g+56),c.lineTo(m+56,g+84),c.lineTo(m+28,g+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let u=new xn(l);u.colorSpace=Ut;let d=new sn({map:u,transparent:!0});for(let[p,x,m]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(re(new tt(new Nt(x,m),d),p,1.7+m/2,-8.02));for(let p=0;p<3;p++)t.add(re(q(5.4-p*.8,.2,3-p*.5,n,.02),0,.1+p*.2,-6));t.add(re(Tt.trono({}),0,.6,-6.1));let f=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let m=Q(new St(.13,.42,12),O("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);m.castShadow=!1,t.add(m,re(Q(new He(.26,.1,.22,16),Ve("metal","#3a3d40")),p,1.68,x),re(Q(new He(.04,.06,1.6,10),Ve("metal","#3a3d40")),p,.8,x)),f.push([p,2.1,x])}return{g:t,dentro:!0,luces:[[0,4.6,1.5],...f.slice(0,2)],motas:"#d9f5de"}},cocina(i,e){let t=Po("baldosa","#f7dfb8","#d98a4a",i,e),n=O("#3f8f86",{r:.6}),s=O("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(re(q(1.16,.9,.8,n,.02),-3+a*1.2,.45,-2.7),re(q(.4,.04,.05,Ve("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(re(q(1.16,1,.5,n,.02),-3+a*1.2,2.9,-2.9));t.add(re(q(7.3,.1,.9,s,.02),0,.95,-2.68),re(Vh(e,1.9,1.4),0,2.6,-3.12));let r=Tt.mesa({});t.add(re(r,2.3,0,-.9));for(let a=0;a<6;a++)t.add(re(Q(new ve(.12,16,12),O(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(re(Q(new He(.24,.22,.28,28),O(l,{m:.5,r:.35})),a,1.14,-2.6));let o=Hh(e);return t.add(re(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(i){let e=new K,t=Q(new Nt(160,160,120,120),O("#c3c5ca",{mapa:It("crateres"),rep:[9,9],r:1,relieve:5})),n=t.geometry.attributes.position;for(let r=0;r<n.count;r++){let o=n.getX(r),a=n.getY(r),l=Math.hypot(o,a);n.setZ(r,l<5?0:(Math.sin(o*.22)*Math.cos(a*.19)*1.5+Math.sin(o*.6+a*.4)*.3)*Math.min(1,(l-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-vt/2;let s=Tt.planeta({});s.scale.setScalar(5.5),e.add(t,re(s,9,11,-46));for(let r=0;r<16;r++){let o=Tt.roca({color:"#a3a5aa"},i);o.scale.setScalar(.3+i()*1.1),e.add(re(o,(i()-.5)*24,-.1,-2-i()*18,i()*6))}return{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:s}},espacio(i){let e=new K,t=Tt.planeta({});t.scale.setScalar(9),e.add(re(t,-7,-9,-30));let n=Tt.luna({});n.scale.setScalar(1.6),e.add(re(n,9,8,-34));for(let s=0;s<26;s++){let r=Tt.roca({color:"#8a7f78"},i);r.scale.setScalar(.15+i()*.6),r.userData.rueda=.2+i(),e.add(re(r,(i()-.5)*26,(i()-.3)*12,-5-i()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(i){let e=new K;e.add(mi(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new ho(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let n=[],s=[];for(let r=0;r<170;r++){let o=i()*2*vt,a=5+i()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let h=.6+i()*i()*7;n.push({p:[l,h/2,c],s:[.9+i(),h,.9+i()]}),s.push({p:[l,h+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][i()*3|0]})}return e.add(An(new Ot(1,1,1),O("#152244",{r:.35,m:.5}),n),An(new Ot(1,1,1),new sn({color:"#ffffff",toneMapped:!1}),s,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(i,e){let t=new K,n=[],s=O("#f4f7f2",{r:1}),r=(f,p,x,m)=>{let g=q(f,.012,p,s,0);g.castShadow=!1,t.add(re(g,x,.012,m))};t.add(mi("hierba",40,"#cfe8c4"));for(let f=0;f<16;f+=2){let p=Q(new Nt(36,3.4),O("#8fd05f",{mapa:It("hierba"),rep:[9,1],r:1}),0,.006,12-f*3.4);p.rotation.x=-vt/2,p.castShadow=!1,t.add(p)}r(.12,46,-17,-15),r(.12,46,17,-15),r(34,.12,0,-37),r(34,.12,0,-12),r(.12,8,-8,-33),r(.12,8,8,-33),r(16,.12,0,-29);let o=Q(new Ms(4.4,4.52,64),s,0,.014,-12);o.rotation.x=-vt/2,o.castShadow=!1,t.add(o);let a=Tt.porteria({});a.scale.setScalar(1.5),t.add(re(a,0,0,-37));let l=O("#5d6678",{r:1}),c=[],h=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],u=(f,p,x,m)=>{let g=new K;for(let y=0;y<9;y++)g.add(re(q(m,.8,1.3,l,0),0,1.3+y*.8,-y*1.3));t.add(re(g,f,0,p,x));let b=Math.cos(x),A=Math.sin(x);for(let y=0;y<9;y++)for(let w=-m/2+.4;w<m/2;w+=.75){if(i()<.1)continue;let v=-y*1.3+.1,_=w+i()*.2;c.push({p:[f+_*b+v*A,2.05+y*.8+i()*.12,p-_*A+v*b],r:[0,x,0],c:h[i()*h.length|0]})}};u(0,-42,0,46),u(-22,-15,vt/2,48),u(22,-15,-vt/2,48),t.add(An(new Yt(.24,.42,3,8),O("#ffffff",{r:1}),c,!1),An(new ve(.17,8,6),O("#ffffff",{r:1}),c.map(f=>({...f,p:[f.p[0],f.p[1]+.55,f.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][i()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let f=0;f<12;f++)t.add(re(q(3.6,.8,.12,O(d[f%4],{r:.5}),.02),-20.5+f*3.7,.42,-39.6));for(let[f,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new K;x.add(re(q(.5,16,.5,O("#aab2bf",{m:.5,r:.4}),.02),0,8,0),re(q(4.6,2.4,.4,O("#39404d"),.03),0,16.6,0));for(let m=0;m<8;m++)x.add(re(q(.8,.8,.1,O("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+m%4*1.1,16.1+(m>>2),.26));x.rotation.y=Math.atan2(-f,-12-p),x.position.set(f,0,p),t.add(x)}return n.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:n,nubes:null}},ring(i,e){let t=new K,n=4.3,s=O("#dfe6ee",{r:.95}),r=O("#1c3f94",{r:.7}),o=O("#c9252c",{r:.7}),a=O("#f3f5f8",{r:.6}),l=O("#10131d",{r:1});t.add(re(q(n*2+.5,.1,n*2+.5,s,.02),0,-.05,0),re(q(n*2+.5,1.1,n*2+.5,r,.02),0,-.66,0));let c=mi(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let h=(x,m,g)=>{let b=Q(x,O(m,{r:1}),0,g,0);b.rotation.x=-vt/2,b.castShadow=!1,t.add(b)};h(new vs(1.95,64),"#c9d6ea",.004),h(new Ms(1.95,2.07,64),"#c9252c",.006),h(new Ms(2.2,2.26,64),"#1c3f94",.006);for(let[x,m,g]of[[-n,-n,o],[n,-n,r],[-n,n,a],[n,n,a]])t.add(re(Q(new He(.07,.07,1.75,16),O("#3a4150",{m:.6,r:.35})),x,.85,m),re(q(.24,1.15,.24,g,.06),x*.975,.82,m*.975));for(let[x,m]of[.45,.8,1.15,1.5].entries())for(let[g,b,A]of[[0,-n,0],[-n,0,vt/2],[n,0,vt/2]]){let y=Q(new He(.028,.028,n*2,10),[o,a,r,a][x]);y.rotation.set(0,A,vt/2,"YXZ"),y.position.set(g,m,b),t.add(y)}let u=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],f=(x,m,g,b)=>{let A=Math.cos(g),y=Math.sin(g),w=new K;for(let v=0;v<11;v++)w.add(re(q(b,.75,1.1,l,0),0,-1+v*.62,-v*1.05));t.add(re(w,x,0,m,g));for(let v=0;v<11;v++)for(let _=-b/2;_<b/2;_+=.62){if(i()<.06)continue;let S=-v*1.05,C=_+i()*.2;u.push({p:[x+C*A+S*y,-.28+v*.62+i()*.12,m-C*y+S*A],r:[0,g,0],c:d[i()*d.length|0]})}};f(0,-7.6,0,30),f(-8.4,0,vt/2,26),f(8.4,0,-vt/2,26),t.add(An(new Yt(.22,.4,3,8),O("#ffffff",{r:1}),u,!1),An(new ve(.155,8,6),O("#ffffff",{r:1}),u.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][i()*4|0]})),!1));let p=Q(new Nt(14,1),O("#ffffff",{r:.8,mapa:Hi(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let m=new K;m.add(q(.9,.5,.3,l,.04),re(q(.75,.36,.06,O("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),m.rotation.x=.6,m.position.set(-6.2+x*2.5,7.4,-7.5),t.add(m)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(i,e){let t=new K,n=new Se(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),s=[];for(let u=0;u<=20;u++){let d=u/20*vt/2;s.push([Math.sin(d)*5,5-Math.cos(d)*5])}new $t().moveTo(14,0);let o=new Bt,a=[],l=[],c=[[22,0],[0,0],...s.map(([u,d])=>[-u-3,d]),[-8,30]];c.forEach(([u,d])=>a.push(-40,d,u,40,d,u));for(let u=0;u<c.length-1;u++)l.push(u*2,u*2+1,u*2+2,u*2+1,u*2+3,u*2+2);o.setAttribute("position",new Ke(a,3)),o.setIndex(l),o.computeVertexNormals();let h=Q(o,O(n,{r:1,dos:!0}));return h.castShadow=!1,t.add(h),{g:t,cielo:["#"+n.clone().multiplyScalar(.5).getHexString(),"#"+n.getHexString()],estudio:!0}}},zd=(i,e,t)=>T_[i](e,t);var Os=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),br="Montserrat, sans-serif",Mr="#ffd23f",Wh=(i,e)=>{let[t,n]=i.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(n?","+n:"")};function Gd(i,e,t,n,s,r,o,a){let l=Math.min(e,t)/1080,c=f=>{let p=f.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},h=[];i.save(),i.textBaseline="middle",i.lineJoin="round";for(let f of o.cosas){for(let p of f.g.marcas??[])h.push({...p,de:p.de(s),hasta:p.hasta?.(s)??s+1,radio:p.foco&&p.foco*f.o.tam});f.o.etiqueta&&h.push({texto:f.o.etiqueta,de:(f.o.cuando??.08+f.i*.16)+.25,hasta:s+1,encima:1,en:()=>f.w.position.clone().add(new F(0,f.alto*1.04,0))})}for(let f of h){if(!f.radio||n<f.de||n>f.de+f.dura)continue;let p=f.en(),x=c(p);if(!x)continue;let m=new F().setFromMatrixColumn(a.matrixWorld,0),g=c(p.clone().addScaledVector(m,f.radio))??x,b=Math.max(30*l,Math.abs(g[0]-x[0])),A=(n-f.de)/f.dura;i.globalAlpha=Os((1-A)*2),i.strokeStyle=Mr,i.lineWidth=6*l,i.beginPath(),i.arc(...x,b*(1.7-.7*(1-(1-A)**4)),0,7),i.stroke()}let u=[],d=(e<t?40:34)*l;for(let f of h){if(!f.texto||n<f.de||n>f.hasta)continue;let p=f.en(),x=c(p);if(!x)continue;let m=Os((n-f.de)/.22),g=1-(1-m)**3;i.font=`800 ${d}px ${br}`;let b=i.measureText(f.texto).width+d*1.1,A=d*1.6,y=x[0],w=x[1]-(f.encima?d*1.6:0);if(f.lado){let v=new F().setFromMatrixColumn(a.matrixWorld,0);y=(c(p.clone().addScaledVector(v,f.lado*f.aparte))??x)[0]+f.lado*(b/2+34*l)}y=Os(y,b/2+26*l,e-b/2-26*l);for(let v=0;v<6;v++){let _=u.find(S=>Math.abs(S[0]-y)<(S[2]+b)/2+8*l&&Math.abs(S[1]-w)<A+6*l);if(!_)break;w=_[1]-A-10*l}u.push([y,w,b]),i.globalAlpha=Os(m*1.6),(f.lado||f.encima)&&(i.strokeStyle="#fff",i.lineWidth=4*l,i.beginPath(),i.moveTo(...x),i.lineTo(x[0]+(y-x[0])*g,x[1]+(w-x[1])*g),i.stroke(),i.fillStyle=Mr,i.beginPath(),i.arc(...x,8*l,0,7),i.fill()),i.save(),i.translate(y,e<t&&w>t*.67&&w<t*.79?t*.8:w),i.scale(.7+.3*g,.7+.3*g),i.fillStyle="rgba(13,16,28,.9)",i.beginPath(),i.roundRect(-b/2,-A/2,b,A,A*.28),i.fill(),i.strokeStyle=Mr,i.lineWidth=3*l,i.stroke(),i.fillStyle="#fff",i.textAlign="center",i.fillText(f.texto,0,d*.06),i.restore()}if(i.globalAlpha=1,r.progreso){let[f,p]=r.progreso,x=e*.08,m=e*.84,g=t*(e<t?.052:.035),b=10*l;i.fillStyle="rgba(255,255,255,.3)",i.beginPath(),i.roundRect(x,g,m,b,b/2),i.fill(),i.fillStyle=Mr,i.beginPath(),i.roundRect(x,g,Math.max(b,m*(f+(p-f)*Os(n/s))),b,b/2),i.fill()}if(r.contador?.suya){let{de:f,a:p,unidad:x}=r.contador,m=Os(n/s/.8),g=f+(p-f)*(1-(1-m)**2),b=(e<t?120:92)*l,A=t*(e<t?.098:.09),y=Wh(g,r.contador.dec??0),w=Wh(p,r.contador.dec??0);i.textAlign="left",i.shadowColor="rgba(0,0,0,.65)",i.shadowBlur=20*l,i.font=`800 ${b}px ${br}`;let v=i.measureText(w).width,_=x?16*l:0;i.font=`800 ${b*.5}px ${br}`;let S=e/2-(v+_+(x?i.measureText(x).width:0))/2;x&&(i.fillStyle=Mr,i.fillText(x,S+v+_,A+b*.14)),i.textAlign="right",i.font=`800 ${b}px ${br}`,i.fillStyle="#fff",i.fillText(y,S+v,A)}else if(r.contador){let{de:f,a:p,unidad:x}=r.contador,m=f+(p-f)*Os(n/s),g=(e<t?78:64)*l,b=t*(e<t?.092:.085);i.textAlign="right",i.shadowColor="rgba(0,0,0,.65)",i.shadowBlur=18*l;let A=e*.92;x&&(i.font=`800 ${g*.5}px ${br}`,i.fillStyle=Mr,i.fillText(x,A,b+g*.14),A-=i.measureText(x).width+10*l),i.font=`800 ${g}px ${br}`,i.fillStyle="#fff",i.fillText(Wh(m,r.contador.dec??0),A,b)}i.restore()}var kd=Math.PI,Vd={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},Hd={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},w_=(i,e)=>{let t=new $t;t.moveTo(0,0),t.quadraticCurveTo(e,i*.45,0,i),t.quadraticCurveTo(-e,i*.45,0,0);let n=new Ei(t,10),s=n.attributes.position;for(let r=0;r<s.count;r++)s.setZ(r,.35*s.getY(r)**2/i-Math.abs(s.getX(r))*.4);return n.computeVertexNormals(),n};function Wd(i){if(i.encima||i.gris||i.semilla%3===2)return null;let e=cn("cerca"+i.lugar+i.semilla),t=new K,n=[],s=i.semilla%2?1:-1,r=(a,l,c=1)=>{let h=new K;return h.userData.en=[a,l,c],t.add(h),n.push(h),h};if(Vd[i.lugar])for(let a of[s,-s]){let l=r(a*1.02,-1.06,a===s?1:.7),c=7;for(let h=0;h<c;h++){let u=new Se(Vd[i.lugar]).multiplyScalar(.6+.5*e()),d=Q(w_(.5+.35*e(),.1+.05*e()),O(u,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(h/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(Hd[i.lugar])for(let a of[s,-s]){let l=r(a*1.05,-1.1,a===s?1:.6);for(let c=0;c<3;c++){let h=Q(new Kr(.2+.13*e(),0),O(new Se(Hd[i.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);h.rotation.set(e()*3,e()*3,e()*3),l.add(h)}}else if(i.lugar==="estadio")for(let a of[-1,1]){let l=r(a*.82,-1.12),c=O(["#7a1f2b","#1f3a7a"][a>0?1:0]),h=O(["#8a5a3c","#d9a077"][a>0?1:0]),u=Q(new Yt(.2,.2,6,16),c,0,-.1,0);u.scale.set(1.25,1,.8),l.add(u,Q(new ve(.13,20,16),h,0,.24,0),Q(new ve(.137,20,16,0,7,0,1.7),O("#2a1c16"),0,.255,.005))}else if(i.lugar==="ring"){let a=r(0,-.9),l=Q(new He(.045,.045,6,16),O("#c5252f",{r:.5}));l.rotation.z=kd/2+s*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new F;return{g:t,pon(a,l){let h=Math.tan(a.fov*kd/360)*.8,u=h*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),n.forEach((d,f)=>{let[p,x,m]=d.userData.en;o.set(p*u,x*h,-.8),d.position.copy(o),d.scale.setScalar(m*h*.95),d.rotation.z=.035*Math.sin(l*1.1+f*2)})}}}var Yn=Math.sin,Sr=Math.cos,qi=Math.PI,Yd=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),gi=i=>1-(1-Yd(i))**3,qn=i=>{let e=Yn(i*127.1)*43758.5453;return e-Math.floor(e)},Xd={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},qd={golpe:.2,radiografia:.34,ko:.1,cristal:0};function Zd(i){let e=i.pasa.filter(r=>Xd[r.que]).sort((r,o)=>r.cuando-o.cuando).map(r=>({...r})),t=i.quien,n=t.map((r,o)=>o).filter(r=>t[r].hace==="boxea");e.forEach((r,o)=>{let a=r.a?t.findIndex(f=>f.nombre===r.a):-1;r.v=r.que==="cristal"?-1:a>=0?a:n.length?n.at(-1):t.length-1,r.de=r.que==="cristal"?n[0]??(t.length?0:-1):n.find(f=>f!==r.v)??-1;let l=(e[o+1]?.cuando??1e9)-r.cuando,c=r.cuando-(e[o-1]?.cuando??-1e9),[h,u,d]=Xd[r.que];r.h=Math.min(h,l*.15),r.l=l<.7?0:Math.min(u,l-.3),r.k=d,r.fuerte=c>.4});let s=r=>e.reduce((o,a)=>{let l=r-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*Yd(l-a.h,0,a.l)},r);for(let r of e)r.c=s(r.cuando);return{L:e,tm:s}}function Jd(i,e,{p:t,a:n},s,r,o){for(let a of i.L){let l=e-a.cuando,c=s(a);if(a.que==="cristal"){let h=r(a),u=gi((l+.3)/.3)*(1-gi((l-1)/.3));if(h&&u>0&&(t.lerp(h,u),n.lerp(c,u)),l>0){let d=.3*Math.exp(-l*5);n.y+=d*1.6,t.z+=d*.4}}else{let h=a.que==="radiografia"?qd.radiografia*gi((l+.16)/.16)*(1-gi((l-a.h-a.l)/.35)):l>0?qd[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*gi((l+.2)/.2);h&&(t.lerp(c,h),n.lerp(c,Math.max(0,h)*1.1))}if(a.que==="ko"&&l>.35){let h=o(a).sub(n).multiplyScalar(.6*gi((l-.35)/1.1));n.add(h),t.add(h.setY(h.y*.3))}if(l>0&&l<.7){let h=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=h*Yn(l*97),t.y+=h*Yn(l*121+1),n.x+=h*.8*Yn(l*88+2),n.y+=h*.8*Yn(l*109)}}}function $d(i,e){let t=0,n=0;for(let s of i.L){let r=e-s.cuando;s.fuerte&&r>=0&&r<.085&&(t=r<.04?2:1),s.que==="radiografia"&&(n=Math.max(n,gi((r+.05)/.05)*(1-gi((r-s.h-s.l)/.15))))}return{impacto:t,rayos:n}}function jd(i,e){let t=_=>{let S=new sn({color:_,depthWrite:!1,transparent:!0,toneMapped:!1});return S.onBeforeCompile=C=>{C.vertexShader=C.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},S.customProgramCacheKey=()=>"hueso",S},n=t("#f3fbff"),s=t("#0d3f9e"),r=[],o=(_,S,C,M,T,R,E=n,D=6)=>{let L=new tt(S,E);return L.position.set(C,M,T),R&&L.scale.set(...R),L.renderOrder=D,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,_.add(L),r.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],h=e?l*.96:.28,u=e?.hy??.6,d=e?.sb??.44,f=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],m=new ve(1,20,14),g=Math.min(.034,p[3]*.75);o(i.cab,m,0,h+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(i.cab,new Ot(1,1,1),0,h-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let _ of[-1,1])o(i.cab,m,_*a*.36,h+l*.06,c*.62,[a*.23,l*.19,c*.2],s,7);o(i.cab,m,0,h-l*.2,c*.72,[a*.1,l*.13,c*.1],s,7);for(let _=-2;_<=2;_++)o(i.cab,new Ot(1,1,1),_*a*.16,h-l*.52,c*.64,[a*.03,l*.22,c*.06],s,7);let b=8;for(let _=0;_<b;_++)o(i.tr,new He(.03,.034,u/b*.72,10),0,u*(_+.5)/b,-.03);let A=[];for(let _=0;_<6;_++){let S=d*(.5+.22*Yn((_+1)/6*qi)),C=o(i.tr,new ut(S,.0125,6,26,qi*1.82),0,u*(.42+_*.085),.005,[1,.62,1]);C.rotation.set(qi/2+.18,0,qi*.59),A.push(C)}let y=(_,S,C,M=0,T=g)=>{o(_,new Yt(T*.62,S*.78,4,10),M,C-S/2,0);for(let R of[0,-S])o(_,m,M,C+R*.92-S*.04,0,[T*1.05,T*.95,T*1.05])};for(let _ of[-1,1]){let S=o(i.tr,new Yt(.016,d*.8,4,8),_*d*.5,u+.01,.04);S.rotation.z=qi/2+_*.12;let C=o(i.cad,new ut(f*.62,.026,8,20),_*f*.62,.02,0,[1,.85,1]);C.rotation.y=_*.5}i.bra.forEach(_=>{y(_,p[0],0,0,g*1.1),y(_.b,p[1],0,-g*.5,g*.72),y(_.b,p[1],0,g*.6,g*.72),o(_.b,m,0,-p[1]-.05,0,[g*1.7,g*2.1,g*1.3])}),i.pie.forEach(_=>{y(_,x[0],0,0,g*1.45),y(_.b,x[1],0,-g*.3,g*1.15),o(_.b,m,0,-x[1]-.03,.06,[g*1.4,g,g*3.2])});let w=t("#ff3a2f"),v={cabeza:r.slice(0,2),cuerpo:A.slice(0,4)};return(_,S,C)=>{for(let M of r)M.visible=_;for(let[M,T]of Object.entries(v))for(let R of T)R.material=_&&M===S?w:n;w.color.set("#ff3a2f").lerp(new Se("#ffffff"),.35+.35*Yn(C*16))}}function Kd(i,e,t,n,s,r,o){let a=Math.min(e,t*.7);for(let l of s.L){let c=n-l.cuando;if(c<0||c>1.6)continue;let h=r(l);if(!h)continue;let u=h[0]*e,d=h[1]*t,f=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(i.save(),i.lineJoin=i.lineCap="round",c<.24){let x=1-c/.24;i.fillStyle=`rgba(255,255,255,${.5*x*p})`,i.beginPath();let m=34,g=Math.floor(n*24);for(let b=0;b<m;b++){let A=b/m*2*qi+qn(f+b+g)*.16,y=.008+.03*qn(b*3+g),w=a*(.3+.3*qn(b*7+g));i.moveTo(u+Sr(A)*w,d+Yn(A)*w),i.lineTo(u+Sr(A-y)*(e+t),d+Yn(A-y)*(e+t)),i.lineTo(u+Sr(A+y)*(e+t),d+Yn(A+y)*(e+t))}i.fill()}if(l.fuerte&&c>.08&&c<.2&&(i.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,i.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*gi(c/.42)),m=1-c/.42;i.strokeStyle=`rgba(255,255,255,${m})`,i.lineWidth=a*.014*m+1,i.beginPath(),i.arc(u,d,x,0,7),i.stroke()}if(c<.62)for(let x=0;x<13;x++){let m=-qi*qn(f+x*5)*1.1+.15,g=a*(.35+.75*qn(f+x*9)),b=u+Sr(m)*g*c,A=d+Yn(m)*g*c+a*1.3*c*c,y=a*(.004+.009*qn(x+f))*(1-c/.62);i.fillStyle=o?"#fff":"#d9f1ff",i.beginPath(),i.arc(b,A,Math.max(.1,y),0,7),i.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*gi((c-.05)/.25)),m=(g,b=11)=>{i.beginPath();for(let A=0;A<b*2;A++){let y=A/b*qi+f+c*2,w=x*g*(A%2?.42:.8+.35*qn(f+A));i[A?"lineTo":"moveTo"](u+Sr(y)*w,d+Yn(y)*w)}i.closePath()};m(1),i.lineWidth=a*.012,i.strokeStyle="#1c0f08",i.stroke(),i.fillStyle=o?"#fff":"#ffb800",i.fill(),m(.72),i.fillStyle=o?"#fff":"#fff27a",i.fill(),m(.4),i.fillStyle="#fff",i.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,m=[];for(let g=0;g<15;g++){let b=g/15*2*qi+qn(f+g)*.3,A=a*.02,y=[[u,d]],w=(e+t)*(.22+.5*qn(f+g*4));for(;A<w*gi((c+.03)/.07);)A+=a*(.05+.09*qn(f+A+g)),b+=(qn(f+A*3+g)-.5)*.2,y.push([u+Sr(b)*A,d+Yn(b)*A]);m.push(y)}for(let[g,b]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){i.strokeStyle=g,i.lineWidth=Math.max(1,a/1080*b*1.6),i.beginPath();for(let A of m)A.forEach((y,w)=>i[w?"lineTo":"moveTo"](...y));for(let A=1;A<5;A++)m.forEach((y,w)=>{let v=y[A],_=m[(w+1)%m.length][A];v&&_&&qn(f+w*3+A)>.28&&(i.moveTo(...v),i.lineTo(..._))});i.stroke()}i.fillStyle=`rgba(255,255,255,${.35*x})`;for(let g=0;g<9;g++){let b=m[g][1+g%3],A=m[(g+1)%15][1+g%3];b&&A&&(i.beginPath(),i.moveTo(u,d),i.lineTo(...b),i.lineTo(...A),qn(g+f)>.6&&i.fill())}}i.restore()}}var ls=Math.PI,it=Math.sin,Un=Math.cos,Li=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Io=i=>(i=Li(i),i*i*(3-2*i)),Tr=i=>1-(1-Li(i))**3,A_=i=>(i=Li(i),i===0?0:i===1?1:2**(-9*i)*it((i*9-.75)*2*ls/3)+1),jl=(i,e,t)=>i+(e-i)*t,E_={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},Qd={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},C_={dia:1.05,atardecer:.85,noche:.55,gris:1.15},R_={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},Xh={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},P_="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",I_="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",L_="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",ep=new F(0,1,0),D_=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
`,""),N_={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38},U_=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],qh={},tp=i=>(i.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(i.image,0,0,1,1);let[n,s,r]=t.getImageData(0,0,1,1).data;return[n/255,s/255,r/255]})(),new Se().setRGB(...i.userData.media,Ut)),F_=(i,e)=>{let t=e!=="plastilina",n=e==="retro"?".04":e==="poligonos"?".0004":".12";i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${n}+${e==="facetas"?".5":".02"})*${n};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},i.customProgramCacheKey=()=>"amasa"+e},O_=i=>{let e=i.geometry;if(!e||i.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function B_(i,e,t){if(e==="cubos"&&z_(i),e==="macro"){let s=new Set;i.traverse(r=>{for(let o of[r.material].flat())o?.isMeshStandardMaterial&&!s.has(o)&&!r.userData.cielo&&(s.add(o),o.envMapIntensity=1.6,o.roughness=Math.max(.08,o.roughness*.42),o.metalness=Math.min(1,o.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let s=new Map;i.traverse(r=>{r.userData.cielo||r.userData.hecho||!r.material?.isMeshStandardMaterial||r.material.transparent||r.geometry?.type==="PlaneGeometry"||!O_(r)||(s.has(r.material)||s.set(r.material,[e,"facetas"].map(o=>{let a=r.material.clone();return F_(a,o),a})),r.material=s.get(r.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(r.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let n=new Set;i.traverse(s=>{if(!s.userData.cielo)for(let r of[s.material].flat()){if(!r||n.has(r)||!r.isMeshStandardMaterial)continue;if(n.add(r),e==="realista"){if(r.envMapIntensity=1,r.roughness=Math.max(.12,r.roughness*(r.map&&t,.8)),r.color&&!r.map){let a={};r.color.getHSL(a),r.color.setHSL(a.h,a.s*.82,a.l*.96)}continue}let o=r.transparent&&r.map;if(e==="inflado"){if(o)continue;r.map&&!r.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(r.map.userData.n)&&(r.color.multiply(tp(r.map)),r.map=null),r.bumpMap=null,r.flatShading=!1,r.metalness=0,r.roughness=.3,r.envMapIntensity=1.5;let a={};r.color.getHSL(a),r.color.setHSL(a.h,Math.min(1,a.s*1.05),a.l+(.72-a.l)*.38),r.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&r.map&&!o&&!r.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(r.map.userData.n)&&(r.color.multiply(tp(r.map)),r.map=null,r.bumpMap=null),e==="plastilina"?(r.roughness=.82,r.metalness*=.2,!o&&!r.map&&(r.bumpMap=It("huellas"),r.bumpScale=5)):e==="poligonos"?(r.flatShading=!0,r.roughness=1,r.map&&!o&&!r.emissiveMap&&(r.bumpMap=null)):(r.roughness=1,r.metalness=0,r.bumpMap=null,e!=="ladrillos"&&(r.envMapIntensity=.3)),r.needsUpdate=!0}})}var np,Yh=new Map;function z_(i){np??=(()=>{let n=cn("grano"),s=8,r=new Uint8Array(s*s*4);for(let a=0;a<s*s;a++){let l=190+n()*65;r.set([l,l,l,255],a*4)}let o=new _s(r,s,s);return o.colorSpace=Ut,o.magFilter=o.minFilter=Ht,o.wrapS=o.wrapT=Ln,o.needsUpdate=!0,o})();let e=n=>{if(!Yh.has(n)){let s=new OffscreenCanvas(24,24);s.getContext("2d").drawImage(n.image,0,0,24,24);let r=new xn(s);r.colorSpace=Ut,r.magFilter=r.minFilter=Ht,r.wrapS=r.wrapT=Ln,r.repeat.copy(n.repeat),Yh.set(n,r)}return Yh.get(n)};i.traverse(n=>{if(!n.isMesh||n.isInstancedMesh||!n.geometry||n.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(n.geometry.type+n.geometry.constructor.name)||n.userData.cielo)return;let s=n.geometry;s.computeBoundingBox();let r=s.boundingBox,o=r.getSize(new F);if(o.length()>1.6)return;let a=r.getCenter(new F);n.geometry=new Ot(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;i.traverse(n=>{if(!n.userData.cielo)for(let s of[n.material].flat())!s?.isMeshStandardMaterial||t.has(s)||s.transparent||s.emissiveMap||(t.add(s),s.map?s.map.userData.n&&(s.map=e(s.map)):s.map=np,s.bumpMap=null,s.roughness=.9,s.metalness*=.3,s.needsUpdate=!0)})}function G_(i){let e=cn(i),t=new K,n=new Ot(1,1,1),s={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,h=a<0?s.rojo:s.azul,u=e()*.06;h.push({p:[l,.62+u,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+u,c+.17],s:[.3,.4,.06]}),s.piel.push({p:[l,1.03+u,c],s:[.3,.3,.3]}),s.casco.push({p:[l,1.2+u,c],s:[.35,.14,.35]}),s.pluma.push({p:[l,1.34+u,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;s.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),s.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let r={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(s))t.add(An(n,O(r[o],{r:.9}),a,o!=="punta"));return t}function En(i,e,t,n){let s=new Bn(e,t,i),r=new Jt;return s.frustumCulled=!1,s.userData.adorno=!0,{o:s,pon(o,a){for(let l=0;l<i;l++)r.scale.setScalar(1),r.rotation.set(0,0,0),n(r,l,o,a),r.updateMatrix(),s.setMatrixAt(l,r.matrix);s.instanceMatrix.needsUpdate=!0}}}var Ii=(i,e=1)=>new sn({color:new Se(i).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),Zh=i=>i.scale.setScalar(0),Jh=class{constructor(e,t,n){this.m=e,this.D=t,Dd(e.dibujo);let s=cn(e.lugar+e.semilla),r=this.sc=new Ki,o=e.hora==="noche",a=this.st=zd(e.lugar,s,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(S=>S.texto&&(S.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(S=>S.cosa==="planeta")&&(a.gira.visible=!1),r.add(a.g);let[h,u]=a.cielo??E_[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new tt(new ve(180,32,24),new Gn({side:on,depthWrite:!1,fog:!1,uniforms:{a:{value:new Se(h)},b:{value:new Se(u)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new F(...Qd[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,r.add(d),this.cu=d,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(r.fog=new kr(u,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[f,p,x]=Qd[e.hora],m=this.sol=new ws(a.luz??f,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,m.castShadow=!0,m.shadow.mapSize.set(2048,2048);let g=c?6:13;if(Object.assign(m.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.5,far:60}),m.shadow.bias=-4e-4,m.shadow.normalBias=.035,m.shadow.radius=4,r.add(m,m.target),r.add(new ao(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),r.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let S=new ws(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);S.position.set(-6,4,-6),r.add(S)}e.quien.length&&!a.colorLuz&&(this.relleno=new ws("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:c?.75:o?.4:.3),r.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((S,C)=>{if(!o&&!c&&!a.colorLuz)return;let M=new Ss(a.colorLuz?.[C]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);M.position.set(...S),r.add(M)});let b=this.G=Zd(e);this.gente=e.quien.map((S,C)=>{let M={...S,ser:S.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":S.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(S.hace),golpea:b.L.filter(te=>te.de===C),recibe:b.L.filter(te=>te.v===C)},T=["perro","gato"].includes(M.ser)?Ad(M):wd(M,e.dibujo),R=["camina","corre","empuja"].includes(M.hace),E=new K,D=M.hace==="sentado"&&e.cosas.some(te=>te.cosa==="trono"&&te.en&&Math.hypot(te.en[0]-M.en[0],te.en[1]-M.en[1])<1),L=new K;L.add(T.g),D&&L.position.set(0,.3,.22),E.add(L),r.add(E);let N=["pueblo","ciudad","bosque"].includes(e.lugar),B=M.hacia??(M.hace==="trepa"?"fondo":R?N?"camara":"derecha":null),k=B==="derecha"?1.2:B==="izquierda"?-1.2:B==="fondo"?ls:B==="camara"?0:T.plano&&["escribe","sentado"].includes(M.hace)?M.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(M.en[0]||.01)*(M.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(M.hace)?.5:.16;T.plano&&(T.lado=M.hace==="empuja"?Math.sign(it(k))||1:Math.abs(it(k))>.6?Math.sign(it(k)):0),E.rotation.y=k;let G=R?T.pon(t,t):0,W=c&&G>4.4?4.4/G:1;if(M.lleva){let te=kh({cosa:M.lleva,tam:1},s,{noche:o});te.scale.setScalar(.34),te.position.set(0,-.42,.16),T.mano.add(te)}if(M.hace==="trepa"){let te=Tt.escalera();te.position.set(0,0,.5),E.add(te)}if(["escribe","sentado"].includes(M.hace)&&(D||E.add(Tt.silla({})),M.hace==="escribe")){let te=Tt.mesa({}),ue=Tt.ordenador({});te.scale.set(.8,.95,.72),te.position.z=.92,ue.scale.setScalar(.42),ue.rotation.y=ls,ue.position.set(0,.8,1.02),E.add(te,ue)}if(M.hace==="lee"){let te=Tt.libro({});te.scale.set(.42,.3,.36),te.rotation.x=-.7,te.position.set(0,T.libro??1.12,.5),E.add(te)}return{q:M,p:T,w:E,dir:[it(k),Un(k)],fre:W,tot:G*W,x:M.en[0],z:M.en[1],y:M.en[2]??(l?.4:0)}}),this.cosas=e.cosas.map((S,C)=>{let M=kh(S,s,{noche:o}),T=new K;T.add(M),T.position.set(S.en[0],S.en[2]??0,S.en[1]),T.rotation.y=(S.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[S.cosa]??0)*ls/180,r.add(T),M.anima?.(0,t);let R=new jn().setFromObject(M);M.ancho&&(R.min.set(-M.ancho/2,0,-.6),R.max.set(M.ancho/2,M.alto,.6));let E=["arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(S.cosa);return{o:S,g:M,w:T,i:C,alto:Math.max(.3,R.max.y)*S.tam,ancho:Math.max(.3,R.max.x-R.min.x,(R.max.z-R.min.z)*.85)*S.tam,hondo:(R.max.z-R.min.z)*S.tam/2,mueve:S.mueve??(S.cosa==="avion"?"pasa":E?"quieto":"balancea")}}),this.nub=[];let A=[],y=new rn(1,1),w=new Ot(1,1,1),v=(S,C)=>{let M=it(S*12.9898+C*78.233)*43758.5453;return M-Math.floor(M)},_=e.clima??a.clima;_==="lluvia"&&A.push(En(700,w,Ii("#b9d6ff",.8),(S,C,M,T)=>{let R=9-(v(C,1)*9+M*13)%9;S.position.set(T.x+(v(C,2)-.5)*15-R*.08,R,T.z+(v(C,3)-.55)*15),S.scale.set(.011,.42,.011),S.rotation.z=.08}),En(130,new ut(1,.06,4,18),Ii("#cfe2ff",.5),(S,C,M,T)=>{let R=(M*1.9+v(C,4))%1,E=Math.floor(M*1.9+v(C,4));S.position.set(T.x+(v(C+E*7,5)-.5)*9,.03,T.z+(v(C+E*3,6)-.5)*9),S.rotation.x=ls/2,S.scale.setScalar((c?0:.2)*R)})),_==="nieve"&&A.push(En(520,y,Ii("#ffffff"),(S,C,M,T)=>{S.position.set(T.x+(v(C,2)-.5)*16+it(M*.8+C)*.4,8-(v(C,1)*8+M*(.8+v(C,7)))%8,T.z+(v(C,3)-.55)*15),S.scale.setScalar(.022+v(C,9)*.035)})),_==="viento"&&A.push(En(120,w,O("#e79a3a",{dos:!0}),(S,C,M,T)=>{S.position.set(T.x-9+(v(C,1)*18+M*(3+2*v(C,5)))%18,.3+v(C,2)*4+it(M*2+C)*.4,T.z+(v(C,3)-.5)*10),S.rotation.set(M*4+C,M*3+C,C),S.scale.set(.13,.01,.09)})),(_==="chispas"||a.motas)&&A.push(En(110,y,Ii(_==="chispas"?"#ffa53a":a.motas,_==="chispas"?3:1.4),(S,C,M,T)=>{let R=_==="chispas"?.9:.12;S.position.set(T.x+(v(C,1)-.5)*9+it(M*.6+C)*.4,.1+(v(C,2)*5+M*R*(.5+v(C,4)))%5,T.z+(v(C,3)-.5)*9),S.scale.setScalar((.009+.014*v(C,5))*(.6+.4*it(M*3+C)))})),a.burbujas&&A.push(En(120,y,Object.assign(Ii("#d8f8ff"),{opacity:.55}),(S,C,M,T)=>{S.position.set((v(C%9,1)-.5)*9+it(M*2+C)*.12,(v(C,2)*7+M*1.1)%7,-4+(v(C%9,3)-.5)*9),S.scale.setScalar(.02+v(C,5)*.05)})),a.pajaros&&!o&&A.push(En(a.pajaros*2,w,O("#ffffff",{r:1}),(S,C,M)=>{let T=C>>1,R=C%2?1:-1,E=M*.22+T*.5,D=.55*it(M*9+T*2);S.position.set(Un(E)*(9+T)+R*.17*Un(D),7.4+T*.5+it(M+T)*.3+.17*it(D),-15+it(E)*6),S.rotation.set(0,0,R*D),S.scale.set(.36,.025,.13)})),a.paquetes&&A.push(En(a.paquetes,w,Ii("#5ff0ff",2.6),(S,C,M)=>{let T=C%2,R=(v(C,1)*50+M*(6+v(C,2)*8))%50-25,E=Math.round((v(C,3)-.5)*14)*1.5;S.position.set(T?R:E,.1,T?E-6:R-8),S.scale.set(T?.8:.08,.08,T?.08:.8)})),a.vapor&&A.push(En(26,y,Object.assign(Ii("#ffffff",.9),{opacity:.13}),(S,C,M)=>{let T=(v(C,1)+M*.35)%1;S.position.set(a.vapor[0]+it(M+C)*.1*T+(C%2-.5)*.7,a.vapor[1]+T*1.2,a.vapor[2]),S.scale.setScalar(.06+T*.2)})),e.cosas.forEach((S,C)=>{if(S.cosa==="volcan"||S.cosa==="fuego"){let M=S.cosa==="volcan";A.push(En(M?90:34,y,Ii("#ff9a2a",2.6),(T,R,E)=>{let D=(v(R,1)+E*(M?.55:.8))%1,L=v(R,2)*7,N=M?1.8*v(R,3):.35;T.position.set(S.en[0]+Un(L)*N*D*S.tam,(M?3.2+4.5*D-5.5*D*D:.5+D*1.7)*S.tam,S.en[1]+it(L)*N*D*S.tam),T.scale.setScalar((M?.075:.03)*(1-D)*S.tam)}))}});for(let S of e.pasa){let C=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},M=Math.min(0,...this.gente.map(T=>T.z-Math.max(0,T.dir[1])*T.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(S.que==="explosion"&&A.push(En(90,new rn(1,0),O("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(T,R,E)=>{let D=E-S.cuando;if(D<0||D>1.8)return Zh(T);let L=v(R,1)*7,N=2+v(R,2)*6;T.position.set(C.x+Un(L)*N*D,Math.max(.05,.8+(2+v(R,3)*6)*D-5.5*D*D),M+it(L)*N*D),T.rotation.set(D*9,R,D*7),T.scale.setScalar((.05+v(R,4)*.17)*(1-D/1.8))})),(S.que==="humo"||S.que==="explosion")&&A.push(En(40,y,O("#8b8f96",{r:1}),(T,R,E)=>{let D=E-S.cuando;if(D<0||D>2.6)return Zh(T);let L=v(R,1)*7;T.position.set(C.x+Un(L)*D*(.5+v(R,2)),.3+D*(.7+v(R,3)),M+it(L)*D*.7),T.scale.setScalar((.2+.55*Tr(D))*(1-D/2.6)*(.6+v(R,5)))})),S.que==="confeti"){let T=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((R,E)=>En(60,w,O(R,{r:.6,dos:!0}),(D,L,N,B)=>{let k=N-S.cuando;if(k<0)return Zh(D);L+=E*60;let G=v(L,1)*7,W=.8+v(L,2)*2.6;D.position.set(B.x+Un(G)*W*Tr(k*.7),Math.max(.02,1.4+4.8*Tr(k*1.2)*(.5+v(L,3)*.5)-1.1*k*k*.7),B.z+it(G)*W*Tr(k*.7)+.4),D.rotation.set(k*7+L,k*5+L,L),D.scale.set(.07,.012,.045)}));A.push(...T)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&r.add(G_(e.lugar+e.semilla)),e.dibujo==="manga"&&(A.push(En(70,w,O("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(S,C,M,T)=>{let R=5-(v(C,1)*5+M*(.5+v(C,6)*.6))%5;S.position.set(T.x+(v(C,2)-.5)*9+it(M*1.6+C)*.5,R,T.z+(v(C,3)-.45)*7),S.scale.set(.11,.012,.055),S.rotation.set(M*2+C,C,M*1.4)})),A.push(En(60,y,Ii("#c8fff0",1.6),(S,C,M,T)=>{S.position.set(T.x+(v(C,4)-.5)*10+it(M*.5+C)*.3,.2+v(C,5)*3.6,T.z-v(C,7)*6),S.scale.setScalar(.008+v(C,8)*.022)}))),e.dibujo==="macro"&&A.push(En(90,y,Ii("#ffd9a0",1.3),(S,C,M,T)=>{S.position.set(T.x+(v(C,4)-.5)*6+it(M*.4+C)*.2,.2+(v(C,5)*3+M*.12)%3,T.z+(v(C,7)-.5)*4),S.scale.setScalar(.004+v(C,8)*.012)})),this.e=A,A.forEach(S=>r.add(S.o)),this.ond=[],this.viento=[],r.traverse(S=>{S.userData.ond!=null&&this.ond.push([S,S.rotation.clone()]),S.userData.viento&&this.viento.push(S.userData.viento)}),this.marco=Wd(e),this.marco&&r.add(this.marco.g),this.planos(n)}planos(e){let t=this.m,n=this.D,s=this.gente[0]?.q,r=t.camara;if(!r.length){let o=t.encima?Math.max(1,Math.round(n/4)):Math.max(1,Math.round(n/1.7)),a=t.semilla,l=s?.hace,c=t.encima?["medio","orbita","lateral"]:!s&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!s&&t.cosas[0]?.cosa==="corte"?["medio"]:!s&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!s&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(h=>h.etiqueta||["corte","despiece"].includes(h.cosa))?["medio","medio","bajo"]:t.cosas.some(h=>h.cosa==="numero")?["medio","bajo","general"]:s?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(h=>h.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];r=[...Array(o)].map((h,u)=>c[(u+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(r[0]="zambullida"),t.pasa.some(h=>h.que==="explosion"||h.que==="confeti")&&o>1&&(r[o-1]="general")}t.gris&&(r=[r[0]==="zambullida"?"medio":r[0]]),this.L=r,this.asp=e}pon(e,t){let n=this.D,s=this.m,r=s.lugar==="mar";for(let E of this.viento)E.value=e;for(let[E,D]of this.ond){let L=E.userData.ond;E.rotation.z=D.z+.07*it(e*1.9+L*1.3),E.rotation.x=D.x+.05*it(e*1.5+L)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*it(e*1.4)),o.coches?.forEach((E,D)=>{let L=E.userData.va;E.position.set(L.x,.02,((L.z0+L.v*e-14)%78-78)%78+10),Math.abs(E.position.x-(this.gente[0]?.x??99))<1.7&&(E.position.z-=22),$l(E,e,Math.abs(L.v)*e)}),o.peces?.forEach(E=>{let D=E.userData.nada,L=e*D.v+D.f;E.position.set(Un(L)*D.r,D.y+.2*it(e+D.f),-3.5+it(L)*D.r*.6),E.rotation.y=-L,$l(E,e+D.f)}),this.st.g.children.forEach(E=>{E.userData.rueda&&E.rotation.set(e*E.userData.rueda,e*.3,0),E.userData.espuma&&(E.position.z=-5.6+.7*it(e*.8))}),o.balsa&&(o.balsa.position.y=as(0,0,e)+.1,o.balsa.rotation.set((as(0,1,e)-as(0,-1,e))*.4,0,(as(1,0,e)-as(-1,0,e))*.4));let a=new F,l=9,c=-9,h=0,u=0;for(let E of this.gente){let D=E.p.pon(this.G.tm(e),n)*E.fre,L=E.x+E.dir[0]*(D-E.tot/2),N=E.z+E.dir[1]*(D-E.tot/2);if(E.w.position.set(L,E.y+(r?as(L,N,e)+.2:0),N),Math.abs(E.z)<3||this.gente.length<2){a.x+=L,a.z+=N,a.y+=E.w.position.y+(E.q.hace==="trepa"?e*.75:E.q.hace==="cae"?1.4:E.q.hace==="flota"?.7:0);let B=s.dibujo==="inflado"?.72:.55;l=Math.min(l,L-B),c=Math.max(c,L+B),h=Math.max(h,E.p.alto*(E.q.hace==="duerme"?.7:1)),u++}}for(let E of this.cosas){let D=E.o,L=e-(D.cuando??(E.mueve==="crece"||E.mueve==="balancea"?.08+E.i*.16:0)),N=E.w,B=E.g,k=D.tam,G=0,W=0,te=0,ue=L;if((D.cuando!=null||E.mueve==="crece"||E.mueve==="balancea")&&(k*=Math.max(1e-4,A_(L/.8))),E.mueve==="gira")B.rotation.y=e*1.3;else if(E.mueve==="balancea")B.rotation.y=.5*it(e*1.3+E.i),G=.06+.06*it(e*2+E.i);else if(E.mueve==="flota")G=.35+.16*it(e*1.6+E.i),B.rotation.y=.4*it(e*.8+E.i);else if(E.mueve==="late")k*=1+.12*Math.max(0,it(e*7))**3;else if(E.mueve==="tiembla")W=.025*it(e*61),B.rotation.z=.03*it(e*53);else if(E.mueve==="rebota")G=1.1*Math.abs(it(e*3.4+E.i));else if(E.mueve==="cae"){let Ae=6-9*Math.max(0,L)**2;G=Ae>0?Ae:.35*Math.abs(it((L-.816)*6))*Math.exp(-(L-.816)*3.5),B.rotation.x=Ae>0?Ae*.22:0}else if(E.mueve==="pasa"){let Ae=13/n;W=-6.5+Ae*e-D.en[0],ue=Math.abs(Ae)*e,N.rotation.y=ls/2,D.cosa==="avion"&&(G=1.6+.1*it(e*2))}else if(E.mueve==="sube"){let Ae=Math.max(0,e-.35);G=Ae*Ae*1.4,W=Ae<.6?.015*it(e*70):0}else E.mueve==="se-abre"&&!B.abre&&B.children.forEach((Ae,j)=>{Ae.userData.p0??=Ae.position.clone(),Ae.position.copy(Ae.userData.p0).add(new F((j%3-1)*.5,.18*j,j%2*.4).multiplyScalar(Io((L-.4)/1.2)))});B.abre&&(B.abre.rotation.x=E.mueve==="quieto"?0:-1.9*Tr((L-.5)/.7)),r&&(D.cosa==="barco"||E.mueve!=="pasa")&&(G+=as(D.en[0]+W,D.en[1],e)),N.position.set(D.en[0]+W,(D.en[2]??0)+G,D.en[1]+te),N.scale.setScalar(k),D.cosa==="barco"&&(N.rotation.z=.07*it(e*1.2)),B.llama&&(B.llama.visible=E.mueve==="sube"||E.mueve==="pasa"||E.mueve==="flota"),B.anima&&(B.anima(e,n),E.alto=B.alto*D.tam),$l(B,e+E.i,D.cosa==="coche"&&E.mueve!=="pasa"?0:ue),this.gente.length?Math.abs(D.en[1])<2.2&&(E.ancho<2.6||["numero","corte","despiece"].includes(D.cosa))&&E.mueve!=="pasa"&&(l=Math.min(l,N.position.x-E.ancho/2),c=Math.max(c,N.position.x+E.ancho/2),B.anima&&(h=Math.max(h,E.alto))):(a.x+=N.position.x,a.z+=N.position.z,a.y+=Math.min(G,E.mueve==="cae"?0:99)*(E.mueve==="rebota"?.3:1),l=Math.min(l,N.position.x-E.ancho/2),c=Math.max(c,N.position.x+E.ancho/2),h=Math.max(h,E.alto),u++)}if(u)a.multiplyScalar(1/u);else{let E=this.cosas[0];h=2,c=E?.o.cosa==="numero"?(h=Math.max(1.4,E.alto),E.ancho/2+.15):1,l=-c}s.globo&&(h*=1.55);for(let E of this.e)E.pon(e,a);let d=this.L.length,f=this.asp<1?46:36,p=Math.tan(f*ls/360),x=(E,D)=>{let L=this.L[E],N=jl(D,Io(D),.3),B=h/2/p*1.12,k=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),G=["primer-plano","detalle"].includes(L),W=Math.max(B,G?0:k)*R_[L]*(s.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(ot=>ot.hondo))),te=h,ue=this.gente[G?E%Math.max(1,this.gente.length):0],Ae=G&&ue?ue.w.position.clone():a.clone(),j=ue?.dir??[0,1],fe=(s.semilla+E)%2?-1:1;G&&ue&&(Ae.y=a.y);let Ce=Ae.clone(),Te=Ae.clone(),he=ot=>{Ce.y+=ot*te*(s.globo?.84:1)},je=this.gente.some(ot=>ot.tot>0);if(L==="general")he(.62),Te.add(new F(fe*(1-N*.7)*W*.3,te*(.9-.2*N),W*(1.06-.14*N)));else if(L==="medio")he(.6),Te.add(new F(fe*W*(.24-.16*N),te*.74,W*(1.05-.15*N)));else if(G){he(ue?.8:.55);let ot=Math.atan2(j[0],j[1])*(ue?.75:0)+fe*(.3-.16*N),Ze=Math.max(W,.95)*(1.08-.16*N);Te.add(new F(it(ot)*Ze,te*(ue?.84:.62),Un(ot)*Ze))}else if(L==="bajo")he(.66),Te.add(new F(fe*W*(.42-.3*N),te*.13,W*(.98-.08*N)));else if(L==="orbita"){he(.55);let ot=fe*(-.62+1.24*N);Te.add(new F(it(ot)*W,te*(.8+.15*N),Un(ot)*W))}else if(L==="dron")he(.3),Te.add(new F(fe*W*.3*(1-N),W*(.5+.22*N),W*(.86+.12*N)));else if(L==="cenital")he(.2),Te.add(new F(.01,W*(1.05-.2*N),W*.32));else if(L==="espalda")Te.add(new F(-j[0]*W+fe*.45,te*1.05,-j[1]*W)),Ce.add(new F(j[0]*5,te*(ue?.q.hace==="mira-arriba"?1.6:.62),j[1]*5));else if(L==="seguir"){he(.6);let ot=Math.atan2(j[0],j[1])*.72+fe*.34;Te.add(new F(it(ot)*W,te*(.72+.06*N),Un(ot)*W))}else if(L==="zambullida"){he(.62);let ot=1-Tr(D*1.25),Ze=this.st.dentro?.55:1;Te.add(new F(fe*ot*5*Ze,te*.8+ot*8*Ze,W+ot*13*Ze))}else if(L==="revelar"){he(.62);let ot=jl(.32,1.25,Io(D));Te.add(new F(fe*.3,te*(.75+.7*N),W*ot))}else he(.58),Te.add(new F(fe*W*(.62-1.24*N),te*.68,W*.95));return this.st.dentro?(Te.x=Li(Te.x,-3.4,3.4),Te.z=Li(Te.z,-2.8,8),Te.y=Math.min(Te.y,L==="zambullida"||L==="dron"||L==="cenital"?9:4)):["pueblo","ciudad"].includes(s.lugar)&&Te.y<6&&(Te.x=Li(Te.x,-3.2,3.2)),Te.y=Math.max(Te.y,r?.7:["campo","bosque"].includes(s.lugar)?.62:.16),L==="espalda"&&ue&&this.st.dentro&&(Te.z=Math.max(Te.z,-2.6)),{p:Te,a:Ce,P:Ae,q:L}},m=E=>{let D=Li(E/n)*d,L=Math.min(d-1,Math.floor(D)),N=x(L,D-L),B=Math.min(.42,.3*n/d)*d/n,k=Math.round(D);if(k<1||k>=d||Math.abs(D-k)>=B)return N;let G=[k-1,k].map(he=>he===L?N:x(he,D-he)),W=Io((D-k+B)/(2*B)),te=G.map(he=>he.p.clone().sub(he.P)),ue=te.map(he=>Math.atan2(he.x,he.z)),Ae=Math.atan2(it(ue[1]-ue[0]),Un(ue[1]-ue[0]));if(Math.abs(Ae)>1.9||G.some(he=>he.q==="espalda"))return N;let j=te.map(he=>Math.hypot(he.x,he.z)),fe=j[0]**(1-W)*j[1]**W,Ce=ue[0]+Ae*W,Te=G[0].P.clone().lerp(G[1].P,W);return{P:Te,a:G[0].a.clone().lerp(G[1].a,W),p:Te.clone().add(new F(it(Ce)*fe,jl(te[0].y,te[1].y,W),Un(Ce)*fe)),q:G[W<.5?0:1].q,mezcla:[G[0].q,G[1].q,W]}},g=({p:E,a:D},L)=>{let[N,B]=s.enlace??[];for(let[k,G]of[[B,L>n-.28?((L-n+.28)/.28)**2.4:0],[N,L<.4?-((1-L/.4)**2.6):0]]){if(!G||!k||k==="corte")continue;let W=D.clone().sub(E);if(k==="empuje")E.addScaledVector(W,G>0?.62*G:.75*G);else{let te=k==="sube"?0:k==="derecha"?-1.05:1.05;te?W.applyAxisAngle(ep,te*G):W.applyAxisAngle(new F().crossVectors(W,ep).normalize(),.75*G),D.copy(E).add(W)}}},b=0,A=({p:E,a:D},L)=>{let N=.012;b=0;for(let k of s.pasa){let G=L-k.cuando;G>=0&&(k.que==="temblor"&&(N+=.13*Math.exp(-G*1.4)),k.que==="explosion"&&(N+=.3*Math.exp(-G*3),b=Math.max(b,.85*Math.exp(-G*9))),k.que==="destello"&&(b=Math.max(b,Math.exp(-G*6))),k.que==="rayo"&&(b=Math.max(b,.75*Math.exp(-G*8)+.5*Math.exp(-Math.abs(G-.22)*26))))}let B=N>.03?31:1.3;E.x+=N*it(L*B),E.y+=N*it(L*B*1.3+1),D.x+=N*.6*it(L*B*.9+2),D.y+=N*.5*it(L*B*1.1)},y=E=>{if(s.gris)return{...x(0,.5),mezcla:null};let D=m(E);return A(D,E),this.G.L.length&&Jd(this.G,E,D,L=>this.punto(L),L=>{let N=this.gente[L.de];return N&&new F(N.w.position.x+N.dir[0]*1.32,N.p.alto*.86,N.w.position.z+N.dir[1]*1.32)},L=>{let N=this.gente[L.v],B=this.gente[L.de];if(!N)return this.punto(L);let k=N.w.position.clone(),G=B?k.clone().sub(B.w.position).setY(0).normalize():new F(-N.dir[0],0,-N.dir[1]);return k.addScaledVector(G,.55).setY(k.y+.45)}),g(D,E),this.st.dentro&&(D.p.x=Li(D.p.x,-3.4,3.4),D.p.z=Math.min(D.p.z,8)),r||(D.p.y=Math.max(D.p.y,.12)),D},w=({p:E,a:D})=>{t.position.copy(E),t.up.set(0,1,0),t.lookAt(D)},{p:v,a:_,P:S,q:C,mezcla:M}=y(e),T=y(e-.016),R=h;this.vista=()=>{w(T),t.updateMatrixWorld();let E=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return w({p:v,a:_}),t.updateMatrixWorld(),E};for(let E of this.gente)if(E.p.plano){let D=Math.atan2(v.x-E.w.position.x,v.z-E.w.position.z),L=it(D)*E.dir[0]+Un(D)*E.dir[1]<-.5;E.p.g.rotation.order="YXZ",E.p.g.rotation.y=D+(L?ls:0)-E.w.rotation.y}if(this.prisa=Math.max(v.distanceTo(T.p)/Math.max(.6,v.distanceTo(S)),_.clone().sub(v).angleTo(T.a.clone().sub(T.p))),t.fov=f,t.aspect=this.asp,w({p:v,a:_}),s.encima){let E=1e3*this.asp;this.asp>1.05?t.setViewOffset(E,1e3,-.235*E,0,E,1e3):t.setViewOffset(E,1e3,0,-240,E,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(v),this.relleno&&(this.relleno.position.copy(v).setY(v.y+.6),this.relleno.target.position.copy(_)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:v.distanceTo(S.clone().setY(S.y+R*.6)),nitido:s.dibujo==="cine"||s.dibujo==="macro"?1:s.dibujo==="realista"?.55:(M?jl(Xh[M[0]]??.15,Xh[M[1]]??.15,M[2]):Xh[C]??.15)*.85,destello:b}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],n=t?.w.position??this.cosas[0]?.w.position??new F(0,1,0),s=this.gente[e.de]?.w.position;if(!t)return n.clone().setY(n.y+.8);let r=n.clone();if(r.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return r;let o=s?s.clone().sub(n).setY(0).normalize():new F(t.dir[0],0,t.dir[1]);return r.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let n=this.gente[t.v];if(!n?.p.e)continue;let s=e-t.cuando,r=s>-.02&&s<t.h+t.l+.06;if(n.hueso||(n.hueso=jd(n.p.e,n.p.K),n.azul=new sn({color:"#0f4fc4"})),r!==!!n.radio&&(n.radio=r,n.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(r?(o.userData.suyo=o.material,o.material=n.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),n.hueso(r,t.zona,e),r)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},$h=class{constructor(){let e=this.r=new zl({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=As,e.outputColorSpace=xs,e.toneMapping=Kn;let t=this.pm=new mr(e);this.amb=t.fromScene(new Vl,.04).texture,this.cam=new Tn,this.ya=new Map,this.sq=new Ki,this.qc=new Ts(-1,1,1,-1,0,1),this.tri=new tt(new Nt(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let n=(s,r)=>new Gn({vertexShader:P_,fragmentShader:s,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(r).map(([o,a])=>[o,{value:a}]))});this.mb=n(I_,{a:null,d:new ae,corte:0}),this.mf=n(D_,{a:null,b:null,g:null,n:null,z:null,px:new ae,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new Se("#fffdf4")}),this.mn=new or,this.me=n(L_,{a:null,z:null,inv:new Lt,antes:new Lt})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let r of["A","N","E","b1","b2","g1","g2"])this[r]?.dispose();let n={type:Wn};this.A=new nn(e,t,{...n,samples:4,depthTexture:new hi(e,t,Vn)}),this.N=new nn(e,t,{samples:4}),this.E=new nn(e,t,n);let s=r=>[Math.max(8,e/r|0),Math.max(8,t/r|0)];this.b1=new nn(...s(5),n),this.b2=new nn(...s(5),n),this.g1=new nn(...s(2.5),n),this.g2=new nn(...s(2.5),n)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,n,s){let r=s.width,o=s.height,a=JSON.stringify([e,t,+(r/o).toFixed(3)]);this.medida(r,o);let l=this.ya.get(a);if(l)this.ya.delete(a);else{if(l=new Jh(e,t,r/o),l.sc.environment=this.amb,B_(l.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||l.st.dentro),e.dibujo==="realista"&&!l.st.estudio){for(let y of l.gente)y.w.visible=!1;l.env=this.pm.fromScene(l.sc,.012,.1,200,{position:new F(0,1.4,1)});for(let y of l.gente)y.w.visible=!0;l.sc.environment=l.env.texture,l.sc.environmentIntensity=l.st.dentro?.9:.8}if(this.ya.size>9){let[y,w]=this.ya.entries().next().value;w.fuera(),this.ya.delete(y)}}this.ya.set(a,l);let c=this.r,h=l.pon(qh[e.dibujo]?Math.floor(Li(n,0,t)*qh[e.dibujo]+.001)/qh[e.dibujo]:Li(n,0,t),this.cam),u=(l.radio(n),N_[e.dibujo]??0),d=this.mf.uniforms,f=$d(l.G,n),p=U_.includes(u);if(c.setClearColor("#000000",1),c.setRenderTarget(this.A),c.render(l.sc,this.cam),p){let y=[];l.sc.traverse(v=>{v.visible&&(v.userData.hierba||v.userData.adorno||v.userData.cielo)&&(v.visible=!1,y.push(v))});let w=l.sc.fog;l.sc.fog=null,l.sc.overrideMaterial=u===22?this.mf_??=new or({flatShading:!0}):this.mn,c.shadowMap.autoUpdate=!1,c.setRenderTarget(this.N),c.render(l.sc,this.cam),c.shadowMap.autoUpdate=!0,l.sc.overrideMaterial=null,l.sc.fog=w,y.forEach(v=>{v.visible=!0})}let x=this.mb.uniforms,m=(y,w,v,_,S)=>{x.a.value=y.texture,x.corte.value=_,x.d.value.set(S/w.width,0),this.pasa(this.mb,w),x.a.value=w.texture,x.corte.value=0,x.d.value.set(0,S/w.height),this.pasa(this.mb,v)},g=this.A,b=l.prisa;if(b>.0025){let y=this.me.uniforms;y.antes.value.copy(l.vista()),y.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),y.a.value=this.A.texture,y.z.value=this.A.depthTexture,this.pasa(this.me,g=this.E)}d.quieto.value=1-Io((b-.01)/.05),m(g,this.b1,this.b2,1.7,1.5),m(g,this.g1,this.g2,0,.95),d.a.value=g.texture,d.z.value=this.A.depthTexture,d.b.value=this.b2.texture,d.g.value=this.g2.texture,d.n.value=this.N.texture,d.px.value.set(1/r,1/o),d.modo.value=u,d.foco.value=h.foco,d.nitido.value=e.encima?.7:h.nitido,d.t.value=n,d.destello.value=h.destello,d.impacto.value=f.impacto,d.rayos.value=f.rayos,d.gris.value=e.gris?.94:0,d.exp_.value=(C_[e.hora]??1)*(l.st.dentro?.95:l.st.dura||l.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),d.bloom.value=e.hora==="noche"||l.st.colorLuz?.6:.24,this.pasa(this.mf,null);let A=s.getContext("2d");A.drawImage(c.domElement,0,0),Gd(A,r,o,n,t,e,l,this.cam),l.G.L.length&&Kd(A,r,o,n,l.G,y=>{if(y.que==="cristal")return[.5,.43];let w=l.punto(y).project(this.cam);return w.z<1&&[w.x*.5+.5,.5-w.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo))}},k_,Mb=()=>k_??=new $h;export{$h as Mundo,Mb as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
