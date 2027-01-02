var Lh=0,_u=1,Dh=2;var Jr=1,Nh=2,Bs=3,Er=0,yn=1,wt=2,jr=0,Gs=1,Kr=2,bu=3,Mu=4,Uh=5;var Qr=100,Fh=101,Oh=102,zh=103,Bh=104,Gh=200,kh=201,Vh=202,Hh=203,Su=204,Tu=205,Wh=206,Xh=207,qh=208,Yh=209,Zh=210,$h=211,Jh=212,jh=213,Kh=214,Va=0,Ha=1,Wa=2,Es=3,Xa=4,qa=5,Ya=6,Za=7,wl=0,Qh=1,ed=2,yi=0,wu=1,Au=2,Eu=3,Cu=4,Ru=5,Pu=6,Iu=7;var Lu=300,or=301,Cr=302,Vo=303,Ho=304,On=1e3,Gi=1001,$a=1002,en=1003,Al=1004;var Du=1005;var Hn=1006,td=1007;var es=1008;var Zn=1009,Nu=1010,Uu=1011,ks=1012,El=1013,ni=1014,$n=1015,ii=1016,Cl=1017,Rl=1018,ts=1020,Fu=35902,Ou=35899,zu=1021,Bu=1022,Ii=1023,Vi=1026,Yi=1027,Pl=1028,Il=1029,Rr=1030,Ll=1031;var Dl=1033,Wo=33776,Xo=33777,qo=33778,Yo=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,zl=36196,Bl=37492,Gl=37496,kl=37488,Vl=37489,Zo=37490,Hl=37491,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,$l=37813,Jl=37814,jl=37815,Kl=37816,Ql=37817,ec=37818,tc=37819,nc=37820,ic=37821,rc=36492,sc=36494,oc=36495,ac=36283,lc=36284,$o=36285,cc=36286;var yo=2300,Ja=2301,Ga=2302,cu=2303,uu=2400,fu=2401,hu=2402;var nd=3200;var Vs=0,id=1,ar="",Nt="srgb",Vr="srgb-linear",vo="linear",Xt="srgb";var ka=7680;var rd=519,sd=512,od=513,ad=514,Gu=515,ld=516,cd=517,ku=518,Vu=519,ud=35044;var Hu="300 es",hi=2e3,Cs=2001;function pm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var mm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(mm.Float16Array=Float16Array);function gm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fd(){let n=_o("canvas");return n.style.display="block",n}var Zf={},Rs=null;function Wu(...n){let e="THREE."+n.shift();Rs?Rs("log",e,...n):console.log(e,...n)}function hd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function lt(...n){n=hd(n);let e="THREE."+n.shift();if(Rs)Rs("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function ut(...n){n=hd(n);let e="THREE."+n.shift();if(Rs)Rs("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function di(...n){let e=n.join(" ");e in Zf||(Zf[e]=!0,lt(...n))}function dd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var pd={[Va]:Va,[Wa]:Ya,[Xa]:Xa,[Es]:qa,[Ha]:Ha,[Ya]:Wa,[Za]:Za,[qa]:Es},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Uc=Math.PI/180,ja=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function St(n,e,t){return Math.max(e,Math.min(t,n))}function xm(n,e){return(n%e+e)%e}function Fc(n,e,t){return(1-t)*n+t*e}function uc(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Xu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function ym(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function vm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Xu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pi=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],h=s[o+1],p=s[o+2],x=s[o+3];if(f!==x||l!==d||c!==h||u!==p){let m=l*d+c*h+u*p+f*x;m<0&&(d=-d,h=-h,p=-p,x=-x,m=-m);let g=1-a;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);g=Math.sin(g*v)/T,a=Math.sin(a*v)/T,l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+x*a}else{l=l*g+d*a,c=c*g+h*a,u=u*g+p*a,f=f*g+x*a;let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],p=s[o+3];return e[t]=a*p+u*f+l*h-c*d,e[t+1]=l*p+u*d+c*f-a*h,e[t+2]=c*p+u*h+a*d-l*f,e[t+3]=u*p-a*f-l*d-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),h=l(r/2),p=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"YXZ":this._x=d*u*f+c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"ZXY":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f-d*h*p;break;case"ZYX":this._x=d*u*f-c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f+d*h*p;break;case"YZX":this._x=d*u*f+c*h*p,this._y=c*h*f+d*u*p,this._z=c*u*p-d*h*f,this._w=c*u*f-d*h*p;break;case"XZY":this._x=d*u*f-c*h*p,this._y=c*h*f-d*u*p,this._z=c*u*p+d*h*f,this._w=c*u*f+d*h*p;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(St(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion($f.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion($f.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Oc.copy(this).projectOnVector(e),this.sub(Oc)}reflect(e){return this.sub(Oc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(St(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oc=new F,$f=new pi,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,i,r,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],h=i[5],p=i[8],x=r[0],m=r[3],g=r[6],v=r[1],T=r[4],b=r[7],S=r[2],_=r[5],y=r[8];return s[0]=o*x+a*v+l*S,s[3]=o*m+a*T+l*_,s[6]=o*g+a*b+l*y,s[1]=c*x+u*v+f*S,s[4]=c*m+u*T+f*_,s[7]=c*g+u*b+f*y,s[2]=d*x+h*v+p*S,s[5]=d*m+h*T+p*_,s[8]=d*g+h*b+p*y,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,h=c*s-o*l,p=t*f+i*d+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(zc.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(zc.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(zc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},zc=new pt,Jf=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jf=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function _m(){let n={enabled:!0,workingColorSpace:Vr,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Xt&&(r.r=ir(r.r),r.g=ir(r.g),r.b=ir(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Xt&&(r.r=As(r.r),r.g=As(r.g),r.b=As(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?vo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vr]:{primaries:e,whitePoint:i,transfer:vo,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Nt},outputColorSpaceConfig:{drawingBufferColorSpace:Nt}},[Nt]:{primaries:e,whitePoint:i,transfer:Xt,toXYZ:Jf,fromXYZ:jf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Nt}}}),n}var Dt=_m();function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function As(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var hs,Ka=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{hs===void 0&&(hs=_o("canvas")),hs.width=e.width,hs.height=e.height;let r=hs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=hs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ir(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ir(t[i]/255)*255):t[i]=ir(t[i]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},bm=0,Ps=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Bc(r[o].image)):s.push(Bc(r[o]))}else s=Bc(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ka.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Mm=0,Gc=new F,Wn=class n extends Hi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gi,r=Gi,s=Hn,o=es,a=Ii,l=Zn,c=n.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Hs(),this.name="",this.source=new Ps(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ae(0,0),this.repeat=new ae(1,1),this.center=new ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gc).x}get height(){return this.source.getSize(Gc).y}get depth(){return this.source.getSize(Gc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case $a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case $a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=Lu;Wn.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=St(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],h=l[5],p=l[9],x=l[2],m=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,b=(h+1)/2,S=(g+1)/2,_=(u+d)/4,y=(f+x)/4,M=(p+m)/4;return T>b&&T>S?T<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(T),r=_/i,s=y/i):b>S?b<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(b),i=_/r,s=M/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=y/s,r=M/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(f-x)/v,this.z=(d-u)/v,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=St(this.x,e.x,t.x),this.y=St(this.y,e.y,t.y),this.z=St(this.z,e.z,t.z),this.w=St(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=St(this.x,e,t),this.y=St(this.y,e,t),this.z=St(this.z,e,t),this.w=St(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(St(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Qa=class extends Hi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Wn({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Hn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++){let a=this.textures[s],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=i,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ps(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},gn=class extends Qa{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},bo=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var el=class extends Wn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Pt=class n{static{this.prototype.isMatrix4=!0}constructor(e,t,i,r,s,o,a,l,c,u,f,d,h,p,x,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,h,p,x,m)}set(e,t,i,r,s,o,a,l,c,u,f,d,h,p,x,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=f,g[14]=d,g[3]=h,g[7]=p,g[11]=x,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,r=1/ds.setFromMatrixColumn(e,0).length(),s=1/ds.setFromMatrixColumn(e,1).length(),o=1/ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=h+p*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,h=l*f,p=c*u,x=c*f;t[0]=d+x*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,h=l*f,p=c*u,x=c*f;t[0]=d-x*a,t[4]=-o*f,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,h=o*f,p=a*u,x=a*f;t[0]=l*u,t[4]=p*c-h,t[8]=d*c+x,t[1]=l*f,t[5]=x*c+d,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,h=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=x-d*f,t[8]=p*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*f+p,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*l,h=o*c,p=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-p,t[2]=p*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Sm,e,Tm)}lookAt(e,t,i){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),xr.crossVectors(i,Kn),xr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),xr.crossVectors(i,Kn)),xr.normalize(),ua.crossVectors(Kn,xr),r[0]=xr.x,r[4]=ua.x,r[8]=Kn.x,r[1]=xr.y,r[5]=ua.y,r[9]=Kn.y,r[2]=xr.z,r[6]=ua.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],h=i[13],p=i[2],x=i[6],m=i[10],g=i[14],v=i[3],T=i[7],b=i[11],S=i[15],_=r[0],y=r[4],M=r[8],R=r[12],A=r[1],w=r[5],I=r[9],C=r[13],N=r[2],L=r[6],U=r[10],O=r[14],V=r[3],k=r[7],X=r[11],te=r[15];return s[0]=o*_+a*A+l*N+c*V,s[4]=o*y+a*w+l*L+c*k,s[8]=o*M+a*I+l*U+c*X,s[12]=o*R+a*C+l*O+c*te,s[1]=u*_+f*A+d*N+h*V,s[5]=u*y+f*w+d*L+h*k,s[9]=u*M+f*I+d*U+h*X,s[13]=u*R+f*C+d*O+h*te,s[2]=p*_+x*A+m*N+g*V,s[6]=p*y+x*w+m*L+g*k,s[10]=p*M+x*I+m*U+g*X,s[14]=p*R+x*C+m*O+g*te,s[3]=v*_+T*A+b*N+S*V,s[7]=v*y+T*w+b*L+S*k,s[11]=v*M+T*I+b*U+S*X,s[15]=v*R+T*C+b*O+S*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],h=e[14],p=e[3],x=e[7],m=e[11],g=e[15],v=l*h-c*d,T=a*h-c*f,b=a*d-l*f,S=o*h-c*u,_=o*d-l*u,y=o*f-a*u;return t*(x*v-m*T+g*b)-i*(p*v-m*S+g*_)+r*(p*T-x*S+g*y)-s*(p*b-x*_+m*y)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-i*(s*u-a*l)+r*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],h=e[11],p=e[12],x=e[13],m=e[14],g=e[15],v=t*a-i*o,T=t*l-r*o,b=t*c-s*o,S=i*l-r*a,_=i*c-s*a,y=r*c-s*l,M=u*x-f*p,R=u*m-d*p,A=u*g-h*p,w=f*m-d*x,I=f*g-h*x,C=d*g-h*m,N=v*C-T*I+b*w+S*A-_*R+y*M;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/N;return e[0]=(a*C-l*I+c*w)*L,e[1]=(r*I-i*C-s*w)*L,e[2]=(x*y-m*_+g*S)*L,e[3]=(d*_-f*y-h*S)*L,e[4]=(l*A-o*C-c*R)*L,e[5]=(t*C-r*A+s*R)*L,e[6]=(m*b-p*y-g*T)*L,e[7]=(u*y-d*b+h*T)*L,e[8]=(o*I-a*A+c*M)*L,e[9]=(i*A-t*I-s*M)*L,e[10]=(p*_-x*b+g*v)*L,e[11]=(f*b-u*_-h*v)*L,e[12]=(a*R-o*w-l*M)*L,e[13]=(t*w-i*R+r*M)*L,e[14]=(x*T-p*S-m*v)*L,e[15]=(u*S-f*T+d*v)*L,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,h=s*u,p=s*f,x=o*u,m=o*f,g=a*f,v=l*c,T=l*u,b=l*f,S=i.x,_=i.y,y=i.z;return r[0]=(1-(x+g))*S,r[1]=(h+b)*S,r[2]=(p-T)*S,r[3]=0,r[4]=(h-b)*_,r[5]=(1-(d+g))*_,r[6]=(m+v)*_,r[7]=0,r[8]=(p+T)*y,r[9]=(m-v)*y,r[10]=(1-(d+x))*y,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=ds.set(r[0],r[1],r[2]).length(),a=ds.set(r[4],r[5],r[6]).length(),l=ds.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Ti.copy(this);let c=1/o,u=1/a,f=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=u,Ti.elements[5]*=u,Ti.elements[6]*=u,Ti.elements[8]*=f,Ti.elements[9]*=f,Ti.elements[10]*=f,t.setFromRotationMatrix(Ti),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,o,a=hi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),p,x;if(l)p=s/(o-s),x=o*s/(o-s);else if(a===hi)p=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Cs)p=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=hi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),p,x;if(l)p=1/(o-s),x=o/(o-s);else if(a===hi)p=-2/(o-s),x=-(o+s)/(o-s);else if(a===Cs)p=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},ds=new F,Ti=new Pt,Sm=new F(0,0,0),Tm=new F(1,1,1),xr=new F,ua=new F,Kn=new F,Kf=new Pt,Qf=new pi,Wi=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(St(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-St(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(St(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-St(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(St(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-St(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Kf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Qf.setFromEuler(this),this.setFromQuaternion(Qf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var Mo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},wm=0,eh=new F,ps=new pi,Ki=new Pt,fa=new F,ao=new F,Am=new F,Em=new pi,th=new F(1,0,0),nh=new F(0,1,0),ih=new F(0,0,1),rh={type:"added"},Cm={type:"removed"},ms={type:"childadded",child:null},kc={type:"childremoved",child:null},Vc=!0,Hc=!0,Zt=class n extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new Wi,i=new pi,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pt},normalMatrix:{value:new pt}}),this.matrix=new Pt,this.matrixWorld=new Pt,this.matrixAutoUpdate=Vc,this.matrixWorldAutoUpdate=Hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Mo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.multiply(ps),this}rotateOnWorldAxis(e,t){return ps.setFromAxisAngle(e,t),this.quaternion.premultiply(ps),this}rotateX(e){return this.rotateOnAxis(th,e)}rotateY(e){return this.rotateOnAxis(nh,e)}rotateZ(e){return this.rotateOnAxis(ih,e)}translateOnAxis(e,t){return eh.copy(e).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(th,e)}translateY(e){return this.translateOnAxis(nh,e)}translateZ(e){return this.translateOnAxis(ih,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fa.copy(e):fa.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(ao,fa,this.up):Ki.lookAt(fa,ao,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),ps.setFromRotationMatrix(Ki),this.quaternion.premultiply(ps.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rh),ms.child=e,this.dispatchEvent(ms),ms.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Cm),kc.child=e,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rh),ms.child=e,this.dispatchEvent(ms),ms.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,e,Am),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ao,Em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type="InstancedMesh",r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Hc=e}};Zt.DEFAULT_UP=new F(0,1,0);var Y=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rm={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Y,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Y,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Y,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),g=this._getHandJoint(c,x);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,p=.005;c.inputState.pinching&&d>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Y;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Or={h:0,s:0,l:0};function Wc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Te=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Nt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Dt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Dt.workingColorSpace){return this.r=e,this.g=t,this.b=i,Dt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Dt.workingColorSpace){if(e=xm(e,1),t=St(t,0,1),i=St(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Wc(o,s,e+1/3),this.g=Wc(o,s,e),this.b=Wc(o,s,e-1/3)}return Dt.colorSpaceToWorking(this,r),this}setStyle(e,t=Nt){function i(s){s!==void 0&&parseFloat(s)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Nt){let i=md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ir(e.r),this.g=ir(e.g),this.b=ir(e.b),this}copyLinearToSRGB(e){return this.r=As(e.r),this.g=As(e.g),this.b=As(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nt){return Dt.workingToColorSpace(Nn.copy(this),e),Math.round(St(Nn.r*255,0,255))*65536+Math.round(St(Nn.g*255,0,255))*256+Math.round(St(Nn.b*255,0,255))}getHexString(e=Nt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Dt.workingColorSpace){Dt.workingToColorSpace(Nn.copy(this),t);let i=Nn.r,r=Nn.g,s=Nn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Dt.workingColorSpace){return Dt.workingToColorSpace(Nn.copy(this),t),e.r=Nn.r,e.g=Nn.g,e.b=Nn.b,e}getStyle(e=Nt){Dt.workingToColorSpace(Nn.copy(this),e);let t=Nn.r,i=Nn.g,r=Nn.b;return e!==Nt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Or),wi.s===0&&(wi.h=Or.h),Or.s===0&&(Or.h=wi.h);let i=Fc(wi.h,Or.h,t),r=Fc(wi.s,Or.s,t),s=Fc(wi.l,Or.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Te;Te.NAMES=md;var Ls=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Te(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var br=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new F,Qi=new F,Xc=new F,er=new F,gs=new F,xs=new F,sh=new F,qc=new F,Yc=new F,Zc=new F,$c=new Kt,Jc=new Kt,jc=new Kt,So=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ai.subVectors(e,t),r.cross(Ai);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ai.subVectors(r,t),Qi.subVectors(i,t),Xc.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(Qi),l=Ai.dot(Xc),c=Qi.dot(Qi),u=Qi.dot(Xc),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(c*l-a*u)*d,p=(o*u-a*l)*d;return s.set(1-h-p,p,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,er)===null?!1:er.x>=0&&er.y>=0&&er.x+er.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,er)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,er.x),l.addScaledVector(o,er.y),l.addScaledVector(a,er.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return $c.setScalar(0),Jc.setScalar(0),jc.setScalar(0),$c.fromBufferAttribute(e,t),Jc.fromBufferAttribute(e,i),jc.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector($c,s.x),o.addScaledVector(Jc,s.y),o.addScaledVector(jc,s.z),o}static isFrontFacing(e,t,i,r){return Ai.subVectors(i,t),Qi.subVectors(e,t),Ai.cross(Qi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),Qi.subVectors(this.a,this.b),Ai.cross(Qi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;gs.subVectors(r,i),xs.subVectors(s,i),qc.subVectors(e,i);let l=gs.dot(qc),c=xs.dot(qc);if(l<=0&&c<=0)return t.copy(i);Yc.subVectors(e,r);let u=gs.dot(Yc),f=xs.dot(Yc);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(i).addScaledVector(gs,o);Zc.subVectors(e,s);let h=gs.dot(Zc),p=xs.dot(Zc);if(p>=0&&h<=p)return t.copy(s);let x=h*c-l*p;if(x<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(xs,a);let m=u*p-h*f;if(m<=0&&f-u>=0&&h-p>=0)return sh.subVectors(s,r),a=(f-u)/(f-u+(h-p)),t.copy(r).addScaledVector(sh,a);let g=1/(m+x+d);return o=x*g,a=d*g,t.copy(i).addScaledVector(gs,o).addScaledVector(xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},mi=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ei):Ei.fromBufferAttribute(s,o),Ei.applyMatrix4(e.matrixWorld),this.expandByPoint(Ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ha.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ha.copy(i.boundingBox)),ha.applyMatrix4(e.matrixWorld),this.union(ha)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ei),Ei.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lo),da.subVectors(this.max,lo),ys.subVectors(e.a,lo),vs.subVectors(e.b,lo),_s.subVectors(e.c,lo),!Kc(Pm,ys,vs,_s,da)))return!1;yr.subVectors(vs,ys),vr.subVectors(_s,vs),zr.subVectors(ys,_s);let t=[0,-yr.z,yr.y,0,-vr.z,vr.y,0,-zr.z,zr.y,yr.z,0,-yr.x,vr.z,0,-vr.x,zr.z,0,-zr.x,-yr.y,yr.x,0,-vr.y,vr.x,0,-zr.y,zr.x,0];return Kc(t,ys,vs,_s,da)?(pa.crossVectors(yr,vr),t=[pa.x,pa.y,pa.z],Kc(t,ys,vs,_s,da)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ei).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(tr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),tr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),tr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),tr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),tr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),tr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),tr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),tr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(tr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},tr=[new F,new F,new F,new F,new F,new F,new F,new F],Ei=new F,ha=new mi,ys=new F,vs=new F,_s=new F,yr=new F,vr=new F,zr=new F,lo=new F,da=new F,pa=new F,Br=new F,Pm=[1,0,0,0,1,0,0,0,1];function Kc(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Br.fromArray(n,s);let a=r.x*Math.abs(Br.x)+r.y*Math.abs(Br.y)+r.z*Math.abs(Br.z),l=e.dot(Br),c=t.dot(Br),u=i.dot(Br);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var _n=new F,ma=new ae,Im=0,Fn=class extends Hi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ud,this.updateRanges=[],this.gpuType=$n,this.version=0,this._normalizationScale=e!==void 0?Xu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ma.fromBufferAttribute(this,t),ma.applyMatrix3(e),this.setXY(t,ma.x,ma.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix3(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyMatrix4(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.applyNormalMatrix(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_n.fromBufferAttribute(this,t),_n.transformDirection(e),this.setXYZ(t,_n.x,_n.y,_n.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):ym(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):vm(e,this.array)}};var Hr=class extends Fn{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Wr=class extends Fn{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ke=class extends Fn{constructor(e,t,i){super(new Float32Array(e),t,i)}},Lm=new mi,co=new F,Qc=new F,rr=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Lm.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;co.subVectors(e,this.center);let t=co.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(co,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(co.copy(e.center).add(Qc)),this.expandByPoint(co.copy(e.center).sub(Qc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dm=0,fi=new Pt,eu=new Zt,bs=new F,Qn=new mi,uo=new mi,zi=new F,ga=new F,xa=new F,Bt=class n extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(pm(e)?Wr:Hr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new pt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,Qn.min),xa.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(xa)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];uo.setFromBufferAttribute(a),this.morphTargetsRelative?(ga.addVectors(Qn.min,uo.min),xa.addVectors(Qn.max,uo.max),Qn.expandByPoint(ga),Qn.expandByPoint(xa)):(Qn.expandByPoint(uo.min),Qn.expandByPoint(uo.max))}Qn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)zi.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(zi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)zi.fromBufferAttribute(a,c),l&&(bs.fromBufferAttribute(e,c),zi.add(bs)),r=Math.max(r,i.distanceToSquared(zi))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Fn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new F,l[R]=new F;let u=new F,f=new F,d=new F,h=new ae,p=new ae,x=new ae,m=new F,g=new F;function v(R,A,w){c[R]=c[A]=c[w]=1,u.fromBufferAttribute(i,R),f.fromBufferAttribute(i,A),d.fromBufferAttribute(i,w),h.fromBufferAttribute(s,R),p.fromBufferAttribute(s,A),x.fromBufferAttribute(s,w),f.sub(u),d.sub(u),p.sub(h),x.sub(h);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(m.copy(f).multiplyScalar(x.y).addScaledVector(d,-p.y).multiplyScalar(I),g.copy(d).multiplyScalar(p.x).addScaledVector(f,-x.x).multiplyScalar(I),a[R].add(m),a[A].add(m),a[w].add(m),l[R].add(g),l[A].add(g),l[w].add(g))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,A=T.length;R<A;++R){let w=T[R],I=w.start,C=w.count;for(let N=I,L=Math.min(e.count,I+C);N<L;N+=3)v(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let b=new F,S=new F,_=new F,y=new F;function M(R){_.fromBufferAttribute(r,R),y.copy(_);let A=a[R];b.copy(A),b.sub(_.multiplyScalar(_.dot(A))).normalize(),b.lengthSq()===0&&(Math.abs(y.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(y,b).normalize()),S.crossVectors(y,A);let I=S.dot(l[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,I)}for(let R=0,A=i.count;R<A;++R)c[R]&&M(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Fn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let d=0,h=e.count;d<h;d+=3){let p=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)zi.fromBufferAttribute(e,t),zi.normalize(),e.setXYZ(t,zi.x,zi.y,zi.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),h=0,p=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?h=l[x]*a.data.stride+a.offset:h=l[x]*u;for(let g=0;g<u;g++)d[p++]=c[h++]}return new Fn(d,u,f)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],h=e(d,i);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let h=c[f];u.push(h.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tu=new F,Nm=new F,Um=new pt,Ci=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=tu.subVectors(i,t).cross(Nm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let r=e.delta(tu),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(r,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Um.getNormalMatrix(e),r=this.coplanarPoint(tu).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fm=0,Ri=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Fm++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Gs,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=Tu,this.blendEquation=Qr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Te(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ka,this.stencilZFail=ka,this.stencilZPass=ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Te().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ci().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ae().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var nr=new F,nu=new F,ya=new F,va=new F,To=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nr.copy(this.origin).addScaledVector(this.direction,t),nr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){nu.copy(e).add(t).multiplyScalar(.5),ya.copy(t).sub(e).normalize(),va.copy(this.origin).sub(nu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ya),a=va.dot(this.direction),l=-va.dot(ya),c=va.lengthSq(),u=Math.abs(1-o*o),f,d,h,p;if(u>0)if(f=o*l-a,d=o*a-l,p=s*u,f>=0)if(d>=-p)if(d<=p){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;else d<=-p?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c):d<=p?(f=0,d=Math.min(Math.max(-s,-l),s),h=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(nu).addScaledVector(ya,d),h}intersectSphere(e,t){if(e.radius<0)return null;nr.subVectors(e.center,this.origin);let i=nr.dot(this.direction),r=nr.dot(nr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,nr)!==null}intersectTriangle(e,t,i,r,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,f=e.x-o.x,d=e.y-o.y,h=e.z-o.z,p=t.x-o.x,x=t.y-o.y,m=t.z-o.z,g=i.x-o.x,v=i.y-o.y,T=i.z-o.z,b=Math.abs(l),S=Math.abs(c),_=Math.abs(u),y,M,R,A,w,I,C,N,L,U,O,V;if(b>=S&&b>=_?(R=l,I=f,L=p,V=g,l>=0?(y=c,M=u,A=d,w=h,C=x,N=m,U=v,O=T):(y=u,M=c,A=h,w=d,C=m,N=x,U=T,O=v)):S>=_?(R=c,I=d,L=x,V=v,c>=0?(y=u,M=l,A=h,w=f,C=m,N=p,U=T,O=g):(y=l,M=u,A=f,w=h,C=p,N=m,U=g,O=T)):(R=u,I=h,L=m,V=T,u>=0?(y=l,M=c,A=f,w=d,C=p,N=x,U=g,O=v):(y=c,M=l,A=d,w=f,C=x,N=p,U=v,O=g)),R===0)return null;let k=y/R,X=M/R,te=1/R,xe=A-k*I,Ee=w-X*I,K=C-k*L,de=N-X*L,Ue=U-k*V,Re=O-X*V,me=Ue*de-Re*K,Q=xe*Re-Ee*Ue,ye=K*Ee-de*xe;if(r){if(me<0||Q<0||ye<0)return null}else if((me<0||Q<0||ye<0)&&(me>0||Q>0||ye>0))return null;let le=me+Q+ye;if(le===0)return null;let Se=te*(me*I+Q*L+ye*V);return(le>0?Se<0:Se>0)?null:this.at(Se/le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},qt=class extends Ri{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},oh=new Pt,Gr=new To,_a=new rr,ah=new F,ba=new F,Ma=new F,Sa=new F,lh=new F,ch=new F,uh=new F,Ta=new ae,wa=new ae,Aa=new ae,iu=new Kt,Ea=new Kt,fh=new F,Ca=new F,We=class extends Zt{constructor(e=new Bt,t=new qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let r=this.geometry,s=r.attributes[e],o=r.morphAttributes[e],a=r.morphTargetsRelative;i.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(o&&l){Ea.setScalar(0);for(let c=0,u=o.length;c<u;c++){let f=l[c];f!==0&&(iu.fromBufferAttribute(o[c],t),a?Ea.addScaledVector(iu,f):Ea.addScaledVector(iu.sub(i),f))}i.add(Ea)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_a.copy(i.boundingSphere),_a.applyMatrix4(s),Gr.copy(e.ray).recast(e.near),!(_a.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(_a,ah)===null||Gr.origin.distanceToSquared(ah)>(e.far-e.near)**2))&&(oh.copy(s).invert(),Gr.copy(e.ray).applyMatrix4(oh),!(i.boundingBox!==null&&Gr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Gr)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,S=T;b<S;b+=3){let _=a.getX(b),y=a.getX(b+1),M=a.getX(b+2);r=Ra(this,g,e,i,c,u,f,_,y,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let v=a.getX(m),T=a.getX(m+1),b=a.getX(m+2);r=Ra(this,o,e,i,c,u,f,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,x=d.length;p<x;p++){let m=d[p],g=o[m.materialIndex],v=Math.max(m.start,h.start),T=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let b=v,S=T;b<S;b+=3){let _=b,y=b+1,M=b+2;r=Ra(this,g,e,i,c,u,f,_,y,M),r&&(r.faceIndex=Math.floor(b/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let p=Math.max(0,h.start),x=Math.min(l.count,h.start+h.count);for(let m=p,g=x;m<g;m+=3){let v=m,T=m+1,b=m+2;r=Ra(this,o,e,i,c,u,f,v,T,b),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Om(n,e,t,i,r,s,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Er,a),l===null)return null;Ca.copy(a),Ca.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ca);return c<t.near||c>t.far?null:{distance:c,point:Ca.clone(),object:n}}function Ra(n,e,t,i,r,s,o,a,l,c){n.getVertexAttribute("position",a,ba),n.getVertexAttribute("position",l,Ma),n.getVertexAttribute("position",c,Sa);let u=Om(n,e,t,i,ba,Ma,Sa,fh);if(u){let f=new F;So.getBarycoord(fh,ba,Ma,Sa,f),r&&(n.getVertexAttribute("uv",a,Ta),n.getVertexAttribute("uv",l,wa),n.getVertexAttribute("uv",c,Aa),u.uv=new ae().addScaledVector(Ta,f.x).addScaledVector(wa,f.y).addScaledVector(Aa,f.z)),s&&(n.getVertexAttribute("uv1",a,Ta),n.getVertexAttribute("uv1",l,wa),n.getVertexAttribute("uv1",c,Aa),u.uv1=new ae().addScaledVector(Ta,f.x).addScaledVector(wa,f.y).addScaledVector(Aa,f.z)),o&&(n.getVertexAttribute("normal",a,lh),n.getVertexAttribute("normal",l,ch),n.getVertexAttribute("normal",c,uh),u.normal=new F().addScaledVector(lh,f.x).addScaledVector(ch,f.y).addScaledVector(uh,f.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};So.getNormal(ba,Ma,Sa,d.normal),u.face=d,u.barycoord=f}return u}var Xr=class extends Wn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=en,u=en,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends Fn{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ms=new Pt,hh=new Pt,Pa=[],dh=new mi,zm=new Pt,fo=new We,ho=new rr,Sn=class extends We{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ds(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,zm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new mi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),dh.copy(e.boundingBox).applyMatrix4(Ms),this.boundingBox.union(dh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new rr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Ms),ho.copy(e.boundingSphere).applyMatrix4(Ms),this.boundingSphere.union(ho)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(fo.geometry=this.geometry,fo.material=this.material,fo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(i),e.ray.intersectsSphere(ho)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Ms),hh.multiplyMatrices(i,Ms),fo.matrixWorld=hh,fo.raycast(e,Pa);for(let o=0,a=Pa.length;o<a;o++){let l=Pa[o];l.instanceId=s,l.object=this,t.push(l)}Pa.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ds(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(r*this.count),r,this.count,Pl,$n));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},kr=new rr,Bm=new ae(.5,.5),Ia=new F,Mr=class{constructor(e=new Ci,t=new Ci,i=new Ci,r=new Ci,s=new Ci,o=new Ci){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=hi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],h=s[7],p=s[8],x=s[9],m=s[10],g=s[11],v=s[12],T=s[13],b=s[14],S=s[15];if(r[0].setComponents(c-o,h-u,g-p,S-v).normalize(),r[1].setComponents(c+o,h+u,g+p,S+v).normalize(),r[2].setComponents(c+a,h+f,g+x,S+T).normalize(),r[3].setComponents(c-a,h-f,g-x,S-T).normalize(),i)r[4].setComponents(l,d,m,b).normalize(),r[5].setComponents(c-l,h-d,g-m,S-b).normalize();else if(r[4].setComponents(c-l,h-d,g-m,S-b).normalize(),t===hi)r[5].setComponents(c+l,h+d,g+m,S+b).normalize();else if(t===Cs)r[5].setComponents(l,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(e){kr.center.set(0,0,0);let t=Bm.distanceTo(e.center);return kr.radius=.7071067811865476+t,kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ia.x=r.normal.x>0?e.max.x:e.min.x,Ia.y=r.normal.y>0?e.max.y:e.min.y,Ia.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ph=new Pt,tl=class n{constructor(){this.coordinateSystem=hi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let r=0;r<t.length;r++){let s=t[r];ph.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Mr),i[r].setFromProjectionMatrix(ph,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new Mr),t[r].copy(i[r]);return this._count=e._count,this}clone(){return new n().copy(this)}};var wo=class extends Ri{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Te(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},nl=new F,il=new F,mh=new Pt,po=new To,La=new rr,ru=new F,gh=new F,rl=class extends Zt{constructor(e=new Bt,t=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)nl.fromBufferAttribute(t,r-1),il.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=nl.distanceTo(il);e.setAttribute("lineDistance",new Ke(i,1))}else lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),La.copy(i.boundingSphere),La.applyMatrix4(r),La.radius+=s,e.ray.intersectsSphere(La)===!1)return;mh.copy(r).invert(),po.copy(e.ray).applyMatrix4(mh);let a=s/r.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let h=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let x=h,m=p-1;x<m;x+=c){let g=u.getX(x),v=u.getX(x+1),T=Da(this,e,po,l,g,v,x);T&&t.push(T)}if(this.isLineLoop){let x=u.getX(p-1),m=u.getX(h),g=Da(this,e,po,l,x,m,p-1);g&&t.push(g)}}else{let h=Math.max(0,o.start),p=Math.min(d.count,o.start+o.count);for(let x=h,m=p-1;x<m;x+=c){let g=Da(this,e,po,l,x,x+1,x);g&&t.push(g)}if(this.isLineLoop){let x=Da(this,e,po,l,p-1,h,p-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Da(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(nl.fromBufferAttribute(a,r),il.fromBufferAttribute(a,s),t.distanceSqToSegment(nl,il,ru,gh)>i)return;ru.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ru);if(!(c<e.near||c>e.far))return{distance:c,point:gh.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var xh=new F,yh=new F,sl=class extends rl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)xh.fromBufferAttribute(t,r),yh.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+xh.distanceTo(yh);e.setAttribute("lineDistance",new Ke(i,1))}else lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ao=class extends Wn{constructor(e=[],t=or,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},dn=class extends Wn{constructor(e,t,i,r,s,o,a,l,c){super(e,t,i,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Pi=class extends Wn{constructor(e,t,i=ni,r,s,o,a=en,l=en,c,u=Vi,f=1){if(u!==Vi&&u!==Yi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ps(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Eo=class extends Pi{constructor(e,t=ni,i=or,r,s,o=en,a=en,l,c=Vi){let u={width:e,height:e,depth:1},f=[u,u,u,u,u,u];super(e,e,t,i,r,s,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Co=class extends Wn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mt=class n extends Bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,h=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,r,o,2),p("x","z","y",1,-1,e,i,-t,r,o,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2));function p(x,m,g,v,T,b,S,_,y,M,R){let A=b/y,w=S/M,I=b/2,C=S/2,N=_/2,L=y+1,U=M+1,O=0,V=0,k=new F;for(let X=0;X<U;X++){let te=X*w-C;for(let xe=0;xe<L;xe++){let Ee=xe*A-I;k[x]=Ee*v,k[m]=te*T,k[g]=N,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[g]=_>0?1:-1,u.push(k.x,k.y,k.z),f.push(xe/y),f.push(1-X/M),O+=1}}for(let X=0;X<M;X++)for(let te=0;te<y;te++){let xe=d+te+L*X,Ee=d+te+L*(X+1),K=d+(te+1)+L*(X+1),de=d+(te+1)+L*X;l.push(xe,Ee,de),l.push(Ee,K,de),V+=6}a.addGroup(h,V,R),h+=V,d+=O}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},zt=class n extends Bt{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],l=[],c=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,p=i*2+s,x=r+1,m=new F,g=new F;for(let v=0;v<=p;v++){let T=0,b=0,S=0,_=0;if(v<=i){let R=v/i,A=R*Math.PI/2;b=-u-e*Math.cos(A),S=e*Math.sin(A),_=-e*Math.cos(A),T=R*f}else if(v<=i+s){let R=(v-i)/s;b=-u+R*t,S=e,_=0,T=f+R*d}else{let R=(v-i-s)/i,A=R*Math.PI/2;b=u+e*Math.sin(A),S=e*Math.cos(A),_=e*Math.sin(A),T=f+d+R*f}let y=Math.max(0,Math.min(1,T/h)),M=0;v===0?M=-.5/r:v===p&&(M=.5/r);for(let R=0;R<=r;R++){let A=R/r,w=A*Math.PI*2,I=Math.sin(w),C=Math.cos(w);g.x=-S*C,g.y=b,g.z=S*I,a.push(g.x,g.y,g.z),m.set(-S*C,_,S*I),m.normalize(),l.push(m.x,m.y,m.z),c.push(A+M,y)}if(v>0){let R=(v-1)*x;for(let A=0;A<r;A++){let w=R+A,I=R+A+1,C=v*x+A,N=v*x+A+1;o.push(w,I,C),o.push(I,N,C)}}}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zn=class n extends Bt{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],l=[],c=new F,u=new ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=i+f/t*r;c.x=e*Math.cos(h),c.y=e*Math.sin(h),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},pe=class n extends Bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],p=0,x=[],m=i/2,g=0;v(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(h,2));function v(){let b=new F,S=new F,_=0,y=(t-e)/i;for(let M=0;M<=s;M++){let R=[],A=M/s,w=A*(t-e)+e;for(let I=0;I<=r;I++){let C=I/r,N=C*l+a,L=Math.sin(N),U=Math.cos(N);S.x=w*L,S.y=-A*i+m,S.z=w*U,f.push(S.x,S.y,S.z),b.set(L,y,U).normalize(),d.push(b.x,b.y,b.z),h.push(C,1-A),R.push(p++)}x.push(R)}for(let M=0;M<r;M++)for(let R=0;R<s;R++){let A=x[R][M],w=x[R+1][M],I=x[R+1][M+1],C=x[R][M+1];(e>0||R!==0)&&(u.push(A,w,C),_+=3),(t>0||R!==s-1)&&(u.push(w,I,C),_+=3)}c.addGroup(g,_,0),g+=_}function T(b){let S=p,_=new ae,y=new F,M=0,R=b===!0?e:t,A=b===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,m*A,0),d.push(0,A,0),h.push(.5,.5),p++;let w=p;for(let I=0;I<=r;I++){let N=I/r*l+a,L=Math.cos(N),U=Math.sin(N);y.x=R*U,y.y=m*A,y.z=R*L,f.push(y.x,y.y,y.z),d.push(0,A,0),_.x=L*.5+.5,_.y=U*.5*A+.5,h.push(_.x,_.y),p++}for(let I=0;I<r;I++){let C=S+I,N=w+I;b===!0?u.push(N,N+1,C):u.push(N+1,N,C),M+=3}c.addGroup(g,M,b===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},dt=class n extends pe{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ro=class n extends Bt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),c(i),u(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let T=new F,b=new F,S=new F;for(let _=0;_<t.length;_+=3)h(t[_+0],T),h(t[_+1],b),h(t[_+2],S),l(T,b,S,v)}function l(v,T,b,S){let _=S+1,y=[];for(let M=0;M<=_;M++){y[M]=[];let R=v.clone().lerp(b,M/_),A=T.clone().lerp(b,M/_),w=_-M;for(let I=0;I<=w;I++)I===0&&M===_?y[M][I]=R:y[M][I]=R.clone().lerp(A,I/w)}for(let M=0;M<_;M++)for(let R=0;R<2*(_-M)-1;R++){let A=Math.floor(R/2);R%2===0?(d(y[M][A+1]),d(y[M+1][A]),d(y[M][A])):(d(y[M][A+1]),d(y[M+1][A+1]),d(y[M+1][A]))}}function c(v){let T=new F;for(let b=0;b<s.length;b+=3)T.x=s[b+0],T.y=s[b+1],T.z=s[b+2],T.normalize().multiplyScalar(v),s[b+0]=T.x,s[b+1]=T.y,s[b+2]=T.z}function u(){let v=new F;for(let T=0;T<s.length;T+=3){v.x=s[T+0],v.y=s[T+1],v.z=s[T+2];let b=m(v)/2/Math.PI+.5,S=g(v)/Math.PI+.5;o.push(b,1-S)}p(),f()}function f(){for(let v=0;v<o.length;v+=6){let T=o[v+0],b=o[v+2],S=o[v+4],_=Math.max(T,b,S),y=Math.min(T,b,S);_>.9&&y<.1&&(T<.2&&(o[v+0]+=1),b<.2&&(o[v+2]+=1),S<.2&&(o[v+4]+=1))}}function d(v){s.push(v.x,v.y,v.z)}function h(v,T){let b=v*3;T.x=e[b+0],T.y=e[b+1],T.z=e[b+2]}function p(){let v=new F,T=new F,b=new F,S=new F,_=new ae,y=new ae,M=new ae;for(let R=0,A=0;R<s.length;R+=9,A+=6){v.set(s[R+0],s[R+1],s[R+2]),T.set(s[R+3],s[R+4],s[R+5]),b.set(s[R+6],s[R+7],s[R+8]),_.set(o[A+0],o[A+1]),y.set(o[A+2],o[A+3]),M.set(o[A+4],o[A+5]),S.copy(v).add(T).add(b).divideScalar(3);let w=m(S);x(_,A+0,v,w),x(y,A+2,T,w),x(M,A+4,b,w)}}function x(v,T,b,S){S<0&&v.x===1&&(o[T]=v.x-1),b.x===0&&b.z===0&&(o[T]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.detail)}},qr=class n extends Ro{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=i[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ae:new F);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new F,r=[],s=[],o=[],a=new F,l=new Pt;for(let h=0;h<=e;h++){let p=h/e;r[h]=this.getTangentAt(p,new F)}s[0]=new F,o[0]=new F;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),d<=c&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(St(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,p))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(St(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(r[p],h*p)),o[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends ei{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ae){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,h=c-this.aY;l=d*u-h*f+this.aX,c=d*f+h*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ol=class extends Ns{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qu(){let n=0,e=0,t=0,i=0;function r(s,o,a,l){n=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var vh=new F,_h=new F,su=new qu,ou=new qu,au=new qu,cn=class extends ei{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new F){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(_h.subVectors(r[0],r[1]).add(r[0]),c=_h);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(vh.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=vh),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),p<1e-4&&(p=x),m<1e-4&&(m=x),su.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,p,x,m),ou.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,p,x,m),au.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,p,x,m)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),ou.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),au.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return i.set(su.calc(l),ou.calc(l),au.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new F().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bh(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,l=n*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*n+t}function Gm(n,e){let t=1-n;return t*t*e}function km(n,e){return 2*(1-n)*n*e}function Vm(n,e){return n*n*e}function go(n,e,t,i){return Gm(n,e)+km(n,t)+Vm(n,i)}function Hm(n,e){let t=1-n;return t*t*t*e}function Wm(n,e){let t=1-n;return 3*t*t*n*e}function Xm(n,e){return 3*(1-n)*n*n*e}function qm(n,e){return n*n*n*e}function xo(n,e,t,i,r){return Hm(n,e)+Wm(n,t)+Xm(n,i)+qm(n,r)}var Po=class extends ei{constructor(e=new ae,t=new ae,i=new ae,r=new ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ae){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xo(e,r.x,s.x,o.x,a.x),xo(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends ei{constructor(e=new F,t=new F,i=new F,r=new F){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(xo(e,r.x,s.x,o.x,a.x),xo(e,r.y,s.y,o.y,a.y),xo(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Io=class extends ei{constructor(e=new ae,t=new ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ll=class extends ei{constructor(e=new F,t=new F){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new F){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new F){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends ei{constructor(e=new ae,t=new ae,i=new ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ae){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(go(e,r.x,s.x,o.x),go(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sr=class extends ei{constructor(e=new F,t=new F,i=new F){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new F){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(go(e,r.x,s.x,o.x),go(e,r.y,s.y,o.y),go(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},gi=class extends ei{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ae){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(bh(a,l.x,c.x,u.x,f.x),bh(a,l.y,c.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new ae().fromArray(r))}return this}},cl=Object.freeze({__proto__:null,ArcCurve:ol,CatmullRomCurve3:cn,CubicBezierCurve:Po,CubicBezierCurve3:al,EllipseCurve:Ns,LineCurve:Io,LineCurve3:ll,QuadraticBezierCurve:Lo,QuadraticBezierCurve3:sr,SplineCurve:gi}),ul=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new cl[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Yr=class extends ul{constructor(e){super(),this.type="Path",this.currentPoint=new ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Io(this.currentPoint.clone(),new ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Lo(this.currentPoint.clone(),new ae(e,t),new ae(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Po(this.currentPoint.clone(),new ae(e,t),new ae(i,r),new ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new gi(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,o,a,l),this}absellipse(e,t,i,r,s,o,a,l){let c=new Ns(e,t,i,r,s,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$t=class extends Yr{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Yr().fromJSON(r))}return this}};function Ym(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=gd(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Km(n,e,s,t)),n.length>80*t){a=n[0],l=n[1];let u=a,f=l;for(let d=t;d<r;d+=t){let h=n[d],p=n[d+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>f&&(f=p)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return Do(s,o,t,a,l,c,0),o}function gd(n,e,t,i,r){let s;if(r===c0(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Mh(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Mh(o/i|0,n[o],n[o+1],s);return s&&Us(s,s.next)&&(Uo(s),s=s.next),s}function Zr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Us(t,t.next)||ln(t.prev,t,t.next)===0)){if(Uo(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Do(n,e,t,i,r,s,o){if(!n)return;!o&&s&&i0(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?$m(n,i,r,s):Zm(n)){e.push(l.i,n.i,c.i),Uo(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=Jm(Zr(n),e),Do(n,e,t,i,r,s,2)):o===2&&jm(n,e,t,i,r,s):Do(Zr(n),e,t,i,r,s,1);break}}}function Zm(n){let e=n.prev,t=n,i=n.next;if(ln(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),d=Math.max(r,s,o),h=Math.max(a,l,c),p=i.next;for(;p!==e;){if(p.x>=u&&p.x<=d&&p.y>=f&&p.y<=h&&mo(r,a,s,l,o,c,p.x,p.y)&&ln(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function $m(n,e,t,i){let r=n.prev,s=n,o=n.next;if(ln(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,l,c),p=Math.min(u,f,d),x=Math.max(a,l,c),m=Math.max(u,f,d),g=du(h,p,e,t,i),v=du(x,m,e,t,i),T=n.prevZ,b=n.nextZ;for(;T&&T.z>=g&&b&&b.z<=v;){if(T.x>=h&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&mo(a,u,l,f,c,d,T.x,T.y)&&ln(T.prev,T,T.next)>=0||(T=T.prevZ,b.x>=h&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&mo(a,u,l,f,c,d,b.x,b.y)&&ln(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;T&&T.z>=g;){if(T.x>=h&&T.x<=x&&T.y>=p&&T.y<=m&&T!==r&&T!==o&&mo(a,u,l,f,c,d,T.x,T.y)&&ln(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;b&&b.z<=v;){if(b.x>=h&&b.x<=x&&b.y>=p&&b.y<=m&&b!==r&&b!==o&&mo(a,u,l,f,c,d,b.x,b.y)&&ln(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Jm(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Us(i,r)&&yd(i,t,t.next,r)&&No(i,r)&&No(r,i)&&(e.push(i.i,t.i,r.i),Uo(t),Uo(t.next),t=n=r),t=t.next}while(t!==n);return Zr(t)}function jm(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&o0(o,a)){let l=vd(o,a);o=Zr(o,o.next),l=Zr(l,l.next),Do(o,e,t,i,r,s,0),Do(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Km(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=gd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(s0(c))}r.sort(Qm);for(let s=0;s<r.length;s++)t=e0(r[s],t);return t}function Qm(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function e0(n,e){let t=t0(n,e);if(!t)return e;let i=vd(t,n);return Zr(i,i.next),Zr(t,t.next)}function t0(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Us(n,t))return t;do{if(Us(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&xd(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);No(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&n0(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function n0(n,e){return ln(n.prev,n,e.prev)<0&&ln(e.next,n,n.next)<0}function i0(n,e,t,i){let r=n;do r.z===0&&(r.z=du(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,r0(r)}function r0(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function du(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function s0(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function xd(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function mo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&xd(n,e,t,i,r,s,o,a)}function o0(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!a0(n,e)&&(No(n,e)&&No(e,n)&&l0(n,e)&&(ln(n.prev,n,e.prev)||ln(n,e.prev,e))||Us(n,e)&&ln(n.prev,n,n.next)>0&&ln(e.prev,e,e.next)>0)}function ln(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Us(n,e){return n.x===e.x&&n.y===e.y}function yd(n,e,t,i){let r=Ua(ln(n,e,t)),s=Ua(ln(n,e,i)),o=Ua(ln(t,i,n)),a=Ua(ln(t,i,e));return!!(r!==s&&o!==a||r===0&&Na(n,t,e)||s===0&&Na(n,i,e)||o===0&&Na(t,n,i)||a===0&&Na(t,e,i))}function Na(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ua(n){return n>0?1:n<0?-1:0}function a0(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function No(n,e){return ln(n.prev,n,n.next)<0?ln(n,e,n.next)>=0&&ln(n,n.prev,e)>=0:ln(n,e,n.prev)<0||ln(n,n.next,e)<0}function l0(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function vd(n,e){let t=pu(n.i,n.x,n.y),i=pu(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Mh(n,e,t,i){let r=pu(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Uo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function pu(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function c0(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var mu=class{static triangulate(e,t,i=2){return Ym(e,t,i)}},ki=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Sh(e),Th(i,e);let o=e.length;t.forEach(Sh);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Th(i,t[l]);let a=mu.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Sh(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Th(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Yn=class n extends Bt{constructor(e=new $t([new ae(.5,.5),new ae(-.5,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:u0,T,b=!1,S,_,y,M;if(g){T=g.getSpacedPoints(u),b=!0,d=!1;let re=g.isCatmullRomCurve3?g.closed:!1;S=g.computeFrenetFrames(u,re),_=new F,y=new F,M=new F}d||(m=0,h=0,p=0,x=0);let R=a.extractPoints(c),A=R.shape,w=R.holes;!ki.isClockWise(A)&&(A=A.reverse());for(let re=0,ve=w.length;re<ve;re++){let ge=w[re];ki.isClockWise(ge)&&(w[re]=ge.reverse())}function C(re){let ge=10000000000000001e-36,De=re[0];for(let _e=1;_e<=re.length;_e++){let tt=_e%re.length,Xe=re[tt],st=Xe.x-De.x,xt=Xe.y-De.y,Et=st*st+xt*xt,Z=Math.max(Math.abs(Xe.x),Math.abs(Xe.y),Math.abs(De.x),Math.abs(De.y)),fn=ge*Z*Z;if(Et<=fn){re.splice(tt,1),_e--;continue}De=Xe}}C(A),w.forEach(C);let N=w.length,L=A;for(let re=0;re<N;re++){let ve=w[re];A=A.concat(ve)}function U(re,ve,ge){return ve||ut("ExtrudeGeometry: vec does not exist"),re.clone().addScaledVector(ve,ge)}let O=A.length;function V(re,ve,ge){let De,_e,tt,Xe=re.x-ve.x,st=re.y-ve.y,xt=ge.x-re.x,Et=ge.y-re.y,Z=Xe*Xe+st*st,fn=Xe*Et-st*xt;if(Math.abs(fn)>Number.EPSILON){let vt=Math.sqrt(Z),kt=Math.sqrt(xt*xt+Et*Et),Ie=ve.x-st/vt,tn=ve.y+Xe/vt,it=ge.x-Et/kt,ct=ge.y+xt/kt,B=((it-Ie)*Et-(ct-tn)*xt)/(Xe*Et-st*xt);De=Ie+Xe*B-re.x,_e=tn+st*B-re.y;let E=De*De+_e*_e;if(E<=2)return new ae(De,_e);tt=Math.sqrt(E/2)}else{let vt=!1;Xe>Number.EPSILON?xt>Number.EPSILON&&(vt=!0):Xe<-Number.EPSILON?xt<-Number.EPSILON&&(vt=!0):Math.sign(st)===Math.sign(Et)&&(vt=!0),vt?(De=-st,_e=Xe,tt=Math.sqrt(Z)):(De=Xe,_e=st,tt=Math.sqrt(Z/2))}return new ae(De/tt,_e/tt)}let k=[];for(let re=0,ve=L.length,ge=ve-1,De=re+1;re<ve;re++,ge++,De++)ge===ve&&(ge=0),De===ve&&(De=0),k[re]=V(L[re],L[ge],L[De]);let X=[],te,xe=k.concat();for(let re=0,ve=N;re<ve;re++){let ge=w[re];te=[];for(let De=0,_e=ge.length,tt=_e-1,Xe=De+1;De<_e;De++,tt++,Xe++)tt===_e&&(tt=0),Xe===_e&&(Xe=0),te[De]=V(ge[De],ge[tt],ge[Xe]);X.push(te),xe=xe.concat(te)}let Ee;if(m===0)Ee=ki.triangulateShape(L,w);else{let re=[],ve=[];for(let ge=0;ge<m;ge++){let De=ge/m,_e=h*Math.cos(De*Math.PI/2),tt=p*Math.sin(De*Math.PI/2)+x;for(let Xe=0,st=L.length;Xe<st;Xe++){let xt=U(L[Xe],k[Xe],tt);Q(xt.x,xt.y,-_e),De===0&&re.push(xt)}for(let Xe=0,st=N;Xe<st;Xe++){let xt=w[Xe];te=X[Xe];let Et=[];for(let Z=0,fn=xt.length;Z<fn;Z++){let vt=U(xt[Z],te[Z],tt);Q(vt.x,vt.y,-_e),De===0&&Et.push(vt)}De===0&&ve.push(Et)}}Ee=ki.triangulateShape(re,ve)}let K=Ee.length,de=p+x;for(let re=0;re<O;re++){let ve=d?U(A[re],xe[re],de):A[re];b?(y.copy(S.normals[0]).multiplyScalar(ve.x),_.copy(S.binormals[0]).multiplyScalar(ve.y),M.copy(T[0]).add(y).add(_),Q(M.x,M.y,M.z)):Q(ve.x,ve.y,0)}for(let re=1;re<=u;re++)for(let ve=0;ve<O;ve++){let ge=d?U(A[ve],xe[ve],de):A[ve];b?(y.copy(S.normals[re]).multiplyScalar(ge.x),_.copy(S.binormals[re]).multiplyScalar(ge.y),M.copy(T[re]).add(y).add(_),Q(M.x,M.y,M.z)):Q(ge.x,ge.y,f/u*re)}for(let re=m-1;re>=0;re--){let ve=re/m,ge=h*Math.cos(ve*Math.PI/2),De=p*Math.sin(ve*Math.PI/2)+x;for(let _e=0,tt=L.length;_e<tt;_e++){let Xe=U(L[_e],k[_e],De);Q(Xe.x,Xe.y,f+ge)}for(let _e=0,tt=w.length;_e<tt;_e++){let Xe=w[_e];te=X[_e];for(let st=0,xt=Xe.length;st<xt;st++){let Et=U(Xe[st],te[st],De);b?Q(Et.x,Et.y+T[u-1].y,T[u-1].x+ge):Q(Et.x,Et.y,f+ge)}}}Ue(),Re();function Ue(){let re=r.length/3;if(d){let ve=0,ge=O*ve;for(let De=0;De<K;De++){let _e=Ee[De];ye(_e[2]+ge,_e[1]+ge,_e[0]+ge)}ve=u+m*2,ge=O*ve;for(let De=0;De<K;De++){let _e=Ee[De];ye(_e[0]+ge,_e[1]+ge,_e[2]+ge)}}else{for(let ve=0;ve<K;ve++){let ge=Ee[ve];ye(ge[2],ge[1],ge[0])}for(let ve=0;ve<K;ve++){let ge=Ee[ve];ye(ge[0]+O*u,ge[1]+O*u,ge[2]+O*u)}}i.addGroup(re,r.length/3-re,0)}function Re(){let re=r.length/3,ve=0;me(L,ve),ve+=L.length;for(let ge=0,De=w.length;ge<De;ge++){let _e=w[ge];me(_e,ve),ve+=_e.length}i.addGroup(re,r.length/3-re,1)}function me(re,ve){let ge=re.length;for(;--ge>=0;){let De=ge,_e=ge-1;_e<0&&(_e=re.length-1);for(let tt=0,Xe=u+m*2;tt<Xe;tt++){let st=O*tt,xt=O*(tt+1),Et=ve+De+st,Z=ve+_e+st,fn=ve+_e+xt,vt=ve+De+xt;le(Et,Z,fn,vt)}}}function Q(re,ve,ge){l.push(re),l.push(ve),l.push(ge)}function ye(re,ve,ge){Se(re),Se(ve),Se(ge);let De=r.length/3,_e=v.generateTopUV(i,r,De-3,De-2,De-1);Be(_e[0]),Be(_e[1]),Be(_e[2])}function le(re,ve,ge,De){Se(re),Se(ve),Se(De),Se(ve),Se(ge),Se(De);let _e=r.length/3,tt=v.generateSideWallUV(i,r,_e-6,_e-3,_e-2,_e-1);Be(tt[0]),Be(tt[1]),Be(tt[3]),Be(tt[1]),Be(tt[2]),Be(tt[3])}function Se(re){r.push(l[re*3+0]),r.push(l[re*3+1]),r.push(l[re*3+2])}function Be(re){s.push(re.x),s.push(re.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return f0(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new cl[r.type]().fromJSON(r)),new n(i,e.options)}},u0={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new ae(s,o),new ae(a,l),new ae(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],h=e[r*3+1],p=e[r*3+2],x=e[s*3],m=e[s*3+1],g=e[s*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new ae(o,1-l),new ae(c,1-f),new ae(d,1-p),new ae(x,1-g)]:[new ae(a,1-l),new ae(u,1-f),new ae(h,1-p),new ae(m,1-g)]}};function f0(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ht=class n extends Ro{constructor(e=1,t=0){let i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Ut=class n extends Bt{constructor(e=[new ae(0,-.5),new ae(.5,0),new ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=St(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new F,d=new ae,h=new F,p=new F,x=new F,m=0,g=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-m,h.z=g*0,x.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case e.length-1:x.normalize(),l.push(x.x,x.y,x.z);break;default:m=e[v+1].x-e[v].x,g=e[v+1].y-e[v].y,h.x=g*1,h.y=-m,h.z=g*0,p.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),l.push(h.x,h.y,h.z),x.copy(p)}for(let v=0;v<=t;v++){let T=i+v*u*r,b=Math.sin(T),S=Math.cos(T);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*b,f.y=e[_].y,f.z=e[_].x*S,o.push(f.x,f.y,f.z),d.x=v/t,d.y=_/(e.length-1),a.push(d.x,d.y);let y=l[3*_+0]*b,M=l[3*_+1],R=l[3*_+0]*S;c.push(y,M,R)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let b=T+v*e.length,S=b,_=b+e.length,y=b+e.length+1,M=b+1;s.push(S,_,M),s.push(y,M,_)}this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}};var Tt=class n extends Bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,h=[],p=[],x=[],m=[];for(let g=0;g<u;g++){let v=g*d-o;for(let T=0;T<c;T++){let b=T*f-s;p.push(b,-v,0),x.push(0,0,1),m.push(T/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let v=0;v<a;v++){let T=v+c*g,b=v+c*(g+1),S=v+1+c*(g+1),_=v+1+c*g;h.push(T,b,_),h.push(b,S,_)}this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Xi=class n extends Bt{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/r,h=new F,p=new ae;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let g=s+m/i*o;h.x=f*Math.cos(g),h.y=f*Math.sin(g),l.push(h.x,h.y,h.z),c.push(0,0,1),p.x=(h.x/t+1)/2,p.y=(h.y/t+1)/2,u.push(p.x,p.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let g=0;g<i;g++){let v=g+m,T=v,b=v+i+1,S=v+i+2,_=v+1;a.push(T,b,_),a.push(b,S,_)}}this.setIndex(a),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xi=class n extends Bt{constructor(e=new $t([new ae(0,.5),new ae(-.5,-.5),new ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(s,3)),this.setAttribute("uv",new Ke(o,2));function c(u){let f=r.length/3,d=u.extractPoints(t),h=d.shape,p=d.holes;ki.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,g=p.length;m<g;m++){let v=p[m];ki.isClockWise(v)===!0&&(p[m]=v.reverse())}let x=ki.triangulateShape(h,p);for(let m=0,g=p.length;m<g;m++){let v=p[m];h=h.concat(v)}for(let m=0,g=h.length;m<g;m++){let v=h[m];r.push(v.x,v.y,0),s.push(0,0,1),o.push(v.x,v.y)}for(let m=0,g=x.length;m<g;m++){let v=x[m],T=v[0]+f,b=v[1]+f,S=v[2]+f;i.push(T,b,S),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return h0(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function h0(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var fe=class n extends Bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new F,d=new F,h=[],p=[],x=[],m=[];for(let g=0;g<=i;g++){let v=[],T=g/i,b=o+T*a,S=e*Math.cos(b),_=Math.sqrt(e*e-S*S),y=0;g===0&&o===0?y=.5/t:g===i&&l===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let R=M/t,A=r+R*s;f.x=-_*Math.cos(A),f.y=S,f.z=_*Math.sin(A),p.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(R+y,1-T),v.push(c++)}u.push(v)}for(let g=0;g<i;g++)for(let v=0;v<t;v++){let T=u[g][v+1],b=u[g][v],S=u[g+1][v],_=u[g+1][v+1];(g!==0||o>0)&&h.push(T,b,_),(g!==i-1||l<Math.PI)&&h.push(b,S,_)}this.setIndex(h),this.setAttribute("position",new Ke(p,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var qe=class n extends Bt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s,thetaStart:o,thetaLength:a},i=Math.floor(i),r=Math.floor(r);let l=[],c=[],u=[],f=[],d=new F,h=new F,p=new F;for(let x=0;x<=i;x++){let m=o+x/i*a;for(let g=0;g<=r;g++){let v=g/r*s;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),c.push(h.x,h.y,h.z),d.x=e*Math.cos(v),d.y=e*Math.sin(v),p.subVectors(h,d).normalize(),u.push(p.x,p.y,p.z),f.push(g/r),f.push(x/i)}}for(let x=1;x<=i;x++)for(let m=1;m<=r;m++){let g=(r+1)*x+m-1,v=(r+1)*(x-1)+m-1,T=(r+1)*(x-1)+m,b=(r+1)*x+m;l.push(g,v,b),l.push(v,T,b)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var on=class n extends Bt{constructor(e=new sr(new F(-1,-1,0),new F(-1,1,0),new F(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new F,l=new F,c=new ae,u=new F,f=[],d=[],h=[],p=[];x(),this.setIndex(p),this.setAttribute("position",new Ke(f,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(h,2));function x(){for(let T=0;T<t;T++)m(T);m(s===!1?t:0),v(),g()}function m(T){u=e.getPointAt(T/t,u);let b=o.normals[T],S=o.binormals[T];for(let _=0;_<=r;_++){let y=_/r*Math.PI*2,M=Math.sin(y),R=-Math.cos(y);l.x=R*b.x+M*S.x,l.y=R*b.y+M*S.y,l.z=R*b.z+M*S.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+i*l.x,a.y=u.y+i*l.y,a.z=u.z+i*l.z,f.push(a.x,a.y,a.z)}}function g(){for(let T=1;T<=t;T++)for(let b=1;b<=r;b++){let S=(r+1)*(T-1)+(b-1),_=(r+1)*T+(b-1),y=(r+1)*T+b,M=(r+1)*(T-1)+b;p.push(S,_,M),p.push(_,y,M)}}function v(){for(let T=0;T<=t;T++)for(let b=0;b<=r;b++)c.x=T/t,c.y=b/r,h.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new cl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ns(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];if(wh(r))r.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(wh(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=ns(n[t]);for(let r in i)e[r]=i[r]}return e}function wh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function d0(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Yu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Dt.workingColorSpace}var _d={clone:ns,merge:Bn},p0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Ri{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p0,this.fragmentShader=m0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ns(e.uniforms),this.uniformsGroups=d0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new Te().setHex(r.value);break;case"v2":this.uniforms[i].value=new ae().fromArray(r.value);break;case"v3":this.uniforms[i].value=new F().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new pt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Pt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},fl=class extends Xn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends Ri{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Te(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},xn=class extends pn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Te(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Te(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Te(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return St(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){di('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Fs=class extends Ri{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},Fo=class extends Ri{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Te(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Te(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vs,this.normalScale=new ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=wl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},hl=class extends Ri{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},dl=class extends Ri{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Fa(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Sr=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pl=class extends Sr{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uu,endingEnd:uu}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case fu:s=e,a=2*t-i;break;case hu:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case fu:o=e,l=2*i-t;break;case hu:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-t)/(r-t),x=p*p,m=x*p,g=-d*m+2*d*x-d*p,v=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*p+1,T=(-1-h)*m+(1.5+h)*x+.5*p,b=h*m-h*x;for(let S=0;S!==a;++S)s[S]=g*o[u+S]+v*o[c+S]+T*o[l+S]+b*o[f+S];return s}},ml=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},gl=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xl=class extends Sr{interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,f=this.outTangents;if(!u||!f){let p=(i-t)/(r-t),x=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*x+o[l+m]*p;return s}let d=a*2,h=e-1;for(let p=0;p!==a;++p){let x=o[c+p],m=o[l+p],g=h*d+p*2,v=f[g],T=f[g+1],b=e*d+p*2,S=u[b],_=u[b+1],y=x0(i,t,v,S,r);s[p]=bd(y,x,T,_,m)}return s}};function bd(n,e,t,i,r){let s=1-n;return s*s*s*e+3*s*s*n*t+3*s*n*n*i+n*n*n*r}function g0(n,e,t,i,r){let s=1-n;return 3*s*s*(t-e)+6*s*n*(i-t)+3*n*n*(r-i)}function x0(n,e,t,i,r){let s=(n-e)/(r-e);for(let o=0;o<8;o++){let a=bd(s,e,t,i,r)-n;if(Math.abs(a)<1e-10)break;let l=g0(s,e,t,i,r);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}var ti=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r),Fa(e.settings)&&(i.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ml(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case yo:t=this.InterpolantFactoryMethodDiscrete;break;case Ja:t=this.InterpolantFactoryMethodLinear;break;case Ga:t=this.InterpolantFactoryMethodSmooth;break;case cu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return lt("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return yo;case this.InterpolantFactoryMethodLinear:return Ja;case this.InterpolantFactoryMethodSmooth:return Ga;case this.InterpolantFactoryMethodBezier:return cu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e;Fa(this.settings)&&(Ah(this.settings.inTangents,e),Ah(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e;Fa(this.settings)&&(Eh(this.settings.inTangents,e),Eh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&gm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){ut("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Ga,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,h=f+i;for(let p=0;p!==i;++p){let x=t[f+p];if(x!==t[d+p]||x!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,Fa(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ah(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Eh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Ja;var Tr=class extends ti{constructor(e,t,i){super(e,t,i)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=yo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};yl.prototype.ValueTypeName="color";var vl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};vl.prototype.ValueTypeName="number";var _l=class extends Sr{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)pi.slerpFlat(s,0,o,c-a,o,c,l);return s}},Oo=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new _l(this.times,this.values,this.getValueSize(),e)}};Oo.prototype.ValueTypeName="quaternion";Oo.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends ti{constructor(e,t,i){super(e,t,i)}};wr.prototype.ValueTypeName="string";wr.prototype.ValueBufferType=Array;wr.prototype.DefaultInterpolation=yo;wr.prototype.InterpolantFactoryMethodLinear=void 0;wr.prototype.InterpolantFactoryMethodSmooth=void 0;var bl=class extends ti{constructor(e,t,i,r){super(e,t,i,r)}};bl.prototype.ValueTypeName="vector";var Ml=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let h=c[f],p=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Md=new Ml,Sl=class{constructor(e){this.manager=e!==void 0?e:Md,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Sl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Zt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Te(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},zo=class extends Os{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Te(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},lu=new Pt,Ch=new F,Rh=new F,Bo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ae(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new Pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ae(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Ch.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ch),Rh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,r){lu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(lu,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Cs||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(lu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Oa=new F,za=new pi,Bi=new F,Go=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pt,this.projectionMatrix=new Pt,this.projectionMatrixInverse=new Pt,this.coordinateSystem=hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Oa,za,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let r=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(Oa,za,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Oa,za,Bi.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},_r=new F,Ph=new ae,Ih=new ae,Un=class extends Go{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ja*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Uc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ja*2*Math.atan(Math.tan(Uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){_r.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_r.x,_r.y).multiplyScalar(-e/_r.z),_r.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_r.x,_r.y).multiplyScalar(-e/_r.z)}getViewSize(e,t){return this.getViewBounds(e,Ph,Ih),t.subVectors(Ih,Ph)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Uc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var gu=class extends Bo{constructor(){super(new Un(90,1,.5,500)),this.isPointLightShadow=!0}},qi=class extends Os{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new gu}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},$r=class extends Go{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},xu=class extends Bo{constructor(){super(new $r(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ar=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new xu}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ts=-90,ws=1,zs=class extends Zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Un(Ts,ws,e,t);r.layers=this.layers,this.add(r);let s=new Un(Ts,ws,e,t);s.layers=this.layers,this.add(s);let o=new Un(Ts,ws,e,t);o.layers=this.layers,this.add(o);let a=new Un(Ts,ws,e,t);a.layers=this.layers,this.add(a);let l=new Un(Ts,ws,e,t);l.layers=this.layers,this.add(l);let c=new Un(Ts,ws,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===hi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Cs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Tl=class extends Un{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Zu="\\[\\]\\.:\\/",y0=new RegExp("["+Zu+"]","g"),$u="[^"+Zu+"]",v0="[^"+Zu.replace("\\.","")+"]",_0=/((?:WC+[\/:])*)/.source.replace("WC",$u),b0=/(WCOD+)?/.source.replace("WCOD",v0),M0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$u),S0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$u),T0=new RegExp("^"+_0+b0+M0+S0+"$"),w0=["material","materials","bones","map"],Ba=["__proto__","constructor","prototype"],yu=class{constructor(e,t,i){let r=i||rn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},rn=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(y0,"")}static parseTrackName(e){let t=T0.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);w0.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ba.includes(i)||Ba.includes(t.objectIndex)||Ba.includes(r)||Ba.includes(s)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}if(o[s]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};rn.Composite=yu;rn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};rn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};rn.prototype.GetterByBindingType=[rn.prototype._getValue_direct,rn.prototype._getValue_array,rn.prototype._getValue_arrayElement,rn.prototype._getValue_toArray];rn.prototype.SetterByBindingTypeAndVersioning=[[rn.prototype._setValue_direct,rn.prototype._setValue_direct_setNeedsUpdate,rn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_array,rn.prototype._setValue_array_setNeedsUpdate,rn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_arrayElement,rn.prototype._setValue_arrayElement_setNeedsUpdate,rn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[rn.prototype._setValue_fromArray,rn.prototype._setValue_fromArray_setNeedsUpdate,rn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);var vu=class{static{this.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}};var ko=class extends sl{constructor(e=10,t=10,i=4473924,r=8947848){i=new Te(i),r=new Te(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,h=0,p=-a;d<=t;d++,p+=o){l.push(-a,0,p,a,0,p),l.push(p,0,-a,p,0,a);let x=d===s?i:r;x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3,x.toArray(c,h),h+=3}let u=new Bt;u.setAttribute("position",new Ke(l,3)),u.setAttribute("color",new Ke(c,3));let f=new wo({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){super.dispose(),this.geometry.dispose(),this.material.dispose()}};function Ju(n,e,t,i){let r=A0(i);switch(t){case zu:return n*e;case Pl:return n*e/r.components*r.byteLength;case Il:return n*e/r.components*r.byteLength;case Rr:return n*e*2/r.components*r.byteLength;case Ll:return n*e*2/r.components*r.byteLength;case Bu:return n*e*3/r.components*r.byteLength;case Ii:return n*e*4/r.components*r.byteLength;case Dl:return n*e*4/r.components*r.byteLength;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ul:case Ol:return Math.max(n,16)*Math.max(e,8)/4;case Nl:case Fl:return Math.max(n,8)*Math.max(e,8)/2;case zl:case Bl:case kl:case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Gl:case Zo:case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case jl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Kl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case tc:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case rc:case sc:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case ac:case lc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case $o:case cc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function A0(n){switch(n){case Zn:case Nu:return{byteLength:1,components:1};case ks:case Uu:case ii:return{byteLength:2,components:1};case Cl:case Rl:return{byteLength:2,components:4};case ni:case El:case $n:return{byteLength:4,components:1};case Fu:case Ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Wd(){let n=null,e=!1,t=null,i=null;function r(s,o){i=n.requestAnimationFrame(r),t(s,o)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function N0(n){let e=new WeakMap;function t(l,c){let u=l.array,f=l.usage,d=u.byteLength,h=n.createBuffer();n.bindBuffer(c,h),n.bufferData(c,u,f),l.onUploadCallback();let p;if(u instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)p=n.HALF_FLOAT;else if(u instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)p=n.SHORT;else if(u instanceof Uint32Array)p=n.UNSIGNED_INT;else if(u instanceof Int32Array)p=n.INT;else if(u instanceof Int8Array)p=n.BYTE;else if(u instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:h,type:p,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,u){let f=c.array,d=c.updateRanges;if(n.bindBuffer(u,l),d.length===0)n.bufferSubData(u,0,f);else{d.sort(r);let h=0;for(let p=1;p<d.length;p++){let x=d[h],m=d[p];m.start<=x.start+x.count+1?x.count=Math.max(x.count,m.start+m.count-x.start):(++h,d[h]=m)}d.length=h+1;for(let p=0,x=d.length;p<x;p++){let m=d[p];n.bufferSubData(u,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l,c){return l.start-c.start}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:s,remove:o,update:a}}var U0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,F0=`#ifdef USE_ALPHAHASH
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
#endif`,O0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H0=`#ifdef USE_BATCHING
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
#endif`,W0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,X0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,q0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Z0=`#ifdef USE_IRIDESCENCE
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
#endif`,$0=`#ifdef USE_BUMPMAP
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,j0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,e1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,t1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,n1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,i1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,r1=`#define PI 3.141592653589793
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
} // validated`,s1=`vec3 transformedNormal = objectNormal;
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
#endif`,o1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,a1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,l1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,c1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u1="gl_FragColor = linearToOutputTexel( gl_FragColor );",f1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,h1=`#ifdef USE_ENVMAP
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
#endif`,d1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,p1=`#ifdef USE_ENVMAP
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
#endif`,m1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,g1=`#ifdef USE_ENVMAP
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
#endif`,x1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b1=`#ifdef USE_GRADIENTMAP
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
}`,M1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,S1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,T1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,w1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A1=`#ifdef USE_ANISOTROPY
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
#endif`,E1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,R1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,I1=`PhysicalMaterial material;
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
#endif`,L1=`uniform sampler2D dfgLUT;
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
}`,D1=`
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
#endif`,N1=`#if defined( RE_IndirectDiffuse )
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
#endif`,U1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,F1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,O1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,z1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,B1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,G1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,H1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W1=`#if defined( USE_POINTS_UV )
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
#endif`,X1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z1=`#if defined( USE_MORPHCOLORS )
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
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J1=`#ifdef USE_MORPHTARGETS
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
#endif`,j1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,K1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Q1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,og=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ag=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ug=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vg=`float getShadowMask() {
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
}`,_g=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bg=`#ifdef USE_SKINNING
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
#endif`,Mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,Tg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Eg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ng=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ug=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`uniform float backgroundBlurriness;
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
}`,zg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Hg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,jg=`#define LAMBERT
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
}`,Kg=`#define MATCAP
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
}`,Qg=`#define MATCAP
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
}`,e2=`#define NORMAL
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
}`,t2=`#define NORMAL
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
}`,n2=`#define PHONG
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
}`,i2=`#define PHONG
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
}`,r2=`#define STANDARD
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
}`,s2=`#define STANDARD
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
}`,o2=`#define TOON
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
}`,a2=`#define TOON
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
}`,l2=`uniform float size;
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
}`,c2=`uniform vec3 diffuse;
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
}`,u2=`#include <common>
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
}`,f2=`uniform vec3 color;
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
}`,h2=`uniform float rotation;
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
}`,d2=`uniform vec3 diffuse;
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
}`,At={alphahash_fragment:U0,alphahash_pars_fragment:F0,alphamap_fragment:O0,alphamap_pars_fragment:z0,alphatest_fragment:B0,alphatest_pars_fragment:G0,aomap_fragment:k0,aomap_pars_fragment:V0,batching_pars_vertex:H0,batching_vertex:W0,begin_vertex:X0,beginnormal_vertex:q0,bsdfs:Y0,iridescence_fragment:Z0,bumpmap_pars_fragment:$0,clipping_planes_fragment:J0,clipping_planes_pars_fragment:j0,clipping_planes_pars_vertex:K0,clipping_planes_vertex:Q0,color_fragment:e1,color_pars_fragment:t1,color_pars_vertex:n1,color_vertex:i1,common:r1,defaultnormal_vertex:s1,displacementmap_pars_vertex:o1,displacementmap_vertex:a1,emissivemap_fragment:l1,emissivemap_pars_fragment:c1,colorspace_fragment:u1,colorspace_pars_fragment:f1,envmap_fragment:h1,envmap_common_pars_fragment:d1,envmap_pars_fragment:p1,envmap_pars_vertex:m1,envmap_physical_pars_fragment:A1,envmap_vertex:g1,fog_vertex:x1,fog_pars_vertex:y1,fog_fragment:v1,fog_pars_fragment:_1,gradientmap_pars_fragment:b1,lightmap_pars_fragment:M1,lights_lambert_fragment:S1,lights_lambert_pars_fragment:T1,lights_pars_begin:w1,lights_toon_fragment:E1,lights_toon_pars_fragment:C1,lights_phong_fragment:R1,lights_phong_pars_fragment:P1,lights_physical_fragment:I1,lights_physical_pars_fragment:L1,lights_fragment_begin:D1,lights_fragment_maps:N1,lights_fragment_end:U1,lightprobes_pars_fragment:F1,logdepthbuf_fragment:O1,logdepthbuf_pars_fragment:z1,logdepthbuf_pars_vertex:B1,logdepthbuf_vertex:G1,map_fragment:k1,map_pars_fragment:V1,map_particle_fragment:H1,map_particle_pars_fragment:W1,metalnessmap_fragment:X1,metalnessmap_pars_fragment:q1,morphinstance_vertex:Y1,morphcolor_vertex:Z1,morphnormal_vertex:$1,morphtarget_pars_vertex:J1,morphtarget_vertex:j1,normal_fragment_begin:K1,normal_fragment_maps:Q1,normal_pars_fragment:eg,normal_pars_vertex:tg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:rg,clearcoat_normal_fragment_maps:sg,clearcoat_pars_fragment:og,iridescence_pars_fragment:ag,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:ug,project_vertex:fg,dithering_fragment:hg,dithering_pars_fragment:dg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:xg,shadowmap_vertex:yg,shadowmask_pars_fragment:vg,skinbase_vertex:_g,skinning_pars_vertex:bg,skinning_vertex:Mg,skinnormal_vertex:Sg,specularmap_fragment:Tg,specularmap_pars_fragment:wg,tonemapping_fragment:Ag,tonemapping_pars_fragment:Eg,transmission_fragment:Cg,transmission_pars_fragment:Rg,uv_pars_fragment:Pg,uv_pars_vertex:Ig,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ng,background_frag:Ug,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:zg,cube_frag:Bg,depth_vert:Gg,depth_frag:kg,distance_vert:Vg,distance_frag:Hg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:$g,meshlambert_vert:Jg,meshlambert_frag:jg,meshmatcap_vert:Kg,meshmatcap_frag:Qg,meshnormal_vert:e2,meshnormal_frag:t2,meshphong_vert:n2,meshphong_frag:i2,meshphysical_vert:r2,meshphysical_frag:s2,meshtoon_vert:o2,meshtoon_frag:a2,points_vert:l2,points_frag:c2,shadow_vert:u2,shadow_frag:f2,sprite_vert:h2,sprite_frag:d2},Ko=class extends gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ao(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mt(5,5,5),s=new Xn({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:jr});s.uniforms.tEquirect.value=t;let o=new We(r,s),a=t.minFilter;return t.minFilter===es&&(t.minFilter=Hn),new zs(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new zs(1,10,null),this._boxMesh=new We(new mt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===or||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Td(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pc(n,e,t){return new Ko(n,{minFilter:es,generateMipmaps:e,type:ii,colorSpace:Vr,depthBuffer:t})}function qs(n,e,t){return new Xn({name:n,uniforms:e,vertexShader:At.cube_vert,fragmentShader:t,side:yn,blending:jr,depthTest:!1,depthWrite:!1})}function Sd(n){return qs(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Td(n){return qs(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var p2=256,wd=256,m2=512,Qu=class{constructor(e){this._cubeMapGenerator=new dc(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let r=t*9-1,s=(r<0?Math.max(r+1,0):Math.pow(2,r))/64,o=Math.min(Math.max(uc(6/s),16),p2),a=Math.min(2*o,wd),l=2/a,c=2/o,u=Math.max(Math.sqrt(Math.max(s*s-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==o&&(i.dispose(),i=null),i===null&&(i=pc(o,!1,!1),i.texture.minFilter=Hn);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=g2());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(u*u),d.level.value=Math.log2(f.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,r=e.mapping===or||e.mapping===Cr?t[0].width||t[0].image.width:t.width/8,s=Math.min(Math.max(uc(r),wd),m2);return this._sourceTarget!==null&&this._sourceTarget.width!==s&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pc(s,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function g2(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ve={common:{diffuse:{value:new Te(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Te(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Te(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new Te(16777215)},opacity:{value:1},center:{value:new ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},$i={basic:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:At.meshbasic_vert,fragmentShader:At.meshbasic_frag},lambert:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},envMapIntensity:{value:1}}]),vertexShader:At.meshlambert_vert,fragmentShader:At.meshlambert_frag},phong:{uniforms:Bn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},specular:{value:new Te(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:At.meshphong_vert,fragmentShader:At.meshphong_frag},standard:{uniforms:Bn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag},toon:{uniforms:Bn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new Te(0)}}]),vertexShader:At.meshtoon_vert,fragmentShader:At.meshtoon_frag},matcap:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:At.meshmatcap_vert,fragmentShader:At.meshmatcap_frag},points:{uniforms:Bn([Ve.points,Ve.fog]),vertexShader:At.points_vert,fragmentShader:At.points_frag},dashed:{uniforms:Bn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:At.linedashed_vert,fragmentShader:At.linedashed_frag},depth:{uniforms:Bn([Ve.common,Ve.displacementmap]),vertexShader:At.depth_vert,fragmentShader:At.depth_frag},normal:{uniforms:Bn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:At.meshnormal_vert,fragmentShader:At.meshnormal_frag},sprite:{uniforms:Bn([Ve.sprite,Ve.fog]),vertexShader:At.sprite_vert,fragmentShader:At.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:At.background_vert,fragmentShader:At.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:At.backgroundCube_vert,fragmentShader:At.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:At.cube_vert,fragmentShader:At.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:At.equirect_vert,fragmentShader:At.equirect_frag},distance:{uniforms:Bn([Ve.common,Ve.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:At.distance_vert,fragmentShader:At.distance_frag},shadow:{uniforms:Bn([Ve.lights,Ve.fog,{color:{value:new Te(0)},opacity:{value:1}}]),vertexShader:At.shadow_vert,fragmentShader:At.shadow_frag}};$i.physical={uniforms:Bn([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new Te(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new Te(0)},specularColor:{value:new Te(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:At.meshphysical_vert,fragmentShader:At.meshphysical_frag};var fc={r:0,b:0,g:0},x2=new Pt,Xd=new pt;Xd.set(-1,0,0,0,1,0,0,0,1);function y2(n,e,t,i,r,s){let o=new Te(0),a=r===!0?0:1,l,c,u=null,f=0,d=null,h=new WeakMap,p=null;function x(S){let _=S.isScene===!0?S.background:null;if(_&&_.isTexture){let y=_.mapping;(y===or||y===Cr||y===Vo||y===Ho)&&S.backgroundBlurriness>0&&_.isPMREMTexture===!1?_=m(S):_=e.get(_)}return _}function m(S){let _=S.background,y=h.get(S);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},h.set(S,y));let M=S.backgroundBlurriness;if(y.texture!==_||y.version!==_.pmremVersion||y.blurriness!==M){let R=_.image;if(!(R&&(_.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;p===null&&(p=new Qu(n)),y.renderTarget=p.fromTexture(_,M,y.renderTarget),y.texture!==_&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),_.addEventListener("dispose",y.onTextureDispose),y.texture=_),y.version=_.pmremVersion,y.blurriness=M}return y.renderTarget.texture}function g(S){let _=!1,y=x(S);y===null?T(o,a):y&&y.isColor&&(T(y,1),_=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?t.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||_)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(S,_){let y=x(_);y&&y.isCubeTexture?(c===void 0&&(c=new We(new mt(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:ns($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(_.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Xt,(u!==y||f!==y.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new We(new Tt(2,2),new Xn({name:"BackgroundMaterial",uniforms:ns($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=Dt.getTransfer(y.colorSpace)!==Xt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function T(S,_){S.getRGB(fc,Yu(n)),t.buffers.color.setClear(fc.r,fc.g,fc.b,_,s)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),h=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),a=_,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(S){a=S,T(o,a)},render:g,addToRenderList:v,dispose:b}}function v2(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,I,C,N,L){let U=!1,O=f(w,N,C,I);s!==O&&(s=O,c(s.object)),U=h(w,N,C,L),U&&p(w,N,C,L),L!==null&&e.update(L,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,b(w,I,C,N),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function f(w,I,C,N){let L=N.wireframe===!0,U=i[I.id];U===void 0&&(U={},i[I.id]=U);let O=w.isInstancedMesh===!0?w.id:0,V=U[O];V===void 0&&(V={},U[O]=V);let k=V[C.id];k===void 0&&(k={},V[C.id]=k);let X=k[L];return X===void 0&&(X=d(l()),k[L]=X),X}function d(w){let I=[],C=[],N=[];for(let L=0;L<t;L++)I[L]=0,C[L]=0,N[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:C,attributeDivisors:N,object:w,attributes:{},index:null}}function h(w,I,C,N){let L=s.attributes,U=I.attributes,O=0,V=C.getAttributes();for(let k in V)if(V[k].location>=0){let te=L[k],xe=U[k];if(xe===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(xe=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(xe=w.instanceColor)),te===void 0||te.attribute!==xe||xe&&te.data!==xe.data)return!0;O++}return s.attributesNum!==O||s.index!==N}function p(w,I,C,N){let L={},U=I.attributes,O=0,V=C.getAttributes();for(let k in V)if(V[k].location>=0){let te=U[k];te===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(te=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(te=w.instanceColor));let xe={};xe.attribute=te,te&&te.data&&(xe.data=te.data),L[k]=xe,O++}s.attributes=L,s.attributesNum=O,s.index=N}function x(){let w=s.newAttributes;for(let I=0,C=w.length;I<C;I++)w[I]=0}function m(w){g(w,0)}function g(w,I){let C=s.newAttributes,N=s.enabledAttributes,L=s.attributeDivisors;C[w]=1,N[w]===0&&(n.enableVertexAttribArray(w),N[w]=1),L[w]!==I&&(n.vertexAttribDivisor(w,I),L[w]=I)}function v(){let w=s.newAttributes,I=s.enabledAttributes;for(let C=0,N=I.length;C<N;C++)I[C]!==w[C]&&(n.disableVertexAttribArray(C),I[C]=0)}function T(w,I,C,N,L,U,O){O===!0?n.vertexAttribIPointer(w,I,C,L,U):n.vertexAttribPointer(w,I,C,N,L,U)}function b(w,I,C,N){x();let L=N.attributes,U=C.getAttributes(),O=I.defaultAttributeValues;for(let V in U){let k=U[V];if(k.location>=0){let X=L[V];if(X===void 0&&(V==="instanceMatrix"&&w.instanceMatrix&&(X=w.instanceMatrix),V==="instanceColor"&&w.instanceColor&&(X=w.instanceColor)),X!==void 0){let te=X.normalized,xe=X.itemSize,Ee=e.get(X);if(Ee===void 0)continue;let K=Ee.buffer,de=Ee.type,Ue=Ee.bytesPerElement,Re=de===n.INT||de===n.UNSIGNED_INT||X.gpuType===El;if(X.isInterleavedBufferAttribute){let me=X.data,Q=me.isInterleavedBuffer===!0?me.stride:me.itemSize,ye=X.offset;if(me.isInstancedInterleavedBuffer||me.isInstancedBufferAttribute){for(let le=0;le<k.locationSize;le++)g(k.location+le,me.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let le=0;le<k.locationSize;le++)m(k.location+le);n.bindBuffer(n.ARRAY_BUFFER,K);for(let le=0;le<k.locationSize;le++)T(k.location+le,xe/k.locationSize,de,te,Q*Ue,(ye+xe/k.locationSize*le)*Ue,Re)}else{if(X.isInstancedBufferAttribute){for(let me=0;me<k.locationSize;me++)g(k.location+me,X.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let me=0;me<k.locationSize;me++)m(k.location+me);n.bindBuffer(n.ARRAY_BUFFER,K);for(let me=0;me<k.locationSize;me++)T(k.location+me,xe/k.locationSize,de,te,xe*Ue,xe/k.locationSize*me*Ue,Re)}}else if(O!==void 0){let te=O[V];if(te!==void 0)switch(te.length){case 2:n.vertexAttrib2fv(k.location,te);break;case 3:n.vertexAttrib3fv(k.location,te);break;case 4:n.vertexAttrib4fv(k.location,te);break;default:n.vertexAttrib1fv(k.location,te)}}}}v()}function S(){R();for(let w in i){let I=i[w];for(let C in I){let N=I[C];for(let L in N){let U=N[L];for(let O in U)u(U[O].object),delete U[O];delete N[L]}}delete i[w]}}function _(w){if(i[w.id]===void 0)return;let I=i[w.id];for(let C in I){let N=I[C];for(let L in N){let U=N[L];for(let O in U)u(U[O].object),delete U[O];delete N[L]}}delete i[w.id]}function y(w){for(let I in i){let C=i[I];for(let N in C){let L=C[N];if(L[w.id]===void 0)continue;let U=L[w.id];for(let O in U)u(U[O].object),delete U[O];delete L[w.id]}}}function M(w){for(let I in i){let C=i[I],N=w.isInstancedMesh===!0?w.id:0,L=C[N];if(L!==void 0){for(let U in L){let O=L[U];for(let V in O)u(O[V].object),delete O[V];delete L[U]}delete C[N],Object.keys(C).length===0&&delete i[I]}}}function R(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:A,dispose:S,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function _2(n,e,t){let i;function r(l){i=l}function s(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let d=0;for(let h=0;h<u;h++)d+=c[h];t.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function b2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let y=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(y){return!(y!==Ii&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(y){let M=y===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==Zn&&y!==$n&&!M&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(lt("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),T=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),_=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:h,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:b,maxSamples:S,samples:_}}function M2(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ci,a=new pt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let p=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,g=n.get(f);if(!r||p===null||p.length===0||s&&!m)s?u(null):c();else{let v=s?0:i,T=v*4,b=g.clippingState||null;l.value=b,b=u(p,d,T,h);for(let S=0;S!==T;++S)b[S]=t[S];g.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,p){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,p!==!0||m===null){let g=h+x*4,v=d.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<g)&&(m=new Float32Array(g));for(let T=0,b=h;T!==x;++T,b+=4)o.copy(f[T]).applyMatrix4(v,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}var Ad=256,S2=3,T2=20,qd=256,Yd=16,w2=3,A2=new F,E2=new Te,Xs=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new dc(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=A2}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(E2));let m=new zs(i,r,u);return m.position.copy(a),m.update(l,e),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=h,l.autoClearStencil=p,e.background=x,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ad,uc(e))}_fromTexture(e,t){e.mapping===or||e.mapping===Cr?this._setSize(e.image.length===0?Ad:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=pc(e,!1,!1),i=Math.log2(e)-S2;for(let r=0;r<=i;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=pc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=C2(),this._integrationMaterial=R2());let t=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Yd);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-w2)s.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(qd*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=P2());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._cubeMapGenerator.render(e,0,i),r.envMap.value=e.texture,this._cubeMapGenerator.render(s,0,i)}};function C2(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qd}u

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
	`)}function R2(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yd}},`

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
	`)}function P2(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${T2}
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
	`)}function I2(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,h=!1){return d==null?null:h?o(d):s(d)}function s(d){if(d&&d.isTexture){let h=d.mapping;if(h===Vo||h===Ho)if(e.has(d)){let p=e.get(d).texture;return a(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let x=new Ko(p.height);return x.fromEquirectangularTexture(n,d),e.set(d,x),d.addEventListener("dispose",c),a(x.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let h=d.mapping,p=h===Vo||h===Ho,x=h===or||h===Cr;if(p||x){let m=t.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Xs(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{let v=d.image;return p&&v&&v.height>0||x&&v&&l(v)?(i===null&&(i=new Xs(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function a(d,h){return h===Vo?d.mapping=or:h===Ho&&(d.mapping=Cr),d}function l(d){let h=0,p=6;for(let x=0;x<p;x++)d[x]!==void 0&&h++;return h===p}function c(d){let h=d.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(d){let h=d.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function f(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:f}}function L2(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&di("WebGLRenderer: "+i+" extension not supported."),r}}}function D2(n,e,t,i){let r={},s=new WeakMap,o=new FinalizationRegistry(p=>delete r[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete r[p.id],o.unregister(p);let x=s.get(p);x&&(e.remove(x),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,x){return r[x.id]!==void 0||(x.addEventListener("dispose",a),r[x.id]=new WeakRef(x),o.register(x,x.id,x),t.memory.geometries++),x}function u(p){let x=p.attributes;for(let m in x)e.update(x[m],n.ARRAY_BUFFER)}function f(p){let x=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let v=x!==null?x.count:m.count-1,T=m.count>=65535?Wr:Hr,b=new T(Math.ceil(v/3)*6,1),S=b.array;if(x!==null){let y=x.array;g=x.version;for(let M=0,R=0;M<v;M+=3){let A=y[M+0],w=y[M+1],I=y[M+2];S[R++]=A,S[R++]=w,S[R++]=w,S[R++]=I,S[R++]=I,S[R++]=A}}else{g=m.version;for(let y=0,M=0;y<v;y+=3){let R=y+0,A=y+1,w=y+2;S[M++]=R,S[M++]=A,S[M++]=A,S[M++]=w,S[M++]=w,S[M++]=R}}b.version=g;let _=s.get(p);_&&e.remove(_),s.set(p,b)}function d(p){let x=s.get(p);if(x){let m=p.index;m!==null&&x.version<m.version&&f(p)}else f(p);return s.get(p)}function h(){for(let p in r){let x=r[p].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:d,dispose:h}}function N2(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,d){n.drawElements(i,d,s,f*o),t.update(d,i,1)}function c(f,d,h){h!==0&&(n.drawElementsInstanced(i,d,s,f*o,h),t.update(d,i,h))}function u(f,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,f,0,h);let x=0;for(let m=0;m<h;m++)x+=d[m];t.update(x,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function U2(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function F2(n,e,t){let i=new WeakMap,r=new Kt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let R=function(){y.dispose(),i.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],T=0;h===!0&&(T=1),p===!0&&(T=2),x===!0&&(T=3);let b=a.attributes.position.count*T,S=1;b>e.maxTextureSize&&(S=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let _=new Float32Array(b*S*4*f),y=new bo(_,b,S,f);y.type=$n,y.needsUpdate=!0;let M=T*4;for(let A=0;A<f;A++){let w=m[A],I=g[A],C=v[A],N=b*S*4*A;for(let L=0;L<w.count;L++){let U=L*M;h===!0&&(r.fromBufferAttribute(w,L),_[N+U+0]=r.x,_[N+U+1]=r.y,_[N+U+2]=r.z,_[N+U+3]=0),p===!0&&(r.fromBufferAttribute(I,L),_[N+U+4]=r.x,_[N+U+5]=r.y,_[N+U+6]=r.z,_[N+U+7]=0),x===!0&&(r.fromBufferAttribute(C,L),_[N+U+8]=r.x,_[N+U+9]=r.y,_[N+U+10]=r.z,_[N+U+11]=C.itemSize===4?r.w:1)}}d={count:f,texture:y,size:new ae(b,S)},i.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<c.length;x++)h+=c[x];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function O2(n,e,t,i,r){let s=new WeakMap;function o(c){let u=r.render.frame,f=c.geometry,d=e.get(c,f);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==u&&(h.update(),s.set(h,u))}return d}function a(){s=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}var z2={[wu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[Cu]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Iu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function B2(n,e,t,i,r,s){let o=new gn(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Bt;u.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let f=new fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new We(u,f),h=new $r(-1,1,1,-1,0,1),p=null,x=null,m=!1,g,v=null,T=[],b=!1,S=performance.now();this.setSize=function(_,y){o.setSize(_,y),a!==null&&a.setSize(_,y),l!==null&&l.setSize(_,y);for(let M=0;M<T.length;M++){let R=T[M];R.setSize&&R.setSize(_,y)}},this.setEffects=function(_){T=_,b=T.length>0&&T[0].isRenderPass===!0;let y=o.width,M=o.height;T.length>0&&a===null&&(a=new gn(y,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new gn(y,M,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let R=r===!0&&T.some(A=>A.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Pi(y,M),s===!0&&(c.format=Yi,c.type=ts)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let A=0;A<T.length;A++){let w=T[A];w.setSize&&w.setSize(y,M),R&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(_,y){if(m||_.toneMapping===yi&&T.length===0)return!1;if(v=y,y!==null){let M=y.width,R=y.height;(o.width!==M||o.height!==R)&&this.setSize(M,R)}return b===!1&&_.setRenderTarget(o),g=_.toneMapping,_.toneMapping=yi,!0},this.hasRenderPass=function(){return b},this.end=function(_){_.toneMapping=g,m=!0;let y=performance.now(),M=(y-S)/1e3;S=y;let R=o,A=a;for(let w=0;w<T.length;w++){let I=T[w];I.enabled!==!1&&(I.render(_,A,R,M),I.needsSwap!==!1&&(R=A,A=A===a?l:a))}if(p!==_.outputColorSpace||x!==_.toneMapping){p=_.outputColorSpace,x=_.toneMapping,f.defines={},Dt.getTransfer(p)===Xt&&(f.defines.SRGB_TRANSFER="");let w=z2[x];w&&(f.defines[w]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=R.texture,_.setRenderTarget(v),_.render(d,h),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),f.dispose()}}var Zd=new Wn,$d=new Pi(1,1),Jd=new Eo(1),jd=new bo,Kd=new el,Qd=new Ao,Ed=[],Cd=[],Rd=new Float32Array(16),Pd=new Float32Array(9),Id=new Float32Array(4);function Ys(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=Ed[r];if(s===void 0&&(s=new Float32Array(r),Ed[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function wn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function gc(n,e){let t=Cd[e];t===void 0&&(t=new Int32Array(e),Cd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function G2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function k2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2fv(this.addr,e),wn(t,e)}}function V2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tn(t,e))return;n.uniform3fv(this.addr,e),wn(t,e)}}function H2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4fv(this.addr,e),wn(t,e)}}function W2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,i))return;Id.set(i),n.uniformMatrix2fv(this.addr,!1,Id),wn(t,i)}}function X2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,i))return;Pd.set(i),n.uniformMatrix3fv(this.addr,!1,Pd),wn(t,i)}}function q2(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),wn(t,e)}else{if(Tn(t,i))return;Rd.set(i),n.uniformMatrix4fv(this.addr,!1,Rd),wn(t,i)}}function Y2(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Z2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2iv(this.addr,e),wn(t,e)}}function $2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3iv(this.addr,e),wn(t,e)}}function J2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4iv(this.addr,e),wn(t,e)}}function j2(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tn(t,e))return;n.uniform2uiv(this.addr,e),wn(t,e)}}function Q2(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tn(t,e))return;n.uniform3uiv(this.addr,e),wn(t,e)}}function ex(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tn(t,e))return;n.uniform4uiv(this.addr,e),wn(t,e)}}function xc(n){return n.version===0&&(n.compareFunction=Vu,n.needsUpdate=!0),n}function tx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=xc($d):s=Zd,t.setTexture2D(e||s,r)}function nx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Kd,r)}function ix(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=xc(Jd):s=Qd,t.setTextureCube(e||s,r)}function rx(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jd,r)}function sx(n){switch(n){case 5126:return G2;case 35664:return k2;case 35665:return V2;case 35666:return H2;case 35674:return W2;case 35675:return X2;case 35676:return q2;case 5124:case 35670:return Y2;case 35667:case 35671:return Z2;case 35668:case 35672:return $2;case 35669:case 35673:return J2;case 5125:return j2;case 36294:return K2;case 36295:return Q2;case 36296:return ex;case 35678:case 36198:case 36298:case 36306:case 35682:return tx;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return ix;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(n,e){n.uniform1fv(this.addr,e)}function ax(n,e){let t=Ys(e,this.size,2);n.uniform2fv(this.addr,t)}function lx(n,e){let t=Ys(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){let t=Ys(e,this.size,4);n.uniform4fv(this.addr,t)}function ux(n,e){let t=Ys(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fx(n,e){let t=Ys(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function hx(n,e){let t=Ys(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function dx(n,e){n.uniform1iv(this.addr,e)}function px(n,e){n.uniform2iv(this.addr,e)}function mx(n,e){n.uniform3iv(this.addr,e)}function gx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function yx(n,e){n.uniform2uiv(this.addr,e)}function vx(n,e){n.uniform3uiv(this.addr,e)}function _x(n,e){n.uniform4uiv(this.addr,e)}function bx(n,e,t){let i=this.cache,r=e.length,s=gc(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));let o;this.type===n.SAMPLER_2D_SHADOW?o=xc($d):o=Zd;for(let a=0;a!==r;++a)t.setTexture2D(e[a]||o,s[a])}function Mx(n,e,t){let i=this.cache,r=e.length,s=gc(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Kd,s[o])}function Sx(n,e,t){let i=this.cache,r=e.length,s=gc(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xc(Jd):o=Qd;for(let a=0;a!==r;++a)t.setTextureCube(e[a]||o,s[a])}function Tx(n,e,t){let i=this.cache,r=e.length,s=gc(t,r);Tn(i,s)||(n.uniform1iv(this.addr,s),wn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||jd,s[o])}function wx(n){switch(n){case 5126:return ox;case 35664:return ax;case 35665:return lx;case 35666:return cx;case 35674:return ux;case 35675:return fx;case 35676:return hx;case 5124:case 35670:return dx;case 35667:case 35671:return px;case 35668:case 35672:return mx;case 35669:case 35673:return gx;case 5125:return xx;case 36294:return yx;case 36295:return vx;case 36296:return _x;case 35678:case 36198:case 36298:case 36306:case 35682:return bx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Tx}}var ef=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},tf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=wx(t.type)}},nf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},ju=/(\w+)(\])?(\[|\.)?/g;function Ld(n,e){n.seq.push(e),n.map[e.id]=e}function Ax(n,e,t){let i=n.name,r=i.length;for(ju.lastIndex=0;;){let s=ju.exec(i),o=ju.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){Ld(t,c===void 0?new ef(a,n,e):new tf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new nf(a),Ld(t,f)),t=f}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);Ax(a,l,this)}let r=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Dd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Ex=37297,Cx=0;function Rx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Nd=new pt;function Px(n){Dt._getMatrix(Nd,Dt.workingColorSpace,n);let e=`mat3( ${Nd.elements.map(t=>t.toFixed(4))} )`;switch(Dt.getTransfer(n)){case vo:return[e,"LinearTransferOETF"];case Xt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ud(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Rx(n.getShaderSource(e),a)}else return s}function Ix(n,e){let t=Px(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Lx={[wu]:"Linear",[Au]:"Reinhard",[Eu]:"Cineon",[Cu]:"ACESFilmic",[Pu]:"AgX",[Iu]:"Neutral",[Ru]:"Custom"};function Dx(n,e){let t=Lx[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var hc=new F;function Nx(){Dt.getLuminanceCoefficients(hc);let n=hc.x.toFixed(4),e=hc.y.toFixed(4),t=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jo).join(`
`)}function Fx(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Ox(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function jo(n){return n!==""}function Fd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Od(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function rf(n){return n.replace(zx,Bx)}function Bx(n,e){let t=At[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return rf(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zd(n){return n.replace(Gx,kx)}function kx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bd(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[Jr]:"SHADOWMAP_TYPE_PCF",[Bs]:"SHADOWMAP_TYPE_VSM"};function Hx(n){return Vx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Wx={[Cr]:"ENVMAP_MODE_REFRACTION"};function Xx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Wx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qx={[wl]:"ENVMAP_BLENDING_MULTIPLY",[Qh]:"ENVMAP_BLENDING_MIX",[ed]:"ENVMAP_BLENDING_ADD"};function Yx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":qx[n.combine]||"ENVMAP_BLENDING_NONE"}function Zx(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Xx(t),f=Yx(t),d=Ux(t),h=Fx(s),p=r.createProgram(),x,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(jo).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(jo).join(`
`),m.length>0&&(m+=`
`)):(x=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jo).join(`
`),m=[Bd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?At.tonemapping_pars_fragment:"",t.toneMapping!==yi?Dx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",At.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Nx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jo).join(`
`)),o=rf(o),o=Fd(o,t),o=Od(o,t),a=rf(a),a=Fd(a,t),a=Od(a,t),o=zd(o),a=zd(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",t.glslVersion===Hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=g+x+o,T=g+m+a,b=Dd(r,r.VERTEX_SHADER,v),S=Dd(r,r.FRAGMENT_SHADER,T);r.attachShader(p,b),r.attachShader(p,S),t.index0AttributeName!==void 0?r.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(p,0,"position"),r.linkProgram(p);function _(A){if(n.debug.checkShaderErrors){let w=r.getProgramInfoLog(p)||"",I=r.getShaderInfoLog(b)||"",C=r.getShaderInfoLog(S)||"",N=w.trim(),L=I.trim(),U=C.trim(),O=!0,V=!0;if(r.getProgramParameter(p,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,p,b,S);else{let k=Ud(r,b,"vertex"),X=Ud(r,S,"fragment");ut("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(p,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+N+`
`+k+`
`+X)}else N!==""?lt("WebGLProgram: Program Info Log:",N):(L===""||U==="")&&(V=!1);V&&(A.diagnostics={runnable:O,programLog:N,vertexShader:{log:L,prefix:x},fragmentShader:{log:U,prefix:m}})}r.deleteShader(b),r.deleteShader(S),y=new Ws(r,p),M=Ox(r,p)}let y;this.getUniforms=function(){return y===void 0&&_(this),y};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(p,Ex)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=b,this.fragmentShader=S,this}var $x=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new of(e),t.set(e,i)),i}},of=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Jx(n){return n===Rr||n===Zo||n===$o}function jx(n,e,t,i,r,s){let o=new Mo,a=new sf,l=new Set,c=[],u=new Map,f=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,M,R,A,w,I){let C=A.fog,N=w.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?A.environment:null,U=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,O=e.get(y.envMap||L,U),V=d[y.type],k=i.precision;y.precision!==null&&(k=i.getMaxPrecision(y.precision),k!==y.precision&&lt("WebGLProgram.getParameters:",y.precision,"not supported, using",k,"instead."));let X=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,te=X!==void 0?X.length:0,xe=0;N.morphAttributes.position!==void 0&&(xe=1),N.morphAttributes.normal!==void 0&&(xe=2),N.morphAttributes.color!==void 0&&(xe=3);let Ee,K,de,Ue;if(V){let ke=$i[V];Ee=ke.vertexShader,K=ke.fragmentShader}else{Ee=y.vertexShader,K=y.fragmentShader;let ke=a.getVertexShaderStage(y),Mt=a.getFragmentShaderStage(y);a.update(y,ke,Mt),de=ke.id,Ue=Mt.id}let Re=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),Q=w.isInstancedMesh===!0,ye=w.isBatchedMesh===!0,le=!!y.map,Se=!!y.matcap,Be=!!O,re=Be&&O.isPMREMTexture===!0,ve=!!y.aoMap,ge=!!y.lightMap,De=!!y.bumpMap&&y.wireframe===!1,_e=!!y.normalMap,tt=!!y.displacementMap,Xe=!!y.emissiveMap,st=!!y.metalnessMap,xt=!!y.roughnessMap,Et=y.anisotropy>0,Z=y.clearcoat>0,fn=y.diffuseRoughness>0,vt=y.dispersion>0,kt=y.retroreflectivity>0,Ie=y.iridescence>0,tn=y.sheen>0,it=y.transmission>0,ct=Et&&!!y.anisotropyMap,B=Z&&!!y.clearcoatMap,E=Z&&!!y.clearcoatNormalMap,G=Z&&!!y.clearcoatRoughnessMap,J=fn&&!!y.diffuseRoughnessMap,j=Ie&&!!y.iridescenceMap,ce=Ie&&!!y.iridescenceThicknessMap,he=tn&&!!y.sheenColorMap,ne=tn&&!!y.sheenRoughnessMap,oe=!!y.specularMap,Ne=!!y.specularColorMap,$e=!!y.specularIntensityMap,q=it&&!!y.transmissionMap,ue=it&&!!y.thicknessMap,be=!!y.gradientMap,Pe=!!y.alphaMap,ze=y.alphaTest>0,Ge=!!y.alphaHash,ft=!!y.extensions,Me=yi;y.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(Me=n.toneMapping);let _t=re?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,et={shaderID:V,shaderType:y.type,shaderName:y.name,vertexShader:Ee,fragmentShader:K,defines:y.defines,customVertexShaderID:de,customFragmentShaderID:Ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:k,batching:ye,batchingColor:ye&&w._colorsTexture!==null,instancing:Q,instancingColor:Q&&w.instanceColor!==null,instancingMorph:Q&&w.morphTexture!==null,outputColorSpace:Re===null?n.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Dt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:le,matcap:Se,envMap:Be,envMapMode:Be&&O.mapping,envMapPMREM:re,envMapMaxLod:re?_t.length-1:null,envMapSize:re?_t[0].width:null,aoMap:ve,lightMap:ge,bumpMap:De,normalMap:_e,displacementMap:tt,emissiveMap:Xe,normalMapObjectSpace:_e&&y.normalMapType===id,normalMapTangentSpace:_e&&y.normalMapType===Vs,packedNormalMap:_e&&y.normalMapType===Vs&&Jx(y.normalMap.format),metalnessMap:st,roughnessMap:xt,anisotropy:Et,anisotropyMap:ct,clearcoat:Z,clearcoatMap:B,clearcoatNormalMap:E,clearcoatRoughnessMap:G,diffuseRoughness:fn,diffuseRoughnessMap:J,dispersion:vt,retroreflection:kt,iridescence:Ie,iridescenceMap:j,iridescenceThicknessMap:ce,sheen:tn,sheenColorMap:he,sheenRoughnessMap:ne,specularMap:oe,specularColorMap:Ne,specularIntensityMap:$e,transmission:it,transmissionMap:q,thicknessMap:ue,gradientMap:be,opaque:y.transparent===!1&&y.blending===Gs&&y.alphaToCoverage===!1,alphaMap:Pe,alphaTest:ze,alphaHash:Ge,combine:y.combine,mapUv:le&&h(y.map.channel),aoMapUv:ve&&h(y.aoMap.channel),lightMapUv:ge&&h(y.lightMap.channel),bumpMapUv:De&&h(y.bumpMap.channel),normalMapUv:_e&&h(y.normalMap.channel),displacementMapUv:tt&&h(y.displacementMap.channel),emissiveMapUv:Xe&&h(y.emissiveMap.channel),metalnessMapUv:st&&h(y.metalnessMap.channel),roughnessMapUv:xt&&h(y.roughnessMap.channel),anisotropyMapUv:ct&&h(y.anisotropyMap.channel),clearcoatMapUv:B&&h(y.clearcoatMap.channel),clearcoatNormalMapUv:E&&h(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&h(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:J&&h(y.diffuseRoughnessMap.channel),iridescenceMapUv:j&&h(y.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&h(y.iridescenceThicknessMap.channel),sheenColorMapUv:he&&h(y.sheenColorMap.channel),sheenRoughnessMapUv:ne&&h(y.sheenRoughnessMap.channel),specularMapUv:oe&&h(y.specularMap.channel),specularColorMapUv:Ne&&h(y.specularColorMap.channel),specularIntensityMapUv:$e&&h(y.specularIntensityMap.channel),transmissionMapUv:q&&h(y.transmissionMap.channel),thicknessMapUv:ue&&h(y.thicknessMap.channel),alphaMapUv:Pe&&h(y.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(_e||Et),vertexNormals:!!N.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!N.attributes.uv&&(le||Pe),fog:!!C,useFog:y.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||N.attributes.normal===void 0&&_e===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:w.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:xe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ke=>ke.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:Me,decodeVideoTexture:le&&y.map.isVideoTexture===!0&&Dt.getTransfer(y.map.colorSpace)===Xt,decodeVideoTextureEmissive:Xe&&y.emissiveMap.isVideoTexture===!0&&Dt.getTransfer(y.emissiveMap.colorSpace)===Xt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===wt,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ft&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ft&&y.extensions.multiDraw===!0||ye)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return et.vertexUv1s=l.has(1),et.vertexUv2s=l.has(2),et.vertexUv3s=l.has(3),l.clear(),et}function x(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let R in y.defines)M.push(R),M.push(y.defines[R]);return y.isRawShaderMaterial===!1&&(m(M,y),g(M,y)),M.push(y.customProgramCacheKey),M.join()}function m(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),y.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),y.push(o.mask)}function v(y){let M=d[y.type],R;if(M){let A=$i[M];R=_d.clone(A.uniforms)}else R=y.uniforms;return R}function T(y,M){let R=u.get(M);return R!==void 0?++R.usedTimes:(R=new Zx(n,M,y,r),c.push(R),u.set(M,R)),R}function b(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),u.delete(y.cacheKey),y.destroy()}}function S(y){a.remove(y)}function _(){a.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:v,acquireProgram:T,releaseProgram:b,releaseShaderCache:S,programs:c,dispose:_}}function Kx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Qx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Gd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function kd(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(d){let h=0;return d.isInstancedMesh&&(h+=2),d.isSkinnedMesh&&(h+=1),h}function a(d,h,p,x,m,g){let v=n[e];return v===void 0?(v={id:d.id,object:d,geometry:h,material:p,materialVariant:o(d),groupOrder:x,renderOrder:d.renderOrder,z:m,group:g},n[e]=v):(v.id=d.id,v.object=d,v.geometry=h,v.material=p,v.materialVariant=o(d),v.groupOrder=x,v.renderOrder=d.renderOrder,v.z=m,v.group=g),e++,v}function l(d,h,p,x,m,g,v){v.reversedDepth===!0&&(m=-m);let T=a(d,h,p,x,m,g);p.transmission>0?i.push(T):p.transparent===!0?r.push(T):t.push(T)}function c(d,h,p,x,m,g){let v=a(d,h,p,x,m,g);p.transmission>0?i.unshift(v):p.transparent===!0?r.unshift(v):t.unshift(v)}function u(d,h){t.length>1&&t.sort(d||Qx),i.length>1&&i.sort(h||Gd),r.length>1&&r.sort(h||Gd)}function f(){for(let d=e,h=n.length;d<h;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:f,sort:u}}function ey(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new kd,n.set(i,[o])):r>=s.length?(o=new kd,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function ty(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Te};break;case"SpotLight":t={position:new F,direction:new F,color:new Te,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Te,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Te,groundColor:new Te};break;case"RectAreaLight":t={color:new Te,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function ny(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var iy=0;function ry(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function sy(n){let e=new ty,t=ny(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},r=new F,s=new Pt,o=new Pt;function a(c){let u=0,f=0,d=0,h=0,p=0,x=0,m=0,g=0,v=0,T=0,b=0,S=0,_=0,y=0,M=0,R=0;c.sort(ry);for(let w=0,I=c.length;w<I;w++){let C=c[w],N=C.color,L=C.intensity,U=C.distance,O=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Rr?O=C.shadow.map.texture:O=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)u+=N.r*L,f+=N.g*L,d+=N.b*L;else if(C.isSunLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[p]=X,i.sunShadowMap[p]=O;let te=k.getViewportCount();for(let xe=0;xe<te;xe++)i.sunShadowMatrix[x+xe]=k.getMatrix(xe),i.sunShadowCascade[x+xe]=k._cascadeData[xe];x+=te,p++}i.sun[h]=V,h++}else if(C.isDirectionalLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.directionalShadow[m]=X,i.directionalShadowMap[m]=O,i.directionalShadowMatrix[m]=C.shadow.matrix,S++}i.directional[m]=V,m++}else if(C.isSpotLight){let V=e.get(C);V.position.setFromMatrixPosition(C.matrixWorld),V.color.copy(N).multiplyScalar(L),V.distance=U,V.coneCos=Math.cos(C.angle),V.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),V.decay=C.decay,i.spot[v]=V;let k=C.shadow;if(C.map&&(i.spotLightMap[M]=C.map,M++,k.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[v]=k.matrix,C.castShadow){let X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,i.spotShadow[v]=X,i.spotShadowMap[v]=O,y++}v++}else if(C.isRectAreaLight){let V=e.get(C);V.color.copy(N).multiplyScalar(L),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),i.rectArea[T]=V,T++}else if(C.isPointLight){let V=e.get(C);if(V.color.copy(C.color).multiplyScalar(C.intensity),V.distance=C.distance,V.decay=C.decay,C.castShadow){let k=C.shadow,X=t.get(C);X.shadowIntensity=k.intensity,X.shadowBias=k.bias,X.shadowNormalBias=k.normalBias,X.shadowRadius=k.radius,X.shadowMapSize=k.mapSize,X.shadowCameraNear=k.camera.near,X.shadowCameraFar=k.camera.far,i.pointShadow[g]=X,i.pointShadowMap[g]=O,i.pointShadowMatrix[g]=C.shadow.matrix,_++}i.point[g]=V,g++}else if(C.isHemisphereLight){let V=e.get(C);V.skyColor.copy(C.color).multiplyScalar(L),V.groundColor.copy(C.groundColor).multiplyScalar(L),i.hemi[b]=V,b++}}T>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.sunLength!==h||A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==T||A.hemiLength!==b||A.numSunShadows!==p||A.numDirectionalShadows!==S||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==M)&&(i.sun.length=h,i.directional.length=m,i.spot.length=v,i.rectArea.length=T,i.point.length=g,i.hemi.length=b,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+M-R,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=R,A.sunLength=h,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=T,A.hemiLength=b,A.numSunShadows=p,A.numDirectionalShadows=S,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=M,i.version=iy++)}function l(c,u){let f=0,d=0,h=0,p=0,x=0,m=0,g=u.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let b=c[v];if(b.isSunLight){let S=i.sun[f];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),f++}else if(b.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),d++}else if(b.isSpotLight){let S=i.spot[p];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),S.direction.sub(r),S.direction.transformDirection(g),p++}else if(b.isRectAreaLight){let S=i.rectArea[x];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),o.identity(),s.copy(b.matrixWorld),s.premultiply(g),o.extractRotation(s),S.halfWidth.set(b.width*.5,0,0),S.halfHeight.set(0,b.height*.5,0),S.halfWidth.applyMatrix4(o),S.halfHeight.applyMatrix4(o),x++}else if(b.isPointLight){let S=i.point[h];S.position.setFromMatrixPosition(b.matrixWorld),S.position.applyMatrix4(g),h++}else if(b.isHemisphereLight){let S=i.hemi[m];S.direction.setFromMatrixPosition(b.matrixWorld),S.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Vd(n){let e=new sy(n),t=[],i=[],r=[];function s(f){u.camera=f,t.length=0,i.length=0,r.length=0}function o(f){f.isLightProbeGrid?r.push(f):t.push(f)}function a(f){i.push(f)}function l(){e.setup(t),r.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){e.setupView(t,f)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function oy(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Vd(n),e.set(r,[a])):s>=o.length?(a=new Vd(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var ay=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`,cy=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],uy=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],Hd=new Pt,Jo=new F,Ku=new F;function fy(n,e,t){let i=new Mr,r=new ae,s=new ae,o=new Kt,a=new hl,l=new dl,c={},u=t.maxTextureSize,f={[Er]:yn,[yn]:Er,[wt]:wt},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ae},radius:{value:4}},vertexShader:ay,fragmentShader:ly}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let p=new Bt;p.setAttribute("position",new Fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new We(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jr;let g=this.type;this.render=function(_,y,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;this.type===Nh&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Jr);let R=n.getRenderTarget(),A=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),I=n.state;I.setBlending(jr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let C=g!==this.type;C&&y.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(L=>L.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,L=_.length;N<L;N++){let U=_[N],O=U.shadow;if(O===void 0){lt("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let V=O.getFrameExtents();r.multiply(V),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,O.mapSize.y=s.y));let k=n.state.buffers.depth.getReversed();if(O.camera._reversedDepth=k,O.map===null||C===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Bs){if(U.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new gn(r.x,r.y,{format:Rr,type:ii,minFilter:Hn,magFilter:Hn,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Pi(r.x,r.y,$n),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Vi,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en}else U.isPointLight?(O.map=new Ko(r.x),O.map.depthTexture=new Eo(r.x,ni)):(O.map=new gn(r.x,r.y),O.map.depthTexture=new Pi(r.x,r.y,ni)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Vi,this.type===Jr?(O.map.depthTexture.compareFunction=k?ku:Gu,O.map.depthTexture.minFilter=Hn,O.map.depthTexture.magFilter=Hn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=en,O.map.depthTexture.magFilter=en);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==r.x||O.map.height!==r.y)&&O.map.setSize(r.x,r.y);let X=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,M);let te=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:M.layers;for(let xe=0;xe<X;xe++){let Ee=O.getCamera(xe);if(U.isPointLight){let K=O.camera,de=O.matrix,Ue=U.distance||K.far;Ue!==K.far&&(K.far=Ue,K.updateProjectionMatrix()),Jo.setFromMatrixPosition(U.matrixWorld),K.position.copy(Jo),Ku.copy(K.position),Ku.add(cy[xe]),K.up.copy(uy[xe]),K.lookAt(Ku),K.updateMatrixWorld(),de.makeTranslation(-Jo.x,-Jo.y,-Jo.z),Hd.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),O._frustum.setFromProjectionMatrix(Hd,K.coordinateSystem,K.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)n.setRenderTarget(O.map,xe),n.clear();else{xe===0&&(n.setRenderTarget(O.map),n.clear());let K=O.getViewport(xe);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),I.viewport(o)}i=O.getFrustum(xe),b(y,M,Ee,U,te,this.type)}O.isPointLightShadow!==!0&&this.type===Bs&&v(O,M),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(R,A,w)};function v(_,y){let M=e.update(x);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,h.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),_.mapPass===null?_.mapPass=new gn(r.x,r.y,{format:Rr,type:ii}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),d.uniforms.shadow_pass.value=_.map.depthTexture,d.uniforms.resolution.value.set(_.map.width,_.map.height),d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(y,null,M,d,x,null),h.uniforms.shadow_pass.value=_.mapPass.texture,h.uniforms.resolution.value.set(_.map.width,_.map.height),h.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(y,null,M,h,x,null)}function T(_,y,M,R){let A=null,w=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(w!==void 0)A=w;else if(A=M.isPointLight===!0?l:a,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=A.uuid,C=y.uuid,N=c[I];N===void 0&&(N={},c[I]=N);let L=N[C];L===void 0&&(L=A.clone(),N[C]=L,y.addEventListener("dispose",S)),A=L}if(A.visible=y.visible,A.wireframe=y.wireframe,R===Bs?A.side=y.shadowSide!==null?y.shadowSide:y.side:A.side=y.shadowSide!==null?y.shadowSide:f[y.side],A.alphaMap=y.alphaMap,A.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,A.map=y.map,A.clipShadows=y.clipShadows,A.clippingPlanes=y.clippingPlanes,A.clipIntersection=y.clipIntersection,A.displacementMap=y.displacementMap,A.displacementScale=y.displacementScale,A.displacementBias=y.displacementBias,A.wireframeLinewidth=y.wireframeLinewidth,A.linewidth=y.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=n.properties.get(A);I.light=M}return A}function b(_,y,M,R,A,w){if(_.visible===!1)return;if(_.layers.test(A)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&w===Bs)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);let N=e.update(_),L=_.material;if(Array.isArray(L)){let U=N.groups;for(let O=0,V=U.length;O<V;O++){let k=U[O],X=L[k.materialIndex];if(X&&X.visible){let te=T(_,X,R,w);_.onBeforeShadow(n,_,y,M,N,te,k),n.renderBufferDirect(M,null,N,te,_,k),_.onAfterShadow(n,_,y,M,N,te,k)}}}else if(L.visible){let U=T(_,L,R,w);_.onBeforeShadow(n,_,y,M,N,U,null),n.renderBufferDirect(M,null,N,U,_,null),_.onAfterShadow(n,_,y,M,N,U,null)}}let C=_.children;for(let N=0,L=C.length;N<L;N++)b(C[N],y,M,R,A,w)}function S(_){_.target.removeEventListener("dispose",S);for(let M in c){let R=c[M],A=_.target.uuid;A in R&&(R[A].dispose(),delete R[A])}}}function hy(n,e){function t(){let q=!1,ue=new Kt,be=null,Pe=new Kt(0,0,0,0);return{setMask:function(ze){be!==ze&&!q&&(n.colorMask(ze,ze,ze,ze),be=ze)},setLocked:function(ze){q=ze},setClear:function(ze,Ge,ft,Me,_t){_t===!0&&(ze*=Me,Ge*=Me,ft*=Me),ue.set(ze,Ge,ft,Me),Pe.equals(ue)===!1&&(n.clearColor(ze,Ge,ft,Me),Pe.copy(ue))},reset:function(){q=!1,be=null,Pe.set(-1,0,0,0)}}}function i(){let q=!1,ue=!1,be=null,Pe=null,ze=null;return{setReversed:function(Ge){if(ue!==Ge){let ft=e.get("EXT_clip_control");Ge?ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.ZERO_TO_ONE_EXT):ft.clipControlEXT(ft.LOWER_LEFT_EXT,ft.NEGATIVE_ONE_TO_ONE_EXT),ue=Ge;let Me=ze;ze=null,this.setClear(Me)}},getReversed:function(){return ue},setTest:function(Ge){Ge?me(n.DEPTH_TEST):Q(n.DEPTH_TEST)},setMask:function(Ge){be!==Ge&&!q&&(n.depthMask(Ge),be=Ge)},setFunc:function(Ge){if(ue&&(Ge=pd[Ge]),Pe!==Ge){switch(Ge){case Va:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Wa:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case qa:n.depthFunc(n.GEQUAL);break;case Ya:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Pe=Ge}},setLocked:function(Ge){q=Ge},setClear:function(Ge){ze!==Ge&&(ze=Ge,ue&&(Ge=1-Ge),n.clearDepth(Ge))},reset:function(){q=!1,be=null,Pe=null,ze=null,ue=!1}}}function r(){let q=!1,ue=null,be=null,Pe=null,ze=null,Ge=null,ft=null,Me=null,_t=null;return{setTest:function(et){q||(et?me(n.STENCIL_TEST):Q(n.STENCIL_TEST))},setMask:function(et){ue!==et&&!q&&(n.stencilMask(et),ue=et)},setFunc:function(et,ke,Mt){(be!==et||Pe!==ke||ze!==Mt)&&(n.stencilFunc(et,ke,Mt),be=et,Pe=ke,ze=Mt)},setOp:function(et,ke,Mt){(Ge!==et||ft!==ke||Me!==Mt)&&(n.stencilOp(et,ke,Mt),Ge=et,ft=ke,Me=Mt)},setLocked:function(et){q=et},setClear:function(et){_t!==et&&(n.clearStencil(et),_t=et)},reset:function(){q=!1,ue=null,be=null,Pe=null,ze=null,Ge=null,ft=null,Me=null,_t=null}}}let s=new t,o=new i,a=new r,l={},c=new WeakMap,u={},f={},d={},h=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,b=null,S=null,_=null,y=null,M=new Te(0,0,0),R=0,A=!1,w=null,I=null,C=null,N=null,L=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,V=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(k)[1]),O=V>=1):k.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),O=V>=2);let X=null,te={},xe=n.getParameter(n.SCISSOR_BOX),Ee=n.getParameter(n.VIEWPORT),K=new Kt().fromArray(xe),de=new Kt().fromArray(Ee);function Ue(q,ue,be,Pe){let ze=new Uint8Array(4),Ge=n.createTexture();n.bindTexture(q,Ge),n.texParameteri(q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ft=0;ft<be;ft++)q===n.TEXTURE_3D||q===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,Pe,0,n.RGBA,n.UNSIGNED_BYTE,ze):n.texImage2D(ue+ft,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ze);return Ge}let Re={};Re[n.TEXTURE_2D]=Ue(n.TEXTURE_2D,n.TEXTURE_2D,1),Re[n.TEXTURE_CUBE_MAP]=Ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[n.TEXTURE_2D_ARRAY]=Ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Re[n.TEXTURE_3D]=Ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),me(n.DEPTH_TEST),o.setFunc(Es),_e(!1),tt(_u),me(n.CULL_FACE),ge(jr);function me(q){u[q]!==!0&&(n.enable(q),u[q]=!0)}function Q(q){u[q]!==!1&&(n.disable(q),u[q]=!1)}function ye(q,ue){return q===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===ue&&d[n.READ_FRAMEBUFFER]===ue?!1:(n.bindFramebuffer(n.FRAMEBUFFER,ue),d[n.DRAW_FRAMEBUFFER]=ue,d[n.READ_FRAMEBUFFER]=ue,!0):d[q]===ue?!1:(n.bindFramebuffer(q,ue),d[q]=ue,!0)}function le(q){return q===n.FRAMEBUFFER&&(q=n.DRAW_FRAMEBUFFER),d[q]||null}function Se(q,ue){let be=p,Pe=!1;if(q){be=h.get(ue),be===void 0&&(be=[],h.set(ue,be));let ze=q.textures;if(be.length!==ze.length||be[0]!==n.COLOR_ATTACHMENT0){for(let Ge=0,ft=ze.length;Ge<ft;Ge++)be[Ge]=n.COLOR_ATTACHMENT0+Ge;be.length=ze.length,Pe=!0}}else be[0]!==n.BACK&&(be[0]=n.BACK,Pe=!0);Pe&&n.drawBuffers(be)}function Be(q){return x!==q?(n.useProgram(q),x=q,!0):!1}let re={[Qr]:n.FUNC_ADD,[Fh]:n.FUNC_SUBTRACT,[Oh]:n.FUNC_REVERSE_SUBTRACT};re[zh]=n.MIN,re[Bh]=n.MAX;let ve={[Gh]:n.ZERO,[kh]:n.ONE,[Vh]:n.SRC_COLOR,[Su]:n.SRC_ALPHA,[Zh]:n.SRC_ALPHA_SATURATE,[qh]:n.DST_COLOR,[Wh]:n.DST_ALPHA,[Hh]:n.ONE_MINUS_SRC_COLOR,[Tu]:n.ONE_MINUS_SRC_ALPHA,[Yh]:n.ONE_MINUS_DST_COLOR,[Xh]:n.ONE_MINUS_DST_ALPHA,[$h]:n.CONSTANT_COLOR,[Jh]:n.ONE_MINUS_CONSTANT_COLOR,[jh]:n.CONSTANT_ALPHA,[Kh]:n.ONE_MINUS_CONSTANT_ALPHA};function ge(q,ue,be,Pe,ze,Ge,ft,Me,_t,et){if(q===jr){m===!0&&(Q(n.BLEND),m=!1);return}if(m===!1&&(me(n.BLEND),m=!0),q!==Uh){if(q!==g||et!==A){if((v!==Qr||S!==Qr)&&(n.blendEquation(n.FUNC_ADD),v=Qr,S=Qr),et)switch(q){case Gs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ut("WebGLState: Invalid blending: ",q);break}else switch(q){case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Kr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bu:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",q);break}T=null,b=null,_=null,y=null,M.set(0,0,0),R=0,g=q,A=et}return}ze=ze||ue,Ge=Ge||be,ft=ft||Pe,(ue!==v||ze!==S)&&(n.blendEquationSeparate(re[ue],re[ze]),v=ue,S=ze),(be!==T||Pe!==b||Ge!==_||ft!==y)&&(n.blendFuncSeparate(ve[be],ve[Pe],ve[Ge],ve[ft]),T=be,b=Pe,_=Ge,y=ft),(Me.equals(M)===!1||_t!==R)&&(n.blendColor(Me.r,Me.g,Me.b,_t),M.copy(Me),R=_t),g=q,A=!1}function De(q,ue){q.side===wt?Q(n.CULL_FACE):me(n.CULL_FACE);let be=q.side===yn;ue&&(be=!be),_e(be),q.blending===Gs&&q.transparent===!1?ge(jr):ge(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);let Pe=q.stencilWrite;a.setTest(Pe),Pe&&(a.setMask(q.stencilWriteMask),a.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),a.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),st(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?me(n.SAMPLE_ALPHA_TO_COVERAGE):Q(n.SAMPLE_ALPHA_TO_COVERAGE)}function _e(q){w!==q&&(q?n.frontFace(n.CW):n.frontFace(n.CCW),w=q)}function tt(q){q!==Lh?(me(n.CULL_FACE),q!==I&&(q===_u?n.cullFace(n.BACK):q===Dh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Q(n.CULL_FACE),I=q}function Xe(q){q!==C&&(O&&n.lineWidth(q),C=q)}function st(q,ue,be){q?(me(n.POLYGON_OFFSET_FILL),(N!==ue||L!==be)&&(N=ue,L=be,o.getReversed()&&(ue=-ue,be=-be),n.polygonOffset(ue,be))):Q(n.POLYGON_OFFSET_FILL)}function xt(q){q?me(n.SCISSOR_TEST):Q(n.SCISSOR_TEST)}function Et(q){q===void 0&&(q=n.TEXTURE0+U-1),X!==q&&(n.activeTexture(q),X=q)}function Z(q,ue,be){be===void 0&&(X===null?be=n.TEXTURE0+U-1:be=X);let Pe=te[be];Pe===void 0&&(Pe={type:void 0,texture:void 0},te[be]=Pe),(Pe.type!==q||Pe.texture!==ue)&&(X!==be&&(n.activeTexture(be),X=be),n.bindTexture(q,ue||Re[q]),Pe.type=q,Pe.texture=ue)}function fn(){let q=te[X];q!==void 0&&q.type!==void 0&&(n.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function vt(){try{n.compressedTexImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function kt(){try{n.compressedTexImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function tn(){try{n.texSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function it(){try{n.compressedTexSubImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function ct(){try{n.compressedTexSubImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function B(){try{n.texStorage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function E(){try{n.texStorage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function G(){try{n.texImage2D(...arguments)}catch(q){ut("WebGLState:",q)}}function J(){try{n.texImage3D(...arguments)}catch(q){ut("WebGLState:",q)}}function j(q){return f[q]!==void 0?f[q]:n.getParameter(q)}function ce(q,ue){f[q]!==ue&&(n.pixelStorei(q,ue),f[q]=ue)}function he(q){K.equals(q)===!1&&(n.scissor(q.x,q.y,q.z,q.w),K.copy(q))}function ne(q){de.equals(q)===!1&&(n.viewport(q.x,q.y,q.z,q.w),de.copy(q))}function oe(q,ue){let be=c.get(ue);be===void 0&&(be=new WeakMap,c.set(ue,be));let Pe=be.get(q);Pe===void 0&&(Pe=n.getUniformBlockIndex(ue,q.name),n.uniformBlockBinding(ue,Pe,Pe),be.set(q,Pe))}function Ne(q,ue,be){let ze=c.get(ue).get(q);l[ze]!==be&&(n.bindBufferBase(n.UNIFORM_BUFFER,ze,be),l[ze]=be)}function $e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},f={},X=null,te={},d={},l={},h=new WeakMap,p=[],x=null,m=!1,g=null,v=null,T=null,b=null,S=null,_=null,y=null,M=new Te(0,0,0),R=0,A=!1,w=null,I=null,C=null,N=null,L=null,K.set(0,0,n.canvas.width,n.canvas.height),de.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:me,disable:Q,bindFramebuffer:ye,getBoundFramebuffer:le,drawBuffers:Se,useProgram:Be,setBlending:ge,setMaterial:De,setFlipSided:_e,setCullFace:tt,setLineWidth:Xe,setPolygonOffset:st,setScissorTest:xt,activeTexture:Et,bindTexture:Z,unbindTexture:fn,compressedTexImage2D:vt,compressedTexImage3D:kt,texImage2D:G,texImage3D:J,pixelStorei:ce,getParameter:j,updateUBOMapping:oe,uniformBlockBinding:Ne,texStorage2D:B,texStorage3D:E,texSubImage2D:Ie,texSubImage3D:tn,compressedTexSubImage2D:it,compressedTexSubImage3D:ct,scissor:he,viewport:ne,reset:$e}}function dy(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ae,u=new WeakMap,f=new Set,d,h=new WeakMap,p=new Set,x=new FinalizationRegistry(B=>p.delete(B)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,E){return m?new OffscreenCanvas(B,E):_o("canvas")}function v(B,E,G){let J=1,j=ct(B);if((j.width>G||j.height>G)&&(J=G/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let ce=Math.floor(J*j.width),he=Math.floor(J*j.height);d===void 0&&(d=g(ce,he));let ne=E?g(ce,he):d;return ne.width=ce,ne.height=he,ne.getContext("2d").drawImage(B,0,0,ce,he),lt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ce+"x"+he+")."),ne}else return"data"in B&&lt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),B;return B}function T(B){return B.type===$n&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:B.generateMipmaps}function b(B){n.generateMipmap(B)}function S(B){return B.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?n.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(B,E,G,J,j,ce=!1){if(B!==null){if(n[B]!==void 0)return n[B];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let he;J&&(he=e.get("EXT_texture_norm16"),he||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=E;if(E===n.RED&&(G===n.FLOAT&&(ne=n.R32F),G===n.HALF_FLOAT&&(ne=n.R16F),G===n.UNSIGNED_BYTE&&(ne=n.R8),G===n.UNSIGNED_SHORT&&he&&(ne=he.R16_EXT),G===n.SHORT&&he&&(ne=he.R16_SNORM_EXT)),E===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(ne=n.R8UI),G===n.UNSIGNED_SHORT&&(ne=n.R16UI),G===n.UNSIGNED_INT&&(ne=n.R32UI),G===n.BYTE&&(ne=n.R8I),G===n.SHORT&&(ne=n.R16I),G===n.INT&&(ne=n.R32I)),E===n.RG&&(G===n.FLOAT&&(ne=n.RG32F),G===n.HALF_FLOAT&&(ne=n.RG16F),G===n.UNSIGNED_BYTE&&(ne=n.RG8),G===n.UNSIGNED_SHORT&&he&&(ne=he.RG16_EXT),G===n.SHORT&&he&&(ne=he.RG16_SNORM_EXT)),E===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(ne=n.RG8UI),G===n.UNSIGNED_SHORT&&(ne=n.RG16UI),G===n.UNSIGNED_INT&&(ne=n.RG32UI),G===n.BYTE&&(ne=n.RG8I),G===n.SHORT&&(ne=n.RG16I),G===n.INT&&(ne=n.RG32I)),E===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(ne=n.RGB8UI),G===n.UNSIGNED_SHORT&&(ne=n.RGB16UI),G===n.UNSIGNED_INT&&(ne=n.RGB32UI),G===n.BYTE&&(ne=n.RGB8I),G===n.SHORT&&(ne=n.RGB16I),G===n.INT&&(ne=n.RGB32I)),E===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(ne=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(ne=n.RGBA16UI),G===n.UNSIGNED_INT&&(ne=n.RGBA32UI),G===n.BYTE&&(ne=n.RGBA8I),G===n.SHORT&&(ne=n.RGBA16I),G===n.INT&&(ne=n.RGBA32I)),E===n.RGB&&(G===n.UNSIGNED_SHORT&&he&&(ne=he.RGB16_EXT),G===n.SHORT&&he&&(ne=he.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(ne=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(ne=n.R11F_G11F_B10F)),E===n.RGBA){let oe=ce?vo:Dt.getTransfer(j);G===n.FLOAT&&(ne=n.RGBA32F),G===n.HALF_FLOAT&&(ne=n.RGBA16F),G===n.UNSIGNED_BYTE&&(ne=oe===Xt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&he&&(ne=he.RGBA16_EXT),G===n.SHORT&&he&&(ne=he.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(ne=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(ne=n.RGB5_A1)}return(ne===n.R16F||ne===n.R32F||ne===n.RG16F||ne===n.RG32F||ne===n.RGBA16F||ne===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function y(B,E){let G;return B?E===null||E===ni||E===ts?G=n.DEPTH24_STENCIL8:E===$n?G=n.DEPTH32F_STENCIL8:E===ks&&(G=n.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===ni||E===ts?G=n.DEPTH_COMPONENT24:E===$n?G=n.DEPTH_COMPONENT32F:E===ks&&(G=n.DEPTH_COMPONENT16),G}function M(B,E){return T(B)===!0||B.isFramebufferTexture&&B.minFilter!==en&&B.minFilter!==Hn?Math.log2(Math.max(E.width,E.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?E.mipmaps.length:1}function R(B){let E=new WeakRef(B);i.get(B).__ref=E,p.add(E),x.register(B,E,E)}function A(B){let E=i.get(B).__ref;E!==void 0&&(p.delete(E),x.unregister(E))}function w(B){C(B.target)}function I(B){N(B.target)}function C(B){B.removeEventListener("dispose",w),A(B),U(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&f.delete(B)}function N(B){B.removeEventListener("dispose",I),A(B),V(B)}function L(){for(let B of p){let E=B.deref();E!==void 0&&(E.isRenderTarget===!0?N(E):C(E))}p.clear(),f.clear()}function U(B){let E=i.get(B);if(E.__webglInit===void 0)return;let G=B.source,J=h.get(G);if(J){let j=J[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&O(B),Object.keys(J).length===0&&h.delete(G)}i.remove(B)}function O(B){let E=i.get(B);n.deleteTexture(E.__webglTexture);let G=B.source,J=h.get(G);delete J[E.__cacheKey],o.memory.textures--}function V(B){let E=i.get(B);E.__depthDisposeCallback&&E.__depthDisposeCallback();let G=B.depthTexture;if(G&&G.renderTarget===B&&C(G),B.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(E.__webglFramebuffer[j]))for(let ce=0;ce<E.__webglFramebuffer[j].length;ce++)n.deleteFramebuffer(E.__webglFramebuffer[j][ce]);else n.deleteFramebuffer(E.__webglFramebuffer[j]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[j])}else{if(Array.isArray(E.__webglFramebuffer))for(let j=0;j<E.__webglFramebuffer.length;j++)n.deleteFramebuffer(E.__webglFramebuffer[j]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let j=0;j<E.__webglColorRenderbuffer.length;j++)E.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[j]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let J=B.textures;for(let j=0,ce=J.length;j<ce;j++){let he=i.get(J[j]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),o.memory.textures--),i.remove(J[j])}i.remove(B)}let k=0;function X(){k=0}function te(){return k}function xe(B){k=B}function Ee(){let B=k;return B>=r.maxTextures&&lt("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+r.maxTextures),k+=1,B}function K(B){let E=[];return E.push(B.wrapS),E.push(B.wrapT),E.push(B.wrapR||0),E.push(B.magFilter),E.push(B.minFilter),E.push(B.anisotropy),E.push(B.internalFormat),E.push(B.format),E.push(B.type),E.push(B.generateMipmaps),E.push(B.mipmapsAutoUpdate),E.push(B.premultiplyAlpha),E.push(B.flipY),E.push(B.unpackAlignment),E.push(B.colorSpace),E.join()}function de(B,E){let G=i.get(B);if(B.isVideoTexture&&tn(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&G.__version!==B.version){let J=B.image;if(J===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{ge(G,B,E);return}}else B.isExternalTexture&&(G.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+E)}function Ue(B,E){let G=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&G.__version!==B.version){ge(G,B,E);return}else B.isExternalTexture&&(G.__webglTexture=B.sourceTexture?B.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+E)}function Re(B,E){let G=i.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&G.__version!==B.version){ge(G,B,E);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+E)}function me(B,E){let G=i.get(B);if(B.version>0&&G.__version!==B.version){De(G,B,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+E)}let Q={[On]:n.REPEAT,[Gi]:n.CLAMP_TO_EDGE,[$a]:n.MIRRORED_REPEAT},ye={[en]:n.NEAREST,[Al]:n.NEAREST_MIPMAP_NEAREST,[Du]:n.NEAREST_MIPMAP_LINEAR,[Hn]:n.LINEAR,[td]:n.LINEAR_MIPMAP_NEAREST,[es]:n.LINEAR_MIPMAP_LINEAR},le={[sd]:n.NEVER,[Vu]:n.ALWAYS,[od]:n.LESS,[Gu]:n.LEQUAL,[ad]:n.EQUAL,[ku]:n.GEQUAL,[ld]:n.GREATER,[cd]:n.NOTEQUAL};function Se(B,E){let G=E.magFilter,J=E.minFilter;if(E.type===$n&&E.format!==Vi&&E.format!==Yi&&e.has("OES_texture_float_linear")===!1&&((G!==en||J!==en&&J!==Al)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=en,J=J!==en&&J!==Hn&&E.mipmaps.length>0?Al:en),n.texParameteri(B,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(B,n.TEXTURE_WRAP_T,Q[E.wrapT]),(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)&&n.texParameteri(B,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(B,n.TEXTURE_MAG_FILTER,ye[G]),n.texParameteri(B,n.TEXTURE_MIN_FILTER,ye[J]),E.compareFunction&&(n.texParameteri(B,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(B,n.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===en||E.minFilter!==Du&&E.minFilter!==es||E.type===$n&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let j=e.get("EXT_texture_filter_anisotropic");n.texParameterf(B,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Be(B,E){let G=!1;B.__webglInit===void 0&&(B.__webglInit=!0,E.addEventListener("dispose",w),R(E));let J=E.source,j=h.get(J);j===void 0&&(j={},h.set(J,j));let ce=K(E);if(ce!==B.__cacheKey){j[ce]===void 0&&(j[ce]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),j[ce].usedTimes++;let he=j[B.__cacheKey];he!==void 0&&(j[B.__cacheKey].usedTimes--,he.usedTimes===0&&O(E)),B.__cacheKey=ce,B.__webglTexture=j[ce].texture}return G}function re(B,E,G){return Math.floor(Math.floor(B/G)/E)}function ve(B,E,G,J){let ce=B.updateRanges;if(ce.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,G,J,E.data);else{ce.sort(($e,q)=>$e.start-q.start);let he=0;for(let $e=1;$e<ce.length;$e++){let q=ce[he],ue=ce[$e],be=q.start+q.count,Pe=re(ue.start,E.width,4),ze=re(q.start,E.width,4);ue.start<=be+1&&Pe===ze&&re(ue.start+ue.count-1,E.width,4)===Pe?q.count=Math.max(q.count,ue.start+ue.count-q.start):(++he,ce[he]=ue)}ce.length=he+1;let ne=t.getParameter(n.UNPACK_ROW_LENGTH),oe=t.getParameter(n.UNPACK_SKIP_PIXELS),Ne=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let $e=0,q=ce.length;$e<q;$e++){let ue=ce[$e],be=Math.floor(ue.start/4),Pe=Math.ceil(ue.count/4),ze=be%E.width,Ge=Math.floor(be/E.width),ft=Pe,Me=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ge),t.texSubImage2D(n.TEXTURE_2D,0,ze,Ge,ft,Me,G,J,E.data)}B.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ne),t.pixelStorei(n.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ne)}}function ge(B,E,G){let J=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=n.TEXTURE_3D);let j=Be(B,E),ce=E.source;t.bindTexture(J,B.__webglTexture,n.TEXTURE0+G);let he=i.get(ce);if(ce.version!==he.__version||j===!0){if(t.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Me=Dt.getPrimaries(Dt.workingColorSpace),_t=E.colorSpace===ar?null:Dt.getPrimaries(E.colorSpace),et=E.colorSpace===ar||Me===_t?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et)}t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment);let oe=v(E.image,!1,r.maxTextureSize);oe=it(E,oe);let Ne=s.convert(E.format,E.colorSpace),$e=s.convert(E.type),q=_(E.internalFormat,Ne,$e,E.normalized,E.colorSpace,E.isVideoTexture);Se(J,E);let ue,be=E.mipmaps,Pe=E.isVideoTexture!==!0,ze=he.__version===void 0||j===!0,Ge=ce.dataReady,ft=M(E,oe);if(E.isDepthTexture)q=y(E.format===Yi,E.type),ze&&(Pe?t.texStorage2D(n.TEXTURE_2D,1,q,oe.width,oe.height):t.texImage2D(n.TEXTURE_2D,0,q,oe.width,oe.height,0,Ne,$e,null));else if(E.isDataTexture)if(be.length>0){Pe&&ze&&t.texStorage2D(n.TEXTURE_2D,ft,q,be[0].width,be[0].height);for(let Me=0,_t=be.length;Me<_t;Me++)ue=be[Me],Pe?Ge&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ne,$e,ue.data):t.texImage2D(n.TEXTURE_2D,Me,q,ue.width,ue.height,0,Ne,$e,ue.data);E.generateMipmaps=!1}else Pe?(ze&&t.texStorage2D(n.TEXTURE_2D,ft,q,oe.width,oe.height),Ge&&ve(E,oe,Ne,$e)):t.texImage2D(n.TEXTURE_2D,0,q,oe.width,oe.height,0,Ne,$e,oe.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Pe&&ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,q,be[0].width,be[0].height,oe.depth);for(let Me=0,_t=be.length;Me<_t;Me++)if(ue=be[Me],E.format!==Ii)if(Ne!==null)if(Pe){if(Ge)if(E.layerUpdates.size>0){let et=Ju(ue.width,ue.height,E.format,E.type);for(let ke of E.layerUpdates){let Mt=ue.data.subarray(ke*et/ue.data.BYTES_PER_ELEMENT,(ke+1)*et/ue.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,ke,ue.width,ue.height,1,Ne,Mt)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,oe.depth,Ne,ue.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,q,ue.width,ue.height,oe.depth,0,ue.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Pe?Ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,ue.width,ue.height,oe.depth,Ne,$e,ue.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,q,ue.width,ue.height,oe.depth,0,Ne,$e,ue.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Pe&&ze&&t.texStorage2D(n.TEXTURE_2D,ft,q,be[0].width,be[0].height);for(let Me=0,_t=be.length;Me<_t;Me++)ue=be[Me],E.format!==Ii?Ne!==null?Pe?Ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ne,ue.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,q,ue.width,ue.height,0,ue.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Pe?Ge&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,ue.width,ue.height,Ne,$e,ue.data):t.texImage2D(n.TEXTURE_2D,Me,q,ue.width,ue.height,0,Ne,$e,ue.data)}else if(E.isDataArrayTexture)if(Pe){if(ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ft,q,oe.width,oe.height,oe.depth),Ge)if(E.layerUpdates.size>0){let Me=Ju(oe.width,oe.height,E.format,E.type);for(let _t of E.layerUpdates){let et=oe.data.subarray(_t*Me/oe.data.BYTES_PER_ELEMENT,(_t+1)*Me/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,_t,oe.width,oe.height,1,Ne,$e,et)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ne,$e,oe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,q,oe.width,oe.height,oe.depth,0,Ne,$e,oe.data);else if(E.isData3DTexture)Pe?(ze&&t.texStorage3D(n.TEXTURE_3D,ft,q,oe.width,oe.height,oe.depth),Ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ne,$e,oe.data)):t.texImage3D(n.TEXTURE_3D,0,q,oe.width,oe.height,oe.depth,0,Ne,$e,oe.data);else if(E.isFramebufferTexture){if(ze)if(Pe)t.texStorage2D(n.TEXTURE_2D,ft,q,oe.width,oe.height);else{let Me=oe.width,_t=oe.height;for(let et=0;et<ft;et++)t.texImage2D(n.TEXTURE_2D,et,q,Me,_t,0,Ne,$e,null),Me>>=1,_t>>=1}}else if(E.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let Me=n.canvas;if(Me.getAttribute("content")!=="drawable"&&Me.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==Me){Me.appendChild(oe),f.add(E),Me.onpaint=Mt=>{let vn=Mt.changedElements;for(let Mi of f)vn.includes(Mi.image)&&(Mi.needsUpdate=!0)},Me.requestPaint();return}let _t;try{_t=Me.getElementImageDefaultSize(oe)}catch(Mt){if(Mt.name!=="InvalidStateError")throw Mt;Me.requestPaint();return}let et=Math.ceil(_t.width),ke=Math.ceil(_t.height);if(et===0||ke===0)return;(ze||B.__width!==et||B.__height!==ke)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,et,ke,0,n.RGBA,n.UNSIGNED_BYTE,null),B.__width=et,B.__height=ke),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,oe,{width:et,height:ke}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(be.length>0){if(Pe&&ze){let Me=ct(be[0]);t.texStorage2D(n.TEXTURE_2D,ft,q,Me.width,Me.height)}for(let Me=0,_t=be.length;Me<_t;Me++)ue=be[Me],Pe?Ge&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Ne,$e,ue):t.texImage2D(n.TEXTURE_2D,Me,q,Ne,$e,ue);E.generateMipmaps=!1}else if(Pe){if(ze){let Me=ct(oe);t.texStorage2D(n.TEXTURE_2D,ft,q,Me.width,Me.height)}Ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ne,$e,oe)}else t.texImage2D(n.TEXTURE_2D,0,q,Ne,$e,oe);T(E)&&E.mipmapsAutoUpdate===!0&&b(J),he.__version=ce.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function De(B,E,G){if(E.image.length!==6)return;let J=Be(B,E),j=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+G);let ce=i.get(j);if(j.version!==ce.__version||J===!0){t.activeTexture(n.TEXTURE0+G);let he=Dt.getPrimaries(Dt.workingColorSpace),ne=E.colorSpace===ar?null:Dt.getPrimaries(E.colorSpace),oe=E.colorSpace===ar||he===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ne=E.isCompressedTexture||E.image[0].isCompressedTexture,$e=E.image[0]&&E.image[0].isDataTexture,q=[];for(let ke=0;ke<6;ke++)!Ne&&!$e?q[ke]=v(E.image[ke],!0,r.maxCubemapSize):q[ke]=$e?E.image[ke].image:E.image[ke],q[ke]=it(E,q[ke]);let ue=q[0],be=s.convert(E.format,E.colorSpace),Pe=s.convert(E.type),ze=_(E.internalFormat,be,Pe,E.normalized,E.colorSpace),Ge=E.isVideoTexture!==!0,ft=ce.__version===void 0||J===!0,Me=j.dataReady,_t=M(E,ue);Se(n.TEXTURE_CUBE_MAP,E);let et;if(E.isDepthTexture){if(ze=y(E.format===Yi,E.type),ft)if(Ge)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ze,ue.width,ue.height);else for(let ke=0;ke<6;ke++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ze,ue.width,ue.height,0,be,Pe,null)}else if(Ne){Ge&&ft&&t.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ze,ue.width,ue.height);for(let ke=0;ke<6;ke++){et=q[ke].mipmaps;for(let Mt=0;Mt<et.length;Mt++){let vn=et[Mt];E.format!==Ii?be!==null?Ge?Me&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt,0,0,vn.width,vn.height,be,vn.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt,ze,vn.width,vn.height,0,vn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ge?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt,0,0,vn.width,vn.height,be,Pe,vn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt,ze,vn.width,vn.height,0,be,Pe,vn.data)}}}else{if(et=E.mipmaps,Ge&&ft){et.length>0&&_t++;let ke=ct(q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,_t,ze,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if($e){Ge?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,q[ke].width,q[ke].height,be,Pe,q[ke].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ze,q[ke].width,q[ke].height,0,be,Pe,q[ke].data);for(let Mt=0;Mt<et.length;Mt++){let Mi=et[Mt].image[ke].image;Ge?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt+1,0,0,Mi.width,Mi.height,be,Pe,Mi.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt+1,ze,Mi.width,Mi.height,0,be,Pe,Mi.data)}}else{Ge?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,be,Pe,q[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,ze,be,Pe,q[ke]);for(let Mt=0;Mt<et.length;Mt++){let vn=et[Mt];Ge?Me&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt+1,0,0,be,Pe,vn.image[ke]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Mt+1,ze,be,Pe,vn.image[ke])}}}T(E)&&E.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ce.__version=j.version,E.onUpdate&&E.onUpdate(E)}B.__version=E.version}function _e(B,E,G,J,j,ce){let he=s.convert(G.format,G.colorSpace),ne=s.convert(G.type),oe=_(G.internalFormat,he,ne,G.normalized,G.colorSpace),Ne=i.get(E),$e=i.get(G);if($e.__renderTarget=E,!Ne.__hasExternalTextures){let q=Math.max(1,E.width>>ce),ue=Math.max(1,E.height>>ce);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,ce,oe,q,ue,E.depth,0,he,ne,null):t.texImage2D(j,ce,oe,q,ue,0,he,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,B),Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,j,$e.__webglTexture,0,kt(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,j,$e.__webglTexture,ce),t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(B,E,G){if(n.bindRenderbuffer(n.RENDERBUFFER,B),E.depthBuffer){let J=E.depthTexture,j=J&&J.isDepthTexture?J.type:null,ce=y(E.stencilBuffer,j),he=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ie(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),ce,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),ce,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,ce,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,B)}else{let J=E.textures;for(let j=0;j<J.length;j++){let ce=J[j],he=s.convert(ce.format,ce.colorSpace),ne=s.convert(ce.type),oe=_(ce.internalFormat,he,ne,ce.normalized,ce.colorSpace);Ie(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,kt(E),oe,E.width,E.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,kt(E),oe,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,oe,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Xe(B,E,G){let J=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,B),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(E.depthTexture);j.__renderTarget=E;let ce=J?E.depthTexture.image[0]:E.depthTexture.image;(!j.__webglTexture||ce.width!==E.width||ce.height!==E.height)&&(ce.width=E.width,ce.height=E.height,E.depthTexture.needsUpdate=!0),J?me(E.depthTexture,0):de(E.depthTexture,0);let he=j.__webglTexture,ne=kt(E),oe=J?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,Ne=E.depthTexture.format===Yi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(E.depthTexture.format===Vi)Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,oe,he,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,oe,he,0);else if(E.depthTexture.format===Yi)Ie(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ne,oe,he,0,ne):n.framebufferTexture2D(n.FRAMEBUFFER,Ne,oe,he,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function st(B){let E=i.get(B),G=B.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==B.depthTexture){let J=B.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=J}if(B.depthTexture&&!E.__autoAllocateDepthBuffer)if(G)for(let J=0;J<6;J++)Xe(E.__webglFramebuffer[J],B,J);else B.texture.mipmaps.length>0?Xe(E.__webglFramebuffer[0],B,0):Xe(E.__webglFramebuffer,B,0);else if(G){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=n.createRenderbuffer(),tt(E.__webglDepthbuffer[J],B,!1);else{let j=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}}else if(B.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),tt(E.__webglDepthbuffer,B,!1);else{let j=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function xt(B,E,G){let J=i.get(B);E!==void 0&&_e(J.__webglFramebuffer,B,B.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&st(B)}function Et(B){let E=B.texture,G=i.get(B),J=i.get(E);B.addEventListener("dispose",I),R(B);let j=B.textures,ce=B.isWebGLCubeRenderTarget===!0,he=j.length>1;if(he||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=E.version,o.memory.textures++),ce){G.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(E.mipmaps.length>0){G.__webglFramebuffer[ne]=[];for(let oe=0;oe<E.mipmaps.length;oe++)G.__webglFramebuffer[ne][oe]=n.createFramebuffer()}else G.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(E.mipmaps.length>0){G.__webglFramebuffer=[];for(let ne=0;ne<E.mipmaps.length;ne++)G.__webglFramebuffer[ne]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(he)for(let ne=0,oe=j.length;ne<oe;ne++){let Ne=i.get(j[ne]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(B.samples>0&&Ie(B)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ne=0;ne<j.length;ne++){let oe=j[ne];G.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ne]);let Ne=s.convert(oe.format,oe.colorSpace),$e=s.convert(oe.type),q=_(oe.internalFormat,Ne,$e,oe.normalized,oe.colorSpace,B.isXRRenderTarget===!0),ue=kt(B);n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,q,B.width,B.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,G.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),B.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(G.__webglDepthRenderbuffer,B,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ce){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),Se(n.TEXTURE_CUBE_MAP,E);for(let ne=0;ne<6;ne++)if(E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)_e(G.__webglFramebuffer[ne][oe],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,oe);else _e(G.__webglFramebuffer[ne],B,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);T(E)?b(n.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(he){for(let ne=0,oe=j.length;ne<oe;ne++){let Ne=j[ne],$e=i.get(Ne),q=n.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(q=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,$e.__webglTexture),Se(q,Ne),_e(G.__webglFramebuffer,B,Ne,n.COLOR_ATTACHMENT0+ne,q,0),T(Ne)&&b(q)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(ne=B.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,J.__webglTexture),Se(ne,E),E.mipmaps.length>0)for(let oe=0;oe<E.mipmaps.length;oe++)_e(G.__webglFramebuffer[oe],B,E,n.COLOR_ATTACHMENT0,ne,oe);else _e(G.__webglFramebuffer,B,E,n.COLOR_ATTACHMENT0,ne,0);T(E)?b(ne):E.mipmaps.length>0&&n.texParameteri(ne,n.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}B.depthBuffer&&st(B)}function Z(B){let E=B.textures;for(let G=0,J=E.length;G<J;G++){let j=E[G];if(T(j)&&j.mipmapsAutoUpdate===!0){let ce=S(B),he=i.get(j).__webglTexture;t.bindTexture(ce,he),b(ce),t.unbindTexture()}}}let fn=[];function vt(B){if(B.samples>0){if(Ie(B)===!1){let E=B.textures,G=B.width,J=B.height,j=n.COLOR_BUFFER_BIT,ce=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=i.get(B),ne=E.length>1;if(ne)for(let Ne=0;Ne<E.length;Ne++)t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ne=0;Ne<E.length;Ne++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,he.__webglColorRenderbuffer[Ne]);let $e=i.get(E[Ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$e,0)}n.blitFramebuffer(0,0,G,J,0,0,G,J,j,n.NEAREST),l===!0&&(fn.length=0,fn.push(n.COLOR_ATTACHMENT0+Ne),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&fn.push(ce),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,fn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let Ne=0;Ne<E.length;Ne++){t.bindFramebuffer(n.FRAMEBUFFER,he.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.RENDERBUFFER,he.__webglColorRenderbuffer[Ne]);let $e=i.get(E[Ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,he.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ne,n.TEXTURE_2D,$e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let E=B.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function kt(B){return Math.min(r.maxSamples,B.samples)}function Ie(B){let E=i.get(B);return B.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tn(B){let E=o.render.frame;u.get(B)!==E&&(u.set(B,E),B.update())}function it(B,E){let G=B.colorSpace,J=B.format,j=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||G!==Vr&&G!==ar&&(Dt.getTransfer(G)===Xt?(J!==Ii||j!==Zn)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",G)),E}function ct(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=Ee,this.resetTextureUnits=X,this.getTextureUnits=te,this.setTextureUnits=xe,this.setTexture2D=de,this.setTexture2DArray=Ue,this.setTexture3D=Re,this.setTextureCube=me,this.rebindTextures=xt,this.setupRenderTarget=Et,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=st,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ie,this.dispose=L}function py(n,e){function t(i,r=ar){let s,o=Dt.getTransfer(r);if(i===Zn)return n.UNSIGNED_BYTE;if(i===Cl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ou)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nu)return n.BYTE;if(i===Uu)return n.SHORT;if(i===ks)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===$n)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===zu)return n.ALPHA;if(i===Bu)return n.RGB;if(i===Ii)return n.RGBA;if(i===Vi)return n.DEPTH_COMPONENT;if(i===Yi)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Il)return n.RED_INTEGER;if(i===Rr)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Wo||i===Xo||i===qo||i===Yo)if(o===Xt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Wo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Wo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ol)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===zl||i===Bl||i===Gl||i===kl||i===Vl||i===Zo||i===Hl)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===zl||i===Bl)return o===Xt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Gl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===kl)return s.COMPRESSED_R11_EAC;if(i===Vl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Zo)return s.COMPRESSED_RG11_EAC;if(i===Hl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===$l||i===Jl||i===jl||i===Kl||i===Ql||i===ec||i===tc||i===nc||i===ic)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Wl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Jl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===jl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Kl)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ql)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ec)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===tc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return o===Xt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===rc||i===sc||i===oc)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===rc)return o===Xt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sc)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===lc||i===$o||i===cc)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ac)return s.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===$o)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ts?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Xn({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Tt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lf=class extends Hi{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,h=null,p=null,x=typeof XRWebGLBinding<"u",m=new af,g={},v=t.getContextAttributes(),T=null,b=null,S=[],_=[],y=new ae,M=null,R=null,A=new Un;A.viewport=new Kt;let w=new Un;w.viewport=new Kt;let I=[A,w],C=new Tl,N=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=S[K];return de===void 0&&(de=new Is,S[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=S[K];return de===void 0&&(de=new Is,S[K]=de),de.getGripSpace()},this.getHand=function(K){let de=S[K];return de===void 0&&(de=new Is,S[K]=de),de.getHandSpace()};function U(K){let de=_.indexOf(K.inputSource);if(de===-1)return;let Ue=S[de];Ue!==void 0&&(Ue.update(K.inputSource,K.frame,c||o),Ue.dispatchEvent({type:K.type,data:K.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",V);for(let K=0;K<S.length;K++){let de=_[K];de!==null&&(_[K]=null,S[K].disconnect(de))}N=null,L=null,m.reset();for(let K in g)delete g[K];if(e.setRenderTarget(T),h=null,d=null,f=null,r=null,b=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(y.width,y.height,!1),R!==null){let K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",V),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(y),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ue=null,Re=null,me=null;v.depth&&(me=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ue=v.stencil?Yi:Vi,Re=v.stencil?ts:ni);let Q={colorFormat:t.RGBA8,depthFormat:me,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Q),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new gn(d.textureWidth,d.textureHeight,{format:Ii,type:Zn,depthTexture:new Pi(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,Ue),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Ue={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,Ue),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),b=new gn(h.framebufferWidth,h.framebufferHeight,{format:Ii,type:Zn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let de=0;de<K.removed.length;de++){let Ue=K.removed[de],Re=_.indexOf(Ue);Re>=0&&(_[Re]=null,S[Re].disconnect(Ue))}for(let de=0;de<K.added.length;de++){let Ue=K.added[de],Re=_.indexOf(Ue);if(Re===-1){for(let Q=0;Q<S.length;Q++)if(Q>=_.length){_.push(Ue),Re=Q;break}else if(_[Q]===null){_[Q]=Ue,Re=Q;break}if(Re===-1)break}let me=S[Re];me&&me.connect(Ue)}}function k(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let de=K.near,Ue=K.far;m.texture!==null&&(m.depthNear>0&&(de=m.depthNear),m.depthFar>0&&(Ue=m.depthFar)),C.near=w.near=A.near=de,C.far=w.far=A.far=Ue,(N!==C.near||L!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),N=C.near,L=C.far),C.layers.mask=K.layers.mask|6,A.layers.mask=C.layers.mask&-5,w.layers.mask=C.layers.mask&-3;let Re=K.parent,me=C.cameras;k(C,Re);for(let Q=0;Q<me.length;Q++)k(me[Q],Re);C.projectionMatrix.copy(A.projectionMatrix),C.projectionMatrixInverse.copy(A.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),X(K,C,Re)};function X(K,de,Ue){Ue===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(Ue.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=ja*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(d===null&&h===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(K){return g[K]};let te=null;function xe(K,de){if(u=de.getViewerPose(c||o),p=de,u!==null){let Ue=u.views;h!==null&&(e.setRenderTargetFramebuffer(b,h.framebuffer),e.setRenderTarget(b));let Re=!1;Ue.length!==C.cameras.length&&(C.cameras.length=0,Re=!0);for(let le=0;le<Ue.length;le++){let Se=Ue[le],Be=null;if(h!==null)Be=h.getViewport(Se);else{let ve=f.getViewSubImage(d,Se);Be=ve.viewport,le===0&&(e.setRenderTargetTextures(b,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(b))}let re=I[le];re===void 0&&(re=new Un,re.layers.enable(le),re.viewport=new Kt,I[le]=re),re.matrix.fromArray(Se.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(Se.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(Be.x,Be.y,Be.width,Be.height),le===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),Re===!0&&C.cameras.push(re)}let me=r.enabledFeatures;if(me&&me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let le=f.getDepthInformation(Ue[0]);le&&le.isValid&&le.texture&&m.init(le,r.renderState)}if(me&&me.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let le=0;le<Ue.length;le++){let Se=Ue[le].camera;if(Se){let Be=g[Se];Be||(Be=new Co,g[Se]=Be);let re=f.getCameraImage(Se);Be.sourceTexture=re}}}}for(let Ue=0;Ue<S.length;Ue++){let Re=_[Ue],me=S[Ue];Re!==null&&me!==void 0&&me.update(Re,de,c||o)}te&&te(K,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),p=null}let Ee=new Wd;Ee.setAnimationLoop(xe),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},xy=new Pt,ep=new pt;ep.set(-1,0,0,0,1,0,0,0,1);function yy(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,Yu(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,v,T,b){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),f(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&h(m,g,b)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),x(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,v,T):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let v=e.get(g),T=v.envMap,b=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ep),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,v,T){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*v,m.scale.value=T*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function f(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,v){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function x(m,g){let v=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function vy(n,e,t,i){let r={},s={};function o(v,T){let b=T.program;i.uniformBlockBinding(v,b,r[v.id])}function a(v,T){let b=r[v.id];b===void 0&&(p(v),b=l(v),r[v.id]=b,v.addEventListener("dispose",m));let S=T.program;i.updateUBOMapping(v,S);let _=e.render.frame;s[v.id]!==_&&(c(v),s[v.id]=_)}function l(v){let T=n.createBuffer(),b=v.__size,S=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,b,S),n.bindBuffer(n.UNIFORM_BUFFER,null),T}function c(v){let T=r[v.id],b=v.uniforms,S=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,T);for(let _=0,y=b.length;_<y;_++){let M=b[_];if(Array.isArray(M))for(let R=0,A=M.length;R<A;R++)u(M[R],_,R,S);else u(M,_,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(v,T,b,S){if(d(v,T,b,S)===!0){let _=v.__offset,y=v.value;if(Array.isArray(y)){let M=0;for(let R=0;R<y.length;R++){let A=y[R],w=x(A,!0);f(A,v.__data,M),M+=w.storage/Float32Array.BYTES_PER_ELEMENT}}else f(y,v.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,_,v.__data)}}function f(v,T,b){typeof v=="number"||typeof v=="boolean"?T[b]=v:v.isMatrix3?(T[b]=v.elements[0],T[b+1]=v.elements[1],T[b+2]=v.elements[2],T[b+3]=0,T[b+4]=v.elements[3],T[b+5]=v.elements[4],T[b+6]=v.elements[5],T[b+7]=0,T[b+8]=v.elements[6],T[b+9]=v.elements[7],T[b+10]=v.elements[8],T[b+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-b),b):v.toArray(T,b)}function d(v,T,b,S){let _=v.value,y=T+"_"+b;if(Array.isArray(_)){S[y]===void 0&&(S[y]=[]);let M=S[y],R=!1;for(let A=0;A<_.length;A++)h(_[A],M,A)===!0&&(R=!0);return R}return h(_,S,y)}function h(v,T,b){if(T[b]===void 0)return typeof v=="number"||typeof v=="boolean"?T[b]=v:ArrayBuffer.isView(v)?T[b]=v.slice():T[b]=v.clone(),!0;{let S=T[b];if(typeof v=="number"||typeof v=="boolean"){if(S!==v)return T[b]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(S.equals(v)===!1)return S.copy(v),!0}}return!1}function p(v){let T=v.uniforms,b=0,S=16;for(let y=0,M=T.length;y<M;y++){let R=Array.isArray(T[y])?T[y]:[T[y]];for(let A=0,w=R.length;A<w;A++){let I=R[A],C=Array.isArray(I.value)?I.value:[I.value],N=Array.isArray(T[y])||Array.isArray(I.value),L=b;for(let O=0,V=C.length;O<V;O++){let k=C[O],X=x(k,N),te=b%S,xe=te%X.boundary,Ee=te+xe;b+=xe,Ee!==0&&S-Ee<X.storage&&(b+=S-Ee),O===0&&(L=b),b+=X.storage}let U=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new U((b-L)/Float32Array.BYTES_PER_ELEMENT),I.__offset=L}}let _=b%S;return _>0&&(b+=S-_),v.__size=b,v.__cache={},this}function x(v,T){let b={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(b.boundary=4,b.storage=4):v.isVector2?(b.boundary=8,b.storage=8):v.isVector3||v.isColor?(b.boundary=16,b.storage=12):v.isVector4?(b.boundary=16,b.storage=16):v.isMatrix3?(b.boundary=16,b.storage=48):v.isMatrix4?(b.boundary=16,b.storage=64):v.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(b.boundary=16,b.storage=v.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function m(v){let T=v.target;T.removeEventListener("dispose",m),n.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function g(){for(let v in r)n.deleteBuffer(r[v]);r={},s={}}return{bind:o,update:a,dispose:g}}var _y=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zi=null;function by(){return Zi===null&&(Zi=new Xr(_y,16,16,Rr,ii),Zi.name="DFG_LUT",Zi.minFilter=Hn,Zi.magFilter=Hn,Zi.wrapS=Gi,Zi.wrapT=Gi,Zi.generateMipmaps=!1,Zi.needsUpdate=!0),Zi}var mc=class{constructor(e={}){let{canvas:t=fd(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:h=Zn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let x=h,m=new Set([Dl,Ll,Il]),g=new Set([Zn,ni,ks,ts,Cl,Rl]),v=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,_=null,y=[],M=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,w=!1,I=null,C=null,N=null,L=null;this._outputColorSpace=Nt;let U=0,O=0,V=null,k=-1,X=null,te=new Kt,xe=new Kt,Ee=null,K=new Te(0),de=0,Ue=t.width,Re=t.height,me=1,Q=null,ye=null,le=new Kt(0,0,Ue,Re),Se=new Kt(0,0,Ue,Re),Be=!1,re=new Mr,ve=new tl,ge=!1,De=!1,_e=new Pt,tt=new F,Xe=new Kt,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Et(){return V===null?me:1}let Z=i;function fn(D,$){return t.getContext(D,$)}let vt,kt,Ie,tn,it,ct,B,E,G,J,j,ce,he,ne,oe,Ne,$e,q,ue,be,Pe,ze,Ge;try{let D={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",_t,!1),t.addEventListener("webglcontextrestored",et,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Z===null){let $="webgl2";if(Z=fn($,D),Z===null)throw fn($)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ft()}catch(D){throw t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),ut("WebGLRenderer: "+D.message),D}function ft(){vt=new L2(Z),vt.init(),Pe=new py(Z,vt),kt=new b2(Z,vt,e,Pe),Ie=new hy(Z,vt),kt.reversedDepthBuffer&&d&&Ie.buffers.depth.setReversed(!0),C=Z.createFramebuffer(),N=Z.createFramebuffer(),L=Z.createFramebuffer(),tn=new U2(Z),it=new Kx,ct=new dy(Z,vt,Ie,it,kt,Pe,tn),B=new I2(A),E=new N0(Z),ze=new v2(Z,E),G=new D2(Z,E,tn,ze),J=new O2(Z,G,E,ze,tn),q=new F2(Z,kt,ct),oe=new M2(it),j=new jx(A,B,vt,kt,ze,oe),ce=new yy(A,it),he=new ey,ne=new oy(vt),$e=new y2(A,B,Ie,J,p,l),Ne=new fy(A,J,kt),Ge=new vy(Z,tn,kt,Ie),ue=new _2(Z,vt,tn),be=new N2(Z,vt,tn),tn.programs=j.programs,A.capabilities=kt,A.extensions=vt,A.properties=it,A.renderLists=he,A.shadowMap=Ne,A.state=Ie,A.info=tn}x!==Zn&&(R=new B2(x,t.width,t.height,a,r,s));let Me=new lf(A,Z);this.xr=Me,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let D=vt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=vt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(D){D===void 0||D===me||(me=D,this.setSize(Ue,Re,!1))},this.getSize=function(D){return D.set(Ue,Re)},this.setSize=function(D,$,se=!0){if(Me.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ue=D,Re=$,t.width=Math.floor(D*me),t.height=Math.floor($*me),se===!0&&(t.style.width=D+"px",t.style.height=$+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(Ue*me,Re*me).floor()},this.setDrawingBufferSize=function(D,$,se){Ue=D,Re=$,me=se,t.width=Math.floor(D*se),t.height=Math.floor($*se),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,D,$)},this.setEffects=function(D){if(x===Zn){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(D){for(let $=0;$<D.length;$++)if(D[$].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(D||[])},this.getCurrentViewport=function(D){return D.copy(te)},this.getViewport=function(D){return D.copy(le)},this.setViewport=function(D,$,se,ee){D.isVector4?le.set(D.x,D.y,D.z,D.w):le.set(D,$,se,ee),Ie.viewport(te.copy(le).multiplyScalar(Et()).round())},this.getScissor=function(D){return D.copy(Se)},this.setScissor=function(D,$,se,ee){D.isVector4?Se.set(D.x,D.y,D.z,D.w):Se.set(D,$,se,ee),Ie.scissor(xe.copy(Se).multiplyScalar(Et()).round())},this.getScissorTest=function(){return Be},this.setScissorTest=function(D){Ie.setScissorTest(Be=D)},this.setOpaqueSort=function(D){Q=D},this.setTransparentSort=function(D){ye=D},this.getClearColor=function(D){return D.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(D=!0,$=!0,se=!0){let ee=0;if(D){let ie=!1;if(V!==null){let Fe=V.texture.format;ie=m.has(Fe)}if(ie){let Fe=V.texture.type,Je=g.has(Fe),Oe=$e.getClearColor(),He=$e.getClearAlpha(),rt=Oe.r,ht=Oe.g,Lt=Oe.b;Je?(v[0]=rt,v[1]=ht,v[2]=Lt,v[3]=He,Z.clearBufferuiv(Z.COLOR,0,v)):(T[0]=rt,T[1]=ht,T[2]=Lt,T[3]=He,Z.clearBufferiv(Z.COLOR,0,T))}else ee|=Z.COLOR_BUFFER_BIT}$&&(ee|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&(ee|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&Z.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(D){D.setRenderer(this),I=D},this.dispose=function(){t.removeEventListener("webglcontextlost",_t,!1),t.removeEventListener("webglcontextrestored",et,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),R!==null&&R.dispose(),$e.dispose(),he.dispose(),ne.dispose(),ct.dispose(),it.dispose(),B.dispose(),J.dispose(),G.dispose(),ze.dispose(),Ge.dispose(),j.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",zf),Me.removeEventListener("sessionend",Bf),Nr.stop()};function _t(D){D.preventDefault(),Wu("WebGLRenderer: Context Lost."),w=!0}function et(){Wu("WebGLRenderer: Context Restored."),w=!1;let D=tn.autoReset,$=Ne.enabled,se=Ne.autoUpdate,ee=Ne.needsUpdate,ie=Ne.type;ft(),tn.autoReset=D,Ne.enabled=$,Ne.autoUpdate=se,Ne.needsUpdate=ee,Ne.type=ie}function ke(D){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Mt(D){let $=D.target;$.removeEventListener("dispose",Mt),vn($)}function vn(D){Mi(D),it.remove(D)}function Mi(D){let $=it.get(D).programs;$!==void 0&&($.forEach(function(se){j.releaseProgram(se)}),(D.isShaderMaterial||D.isNodeMaterial)&&j.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,se,ee,ie,Fe){$===null&&($=st);let Je=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Oe=fm(D,$,se,ee,ie);Ie.setMaterial(ee,Je);let He=se.index,rt=1;if(ee.wireframe===!0){if(He=G.getWireframeAttribute(se),He===void 0)return;rt=2}let ht=se.drawRange,Lt=se.attributes.position,Qe=ht.start*rt,Ct=(ht.start+ht.count)*rt;Fe!==null&&(Qe=Math.max(Qe,Fe.start*rt),Ct=Math.min(Ct,(Fe.start+Fe.count)*rt)),He!==null?(Qe=Math.max(Qe,0),Ct=Math.min(Ct,He.count)):Lt!=null&&(Qe=Math.max(Qe,0),Ct=Math.min(Ct,Lt.count));let hn=Ct-Qe;if(hn<0||hn===1/0)return;ze.setup(ie,ee,Oe,se,He);let Qt,jt=ue;if(He!==null&&(Qt=E.get(He),jt=be,jt.setIndex(Qt)),ie.isMesh)ee.wireframe===!0?(Ie.setLineWidth(ee.wireframeLinewidth*Et()),jt.setMode(Z.LINES)):jt.setMode(Z.TRIANGLES);else if(ie.isLine){let In=ee.linewidth;In===void 0&&(In=1),Ie.setLineWidth(In*Et()),ie.isLineSegments?jt.setMode(Z.LINES):ie.isLineLoop?jt.setMode(Z.LINE_LOOP):jt.setMode(Z.LINE_STRIP)}else ie.isPoints?jt.setMode(Z.POINTS):ie.isSprite&&jt.setMode(Z.TRIANGLES);if(ie.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))jt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{let In=ie._multiDrawStarts,je=ie._multiDrawCounts,Vn=ie._multiDrawCount,Vt=He?E.get(He).bytesPerElement:1,Ur=it.get(ee).currentProgram.getUniforms();for(let Ln=0;Ln<Vn;Ln++)Ur.setValue(Z,"_gl_DrawID",Ln),jt.render(In[Ln]/Vt,je[Ln])}else if(ie.isInstancedMesh)jt.renderInstances(Qe,hn,ie.count);else if(se.isInstancedBufferGeometry){let In=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,je=Math.min(se.instanceCount,In);jt.renderInstances(Qe,hn,je)}else jt.render(Qe,hn)};function Of(D,$,se,ee){I!==null&&D.isNodeMaterial&&I.setObject(ee,D),ge===!0&&oe.setState(D,se,!1),D.transparent===!0&&D.side===wt&&D.forceSinglePass===!1?(D.side=yn,D.needsUpdate=!0,oo(D,$,ee),D.side=Er,D.needsUpdate=!0,oo(D,$,ee),D.side=wt):oo(D,$,ee)}this.compile=function(D,$,se=null){se===null&&(se=D),I!==null&&I.renderStart(D,$,se),_=ne.get(se),_.init($),M.push(_),se.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),D!==se&&D.traverseVisible(function(ie){ie.isLight&&ie.layers.test($.layers)&&(_.pushLight(ie),ie.castShadow&&_.pushShadow(ie))}),_.setupLights(),I!==null&&I.updateLights(_.state.lightsArray),De=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,De),ge===!0&&oe.setGlobalState(this.clippingPlanes,$),I!==null&&Ne.render(_.state.shadowsArray,se,$);let ee=new Set;return D.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;let Fe=ie.material;if(Fe)if(Array.isArray(Fe))for(let Je=0;Je<Fe.length;Je++){let Oe=Fe[Je];Of(Oe,se,$,ie),ee.add(Oe)}else Of(Fe,se,$,ie),ee.add(Fe)}),_=M.pop(),I!==null&&I.renderEnd(),ee},this.compileAsync=function(D,$,se=null){let ee=this.compile(D,$,se);return new Promise(ie=>{function Fe(){if(ee.forEach(function(Je){let He=it.get(Je).currentProgram;(He===void 0||He.isReady())&&ee.delete(Je)}),ee.size===0){ie(D);return}setTimeout(Fe,10)}vt.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Dc=null;function cm(D){Dc&&Dc(D)}function zf(){Nr.stop()}function Bf(){Nr.start()}let Nr=new Wd;Nr.setAnimationLoop(cm),typeof self<"u"&&Nr.setContext(self),this.setAnimationLoop=function(D){Dc=D,Me.setAnimationLoop(D),D===null?Nr.stop():Nr.start()},Me.addEventListener("sessionstart",zf),Me.addEventListener("sessionend",Bf),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;I!==null&&I.renderStart(D,$);let se=Me.enabled===!0&&Me.isPresenting===!0,ee=R!==null&&(V===null||se)&&R.begin(A,V);if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera($),$=Me.getCamera()),D.isScene===!0&&D.onBeforeRender(A,D,$,V),_=ne.get(D,M.length),_.init($),_.state.textureUnits=ct.getTextureUnits(),M.push(_),_e.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),$.isArrayCamera?ve.setFromArrayCamera($):re.setFromProjectionMatrix(_e,hi,$.reversedDepth),De=this.localClippingEnabled,ge=oe.init(this.clippingPlanes,De),S=he.get(D,y.length),S.init(),y.push(S),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let Je=A.xr.getDepthSensingMesh();Je!==null&&Nc(Je,$,-1/0,A.sortObjects)}Nc(D,$,0,A.sortObjects),S.finish(),I!==null&&I.updateLights(_.state.lightsArray),A.sortObjects===!0&&S.sort(Q,ye),xt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,xt&&$e.addToRenderList(S,D),this.info.autoReset===!0&&this.info.reset(),ge===!0&&oe.beginShadows();let ie=_.state.shadowsArray;if(Ne.render(ie,D,$),ge===!0&&oe.endShadows(),(ee&&R.hasRenderPass())===!1){let Je=S.opaque,Oe=S.transmissive;if(_.setupLights(),$.isArrayCamera){let He=$.cameras;if(Oe.length>0)for(let rt=0,ht=He.length;rt<ht;rt++){let Lt=He[rt];kf(Je,Oe,D,Lt)}xt&&$e.render(D);for(let rt=0,ht=He.length;rt<ht;rt++){let Lt=He[rt];Gf(S,D,Lt,Lt.viewport)}}else Oe.length>0&&kf(Je,Oe,D,$),xt&&$e.render(D),Gf(S,D,$)}V!==null&&O===0&&(ct.updateMultisampleRenderTarget(V),ct.updateRenderTargetMipmap(V)),ee&&R.end(A),D.isScene===!0&&D.onAfterRender(A,D,$),ze.resetDefaultState(),k=-1,X=null,M.pop(),M.length>0?(_=M[M.length-1],ct.setTextureUnits(_.state.textureUnits),ge===!0&&oe.setGlobalState(A.clippingPlanes,_.state.camera)):_=null,y.pop(),y.length>0?S=y[y.length-1]:S=null,I!==null&&I.renderEnd()};function Nc(D,$,se,ee){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)se=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)_.pushLight(D),D.castShadow&&_.pushShadow(D);else if(D.isSprite){let Je=$.isArrayCamera?ve:re;if(!D.frustumCulled||D.intersectsFrustum(Je)){ee&&Xe.setFromMatrixPosition(D.matrixWorld).applyMatrix4(_e);let Oe=J.update(D),He=D.material;He.visible&&S.push(D,Oe,He,se,Xe.z,null,$)}}else if(D.isMesh||D.isLine||D.isPoints){let Je=$.isArrayCamera?ve:re;if(!D.frustumCulled||D.intersectsFrustum(Je)){let Oe=J.update(D),He=D.material;if(ee&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Xe.copy(D.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),Xe.copy(Oe.boundingSphere.center)),Xe.applyMatrix4(D.matrixWorld).applyMatrix4(_e)),Array.isArray(He)){let rt=Oe.groups;for(let ht=0,Lt=rt.length;ht<Lt;ht++){let Qe=rt[ht],Ct=He[Qe.materialIndex];Ct&&Ct.visible&&S.push(D,Oe,Ct,se,Xe.z,Qe,$)}}else He.visible&&S.push(D,Oe,He,se,Xe.z,null,$)}}}let Fe=D.children;for(let Je=0,Oe=Fe.length;Je<Oe;Je++)Nc(Fe[Je],$,se,ee)}function Gf(D,$,se,ee){let{opaque:ie,transmissive:Fe,transparent:Je}=D;_.setupLightsView(se),ge===!0&&oe.setGlobalState(A.clippingPlanes,se),ee&&Ie.viewport(te.copy(ee)),ie.length>0&&la(ie,$,se),Fe.length>0&&la(Fe,$,se),Je.length>0&&la(Je,$,se),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function kf(D,$,se,ee){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ee.id]===void 0){let Qe=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ee.id]=new gn(1,1,{generateMipmaps:!0,type:Qe?ii:Zn,minFilter:es,samples:Math.max(4,kt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Dt.workingColorSpace})}let Fe=_.state.transmissionRenderTarget[ee.id],Je=ee.viewport||te;Fe.setSize(Je.z*A.transmissionResolutionScale,Je.w*A.transmissionResolutionScale);let Oe=A.getRenderTarget(),He=A.getActiveCubeFace(),rt=A.getActiveMipmapLevel();A.setRenderTarget(Fe),A.getClearColor(K),de=A.getClearAlpha(),de<1&&A.setClearColor(16777215,.5),A.clear(),xt&&$e.render(se);let ht=A.toneMapping;A.toneMapping=yi;let Lt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),_.setupLightsView(ee),ge===!0&&oe.setGlobalState(A.clippingPlanes,ee),la(D,se,ee),ct.updateMultisampleRenderTarget(Fe),ct.updateRenderTargetMipmap(Fe),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let Ct=0,hn=$.length;Ct<hn;Ct++){let Qt=$[Ct],{object:jt,geometry:In,material:je,group:Vn}=Qt;if(je.side===wt&&jt.layers.test(ee.layers)){let Vt=je.side;je.side=yn,je.needsUpdate=!0,Vf(jt,se,ee,In,je,Vn),je.side=Vt,je.needsUpdate=!0,Qe=!0}}Qe===!0&&(ct.updateMultisampleRenderTarget(Fe),ct.updateRenderTargetMipmap(Fe))}A.setRenderTarget(Oe,He,rt),A.setClearColor(K,de),Lt!==void 0&&(ee.viewport=Lt),A.toneMapping=ht}function la(D,$,se){let ee=$.isScene===!0?$.overrideMaterial:null;for(let ie=0,Fe=D.length;ie<Fe;ie++){let Je=D[ie],{object:Oe,geometry:He,group:rt}=Je,ht=Je.material;ht.allowOverride===!0&&ee!==null&&(ht=ee),Oe.layers.test(se.layers)&&Vf(Oe,$,se,He,ht,rt)}}function Vf(D,$,se,ee,ie,Fe){I!==null&&ie.isNodeMaterial&&I.setObject(D,ie),D.onBeforeRender(A,$,se,ee,ie,Fe),D.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),ie.onBeforeRender(A,$,se,ee,D,Fe),ie.transparent===!0&&ie.side===wt&&ie.forceSinglePass===!1?(ie.side=yn,ie.needsUpdate=!0,A.renderBufferDirect(se,$,ee,ie,D,Fe),ie.side=Er,ie.needsUpdate=!0,A.renderBufferDirect(se,$,ee,ie,D,Fe),ie.side=wt):A.renderBufferDirect(se,$,ee,ie,D,Fe),D.onAfterRender(A,$,se,ee,ie,Fe)}function Hf(D){let $=0;for(let se of D)se.texture!==null&&$++;return $}function oo(D,$,se){$.isScene!==!0&&($=st);let ee=it.get(D),ie=_.state.lights,Fe=_.state.shadowsArray,Je=ie.state.version,Oe=j.getParameters(D,ie.state,Fe,$,se,_.state.lightProbeGridArray),He=j.getProgramCacheKey(Oe),rt=ee.programs;ee.environment=D.isMeshStandardMaterial||D.isMeshLambertMaterial||D.isMeshPhongMaterial?$.environment:null,ee.fog=$.fog;let ht=D.isMeshStandardMaterial||D.isMeshLambertMaterial&&!D.envMap||D.isMeshPhongMaterial&&!D.envMap;ee.envMap=B.get(D.envMap||ee.environment,ht),ee.envMapRotation=ee.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,rt===void 0&&(D.addEventListener("dispose",Mt),rt=new Map,ee.programs=rt,ee.programVariants=new Map);let Lt=rt.get(He);if(Lt!==void 0){if(ee.currentProgram===Lt&&ee.lightsStateVersion===Je)return Xf(D,Oe),Lt}else Oe.uniforms=j.getUniforms(D),I!==null&&D.isNodeMaterial&&I.build(D,se,Oe),D.onBeforeCompile(Oe,A),Lt=j.acquireProgram(Oe,He),rt.set(He,Lt),ee.uniforms=Oe.uniforms;let Qe=ee.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Qe.clippingPlanes=oe.uniform),Xf(D,Oe),ee.needsLights=dm(D),ee.lightsStateVersion=Je,ee.needsLights&&(Qe.ambientLightColor.value=ie.state.ambient,Qe.sunLights.value=ie.state.sun,Qe.sunLightShadows.value=ie.state.sunShadow,Qe.directionalLights.value=ie.state.directional,Qe.directionalLightShadows.value=ie.state.directionalShadow,Qe.spotLights.value=ie.state.spot,Qe.spotLightShadows.value=ie.state.spotShadow,Qe.rectAreaLights.value=ie.state.rectArea,Qe.ltc_1.value=ie.state.rectAreaLTC1,Qe.ltc_2.value=ie.state.rectAreaLTC2,Qe.pointLights.value=ie.state.point,Qe.pointLightShadows.value=ie.state.pointShadow,Qe.hemisphereLights.value=ie.state.hemi,Qe.sunShadowMatrix.value=ie.state.sunShadowMatrix,Qe.sunShadowCascade.value=ie.state.sunShadowCascade,Qe.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Qe.spotLightMatrix.value=ie.state.spotLightMatrix,Qe.spotLightMap.value=ie.state.spotLightMap,Qe.pointShadowMatrix.value=ie.state.pointShadowMatrix),ee.numLightProbeGrids=Hf(_.state.lightProbeGridArray),ee.currentProgram=Lt,ee.uniformsList=null,Lt}function um(D,$,se,ee,ie){let Fe=it.get(D),Je=Fe.currentProgram.id+","+ee+","+ie,Oe=Fe.programVariants.get(Je);return Oe===void 0?(Oe=oo(D,$,se),Fe.programVariants.set(Je,Oe)):(Fe.currentProgram=Oe,Fe.uniformsList=null,Fe.outputColorSpace=ee,Fe.toneMapping=ie),Oe}function Wf(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=Ws.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Xf(D,$){let se=it.get(D);se.outputColorSpace=$.outputColorSpace,se.batching=$.batching,se.batchingColor=$.batchingColor,se.instancing=$.instancing,se.instancingColor=$.instancingColor,se.instancingMorph=$.instancingMorph,se.skinning=$.skinning,se.morphTargets=$.morphTargets,se.morphNormals=$.morphNormals,se.morphColors=$.morphColors,se.morphTargetsCount=$.morphTargetsCount,se.numClippingPlanes=$.numClippingPlanes,se.numIntersection=$.numClipIntersection,se.vertexAlphas=$.vertexAlphas,se.vertexTangents=$.vertexTangents,se.toneMapping=$.toneMapping}function fm(D,$,se,ee,ie){$.isScene!==!0&&($=st),ct.resetTextureUnits();let Fe=$.fog,Je=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?$.environment:null,Oe=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Dt.workingColorSpace,He=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,rt=B.get(ee.envMap||Je,He),ht=ee.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,Lt=!!se.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),Qe=!!se.morphAttributes.position,Ct=!!se.morphAttributes.normal,hn=!!se.morphAttributes.color,Qt=yi;ee.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(Qt=A.toneMapping);let jt=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,In=jt!==void 0?jt.length:0,je=it.get(ee),Vn=_.state.lights;if(ge===!0&&(De===!0||D!==X)){let nn=D===X&&ee.id===k;oe.setState(ee,D,nn)}let Vt=!1,Ur=!1;ee.version===je.__version?je.needsLights&&je.lightsStateVersion!==Vn.state.version||ie.isBatchedMesh&&je.batching===!1||!ie.isBatchedMesh&&je.batching===!0||ie.isBatchedMesh&&je.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&je.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&je.instancing===!1||!ie.isInstancedMesh&&je.instancing===!0||ie.isSkinnedMesh&&je.skinning===!1||!ie.isSkinnedMesh&&je.skinning===!0||ie.isInstancedMesh&&je.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&je.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&je.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&je.instancingMorph===!1&&ie.morphTexture!==null||je.envMap!==rt||ee.fog===!0&&je.fog!==Fe||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==oe.numPlanes||je.numIntersection!==oe.numIntersection)||je.vertexAlphas!==ht||je.vertexTangents!==Lt||je.morphTargets!==Qe||je.morphNormals!==Ct||je.morphColors!==hn||je.morphTargetsCount!==In||je.numLightProbeGrids!==Hf(_.state.lightProbeGridArray)?Vt=!0:(je.outputColorSpace!==Oe||je.toneMapping!==Qt)&&(Ur=!0):(Vt=!0,je.__version=ee.version);let Ln=je.currentProgram;(Vt===!0||Ur===!0)&&(Ln=Ur===!0?um(ee,$,ie,Oe,Qt):oo(ee,$,ie),I&&ee.isNodeMaterial&&I.onUpdateProgram(ee,Ln,je));let ca=!1,gr=!1,Fr=!1,Ot=Ln.getUniforms(),Rn=je.uniforms;if(Ie.useProgram(Ln.program)&&(ca=!0,gr=!0,Fr=!0),ee.id!==k&&(k=ee.id,gr=!0),ca||X!==D){Ie.buffers.depth.getReversed()&&D.reversedDepth!==!0&&(D._reversedDepth=!0,D.updateProjectionMatrix()),Ot.setValue(Z,"projectionMatrix",D.projectionMatrix),Ot.setValue(Z,"viewMatrix",D.matrixWorldInverse);let Mn=Ot.map.cameraPosition;Mn!==void 0&&Mn.setValue(Z,tt.setFromMatrixPosition(D.matrixWorld)),kt.logarithmicDepthBuffer&&Ot.setValue(Z,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&Ot.setValue(Z,"isOrthographic",D.isOrthographicCamera===!0),X!==D&&(X=D,gr=!0,Fr=!0)}if(je.needsLights&&(Vn.state.sunShadowMap.length>0&&Ot.setValue(Z,"sunShadowMap",Vn.state.sunShadowMap,ct),Vn.state.directionalShadowMap.length>0&&Ot.setValue(Z,"directionalShadowMap",Vn.state.directionalShadowMap,ct),Vn.state.spotShadowMap.length>0&&Ot.setValue(Z,"spotShadowMap",Vn.state.spotShadowMap,ct),Vn.state.pointShadowMap.length>0&&Ot.setValue(Z,"pointShadowMap",Vn.state.pointShadowMap,ct)),ie.isSkinnedMesh){Ot.setOptional(Z,ie,"bindMatrix"),Ot.setOptional(Z,ie,"bindMatrixInverse");let nn=ie.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Ot.setValue(Z,"boneTexture",nn.boneTexture,ct))}ie.isBatchedMesh&&(Ot.setOptional(Z,ie,"batchingTexture"),Ot.setValue(Z,"batchingTexture",ie._matricesTexture,ct),Ot.setOptional(Z,ie,"batchingIdTexture"),Ot.setValue(Z,"batchingIdTexture",ie._indirectTexture,ct),Ot.setOptional(Z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&Ot.setValue(Z,"batchingColorTexture",ie._colorsTexture,ct));let Si=se.morphAttributes;if((Si.position!==void 0||Si.normal!==void 0||Si.color!==void 0)&&q.update(ie,se,Ln),(gr||je.receiveShadow!==ie.receiveShadow)&&(je.receiveShadow=ie.receiveShadow,Ot.setValue(Z,"receiveShadow",ie.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&$.environment!==null&&(Rn.envMapIntensity.value=$.environmentIntensity),Rn.dfgLUT!==void 0&&(Rn.dfgLUT.value=by()),gr){if(Ot.setValue(Z,"toneMappingExposure",A.toneMappingExposure),je.needsLights&&hm(Rn,Fr),Fe&&ee.fog===!0&&ce.refreshFogUniforms(Rn,Fe),ce.refreshMaterialUniforms(Rn,ee,me,Re,_.state.transmissionRenderTarget[D.id]),je.needsLights&&je.numLightProbeGrids>0){let nn=b,Mn=0;for(let Oi of _.state.lightProbeGridArray)Oi.texture!==null&&(nn.textures[Mn]=Oi.texture,nn.min[Mn]=Oi.boundingBox.min,nn.max[Mn]=Oi.boundingBox.max,nn.resolution[Mn]=Oi.resolution,nn.intensity[Mn]=Oi.intensity,Mn++);for(let Oi in nn)nn[Oi].length=Mn;Rn.probesSH.value=nn.textures,Rn.probesMin.value=nn.min,Rn.probesMax.value=nn.max,Rn.probesResolution.value=nn.resolution,Rn.probesIntensity.value=nn.intensity}Ws.upload(Z,Wf(je),Rn,ct)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&(Ws.upload(Z,Wf(je),Rn,ct),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&Ot.setValue(Z,"center",ie.center),Ot.setValue(Z,"modelViewMatrix",ie.modelViewMatrix),Ot.setValue(Z,"normalMatrix",ie.normalMatrix),Ot.setValue(Z,"modelMatrix",ie.matrixWorld),ee.uniformsGroups!==void 0){let nn=ee.uniformsGroups;for(let Mn=0,Oi=nn.length;Mn<Oi;Mn++){let Yf=nn[Mn];Ge.update(Yf,Ln),Ge.bind(Yf,Ln)}}return Ln}function hm(D,$){D.ambientLightColor.needsUpdate=$,D.sunLights.needsUpdate=$,D.sunLightShadows.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function dm(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(D,$,se){let ee=it.get(D);ee.__autoAllocateDepthBuffer=D.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),it.get(D.texture).__webglTexture=$,it.get(D.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:se,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(D,$){let se=it.get(D);se.__webglFramebuffer=$,se.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,se=0){V=D,U=$,O=se;let ee=null,ie=!1,Fe=!1;if(D){let Oe=it.get(D);if(Oe.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(Z.FRAMEBUFFER,Oe.__webglFramebuffer),te.copy(D.viewport),xe.copy(D.scissor),Ee=D.scissorTest,Ie.viewport(te),Ie.scissor(xe),Ie.setScissorTest(Ee),k=-1;return}else if(Oe.__webglFramebuffer===void 0)ct.setupRenderTarget(D);else if(Oe.__hasExternalTextures)ct.rebindTextures(D,it.get(D.texture).__webglTexture,it.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let ht=D.depthTexture;if(Oe.__boundDepthTexture!==ht){if(ht!==null&&it.has(ht)&&(D.width!==ht.image.width||D.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ct.setupDepthRenderbuffer(D)}}let He=D.texture;(He.isData3DTexture||He.isDataArrayTexture||He.isCompressedArrayTexture)&&(Fe=!0);let rt=it.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(rt[$])?ee=rt[$][se]:ee=rt[$],ie=!0):D.samples>0&&ct.useMultisampledRTT(D)===!1?ee=it.get(D).__webglMultisampledFramebuffer:Array.isArray(rt)?ee=rt[se]:ee=rt,te.copy(D.viewport),xe.copy(D.scissor),Ee=D.scissorTest}else te.copy(le).multiplyScalar(me).round(),xe.copy(Se).multiplyScalar(me).round(),Ee=Be;if(se!==0&&(ee=C),Ie.bindFramebuffer(Z.FRAMEBUFFER,ee)&&Ie.drawBuffers(D,ee),Ie.viewport(te),Ie.scissor(xe),Ie.setScissorTest(Ee),ie){let Oe=it.get(D.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+$,Oe.__webglTexture,se)}else if(Fe){let Oe=$;for(let He=0;He<D.textures.length;He++){let rt=it.get(D.textures[He]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+He,rt.__webglTexture,se,Oe)}}else if(D!==null&&se!==0){let Oe=it.get(D.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Oe.__webglTexture,se)}k=-1};function qf(D){let $=it.get(D);return($.__readFormat!==D.format||$.__readType!==D.type)&&($.__readFormat=D.format,$.__readType=D.type,$.__formatReadable=kt.textureFormatReadable(D.format),$.__typeReadable=kt.textureTypeReadable(D.type)),$}this.readRenderTargetPixels=function(D,$,se,ee,ie,Fe,Je,Oe=0){if(!(D&&D.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(He=He[Je]),Array.isArray(He)&&(He=He[0]),He){let rt=Ie.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,He);try{let ht=D.textures[Oe],Lt=ht.format,Qe=ht.type;D.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);let Ct=qf(ht);if(Ct.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ct.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-ee&&se>=0&&se<=D.height-ie&&Z.readPixels($,se,ee,ie,Pe.convert(Lt),Pe.convert(Qe),Fe)}finally{Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(D,$,se,ee,ie,Fe,Je,Oe=0){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=it.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Je!==void 0&&(He=He[Je]),Array.isArray(He)&&(He=He[0]),He)if($>=0&&$<=D.width-ee&&se>=0&&se<=D.height-ie){let rt=Ie.getBoundFramebuffer(Z.READ_FRAMEBUFFER);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,He);let ht=D.textures[Oe],Lt=ht.format,Qe=ht.type;D.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+Oe);let Ct=qf(ht);if(Ct.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ct.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,hn),Z.bufferData(Z.PIXEL_PACK_BUFFER,Fe.byteLength,Z.STREAM_READ),Z.readPixels($,se,ee,ie,Pe.convert(Lt),Pe.convert(Qe),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,rt);let Qt=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await dd(Z,Qt,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,hn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,Fe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(hn),Z.deleteSync(Qt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(D,$=null,se=0){let ee=Math.pow(2,-se),ie=Math.floor(D.image.width*ee),Fe=Math.floor(D.image.height*ee),Je=$!==null?$.x:0,Oe=$!==null?$.y:0;ct.setTexture2D(D,0),Ie.activeTexture(Z.TEXTURE0),Z.copyTexSubImage2D(Z.TEXTURE_2D,se,0,0,Je,Oe,ie,Fe),Ie.unbindTexture()},this.copyTextureToTexture=function(D,$,se=null,ee=null,ie=0,Fe=0){let Je,Oe,He,rt,ht,Lt,Qe,Ct,hn,Qt=D.isCompressedTexture?D.mipmaps[Fe]:D.image;if(se!==null)Je=se.max.x-se.min.x,Oe=se.max.y-se.min.y,He=se.isBox3?se.max.z-se.min.z:1,rt=se.min.x,ht=se.min.y,Lt=se.isBox3?se.min.z:0;else{let Ot=Math.pow(2,-ie);Je=Math.floor(D.width*Ot),Oe=Math.floor(D.height*Ot),D.isDataArrayTexture?He=Qt.depth:D.isData3DTexture?He=Math.floor(Qt.depth*Ot):He=1,rt=0,ht=0,Lt=0}ee!==null?(Qe=ee.x,Ct=ee.y,hn=ee.z):(Qe=0,Ct=0,hn=0);let jt=Pe.convert($.format),In=Pe.convert($.type),je;$.isData3DTexture?(ct.setTexture3D($,0),je=Z.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(ct.setTexture2DArray($,0),je=Z.TEXTURE_2D_ARRAY):(ct.setTexture2D($,0),je=Z.TEXTURE_2D),Ie.activeTexture(Z.TEXTURE0),Ie.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,$.flipY),Ie.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),Ie.pixelStorei(Z.UNPACK_ALIGNMENT,$.unpackAlignment);let Vn=Ie.getParameter(Z.UNPACK_ROW_LENGTH),Vt=Ie.getParameter(Z.UNPACK_IMAGE_HEIGHT),Ur=Ie.getParameter(Z.UNPACK_SKIP_PIXELS),Ln=Ie.getParameter(Z.UNPACK_SKIP_ROWS),ca=Ie.getParameter(Z.UNPACK_SKIP_IMAGES);Ie.pixelStorei(Z.UNPACK_ROW_LENGTH,Qt.width),Ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Qt.height),Ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,rt),Ie.pixelStorei(Z.UNPACK_SKIP_ROWS,ht),Ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,Lt);let gr=D.isDataArrayTexture||D.isData3DTexture,Fr=$.isDataArrayTexture||$.isData3DTexture;if(D.isDepthTexture){let Ot=it.get(D),Rn=it.get($),Si=it.get(Ot.__renderTarget),nn=it.get(Rn.__renderTarget);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,Si.__webglFramebuffer),Ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let Mn=0;Mn<He;Mn++)gr&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,it.get(D).__webglTexture,ie,Lt+Mn),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,it.get($).__webglTexture,Fe,hn+Mn)),Z.blitFramebuffer(rt,ht,rt+Je,ht+Oe,Qe,Ct,Qe+Je,Ct+Oe,Z.DEPTH_BUFFER_BIT,Z.NEAREST);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||D.isRenderTargetTexture||it.has(D)){let Ot=it.get(D),Rn=it.get($);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,N),Ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,L);for(let Si=0;Si<He;Si++)gr?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Ot.__webglTexture,ie,Lt+Si):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Ot.__webglTexture,ie),Fr?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Rn.__webglTexture,Fe,hn+Si):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Rn.__webglTexture,Fe),ie!==0?Z.blitFramebuffer(rt,ht,rt+Je,ht+Oe,Qe,Ct,Qe+Je,Ct+Oe,Z.COLOR_BUFFER_BIT,Z.NEAREST):Fr?Z.copyTexSubImage3D(je,Fe,Qe,Ct,hn+Si,rt,ht,Je,Oe):Z.copyTexSubImage2D(je,Fe,Qe,Ct,rt,ht,Je,Oe);Ie.bindFramebuffer(Z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else Fr?D.isDataTexture||D.isData3DTexture?Z.texSubImage3D(je,Fe,Qe,Ct,hn,Je,Oe,He,jt,In,Qt.data):$.isCompressedArrayTexture?Z.compressedTexSubImage3D(je,Fe,Qe,Ct,hn,Qt.width,Qt.height,He,jt,Qt.data):Z.texSubImage3D(je,Fe,Qe,Ct,hn,Je,Oe,He,jt,In,Qt):D.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,Fe,Qe,Ct,Je,Oe,jt,In,Qt.data):D.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,Fe,Qe,Ct,Qt.width,Qt.height,jt,Qt.data):Z.texSubImage2D(Z.TEXTURE_2D,Fe,Qe,Ct,Je,Oe,jt,In,Qt);Ie.pixelStorei(Z.UNPACK_ROW_LENGTH,Vn),Ie.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Vt),Ie.pixelStorei(Z.UNPACK_SKIP_PIXELS,Ur),Ie.pixelStorei(Z.UNPACK_SKIP_ROWS,Ln),Ie.pixelStorei(Z.UNPACK_SKIP_IMAGES,ca),Fe===0&&$.generateMipmaps===!0&&$.mipmapsAutoUpdate===!0&&Z.generateMipmap(je),Ie.unbindTexture()},this.initRenderTarget=function(D){it.get(D).__webglFramebuffer===void 0&&ct.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?ct.setTextureCube(D,0):D.isData3DTexture?ct.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?ct.setTexture2DArray(D,0):ct.setTexture2D(D,0),Ie.unbindTexture()},this.resetState=function(){U=0,O=0,V=null,Ie.reset(),ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Dt._getUnpackColorSpace()}};var yc=class extends br{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new mt;e.deleteAttribute("uv");let t=new pn({side:yn}),i=new pn,r=new qi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new We(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Sn(e,i,6),a=new Zt;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let l=new We(e,Zs(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new We(e,Zs(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new We(e,Zs(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new We(e,Zs(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new We(e,Zs(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new We(e,Zs(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zs(n){return new Fo({color:0,emissive:16777215,emissiveIntensity:n})}var ip=new Float64Array(1),tp=new Int32Array(ip.buffer);function rp(n,e=1e-4){e=Math.max(e,Number.EPSILON);let t=n.getIndex(),i=Object.values(n.attributes),r=0;for(let _ of i)r+=_.itemSize;let s=i.length>0?i[0].count:0,o=t?t.count:s,a=e*.5,l=Math.pow(10,Math.log10(1/e)),c=a*l,u=new Float64Array(s*r),f=0;for(let _ of i){let y=_.itemSize;for(let M=0;M<s;M++)for(let R=0;R<y;R++){let A=Math.trunc(_.getComponent(M,R)*l+c)+0;u[M*r+f+R]=A===A?A:.5}f+=y}let d=1;for(;d<s*2;)d<<=1;let h=d-1,p=new Uint32Array(d).fill(4294967295),x=new Uint32Array(s).fill(4294967295),m=new Uint32Array(s),g=new Uint32Array(o),v=0;for(let _=0;_<o;_++){let y=t?t.getX(_):_,M=x[y];if(M===4294967295){let R=y*r,A=-2128831035;for(let I=0;I<r;I++)ip[0]=u[R+I],A^=tp[0]^tp[1],A=Math.imul(A,2654435761),A^=A>>>16;A=Math.imul(A,2246822507),A^=A>>>13,A=Math.imul(A,3266489909),A^=A>>>16;let w=A&h;for(;;){let I=p[w];if(I===4294967295){m[v]=y,M=v++,p[w]=y;break}let C=I*r,N=!0;for(let L=0;L<r;L++)if(u[C+L]!==u[R+L]){N=!1;break}if(N){M=x[I];break}w=w+1&h}x[y]=M}g[_]=M}let T=m.subarray(0,v),b=new Map,S=n.clone();for(let _ in n.attributes)S.setAttribute(_,np(n.attributes[_],T,b));for(let _ in n.morphAttributes)S.morphAttributes[_]=n.morphAttributes[_].map(y=>np(y,T,b));return S.setIndex(v>65535?new Wr(g.buffer,1):new Hr(g,1)),S}function np(n,e,t=new Map){let i=n.isInterleavedBufferAttribute,r=i?n.data:n,s=i?r.stride:n.itemSize,o=i?t.get(r):void 0;if(o===void 0){let l=new r.array.constructor(e.length*s);for(let c=0;c<e.length;c++)for(let u=0;u<s;u++)l[c*s+u]=r.array[e[c]*s+u];o=i?new r.constructor(l,s,r.meshPerAttribute):new n.constructor(l,n.itemSize,n.normalized,n.meshPerAttribute),o.setUsage(r.usage),i&&t.set(r,o)}let a=i?new n.constructor(o,n.itemSize,n.offset,n.normalized):o;return a.name=n.name,i||(a.gpuType=n.gpuType),a}var Qo=new F;function vi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Qo.copy(e),Qo[i]=0,Qo.normalize();let c=.5*o/(o+a),u=1-Qo.angleTo(n)/l;return Math.sign(Qo[t])===1?u*c:a/(o+a)+c+c*(1-u)}var vc=class n extends mt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new F,c=new F,u=new F(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=f.length/6,x=new F,m=.5/o;for(let g=0,v=0;g<f.length;g+=3,v+=2)switch(l.fromArray(f,g),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[g+0]=u.x*Math.sign(l.x)+c.x*s,f[g+1]=u.y*Math.sign(l.y)+c.y*s,f[g+2]=u.z*Math.sign(l.z)+c.z*s,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:x.set(1,0,0),h[v+0]=vi(x,c,"z","y",s,i),h[v+1]=1-vi(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),h[v+0]=1-vi(x,c,"z","y",s,i),h[v+1]=1-vi(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),h[v+0]=1-vi(x,c,"x","z",s,e),h[v+1]=vi(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),h[v+0]=1-vi(x,c,"x","z",s,e),h[v+1]=1-vi(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),h[v+0]=1-vi(x,c,"x","y",s,e),h[v+1]=1-vi(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),h[v+0]=vi(x,c,"x","y",s,e),h[v+1]=1-vi(x,c,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var sn=n=>{let e=[...String(n)].reduce((t,i)=>Math.imul(t^i.codePointAt(0),16777619)>>>0,2166136261);return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}},P=(n,{r:e=.8,m:t=0,e:i,ei:r=1,mapa:s,relieve:o,rep:a,dos:l,plano:c}={})=>{let u=new pn({color:n,roughness:e,metalness:t,...i&&{emissive:i,emissiveIntensity:r},...l&&{side:wt},flatShading:!!c});return s&&(u.map=a?My(s,a):s,o&&(u.bumpMap=u.map,u.bumpScale=o)),u},My=(n,[e,t])=>{let i=n.clone();return i.wrapS=i.wrapT=On,i.repeat.set(e,t),i.needsUpdate=!0,i},Le=(n,e="#cccccc")=>n==="metal"?P(e,{m:1,r:.24}):n==="oro"?P("#ffc53d",{m:.8,r:.24,e:"#a86400",ei:.4}):n==="cristal"?new xn({color:e,roughness:.06,metalness:0,transparent:!0,opacity:.34,clearcoat:1,envMapIntensity:1.8,side:wt,depthWrite:!1}):n==="luz"?P(e,{e,ei:2.2}):n==="madera"?P("#ffffff",{mapa:gt("madera"),r:.75,relieve:1}):n==="mate"?P(e,{r:1}):new xn({color:e,roughness:.38,clearcoat:.5,clearcoatRoughness:.3});function z(n,e,t,i,r=.02){let s=new We(r>.004?new vc(n,e,t,3,Math.min(r,n/2.01,e/2.01,t/2.01)):new mt(n,e,t),i);return s.castShadow=s.receiveShadow=!0,s}var W=(n,e,t=0,i=0,r=0)=>{let s=new We(n,e);return s.castShadow=s.receiveShadow=!0,s.position.set(t,i,r),s};function yt(n,e,t,i=!0){let r=new Sn(n,e,t.length),s=new Zt;return t.forEach((o,a)=>{s.position.set(...o.p),s.rotation.set(...o.r??[0,0,0]),s.scale.set(...Array.isArray(o.s)?o.s:[o.s??1,o.s??1,o.s??1]),s.updateMatrix(),r.setMatrixAt(a,s.matrix),o.c&&r.setColorAt(a,new Te(o.c))}),r.castShadow=i,r.receiveShadow=!0,r.frustumCulled=!1,r}var cf=new Map;function gt(n){if(cf.has(n))return cf.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),r=sn(n),s=(a,l)=>{for(let c=0;c<a;c++){i.fillStyle=r()<.5?`rgba(0,0,0,${l*r()})`:`rgba(255,255,255,${l*r()})`;let u=1+r()*5;i.fillRect(r()*e,r()*e,u,u)}};if(n==="huellas"){i.fillStyle="#808080",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){let l=r()*e,c=r()*e;i.strokeStyle=`rgba(${r()<.5?60:190},${r()<.5?60:190},120,.3)`,i.lineWidth=3;for(let u=1;u<7;u++)i.beginPath(),i.ellipse(l,c,u*7,u*9,a,0,5),i.stroke()}for(let a=0;a<60;a++){let l=r()*e,c=r()*e,u=i.createRadialGradient(l,c,0,l,c,50);u.addColorStop(0,r()<.5?"rgba(20,20,20,.35)":"rgba(235,235,235,.35)"),u.addColorStop(1,"rgba(128,128,128,0)"),i.fillStyle=u,i.fillRect(l-50,c-50,100,100)}}if(n==="adoquin"){i.fillStyle="#4d525b",i.fillRect(0,0,e,e);for(let a=0;a<9;a++)for(let l=0;l<9;l++){let c=105+r()*60;i.fillStyle=`rgb(${c},${c+3},${c+10})`,i.beginPath(),i.roundRect(l*57+(a%2?28:0)-14+r()*4,a*57+3+r()*4,48+r()*5,48+r()*4,14),i.fill()}s(3e3,.12)}else if(n==="madera"){i.fillStyle="#9a6b3f",i.fillRect(0,0,e,e);for(let a=0;a<4;a++){let l=r()*20-10;i.fillStyle=`rgb(${154+l},${107+l},${63+l})`,i.fillRect(a*128,0,125,e),i.strokeStyle="#5b3a1d55";for(let c=0;c<16;c++){i.beginPath();let u=a*128+r()*122;i.moveTo(u,0),i.bezierCurveTo(u+8*r(),170,u-8*r(),340,u,e),i.lineWidth=.6+r()*1.6,i.stroke()}i.fillStyle="#3a2412",i.fillRect(a*128+125,0,3,e)}}else if(n==="ladrillo"){i.fillStyle="#c9bfae",i.fillRect(0,0,e,e);for(let a=0;a<16;a++)for(let l=-1;l<8;l++){let c=r()*34;i.fillStyle=`rgb(${228-c},${219-c},${200-c})`,i.fillRect(l*64+(a%2?32:0)+2,a*32+2,60,28)}s(2500,.08)}else if(n==="hierba"){i.fillStyle="#5aa236",i.fillRect(0,0,e,e);for(let a=0;a<7e3;a++)i.fillStyle=["#6bbb3e","#4c9230","#80cc4b","#589f38"][r()*4|0],i.fillRect(r()*e,r()*e,2,3+r()*7)}else if(n==="arena"){i.fillStyle="#ecd29a",i.fillRect(0,0,e,e),s(9e3,.1),i.strokeStyle="#c9a96a40";for(let a=0;a<26;a++){i.lineWidth=3,i.beginPath();let l=a*20;i.moveTo(0,l),i.bezierCurveTo(170,l+14,340,l-14,e,l),i.stroke()}}else if(n==="roca"){i.fillStyle="#8b8d92",i.fillRect(0,0,e,e),s(9e3,.16);for(let a=0;a<40;a++)i.fillStyle=`rgba(0,0,0,${r()*.1})`,i.beginPath(),i.ellipse(r()*e,r()*e,20+r()*60,10+r()*30,r()*3,0,7),i.fill()}else if(n==="asfalto")i.fillStyle="#4a4e56",i.fillRect(0,0,e,e),s(12e3,.13);else if(n==="baldosa"){i.fillStyle="#d9dde3",i.fillRect(0,0,e,e);for(let a=0;a<4;a++)for(let l=0;l<4;l++){let c=232+r()*14;i.fillStyle=`rgb(${c},${c},${c+3})`,i.fillRect(l*128+3,a*128+3,122,122)}}else if(n==="teja"){i.fillStyle="#ffffff",i.fillRect(0,0,e,e);for(let a=0;a<12;a++)for(let l=-1;l<12;l++){let c=190+r()*60;i.fillStyle=`rgb(${c},${c},${c})`,i.beginPath(),i.roundRect(l*43+(a%2?21:0),a*43,40,48,[0,0,18,18]),i.fill(),i.strokeStyle="#0005",i.lineWidth=3,i.stroke()}}else if(n==="ventanas"||n==="ventanas-luz"){let a=n!=="ventanas";i.fillStyle=a?"#000":"#cfd3da",i.fillRect(0,0,e,e);for(let l=0;l<8;l++)for(let c=0;c<8;c++){let u=r()<.5;i.fillStyle=a?u?["#ffd98a","#ffc66b","#fff0c4"][r()*3|0]:"#000":u?"#8fa5c0":"#6f86a3",i.fillRect(c*64+12,l*64+12,40,44),a||(i.fillStyle="#ffffff35",i.fillRect(c*64+12,l*64+12,40,10))}}else if(n==="planeta"){i.fillStyle="#2f6fc4",i.fillRect(0,0,e,e);for(let a=0;a<26;a++){i.fillStyle=["#4fa04a","#6cb35a","#c9b27a"][r()*3|0];let l=r()*e,c=90+r()*330;for(let u=0;u<14;u++)i.beginPath(),i.ellipse(l+(r()-.5)*90,c+(r()-.5)*70,10+r()*26,8+r()*18,r()*3,0,7),i.fill()}i.fillStyle="#fff",i.fillRect(0,0,e,26),i.fillRect(0,e-26,e,26);for(let a=0;a<60;a++)i.fillStyle=`rgba(255,255,255,${.25+r()*.4})`,i.beginPath(),i.ellipse(r()*e,r()*e,20+r()*50,4+r()*9,0,0,7),i.fill()}else if(n==="crateres"){i.fillStyle="#b4b6bb",i.fillRect(0,0,e,e),s(9e3,.1);for(let a=0;a<46;a++){let l=r()*e,c=r()*e,u=5+r()*r()*50;i.fillStyle="#8d9097",i.beginPath(),i.arc(l,c,u,0,7),i.fill(),i.fillStyle="#c9cbd0",i.beginPath(),i.arc(l+u*.14,c+u*.16,u*.84,0,7),i.fill(),i.fillStyle="#a4a7ad",i.beginPath(),i.arc(l+u*.05,c+u*.06,u*.74,0,7),i.fill()}}let o=new dn(t);return o.colorSpace=Nt,o.wrapS=o.wrapT=On,o.anisotropy=8,o.userData.n=n,cf.set(n,o),o}function lr(n,{fondo:e="#ffffff",letra:t="#14181f",w:i=512,h:r=320,fuente:s="Montserrat"}={}){let o=new OffscreenCanvas(i,r),a=o.getContext("2d");a.fillStyle=e,a.fillRect(0,0,i,r),a.fillStyle=t,a.textAlign="center",a.textBaseline="middle";let l=130,c;for(;l>16;l-=4){a.font=`800 ${l}px ${s}, sans-serif`,c=[];let f="";for(let d of String(n).split(/\s+/)){let h=f?f+" "+d:d;a.measureText(h).width>i*.88&&f?(c.push(f),f=d):f=h}if(c.push(f),c.length*l*1.12<r*.86&&c.every(d=>a.measureText(d).width<=i*.9))break}c.forEach((f,d)=>a.fillText(f,i/2,r/2+(d-(c.length-1)/2)*l*1.12));let u=new dn(o);return u.colorSpace=Nt,u.anisotropy=8,u}function sp(n){let e=new OffscreenCanvas(256,256),t=e.getContext("2d");t.font='200px "Segoe UI Emoji","Apple Color Emoji","Noto Color Emoji",sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(n,128,140);let i=new dn(e);return i.colorSpace=Nt,i}var is=Math.sin,$s=Math.cos,un=Math.PI,bn=(n,e,t=0,i=0,r=0,s)=>{let o=new We(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,r),s&&o.scale.set(...Array.isArray(s)?s:[s,s,s]),o.userData.hecho=!0,o},uf=(n,e)=>"#"+new Te(n).multiplyScalar(e).getHexString(),op={solapa:null,gola:!1,bufanda:!1,obi:!1,correa:null,cinto:!1,alambre:!1,sombrero:null,mono:!1,falda:null},rs=n=>!!(n.armadura||n.tunica||n.bata||n.traje);function Sy(n,e,t,i,r,s,o,a=40,l=18){let c=new Bt,u=[],f=[];for(let d=0;d<=l;d++)for(let h=0;h<=a;h++){let p=d/l,x=un+(h/a*2-1)*s*(1-.12*p),m=(e+(t-e)*p**.8)*(1+.075*p*is(h/a*un*9));u.push(is(x)*m,i+(r-i)*p,$s(x)*m*o)}for(let d=0;d<l;d++)for(let h=0;h<a;h++){let p=d*(a+1)+h;f.push(p,p+a+1,p+1,p+1,p+a+1,p+a+2)}return c.setAttribute("position",new Ke(u,3)),c.setIndex(f),c.computeVertexNormals(),bn(c,n)}function Js(n,e,t,i){let r=i.mascara,s=uf(r,.42),o="#0c0d10";n.clearRect(0,0,256,256),n.lineCap="round",n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.moveTo(128,20),n.lineTo(128,74),n.stroke();for(let a of[-1,1]){n.save(),n.translate(128+a*46,110),n.scale(a,1),n.fillStyle=o,n.beginPath(),n.moveTo(-26,4),n.lineTo(26,e==="triste"||e==="miedo"?0:-16),n.lineTo(30,14),n.lineTo(-18,20),n.closePath(),n.fill(),t&&(n.fillStyle="#ffffff",n.beginPath(),n.ellipse(2,5,11,6,-.12,0,7),n.fill(),n.fillStyle=i.brillo??"#3a2a1c",n.beginPath(),n.arc(0,5,5.5,0,7),n.fill()),n.strokeStyle=s,n.lineWidth=7,n.beginPath(),n.moveTo(-32,-8),n.lineTo(32,e==="triste"?-16:-32),n.stroke(),n.lineWidth=4,n.beginPath(),n.moveTo(-14,40),n.lineTo(38,66),n.stroke(),n.fillStyle=s;for(let[l,c]of[[62,-36],[66,6],[58,52],[40,96]])n.beginPath(),n.arc(l,c,5,0,7),n.fill();n.restore()}n.fillStyle=o,n.beginPath(),n.roundRect(86,186,84,28,7),n.fill(),n.fillStyle=r;for(let a=1;a<6;a++)n.fillRect(86+a*14-2,186,4,28)}var Ty=n=>{let e=new $t;for(let t=0;t<10;t++){let i=un/2+t*un/5,r=t%2?n*.42:n;e[t?"lineTo":"moveTo"]($s(i)*r,is(i)*r)}return new Yn(e,{depth:n*.12,bevelEnabled:!1})};function js(n,{K:e,tr:t,cab:i,cad:r,bra:s,pie:o,cy:a,P:l,M:c}){let[u,f,d]=e.cab,h=e.ez??.6,p=Math.max(...l.filter(b=>b[1]>e.hy*.5).map(b=>b[0]),.1),x=Math.max(e.sb+e.brazo[2],p),m=b=>(b.side=wt,b),g=e.cad+e.hy,v=()=>Le("oro"),T=b=>{for(let S=1;S<l.length;S++)if(l[S][1]>=b){let[_,y]=l[S-1],[M,R]=l[S];return(_+(M-_)*(b-y)/Math.max(.001,R-y))*h}return p*h};if(n.armadura){let b=c(n.armadura,{m:.72,r:.34}),S=c(uf(n.armadura,.5),{m:.6,r:.45});for(let _ of[0,1]){let y=bn(new fe(1,24,14,0,2*un,0,un*.56),b,0,-.01,0,[e.brazo[2]*1.75,e.brazo[2]*1.6,e.brazo[2]*1.75]),M=bn(new pe(e.brazo[3]*1.65,e.brazo[3]*1.35,e.brazo[1]*.72,20),b,0,-e.brazo[1]*.52,0),R=bn(new qe(e.brazo[3]*1.55,e.brazo[3]*.2,8,24),S,0,-e.brazo[1]*.18,0);R.rotation.x=un/2,s[_].add(y),s[_].b.add(M,R);let[,A,,w]=e.pierna,I=bn(new pe(w*1.75,w*1.5,A*.74,20),b,0,-A*.5,0),C=bn(new fe(w*1.7,18,12),S,0,0,w*.35);o[_].b.add(I,C)}for(let _ of[.12,.3]){let y=bn(new qe(T(e.hy*_)/h*1.02,p*.035,8,40),S,0,e.hy*_,0);y.rotation.x=un/2,y.scale.y=h,t.add(y)}}if(n.tunica){let b=m(c(n.toga??n.tunica)),S=["sentado","cae","corre"].includes(n.hace),_=Math.max(l[2][0],.12)*1.08,y=Math.max(_*1.32,(e.sp+e.pierna[2])*1.3),M=e.cad*(S?.42:.9),R=bn(new Ut([[_,.12],[Math.max(_*1.1,y*.86),0],[y*.92,-M*.22],[y*.94,-M*.7],[y,-M]].reverse().map(w=>new ae(...w)),36),b);R.scale.z=1,r.traverse(w=>{w.isMesh&&w!==R&&w.parent===r&&(w.visible=!1)});let A=bn(new qe(_*1.03,_*.13,8,36),c(n.cinturon??uf(n.tunica,.5)),0,e.cinto??.08,0);A.rotation.x=un/2,A.scale.y=Math.max(h,.75),r.add(R,A)}if(n.pecho){let b=e.hy*.7,S=T(b)+.006,_=c(n.pecho_color??"#ffffff",{r:.5}),y=n.pecho==="estrella"?bn(Ty(p*.42),_,0,b,S):n.pecho==="franjas"?new Y:bn(new pe(p*.34,p*.34,.02,32),_,0,b,S);if(n.pecho==="circulo"?y.rotation.x=un/2-.2:y.rotation.x=-.16,n.pecho==="franjas"){y.rotation.x=0;for(let M=-2;M<=2;M++){let R=M*.3,A=l[3]?l[3][0]*1.03:p*.9,w=bn(new zt(p*.055,e.hy*.26,4,8),_,is(R)*A,e.hy*.22,$s(R)*A*h);w.rotation.y=R,y.add(w)}}t.add(y)}if(n.capa){let b=m(c(n.capa,{r:.95})),S=new Y,_=e.hy+e.brazo[2]*.6;S.position.y=_,S.add(Sy(b,x*1.02,x*1.5,0,-g*.93,un*.4,.72)),t.add(S),S.userData.capa=!0;let y=bn(new qe(p*.72,e.brazo[2]*.75,12,36),b,0,Math.min(e.cuello,_+e.brazo[2]*.3),-.01);y.rotation.x=un/2+.12,y.scale.y=Math.max(h,.7)*1.05,t.add(y);for(let M of[-1,1]){let R=bn(new pe(p*.13,p*.13,p*.08,22),v(),M*p*.55,_-e.brazo[2]*.3,p*h*.86+.02);R.rotation.x=un/2-.25,t.add(R)}}if(n.capucha){let b=m(c(n.capucha,{r:.95})),S=.86,_=bn(new fe(1,40,24,un/2+S,2*un-2*S,0,un*.86),b,0,a+f*.06,-d*.08,[u*1.27,f*1.27,d*1.34]);i.add(_);let y=[];for(let R=0;R<=24;R++){let A=.1+R/24*un*.76,w=is(A);y.push([-$s(un/2+S)*w*u*1.27,$s(A)*f*1.27,is(un/2+S)*w*d*1.34])}let M=[...y].reverse().map(([R,A,w])=>new F(-R,A,w)).concat(y.map(R=>new F(...R)));i.add(bn(new on(new cn(M),80,u*.13,10),b,0,a+f*.06,-d*.08)),i.add(bn(new fe(1,28,14,0,2*un,0,un/2),b,0,a+f*.5,-d*.3,[u*1.1,f*.92,d*1.12]))}if(n.corona){let b=v(),S=a+f*.72,_=9;i.add(bn(new pe(u*.98,u*.92,f*.26,36,1,!0),m(b),0,S,-d*.04));for(let y=0;y<_;y++){let M=y/_*2*un;i.add(bn(new dt(u*.17,f*.42,8),b,is(M)*u*.97,S+f*.32,$s(M)*u*.97-d*.04))}}if(n.escudo){let b=new Y,S=e.brazo[1]*1.15;[[1,n.escudo],[.76,"#f1f1ee"],[.54,n.escudo],[.32,"#f1f1ee"]].forEach(([_,y],M)=>{let R=bn(new pe(S*_,S*_,.03,48),c(y,{m:.35,r:.4}),0,M*.012,0);b.add(R)}),b.rotation.z=un/2,b.position.set(-e.brazo[3]*1.8,-e.brazo[1]*.5,0),s[0].b.add(b)}}var Gt=Math.PI,Rt=Math.sin,An=Math.cos,os=(n,e)=>"#"+new Te(n).multiplyScalar(e).getHexString(),up=`float h3(vec3 p){p=fract(p*.3183099+vec3(.71,.113,.419));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fb(vec3 p){return n3(p)*.5+n3(p*2.03)*.27+n3(p*4.1)*.15+n3(p*8.3)*.08;}`;function si(n,e="mundo",t=!1){if(n.userData.gastado||!n.isMeshStandardMaterial)return n;n.userData.gastado=e;let i=e==="mundo",r=n.onBeforeCompile;n.onBeforeCompile=(o,a)=>{r?.call(n,o,a),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vGp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
${i?`vec4 gw=vec4(transformed,1.);
#ifdef USE_INSTANCING
gw=instanceMatrix*gw;
#endif
vGp=(modelMatrix*gw).xyz;`:"vGp=position;"}`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vGp;
`+up).replace("#include <color_fragment>",`#include <color_fragment>
`+(i?`float gA=fb(vGp*1.1),gB=fb(vec3(vGp.x*7.,vGp.y*.9,vGp.z*7.)),gC=n3(vGp*38.);diffuseColor.rgb*=${t?".85+.22":".66+.5"}*gA;diffuseColor.rgb*=1.-${t?".07":".3"}*smoothstep(.5,.78,gB);diffuseColor.rgb*=.93+.14*gC;diffuseColor.rgb*=mix(${t?".86":".62"},1.,smoothstep(-.05,.9,vGp.y+gA*.5));`:e==="tela"?"float gA=fb(vGp*7.),gC=n3(vGp*150.);diffuseColor.rgb*=.88+.22*gA;diffuseColor.rgb*=.96+.08*gC;":"float gA=fb(vGp*9.);diffuseColor.rgb*=.93+.13*gA;")).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor*(${i?".72+.6*gB":".9+.2*gA"}),.05,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{float gh=${i?"fb(vGp*9.)*.02+gC*.004":e==="tela"?"gC*.0005+fb(vGp*14.)*.004":"fb(vGp*40.)*.0008"};vec3 gx=dFdx(-vViewPosition),gy=dFdy(-vViewPosition);vec3 r1=cross(gy,normal),r2=cross(normal,gx);float dt=dot(gx,r1);vec3 gg=sign(dt)*(dFdx(gh)*r1+dFdy(gh)*r2);normal=normalize(abs(dt)*normal-gg);}`)};let s=n.customProgramCacheKey?.bind(n);return n.customProgramCacheKey=()=>"gastado"+e+t+(s?.()??""),n.needsUpdate=!0,n}var cr=(n,e=.92)=>si(P(n,{r:e}),"tela"),ap=n=>si(P(n,{r:.55}),"piel"),lp=new Map;function mn(n,e,t,i,{r=.035,arruga:s=.009,canale:o=0,s:a=0,baja:l=0}={}){let c=[n,e,t,r,s,o,a,l].join(),u=lp.get(c);if(!u){u=new mt(n,e,t,o?48:18,o?3:26,o?24:12),u.deleteAttribute("uv"),u.deleteAttribute("normal"),u=rp(u,1e-5);let d=u.attributes.position,h=new F,p=new F,x=[n/2-r,e/2-r,t/2-r];for(let m=0;m<d.count;m++){h.fromBufferAttribute(d,m);let g=new F(...["x","y","z"].map((_,y)=>Math.max(-x[y],Math.min(x[y],h[_]))));p.copy(h).sub(g),p.lengthSq()>1e-10&&(p.normalize(),h.copy(g).addScaledVector(p,r));let v=Math.atan2(h.x/n,h.z/t),T=h.y/e,b=s*(Rt(T*23+1.7*Rt(v*2+a)+a)*.55+Rt(T*41+2.3*Rt(v*3+a*2)+a*3)*.3+Rt(v*5+T*9+a)*.35)*(.5+.8*Math.max(0,l?.5-T:.6)),S=new F(p.x,p.y*.3,p.z);h.addScaledVector(S,b+(o?o*Rt(Math.abs(p.z)>Math.abs(p.x)?h.x*190:h.z*190):0)),d.setXYZ(m,h.x,h.y,h.z)}u.computeVertexNormals(),lp.set(c,u)}let f=new We(u,i);return f.castShadow=f.receiveShadow=!0,f.userData.hecho=!0,f}function wy(n,e,t,i,r){n.clearRect(0,0,256,256);let s="#17120f",o=124,a=e==="miedo"||e==="sorpresa";n.lineCap=n.lineJoin="round";for(let c of[-1,1]){let u=128+c*37;if(!t||e==="feliz"&&i>.5)n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.moveTo(u-12,o+3),n.quadraticCurveTo(u,o+(t?-11:9),u+12,o+3),n.stroke();else if(a&&(n.fillStyle="#f7f3ec",n.beginPath(),n.ellipse(u,o,17,23,0,0,7),n.fill(),n.strokeStyle=s,n.lineWidth=3,n.stroke()),n.fillStyle=s,n.beginPath(),n.ellipse(u,o,a?7:10.5,a?9:20,0,0,7),n.fill(),n.fillStyle="#ffffff",n.beginPath(),n.ellipse(u-3,o-(a?4:8),a?2:3.2,a?2.4:4.6,0,0,7),n.fill(),e==="enfado"||e==="triste"){n.globalCompositeOperation="destination-out",n.beginPath();let p=e==="enfado"?1:-1;n.moveTo(u-c*20,o-8+p*8),n.lineTo(u+c*20,o-14-p*4),n.lineTo(u+c*20,o-32),n.lineTo(u-c*20,o-32),n.closePath(),n.fill(),n.globalCompositeOperation="source-over"}let[f,d]={enfado:[10,-7],triste:[-9,5],miedo:[-11,1],sorpresa:[-12,-12],duda:c<0?[2,2]:[-9,-12],feliz:[-3,-2]}[e]??[0,0],h=o-37;n.strokeStyle=os(r.pelo,.55),n.lineWidth=6,n.beginPath(),n.moveTo(u-c*14,h+f),n.lineTo(u+c*15,h+d),n.stroke(),n.strokeStyle="#d8574a88",n.lineWidth=3;for(let p=0;p<3;p++)n.beginPath(),n.moveTo(u+c*14+p*7,o+25),n.lineTo(u+c*14+p*7-4,o+36),n.stroke();r.gafas&&(n.strokeStyle="#1d2026",n.lineWidth=5,n.beginPath(),n.roundRect(u-26,o-25,52,50,14),n.stroke())}r.gafas&&(n.beginPath(),n.moveTo(117,o-3),n.lineTo(139,o-3),n.stroke());let l=171;if(n.strokeStyle=s,n.lineWidth=5,r.barba){let c=u=>190-46*Math.min(1,Math.abs(u-128)/128)**2.4*1;n.fillStyle=r.pelo,n.beginPath(),n.moveTo(0,256);for(let u=0;u<=256;u+=8)n.lineTo(u,c(u)+(u/8%2?5:-3));n.lineTo(256,256),n.closePath(),n.fill(),n.lineWidth=2;for(let u=0;u<190;u++){let f=u*61.8%256,d=c(f)+4+u*37%70;n.strokeStyle=u%2?"#ffffff2c":"#00000038",n.beginPath(),n.moveTo(f,d),n.lineTo(f+(f-128)*.03,d+13),n.stroke()}n.fillStyle=r.pelo,n.strokeStyle=s,n.lineWidth=5,n.beginPath(),n.ellipse(128,l-11,27,6,0,0,7),n.fill()}if(i>.15)n.fillStyle="#3a0f12",n.beginPath(),n.ellipse(128,l,a?9:13,3+10*i,0,0,7),n.fill(),i>.5&&(n.fillStyle="#b84a50",n.beginPath(),n.ellipse(128,l+6*i,7,3.4*i,0,0,7),n.fill());else{let c={feliz:11,triste:-9,enfado:-5,miedo:-4,sorpresa:0}[e]??1;n.beginPath(),n.moveTo(113,l-c*.3),n.quadraticCurveTo(128,l+c,143,l-c*.3-(e==="duda"?5:0)),n.stroke()}}var Ay=(()=>{let n;return()=>{if(n)return n;n=new dt(1,1,6,7),n.translate(0,.5,0);let e=n.attributes.position;for(let t=0;t<e.count;t++){let i=e.getY(t),r=(i<.35,1);e.setXYZ(t,e.getX(t)*r*(1.15-.15*i),i,e.getZ(t)*.42-.42*i*i*4)}return n.computeVertexNormals(),n}})(),ri=.272,_c=.25,ss=.25;function Ey(n,e,t){let i=e.peinado??"revuelto",r=[],s=new Te(e.pelo),o=new F(0,1,0),a=(d,h)=>{let p=new F(Rt(h)*Rt(d),An(h),Rt(h)*An(d)),x=v=>{let T=new F(Rt(v)*Rt(d),An(v),Rt(v)*An(d)),b=((Math.abs(Rt(v))/ri)**4+(Math.abs(An(v))/_c)**4)**-.25;return T.multiplyScalar(b)},m=x(h),g=x(h+.05).sub(m).normalize();return{P:m,t:g,n:p}},l=(d,h,p,x,m,g=0)=>{let{P:v,t:T,n:b}=a(d,h),S=new F().crossVectors(b,T),_=T.clone().multiplyScalar(An(m)).addScaledVector(b,Rt(m)).addScaledVector(S,g).normalize(),y=new F().crossVectors(_,b).normalize(),M=new F().crossVectors(y,_),R=new Pt().makeBasis(y,_,M),A={};s.getHSL(A),r.push({q:new pi().setFromRotationMatrix(R),p:v.addScaledVector(b,-.012),s:[x,p,x],c:new Te().setHSL(A.h+(t()-.5)*.02,A.s*(.8+.3*t()),Math.min(.92,A.l*(.62+.75*t())))})},c=e.gorro,u=d=>Math.abs(Math.atan2(Rt(d),An(d)))<1.05,f=()=>{let d=[[ri+.012,.375],[ri+.012,.425]];for(let p=1;p<=8;p++)d.push([ri-.073+.085*An(p/8*Gt/2),.427+.085*Rt(p/8*Gt/2)]);d.push([.001,.515]),n.add(W(new Ut(d.map(p=>new ae(...p)),40),si(P(os(e.pelo,.7),{r:.85}),"piel")));let h=W(new pe(ri*1.02,ri*.98,.26,28,1,!0,Gt*.5+.5,Gt-1),cr(os(e.pelo,.5)),0,ss+.02,0);n.add(h)};if(i==="rizado"){f();let d=[];for(let h=0;h<230;h++){let p=t()*2*Gt,x=Math.abs(Math.atan2(Rt(p),An(p)))<1.35?t()*1.02:t()*1.62;if(c&&x<1)continue;let{P:m,n:g}=a(p,x);d.push({p:m.addScaledVector(g,.01+t()*.045).toArray().map((v,T)=>v+(T===1?ss:0)),s:.03+t()*.032,c:s.clone().multiplyScalar(.6+.8*t())})}n.add(yt(new Ht(1,2),si(P("#ffffff",{r:.8}),"tela"),d))}else if(i!=="calvo"){let d=i==="corto"||i==="mono",h=i==="cresta",p=[[.12,10],[.38,16],[.66,22],[.95,26],[1.25,24],[1.55,20],[1.8,16]];for(let[g,v]of p)for(let T=0;T<v;T++){let b=T/v*2*Gt+t()*.3,S=g+(t()-.5)*.2;if(u(b)&&S>.8||c&&S<1.05)continue;if(h&&Math.abs(Rt(b))*Rt(S)>.42&&S<1.1){l(b,S,.09,.03,.1);continue}let y=i==="largo"&&S>.9?.42+t()*.18:h?.24+t()*.08:d?.13+t()*.05:.19+t()*.11,M=h?1.15:i==="largo"?.08+t()*.12:d?.12+t()*.2:S<.8?.35+t()*.6:.2+t()*.4;l(b,S,y,.062+t()*.034,M,(t()-.5)*(d||i==="largo"?.4:.9))}if(!h)for(let g=0;g<15;g++){let v=(g/14-.5)*2.3+(t()-.5)*.08;l(v,c?1:.82+t()*.12,(d?.09:.105)+t()*.065,.058+t()*.026,.12+t()*.16,(t()-.5)*.5)}let x=new Sn(Ay(),si(P("#ffffff",{r:.7,dos:!0}),"piel"),r.length),m=new Pt;if(r.forEach((g,v)=>{m.compose(g.p.setY(g.p.y+ss),g.q,new F(...g.s)),x.setMatrixAt(v,m),x.setColorAt(v,g.c)}),x.castShadow=x.receiveShadow=!0,x.frustumCulled=!1,n.add(x),f(),i==="mono"){let g=[];for(let v=0;v<60;v++){let T=t()*7,b=Math.acos(2*t()-1);g.push({p:[Rt(b)*An(T)*.1,.55+An(b)*.09,-.16+Rt(b)*Rt(T)*.1],s:[.035,.05,.035],r:[T,b,0],c:s.clone().multiplyScalar(.6+.7*t())})}n.add(yt(new Ht(1,1),si(P("#ffffff",{r:.7}),"tela"),g))}}if(c){let d=cr(typeof e.gorro=="string"?e.gorro:os(e.ropa,.7)),h=new Ut([[.001,.3],[.1,.29],[.2,.25],[.275,.16],[.295,.04]].reverse().map(g=>new ae(...g)),60),p=h.attributes.position;for(let g=0;g<p.count;g++){let v=Math.atan2(p.getX(g),p.getZ(g)),T=1+.014*Rt(v*34);p.setX(g,p.getX(g)*T),p.setZ(g,p.getZ(g)*T)}h.computeVertexNormals();let x=W(h,d,0,ss+.07,-.01),m=W(new qe(.29,.034,10,60),d,0,ss+.13,-.01);m.rotation.x=Gt/2,m.scale.z=1.7,n.add(x,m)}}var cp=["sudadera","chaqueta","sudadera","jersey","camiseta"];function fp(n){let e=n,t=sn(n.nombre+"barrio"),i=rs(n),r=new Y,s=[...String(n.nombre)].reduce((V,k)=>V*31+k.codePointAt(0)>>>0,7);i&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&os(n.armadura,.55))??n.pantalon});let o=i?n.traje&&!n.pecho&&!n.tunica&&!n.bata?"traje":"liso":cp.includes(n.prenda)?n.prenda:n.pecho?"jersey":n.nombre?.startsWith("Vecino")?cp[s%5]:"sudadera",a=n.armadura&&!n.tunica?si(P(n.ropa,{m:.7,r:.4}),"piel"):cr(n.ropa),l=cr(os(n.ropa,.74)),c=cr(n.pantalon,.95),u=ap(n.mascara??n.piel),f=n.armadura?si(P(os(n.armadura,.55),{m:.6,r:.45}),"piel"):ap(n.piel),d=cr("#e4ddd0"),h=new Y;h.position.y=.8,r.add(h);let p=new Y;h.add(p);let x=(V,k,X=0,te=0,xe=0,Ee=0,K=0)=>(k.position.set(X,te,xe),k.rotation.set(Ee,0,K),V.add(k),k);if(o==="chaqueta"||o==="traje"){x(p,mn(.76,.79,.38,o==="traje"?cr("#e9e6de"):d,{s:s%7,arruga:.005}),0,.4,0);for(let V of[-1,1])x(p,mn(o==="traje"?.335:.3,.82,.44,a,{s:V+s%5,r:.04,arruga:o==="traje"?.003:.011}),V*(o==="traje"?.244:.262),.4,0),o==="traje"&&x(p,mn(.09,.44,.03,l,{r:.012,arruga:0}),V*.1,.56,.222,0,V*-.2);if(x(p,mn(.8,.82,.2,a,{s:3,arruga:.006}),0,.4,-.125),o==="traje"){let V=si(P("#8f2226",{r:.5}),"tela");x(p,mn(.085,.46,.02,V,{r:.008,arruga:0}),0,.47,.2),x(p,mn(.1,.07,.035,V,{r:.012,arruga:0}),0,.73,.2)}else{let V=W(new qe(.235,.05,10,40,Gt*1.45),a,0,.8,-.02);V.rotation.set(Gt/2,0,Gt*.77+Gt/2+0),p.add(V);for(let k of[-1,1])for(let X=0;X<14;X++)x(p,z(.012,.02,.012,P("#b9b4a6",{m:.8,r:.35}),.002),k*.118,.04+X*.055,.226)}}else if(x(p,mn(.8,.8,.41,a,{s:s%7,r:.045,arruga:o==="camiseta"?.006:.011,baja:1}),0,.4,0),o!=="liso"&&o!=="camiseta"&&x(p,mn(.79,.085,.405,l,{canale:.004,arruga:0,r:.03}),0,.03,0),o==="sudadera"){let V=x(p,mn(.46,.2,.035,a,{r:.016,arruga:.003}),0,.2,.213);V.scale.y=1;for(let X of[-1,1])x(p,mn(.012,.17,.02,l,{r:.004,arruga:0}),X*.222,.215,.225,0,X*-.22);let k=W(new qe(.235,.062,12,44),a,0,.8,-.015);k.rotation.x=Gt/2-.16,k.scale.set(1.12,.86,1.1),p.add(k),x(p,mn(.5,.3,.13,a,{r:.06,arruga:.012,s:2}),0,.67,-.25,.1);for(let X of[-1,1])x(p,W(new pe(.0095,.0095,.23,8),d),X*.085,.6,.222,-.02,X*.05),x(p,W(new pe(.013,.013,.035,8),P("#8d8a82",{m:.8,r:.3})),X*.091,.475,.224)}else if(o==="jersey"||o==="camiseta"){let V=W(new qe(.225,.028,10,40),l,0,.8,0);if(V.rotation.x=Gt/2,V.scale.y=.78,p.add(V),o==="jersey"&&!n.pecho)for(let k of[.42,.5])x(p,mn(.808,.05,.42,k<.45?d:l,{r:.03,arruga:.006}),0,k,0)}let m=new Y;m.position.y=.8,p.add(m);let g=.085,v=[[.001,0],[ri-g,0]];for(let V=1;V<=8;V++)v.push([ri-g+g*Rt(V/8*Gt/2),g-g*An(V/8*Gt/2)]);for(let V=0;V<=8;V++)v.push([ri-g+g*An(V/8*Gt/2),_c*2-g+g*Rt(V/8*Gt/2)]);v.push([.001,_c*2]);let T=W(new Ut(v.map(V=>new ae(...V)),48),u);m.add(T);let b=new OffscreenCanvas(512,512),S=b.getContext("2d");S.scale(2,2);let _=new dn(b);_.colorSpace=Nt,_.anisotropy=8;let y=1.86,M=new We(new pe(ri+.002,ri+.002,.46,40,1,!0,-y/2,y),new pn({map:_,transparent:!0,depthWrite:!1,roughness:.6}));M.position.y=ss,m.add(M),!n.capucha&&!n.mascara&&Ey(m,n,t);let R=(V,k)=>{let X=new Y,te=new Y;return te.position.y=-V,X.add(te),X.b=te,X},A=o==="camiseta",w=o==="traje"||A?.004:.013,I=[-1,1].map(V=>{let k=R(.2,.4);x(k,mn(.385,.44,.4,a,{s:V+3,r:.045,arruga:w}),0,-.02,0);let X=k.b;return A?x(X,mn(.35,.4,.365,f,{r:.045,arruga:0}),0,-.2,0):(x(X,mn(.375,.3,.39,a,{s:V+9,r:.045,arruga:w*1.2,baja:1}),0,-.125,0),x(X,mn(.35,.07,.365,l,{canale:o==="traje"?0:.004,r:.025,arruga:0}),0,-.285,0),x(X,mn(.325,.13,.34,f,{r:.045,arruga:0}),0,-.36,0)),k.position.set(V*.597,.6,0),p.add(k),k}),C=cr(["#2b2a2c","#7a2a26","#3c4a63","#5a4532"][s%4],.7),N=si(P("#ded8ca",{r:.8}),"tela"),L=[-1,1].map(V=>{let k=R(.4,.4);return x(k,mn(.392,.43,.4,c,{s:V+5,r:.04,arruga:.008}),0,-.195,0),x(k.b,mn(.4,.31,.41,c,{s:V+11,r:.04,arruga:.015,baja:1}),0,-.14,0),x(k.b,mn(.37,.1,.46,C,{r:.04,arruga:0}),0,-.325,.03),x(k.b,mn(.385,.04,.48,N,{r:.012,arruga:0}),0,-.38,.03),k.position.set(V*.2,0,0),h.add(k),k});(i||n.pecho||n.capa||n.corona||n.escudo||n.capucha)&&js({...e,traje:e.traje},{K:{cinto:.15,cab:[ri,_c,ri],cuello:.8,hy:.8,sb:.6,brazo:[.4,.4,.21,.2],pierna:[.4,.4,.2,.2],sp:.2,cad:.8,ez:.52},tr:p,cab:m,cad:h,bra:I,pie:L,cy:ss,P:[[0,-.05],[.38,-.02],[.4,.05],[.4,.4],[.4,.74],[.24,.8],[0,.81]],M:(V,k={})=>si(P(V,{r:.85,...k}),"tela")}),n.mochila&&x(p,mn(.56,.6,.24,cr("#8a6a3c"),{r:.07}),0,.4,-.33),n.ser==="nino"&&r.scale.setScalar(.74);let U="";return{g:r,cad:h,tr:p,cab:m,bra:I,pie:L,pinta:(V,k,X)=>{let te=V+k+X.toFixed(1);te!==U&&(U=te,n.mascara?Js(S,V,k,n):wy(S,V,k,X,n),_.needsUpdate=!0)},alto:n.ser==="nino"?1.55:2.1}}var ff=new Map;function Cy(n){if(ff.has(n))return ff.get(n);let e=512,t=new OffscreenCanvas(e,e),i=t.getContext("2d"),r=sn(n),s=a=>`rgb(${a},${a},${a})`;if(n==="tablones")for(let a=0;a<16;a++){i.fillStyle=s(205+r()*40),i.fillRect(0,a*32,e,32);let l=i.createLinearGradient(0,a*32,0,a*32+32);l.addColorStop(0,"#0009"),l.addColorStop(.16,"#0000"),l.addColorStop(1,"#fff3"),i.fillStyle=l,i.fillRect(0,a*32,e,32);for(let c=0;c<12;c++)i.fillStyle=`rgba(0,0,0,${r()*.12})`,i.fillRect(r()*e,a*32+4+r()*26,40+r()*160,1)}if(n==="pizarras")for(let a=0;a<16;a++)for(let l=-1;l<12;l++)i.fillStyle=s(110+r()*110),i.fillRect(l*46+(a%2?23:0),a*32,45,31),i.fillStyle="#0007",i.fillRect(l*46+(a%2?23:0),a*32+27,45,5);if(n==="cesped"){i.fillStyle="#5a6a3a",i.fillRect(0,0,e,e);for(let a=0;a<15e3;a++)i.fillStyle=["#6f7c43","#4b5b30","#808a4e","#3f4c2a","#8d8a55"][r()*5|0],i.fillRect(r()*e,r()*e,1.4,3+r()*6)}if(n==="losas")for(let a=0;a<4;a++)for(let l=0;l<4;l++){i.fillStyle=s(165+r()*35),i.fillRect(l*128,a*128,128,128),i.strokeStyle="#0008",i.lineWidth=4,i.strokeRect(l*128,a*128,128,128);for(let c=0;c<160;c++)i.fillStyle=`rgba(0,0,0,${r()*.13})`,i.fillRect(l*128+r()*124,a*128+r()*124,2,2)}let o=new dn(t);return o.colorSpace=Nt,o.wrapS=o.wrapT=On,o.anisotropy=8,ff.set(n,o),o}var Pr=(n,e,t,i,r=.9)=>{let s=Cy(e).clone();s.repeat.set(t,i),s.needsUpdate=!0;let o=P(n,{r});return o.map=o.bumpMap=s,o.bumpScale=2.4,o},Yt=(n,e,t=0,i=0,r=0,s=0)=>(e.position.set(t,i,r),e.rotation.y=s,n.add(e),e);function Ry(n,e){let t=new Y,i=3.6+n()*1.2,r=2.9+(n()<.5?1.7:0),s=4.4+n(),o=1.5+n()*.7,a=["#8f9c8a","#a08a6a","#6f8590","#9a6a58","#b3aa94","#5f7468"][n()*6|0],l=Pr(a,"tablones",1,r/2.2),c=P("#d6cfbf",{r:.85}),u=Pr(["#5d4a44","#4a4f57","#7a4238"][n()*3|0],"pizarras",2,1.6);Yt(t,z(i,r,s,l,0),0,r/2,0),Yt(t,z(i+.12,.3,s+.12,P("#77736a",{r:1}),0),0,.15,0);for(let g of[-1,1])for(let v of[-1,1])Yt(t,z(.12,r,.12,c,0),g*i/2,r/2,v*s/2);let f=new $t;f.moveTo(-i/2,0),f.lineTo(i/2,0),f.lineTo(0,o),f.closePath();let d=new We(new Yn(f,{depth:s,bevelEnabled:!1}),Pr(a,"tablones",.45,.45));d.castShadow=!0,Yt(t,d,0,r,-s/2);let h=Math.hypot(i/2+.3,o*(1+.6/i)),p=Math.atan2(o,i/2);for(let g of[-1,1]){let v=z(h,.1,s+.7,u,0);v.rotation.z=-g*p,v.position.set(g*(i/4+.06),r+o/2-.01,0),t.add(v)}let x=(g,v,T,b,S=1)=>{let _=new Y,y=e&&n()<.62,M=y?P("#ffcf85",{e:"#ff9d3a",ei:1.5+n()}):P("#26323c",{r:.12,m:.3});Yt(_,z(.72*S,.95*S,.05,M,0));for(let[R,A,w,I]of[[.86,.08,0,.5],[.92,.1,0,-.5],[.08,1.05,-.4,0],[.08,1.05,.4,0],[.72,.035,0,0],[.035,.95,0,0]])Yt(_,z(R*S,A*S,.1,c,0),w*S,I*S,.03);Yt(t,_,g,v,T,b)};for(let g of r>4?[1.55,3.7]:[1.55]){x(-i*.28,g,s/2+.02,0),x(i*.28,g,s/2+.02,0);for(let v of[-s*.25,s*.2])x(i/2+.02,g,v,Gt/2),x(-i/2-.02,g,v,-Gt/2)}x(0,r+o*.36,s/2+.02,0,.62),Yt(t,z(.95,2,.08,P(["#5b2f24","#2f4a4a","#4a3a28"][n()*3|0],{r:.7}),.01),0,1.2,s/2+.04);for(let g of[-.54,.54])Yt(t,z(.1,2.1,.12,c,0),g,1.2,s/2+.06);Yt(t,z(2,.12,1.1,P("#8a8478",{r:1}),0),0,.2,s/2+.5);let m=z(2.2,.08,1.2,u,0);m.rotation.x=.18,m.position.set(0,2.55,s/2+.5),t.add(m);for(let g of[-.95,.95])Yt(t,z(.1,2.3,.1,c,0),g,1.35,s/2+.95);return Yt(t,z(.5,1.5,.5,Pr("#8a5a48","pizarras",.5,1),0),i*.26,r+o*.75,-s*.2),t}function hf(n){let e=new Y,t=1.5+n()*.8,i=W(new pe(.09,.17,t+.5,9),P("#4d3d2e",{r:1}),0,t/2,0),r=[],s=["#4a5f34","#5b6b35","#3f5531","#6d7038"][n()*4|0];e.add(i);let o=[...Array(6)].map(()=>[(n()-.5)*1.3,t+.5+n()*1.2,(n()-.5)*1.3,.55+n()*.4]);for(let a=0;a<620;a++){let l=o[a%6],c=n()*7,u=Math.acos(2*n()-1),f=l[3]*(.75+.3*n());r.push({p:[l[0]+Rt(u)*An(c)*f,l[1]+An(u)*f*.85,l[2]+Rt(u)*Rt(c)*f],r:[n()*6,n()*6,n()*6],s:.1+n()*.09,c:new Te(s).multiplyScalar(.55+.8*n())})}return e.add(yt(new zn(1,5),P("#ffffff",{r:1,dos:!0}),r)),e}function hp(n,e,t){let i=new Y,r=[],s=e.noche,o=W(new Tt(160,160),Pr("#a6a58e","cesped",40,40,1));o.rotation.x=-Gt/2,i.add(o);let a=W(new Tt(6.4,120),P("#d2d2d6",{mapa:gt("asfalto"),rep:[2,38],r:e.clima==="lluvia"?.22:.8,relieve:1.5}),0,.012,-40);a.rotation.x=-Gt/2,i.add(a);let l=[];for(let v=0;v<16;v++)l.push({p:[0,.02,9-v*4.4]});i.add(yt(new mt(.13,.008,1.7),P("#b8b19c",{r:1}),l,!1));let c=[];for(let v of[-1,1]){let T=z(1.7,.16,120,Pr("#a9a59b","losas",1.3,90,1),0);Yt(i,T,v*4.05,.06,-40);for(let b=-2;b<7;b++){let S=2-b*6.6;Yt(i,Ry(n,s),v*(9.2+n()*.8),0,S,-v*Gt/2),Yt(i,hf(n),v*(5.7+n()*.5),0,S+3.3),b%2===0&&(Yt(i,t(s),v*3.5,.1,S+1.6),r.push([v*3.5,3.1,S+1.6]));for(let _=0;_<9;_++)Math.abs(_-4)>1&&c.push({p:[v*5.1,.5,S-2.2+_*.55],s:[.05,.8,.16]});for(let _ of[.35,.68])for(let y of[-1.65,1.65])c.push({p:[v*5.13,_,S+y],s:[.04,.07,1.35]})}for(let b=0;b<5;b++){let S=4-b*9;Yt(i,W(new pe(.09,.12,6.4,8),P("#54483a",{r:1})),v*4.75,3.2,S),Yt(i,z(1.3,.1,.1,P("#54483a",{r:1}),0),v*4.75,6,S);for(let _ of[-.5,.5])if(b<4){let y=new cn([[0,6.08,S],[0,5.5,S-4.5],[0,6.08,S-9]].map(M=>new F(v*4.75+_,M[1],M[2])));i.add(new We(new on(y,14,.014,4),P("#15161a",{r:1})))}}}i.add(yt(new mt(1,1,1),P("#cfc8b8",{r:.95}),c));let u=new Y,f=Pr("#a8a18c","losas",1.2,4),d=Pr("#4d5560","pizarras",2,3),h=P("#8b8472",{r:1});Yt(u,z(3.2,11,3.2,f,0),0,5.5,0);for(let v of[4.2,7.6,11])Yt(u,z(3.5,.28,3.5,h,0),0,v,0);for(let v of[-1,1])for(let T of[-1,1])Yt(u,z(.42,11.4,.42,h,0),v*1.6,5.7,T*1.6),Yt(u,W(new dt(.3,1.3,4),d),v*1.6,12,T*1.6,Gt/4);Yt(u,W(new dt(2.05,6.2,4),d),0,14.2,0,Gt/4),Yt(u,z(.07,1.1,.07,P("#b99a4a",{m:.7,r:.4}),0),0,17.7,0),Yt(u,z(.55,.07,.07,P("#b99a4a",{m:.7,r:.4}),0),0,17.9,0);for(let v=0;v<6;v++)Yt(u,z(.95,.09,.1,P("#2a2622"),0),0,8.4+v*.3,1.66);let p=W(new pe(1.05,1.05,.12,48),P("#d9cfae",{r:.7,...s&&{e:"#ffc873",ei:.55}}),0,6,1.64);p.rotation.x=Gt/2,u.add(p);let x=W(new qe(1.08,.1,10,48),P("#4b3b2a",{r:.8}),0,6,1.7);u.add(x);for(let v=0;v<12;v++){let T=v*Gt/6,b=z(.06,v%3?.16:.28,.04,P("#2a211a"),0);b.position.set(Rt(T)*.84,6+An(T)*.84,1.72),b.rotation.z=-T,u.add(b)}for(let[v,T]of[[.52,-.12],[.76,.02]]){let b=z(.07,v,.05,P("#1d1712"),0);b.position.set(Rt(T)*v/2,6+An(T)*v/2,1.76),b.rotation.z=-T,u.add(b)}Yt(u,z(1.3,2.5,.12,P("#4a3423",{r:.9}),0),0,1.25,1.64),Yt(u,z(5.4,4.6,8,f,0),0,2.3,-5);let m=new $t;m.moveTo(-2.9,0),m.lineTo(2.9,0),m.lineTo(0,2.6),m.closePath();let g=new We(new Yn(m,{depth:8.4,bevelEnabled:!1}),d);return g.castShadow=!0,Yt(u,g,0,4.6,-9.2),Yt(i,u,0,0,-24),{g:i,luces:r,viejo:!0}}function dp(n){let e=new Y,t={t:{value:0}},i=new Xn({side:wt,fog:!1,uniforms:t,vertexShader:"varying vec3 w;void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}",fragmentShader:`varying vec3 w;uniform float t;${up}
vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5);}
float red(vec2 p){vec2 n=floor(p),f=fract(p);float a=9.,b=9.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=h2(n+g);o=.5+.45*sin(t*.55+6.28*o);float d=length(g+o-f);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
void main(){float d=length(w-cameraPosition);vec2 p=w.xz*.42+vec2(fb(vec3(w.xz*.35,t*.12)),fb(vec3(w.zx*.35,t*.1+9.)))*2.6;float r1=red(p),r2=red(p*2.3+4.),n=fb(vec3(w.xz*.22,t*.06)),fi=fb(vec3(w.xz*2.6,t*.3));vec3 c=mix(vec3(.012,.085,.115),vec3(.05,.27,.32),n*1.25);float l=smoothstep(.09,.0,r1)*smoothstep(.38,.7,n+.25*fi)+.38*smoothstep(.1,.0,r2)*smoothstep(.35,.7,fi);c+=vec3(.5,.82,.82)*l*.85+vec3(.05,.14,.15)*fi;c=mix(c,vec3(.03,.16,.2),smoothstep(14.,62.,d)*.92);gl_FragColor=vec4(c,1.);}`}),r=new We(new Tt(170,170),i);r.rotation.x=Gt/2,r.position.set(0,n,-20),r.userData.cielo=!0,e.add(r);let s=new qt({color:"#0a2830",transparent:!0,opacity:.8,fog:!1}),o=new Y,a=new We(new Ut([[.001,-4.4],[.16,-4.2],[.22,-3.2],[.5,-2],[.95,-.4],[1.12,1.1],[.98,2.5],[.55,3.5],[.001,3.85]].map(p=>new ae(...p)),30),s);a.rotation.x=Gt/2,a.scale.z=.55,o.add(a);let l=(p,x,m,g)=>{let v=new $t;v.moveTo(0,.3),v.quadraticCurveTo(m*.6,.35,m,-.55),v.quadraticCurveTo(m*.5,-.35,0,-.35);let T=new We(new xi(v,12),s.clone());return T.material.side=wt,T.rotation.set(Gt/2,0,0),T.position.set(p,0,x),g&&(T.scale.x=-1),o.add(T),T},c=[l(.85,1.3,2.5),l(-.85,1.3,2.5,1)],u=[l(.05,-4.2,1.35),l(-.05,-4.2,1.35,1)];e.add(o);let f=160,d=new Sn(new fe(1,8,6),s,f),h=new Zt;return d.frustumCulled=!1,e.add(d),e.traverse(p=>{p.castShadow=!1,p.userData.adorno=!0}),{g:e,pon(p){t.t.value=p,o.position.set(-6+p*.55,n-1.25+.15*Rt(p*.5),-15),o.rotation.set(.05*Rt(p*.7),Gt/2-.35,.12*Rt(p*.5)),c.forEach((x,m)=>{x.rotation.y=(m?-1:1)*.28*Rt(p*.9)}),u.forEach(x=>{x.rotation.x=Gt/2+.3*Rt(p*1.1)});for(let x=0;x<f;x++){let m=x*2.399,g=.4+2.6*Math.sqrt(x/f),v=p*.25+x%2*2.6;h.position.set(5+Rt(v)*3+An(m)*g,n-2.2+Rt(m*3+p)*.35,-22+An(v)*2+Rt(m)*g*.6),h.rotation.y=v+Gt/2,h.scale.set(.05,.06,.17),h.updateMatrix(),d.setMatrixAt(x,h.matrix)}d.instanceMatrix.needsUpdate=!0}}}var Pn=Math.sin,as=Math.cos,Wt=Math.PI,pp="#d9ccb6",Ji=(n,e,t=0,i=0,r=0)=>{let s=new We(n,e);return s.castShadow=s.receiveShadow=!0,s.position.set(t,i,r),s.userData.hecho=!0,s};function bc(n,e,t,i=0){let r=new cn(n.map(u=>new F(...u))),s=48,o=12,a=new on(r,s,e,o),l=a.attributes.position,c=new F;for(let u=0;u<=s;u++){let f=u/s,d=.3+.7*Pn(Wt*(.1+.8*f));r.getPointAt(f,c);for(let h=0;h<=o;h++){let p=u*(o+1)+h,x=h/o*2*Wt,m=d*(1+.2*Pn(x*3+f*8+i)+.1*Pn(x*7-f*14));l.setXYZ(p,c.x+(l.getX(p)-c.x)*m,c.y+(l.getY(p)-c.y)*m,c.z+(l.getZ(p)-c.z)*m)}}return a.computeVertexNormals(),Ji(a,t)}function Mc(n,e,t=44,i=20){let r=[],s=[];for(let a=0;a<=i;a++)for(let l=0;l<=t;l++)r.push(...e(l/t,a/i));for(let a=0;a<i;a++)for(let l=0;l<t;l++){let c=a*(t+1)+l;s.push(c,c+t+1,c+1,c+1,c+t+1,c+t+2)}let o=new Bt;return o.setAttribute("position",new Ke(r,3)),o.setIndex(s),o.computeVertexNormals(),Ji(o,n)}function mp(n,{K:e,tr:t,cad:i,P:r,M:s}){let o=e.ez??.6,a=s(n.toga,{r:.95}),l=s("#4c164e",{r:.8});a.side=wt;let c=x=>{for(let m=1;m<r.length;m++)if(r[m][1]>=x){let[g,v]=r[m-1],[T,b]=r[m];return g+(T-g)*(x-v)/Math.max(.001,b-v)}return r.at(-2)?.[0]??.2},u=(x,m)=>Math.sqrt(Math.max(4e-4,c(m)**2-x*x))*o+.022,f=e.hy+.04;for(let x=0;x<6;x++){let m=.05-x*.028,g=Array.from({length:7},(v,T)=>{let b=T/6,S=.15-.31*b,_=Math.max(-.04,Math.min(f,f-(f-.03)*b**1.15+m*Pn(Wt*Math.min(1,b*1.2))));return[S,_,u(S,_)+.006*(x%3)+.004]});t.add(bc(g,.016+.008*(x*7%3)/2,a,x*1.7))}for(let x of[1,-1])t.add(Mc(a,(m,g)=>{let v=.07+m*(.15+.03*g),T=f+.035-g*(x>0?.5:.6)-.02*m,b=u(Math.min(v,c(T)*.9),T),S=.016*Pn(m*Wt*7+g*2)*(.3+g);return[v,T,x*(b+.008+S)]}));t.add(bc([[.16,f-.03,u(.1,f)-.01],[.15,f+.045,0],[.16,f-.03,-u(.1,f)+.01]],.048,a));for(let x of[-.072,.05])t.add(bc(Array.from({length:6},(m,g)=>{let v=-.02+g/5*f;return[x,v,u(x,v)-.012]}),.012,l));t.add(bc(Array.from({length:6},(x,m)=>{let g=.06+m/5*(f-.06),v=.07;return[v,g,u(v,g)+.032]}),.009,l));let d=["sentado","escribe"].includes(n.hace),h=Math.max(r[1]?.[0]??.16,.15)*1.12,p=Math.max(e.sp+e.pierna[2]*1.5,h);if(d){let x=e.pierna[0]*1.02;i.add(Mc(a,(m,g)=>{let v=(m*2-1)*Wt*.62,T=-.02+g*x,b=1+.045*Pn(m*Wt*9+g*3)*(.4+g);return[Pn(v)*p*1.08*b,as(v)*(e.pierna[2]*1.55)*b+.02,T]})),i.add(Mc(a,(m,g)=>{let v=(m*2-1)*Wt*.62,T=1+.09*Pn(m*Wt*11)*g;return[Pn(v)*p*1.08*T,as(v)*e.pierna[2]*1.55*T*(1-g)+.02-g*e.cad*.6,x-.07*g+.075*Pn(m*Wt*9)**2*g*.5+as(v)*.05*(1-g)-.02]}))}else{let x=e.cad*.9,m=Math.max(r[2][0],.12)*1.08,g=Math.max(m*1.32,(e.sp+e.pierna[2])*1.3);i.add(Mc(a,(v,T)=>{let b=v*2*Wt,S=(m*1.12+(g*1.1-m*1.12)*Math.min(1,T*2.2))*(1.02+.06*T*Pn(v*Wt*28)+.02*Pn(v*Wt*14+T*5));return[Pn(b)*S,.08-T*x,as(b)*S]},112,16))}}function gp({K:n,cab:e,cy:t}){let[i,r,s]=n.cab,o=[P("#2f6b1d",{r:.5}),P("#4c8c28",{r:.5})],a=t+r*.46,l=.93;for(let h of o)h.side=wt;let c=[],u=[];for(let h=0;h<=8;h++){let p=h/8,x=.26*Pn(Wt*p**.8),m=.18*Pn(Wt*p);c.push(p,m+x*.35,-x,p,m,0,p,m+x*.35,x)}for(let h=0;h<8;h++)for(let p of[0,1]){let x=h*3+p;u.push(x,x+3,x+4,x,x+4,x+1)}let f=new Bt;f.setAttribute("position",new Ke(c,3)),f.setIndex(u),f.computeVertexNormals();let d=h=>new F(Pn(h)*i*l,a+as(h)*r*.1,as(h)*s*l);for(let h of[-1,1])for(let p=0;p<20;p++){let x=h*(Wt-.15-p/20*(Wt-.55)),m=d(x),g=d(x-h*.1).sub(m).normalize(),v=new F(m.x,0,m.z).normalize();for(let T of[-1,1]){let b=g.clone().addScaledVector(v,.15).add(new F(0,T*(.45+.2*Pn(p*3)),0)).normalize(),S=v.clone().addScaledVector(b,-v.dot(b)).normalize(),_=Ji(f,o[(p+(T>0))%2]);_.position.copy(m).addScaledVector(v,.004),_.scale.setScalar(i*.42),_.quaternion.setFromRotationMatrix(new Pt().makeBasis(b,S,b.clone().cross(S))),e.add(_)}}}function xp({K:n,cab:e,cy:t}){let[i,r,s]=n.cab,o=P("#b08a3e",{m:.8,r:.32}),a=P("#1b140c",{r:.6}),l=P("#8c1f1f",{r:.8}),c=new Y;c.position.set(0,t,0),o.side=wt;let u=Ji(new fe(1,36,18,0,2*Wt,0,Wt*.5),o,0,r*.12);u.scale.set(i*1.14,r*1.08,s*1.14),c.add(u);let f=Ji(new qe(1,.09,10,44),o,0,r*.13);f.rotation.x=Wt/2,f.scale.set(i*1.26,s*1.26,i*1.1),c.add(f);let d=Ji(new pe(1,1.12,r*.95,30,1,!0,Wt*.42,Wt*1.16),o,0,-r*.34);d.scale.set(i*1.1,1,s*1.1),c.add(d);let h=Ji(new pe(1,.92,r*.9,30,1,!0,-Wt*.36,Wt*.72),a,0,-r*.32);h.scale.set(i*1.08,1,s*1.1),c.add(h);for(let m of[-.3,-.15,0,.15,.3])c.add(Ji(new pe(i*(m?.04:.07),i*(m?.04:.07),r*.9,8),o,Pn(Wt*m)*i*1.09,-r*.32,as(Wt*m)*s*1.11));let p=Ji(new qe(1,.05,8,30,Wt*.72),o,0,-r*.26);p.rotation.set(Wt/2,0,Wt*.14),p.scale.set(i*1.11,s*1.13,i),c.add(p);let x=Ji(new qe(1,.14,10,30,Wt*.9),l,0,r*.2);x.rotation.set(0,Wt/2,Wt*.05),x.scale.set(s*1.12,r*1.18,i*.9),c.add(x),e.add(c)}var oi=Math.sin,ls=Math.cos,It=Math.PI,Li={maniqui:"humano",ladrillos:"piezas",plastilina:"barro",dibujos:"toon",goma:"goma",comic:"heroe",anime:"anime",poligonos:"facetas",maqueta:"peon",papel:"recorte",riso:"recorte",vidriera:"recorte",sombras:"sombra",ukiyo:"kimono",acuarela:"cuento",oleo:"gola",grabado:"chistera",archivo:"abrigo",realista:"humano",cine:"humano",vhs:"humano",termica:"humano",holograma:"malla",retro:"consola",pizarra:"palo",linea:"palo",plano:"palo",boceto:"tubo",inflado:"globo",atleta:"atleta",arcade:"humano",nocturno:"humano",ilustrado:"lamina",soleado:"vecino",muneco:"alambre",manga:"manga"},yf=n=>{let e=new Te(n.ropa).getHSL({}).h;return e<.12||e>.9?"#1f56c4":"#d3222a"},ur={cad:.98,pierna:[.45,.42,.095,.05],sp:.1,brazo:[.29,.27,.062,.038],sb:.25,hy:.53,cuello:.64,rc:.062,cab:[.135,.175,.155],cara:"humano",miembro:"capsula",torso:[[0,-.06],[.15,-.05],[.17,.03],[.155,.18],[.19,.38],[.225,.5],[.17,.58],[.06,.63],[0,.64]],ez:.62,mano:[.042,.075,.03],pie:[.1,.09,.27],ojos:1},mf={humano:ur,malla:{...ur,lados:7},abrigo:{...ur,faldon:[.19,.31,.5],solapa:!0},chistera:{...ur,faldon:[.19,.34,.56],solapa:!0,sombrero:"chistera"},gola:{...ur,faldon:[.2,.4,.62],gola:!0},heroe:{...ur,cad:1,pierna:[.47,.43,.125,.07],sp:.13,brazo:[.32,.3,.1,.065],sb:.39,hy:.58,cuello:.72,rc:.1,cab:[.155,.2,.17],cara:"heroe",torso:[[0,-.06],[.17,-.05],[.18,.04],[.19,.2],[.31,.42],[.38,.56],[.27,.67],[.1,.72],[0,.73]],ez:.56,mano:[.075,.095,.06],pie:[.14,.12,.34],botas:!0,cinto:!0,menton:1.12},atleta:{...ur,cad:1,pierna:[.46,.44,.115,.05],sp:.125,brazo:[.31,.29,.08,.046],sb:.315,hy:.55,cuello:.69,rc:.082,cab:[.135,.178,.155],torso:[[0,-.06],[.165,-.05],[.17,.03],[.16,.16],[.225,.36],[.285,.5],[.2,.61],[.085,.68],[0,.69]],ez:.56,mano:[.05,.08,.038],pie:[.115,.1,.29],botas:!0,atleta:!0},anime:{cad:.84,pierna:[.4,.37,.075,.04],sp:.085,brazo:[.25,.25,.045,.032],sb:.185,hy:.4,cuello:.47,rc:.042,cab:[.29,.3,.28],cara:"anime",miembro:"capsula",torso:[[0,-.05],[.13,-.04],[.14,.02],[.1,.16],[.14,.34],[.155,.41],[.1,.46],[0,.47]],ez:.7,mano:[.04,.06,.035],pie:[.1,.08,.22],botas:!0,falda:!0,pelo:"puas",menton:.8},toon:{cad:.66,pierna:[.34,.3,.045,.04],sp:.12,brazo:[.3,.3,.04,.036],sb:.25,hy:.5,cuello:.58,rc:.05,cab:[.33,.38,.3],cara:"toon",miembro:"goma",torso:"vario",ez:.72,mano:[.085,.095,.06],pie:[.17,.11,.33],nariz:.06,orejas:!0,brio:1.5},goma:{cad:.66,pierna:[.34,.3,.048,.044],sp:.13,brazo:[.34,.32,.042,.04],sb:.22,hy:.44,cuello:.5,rc:.05,cab:[.37,.37,.34],cara:"goma",miembro:"goma",negro:!0,torso:[[0,-.16],[.22,-.13],[.31,0],[.3,.14],[.22,.34],[.12,.47],[0,.5]],ez:.85,mano:[.125,.12,.09],guante:!0,pie:[.24,.17,.44],orejas:!0,brio:2.2},barro:{cad:.5,pierna:[.24,.24,.105,.1],sp:.16,brazo:[.29,.27,.078,.07],sb:.3,hy:.42,cuello:.5,rc:.1,cab:[.4,.36,.36],cara:"barro",miembro:"goma",torso:[[0,-.14],[.26,-.12],[.36,.04],[.35,.2],[.26,.42],[.13,.52],[0,.54]],ez:.85,mano:[.11,.11,.09],dedos:!0,pie:[.27,.16,.36],nariz:.085,orejas:!0,brio:1.2},globo:{cad:.46,pierna:[.2,.22,.14,.13],sp:.19,brazo:[.24,.24,.115,.11],sb:.36,hy:.42,cuello:.5,rc:.12,cab:[.46,.43,.43],cara:"punto",gr:1.25,miembro:"goma",torso:[[0,-.2],[.27,-.17],[.41,0],[.44,.16],[.36,.36],[.2,.5],[0,.55]],ez:.95,mano:[.15,.15,.14],pie:[.28,.2,.36],brio:1.9},cuento:{cad:.56,pierna:[.27,.24,.06,.045],sp:.11,brazo:[.29,.26,.075,.055],sb:.2,hy:.6,cuello:.7,rc:.05,cab:[.27,.27,.26],cara:"punto",miembro:"capsula",torso:[[0,-.2],[.4,-.2],[.41,-.16],[.33,.1],[.22,.42],[.17,.6],[.1,.7],[0,.71]],ez:.86,mano:[.055,.065,.05],pie:[.13,.09,.24],bufanda:!0,nariz:.035},lamina:{cad:.52,pierna:[.24,.22,.1,.085],sp:.13,brazo:[.27,.24,.088,.07],sb:.235,hy:.47,cuello:.55,rc:.07,cab:[.36,.33,.32],cara:"punto",gr:1.45,miembro:"capsula",torso:[[0,-.2],[.3,-.2],[.315,-.16],[.27,.04],[.255,.2],[.25,.4],[.17,.52],[.08,.57],[0,.58]],ez:.8,mano:[.08,.085,.075],pie:[.18,.15,.29],nariz:.03,orejas:!0,fina:!0,correa:[.268,.06]},vecino:{cad:.9,pierna:[.43,.39,.1,.075],sp:.115,brazo:[.29,.27,.07,.05],sb:.265,hy:.5,cuello:.6,rc:.07,cab:[.2,.235,.2],cara:"punto",gr:1.1,miembro:"capsula",torso:[[0,-.08],[.19,-.08],[.2,.02],[.2,.2],[.225,.4],[.2,.53],[.08,.59],[0,.6]],ez:.72,mano:[.065,.085,.05],dedos:!0,pie:[.13,.11,.31],nariz:.05,orejas:!0,correa:[.2,.02]},alambre:{cad:.6,pierna:[.3,.28,.03,.028],sp:.1,brazo:[.29,.28,.028,.026],sb:.2,hy:.4,cuello:.47,rc:.05,cab:[.42,.38,.36],cara:"palo",miembro:"goma",torso:[[0,-.14],[.2,-.14],[.225,-.08],[.23,.16],[.2,.36],[.11,.46],[0,.48]],ez:.78,mano:[.05,.05,.05],pie:[.12,.08,.23],alambre:!0,blanca:!0,fina:!0,brio:1.6},peon:{cad:.5,pierna:[.2,.2,.05,.05],sp:.1,brazo:[.25,.22,.075,.065],sb:.235,hy:.62,cuello:.74,rc:.09,cab:[.28,.28,.28],cara:"punto",miembro:"capsula",torso:[[0,-.44],[.3,-.44],[.32,-.4],[.31,-.1],[.25,.4],[.2,.62],[.1,.74],[0,.75]],ez:1,mano:[.07,.07,.07],base:!0,sinPies:!0},facetas:{cad:.8,pierna:[.38,.34,.085,.05],sp:.13,brazo:[.32,.3,.075,.045],sb:.24,hy:.56,cuello:.66,rc:.07,cab:[.25,.3,.25],cara:"faceta",miembro:"capsula",lados:5,torso:[[0,-.06],[.2,-.06],[.21,.1],[.3,.5],[.12,.66],[0,.67]],ez:.8,mano:[.06,.08,.05],pie:[.13,.1,.28],pelo:"puas",facetas:!0},consola:{...ur,cad:.92,pierna:[.42,.4,.12,.1],sp:.13,brazo:[.29,.28,.085,.075],sb:.33,hy:.52,cuello:.62,rc:.09,cab:[.19,.22,.19],lados:4,facetas:!0,torso:[[0,-.08],[.23,-.08],[.2,.12],[.35,.52],[.3,.6],[0,.62]],ez:.6,mano:[.085,.11,.08],pie:[.16,.13,.36],pelo:"puas",cara:"heroe"},piezas:{cad:.74,pierna:[.36,.3,.13,.13],sp:.165,brazo:[.29,.26,.085,.085],sb:.42,hy:.52,cuello:.62,rc:.12,cab:[.25,.25,.25],cara:"punto",miembro:"bloque",cubo:!0,torso:"cubo",mano:[.09,.08,.09],pie:[.29,.12,.36],rigido:!0},palo:{cad:.86,pierna:[.42,.4,.042,.04],sp:.05,brazo:[.33,.32,.038,.036],sb:.05,hy:.5,cuello:.56,rc:.035,cab:[.29,.29,.29],cara:"palo",miembro:"goma",torso:[[0,-.04],[.06,-.03],[.06,.2],[.06,.5],[.04,.56],[0,.57]],ez:1,mano:[.055,.055,.055],pie:[.09,.07,.2],hilo:!0,brio:1.3},tubo:{cad:.86,pierna:[.42,.4,.036,.036],sp:.09,brazo:[.33,.31,.034,.034],sb:.16,hy:.46,cuello:.56,rc:.034,cab:[.27,.3,.1],cara:"tubo",miembro:"goma",torso:"aro",ez:1,mano:[.05,.05,.05],pie:[.07,.06,.2],luz:!0,brio:1.2},recorte:{cad:.84,pierna:[.41,.38,.085,.045],sp:.12,brazo:[.32,.3,.07,.045],sb:.23,hy:.5,cuello:.6,rc:.06,cab:[.24,.27,.24],cara:"recorte",miembro:"capsula",torso:"geo",ez:.8,mano:[.06,.07,.06],pie:[.12,.09,.3],plano:.16,remaches:!0},sombra:{cad:.9,pierna:[.42,.4,.075,.035],sp:.09,brazo:[.36,.36,.055,.03],sb:.2,hy:.5,cuello:.64,rc:.045,cab:[.2,.24,.2],cara:"hueco",miembro:"capsula",torso:[[0,-.2],[.25,-.2],[.2,-.05],[.15,.1],[.26,.47],[.1,.6],[0,.62]],ez:.8,mano:[.045,.1,.045],pie:[.09,.08,.3],plano:.1,sombrero:"cono",varillas:!0},kimono:{cad:.78,pierna:[.36,.34,.06,.05],sp:.1,brazo:[.28,.26,.07,.05],sb:.2,hy:.56,cuello:.66,rc:.06,cab:[.19,.23,.2],cara:"ukiyo",miembro:"capsula",torso:[[0,-.52],[.3,-.52],[.27,-.2],[.23,.06],[.23,.34],[.22,.52],[.1,.66],[0,.67]],ez:.72,mano:[.045,.065,.035],pie:[.11,.07,.24],mangas:!0,obi:!0,mono:!0}},gf={heroe:{sb:.275,brazo:[.32,.3,.068,.046],sp:.11,pierna:[.47,.43,.1,.055],menton:void 0,torso:[[0,-.06],[.19,-.05],[.2,.04],[.14,.2],[.21,.42],[.26,.56],[.18,.66],[.07,.72],[0,.73]]},sombra:{sombrero:null,mono:!0,torso:[[0,-.3],[.36,-.3],[.3,-.12],[.13,.12],[.22,.46],[.1,.6],[0,.62]]},atleta:{sb:.25,brazo:[.3,.28,.056,.036],sp:.11,pierna:[.46,.44,.1,.046],torso:[[0,-.06],[.175,-.05],[.18,.03],[.135,.18],[.18,.38],[.21,.5],[.15,.6],[.07,.67],[0,.69]]},facetas:{torso:[[0,-.3],[.4,-.3],[.17,.3],[.21,.52],[.09,.66],[0,.67]]}};mf.manga={...mf.heroe,sb:.34,brazo:[.31,.29,.082,.052],pierna:[.47,.43,.1,.056],cinto:!1,pelo:"puas"};gf.manga=gf.heroe;var Py={geo:[[[0,-.2],[.4,-.2],[.12,.56],[0,.58]],[[0,-.08],[.16,-.08],[.36,.5],[.3,.58],[0,.6]],[[0,-.2],[.26,-.16],[.37,.08],[.33,.34],[.16,.56],[0,.6]]],vario:[[[0,-.14],[.17,-.13],[.2,0],[.33,.42],[.28,.54],[.1,.6],[0,.61]],[[0,-.18],[.33,-.16],[.38,0],[.2,.44],[.1,.58],[0,.6]],[[0,-.16],[.24,-.15],[.27,0],[.27,.4],[.2,.55],[0,.6]]]},Ce=(n,e,t=0,i=0,r=0,s)=>{let o=new We(n,e);return o.castShadow=o.receiveShadow=!0,o.position.set(t,i,r),s&&o.scale.set(...Array.isArray(s)?s:[s,s,s]),o.userData.hecho=!0,o},df=(n,e,t,i=1)=>{let r=n.map(([o,a])=>new ae(Math.max(o,1e-4),a)),s=Ce(new Ut(t>9?new gi(r).getPoints(28).map(o=>new ae(Math.max(o.x,1e-4),o.y)):r,t),e);return s.scale.z=i,t===4&&(s.rotation.y=It/4),s},xf=(n,e,t,i,r)=>{let s=[];for(let o=0;o<=6;o++)s.push([e*oi(o/6*It/2),e*ls(o/6*It/2)]);s.push([(e+t)/2,-n/2]);for(let o=0;o<=6;o++)s.push([t*ls(o/6*It/2),-n-t*oi(o/6*It/2)]);return Ce(new Ut(s.map(([o,a])=>new ae(Math.max(o,1e-4),a)).reverse(),r),i)};function yp([n,e,t,i],r){let s=new Y,o=new Y,a=16,l=12,c=new Bt,u=new Float32Array((a+1)*(l+1)*3),f=new Float32Array(u.length),d=[];o.position.y=-n,s.add(o);for(let S=0;S<a;S++)for(let _=0;_<l;_++){let y=S*(l+1)+_;d.push(y,y+1,y+l+1,y+1,y+l+2,y+l+1)}c.setAttribute("position",new Fn(u,3)),c.setAttribute("normal",new Fn(f,3)),c.setAttribute("uv",new Fn(new Float32Array(u.length/3*2),2)),c.setIndex(d);let h=Ce(c,r);h.frustumCulled=!1,s.add(h,Ce(new fe(t,14,10),r)),s.b=o;let p=new F,x=new F,m=new F,g=new F,v=new F,T=new F(1,0,0),b=new F;return s.dobla=()=>{p.set(0,-e,0).applyEuler(o.rotation),p.y-=n;let S=-n*1.12;for(let _=0;_<=a;_++){let y=_/a,M=1-y,R=t+(i-t)*y;x.set(p.x*y*y,2*y*M*S+p.y*y*y,p.z*y*y),m.set(2*y*p.x,2*(M-y)*S+2*y*p.y,2*y*p.z).normalize(),v.crossVectors(m,T).normalize(),g.crossVectors(v,m);for(let A=0;A<=l;A++){let w=A/l*2*It,I=(_*(l+1)+A)*3;b.copy(g).multiplyScalar(ls(w)).addScaledVector(v,oi(w)),u[I]=x.x+b.x*R,u[I+1]=x.y+b.y*R,u[I+2]=x.z+b.z*R,f[I]=b.x,f[I+1]=b.y,f[I+2]=b.z}}c.attributes.position.needsUpdate=c.attributes.normal.needsUpdate=!0},s.dobla(),s}function vp([n,e,t,i],r,s,o,a){let l=new Y,c=new Y,u=(t+i)/2;if(c.position.y=-n,a){let f=z(t*2,n+t*.4,t*2,r,.015),d=z(i*1.96,e,i*1.96,s,.015);f.position.y=-n/2,d.position.y=-e/2,l.add(f),c.add(d)}else l.add(xf(n,t,u,r,o)),c.add(xf(e,u,i,s,o));return l.add(c),l.b=c,l}var _p={enfado:[16,-10],triste:[-12,8],miedo:[-14,6],sorpresa:[-14,-14],duda:[-14,0],feliz:[-6,-6]},Iy={feliz:22,triste:-17,enfado:-11,miedo:-8,sorpresa:0,duda:4};function Ly(n,e,t,i,r,s,o){let a=e.cara,l=t==="sorpresa"||t==="miedo",c=a==="tubo"?"#eaffff":a==="hueco"?"#fff3d0":"#1b181d",u=(A,w,I,C,N,L)=>{n.beginPath(),n.ellipse(A,w,I,C,0,0,7),N&&(n.fillStyle=N,n.fill()),L&&(n.lineWidth=L,n.strokeStyle=c,n.stroke())},f=(A,w,I=c)=>{n.strokeStyle=I,n.lineWidth=w,n.beginPath(),n.moveTo(A[0],A[1]),A.length>4?n.quadraticCurveTo(A[2],A[3],A[4],A[5]):n.lineTo(A[2],A[3]),n.stroke()};n.clearRect(0,0,256,256),n.lineCap=n.lineJoin="round";let d=Iy[t]??9,[h,p]=_p[t]??[0,0],[x,m]={humano:[43,112],ukiyo:[44,112],heroe:[45,110],anime:[55,132],toon:[36,98],goma:[31,92],barro:[46,96],punto:[46,116],recorte:[44,108],palo:[40,108],tubo:[42,112],hueco:[44,112],faceta:[46,116]}[a],g={humano:187,ukiyo:188,heroe:188,anime:196,toon:176,goma:176,barro:182,punto:166,recorte:176,palo:166,tubo:176,hueco:182,faceta:176}[a],v=new Te(s.piel),T=A=>"#"+A.getHexString(),b=T(v.clone().multiplyScalar(.62)),S=T(v.clone().multiplyScalar(.72).lerp(new Te("#b0323a"),.35)),_=["tubo","hueco","palo"].includes(a)?c:s.pelo;if(s.barba&&(n.fillStyle=s.pelo,n.beginPath(),n.moveTo(26,128),n.quadraticCurveTo(44,160,84,158),n.quadraticCurveTo(128,142,172,158),n.quadraticCurveTo(212,160,230,128),n.lineTo(236,256),n.lineTo(20,256),n.fill()),["punto","toon","barro","anime"].includes(a))for(let A of[-1,1])u(128+A*(a==="anime"?78:80),a==="punto"?146:a==="anime"?172:150,a==="punto"?23:18,a==="punto"?17:10,a==="punto"?"#ff6f6f70":"#ff5a5a38");a==="recorte"&&(u(202,150,20,20,"#e8564a66"),u(54,150,20,20,"#e8564a66"));for(let A of[-1,1]){let w=128+A*x,I=m;if(a==="goma"||a==="toon"){let U=a==="goma"?32:33,O=(a==="goma"?46:38)*(l?1.12:1);if(!i)u(w,I,U,O,a==="goma"?"#fff":T(v),6),f([w-U+4,I+8,w,I+24,w+U-4,I+8],7);else{u(w,I,U,O,"#fff",6);let V=w-A*7,k=I+9,X=l?.62:1;u(V,k,13*X,(a==="goma"?24:15)*X,c),a==="goma"?(n.fillStyle="#fff",n.beginPath(),n.moveTo(V,k-2),n.lineTo(V+20,k-22),n.lineTo(V+22,k-4),n.fill()):u(V+4,k-5,4.5,4.5,"#fff")}}else if(a==="anime"){let O=l?45:41;if(!i)f([w-32,I+8,w,I+26,w+32,I+8],8);else{n.save(),u(w,I,32,O,"#fff"),n.clip();let V=s.ojo??["#2f8fe0","#7a4fd0","#d0603a","#2fa57a","#b8468a"][o],k=n.createLinearGradient(0,I-40,0,I+40);k.addColorStop(0,"#1a1430"),k.addColorStop(.45,V),k.addColorStop(1,"#f4f7ff"),n.fillStyle=k,n.beginPath(),n.ellipse(w-A*3,I+3,25,O-2,0,0,7),n.fill(),u(w-A*3,I+5,l?7:11,l?11:17,"#160f22"),n.restore(),u(w+8,I-16,10,12,"#fff"),u(w-10,I+18,5,6,"#ffffffdd"),f([w-32-2,I-14,w,I-O-14,w+32+2,I-14],9),f([w+A*32,I-14,w+A*42,I-22],7)}}else if(a==="humano"||a==="ukiyo"){let O=l?15:a==="ukiyo"?6:10.5;i?(n.save(),n.beginPath(),n.moveTo(w-21,I+1),n.quadraticCurveTo(w,I-O*1.7,w+21,I),n.quadraticCurveTo(w,I+O*1.35,w-21,I+1),n.fillStyle="#f7f4ef",n.fill(),n.clip(),u(w,I-1,10.5,10.5,s.ojo??["#5a3a22","#3f2a1a","#4a6b8a","#5d6b3a","#2d1f16"][o]),u(w,I-1,5,5,"#0d0a0a"),u(w+3.5,I-5,2.6,2.6,"#fff"),n.restore(),f([w-21-1,I,w,I-O*1.75,w+21+1,I-1],5),a==="humano"&&f([w-21+2,I-9,w,I-O*1.7-9,w+21-2,I-9],2,b)):f([w-21,I+1,w,I+8,w+21,I+1],4,b)}else if(a==="heroe")i?(n.fillStyle="#fff",n.beginPath(),n.moveTo(w-A*21,I+9),n.lineTo(w-A*19,I-4),n.lineTo(w+A*24,I-(l?18:11)),n.lineTo(w+A*14,I+13),n.closePath(),n.fill(),u(w,I+1,l?5:8,l?5:9,"#1d4fa0"),u(w,I+1,4,4,c),f([w-A*22,I-3,w+A*26,I-(l?21:13)],7)):f([w-22,I+4,w+22,I+4],7),f([w+A*34,150,w+A*22,176],3,b);else if(a!=="barro")if(a==="hueco")i?(n.fillStyle=c,n.beginPath(),n.moveTo(w-24,I),n.quadraticCurveTo(w,I-(l?40:22),w+24,I),n.quadraticCurveTo(w,I+(l?30:12),w-24,I),n.fill()):f([w-22,I,w+22,I],8);else if(a==="tubo")i?(n.lineWidth=11,n.strokeStyle=c,n.beginPath(),t==="feliz"?n.arc(w,I+10,19,It,2*It):n.ellipse(w,I,l?20:13,l?24:19,0,0,7),n.stroke()):f([w-20,I+4,w+20,I+4],11);else{let U=(e.gr??1)*(a==="palo"?1.25:a==="faceta"?1.2:1);i?(l&&u(w,I,21*U,25*U,"#fff",5),u(w,I,(l?8:11)*U,(l?8:a==="recorte"?11:14)*U,c),!l&&a!=="recorte"&&u(w+4*U,I-5*U,3.6*U,3.6*U,"#fff")):f([w-14*U,I,w,I+10,w+14*U,I],8)}let C={goma:60,toon:54,anime:66,humano:27,ukiyo:38,heroe:27,barro:66,tubo:44,hueco:42}[a]??38,N={heroe:13,humano:8,ukiyo:5,anime:5,goma:9,toon:11,barro:13,tubo:9}[a]??8,L=a==="anime"?24:21;if(_p[t]||["humano","heroe","anime","toon","barro","ukiyo"].includes(a)){let U=a==="goma"?c:_;f([w-A*L,I-C+(t==="duda"&&A>0?2:h),w,I-C-6+(h+p)/2,w+A*L,I-C+(t==="duda"&&A>0?4:p)],N,U)}if(s.gafas){let U={goma:46,toon:46,anime:48,barro:50,humano:31,ukiyo:31,heroe:32}[a]??32;n.lineWidth=a==="humano"?5:8,n.strokeStyle=["tubo","hueco"].includes(a)?c:"#20242c",n.beginPath(),n.ellipse(w,I,Math.min(U,x+(U>40?6:-3)),U*.86,0,0,7),n.stroke(),A>0&&f([128-x+U*.9,I-4,128+x-U*.9,I-4],6)}}a==="goma"&&u(128,142,17,12,c),(a==="faceta"||a==="recorte")&&(n.fillStyle=b,n.beginPath(),n.moveTo(128,116),n.lineTo(146,152),n.lineTo(118,152),n.fill()),a==="anime"&&f([128,168,125,172],4,b),a==="ukiyo"&&f([134,108,140,152,124,156],4,b);let y={goma:58,toon:36,anime:15,humano:25,ukiyo:11,heroe:27,barro:42,punto:20,recorte:25,palo:27,tubo:30,hueco:28,faceta:24}[a],M=a==="tubo"||a==="hueco"?c:"#5b1420",R=l?Math.max(r,.55):r;if(R>.15){let A=(a==="goma"?40:a==="toon"||a==="barro"?30:a==="anime"?20:a==="humano"||a==="ukiyo"?14:20)*R,w=y*(l?.6:.9);n.fillStyle=M,n.beginPath(),["goma","toon","anime"].includes(a)&&!l?(n.moveTo(128-w,g-4),n.quadraticCurveTo(128,g+3,128+w,g-4),n.quadraticCurveTo(128+w*.7,g+A*1.25,128,g+A*1.25),n.quadraticCurveTo(128-w*.7,g+A*1.25,128-w,g-4)):n.ellipse(128,g,w,4+A*.8,0,0,7),n.fill(),M!==c&&(n.save(),n.clip(),u(128,g+A*1.1,w*.6,A*.5,"#e8616c"),["humano","heroe","toon"].includes(a)&&(n.fillStyle="#fff",n.fillRect(128-w*.8,g-4-A,w*1.6,A*.95)),n.restore()),a==="humano"&&(n.lineWidth=6,n.strokeStyle=S,n.stroke())}else{let A=d*(a==="goma"?1.7:a==="toon"||a==="barro"?1.25:a==="humano"||a==="heroe"?.5:a==="anime"||a==="ukiyo"?.45:1),w={humano:7,ukiyo:7,heroe:7,anime:5,tubo:11,hueco:9,palo:9}[a]??8;if(f([128-y,g-A*.4,128,g+A,128+y,g-A*.4-(t==="duda"?7:0)],w,["humano","ukiyo"].includes(a)?S:c),a==="goma"&&d>0)for(let I of[-1,1])f([128+I*y-8,g-A*.4-8,128+I*(y+8),g-A*.4+2],6);a==="humano"&&f([116,g+14,128,g+17,140,g+14],3,b)}}function bp(n,e,t,i,r,s){let[o,a,l]=e.cab,c=e.lados?Math.max(7,e.lados+2):28,u=e.pelo==="puas",f=(x,m,g,v)=>n.add(Ce(e.facetas?new Ht(1,0):new fe(1,16,12),s,x*o,r+m*a,g*l,Array.isArray(v)?v:o*v)),d=(x,m,g,v,T,b,S)=>{let _=Ce(new dt(T*o,v*a,e.facetas?4:10),s,x*o,r+m*a,g*l);_.rotation.set(b,0,S),n.add(_)};if(t.peinado==="calvo")return;let h=new Y;h.position.y=r,h.rotation.x=-.5;let p=Ce(new fe(1,c,14,0,2*It,0,1.42),s);if(p.scale.set(o*1.07,a*1.07,l*1.09),s.side=wt,h.add(p),n.add(h),e.mono){f(0,1.12,-.35,[o*.34,a*.28,l*.34]),f(0,.98,-.3,o*.3);return}if(u){for(let x=0;x<7;x++){let m=(x-3)/3;d(m*.82,.62-Math.abs(m)*.22,.82-Math.abs(m)*.42,.62+i()*.3,.24,It+.32,m*.5+(i()-.5)*.3)}for(let x of[-1,1])d(x*1.02,.05,.3,1.15,.2,It,x*-.06);if(t.peinado!=="largo")for(let x=0;x<9;x++){let m=x/9*2*It;d(ls(m)*.62,1+i()*.16,oi(m)*.5-.18,.62+i()*.35,.3,oi(m)*.7-.45,-ls(m)*.8)}}else if(t.peinado==="corto"||!t.peinado)for(let x=0;x<6;x++)f((x-2.5)*.27,.84-Math.abs(x-3.2)*.07+i()*.06,.62-Math.abs(x-2.5)*.1,[o*.27,a*.2,l*.3]);if(t.peinado==="largo"){let x=Ce(new fe(1,c,16),s,0,r-a*.62,-l*.42,e.fina?[o*1.03,a*1.12,l*.7]:[o*1.06,a*1.45,l*.72]);if(n.add(x),!u)for(let m of[-1,1])n.add(Ce(new fe(1,14,12),s,m*o*(e.fina?.99:.97),r-a*(e.fina?.22:.35),l*.06,e.fina?[o*.13,a*.82,l*.34]:[o*.2,a*1.05,l*.36]));if(!u){f(0,.84,.3,[o*.82,a*.26,l*.6]);for(let m=0;m<8;m++){let g=(m-3.5)*.25;f(g,.84-g*g*.42+(g>.2?.05:0),.62-Math.abs(g)*.34,[o*.24,a*.22,l*.3])}}}if(t.peinado==="cresta")for(let x=0;x<6;x++)d(0,1.12-Math.abs(x-2)*.1,.62-x*.28,.85,.24,.55-x*.32,0);if(t.peinado==="rizado")for(let x=0;x<34;x++){let m=i()*2*It,g=.22+i()*.8,v=Math.sqrt(Math.max(0,1.1-g*g)),T=oi(m)*v;T>.45&&g<.62||f(ls(m)*v,g,T-.05,.24+i()*.1)}}function pf(n,e,t,i,r){let[s,o,a]=e.cab,l=(u,f,d,h,p=28)=>n.add(Ce(new pe(u,f,d,p),i,0,h,-a*.05)),c=t+o*.72;if(r==="chistera")l(s*1.8,s*1.8,.02,c),l(s*1.12,s*1.02,o*1.7,c+o*.85);else if(r==="cono")l(.004,s*2.1,o*.95,c+o*.3,32);else{let u=Ce(new fe(1,28,12,0,2*It,0,It/2),i,0,t+o*.3,-a*.04,[s*1.14,o*.92,a*1.16]),f=Ce(new pe(1,1,.16,24),i,0,t+o*.36,a*.9,[s*.85,o*.4,a*.75]);n.add(u,f)}}function fr(n,e,t,i,r=1){let s=new gi(t.map(([u,f])=>new ae(f*r,-u*e))).getPoints(20).reverse(),[o,a]=t[0],[l,c]=t.at(-1);n.add(Ce(new Ut(s,24),i),Ce(new fe(a*r,18,14),i,0,-o*e,0),Ce(new fe(c*r,18,14),i,0,-l*e,0))}var Dy=[[0,.058],[.14,.066],[.34,.055],[.6,.059],[.85,.045],[1,.042]],Ny=[[0,.042],[.2,.052],[.45,.044],[.78,.031],[1,.027]],Uy=[[0,.078],[.22,.088],[.55,.078],[.82,.061],[1,.056]],Fy=[[0,.056],[.22,.067],[.42,.061],[.72,.041],[1,.034]];function Oy(n,e){let t=new Y,i=(s,o,a,l,c,u,f=0)=>{let d=new Y,h=new Y;d.position.set(s,o,a),d.rotation.set(f,0,-n*u),d.add(Ce(new zt(c,l*.5,4,8),e,0,-l*.27,0)),h.position.y=-l*.54,h.rotation.z=-n*u*1.3,h.add(Ce(new zt(c*.88,l*.4,4,8),e,0,-l*.22,0)),d.add(h),t.add(d)},r=z(.03,.074,.07,e,.014);r.position.y=-.038,r.userData.hecho=!0,t.add(r);for(let s=0;s<4;s++)i(0,-.07,(s-1.5)*.0175,[.058,.07,.074,.066][3-s],.0092,.16+(3-s)*.03,(1.5-s)*.05);return i(-n*.008,-.018,.032,.058,.0112,.22,-.6),t}function zy([n,e],t,i,r){let s=new Y,o=new Y;return o.position.y=-n,fr(s,n,Dy,t,r),fr(o,e,Ny,t,r),i?fr(s,n,[[0,.064],[.14,.072],[.34,.062],[.55,.067]],i,r):s.add(Ce(new fe(1,18,14),t,0,-.035,0,[.064*r,.082*r,.062*r])),s.add(o),s.b=o,s}function By([n,e],t,i,r,s){let o=new Y,a=new Y;return a.position.y=-n,r?(fr(o,n,Uy,t,s),fr(a,e,Fy,t,s),fr(o,n,[[0,.095],[.3,.098],[.74,.083]],i,s),fr(a,e,[[.56,.056],[.78,.043],[1,.041]],r,s)):(fr(o,n,[[0,.098],[.25,.096],[.6,.08],[1,.064]],i,s),fr(a,e,[[0,.064],[.3,.065],[.7,.053],[1,.046]],i,s)),o.add(a),o.b=a,o}function Gy([n,e,t],i,r){let s=new Y,o=Ce(new zt(n*.55,t*.5,8,16),i,0,0,0,[1,1,.78]);o.rotation.x=It/2;let a=z(n*1.04,e*.24,t*.9,r,e*.11);return a.position.y=-e*.34,a.userData.hecho=!0,s.add(o,a,Ce(new pe(n*.5,n*.56,e*.8,18),i,0,e*.42,-t*.18)),s}function ky(n,e,t,i,r,s){let o=Ce(new qe(e.rc*1.22,.013,8,32),r,0,.622,0);if(o.rotation.x=It/2,o.scale.y=.8,n.add(o),t.dorsal==null)return;let a=new OffscreenCanvas(256,256),l=a.getContext("2d");l.fillStyle="#"+r.color.getHexString(),l.font='900 190px "Arial Narrow", Arial, sans-serif',l.textAlign="center",l.textBaseline="middle",l.fillText(String(t.dorsal),128,140,236);let c=new dn(a);c.colorSpace=Nt,c.anisotropy=4;let u=new pn({map:c,transparent:!0,depthWrite:!1,roughness:.85});for(let[f,d,h]of[[0,.17,.39],[It,.22,.38]]){let p=new We(new pe(.23,.19,d,24,1,!0,f-.55,1.1),u);p.position.y=h,p.scale.z=e.ez*1.04,p.renderOrder=2,p.receiveShadow=!0,p.userData.hecho=!0,n.add(p)}}function Mp(n,e){let t=e==="maniqui";t&&(n={...n,piel:pp,peinado:"calvo",gafas:!1,barba:!1,gorro:!1});let i=n.peinado==="largo"&&["persona","nino"].includes(n.ser),r={...mf[Li[e]],...i&&gf[Li[e]],...rs(n)&&op,...n.bata&&{faldon:[.2,.32,.56],solapa:!0}},s=rs(n),o=sn(n.nombre+e),a=Math.floor(sn("forma"+n.nombre)()*3),l=n.ser==="robot",c=n.ser==="astronauta",u=r.lados??28,f=r.luz,d=(E,G={})=>{r.varillas&&(E="#0b0809");let J=f?P("#0c1220",{r:.4,e:new Te(E).lerp(new Te("#ffffff"),.12),ei:1.7}):P(E,{r:.85,...G});return r.facetas&&(J.flatShading=!0),r.plano&&(J.side=wt),J};r.blanca&&(n={...n,piel:"#fdfcf8"}),t&&Object.assign(r,{ojos:!1,orejas:!1});let h=c?"#eef0f3":l?"#c9d2dc":n.bata??n.tunica??n.traje??n.armadura??n.ropa,p=c?"#dfe3e8":l?"#8d99a8":n.traje??(n.armadura&&"#"+new Te(n.armadura).multiplyScalar(.55).getHexString())??n.pantalon,x=l||n.armadura&&!n.tunica?{m:.7,r:.35}:{},m=d(h,x),g=d(p,x),v=n.armadura?d("#"+new Te(n.armadura).multiplyScalar(.5).getHexString(),{m:.6,r:.4}):d(c?"#eef0f3":l?"#aeb9c6":n.piel,{r:.62,...l&&x}),T=n.mascara?d(n.mascara,{m:.72,r:.32}):d(l?"#aeb9c6":n.piel,{r:.62,...l&&x}),b=d(c?"#5a6470":l?"#59636f":r.negro?"#17151a":"#33291f",{r:.5}),S=d("#"+new Te(h).multiplyScalar(.68).getHexString()),_=d("#fbfaf6",{r:.7}),y=d("#17151a"),M=d(n.pelo,{r:.75}),R=new Y,A=new Y,w=new Y,I=new Y;A.position.y=r.cad,R.add(A),A.add(w),I.position.y=r.cuello,w.add(I);let[C,N,L]=r.cab.map((E,G)=>Li[e]==="toon"?E*[[.92,1.14,.96],[1.12,.92,1.05],[1,1,1]][a][G]:E),U=Py[r.torso]?.[a]??r.torso,O=N*(r.miembro==="goma"||r.cubo?.92:.96);if(r.torso==="cubo"){let E=new We(new pe(.4,.5,.6,4),m);E.rotation.y=It/4,E.scale.z=1;let G=new Y;G.add(E),G.scale.z=.56,G.position.y=.3,E.castShadow=E.receiveShadow=!0,w.add(G);let J=z(.66,.12,.37,b,.01);J.position.y=.02,A.add(J);let j=z(.26,.2,.03,_,.01);j.position.set(0,.36,.185),j.rotation.x=-.07,w.add(j)}else if(r.torso==="aro"){let E=new cn([[0,-.02],[.13,.02],[.2,.44],[0,.52],[-.2,.44],[-.13,.02]].map(([G,J])=>new F(G,J,0)),!0);w.add(Ce(new on(E,60,.034,10,!0),m)),w.add(Ce(new pe(.03,.03,.1,10),m,0,.54,0))}else w.add(df(U,m,u,r.ez)),!r.hilo&&!r.faldon&&!r.mangas&&!r.sinPies&&!r.varillas&&U[1][1]>-.17&&A.add(Ce(new fe(1,u,12),g,0,-.01,0,[Math.min(U[2][0],r.torso==="geo"?.19:9)*1.02,.11,Math.min(U[2][0],.4)*r.ez*1.04]));let V=r.rc&&!r.luz&&Ce(new pe(r.rc,r.rc*1.12,.16,u),v,0,r.cuello-.01,0);if(V&&w.add(V),r.faldon&&!c&&!l){let[E,G,J]=r.faldon,j=Ce(new Ut([[E,.12],[(E+G)/2,-J*.4],[G,-J]].map(([ce,he])=>new ae(ce,he)),28,i?0:.42,i?2*It:2*It-.84),m);j.scale.z=.72,A.add(j),i||A.add(Ce(new fe(1,u,12),g,0,-.01,0,[.172,.11,.11])),m.side=wt,A.add(Ce(new qe(E*.98,.018,8,28),S,0,.07,0,[1,1,1])),A.children.at(-1).rotation.x=It/2,A.children.at(-1).scale.y=.7}if(r.solapa&&!c&&!l){let E=Ce(new dt(.075,.3,3),_,0,.42,.115);E.rotation.set(It+.12,0,0),E.scale.z=.35,w.add(E),w.add(Ce(new fe(1,12,8),y,0,.54,.125,[.045,.025,.02]))}let k=Li[e]==="humano"&&!c&&!l,X=k&&!s,te=X&&n.dorsal!=null,xe=i?.84:1,Ee=X&&(new Te(h).getHSL({}).l>.6?d("#1d2f6f"):d("#f6f3ec"));if(X){ky(w,r,n,m,Ee,d);for(let J of[-1,1]){let j=Ce(new zt(.038,.1,6,12),te?v:m,J*.085,.592,-.02);j.rotation.z=J*1.12,w.add(j)}let E=Ce(new pe(.163,.172,.08,40,1,!0),g,0,-.01,0);E.scale.z=r.ez*1.06,g.side=wt;let G=Ce(new qe(.163,.007,8,40),te?Ee:y,0,.03,0);G.rotation.x=It/2,G.scale.y=r.ez*1.06,w.add(E,G),A.add(Ce(new fe(1,28,16),g,0,-.035,0,[.176,.12,.112]))}if(r.correa&&!c&&!l){let[E,G]=r.correa,J=Ce(new qe(E,.026,8,36),d("#4a2f1c",{r:.5}),0,G,0),j=Ce(new mt(.085,.075,.03),d("#e8b64c",{r:.35}),0,G,E*r.ez+.02);J.rotation.x=It/2,J.scale.set(1,r.ez,1.4),w.add(J,j)}if(r.alambre&&!c&&!l){let E=Ce(new pe(.243,.238,.25,36),g,0,-.03,0);E.scale.z=r.ez,w.add(E);let G=Ce(new mt(.2,.17,.03),g,0,.16,.172);G.rotation.x=-.04,w.add(G);for(let J of[-1,1]){let j=Ce(new zt(.021,.2,5,10),g,J*.095,.3,.148);j.rotation.set(-.3,0,J*.12),w.add(j,Ce(new fe(.02,12,10),d("#ffd34d",{r:.4}),J*.08,.215,.192))}}if(r.gola&&!c&&!l)for(let E=0;E<22;E++){let G=E/22*2*It;w.add(Ce(new fe(1,10,8),_,ls(G)*.13,.64,oi(G)*.115,[.035,.04,.035]))}if(r.bufanda&&!c&&!l){let E=d("#"+new Te(h).offsetHSL(.45,.05,.06).getHexString()),G=Ce(new qe(.15,.065,12,28),E,0,.66,.01);G.rotation.x=It/2+.12;let J=Ce(new zt(.055,.26,6,12),E,.1,.47,.22);J.rotation.set(-.28,0,.12),w.add(G,J)}if(r.obi&&!c&&!l){let E=d("#"+new Te(h).offsetHSL(.5,0,.1).getHexString());w.add(df([[.232,.08],[.245,.1],[.245,.28],[.236,.3]],E,u,.76));for(let G of[-1,1]){let J=Ce(new zt(.018,.28,4,8),_,G*.055,.48,.148);J.rotation.set(-.12,0,G*-.42),w.add(J)}}if(r.cinto&&!c&&!l){let E=Ce(new qe(.185,.035,10,28),y,0,.03,0);E.rotation.x=It/2,E.scale.y=.62,w.add(E,Ce(new pe(.05,.05,.03,20),d("#ffc53d"),0,.03,.13)),w.children.at(-1).rotation.x=It/2;let G=Ce(new pe(.1,.1,.02,5),_,0,.46,.19);G.rotation.x=It/2-.25,w.add(G)}if(r.negro&&!c&&!l)for(let E of[.06,.2])w.add(Ce(new fe(.035,14,10),_,0,E,.262-E*.1));if(Li[e]==="anime"&&!s&&!c&&!l){for(let E of[-1,1]){let G=Ce(new dt(.055,.16,4),_,E*.05,.4,.1);G.rotation.set(It,0,E*.5),w.add(G)}w.add(Ce(new dt(.03,.2,4),d("#d8343f"),0,.3,.1)),w.children.at(-1).rotation.x=It}if(r.remaches)for(let E of[-1,1])w.add(Ce(new pe(.018,.018,.02,12),y,E*r.sb,r.hy,.75));for(let E of r.remaches?w.children.slice(-2):[])E.rotation.x=It/2;let K=r.atleta&&!c&&!l,de=K&&!i&&(n.hace==="boxea"||n.boxeador),Ue=K&&(de?d(h,{r:.5}):g),Re=K&&(de?_:m);if(K){let E=de?v:m,G=w.children.length;if(w.traverse(j=>{de&&j.material===m&&(j.material=v)}),i)for(let j of[-1,1])w.add(Ce(new fe(1,18,14),m,j*.07,.4,.062,[.085,.085,.055]));else{for(let j of[-1,1]){let ce=Ce(new fe(1,20,14),E,j*.1,.43,.098,de?[.112,.085,.058]:[.11,.085,.042]);ce.rotation.z=j*.22,w.add(ce);let he=Ce(new zt(.05,.13,6,12),v,j*.125,.625,-.015);he.rotation.z=j*1.05,w.add(he);let ne=Ce(new fe(1,16,12),E,j*.175,.3,-.01,[.062,.17,.09]);ne.rotation.z=j*-.28,w.add(ne)}if(de)for(let j of[-1,1])for(let ce=0;ce<3;ce++)w.add(Ce(new fe(1,12,10),E,j*.042,.125+ce*.08,.074+ce*.013,[.046,.043,.026]))}for(let j of w.children.slice(G))j.userData.bulto=!0;let J=Ce(new pe(i?.165:.19,i?.205:.238,.11,32,1,!0),Re,0,.085,0);Re.side=wt,J.scale.z=.74,A.add(J,Ce(new fe(1,28,16),Ue,0,-.03,0,[i?.195:.213,.15,i?.14:.155]))}let me=r.cubo||l?null:r.facetas?new Ht(1,1):new fe(1,r.lados?10:36,r.lados?8:26);if(me&&r.menton&&!r.facetas){let E=me.attributes.position;for(let G=0;G<E.count;G++){let J=E.getY(G);if(J<0){let j=r.menton<1?1-.42*J*J:1+.16*-J*(1+J);E.setX(G,E.getX(G)*j),r.menton<1&&E.setZ(G,E.getZ(G)*(1-.15*J*J))}}me.computeVertexNormals()}let Q=r.cubo||l?z(C*2,N*2,L*2,T,l?.05:.02):Ce(me,T,0,0,0,[C,N,L]);if(Q.position.y=O,Q.userData.hecho=!0,f&&!l){Q.geometry=new zn(1,40),Q.material=new pn({color:"#070b14",roughness:1,side:wt});let E=Ce(new qe(1,.13,12,60),d(n.piel),0,O,0,[C,N,C]);I.add(E)}I.add(Q);let ye=new OffscreenCanvas(256,256),le=ye.getContext("2d"),Se=new dn(ye);Se.colorSpace=Nt,Se.anisotropy=4;let Be=r.cubo||l||f,re=1.06,ve=Be?new Tt(2*C*.92,2*C*.92):new fe(1,28,24,It/2-re,2*re,It/2-re*.92,2*re*.92),ge=f||r.cara==="hueco"||l,De=new pn({map:Se,transparent:!0,depthWrite:!1,roughness:.8,...ge&&{emissive:"#ffffff",emissiveMap:Se,emissiveIntensity:f?1.6:.8}}),_e=new We(ve,De);if(_e.renderOrder=2,_e.receiveShadow=!0,Be)_e.position.set(0,O,f&&!l?.02:L+.006);else{_e.position.y=O;let E=r.facetas?1:1.012;if(_e.scale.set(C*E,N*E,L*(r.facetas?1.03:E)),me&&r.menton&&!r.facetas){let G=ve.attributes.position;for(let J=0;J<G.count;J++){let j=G.getY(J);if(j<0){let ce=r.menton<1?1-.42*j*j:1+.16*-j*(1+j);G.setX(J,G.getX(J)*ce),r.menton<1&&G.setZ(J,G.getZ(J)*(1-.15*j*j))}}}}t||I.add(_e);let tt=[];if(r.cara==="barro"&&!l&&(tt=[-1,1].map(E=>{let G=new Y;return G.position.set(E*C*.36,O+N*.26,L*.86),G.add(Ce(new fe(C*.3,22,18),d("#fdfcf7",{r:.35})),Ce(new fe(C*.125,16,12),d("#141216",{r:.2}),-E*C*.05,0,C*.22)),I.add(G),G})),!l){if(r.ojos&&!r.lados&&Li[e]!=="heroe"||Li[e]==="heroe"){let E=Ce(new dt(C*.17,N*.5,10),T,0,O-N*.02,L*.99);E.rotation.x=-.2,E.scale.z=.9,I.add(E,Ce(new fe(C*.15,12,10),T,0,O-N*.22,L*1.06,[1.15,.8,1]))}else r.nariz&&I.add(Ce(new fe(r.nariz,18,14),d("#"+new Te(n.piel).lerp(new Te("#e0605a"),.3).getHexString()),0,O-N*(r.cara==="barro"?.12:.1),L*1.03,[1,.85,1]));if(r.ojos||r.orejas||r.cara==="heroe")for(let E of[-1,1])I.add(Ce(new fe(1,14,12),T,E*C*.99,O-N*.02,-L*.02,r.orejas?[C*.2,N*.24,L*.14]:[C*.12,N*.26,L*.22]))}if(c){let E=Math.max(C,N,L)*1.42,G=new We(new fe(E,32,24),new xn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1})),J=Ce(new qe(E*.68,E*.14,12,32),b,0,O-E*.72,0);G.renderOrder=3,G.position.y=O,J.rotation.x=It/2,I.add(G,J)}else if(l){let E=Ce(new pe(.015,.015,.2),b,0,O+N+.08,0);I.add(E,Ce(new fe(.05),P("#ff5a4f",{e:"#ff5a4f",ei:2}),0,O+N+.2,0))}else if(r.cubo){for(let[E,G]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])n.peinado==="calvo"&&I.add(Ce(new pe(.07,.07,.06,18),T,E*C,O+N+.03,G*L));if(n.peinado!=="calvo"){let E=(G,J,j,ce,he,ne)=>{let oe=z(G,J,j,n.gorro?S:M,.012);oe.position.set(ce,he,ne),I.add(oe)};E(C*2.12,.16,L*2.12,0,O+N,0),E(C*2.12,N*1.2,.1,0,O+N*.3,-L-.01);for(let G of[-1,1])E(.05,N*.7,L*1.3,G*(C+.015),O+N*.55,-L*.35);n.peinado==="largo"&&E(C*2.12,N*2.3,.14,0,O-N*.5,-L-.03);for(let G of[-.5,.5])for(let J of[-.5,.5])I.add(Ce(new pe(.07,.07,.06,18),n.gorro?S:M,G*C*1.05,O+N+.11,J*L*1.05));n.gorro&&E(C*1.9,.05,.24,0,O+N*.82,L+.1),n.peinado==="cresta"&&E(.12,.24,L*1.8,0,O+N+.16,0)}}else if(f){let E=d(n.pelo==="#1b1719"?"#ff4fd8":n.pelo),G=n.peinado==="calvo"?[]:n.peinado==="largo"?[[-1.1,-1.3],[-1.2,0],[-.8,.95],[0,1.25],[.8,.95],[1.2,0],[1.1,-1.3]]:n.peinado==="cresta"?[[-.5,.95],[-.3,1.6],[0,1.1],[.3,1.7],[.5,.95]]:[[-1.05,.3],[-.7,1.05],[-.3,.85],[0,1.25],[.4,.9],[.75,1.05],[1.05,.3]];G.length&&I.add(Ce(new on(new cn(G.map(([J,j])=>new F(J*C,O+j*N,.01))),50,.028,10),E))}else if(r.hilo){let E=d(n.gorro?h:n.pelo);if(n.gorro)pf(I,r,O,E);else if(n.peinado!=="calvo"){let G=n.peinado==="largo"?9:5;for(let J=0;J<G;J++){let j=(J-(G-1)/2)/((G-1)/2),he=n.peinado==="largo"?[[j*.5,.95,0],[j*1.2,.7,-.2],[j*1.35,-.6,-.2]]:[[j*.35,.92,.1],[j*.7,1.2,.1],[j*1.05+.12,1.32,.1]];I.add(Ce(new on(new cn(he.map(([ne,oe,Ne])=>new F(ne*C,O+oe*N,Ne*L))),14,.022,8),E))}}}else r.sombrero&&!(r.sombrero==="chistera"&&n.peinado==="largo")?(r.sombrero==="chistera"&&bp(I,r,n,o,O,M),pf(I,r,O,r.sombrero==="cono"?S:y,r.sombrero)):(n.capucha||bp(I,r,n,o,O,M),n.gorro&&pf(I,r,O,S));let Xe=r.falda&&n.peinado==="largo"&&!c&&!l,st=r.cubo,xt=r.negro&&!l&&!c||r.hilo||r.alambre?y:m,Et=r.negro&&!l&&!c||r.hilo||r.alambre?y:f?d(p):Xe?v:g,Z=!c&&!l&&!s&&["humano","malla","recorte","facetas","anime","consola","heroe"].includes(Li[e])&&!Xe&&Li[e]!=="heroe",fn=E=>{if(k)return Oy(E,v);let[G,J,j]=r.mano,ce=new Y,he=r.guante&&!l?_:f?m:r.hilo||r.alambre?y:c?b:v;if(ce.add(st?Object.assign(z(G*1.9,J*2,j*1.9,he,.015)):Ce(r.facetas?new Ht(1,0):new fe(1,16,12),he,0,-J*.75,0,[G,J,j])),r.guante||r.dedos){for(let oe of[-1,0,1])ce.add(Ce(new zt(G*.3,J*.42,5,10),he,oe*G*.58,-J*1.62,0));let ne=Ce(new zt(G*.28,J*.35,5,10),he,-E*G*.95,-J*.8,j*.4);ne.rotation.z=-E*.8,ce.add(ne)}else if(r.ojos){let ne=Ce(new zt(G*.32,J*.5,5,8),he,-E*G*.8,-J*.6,j*.6);ne.rotation.z=-E*.4,ce.add(ne)}if(r.guante){let ne=Ce(new qe(G*.5,G*.24,10,20),he,0,0,0);ne.rotation.x=It/2,ce.add(ne)}return ce},vt=[-1,1].map(E=>{let G=r.brazo,J=r.miembro==="goma"?yp(G,xt):X||t&&k?zy(G,v,te?null:m,xe):vp(G,m,Z?v:m,u,st);if(K){let ce=i?.72:1;J.traverse(he=>{he.material===m&&(he.material=v)}),J.add(Ce(new fe(1,18,14),v,E*.012,-.03,0,[.1*ce,.115*ce,.098*ce]),Ce(new fe(1,14,12),v,0,-.17,.026,[.064*ce,.1*ce,.064*ce])),J.b.add(Ce(new fe(1,14,12),v,0,-.075,0,[.066*ce,.1,.064*ce]))}J.position.set(E*r.sb,r.hy,0);let j=fn(E);if(j.position.y=-G[1],J.b.add(j),J.b.punta=j,n.hace==="boxea"&&!l){let[ce,he]=r.mano,ne=Math.max(ce*1.9,.1),oe=d(yf(n),{r:.35});j.add(Ce(new fe(1,20,16),oe,0,-he*.85,ne*.12,[ne,ne*1.12,ne*1.08]),Ce(new pe(ne*.72,ne*.8,ne*.7,18),oe,0,ne*.42,0))}if(r.mangas&&!c&&!l){let ce=Ce(new pe(.075,.17,.3,20,1,!0),m,0,-.1,0);m.side=wt,ce.scale.z=.5,J.b.add(ce)}return w.add(J),J}),kt=[-1,1].map(E=>{let G=r.pierna,J=r.miembro==="goma"?yp(G,Et):X||t&&k?By(G,v,t&&s&&!n.traje&&!n.armadura?v:g,te&&_,xe):vp(G,K?v:Et,K?v:Et,u,st);if(J.position.set(E*r.sp,0,0),K){let[,,j]=G,ce=Ce(new Ut([[j*1.07,0],[j*1.2,-.08],[j*1.42,-.27],[j*1.38,-.275]].map(ne=>new ae(...ne)),24),Ue);Ue.side=wt;let he=z(.012,.3,.05,Re,.004);he.position.set(E*j*1.36,-.12,0),he.rotation.z=E*.1,he.userData.hecho=!0,J.add(ce,he,Ce(new fe(j*1.07,24,16),Ue,0,0,0)),J.b.add(Ce(new fe(1,14,12),v,0,-.13,-.032,[.066,.12,.062]))}if(k){let[,j,ce]=r.pie,he=Gy(r.pie,te?_:t&&n.toga?d("#8d1c17",{r:.5}):b,te?y:_);he.position.set(0,-G[1]-j*.28,ce*.2),J.b.add(he),J.b.punta=he}else if(r.sinPies)J.visible=!1;else{let[j,ce,he]=r.pie,ne=r.hilo?y:f?Et:b,oe=st?z(j,ce,he,ne,.012):Ce(r.facetas?new mt(1,1,1):new fe(.5,20,14),ne,0,0,0,r.facetas?[j,ce,he]:[j*1.05,ce*1.35,he*1.05]);oe.position.set(0,-G[1]-ce*.28,he*.22),J.b.add(oe),J.b.punta=oe,r.botas&&J.b.add(xf(G[1]*.45,G[3]*1.5,G[3]*1.45,ne,u).translateY(-G[1]*.5))}return A.add(J),J});if(Xe&&(A.add(df([[.135,.06],[.2,-.08],[.29,-.26],[.28,-.27]],g,28,.85)),g.side=wt),r.base&&R.add(Ce(new pe(.42,.46,.06,40),d(h,{r:.5}),0,.03,0)),r.varillas&&R.add(Ce(new pe(.012,.012,1.2,8),y,.02,.3,-.4)),r.plano){for(let[E,G]of[[0,-1],[1,1]])vt[E].position.z=G*.5,kt[E].position.z=G*.22;I.position.z=.1}if(n.mochila||c){let E=r.brazo[2]+r.sb,G=z(E*1.1,.46,.2,d(c?"#e3e7ec":"#c9964a",{r:.9}),.06);G.position.set(0,r.hy*.62,-(U[3]?.[0]??.2)*(r.ez??.6)-.1),w.add(G)}let Ie=Array.isArray(U?.[0])&&U.length>3?U:ur.torso;js(n,{K:r,tr:w,cab:I,cad:A,bra:vt,pie:kt,cy:O,P:Ie,M:d}),n.toga&&!c&&!l&&mp(n,{K:r,tr:w,cad:A,P:Ie,M:d}),n.laurel&&!c&&!l&&gp({K:r,cab:I,cy:O}),t&&n.armadura&&!c&&!l&&xp({K:r,cab:I,cy:O});let tn=r.cad+r.cuello+O+N,it=n.ser==="nino";it&&(R.scale.setScalar(.72),I.scale.setScalar(1.18)),r.plano&&(R.scale.z*=r.plano);let ct="";return{e:{g:R,cad:A,tr:w,cab:I,bra:vt,pie:kt,pinta:(E,G,J)=>{let j=E+G+J.toFixed(1);if(j!==ct){ct=j,n.mascara&&!l?Js(le,E,G,n):Ly(le,l?{cara:"tubo"}:r,E,G,J,n,Math.floor(sn("ojo"+n.nombre)()*5)),l&&(le.globalCompositeOperation="destination-over",le.fillStyle="#10151d",le.beginPath(),le.roundRect(14,34,228,190,40),le.fill(),le.globalCompositeOperation="source-over"),Se.needsUpdate=!0;for(let ce of tt)ce.scale.set(E==="sorpresa"||E==="miedo"?1.2:1,G?E==="sorpresa"||E==="miedo"?1.2:1:.12,1)}}},K:r,ca:_e,alto:it?tn*.75:tn,libro:1.12*(r.cad+r.hy)/1.36-(r.cab[0]>.26&&!r.plano&&!r.rigido?.1:0)}}function Sp({e:n,K:e,ca:t},i,r,s){let{g:o,cad:a,tr:l,cab:c,bra:u,pie:f}=n,d=i.hace,h=d==="camina"||d==="corre";if(e.cab[0]>.26&&["saluda","celebra"].includes(d)&&(u[1].rotation.z-=.62,d==="celebra"&&(u[0].rotation.z+=.62)),e.cab[0]>.26&&!e.plano&&!e.rigido&&d==="lee")for(let p of u)p.rotation.x+=.42;if(e.plano){let p=s||0,x=(m,g,v)=>{let T=h&&!p?-Math.abs(m.rotation.x)*.8:m.rotation.x;m.rotation.set(0,0,m.rotation.z-T*(p||-g*v))};for(let[m,g]of[[0,-1],[1,1]])x(u[m],g,-.8),x(u[m].b,g,-.8),x(f[m],g,-.45),x(f[m].b,g,-.5);x(l,0,0),x(c,0,0),x(a,0,0),o.rotation.set(0,0,o.rotation.z-o.rotation.x*(p||1)),t.position.x=p*e.cab[0]*.2,h&&(l.rotation.z+=.05*oi(r*7))}if(e.rigido){for(let p of f)p.b.rotation.x=["sentado","escribe","trepa"].includes(d)?p.b.rotation.x:0;for(let p of u)p.b.rotation.set(-.35,0,0);h&&(a.rotation.z=.07*oi(r*(d==="corre"?9.7:6)))}if(e.sinPies&&!["duerme","cae","flota"].includes(d))if(a.rotation.x=0,h){let p=r*(d==="corre"?9.7:6);o.position.y=.16*Math.abs(oi(p)),o.rotation.z=.13*oi(p)}else["sentado","escribe"].includes(d)&&(o.position.y=0);if(e.brio){let p=e.brio*(d==="corre"||d==="celebra"||d==="baila"||d==="salta"?1.4:1),x=h?r*(d==="corre"?19.5:11.9):r*5.2,m=d==="duerme"?.01:.022*p*oi(x);l.scale.set(1-m*.7,1+m,1-m*.7),c.scale.set((1-m*.5)*(i.ser==="nino"?1.18:1),(1+m*.8)*(i.ser==="nino"?1.18:1),(1-m*.5)*(i.ser==="nino"?1.18:1)),c.rotation.z+=.035*p*oi(x*.5),h&&(o.position.y*=1+.5*p)}for(let p of[...u,...f])p.dobla?.()}var Ae=Math.sin,Ks=Math.cos,Jn=Math.PI,Sc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ea=n=>(n=Sc(n),n*n*(3-2*n));function Vy(n,e,t,i,r){n.clearRect(0,0,256,256);let s=r.ser==="robot",o=s?"#7ef7e6":"#1d1a1f";s&&(n.fillStyle="#10151d",n.beginPath(),n.roundRect(18,34,220,180,40),n.fill()),n.strokeStyle=n.fillStyle=o,n.lineWidth=10,n.lineCap="round";let a=112,l=e==="sorpresa"||e==="miedo";for(let u of[-1,1]){let f=128+u*48;t?l?(n.fillStyle=s?o:"#fff",n.beginPath(),n.ellipse(f,a,24,30,0,0,7),n.fill(),n.lineWidth=5,n.stroke(),n.lineWidth=10,n.fillStyle=s?"#10151d":o,n.beginPath(),n.arc(f,a+2,9,0,7),n.fill()):(n.fillStyle=o,n.beginPath(),n.ellipse(f,a,13,20,0,0,7),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(f+4,a-8,5,0,7),n.fill()):(n.beginPath(),n.moveTo(f-17,a+2),n.quadraticCurveTo(f,a+12,f+17,a+2),n.stroke());let[d,h]={enfado:[10,-14],triste:[-12,8],miedo:[-14,6],sorpresa:[-12,-12],duda:u<0?[-14,-8]:[2,2],feliz:[-6,-6]}[e]??[0,0];n.strokeStyle=s?o:r.pelo,n.lineWidth=11,n.beginPath(),n.moveTo(f-u*22,a-40+h*-.2+(e==="enfado"?14:d*.6)),n.lineTo(f+u*22,a-40+(e==="enfado"?-6:h)),n.stroke(),n.strokeStyle=o,n.lineWidth=10}let c=176;if(i>.15)n.fillStyle=s?o:"#5b1820",n.beginPath(),n.ellipse(128,c,l?17:26,6+19*i,0,0,7),n.fill(),!s&&i>.5&&(n.fillStyle="#e8717a",n.beginPath(),n.ellipse(128,c+11*i,14,7*i,0,0,7),n.fill());else{let u={feliz:24,triste:-18,enfado:-12,miedo:-8,sorpresa:0,duda:4}[e]??12;l?(n.fillStyle=s?o:"#5b1820",n.beginPath(),n.ellipse(128,c,13,17,0,0,7),n.fill()):(n.beginPath(),n.moveTo(98,c-u*.2),n.quadraticCurveTo(128,c+u,158,c-u*.2-(e==="duda"?8:0)),n.stroke())}if(!s){n.fillStyle="#ff5a5a30";for(let u of[-1,1])n.beginPath(),n.ellipse(128+u*76,146,18,11,0,0,7),n.fill()}if(r.gafas){n.strokeStyle="#20242c",n.lineWidth=8;for(let u of[-1,1])n.beginPath(),n.roundRect(128+u*48-34,a-28,68,56,18),n.stroke();n.beginPath(),n.moveTo(114,a),n.lineTo(142,a),n.stroke()}r.barba&&(n.fillStyle=r.pelo,n.beginPath(),n.moveTo(128,154),n.quadraticCurveTo(176,150,172,168),n.quadraticCurveTo(128,160,84,168),n.quadraticCurveTo(80,150,128,154),n.fill(),n.beginPath(),n.ellipse(128,212,40,20,0,0,7),n.fill())}function bf(n,e,t,i,r,s,o){let a=new Y,l=new Y,c=z(n,e+n*.3,n,i,n*.3),u=z(n*.94,t,n*.94,r,n*.3);if(c.position.y=-e/2,l.position.y=-e,u.position.y=-t/2,l.add(u),s){let f=z(...s,o,Math.min(...s)*.35);f.position.set(0,-t-s[1]*.1,s[2]>n*1.2?n*.3:0),l.add(f),l.punta=f}return a.add(c,l),a.b=l,a}function Mf(n,e){if(Li[e]){let L=Mp(n,e),U=vf(L.e,n),O={e:L.e,K:L.K,g:L.e.g,mano:L.e.bra[1].b,alto:L.alto,libro:L.libro,plano:!!L.K.plano,lado:0,pon:(V,k)=>{let X=U(V,k);return Sp(L,n,V,O.lado),X}};return O}if(e==="barrio"&&!["robot","astronauta"].includes(n.ser)){let L=fp(n);return{e:L,g:L.g,mano:L.bra[1].b,alto:L.alto,pon:vf(L,n)}}let t=rs(n),i=L=>"#"+new Te(L).multiplyScalar(.55).getHexString(),r=n;t&&(n={...n,ropa:n.bata??n.tunica??n.traje??n.armadura??n.ropa,pantalon:n.traje??(n.armadura&&i(n.armadura))??n.pantalon});let s=n.armadura&&!n.tunica,o=new Y,a=sn(n.nombre),l=n.ser==="robot",c=n.ser==="astronauta",u=P(c?"#eef0f3":l?"#c9d2dc":n.ropa,l||s?{m:.7,r:.35}:{r:.85}),f=P(c?"#dfe3e8":l?"#8d99a8":n.pantalon,l?{m:.7,r:.4}:{r:.9}),d=P(c?"#eef0f3":l?"#aeb9c6":n.mascara??n.piel,n.mascara?{m:.7,r:.32}:{r:.7}),h=n.armadura?P(i(n.armadura),{m:.6,r:.4}):P(c||l?"#aeb9c6":n.piel,{r:.7}),p=P(c?"#5a6470":l?"#59636f":"#2a2422",{r:.7}),x=P(new Te(c?"#d5dae0":n.ropa).multiplyScalar(.72),{r:.9}),m=new Y;m.position.y=.76,o.add(m);let g=new Y;m.add(g);let v=z(.66,.66,.38,u,.09);v.position.y=.33,g.add(v);let T=z(.68,.1,.4,l||c?p:P("#4a3020"),.03);if(T.position.y=.05,g.add(T),r.traje&&!r.pecho&&!r.escudo&&!r.tunica&&!r.bata&&!r.armadura&&!l&&!c){let L=(O,V,k,X,te,xe,Ee,K=0)=>{let de=z(O,V,k,X,.012);de.position.set(te,xe,Ee),de.rotation.z=K,g.add(de)},U=P(i(r.traje),{r:.8});L(.24,.44,.02,P("#f4f1ea",{r:.9}),0,.43,.19),L(.075,.36,.025,P("#a5262c",{r:.6}),0,.4,.203),L(.1,.08,.035,P("#a5262c",{r:.6}),0,.6,.203);for(let O of[-1,1])L(.11,.46,.03,U,O*.145,.43,.2,O*-.16);for(let O of[.13,.05])L(.04,.04,.03,U,0,O+.08,.205)}else if(!(t&&!n.bata&&!l&&!c))if(!l&&!c){let L=z(.2,.56,.03,P("#f4f1ea"),.01);L.position.set(0,.37,.19),g.add(L);for(let U of[-1,1]){let O=z(.13,.13,.03,x,.02);O.position.set(U*.22,.42,.195),g.add(O)}}else{let L=z(.3,.18,.04,P(l?"#1b222c":"#2f6fd0",{e:l?"#27d7c4":0,ei:.8}),.03);L.position.set(0,.4,.2),g.add(L)}let b=new Y;b.position.y=.68,g.add(b);let S=z(.56,.54,.52,d,l?.06:.13);S.position.y=.28,b.add(S);let _=new OffscreenCanvas(256,256),y=_.getContext("2d"),M=new dn(_);M.colorSpace=Nt;let R=new We(new Tt(.5,.5),new pn({map:M,transparent:!0,depthWrite:!1,roughness:.8,...l&&{emissive:"#ffffff",emissiveMap:M,emissiveIntensity:.8}}));if(R.position.set(0,.28,.263),b.add(R),c){let L=new We(new fe(.44,32,24),new xn({color:"#dff0ff",roughness:.05,transparent:!0,opacity:.16,envMapIntensity:1.6,depthWrite:!1}));L.renderOrder=3,L.position.y=.3;let U=new We(new qe(.3,.06,12,32),p);U.rotation.x=Jn/2,U.position.y=.02,b.add(L,U),S.material=P(n.piel,{r:.7})}else if(l){let L=new We(new pe(.015,.015,.2),p),U=new We(new fe(.05),P("#ff5a4f",{e:"#ff5a4f",ei:2}));L.position.y=.64,U.position.y=.76,b.add(L,U)}else{let L=P(n.pelo,{r:.95}),U=(V,k,X,te,xe,Ee,K=0,de=0)=>{let Ue=z(V,k,X,L,Math.min(V,k,X)*.35);Ue.position.set(te,xe,Ee),Ue.rotation.set(de,0,K),b.add(Ue)};if(n.capucha&&(n={...n,peinado:"calvo"}),n.peinado!=="calvo"){U(.6,.16,.56,0,.56,-.01),U(.6,.34,.12,0,.4,-.25);for(let V of[-1,1])U(.07,.2,.4,V*.285,.42,-.06);for(let V=0;V<6;V++)U(.16,.12+a()*.07,.17,-.24+V*.096,.56+a()*.03,.2+a()*.04,(a()-.5)*.5,.2)}if(n.peinado==="largo"){U(.62,.7,.14,0,.16,-.27);for(let V of[-1,1])U(.1,.52,.3,V*.3,.2,-.12)}if(n.peinado==="cresta")for(let V=0;V<7;V++)U(.15,.24,.15,(a()-.5)*.3,.66,.2-V*.075,(a()-.5)*.6,-.3);if(n.peinado==="rizado")for(let V=0;V<20;V++){let k=new We(new fe(.09+a()*.04,10,8),L);k.castShadow=!0,k.position.set((a()-.5)*.56,.54+a()*.14,.24-a()*.54),b.add(k)}if(n.gorro){let V=P(x.color.clone().multiplyScalar(1.2),{r:.9}),k=z(.62,.2,.58,V,.09),X=z(.5,.05,.26,V,.02);k.position.y=.62,X.position.set(0,.55,.38),b.add(k,X)}let O=z(.07,.08,.06,d,.02);O.position.set(0,.23,.28),b.add(O)}let A=[-1,1].map(L=>{let U=bf(.2,.33,.31,u,l||c?u:x,[.19,.17,.19],c?p:l?d:h);return U.position.set(L*.44,.6,0),g.add(U),U}),w=[-1,1].map(L=>{let U=bf(.25,.37,.32,f,f,[.25,.13,.36],p);return U.position.set(L*.17,0,0),m.add(U),U});if(!l&&!c&&js(r,{K:{cab:[.33,.33,.33],cuello:.68,hy:.6,sb:.44,brazo:[.33,.31,.13,.115],pierna:[.37,.32,.14,.14],sp:.17,cad:.76,ez:.6},tr:g,cab:b,cad:m,bra:A,pie:w,cy:.28,P:[[0,-.06],[.33,-.02],[.35,.05],[.35,.33],[.35,.56],[.2,.66],[0,.67]],M:(L,U={})=>P(L,{r:.85,...U})}),n.mochila||c){let L=z(.5,.56,.24,P(c?"#e3e7ec":"#c9964a",{r:.9}),.07);L.position.set(0,.38,-.32),g.add(L)}if(n.ser==="nino"&&o.scale.setScalar(.72),n.hace==="boxea"||n.boxeador)for(let L of A){let U=z(.29,.28,.3,P(yf(n),{r:.45}),.11);U.position.set(0,-.34,.02),L.b.add(U)}let I="",N={g:o,cad:m,tr:g,cab:b,bra:A,pie:w,pinta:(L,U,O)=>{let V=L+U+O.toFixed(1);V!==I&&(I=V,n.mascara?Js(y,L,U,n):Vy(y,L,U,O,n),M.needsUpdate=!0)}};return{e:N,g:o,mano:A[1].b,alto:n.ser==="nino"?1.45:2,pon:vf(N,n)}}function vf(n,e){let t=[[n.g,0],[n.cad,0],[n.tr,.02],[n.cab,.07],...n.bra.flatMap(o=>[[o,.03],[o.b,.08]]),...n.pie.flatMap(o=>[[o,0],[o.b,.01]])],i=[[-.075,.2],[-.035,.25],[0,.25],[.035,.2],[.07,.1]],r=()=>{},s=e.hace==="duerme";return(o,a)=>{if(s)return _f(n,e,o,a);let l=0,c=t.map(()=>[0,0,0]),u=[...new Set(t.flatMap(([,d])=>i.map(([h])=>+(h-d).toFixed(3))))];for(let d of u){let h=t.map(([,x],m)=>[m,i.find(([g])=>+(g-x).toFixed(3)===d)?.[1]]).filter(x=>x[1]);_f({...n,pinta:r},e,o+d,a);let p=i.find(([x])=>x===d)?.[1]??0;l+=n.g.position.y*p;for(let[x,m]of h){let g=t[x][0].rotation;c[x][0]+=g.x*m,c[x][1]+=g.y*m,c[x][2]+=g.z*m}}let f=_f(n,e,o,a);return n.g.position.y=l,t.forEach(([d],h)=>d.rotation.set(...c[h])),f}}function _f(n,e,t,i){let{g:r,cad:s,tr:o,cab:a,bra:[l,c],pie:[u,f]}=n,d=[...e.nombre].reduce((w,I)=>w+I.codePointAt(0),0)%17,h=t+d*.37,p=e.hace,x=0,m=0,g=0,v=e.cara,T=0,b=0,S=(w,I=0,C=0,N=0)=>w.rotation.set(I,C,N),_=(w,I)=>{w.b.rotation.set(-I,0,0)},y=(w,I)=>{w.b.rotation.set(I,0,0)};S(s),S(o,.02*Ae(h*1.7),.04*Ae(h*.6)),S(a,.05*Ae(h*1.1),.16*Ae(h*.7)+.08*Ae(h*1.9),.03*Ae(h*.9)),S(l,.05*Ae(h*1.5),0,-.1),S(c,-.05*Ae(h*1.5+1),0,.1),_(l,.22),_(c,.22),S(u,0,0,-.04),S(f,0,0,.04),y(u,0),y(f,0),o.scale.set(1,1+.008*Ae(h*2.2),1),r.rotation.x=r.rotation.z=0;let M=["habla","explica","saluda","senala"].includes(p),R=M?Sc(Ae(h*13)*.5+Ae(h*7.3)*.5+.25)*(Ae(h*1.3)>-.86?1:0):p==="cae"||p==="asustado"?.8:p==="celebra"?.7:0;if(p==="camina"||p==="corre"){let w=p==="corre",I=h*2*Jn*(w?1.55:.95),C=w?.95:.55,N=(L,U)=>{S(L,-C*Ae(I+U)),y(L,(w?1.5:.85)*Math.max(0,Ks(I+U))+.08)};N(u,0),N(f,Jn),S(l,C*Ae(I),0,-.08),S(c,-C*Ae(I),0,.08),_(l,w?1.5:.4),_(c,w?1.5:.4),S(o,w?.22:.06,.1*Ae(I)),x=(w?.1:.04)*Math.abs(Ks(I)),m=t*(w?3.6:1.35),a.rotation.y*=.4}else if(p==="habla"||p==="explica"){let w=p==="explica"?1:.6;S(c,-.55*w-.4*w*Ae(h*2.1),0,.25+.15*Ae(h*1.3)),_(c,1.1+.45*Ae(h*2.7)),S(l,-.45*w-.35*w*Ae(h*1.7+2),0,-.22),_(l,1+.4*Ae(h*2.3+1)),a.rotation.x+=.07*Ae(h*3.1),s.rotation.y=.1*Ae(h*.8)}else if(p==="saluda")S(c,-.2,0,2.55),c.b.rotation.set(0,0,.35+.5*Ae(h*9)),a.rotation.z=.1;else if(p==="senala"){let w=ea(t/.35);S(c,-1.45*w,-.25,.35*w),_(c,.05),S(l,.1,0,-.35),_(l,1.2),o.rotation.y=-.15*w,c.rotation.x+=.05*Ae(h*5)}else if(p==="piensa")S(c,-1,-.45,0),_(c,2.1),S(l,-.5,.5,0),_(l,1.5),a.rotation.set(-.12+.06*Ae(h),.3*Ae(h*.8),.14);else if(p==="celebra"){let w=h*2*Jn*1.6;x=.34*Math.abs(Ae(w/2)),S(l,0,0,-2.7+.25*Ae(w)),S(c,0,0,2.7-.25*Ae(w)),_(l,.2),_(c,.2),y(u,.5*Math.abs(Ae(w/2))),y(f,.5*Math.abs(Ae(w/2)))}else if(p==="salta"){let w=(t%1.15+1.15)%1.15/1.15,I=Sc((w-.22)/.56),C=4*I*(1-I);x=C*1.05-(w<.22?.16*Ae(w/.22*Jn):w>.78?.16*Ae((w-.78)/.22*Jn):0);let N=w<.22||w>.78?1:0;y(u,N*.7+C*.9),y(f,N*.7+C*.4),S(u,-N*.4-C*.5),S(f,-N*.4+C*.2),S(l,0,0,-.4-C*2),S(c,0,0,.4+C*2)}else if(p==="baila"){let w=h*2*Jn*.95;x=.09*Ae(w)**2,S(s,0,.42*Ae(w/2),.12*Ae(w)),o.rotation.y+=.22*Ae(w/2-.5),o.rotation.z=-.1*Ae(w-.3),S(l,-1.2-.6*Ae(w),0,-.5),S(c,-1.2+.6*Ae(w),0,.5),_(l,1.3),_(c,1.3),y(u,.3+.3*Ae(w)),y(f,.3-.3*Ae(w)),S(u,-.15-.15*Ae(w)),S(f,-.15+.15*Ae(w)),a.rotation.z=.15*Ae(w)}else if(p==="boxea"){let w=0,I=0,C=1;for(let k of[...e.golpea??[],...e.recibe??[]])C=Math.min(C,ea(Math.abs(t-k.c)/.3-.6));for(let k of e.golpea??[]){let X=t-k.c,te=X<0?ea(1+X/.2):ea(1-(X-.08)/.3);te>w&&(w=te,I=k.zona==="cuerpo"?1:0)}let N=h*.62%1,L=(k,X)=>{let te=(N-k)/X;return Math.abs(te)<1?ea(1-Math.abs(te)):0},U=Math.max(L(.2,.1),L(.42,.1))*C,O=Math.max(L(.62,.13)*C,w),V=Ae(h*7.8);x=.035*Math.abs(V)-.05-.12*w*I,T=.24*w,S(o,.16+.08*O,.3-.28*U-.85*O,.03*V),S(a,-.02,-.22+.25*U+.7*O,.05*Ae(h*3.9)),S(l,-.75-.82*U,-.1,-.12*(1-U)),_(l,2.05-1.95*U),S(c,-.7-(.87-.5*I)*O-.42*w*(1-I),.1,.14*(1-O)),_(c,2.15-(2.05-.75*I)*O),S(u,-.34-.1*U,0,-.1),y(u,.36+.1*V),S(f,.22+.12*O,0,.1),y(f,.3-.1*V)}else if(p==="cae")r.rotation.x=-.5+.25*Ae(h*2),r.rotation.z=.5*Ae(h*1.6),x=1.6+.2*Ae(h*2),S(l,-.6+Ae(h*11)*.7,0,-1.9),S(c,-.6+Ae(h*11+2)*.7,0,1.9),S(u,.5*Ae(h*9)),S(f,-.5*Ae(h*9)),y(u,.8),y(f,.6);else if(p==="sentado"||p==="escribe")x=.52-s.position.y,S(u,-1.5,0,-.05),S(f,-1.5,0,.05),y(u,1.5),y(f,1.5),p==="escribe"&&(S(l,-.95+.05*Ae(h*17),.15,0),S(c,-.95+.05*Ae(h*19+1),-.15,0),_(l,.55+.1*Ae(h*23)),_(c,.55+.1*Ae(h*21)),o.rotation.x=.1,a.rotation.x=.1+.04*Ae(h*2));else if(p==="trepa"){let w=h*2*Jn*.8;g=t*.75,S(l,-2.6+.35*Ae(w),0,-.05),S(c,-2.6-.35*Ae(w),0,.05),_(l,.5+.4*Ae(w)),_(c,.5-.4*Ae(w)),S(u,-.9+.4*Ae(w+Jn)),S(f,-.9+.4*Ae(w)),y(u,1.3-.3*Ae(w)),y(f,1.3+.3*Ae(w)),a.rotation.x=-.35}else if(p==="mira-arriba")S(a,(e.peinado==="largo"?-.14:-.5)+.04*Ae(h),.12*Ae(h*.7)),o.rotation.x=-.1,S(c,-2.1,-.5,.2),_(c,1.5);else if(p==="asustado"){let w=.022*Ae(t*23)+.012*Ae(t*37);r.rotation.z=w,S(l,-1.5,.3,-.2),S(c,-1.5,-.3,.2),_(l,1.9),_(c,1.9),o.rotation.x=-.12,y(u,.25),y(f,.25),S(u,-.15),S(f,-.12)}else if(p==="triste")o.rotation.x=.22,S(a,.42+.04*Ae(h),.1*Ae(h*.6)),S(l,-.12),S(c,-.12),_(l,.1),_(c,.1);else if(p==="empuja"){let w=h*5;S(o,.4),S(l,-1.75),S(c,-1.75),_(l,.25),_(c,.25),S(u,-.5*Ae(w)),S(f,.5*Ae(w)),y(u,.3+.4*Math.max(0,Ks(w))),y(f,.3+.4*Math.max(0,-Ks(w))),m=t*.5}else p==="lee"?(S(l,-.9,.3,0),S(c,-.9,-.3,0),_(l,1.1),_(c,1.1),S(a,.3+.03*Ae(h),.12*Ae(h*1.1))):p==="flota"?(x=.7+.18*Ae(h*.9),r.rotation.z=.16*Ae(h*.5),r.rotation.x=-.15+.12*Ae(h*.7),S(l,-.3+.3*Ae(h*.8),0,-.75),S(c,-.3+.3*Ae(h*.8+2),0,.75),S(u,-.3+.2*Ae(h)),S(f,.1+.2*Ae(h+2)),y(u,.5),y(f,.7)):p==="duerme"&&(r.rotation.x=-Jn/2,x=.25,o.scale.z=1+.05*Ae(h*1.6),a.rotation.set(0,0,0));for(let w of e.recibe??[]){let I=t-w.c;if(I<=0)continue;let C=(1-Math.exp(-I*26))*(w.que==="ko"?1:Math.exp(-I*2.3)),N=w.zona==="cuerpo";if(!(C<.01)){o.rotation.x+=(N?.6:-.5)*C,a.rotation.x+=(N?.35:-.85)*C,a.rotation.y+=.5*C,a.rotation.z+=.25*C,T-=(N?.16:.26)*C;for(let[L,U]of[[l,-1],[c,1]])L.rotation.z+=U*.75*C,L.rotation.x*=1-.4*C,L.b.rotation.x*=1-.6*C;if(v=I<.5||w.que==="ko"?"miedo":v,w.que==="ko"){let L=Sc(I/.7),U=L*L;r.rotation.x=-Jn/2*U,x=.2*U+(I>.7?.12*Math.abs(Ae((I-.7)*9))*Math.exp(-(I-.7)*5):0),o.rotation.x+=.42*U,a.rotation.x+=.5*U;for(let O of[u,f])O.rotation.x*=1-U,O.b.rotation.x*=1-U;b=L}}}s.position.z=T,r.position.y=x+g;let A=p==="duerme"||(t+d*.4)%3.1<.12;return n.pinta(v,!A&&b<.8,R),m}function Tp(n){let e=new Y,t=n.ser==="gato",i=P(n.pelo,{r:.95}),r=P(new Te(n.pelo).lerp(new Te("#fff"),.55),{r:.95}),s=P("#1b1719",{r:.4}),o=new Y;o.position.y=.46,e.add(o);let a=z(.36,.34,.82,i,.12);o.add(a);let l=new Y;l.position.set(0,.26,.46),o.add(l),l.add(z(.4,.36,.36,i,.12));let c=z(.2,.16,t?.1:.24,r,.06);c.position.set(0,-.07,t?.2:.25),l.add(c);let u=z(.08,.06,.05,s,.02);u.position.set(0,-.02,t?.26:.38),l.add(u);let f=[-1,1].map(x=>{let m=new We(new fe(.036,12,10),s);m.position.set(x*.1,.05,.18),l.add(m);let g=t?new We(new dt(.08,.17,4),i):z(.1,.24,.06,i,.03);return g.position.set(x*(t?.13:.21),t?.24:.06,0),g.castShadow=!0,l.add(g),m}),d=new Y;d.position.set(0,.12,-.42);let h=z(.08,.42,.08,i,.035);h.position.y=.2,d.add(h),o.add(d);let p=[[-.12,.28],[.12,.28],[-.12,-.28],[.12,-.28]].map(([x,m])=>{let g=bf(.12,.2,.2,i,r,[.13,.07,.17],r);return g.position.set(x,-.08,m),o.add(g),g});return{g:e,mano:l,alto:.95,pon(x){let m=n.hace,g=m==="corre",v=g||m==="camina",T=x*2*Jn*(g?2.2:1.2);p.forEach((S,_)=>{let y=[0,Jn,Jn,0][_];S.rotation.x=v?-(g?.9:.5)*Ae(T+y):0,S.b.rotation.x=v?.9*Math.max(0,Ks(T+y)):0}),d.rotation.set(-.6,0,.5*Ae(x*(t?2:9))),l.rotation.set(.06*Ae(x*2),.25*Ae(x*.9),.12*Ae(x*1.3)),f.forEach(S=>{S.scale.y=x%2.9<.1?.1:1});let b=v?.05*Math.abs(Ks(T)):0;if(m==="salta"||m==="celebra"){let S=x%.8/.8;b=1.6*S*(1-S)}return o.rotation.x=0,m==="sentado"&&(o.rotation.x=-.5,p[2].rotation.x=p[3].rotation.x=-1),e.position.y=b,v?x*(g?3.6:1.35):0}}}var Ft=Math.PI,an=Math.sin,Ir=Math.cos,Tc=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),cs=n=>(n=Tc(n),n*n*(3-2*n)),ta={piel:["#f0a9b4","#d9788d","celdas",.8,"Piel"],grasa:["#f6cf72","#e0a63c","bolas",.8,"Grasa"],musculo:["#c23a3a","#8f1f28","fibras",1.3,"M\xFAsculo"],sangre:["#a3121f","#e0404a","bolas",.55,"Sangre"],nervio:["#f3e2a0","#c79a3a","fibras",.35,"Nervio"],hueso:["#f1e8d2","#cdb98f","poros",1.1,"Hueso"],medula:["#8c2f36","#e9b44c","poros",.7,"M\xE9dula"],hierba:["#5fae3a","#3f8a2c","motas",.3,"Hierba"],tierra:["#7a5233","#563620","motas",1,"Tierra"],arena:["#e8cb8c","#c9a35c","motas",.9,"Arena"],arcilla:["#b5653e","#8f4526","fibras",.8,"Arcilla"],roca:["#80858e","#5b6069","celdas",1.2,"Roca"],agua:["#2c8fd1","#7fd0ff","ondas",1,"Agua"],petroleo:["#17161c","#4a4560","ondas",.7,"Petr\xF3leo"],lava:["#ff6a1f","#ffd34d","ondas",.9,"Lava"],hielo:["#bfe6f7","#ffffff","celdas",.8,"Hielo"],nieve:["#f4f8fc","#d3e0ec","motas",.5,"Nieve"],asfalto:["#454952","#2c2f36","motas",.5,"Asfalto"],hormigon:["#b4b5b3","#8e908f","motas",.8,"Hormig\xF3n"],ladrillo:["#b9553d","#e2cdb8","ladrillos",.9,"Ladrillo"],madera:["#b17a45","#80532b","fibras",.8,"Madera"],metal:["#aab4c0","#7a8592","liso",.5,"Metal"],plastico:["#3f7fe0","#2c62b8","liso",.5,"Pl\xE1stico"],cristal:["#a9dcea","#e9fbff","liso",.4,"Cristal"],cable:["#d98a3d","#a85f1f","fibras",.5,"Cobre"],pan:["#d99a4e","#b87530","poros",.7,"Pan"],queso:["#ffc93c","#eba61c","poros",.4,"Queso"],chocolate:["#5a3220","#7d4a30","liso",.6,"Chocolate"]},Sf=new Map;function Hy(n){if(Sf.has(n))return Sf.get(n);let[e,t,i]=ta[n],r=512,s=new OffscreenCanvas(r,r),o=s.getContext("2d"),a=sn("capa"+n),l=u=>{for(let f of[-r,0,r])for(let d of[-r,0,r])o.save(),o.translate(f,d),u(),o.restore()};if(o.fillStyle=e,o.fillRect(0,0,r,r),o.strokeStyle=o.fillStyle=t,i==="celdas")for(let u=0;u<8;u++)for(let f=0;f<8;f++){let d=[f*64+(u%2?32:0)+a()*8,u*64+32+a()*8,24+a()*7,22+a()*7];l(()=>{o.globalAlpha=.55,o.lineWidth=6,o.beginPath(),o.ellipse(...d,0,0,7),o.stroke(),o.globalAlpha=.7,o.beginPath(),o.arc(d[0],d[1],7,0,7),o.fill()})}if(i==="bolas")for(let u=0;u<70;u++){let f=[a()*r,a()*r,16+a()*26];l(()=>{o.globalAlpha=.5,o.lineWidth=5,o.beginPath(),o.arc(...f,0,7),o.stroke(),o.globalAlpha=.28,o.beginPath(),o.arc(...f,0,7),o.fill(),o.globalAlpha=.5,o.save(),o.fillStyle="#fff",o.beginPath(),o.arc(f[0]-f[2]*.35,f[1]-f[2]*.35,f[2]*.18,0,7),o.fill(),o.restore()})}if(i==="fibras")for(let u=0;u<26;u++){let f=u/26*r;o.globalAlpha=.35+a()*.4,o.lineWidth=3+a()*6,o.beginPath();for(let d=0;d<=r;d+=16)o.lineTo(d,f+5*an(d/r*Ft*4+u));o.stroke(),o.globalAlpha=.3;for(let d=a()*30;d<r;d+=26)o.fillRect(d,f+6,3,10)}if(i==="poros")for(let u=0;u<90;u++){let f=[a()*r,a()*r,5+a()*15,4+a()*10,a()*3];o.globalAlpha=.4+a()*.4,l(()=>{o.beginPath(),o.ellipse(...f,0,7),o.fill()})}if(i==="motas")for(let u=0;u<520;u++){o.globalAlpha=.25+a()*.5;let f=3+a()*a()*22;o.beginPath(),o.ellipse(a()*r,a()*r,f,f*.7,a()*3,0,7),o.fill()}if(i==="ondas")for(let u=0;u<12;u++){o.globalAlpha=.3+a()*.3,o.lineWidth=5+a()*5,o.beginPath();for(let f=0;f<=r;f+=8)o.lineTo(f,u/12*r+9*an(f/r*Ft*6+u*2));o.stroke()}if(i==="ladrillos"){o.lineWidth=8;for(let u=0;u<8;u++){o.beginPath(),o.moveTo(0,u*64),o.lineTo(r,u*64);for(let f=0;f<5;f++)o.moveTo(f*128+(u%2?64:0),u*64),o.lineTo(f*128+(u%2?64:0),u*64+64);o.stroke()}}if(i==="liso"){o.globalAlpha=.35;for(let u=0;u<5;u++)o.fillRect(0,u*104+20,r,10+a()*20)}let c=new dn(s);return c.colorSpace=Nt,c.wrapS=c.wrapT=On,c.repeat.set(.72,.72),c.anisotropy=8,Sf.set(n,c),c}var Jt=(n,e,t,i,r=0,s=32)=>W(new pe(n,e,t,s),i,0,r,0),wc={flecha:()=>{let n=new Y,e=W(new dt(.2,.55,4),Le("metal","#dfe5ec"),0,.275,0);e.rotation.x=Ft,e.scale.z=.35,n.add(e,Jt(.06,.06,.16,P("#4a4f58",{m:.6,r:.4}),.6),Jt(.045,.045,2.6,P("#8a6239",{r:.8}),1.95));for(let t=0;t<3;t++){let i=new Y,r=z(.02,.55,.2,P("#d8353b",{r:.7}),.005);r.position.set(0,3,.12),i.add(r),i.rotation.y=t*Ft*2/3,n.add(i)}return n},aguja:()=>{let n=new Y,e=Le("metal","#e3e9f0"),t=W(new dt(.05,.4,20),e,0,.2,0);return t.rotation.x=Ft,n.add(t,Jt(.05,.05,1.2,e,1),Jt(.13,.1,.2,P("#2f8fe0"),1.68),Jt(.24,.24,1.3,new xn({color:"#dff3ff",roughness:.1,transparent:!0,opacity:.5}),2.4),Jt(.21,.21,.8,P("#58c8ff",{e:"#2a8fd0",ei:.5}),2.2)),n},clavo:()=>{let n=new Y,e=Le("metal","#b9c2cc"),t=W(new dt(.1,.35,24),e,0,.175,0);return t.rotation.x=Ft,n.add(t,Jt(.1,.1,1.7,e,1.2),Jt(.28,.28,.1,e,2.1)),n},taladro:()=>{let n=new Y,e=Le("metal","#cfd7e0"),t=W(new dt(.17,.3,28),e,0,.15,0);t.rotation.x=Ft,n.add(t,Jt(.1,.1,2,e,1.3));let i=[];for(let r=0;r<=90;r++)i.push(new F(Ir(r/90*Ft*12)*.13,.3+r/90*1.9,an(r/90*Ft*12)*.13));return n.add(W(new on(new cn(i),220,.05,8),e),Jt(.28,.2,.5,P("#2b2f38",{r:.5}),2.5),Jt(.42,.36,.7,P("#f5b81f",{r:.4}),3.1)),n.giro=16,n},raiz:()=>{let n=new Y,e=P("#8a6239",{r:1}),t=sn("raiz");for(let i=0;i<9;i++){let r=i/9*Ft*2,s=i?.5+t()*.7:0,o=i?.5+t()*1.2:2.4;n.add(W(new on(new cn([new F(0,i?o+.5:2.6,0),new F(Ir(r)*s*.5,o,an(r)*.1),new F(Ir(r)*s,i?o-.45:0,an(r)*.1)]),24,i?.035:.09,8),e))}return n.add(W(new Ht(.6,1),P("#4c9a3c",{plano:!0}),0,3,0)),n},gota:()=>{let n=[];for(let t=0;t<=24;t++){let i=t/24;n.push(new ae(an(i*Ft)*.3*(1-i*.62)+.001,i))}let e=new Y;return e.add(W(new Ut(n,32),P("#3aa9ff",{r:.1,e:"#1d6fc0",ei:.4}))),e},rayo:()=>{let n=new Y;return n.add(Jt(.05,.05,4,new qt({color:new Te("#ffd98a").multiplyScalar(4),toneMapped:!1}),2),W(new fe(.13,24,16),new qt({color:new Te("#fff0c0").multiplyScalar(5),toneMapped:!1}))),n}};function wp(n){let e=new Y,t=3.3,i=.62,r=n.capas,s=2.9,o=r.reduce((p,x)=>p+ta[x.capa][3],0),a=(p,x)=>p===0?0:(p===r.length?.035:.055)*(an(x*3.1+p*2.3)+.5*an(x*7.3+p)),l=[],c=0;[...r].reverse().forEach((p,x)=>{let[m,,,g]=ta[p.capa],v=g/o*s,T=new $t,b=40,S=A=>(A/b-.5)*t;for(let A=0;A<=b;A++)T[A?"lineTo":"moveTo"](S(A),c+a(x,S(A)));for(let A=b;A>=0;A--)T.lineTo(S(A),c+v+a(x+1,S(A)));let _=Hy(p.capa),y=P("#ffffff",{mapa:_,r:["agua","sangre","petroleo","metal","cristal","plastico"].includes(p.capa)?.25:.75,...p.capa==="lava"&&{e:"#ff5a10",ei:.7}}),M=P(m,{r:.8}),R=new We(new Yn(T,{depth:i*2,bevelEnabled:!1}),[y,M]);R.position.z=-i,R.castShadow=R.receiveShadow=!0,e.add(R),l.push({...p,a:c,b:c+v}),c+=v}),e.marcas=[];let u=n.entra?l[Math.max(0,l.length-1-Tc(Math.round(n.hasta??r.length-2),0,r.length-1))]:null,f=u?(u.a+u.b)/2:0,d=p=>Math.min(1.1,p*.3);if(u){let p=(wc[n.entra]??wc.flecha)(),x=new Y;x.add(p),x.position.z=i+.02,e.add(x);let m=new $t;m.moveTo(-.3,0),m.bezierCurveTo(-.2,-.3,-.1,-.8,0,-1),m.bezierCurveTo(.1,-.8,.2,-.3,.3,0);let g=new We(new xi(m,16),new qt({color:r[0].capa==="piel"?"#4a0d18":"#1d1512"}));g.position.set(0,s+.03,i+.012),e.add(g);let v=r[0].capa==="piel"?"#c81e2d":ta[r[Math.min(1,r.length-1)].capa][0],T=new Sn(new Ht(.045,0),P(v,{r:.4}),46),b=new Zt;T.frustumCulled=!1,e.add(T);let S=n.fase??"entra",_=s-f,y=S==="entra"?null:["#d8323f","#f6f1ff","#ffb347"].map((R,A)=>{let w=[S==="limpia"?20:54,{dentro:12,limpia:46,tapa:6}[S]??22,{cura:40,tapa:150}[S]??14][A],I=new Sn(A?new fe(A===1?.1:.055,16,12):new fe(.07,14,10),P(R,{r:.4,e:R,ei:.15}),w);return I.frustumCulled=!1,e.add(I),I}),M=S==="cura"?[...Array(19)].map((R,A)=>{let w=f+(A+.5)/19*_,I=.08+.42*(A+.5)/19,C=W(new on(new sr(new F(-I,w+.025*(A%2?1:-1),0),new F(0,w-.06,.05),new F(I,w+.025*(A%2?-1:1),0)),16,.066,8),P("#f7c1c6",{r:.6}),0,0,i+.03);return C.userData.i=A,e.add(C),C}):[];e.anima=(R,A)=>{let w=R-(S==="entra"?d(A):S==="sale"?n.sale??A*.42:0),I=S==="cura"?cs((R-.4)/Math.max(1,A-1.1)):0,C=S==="dentro"?f+.03*an(R*6):S==="sale"?w<0?f:f+7*w*w:["cura","tapa","limpia"].includes(S)?99:w<0?s+2.6*Math.pow(-w/d(A),1.6):s-_*(1-Math.exp(-w*9));x.position.y=C,x.visible=C<9,p.giro&&(p.rotation.y=-R*p.giro);let N=S==="entra"?s-C:_*(1-I);if(g.scale.set(Tc(N/1.4,.001,["sale","cura","tapa","limpia"].includes(S)?1.3:.72)*(1-I*.5),Math.max(.001,N),1),M.forEach(L=>{L.scale.x=Math.max(.001,cs((I*21-L.userData.i)/2))}),y?.forEach((L,U)=>{for(let O=0;O<L.count;O++){let V=Ee=>{let K=an(O*12.98+U*37.7+Ee*78.2)*43758.5;return K-Math.floor(K)},k=(V(1)+R*(.12+.14*V(2))*(U===1?.6:1))%1,X=V(3)*_*.95,te=(.06+.3*(1-X/_))*(1-I*.6),xe=V(4)<.5?-1:1;if(S==="tapa"&&U===2){let Ee=cs((R-V(1)*Math.max(1,A-1.6))/.7),K=(.05+.4*(1-X/_))*(V(6)*2-1);b.scale.setScalar(Ee*(1.5+V(5))),b.position.set(K+xe*1.3*(1-Ee),s-X-.06,i+.06+.08*V(7)),b.updateMatrix(),L.setMatrixAt(O,b.matrix);continue}b.scale.setScalar((.6+.6*V(5))*an(k*Ft)*(U===0?1-I*.85:1)),b.position.set(xe*(1.2*(1-k)**2+te*V(6)),s-X-.1+.06*an(R*3+O),i+.05+.1*V(7)),b.updateMatrix(),L.setMatrixAt(O,b.matrix)}L.instanceMatrix.needsUpdate=!0}),!(S!=="entra"&&(T.visible=S==="sale"&&w>0,!T.visible))){e.position.x=w>0&&w<.5?.05*an(w*80)*(1-w*2):0;for(let L=0;L<46;L++){let U=V=>{let k=an(L*12.98+V*78.2)*43758.5;return k-Math.floor(k)},O=w-U(1)*.12;b.scale.setScalar(O<0||O>1.1?0:1.2-O),b.position.set((U(2)-.5)*3.4*O,s+(1.5+U(3)*2.6)*O-4.6*O*O,i+U(4)*.9*O),b.updateMatrix(),T.setMatrixAt(L,b.matrix)}T.instanceMatrix.needsUpdate=!0}},S==="entra"&&e.marcas.push({foco:.3,de:R=>d(R)+.1,dura:.7,en:()=>new F(0,x.position.y,i+.1)})}let h=l.length;return l.forEach((p,x)=>{let m=h-1-x;e.marcas.push({texto:p.etiqueta??ta[p.capa][4],de:g=>(u?d(g)+.25:.35)+m*Math.min(.45,g*.55/h),en:()=>new F((m%2?-1:1)*t*.33,(p.a+p.b)/2,i)})}),e.alto=s+(u?.75:.1),e.ancho=t,e}function Ap(n){let e=new Y,t=P(n.color??"#e6a883",{r:.7}),i=[[.001,.3],[.2,.3],[.185,.5],[.2,.8],[.29,1.2],[.3,1.45],[.25,1.75],[.24,1.95],[.3,2.15],[.34,2.5],[.36,2.9]].map(p=>new ae(...p)),r=P("#6d7a4a",{r:.95}),s=P("#2f3440",{r:.6}),o=n.fase??"dentro";e.add(W(new Ut(new gi(i).getPoints(60),48),t),Jt(.47,.43,1.1,r,2.85,40),Jt(.225,.215,.34,P("#f2f0ea",{r:.95}),.46));let a=z(.5,.3,.95,s,.13);a.position.set(0,.2,.2);let l=z(.54,.1,1,P("#f2f0ea"),.04);if(l.position.set(0,.05,.2),e.add(a,l),e.alto=2.9,e.ancho=2.6,e.marcas=[],o==="cura"){for(let p=0;p<5;p++){let x=W(new qe(.262+.012*p,.05,10,48),P(p%2?"#f7f3ea":"#e9e2d3",{r:1}),0,1.12+p*.085,0);x.rotation.set(Ft/2+.08*(p%2?1:-1),0,0),e.add(x)}return e.anima=()=>{},e}let c=(wc[n.entra]??wc.flecha)(),u=new Y;c.scale.setScalar(.62),u.add(c),u.rotation.z=-Ft/2+.12,e.add(u);let f=W(new fe(.09,20,14),P("#8f1424",{r:.4}),.27,1.3,.06),d=new Sn(new fe(.035,12,10),P("#c81e2d",{r:.25}),16),h=new Zt;return f.scale.set(.4,1,1),d.frustumCulled=!1,e.add(f,d),e.anima=(p,x)=>{let m=o==="entra"?.45:-1,g=p-m;u.position.set(g<0?-.14+9*-g:-.14,1.3-.1*Math.max(0,-g),.04),u.rotation.y=g>0?.1*an(g*40)*Math.exp(-g*2.2)+.012*an(p*5):0,f.visible=g>0,e.rotation.y=.06*an(p*.9);for(let v=0;v<16;v++){let T=an(v*12.98)*43758.5,b=T-Math.floor(T),S=(b+p*.32)%1,_=g>b*1.2;h.scale.set(_?1:0,_?1.5:0,_?1:0),h.position.set(.3-.06*S+.02*b,1.24-.85*S*S,.1*(b-.3)),h.updateMatrix(),d.setMatrixAt(v,h.matrix)}d.instanceMatrix.needsUpdate=!0},e.marcas.push({foco:.34,de:()=>o==="entra"?.47:.25,dura:.7,en:()=>e.localToWorld(new F(.28,1.3,.1))}),e}var Wy={carcasa:[.62,n=>{let e=new Y,t=P(n??"#f5b81f",{r:.4,dos:!0}),i=W(new pe(.62,.62,.62,48,1,!0,.5,Ft*2-1.5),t);e.add(i);for(let r of[-.31,.31]){let s=W(new qe(.62,.035,10,60),t,0,r,0);s.rotation.x=Ft/2,e.add(s)}return e}],tapa:[.2,n=>{let e=new Y,t=P(n??"#2b2f38",{r:.45});e.add(Jt(.6,.64,.16,t,0,48));for(let i=0;i<6;i++)e.add(W(new pe(.05,.05,.05,16),Le("metal"),Ir(i*Ft/3)*.47,.1,an(i*Ft/3)*.47));return e}],engranaje:[.24,n=>{let e=new Y,t=Le("metal",n??"#e0803a");e.add(Jt(.44,.44,.2,t,0,48),Jt(.16,.16,.26,Le("metal","#dfe5ec"),0));for(let i=0;i<16;i++){let r=new Y,s=z(.15,.2,.1,t,.015);s.position.x=.49,r.add(s),r.rotation.y=i*Ft/8,e.add(r)}return e.gira=1.6,e}],muelle:[.62,n=>{let e=[];for(let t=0;t<=160;t++)e.push(new F(Ir(t/160*Ft*11)*.34,(t/160-.5)*.58,an(t/160*Ft*11)*.34));return W(new on(new cn(e),320,.045,10),Le("metal",n??"#cfd8e2"))}],iman:[.36,n=>{let e=new Y;for(let t=0;t<4;t++)e.add(W(new pe(.44,.44,.34,16,1,!1,t*Ft/2+.04,Ft/2-.08),P(t%2?"#2f6fe0":n??"#e0322b",{r:.35})));return e.gira=3.4,e}],bobina:[.5,n=>{let e=new Y,t=Le("metal",n??"#d9803a");e.add(Jt(.2,.2,.5,P("#4a505b",{m:.5,r:.5})));for(let i=0;i<9;i++){let r=W(new qe(.36,.036,10,48),t,0,-.2+i*.05,0);r.rotation.x=Ft/2,e.add(r)}return e}],eje:[.7,n=>Jt(.09,.09,.7,Le("metal",n??"#dfe5ec"))],aro:[.14,n=>{let e=W(new qe(.46,.07,14,56),Le("metal",n??"#b9c4d0")),t=new Y;return e.rotation.x=Ft/2,t.add(e),t}],rodamiento:[.2,n=>{let e=new Y,t=Le("metal",n??"#cfd8e2");for(let i of[.5,.26]){let r=W(new qe(i,.05,12,56),t);r.rotation.x=Ft/2,e.add(r)}for(let i=0;i<9;i++)e.add(W(new fe(.085,20,14),Le("metal","#ffffff"),Ir(i*Ft/4.5)*.38,0,an(i*Ft/4.5)*.38));return e.gira=2.2,e}],cilindro:[.5,n=>Jt(.42,.42,.5,Le("plastico",n??"#4f8bff"))],piston:[.6,n=>{let e=new Y,t=Le("metal",n??"#cfd8e2");e.add(Jt(.4,.4,.3,t,.14,40),Jt(.09,.09,.4,t,-.14));for(let i of[.08,.2]){let r=W(new qe(.4,.02,8,48),P("#2b2f38"),0,i,0);r.rotation.x=Ft/2,e.add(r)}return e.bombea=.1,e}],ventilador:[.18,n=>{let e=new Y,t=P(n??"#39c0d8",{r:.4,dos:!0});e.add(Jt(.13,.13,.16,P("#2b2f38")));for(let i=0;i<7;i++){let r=new Y,s=z(.42,.02,.2,t,.005);s.position.x=.32,s.rotation.x=.5,r.add(s),r.rotation.y=i*Ft/3.5,e.add(r)}return e.gira=8,e}],pila:[.6,n=>{let e=new Y;return e.add(Jt(.3,.3,.5,P(n??"#2fae5a",{r:.35})),Jt(.305,.305,.14,Le("oro"),.16),Jt(.1,.1,.08,Le("metal"),.29)),e}],chip:[.12,n=>{let e=new Y;e.add(z(1,.06,1,P(n??"#1d6b46",{r:.5}),.02));let t=z(.42,.08,.42,P("#1c1f27",{r:.3}),.01);t.position.y=.06,e.add(t);for(let i=0;i<24;i++){let r=i>>2>>1,s=z(.03,.02,.12,Le("oro"),.002),o=i%4*Ft/2;s.position.set(Ir(o)*.28+an(o)*(r-1)*.13,.05,an(o)*.28-Ir(o)*(r-1)*.13),s.rotation.y=Ft/2-o,e.add(s)}return e}],lente:[.16,n=>{let e=W(new fe(.48,48,24),new xn({color:n??"#a8dcff",roughness:.03,transparent:!0,opacity:.55,clearcoat:1,envMapIntensity:2}));e.scale.y=.17;let t=new Y,i=W(new qe(.48,.04,12,56),P("#23262e",{r:.4}));return i.rotation.x=Ft/2,t.add(e,i),t}],pantalla:[.08,n=>{let e=new Y;e.add(z(.72,.05,1.2,P("#15171d",{r:.15}),.02));let t=z(.64,.01,1.1,P(n??"#2f7bff",{e:n??"#2f7bff",ei:.7}),.003);return t.position.y=.03,e.add(t),e}],punta:[.6,n=>{let e=new Y;return e.add(W(new dt(.3,.5,40),Le("metal",n??"#e6ebf1"),0,.05,0),Jt(.3,.3,.1,Le("metal","#aab4c0"),-.25)),e}],bola:[.6,n=>W(new fe(.3,40,28),Le("plastico",n??"#ff5a4f"))],caja:[.5,n=>z(.95,.5,.95,Le("plastico",n??"#8a93a3"),.06)],tornillo:[.5,n=>{let e=new Y,t=Le("metal",n??"#c4ccd6");e.add(Jt(.09,.09,.42,t,-.04),W(new pe(.2,.2,.1,6),t,0,.2,0));for(let i=0;i<6;i++){let r=W(new qe(.095,.016,6,24),t,0,-.22+i*.06,0);r.rotation.x=Ft/2,e.add(r)}return e}]};function Ep(n){let e=new Y,t=n.piezas.map(d=>{let[h,p]=Wy[d.pieza],x=new Y,m=p(d.color);return x.add(m),e.add(x),{...d,h,q:x,x:m}}),i=t.reduce((d,h)=>d+h.h*.8,0),r=Math.min(1.35,2.1/i),s=Math.min(.34,1.7/t.length),o=t.length,a=(d,h)=>cs((d-Math.min(.7,h*.14))/.7)*(1-cs((d-h+.75)/.55));e.marcas=[];let l=(d,h)=>{let p=a(d,h),x=0;e.alto=i*r+p*s*(o-1)+.25,[...t].reverse().forEach((m,g)=>{let v=m.h*.8*r;m.q.position.y=x+v/2+.06,x+=v+p*s,m.q.scale.setScalar(r),m.x.gira&&(m.x.rotation.y=d*m.x.gira),m.x.bombea&&(m.x.position.y=m.x.bombea*an(d*9)*p)}),t.forEach((m,g)=>{let v=f(g,d,h);m.q.position.z=v*.5,m.q.scale.setScalar(r*(1+v*.16))}),e.rotation.y=.5+d*.35,e.rotation.z=.07},c=d=>Math.max(.3,(d-2.1)/o),u=(d,h)=>Math.min(.7,h*.14)+.55+d*c(h),f=(d,h,p)=>cs((h-u(d,p))/.2)*(1-cs((h-u(d,p)-c(p))/.2))*a(h,p);return t.forEach((d,h)=>{let p=()=>d.q.getWorldPosition(new F);d.etiqueta&&e.marcas.push({texto:d.etiqueta,lado:h%2?-1:1,aparte:.62*r,de:x=>u(h,x),hasta:x=>x-.75,en:p}),e.marcas.push({foco:Math.max(.42,d.h*.7)*r,de:x=>u(h,x),dura:.55,en:p})}),e.anima=l,e.alto=i*r,e.ancho=1.9,l(0,4),e}var Cp=n=>{let e=new Y,t=.25+1.75*Tc(n.alto??1),i=Le(n.material??"plastico",n.color??"#ffb02e"),r=z(.62,t,.62,i,.07);return r.position.y=t/2,e.add(r),e};var ot=Math.PI,Ze=(...n)=>{let e=new Y;return e.add(...n.filter(Boolean)),e},nt=(n,e,t,i,r=0,s=0,o=0,a=28)=>W(new pe(n,e,t,a),i,r,s,o),hr=(n,e,t=0,i=0,r=0)=>W(new fe(n,32,24),e,t,i,r),we=(n,e,t,i)=>(n.position.set(e,t,i),n),_i=n=>(n.castShadow=!1,n),us=(n,e,t,i=.03)=>{let r=new Yn(n,{depth:e,bevelEnabled:!0,bevelSize:i,bevelThickness:i,bevelSegments:3,curveSegments:24});return r.center(),W(r,t)},Rp={0:[[[0,1],[-.5,.8],[-.52,.25],[0,0],[.52,.25],[.5,.8],[0,1]]],1:[[[-.35,.74],[-.15,.88],[.05,1]],[[.05,1],[.05,.5],[.05,0]]],2:[[[-.45,.78],[-.1,1],[.4,.86],[.36,.55],[-.45,0]],[[-.45,0],[0,0],[.5,0]]],3:[[[-.42,.88],[0,1],[.42,.8],[.3,.58],[-.05,.52]],[[-.05,.52],[.38,.45],[.46,.2],[.05,0],[-.45,.12]]],4:[[[.2,0],[.2,.5],[.2,1]],[[.2,1],[-.2,.62],[-.52,.32]],[[-.52,.32],[0,.32],[.52,.32]]],5:[[[.42,1],[0,1],[-.38,1]],[[-.38,1],[-.42,.8],[-.42,.58]],[[-.42,.58],[.1,.66],[.48,.38],[.2,.03],[-.45,.08]]],6:[[[.34,.97],[-.15,.85],[-.48,.4],[-.2,.02],[.3,.06],[.46,.32],[.1,.54],[-.38,.38]]],7:[[[-.45,1],[0,1],[.46,1]],[[.46,1],[.12,.5],[-.12,0]]],8:[[[0,.53],[-.38,.74],[0,1],[.38,.74],[0,.53],[-.46,.26],[0,0],[.46,.26],[0,.53]]],9:[[[-.34,.03],[.15,.15],[.48,.6],[.2,.98],[-.3,.94],[-.46,.68],[-.1,.46],[.38,.62]]],"%":[[[.4,1],[0,.5],[-.4,0]],[[-.38,.88],[-.36,.87]],[[.38,.12],[.36,.13]]],"+":[[[0,.8],[0,.2]],[[-.42,.5],[.42,.5]]],"-":[[[-.38,.5],[.38,.5]]],x:[[[-.38,.75],[.38,.15]],[[.38,.75],[-.38,.15]]],".":[[[-.01,.01],[.01,0]]],",":[[[.02,.06],[-.06,-.12]]]},Xy={cubos:"cubo",barrio:"hojas",papel:"disco",riso:"disco",vidriera:"disco",sombras:"disco",linea:"disco",pizarra:"disco",plastilina:"bola",inflado:"bola",goma:"bola",dibujos:"bola",maqueta:"bola",ladrillos:"cubo",pixel:"cubo",ukiyo:"capas",poligonos:"cono",retro:"cono"},ai,Ip=n=>{ai=Xy[n]};function na(n,e){if(ai==="hojas")return hf(n);if(ai){let s=new Y,o=1+n()*.8,a=P(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:ai==="cono"}),l=P("#6f4a2c",{r:1}),c=(u,f,d,h,p)=>{let x=W(u,a,f,d,h);p&&x.scale.set(...p),s.add(x)};if(s.add(ai==="cubo"?z(.26,o,.26,l,.01).translateY(o/2):nt(.07,ai==="bola"?.2:.11,o,l,0,o/2,0,ai==="cono"?5:14)),ai==="disco")c(new fe(.78,32,22),0,o+.55,0,[1,1.12,1]);else if(ai==="bola")for(let[u,f,d,h]of[[0,.35,0,.66],[-.42,.15,.12,.44],[.44,.2,.05,.47],[.05,.85,0,.46]])c(new fe(h,26,18),u,o+f,d);else if(ai==="cubo")for(let[u,f,d,h]of[[0,.4,0,1.25],[.12,1.15,0,.8],[-.62,.3,.15,.5]]){let p=z(h,h*.8,h,a,.01);p.position.set(u,o+f,d),s.add(p)}else if(ai==="capas")for(let u=0;u<4;u++)c(new fe(1,24,14),(u%2?-.35:.3)*(1-u*.15),o*.75+u*.36,0,[.9-u*.15,.17,.62-u*.1]);else for(let u=0;u<2;u++)c(new dt(.82-u*.22,1.25,6),0,o+.4+u*.62,0);return s}let t=new Y,i=1+n()*.8,r=P(e??["#5fae3a","#4c9a3c","#79bd3f","#3f8a45"][n()*4|0],{r:.95,plano:!0});t.add(nt(.09,.15,i,P("#6f4a2c",{r:1}),0,i/2,0,8));for(let s=0;s<6;s++){let o=W(new Ht(.45+n()*.3,1),r,(n()-.5)*.9,i+.25+n()*.7,(n()-.5)*.9);o.rotation.set(n()*3,n()*3,0),t.add(o)}return t}function wf(n){let e=new Y,t=P(["#2f6b41","#27593a","#397a48"][n()*3|0],{r:1,plano:!0}),i=.5;e.add(nt(.09,.13,i,P("#5a3c25"),0,i/2,0,8));for(let r=0;r<4;r++)e.add(nt(.02,.85-r*.17,.85,t,0,i+.3+r*.5,0,9));return e}function Ac(n,e){let t=new Y,i=2.4+n()*.8,r=2.4+(n()*2|0)*1.3,s=2.6,o=P(e??["#f3ead8","#ead9bd","#f6f1e6","#d9c7e6","#e9cfae"][n()*5|0],{r:.95}),a=P("#5b3b22",{r:.9}),l=P(["#c0432f","#a8392c","#8f4a2a","#b65a34"][n()*4|0],{mapa:gt("teja"),rep:[3,2],r:.9,relieve:2});t.add(we(z(i,r,s,o,0),0,r/2,0));let c=new $t([[-i/2-.25,0],[i/2+.25,0],[0,1.5]].map(p=>new ae(...p))),u=new Yn(c,{depth:s+.3,bevelEnabled:!1}),f=W(u,o,0,r,-s/2-.15);f.scale.set(.96,.96,.98),t.add(f);let d=Math.hypot(i/2+.3,1.5);for(let p of[-1,1]){let x=z(d+.15,.14,s+.55,l,.02);x.position.set(p*(i/4+.07),r+.78,0),x.rotation.z=-p*Math.atan2(1.5,i/2+.25),t.add(x)}let h=(p,x,m)=>{if(t.add(we(z(.62,.8,.06,a,.01),p,x,s/2+.02),we(z(.5,.68,.07,P(m?"#ffd27a":"#86a5bf",m?{e:"#ffb84a",ei:1.1}:{r:.2,m:.3}),.01),p,x,s/2+.035),we(z(.04,.68,.08,a,0),p,x,s/2+.045)),n()<.6){t.add(we(z(.66,.14,.2,a,.02),p,x-.48,s/2+.12));for(let g=0;g<5;g++)t.add(hr(.07,P(["#ff5d8f","#ffd23f","#ff7a45"][g%3]),p-.24+g*.12,x-.36,s/2+.15))}};t.add(we(z(.7,1.35,.08,P("#6d4526",{mapa:gt("madera")}),.02),-i*.22,.68,s/2+.03)),h(i*.24,1.15,n()<.7);for(let p=2.35;p<r;p+=1.3)h(-i*.22,p+.05,n()<.5),h(i*.24,p+.05,n()<.7);for(let p=1.85;p<r;p+=1.3)t.add(we(z(i+.04,.11,s+.04,a,.01),0,p,0));for(let p of[-i/2,i/2])t.add(we(z(.13,r,.13,a,.01),p,r/2,s/2));return t}function ia(n,e=8+n()*14,t){let i=2.6+n()*1.8,r=new pn({color:["#dfe3ea","#c8cfda","#b7a998","#9fb0c4","#d8c6b0"][n()*5|0],roughness:.55,metalness:.15}),s=Math.round(i),o=Math.max(1,Math.round(e/4));r.map=gt("ventanas").clone(),r.emissiveMap=gt("ventanas-luz").clone();for(let l of[r.map,r.emissiveMap])l.wrapS=l.wrapT=On,l.repeat.set(s/3,o/2),l.offset.set((n()*8|0)/8,(n()*8|0)/8),l.needsUpdate=!0;r.emissive.set("#ffffff"),r.emissiveIntensity=t?1.25:.05;let a=Ze(we(z(i,e,i,r,0),0,e/2,0),we(z(i+.12,.24,i+.12,P("#8b93a0"),0),0,e,0));return n()<.5&&a.add(nt(.03,.03,1.6,P("#555c66"),0,e+.9,0,8)),a.add(we(z(.8,.5,.8,P("#7c8590"),.02),i*.2,e+.3,-i*.1)),a}function ra(n){let e=P("#23272e",{m:.5,r:.5});return Ze(nt(.05,.08,3,e,0,1.5,0,10),we(z(.34,.06,.34,e,.01),0,3.35,0),_i(we(z(.24,.36,.24,P("#ffe2a0",{e:"#ffb347",ei:n?3.2:.3}),.02),0,3.14,0)),nt(.14,.16,.1,e,0,.05,0,12))}function Lp(n,e,t){let i=new Y,r=14,s=["#e23c3c","#ffd23f","#3fae5a","#3f7fe0","#ffffff","#b23f8f"],o=new $t([[-.17,0],[.17,0],[0,-.42]].map(l=>new ae(...l))),a=new xi(o);for(let l=0;l<r;l++){let c=(l+.5)/r,u=W(a,P(s[l%6],{dos:!0}));u.position.set(n[0]+(e[0]-n[0])*c,n[1]+(e[1]-n[1])*c-Math.sin(c*ot)*.8,n[2]+(e[2]-n[2])*c),u.userData.ond=l*.7,i.add(u)}return i}function dr(n,e=9,t="#ffffff"){let i=[];for(let s=0;s<e;s++){let o=(n()-.5)*90,a=15+n()*12,l=-22-n()*45,c=1.6+n()*2.2;for(let u=0;u<11;u++)i.push({p:[o+(n()-.5)*8*c*.6,a+n()*1.3*c*.5,l+(n()-.5)*3],s:[c*(.7+n()*.7),c*(.55+n()*.4),c*.8]})}let r=yt(ai==="cubo"?new mt(1.7,1.3,1.7):ai==="cono"?new Ht(1,0):new Ht(1,2),P(t,{r:1,e:t,ei:.22}),i,!1);return r.receiveShadow=!1,r}var Pp=(n=10,e=.7,t=.2)=>{let i=new $t;for(let s=0;s<=n*4;s++){let o=s/(n*4)*2*ot,a=s%4<2?e+t:e;i[s?"lineTo":"moveTo"](Math.cos(o)*a,Math.sin(o)*a)}let r=new Yr;return r.absarc(0,0,e*.32,0,2*ot,!0),i.holes.push(r),i},qy=n=>{let e=new Y,t=nt(.5,.5,.1,n,0,0,0,48),i=W(new qe(.46,.045,12,48),n);i.rotation.x=ot/2,t.castShadow=!0;let r=z(.12,.14,.44,n,.03);return e.add(t,i,r),e.rotation.x=ot/2,Ze(we(e,0,.55,0))};function Yy(n,e){let t=new Y,i=[[0,0],[.62,0],[.66,.05],[.56,.1],[.42,1.12],[.34,1.24],[0,1.26]].map(u=>new ae(Math.max(u[0],.001),u[1])),r=n.color??"#6a22b8",s=ot*.62,o=P(r,{m:.85,r:.22,dos:!0}),a=P("#d8dbe2",{m:.9,r:.25}),l=["#5a2f17","#7a4523","#3d1f10"].map(u=>P(u,{r:.9}));t.add(W(new Ut(i,56,s/2,ot*2-s),o),W(new qe(.65,.025,10,56),a,0,.02,0)),t.children[1].rotation.x=ot/2;let c=[[],[],[]];for(let u=0;u<900;u++){let f=.1+e()*.72,d=(.55-(f-.1)*.135)*Math.sqrt(e())*.98,h=e()*ot*2,p=.018+e()*.03;c[e()*3|0].push({p:[Math.cos(h)*d,f,Math.sin(h)*d],r:[e()*6,e()*6,e()*6],s:[p,p,p]})}c.forEach((u,f)=>t.add(yt(new Ht(1,0),l[f],u,!1)));for(let u=-3;u<=3;u++)for(let f=-3;f<=3;f++)u*u+f*f<=10&&t.add(W(new mt(.09,.06,.09),a,u*.15,-.05,f*.15));for(let u of[-.15,.15]){let f=W(new dt(.045,.34,4),a,u,1.34,.05);f.rotation.x=ot,t.add(f)}return t.add(W(new pe(.34,.34,.16,48),P("#17181b",{r:.4,m:.5}),0,1.56,0)),t.position.y=.08,Ze(t)}var bt={capsula:Yy,arbol:(n,e)=>na(e,n.color),casa:(n,e)=>Ac(e,n.color),edificio:(n,e,t)=>ia(e,9,t.noche),farola:(n,e,t)=>ra(t.noche),coche:(n,e)=>{let t=Le("plastico",n.color??"#e0452f"),i=P("#1d2733",{r:.1,m:.4}),r=P("#17181b",{r:.9}),s=Ze(we(z(1.5,.5,3.4,t,.14),0,.62,0),we(z(1.3,.52,1.8,t,.16),0,1.06,-.15),we(z(1.32,.36,1.5,i,.08),0,1.08,-.15),we(z(1.16,.36,1.84,i,.08),0,1.08,-.15));s.ruedas=[];for(let o of[-.72,.72])for(let a of[-1.05,1.05]){let l=new Y,c=nt(.34,.34,.24,r),u=nt(.18,.18,.26,P("#c9ced6",{m:.8,r:.3}),0,0,0,6);c.rotation.z=u.rotation.z=ot/2,l.add(c,u),l.position.set(o,.34,a),s.add(l),s.ruedas.push(l)}for(let o of[-.5,.5])s.add(we(z(.3,.14,.06,P("#fff6d8",{e:"#ffe9ad",ei:1.5}),.02),o,.68,1.7),we(z(.3,.12,.06,P("#ff3b30",{e:"#ff2a1f",ei:1}),.02),o,.7,-1.7));return s},barco:n=>{let e=new $t;e.moveTo(-.8,-1.8),e.lineTo(.8,-1.8),e.quadraticCurveTo(1,1,0,2.2),e.quadraticCurveTo(-1,1,-.8,-1.8);let t=us(e,.7,Le("plastico",n.color??"#d9512c"),.06);t.rotation.x=-ot/2,t.rotation.z=ot,t.position.set(0,.3,0);let i=new $t([[0,0],[1.5,0],[0,3]].map(s=>new ae(...s))),r=W(new xi(i),P("#fbf7ec",{dos:!0}),0,1,-.2);return r.rotation.y=ot/2,Ze(t,we(z(.9,.1,2.6,P("#b98a56"),.02),0,.68,0),nt(.05,.06,3.6,P("#6b4a2d"),0,2.3,.1,8),r)},avion:n=>{let e=Le("plastico","#f4f6fa"),t=Le("plastico",n.color??"#e0452f"),i=W(new zt(.36,2.6,8,24),e,0,1,0);i.rotation.x=ot/2;let r=Ze(i,we(z(4.2,.07,.8,e,.03),0,.95,.1),we(z(1.5,.06,.42,e,.03),0,1.15,-1.45),we(z(.07,.8,.5,t,.03),0,1.6,-1.5),we(z(.5,.16,.4,P("#17202b",{r:.1}),.06),0,1.22,1.35));for(let s of[-1.1,1.1]){let o=nt(.17,.14,.6,t,s,.76,.3);o.rotation.x=ot/2,r.add(o)}return r},cohete:n=>{let e=Le("plastico","#f2f4f8"),t=Le("plastico",n.color??"#e0452f"),i=[[0,3.6],[.16,3.3],[.36,2.8],[.5,2.1],[.52,1.2],[.42,.5],[0,.5]].map(o=>new ae(...o)),r=Ze(W(new Ut(i.reverse(),36),e),W(new fe(.24,24,18),P("#5fc3ff",{r:.1,m:.3,e:"#1d6fa8",ei:.5}),0,2.1,.36),nt(.3,.4,.22,P("#545c68",{m:.8,r:.35}),0,.42,0));r.add(W(new Ut([[0,3.62],[.17,3.31],[.38,2.78]].map(o=>new ae(...o)).reverse(),36),t));for(let o=0;o<3;o++){let a=new $t;a.moveTo(0,1.3),a.quadraticCurveTo(.7,.9,.72,0),a.lineTo(0,.45);let l=us(a,.06,t,.02),c=new Y;l.position.set(.72,.72,0),c.rotation.y=o*2*ot/3+ot/2,c.add(l),r.add(c)}let s=_i(W(new dt(.3,1.5,24),P("#ffb02e",{e:"#ff8a1f",ei:3}),0,-.35,0));return s.rotation.x=ot,r.llama=s,r.add(s),r},satelite:()=>{let n=P("#2b4fa8",{m:.5,r:.3,e:"#16337d",ei:.3}),e=Ze(we(z(.8,.9,.8,Le("oro"),.05),0,1,0));for(let i of[-1,1]){e.add(we(z(.4,.06,.06,P("#ccd2da"),0),i*.6,1,0));for(let r=0;r<3;r++)e.add(we(z(.58,.8,.04,n,.01),i*(1.1+r*.62),1,0))}let t=W(new fe(.42,24,12,0,2*ot,0,1),P("#f1f3f6",{dos:!0,r:.4}),0,1.35,.4);return t.rotation.x=-2,e.add(t),e},planeta:n=>{let e=n.color?P(n.color,{r:.85,mapa:gt("roca")}):P("#ffffff",{mapa:gt("planeta"),r:.7}),t=_i(W(new fe(1.06,48,32),new qt({color:n.color??"#7ec8ff",transparent:!0,opacity:.16,side:yn})));return Ze(we(Ze(hr(1,e),t),0,1,0))},sol:()=>Ze(_i(hr(1,P("#ffd23f",{e:"#ffae1a",ei:2.4}),0,1,0))),luna:()=>Ze(hr(1,P("#ffffff",{mapa:gt("crateres"),r:1,relieve:2}),0,1,0)),moneda:()=>qy(Le("oro")),monedas:(n,e)=>{let t=Le("oro"),i=new Y;for(let[r,s,o]of[[0,0,12],[-.62,.2,7],[.6,.1,9],[.1,.66,4],[-.3,-.6,14],[.5,-.55,6]])for(let a=0;a<o;a++){let l=nt(.29,.29,.07,t,r+(e()-.5)*.05,.036+a*.074,s+(e()-.5)*.05,32);i.add(l)}return i},billetes:(n,e)=>{let t=new Y,i=P("#6fae6a",{r:.9}),r=P("#f0ead2");for(let s=0;s<5;s++){let o=Ze(we(z(1.1,.15,.52,i,.02),0,0,0),we(z(.16,.16,.53,r,.01),0,0,0));o.position.set((e()-.5)*.12,.08+s*.155,0),o.rotation.y=(e()-.5)*.3,t.add(o)}return t},caja:n=>Ze(we(z(1,1,1,n.color?Le(n.material??"plastico",n.color):P("#ffffff",{mapa:gt("madera"),relieve:1}),.03),0,.5,0)),cofre:()=>{let n=P("#a8713f",{mapa:gt("madera")}),e=Le("oro"),t=new Y,i=nt(.5,.5,1.4,n);i.rotation.z=ot/2,i.scale.set(1,1,1);let r=W(new pe(.5,.5,1.4,24,1,!1,0,ot),n);r.rotation.z=ot/2,t.add(r,we(z(.2,.24,.1,e,.02),0,0,.5)),t.children[1].position.z=1,r.position.z=.5,t.position.set(0,.7,-.5);let s=Ze(we(z(1.4,.7,1,n,.02),0,.35,0),t,_i(we(z(1.2,.1,.8,P("#ffd76a",{e:"#ffbf2e",ei:1.6}),.02),0,.68,0)));for(let o of[-.55,.55])s.add(we(z(.12,.72,1.03,e,.02),o,.36,0));return s.abre=t,s},movil:n=>Tf(Ze(we(z(.92,1.9,.1,P("#15171b",{r:.25,m:.6}),.05),0,1,0)),lr(n.texto??"\u2665",{fondo:n.color??"#7a3ff0",letra:"#ffffff",w:300,h:640}),.82,1.76,1,.056),pantalla:n=>Tf(Ze(we(z(2.9,1.75,.1,P("#1a1d23",{r:.4}),.04),0,1.9,0),we(z(.1,1.1,.1,P("#30353d"),0),0,.5,-.06),we(z(1.1,.06,.5,P("#30353d"),.02),0,.03,0)),lr(n.texto??"\u2582\u2584\u2586\u2588",{fondo:n.color??"#12305c",letra:"#ffffff"}),2.74,1.6,1.9,.06),trono:n=>{let e=P(n.color??"#565d5a",{r:.7}),t=P("#2e6b45",{r:.9}),i=Ze(we(z(1.3,.55,1.1,e,.04),0,.28,0),we(z(1.05,.1,.9,t,.04),0,.58,.04),we(z(1.3,2.3,.22,e,.04),0,1.4,-.5),we(z(.9,1.5,.06,t,.03),0,1.4,-.37));for(let r of[-1,1])i.add(we(z(.2,.5,1.1,e,.04),r*.62,.78,0),we(W(new dt(.16,.7,4),e),r*.55,2.85,-.5));return i.add(we(W(new dt(.2,.95,4),e),0,3,-.5)),i},pizarra:n=>{let e=P("#ffffff",{mapa:gt("madera")}),t=Ze(we(z(2.5,1.55,.07,e,.02),0,1.75,0),we(W(new Tt(2.34,1.4),P("#ffffff",{r:1,mapa:lr(n.texto??"E = mc\xB2",{fondo:"#1f4a39",letra:"#f2f5ee",w:430,h:257,fuente:"Caveat"})})),0,1.75,.045));for(let i of[-1,1])t.add(we(z(.08,2.2,.08,e,0),i*1.05,1.1,-.06));return t},maquina:n=>{let e=Le("metal","#6b7480"),t=P(n.color??"#5fe3ff",{e:n.color??"#5fe3ff",ei:2.2}),i=Ze(we(W(new pe(1.15,1.3,.3,36),e),0,.15,0),we(W(new qe(1.05,.13,16,60),e),0,1.55,0),we(W(new qe(.9,.035,10,60),t),0,1.55,.06),we(W(new fe(.34,32,20),t),0,1.55,0));for(let r=0;r<8;r++){let s=r/8*2*Math.PI,o=z(.26,.3,.34,P("#3b424c",{m:.5,r:.5}),.03);o.position.set(Math.cos(s)*1.05,1.55+Math.sin(s)*1.05,0),o.rotation.z=s,i.add(o)}for(let r of[-1,1])i.add(we(z(.2,1.2,.3,e,.03),r*1.02,.75,0));return i},cartel:n=>{let e=we(z(1.7,1.05,.08,P("#e8dcc0"),.02),0,1.75,0),t=W(new Tt(1.6,.95),P("#ffffff",{mapa:lr(n.texto??"!",{fondo:n.color??"#fff7e2",letra:n.color?"#ffffff":"#7a1f14"})}),0,1.75,.045),i=P("#ffffff",{mapa:gt("madera")});return Ze(e,t,we(z(.12,1.4,.1,i,0),-.5,.6,-.05),we(z(.12,1.4,.1,i,0),.5,.6,-.05))},libro:(n,e)=>Ze(we(z(1,.2,1.3,P(n.color??"#b23a48"),.03),0,.12,0),we(z(.95,.15,1.24,P("#f5efdf"),.01),.04,.12,0)),libros:(n,e)=>{let t=new Y,i=0;for(let r of["#b23a48","#2f6fb0","#e0a72e","#3a8f5a","#7a4fb0"]){let s=.16+e()*.1,o=bt.libro({color:r},e);o.scale.set(1,s/.2,1),o.position.set((e()-.5)*.2,i,0),o.rotation.y=(e()-.5)*.5,i+=s*1.15,t.add(o)}return t},bombilla:()=>{let n=[[0,1.9],[.32,1.82],[.52,1.5],[.5,1.2],[.3,.85],[.24,.6],[.24,.5]].map(i=>new ae(...i)).reverse(),e=_i(W(new Ut(new gi(n).getPoints(40),48),new xn({color:"#fff2c4",transparent:!0,opacity:.45,roughness:.05,emissive:"#ffcf5a",emissiveIntensity:.9}))),t=Ze(e,_i(W(new qe(.14,.025,8,24),P("#fff0b8",{e:"#ffc23a",ei:6}),0,1.35,0)));for(let i=0;i<4;i++)t.add(nt(.23-i*.015,.23-i*.015,.09,P("#aab1bb",{m:1,r:.3}),0,.46-i*.11,0));return t},reloj:()=>{let n=new Y,e=nt(.95,.95,.14,P("#ffffff",{r:.5}),0,0,0,56),t=W(new qe(.95,.09,14,56),P("#2a2f38",{m:.6,r:.3}));e.rotation.x=ot/2,n.add(e,t);for(let s=0;s<12;s++){let o=z(.05,s%3?.1:.2,.03,P("#20242b"),.005),a=s*ot/6;o.position.set(Math.sin(a)*.76,Math.cos(a)*.76,.085),o.rotation.z=-a,n.add(o)}let i=(s,o,a)=>{let l=new Y;return l.add(we(z(o,s,.03,P(a),.01),0,s/2-.06,.11)),n.add(l),l},r=Ze(we(n,0,1.05,0));return r.agujas=[i(.72,.06,"#20242b"),i(.48,.09,"#20242b"),i(.8,.025,"#e0322b")],r},taza:n=>{let e=Le("plastico",n.color??"#f5f1ea"),t=[[0,0],[.4,0],[.46,.1],[.5,.9],[.46,.9],[.4,.14],[0,.12]].map(r=>new ae(...r)),i=W(new qe(.24,.06,12,24,ot),e,.48,.5,0);return i.rotation.z=-ot/2,Ze(W(new Ut(t,40),e),nt(.46,.46,.02,P("#4a2a17",{r:.15}),0,.8,0),i)},maceta:(n,e)=>{let t=Ze(nt(.36,.26,.5,P("#c9683d",{r:.9}),0,.25,0),nt(.32,.32,.04,P("#4a3222"),0,.5,0)),i=P(n.color??"#3f9a4a",{r:.7,dos:!0});for(let r=0;r<11;r++){let s=W(new fe(.5,12,8),i);s.scale.set(.16,.62+e()*.4,.05);let o=new Y,a=r/11*2*ot+e();s.position.y=.4,o.add(s),o.position.y=.5,o.rotation.set(Math.cos(a)*(.3+e()*.5),a,Math.sin(a)*(.3+e()*.5)),o.userData.ond=r,t.add(o)}return t},mesa:n=>{let e=P(n.color??"#ffffff",{mapa:gt("madera")}),t=Ze(we(z(2,.1,.95,e,.02),0,.78,0));for(let i of[-.9,.9])for(let r of[-.38,.38])t.add(we(z(.1,.75,.1,e,.01),i,.37,r));return t},silla:n=>{let e=P(n.color??"#3d4657"),t=Ze(we(z(.6,.1,.6,e,.03),0,.48,0),we(z(.6,.75,.1,e,.03),0,.95,-.27));for(let i of[-.24,.24])for(let r of[-.24,.24])t.add(we(z(.07,.46,.07,e,0),i,.23,r));return t},flecha:n=>{let e=new $t([[-.22,0],[.22,0],[.22,1],[.55,1],[0,1.75],[-.55,1],[-.22,1]].map(i=>new ae(...i))),t=us(e,.2,Le(n.material??"plastico",n.color??"#37c26b"),.05);return t.position.y=.95,Ze(t)},engranaje:n=>{let e=us(Pp(),.22,Le(n.material??"metal",n.color??"#aeb7c4"),.03),t=us(Pp(8,.45,.16),.2,Le("metal","#d99a3d"),.03);e.position.y=1,t.position.set(1.22,1.62,0);let i=Ze(e,t);return i.dientes=[e,t],i},nube:n=>{let e=new Y,t=P(n.color??"#ffffff",{r:1,e:n.color??"#ffffff",ei:.15});for(let[i,r,s]of[[0,.6,.6],[-.6,.45,.42],[.6,.48,.46],[-.25,.9,.42],[.3,.95,.4]])e.add(hr(s,t,i,r,0));return e},fuego:(n,e)=>{let t=new Y;t.fuego=[];for(let i=0;i<16;i++){let r=_i(W(new dt(.2+e()*.12,.9+e()*.6,7),P(["#ffd23f","#ff8a1f","#ff4a1f"][i%3],{e:["#ffc21f","#ff7a12","#ff3a10"][i%3],ei:1.1}),(e()-.5)*.8,.5,(e()-.5)*.5));t.fuego.push(r),t.add(r)}for(let i of[-.5,.5,1.6]){let r=nt(.09,.09,1.2,P("#4a2f1d"),0,.08,0,8);r.rotation.set(ot/2,i,0),t.add(r)}return t},volcan:(n,e)=>{let t=new pe(.7,3,3.4,40,14,!0),i=t.attributes.position;for(let s=0;s<i.count;s++){let o=Math.atan2(i.getZ(s),i.getX(s)),a=1+.09*Math.sin(o*5+i.getY(s)*1.3)+.06*Math.sin(o*11-i.getY(s)*2.1);i.setX(s,i.getX(s)*a),i.setZ(s,i.getZ(s)*a)}t.computeVertexNormals();let r=Ze(W(t,P("#5c4a44",{plano:!0,dos:!0}),0,1.7,0),_i(nt(.62,.62,.05,P("#ff7a1f",{e:"#ff5a10",ei:3}),0,3.2,0)));for(let s=0;s<4;s++){let o=new Y,a=2+e()*1.6,l=_i(z(.3,a,.22,P("#ff7a1f",{e:"#ff4a08",ei:1.8}),.09));l.position.set(.78+a*.28,3.28-a*.41,0),l.rotation.z=.595,o.rotation.y=s*1.7-1,o.add(l),r.add(o)}return r.chispas=3.4,r},servidor:(n,e)=>{let t=Ze(we(z(1,2.1,.9,P("#20252d",{r:.4,m:.5}),.03),0,1.05,0));t.leds=[];for(let i=0;i<9;i++){t.add(we(z(.86,.16,.04,P("#333b47",{m:.6,r:.4}),.01),0,.25+i*.21,.45));for(let r=0;r<4;r++){let s=_i(we(z(.05,.05,.03,P("#3dff9a",{e:r%3?"#28e07d":"#3aa0ff",ei:2}),0),-.34+r*.11,.25+i*.21,.475));t.leds.push(s),t.add(s)}}return t},corazon:n=>{let e=new $t;e.moveTo(0,-.75),e.bezierCurveTo(-1.35,.1,-.75,1.05,0,.42),e.bezierCurveTo(.75,1.05,1.35,.1,0,-.75);let t=us(e,.3,Le(n.material??"plastico",n.color??"#ff3b5c"),.12);return t.position.y=1,Ze(t)},estrella:n=>{let e=new $t;for(let i=0;i<10;i++){let r=ot/2+i*ot/5,s=i%2?.42:.95;e[i?"lineTo":"moveTo"](Math.cos(r)*s,Math.sin(r)*s)}let t=us(e,.22,Le(n.material??"oro",n.color??"#ffd23f"),.06);return t.position.y=1,Ze(t)},ola:n=>{let e=new $t;e.moveTo(-1.7,0),e.bezierCurveTo(-1.1,.5,-.9,1.9,.15,2.1),e.bezierCurveTo(.75,2.2,1.05,1.75,.95,1.35),e.bezierCurveTo(.8,1.7,.4,1.75,.2,1.35),e.bezierCurveTo(-.05,.8,.3,.25,1,0);let t=9,i=new Yn(e,{depth:t,steps:48,bevelEnabled:!1,curveSegments:18}),r=i.attributes.position,s=f=>1+.1*Math.sin(f*1.1)+.06*Math.sin(f*2.7+1);for(let f=0;f<r.count;f++){let d=r.getZ(f);r.setY(f,r.getY(f)*s(d)),r.setX(f,r.getX(f)+.16*Math.sin(d*.9))}i.computeVertexNormals();let o=new Y,a=W(i,new xn({color:n.color??"#1f7fc0",roughness:.18,clearcoat:.7,emissive:"#0b4a7a",emissiveIntensity:.45,side:wt})),l=[],c=[];for(let f=0;f<900;f++){let d=(f+.5)/900*t,h=f%3,p=.12*Math.sin(f*12.9),x=.12*Math.sin(f*7.7);l.push({p:[t/2-d,[2.1,1.98,1.5][h]*s(d)+p,[.25,.72,.95][h]+x+.16*Math.sin(d*.9)],s:.025+.075*Math.abs(Math.sin(f*7.3))**3}),h&&c.push({p:[t/2-d,.05+.1*Math.abs(p),1.05+.45*Math.sin(f*3.1)],s:.03+.08*Math.abs(Math.sin(f*5.1))**3})}a.rotation.y=-ot/2,a.position.x=t/2;let u=yt(new fe(1,12,9),P("#f4fbff",{r:.9,e:"#9fd4ee",ei:.25}),[...l,...c]);return o.add(a,u),o.anima=f=>{o.rotation.x=.035*Math.sin(f*1.6),u.position.y=.03*Math.sin(f*3.1)},o},charco:n=>{let e=n.material==="cristal",t=1.1,i=(r,s,o,a)=>{let l=W(new pe(t*r,t*r*1.02,s,40),P(o,a),0,s/2,0);return l.scale.z=.72,l};return Ze(i(1.12,.05,"#8a6a42",{r:1}),i(1,.075,n.color??(e?"#d8f3ff":"#3fa9d6"),{r:.06,m:.1,e:e?"#7fcdf0":"#1b6f96",ei:.35}))},agujero:n=>{let e=new Y,t=W(new qe(.95,.2,10,40),P(n.color??"#a87a45",{r:1}),0,.06,0),i=W(new zn(.9,40),new qt({color:"#0c0705"}),0,.07,0);t.rotation.x=i.rotation.x=-ot/2,t.scale.z=.7,e.add(t,i);for(let r=0;r<16;r++){let s=r*2.4,o=1.05+.25*Math.abs(Math.sin(r*5.3));e.add(W(new qr(.07+.07*Math.abs(Math.sin(r*3.7)),0),P(n.color??"#a87a45",{r:1,plano:!0}),Math.cos(s)*o,.08,Math.sin(s)*o))}return e},globo:n=>{let e=W(new fe(.55,28,22),Le("plastico",n.color??"#ff4d5e"),0,1.7,0);return e.scale.y=1.18,Ze(e,nt(.008,.008,1.1,P("#dddddd"),0,.5,0,5))},pez:n=>{let e=Le("plastico",n.color??"#ff8a2b"),t=W(new fe(.4,24,18),e,0,1,0);t.scale.set(.5,.8,1.3);let i=W(new dt(.3,.5,4),e,0,1,-.68);i.rotation.x=ot/2,i.scale.x=.25;let r=Ze(t,i);for(let s of[-.17,.17])r.add(hr(.06,P("#ffffff"),s,1.1,.32),hr(.035,P("#111111"),s*1.2,1.1,.36));return r.cola=i,r},roca:(n,e)=>{let t=new Ht(.8,2),i=t.attributes.position;for(let r=0;r<i.count;r++){let s=new F().fromBufferAttribute(i,r),o=1+.18*Math.sin(s.x*5+1)*Math.sin(s.y*6)+.1*Math.sin(s.z*9);i.setXYZ(r,s.x*o,s.y*o*.75,s.z*o)}return t.computeVertexNormals(),Ze(W(t,P(n.color??"#9a9ca2",{plano:!0,mapa:gt("roca")}),0,.5,0))},muro:n=>Ze(we(z(3.4,2.4,.4,P(n.color??"#ffffff",{mapa:gt("ladrillo"),rep:[2,1.4],relieve:2}),.01),0,1.2,0)),numero:n=>{let e=/^\D*(\d{1,6})(\D*)$/.exec(String(n.texto??""));if(n.mueve==="cuenta"&&e){let u=[...Array(13)].map((d,h)=>bt.numero({...n,mueve:"crece",texto:Math.round(+e[1]*h/12)+e[2]})),f=new Y;return f.add(...u),f.cifras=d=>{let h=Math.round(12*(1-(1-Math.min(1,Math.max(0,d/1.2)))**3));u.forEach((p,x)=>{p.visible=x===h})},f.cifras(9),f}let t=new Y,i=new xn({color:n.color??"#2f9bf0",roughness:.2,clearcoat:1,clearcoatRoughness:.08,envMapIntensity:1.3}),r=[...String(n.texto??"1").replace(/[^0-9%+x.,-]/gi,"")].slice(0,7),s=1.02,o=new fe(.2,24,18),a=u=>/[.,]/.test(u)?.46:s,c=-(r.reduce((u,f)=>u+a(f),0)||s)/2;return(r.length?r:["1"]).forEach(u=>{let f=new Y;f.position.x=c+a(u)/2,c+=a(u);for(let d of Rp[u.toLowerCase()]??Rp[1]){let h=d.map(([x,m])=>new F(x*.62,.2+m*1.35,0)),p=new cn(h,!1,"centripetal");f.add(W(new on(p,48,.2,20),i));for(let x of[h[0],h.at(-1)])f.add(W(o,i,x.x,x.y,0))}t.add(f)}),t},corte:wp,despiece:Ep,columna:Cp,pierna:Ap,faro:(n,e,t)=>{let i=new Y,r=P("#f4efe6",{r:.6}),s=P(n.color??"#d33a35",{r:.6}),o=P("#2b2f38",{m:.4,r:.5}),a=3.6;i.add(W(new pe(1.15,1.5,.4,9),P("#6d6a69",{r:1,plano:!0}),0,.2,0));for(let c=0;c<6;c++){let u=c/6,f=d=>.62-.24*d;i.add(nt(f(u+1/6),f(u),a/6,c%2?s:r,0,.4+a*(u+1/12),0))}i.add(nt(.52,.52,.08,o,0,a+.44,0),nt(.25,.25,.5,P("#fff3c4",{e:"#ffd873",ei:t?.noche?4:1}),0,a+.72,0),W(new dt(.42,.4,28),s,0,a+1.16,0));let l=i.haz=new Y;l.position.y=a+.72;for(let c of[-1,1]){let u=new dt(1.5,11,32,12,!0),f=u.attributes.position;u.setAttribute("color",new Ke([...Array(f.count)].flatMap((h,p)=>Array(3).fill(((f.getY(p)+5.5)/11)**1.6)),3));let d=new We(u,new qt({color:"#ffe9a8",vertexColors:!0,transparent:!0,opacity:t?.noche?.42:.08,blending:Kr,depthWrite:!1,side:wt,fog:!1}));d.rotation.z=c*ot/2,d.position.x=c*5.5,d.userData.adorno=!0,l.add(d)}return i.add(l),i},torre:n=>{let e=new Y,t=P(n.color??"#8a5f3c",{m:.35,r:.6}),i=a=>1.75*Math.pow(1-a/10,2.1)+.1,r=(a,l,c)=>{let u=l.clone().sub(a),f=nt(c,c,u.length(),t,0,0,0,6);f.position.copy(a).addScaledVector(u,.5),f.quaternion.setFromUnitVectors(new F(0,1,0),u.normalize()),e.add(f)},s=[[1,1],[1,-1],[-1,-1],[-1,1]],o=(a,l)=>new F(s[a%4][0]*i(l),l,s[a%4][1]*i(l));for(let a=0;a<4;a++){e.add(W(new on(new cn([...Array(12)].map((d,h)=>o(a,h/11*9.4))),40,.1,8),t));let l=[1.9,2.7,3.5,4.4,5.4,6.5,7.7,9];for(let d=0;d<l.length-1;d++)r(o(a,l[d]),o(a+1,l[d+1]),.035),r(o(a+1,l[d]),o(a,l[d+1]),.035);let c=o(a,.25),u=o(a+1,.25),f=c.clone().add(u).multiplyScalar(.5);f.y=3.05,e.add(W(new on(new sr(c,f,u),24,.06,6),t)),e.add(we(z(.62,.3,.62,P("#cbbfae"),.03),s[a][0]*i(0),.15,s[a][1]*i(0)))}for(let[a,l,c]of[[1.9,.3,.26],[4.4,.2,.2],[9.1,.14,.22]])e.add(we(z(i(a)*2+l,c,i(a)*2+l,t,.03),0,a,0));return e.add(nt(.02,.06,1.3,t,0,9.9,0,8)),e},escalera:()=>{let n=P("#d6a45c",{mapa:gt("madera")}),e=new Y;for(let t of[-.36,.36])e.add(nt(.05,.05,9,n,t,4.5,0,10));for(let t=.35;t<9;t+=.42){let i=nt(.04,.04,.78,n,0,t,0,10);i.rotation.z=ot/2,e.add(i)}return e},gota:n=>{let e=[];for(let t=0;t<=24;t++){let i=t/24;e.push(new ae(Math.sin(i*ot)*.55*(1-i*.62)+.001,i*1.7))}return Ze(W(new Ut(e,32),new xn({color:n.color??"#2f9df0",roughness:.05,transparent:!0,opacity:.82,clearcoat:1,envMapIntensity:1.7}),0,.1,0))},atomo:n=>{let e=new Y,t=sn("at");for(let i=0;i<9;i++)e.add(hr(.17,Le("plastico",i%2?"#ff5a4f":"#4f8bff"),(t()-.5)*.34,(t()-.5)*.34,(t()-.5)*.34));e.orb=[];for(let i=0;i<3;i++){let r=new Y,s=W(new qe(.95,.014,8,72),P("#9fd0ff",{e:"#6fb4ff",ei:1})),o=_i(hr(.09,P("#ffe14a",{e:"#ffd21f",ei:2}),.95,0,0)),a=new Y;a.add(o),r.add(s,a),r.rotation.set(1.1,i*ot/3,i*1.05),e.orb.push(a),e.add(r)}return Object.assign(Ze(we(e,0,1.05,0)),{orb:e.orb})},iman:()=>{let n=Le("plastico","#e0322b"),e=Le("metal","#dfe4ea"),t=W(new qe(.55,.2,18,36,ot),n,0,.95,0);return Ze(t,nt(.2,.2,.5,n,-.55,.72,0),nt(.2,.2,.5,n,.55,.72,0),nt(.205,.205,.26,e,-.55,.36,0),nt(.205,.205,.26,e,.55,.36,0))},pila:n=>Ze(nt(.42,.42,1.5,Le("plastico","#22262e"),0,.75,0),nt(.425,.425,.5,Le("oro"),0,1.25,0),nt(.15,.15,.14,Le("metal"),0,1.57,0)),balon:n=>{let t=Le("plastico",n.color??"#f7f8fa"),i=P("#1b1f28",{r:.5}),r=Ze(W(new fe(.42,48,32),t,0,.42,0)),s=(1+Math.sqrt(5))/2;for(let o of[-1,1])for(let a of[-1,1])for(let l of[[0,o,a*s],[o,a*s,0],[a*s,0,o]]){let c=new F(...l).normalize(),u=W(new pe(.15,.15,.02,5),i);u.position.copy(c).multiplyScalar(.42*.955).add(new F(0,.42,0)),u.quaternion.setFromUnitVectors(new F(0,1,0),c),u.scale.y=2,r.add(u)}return r},"balon-baloncesto":n=>{let t=Ze(W(new fe(.2,48,32),P(n.color??"#d2641e",{r:.6}),0,.2,0)),i=P("#1a0f0a",{r:.7});for(let[r,s,o,a]of[[0,0,.2,0],[0,ot/2,.2,0],[ot/2,0,.2,0],[0,ot/2,.2*.72,.2*.7],[0,ot/2,.2*.72,-.2*.7]]){let l=W(new qe(o*1.002,.006,6,56),i,a,.2,0);l.rotation.set(r,s,0),t.add(l)}return t.rotation.set(.3,.5,.2),t},trono:()=>{let n=new Y,e=P("#3c1d0e",{r:.35}),t=P("#7d1716",{r:.45}),i=Le("oro"),r=(s,o,a,l,c,u,f)=>{let d=z(s,o,a,l,.02);d.position.set(c,u,f),n.add(d)};r(.9,.1,.6,t,0,.37,-.05),r(.95,.08,.65,e,0,.29,-.05),r(.78,1.15,.09,t,0,1,-.36),r(.86,.11,.11,e,0,1.62,-.36),r(.74,.03,.02,i,0,1.52,-.3);for(let s of[-1,1]){r(.09,1.7,.1,e,s*.45,.85,-.36),r(.11,.07,.62,e,s*.46,.66,-.05),r(.09,.66,.09,e,s*.45,.33,.22),n.add(Ze(W(new fe(.07,20,14),i,s*.45,1.77,-.36)),Ze(W(new fe(.055,16,12),i,s*.46,.66,.27)));for(let o=0;o<10;o++)n.add(W(new fe(.016,8,6),i,s*.34,.55+o*.1,-.31))}return n},espada:n=>{let e=P(n.color??"#cfd4da",n.color?{r:.7}:{m:.85,r:.25}),t=P("#4a2c17",{r:.6}),i=Le("oro"),r=W(new dt(.13,.4,4),e,0,2.15,0);return r.scale.z=.35,Ze(we(z(.22,1.45,.06,e,.02),0,1.22,0),r,we(z(.62,.12,.18,i,.03),0,.46,0),nt(.08,.08,.4,t,0,.2,0,16),W(new fe(.12,20,14),i,0,-.04,0))},rotulador:n=>{let e=P(n.color??"#d9dde2",{m:.5,r:.35}),t=P("#16181d",{r:.45});return Ze(nt(.14,.14,1.3,e,0,.85,0,24),nt(.15,.15,.45,t,0,1.7,0,24),we(z(.05,.5,.05,e,.01),0,1.65,.18),nt(.14,.07,.16,t,0,.12,0,24),nt(.04,.02,.1,t,0,0,0,12))},sobre:n=>{let e=P(n.color??"#f1ead8",{r:.9}),t=P("#b9ae93",{r:.9}),i=P("#b5302a",{r:.7}),r=Ze(we(z(1.5,.95,.05,e,.01),0,.75,0),we(z(.24,.28,.02,i,.005),.52,.99,.04));for(let s of[-1,1]){let o=we(z(.88,.025,.02,t,.005),s*.37,.98,.035);o.rotation.z=s*.56,r.add(o)}for(let s=0;s<2;s++)r.add(we(z(.62-s*.14,.04,.02,t,.005),-.05-s*.07,.52-s*.14,.035));return r},"modulo-lunar":()=>{let n=Le("oro"),e=P("#b9bec6",{m:.55,r:.45}),t=P("#1a1d24",{r:.35,m:.4}),i=Ze(we(z(1.7,.8,1.7,n,.06),0,1,0),we(z(1.25,.9,1.25,e,.22),0,1.86,0),we(z(.34,.3,.04,t,.01),-.28,1.98,.64),we(z(.34,.3,.04,t,.01),.28,1.98,.64),we(z(.42,.42,.06,t,.02),0,1.55,.66),nt(.16,.34,.3,t,0,.45,0),nt(.03,.03,.6,e,.3,2.55,0,8),W(new fe(.14,16,10),e,.3,2.9,0));for(let r of[-1,1])for(let s of[-1,1]){let o=nt(.05,.05,1.25,e,r*1.08,.55,s*1.08,10);o.rotation.set(-s*.42,0,r*.42),i.add(o,nt(.2,.24,.07,e,r*1.34,.04,s*1.34,20))}for(let r=0;r<5;r++)i.add(we(z(.42,.03,.05,e,.005),0,.18+r*.17,1.28-r*.09));return i},panel:n=>{let e=P("#5b616b",{m:.4,r:.55}),t=P("#15171c",{r:.5}),i=P("#e8e8e4",{r:.4}),r=P("#ffb327",{e:"#ff9a00",ei:1.4}),s=P("#ff3b2f",{e:"#ff2a1a",ei:1.8}),o=Ze(we(z(1.9,1.5,.18,e,.05),0,1.15,0),we(z(.5,.06,.5,e,.02),0,.03,0),nt(.07,.07,.4,e,0,.22,0,12));for(let a=0;a<4;a++)for(let l=0;l<6;l++){let c=-.72+l*.29,u=1.65-a*.33,f=a===2&&l===3;if(o.add(nt(.085,.085,.04,f?s:t,c,u,.11,18)),o.children.at(-1).rotation.x=ot/2,!f){let d=nt(.028,.034,.16,i,c,u+.03,.17,10);d.rotation.x=ot/2-.45,o.add(d)}a||o.add(we(z(.08,.05,.03,r,.008),c,1.83,.11))}return o},balanza:()=>{let n=new Y,e=Le("oro");n.add(W(new pe(.22,.26,.08,32),e,0,.04,0),W(new pe(.03,.04,1.15,16),e,0,.62,0),W(new fe(.07,20,14),e,0,1.23,0));let t=new Y;t.position.y=1.18,t.rotation.z=.16,t.add(W(new mt(1.1,.035,.035),e));for(let i of[-1,1]){for(let r of[-1,1]){let s=W(new pe(.005,.005,.5,6),e,i*.53+r*.08,-.24,0);s.rotation.z=r*.32,t.add(s)}t.add(W(new pe(.2,.13,.05,32),e,i*.53,-.49,0))}return n.add(t),n},"balon-americano":n=>{let e=[];for(let s=0;s<=24;s++){let o=s/24*2-1;e.push(new ae(.33*Math.pow(1-o*o,.72)+.001,o*.6))}let t=P(n.color??"#8a4a24",{r:.75}),i=P("#f6f1e6",{r:.8}),r=new Y;r.add(W(new Ut(e,40),t));for(let s of[-.38,.38]){let o=W(new qe(.225,.02,10,40),i,0,s,0);o.rotation.x=ot/2,r.add(o)}r.add(we(z(.03,.34,.03,i,.01),0,0,.335));for(let s=0;s<6;s++)r.add(we(z(.13,.025,.03,i,.01),0,-.14+s*.056,.335));return r.rotation.z=-ot/2+.35,r.position.y=.45,Ze(r)},porteria:n=>{let e=P(n.color??"#ffffff",{r:.4}),t=Ze(nt(.06,.06,2.4,e,-2.4,1.2,0,16),nt(.06,.06,2.4,e,2.4,1.2,0,16)),i=nt(.06,.06,4.92,e,0,2.4,0,16);i.rotation.z=ot/2,t.add(i);let r=P("#e9eef5",{r:1}),s=(a,l)=>{let c=l.clone().sub(a),u=W(new pe(.009,.009,c.length(),4),r);u.position.copy(a).add(l).multiplyScalar(.5),u.quaternion.setFromUnitVectors(new F(0,1,0),c.normalize()),u.castShadow=!1,t.add(u)},o=(a,l,c)=>new F(a,l,c);for(let a=0;a<=16;a++){let l=-2.4+a*.3;s(o(l,2.4,0),o(l,0,-1.3))}for(let a=0;a<=8;a++){let l=a/8;s(o(-2.4,2.4*(1-l),-1.3*l),o(2.4,2.4*(1-l),-1.3*l));for(let c of[-2.4,2.4])s(o(c,2.4*(1-l),0),o(c,2.4*(1-l),-1.3*l))}return t},trofeo:n=>{let e=Le("oro",n.color??"#f2b632"),t=[[.001,.62],[.12,.62],[.16,.7],[.34,.92],[.42,1.2],[.44,1.42],[.4,1.42],[.37,1.2],[.29,.96],[.001,.8]].map(r=>new ae(...r)),i=Ze(W(new Ut(t,48),e),nt(.07,.1,.34,e,0,.46,0,24),nt(.2,.26,.12,e,0,.27,0,32),we(z(.62,.22,.62,P("#2b2e38",{r:.4}),.03),0,.11,0));for(let r of[-1,1]){let s=W(new qe(.2,.032,12,32,ot),e,r*.4,1.17,0);s.rotation.z=-r*ot/2,i.add(s)}return i},cubo:n=>Ze(we(z(1,1,1,Le(n.material??"plastico",n.color??"#4f8bff"),.06),0,.5,0)),esfera:n=>Ze(W(new fe(.6,48,32),Le(n.material??"plastico",n.color??"#ff6a4f"),0,.6,0)),cilindro:n=>Ze(nt(.5,.5,1.2,Le(n.material??"plastico",n.color??"#37c26b"),0,.6,0,48)),cono:n=>Ze(W(new dt(.6,1.3,48),Le(n.material??"plastico",n.color??"#ffb02e"),0,.65,0)),aro:n=>Ze(W(new qe(.6,.16,20,60),Le(n.material??"metal",n.color??"#c9d2dc"),0,.8,0)),torno:n=>Ze(W(new Ut(n.perfil.map(e=>new ae(Math.abs(e[0]),e[1])),72),Object.assign(Le(n.material??"plastico",n.color??"#7a3ff0"),{side:wt}))),tubo:n=>Ze(W(new on(new cn(n.puntos.map(e=>new F(e[0],e[1]??0,e[2]??0))),120,.12,18),Le(n.material??"plastico",n.color??"#4f8bff")))};function Tf(n,e,t,i,r,s){let o=W(new Tt(t,i),new qt({map:e,toneMapped:!1}));return o.castShadow=!1,o.position.set(0,r,s),n.add(o),n}bt.ordenador=n=>{let e=P("#22262d",{r:.4,m:.3});return Tf(Ze(we(z(1.5,.95,.07,e,.03),0,.98,0),we(z(.12,.5,.08,e,.02),0,.3,-.05),we(z(.6,.05,.36,e,.02),0,.03,0)),lr(n.texto??"\u2582\u2584\u2586\u2588",{fondo:"#10233f",letra:"#7fe3ff",h:300}),1.4,.84,.98,.042)};bt.invento=n=>{let e=t=>new F(t[0],t[1]??0,t[2]??0);return Ze(...n.forma.map(t=>{let[i,r,s]=t.tam,o=t.material&&t.material!=="mate"?Le(t.material,t.color):P(t.color,{r:t.material==="mate"?.95:.55}),a=t.forma==="caja"?z(i,r,s,o,Math.min(i,r,s)*.12):t.forma==="esfera"?W(new fe(.5,32,24),o):t.forma==="cilindro"?W(new pe(.5,.5,1,28),o):t.forma==="cono"?W(new dt(.5,1,28),o):t.forma==="aro"?W(new qe(i/2,r/2,14,48),o):t.forma==="tubo"?W(new on(new cn(t.puntos.map(e)),60,i/2,14),o):W(new Ut(t.perfil.map(l=>new ae(Math.abs(l[0]),l[1])),48),Object.assign(o.clone(),{side:wt}));return["esfera","cilindro","cono"].includes(t.forma)&&a.scale.set(i,r,s),["tubo","torno"].includes(t.forma)||a.position.copy(e(t.en)),t.giro&&a.rotation.set(...t.giro.map(l=>l*ot/180)),a}))};function Af(n,e,t){let i=bt[n.cosa];if(i)return i(n,e,t);let r=sp(n.cosa),s=new Y;for(let o=0;o<5;o++){let a=W(new Tt(1.5,1.5),new pn({map:r,alphaTest:.4,side:wt,roughness:.6,color:o===4?"#ffffff":"#9a9aa2"}),0,.8,-.06+o*.02);a.userData.adorno=!0,s.add(a)}return s}function Ec(n,e,t=0){n.haz&&(n.haz.rotation.y=e*.9+.5),n.agujas&&(n.agujas[0].rotation.z=-e*1.4,n.agujas[1].rotation.z=-e*.25-1,n.agujas[2].rotation.z=-Math.floor(e*4)*ot/15),n.dientes&&(n.dientes[0].rotation.z=e*.9,n.dientes[1].rotation.z=-e*1.18+.2),n.llama&&n.llama.scale.set(1+.12*Math.sin(e*41),1+.22*Math.sin(e*33),1),n.fuego?.forEach((i,r)=>{i.scale.y=.75+.4*Math.sin(e*9+r*2.1),i.position.y=.48*i.scale.y,i.rotation.z=.16*Math.sin(e*7+r)}),n.leds?.forEach((i,r)=>{i.visible=Math.sin(e*(5+r%7)+r*1.9)>-.3}),n.orb?.forEach((i,r)=>{i.rotation.z=e*(3+r*.6)+r}),n.ruedas?.forEach(i=>{i.rotation.x=t*2.9}),n.cola&&(n.cola.rotation.z=.5*Math.sin(e*9))}var Di=Math.PI,bi=Math.cos,li=Math.sin,Lr=-8,En=()=>new mt(1,1,1),Qs=(n,e=1)=>new qt({color:new Te(n).multiplyScalar(e),toneMapped:!1}),Cc=(n,e,t,i,r,s,o=0)=>{let a=new We(new Tt(n,e),t);return a.rotation.set(-Di/2,0,o),a.position.set(i,r,s),a.receiveShadow=!0,a},Cn=(n,e,t,i,r=!1)=>{let s=yt(e,t,i,r);return s.frustumCulled=!1,n.add(s),s};function Dp(n){let e=sn("metropoli"+n),t=new Y,i=new Y,r=new Y,s=new Y;t.add(i,r,s);let o=Q=>Q[e()*Q.length|0];t.add(Cc(420,420,P("#6f6a64",{mapa:gt("asfalto"),rep:[90,90],r:.22,m:.35}),0,0,-60));let a=.3,l=(Q,ye)=>[Q*bi(a)+ye*li(a),18-Q*li(a)+ye*bi(a)],c=(Q,ye)=>Math.abs(Q*li(a)+(ye-18)*bi(a))<7.5;t.add(Cc(260,11,P("#45464c",{mapa:gt("asfalto"),rep:[60,3],r:.18,m:.4}),0,.03,18,a));let u=[];for(let Q=-120;Q<120;Q+=2.6)for(let ye of[-2.4,2.4]){let[le,Se]=l(Q,ye);u.push({p:[le,.06,Se],r:[0,a,0],s:[1.2,.01,.12]})}for(let Q of[-5.2,-.18,.18,5.2]){let[ye,le]=l(0,Q);u.push({p:[ye,.06,le],r:[0,a,0],s:[240,.012,.09]})}Cn(t,En(),P("#e9e6da",{r:.6}),u);let f=[],d=[],h=[],p=[],x=[];for(let Q=-34;Q<=34;Q++)for(let ye=-46;ye<=14;ye++){let le=Q*3.1+(e()-.5)*.7,Se=ye*3.1+(e()-.5)*.7;if(Math.hypot(le/1.18,Se-Lr)<17.5||c(le,Se))continue;if(Q%5===0||ye%6===0){e()<.35&&x.push([le,Se]),e()<.16&&p.push([le,Se]);continue}let Be=Se>4,re=1.5+e()*1.1,ve=1.5+e()*1.1,ge=Be?.6+e()*1.1:e()<.05?5+e()*6:.8+e()*e()*3.4;if(f.push({p:[le,ge/2,Se],s:[re,ge,ve],c:o(["#e8ddc8","#d9c3a0","#f2efe8","#c9ced6","#d8a27c","#b9b3a8","#e6c9a8"])}),Be||ge<1.8?d.push({p:[le,ge+.28,Se],r:[0,Di/4,0],s:[re*.74,.56,ve*.74],c:o(["#c2452f","#a8392a","#d2693c","#8f3a30"])}):d.push({p:[le,ge+.06,Se],s:[re*.55,.14,ve*.55],c:"#6f737c"}),e()<.75&&Se>-95)for(let De=0;De<Math.min(4,ge*1.6);De++)e()<.55&&h.push({p:[le+(e()-.5)*re*.7,.3+e()*(ge-.35),Se+ve/2+.02],s:[.2,.17,.03],c:o(["#ffd98a","#ffc067","#fff0c8","#bfe0ff"])})}Cn(t,En(),P("#ffffff",{mapa:gt("ladrillo"),rep:[2,2],r:.75}),f,!0);let m=new dt(1,1,4);Cn(t,m,P("#ffffff",{r:.7,plano:!0}),d.filter(Q=>Q.s[1]>.3)),Cn(t,En(),P("#ffffff",{r:.8}),d.filter(Q=>Q.s[1]<=.3));for(let Q=-110;Q<110;Q+=1.5)for(let ye of[-6.6,6.6])e()<.25||x.push(l(Q+e(),ye+(e()-.5)*.7));for(let Q=-110;Q<110;Q+=6)for(let ye of[-5.9,5.9])p.push(l(Q,ye));for(let Q=0;Q<520;Q++){let ye=e()*2*Di,le=14.6+e()*2.6,Se=bi(ye)*le*1.18,Be=Lr+li(ye)*le;c(Se,Be)||x.push([Se,Be])}Cn(t,new pe(.06,.09,.6,6),P("#5a3d28",{r:1}),x.map(([Q,ye])=>({p:[Q,.3,ye]}))),Cn(t,new Ht(1,1),P("#ffffff",{r:.95,plano:!0}),x.map(([Q,ye])=>{let le=.34+e()*.32;return{p:[Q,.6+le*.6,ye],s:[le,le*1.15,le],c:o(["#3f7a34","#55903c","#2f6a30","#6a9a3a"])}}),!0),Cn(t,new pe(.035,.05,1.5,6),P("#3c3f46",{m:.6,r:.4}),p.map(([Q,ye])=>({p:[Q,.75,ye]}))),Cn(s,new fe(.14,8,6),Qs("#ffb458",3),p.map(([Q,ye])=>({p:[Q,1.55,ye]}))),Cn(s,En(),Qs("#ffffff",1.25),h);let g=new Y;g.position.set(0,0,Lr),g.scale.set(1.18,.8,1),t.add(g);let v=new We(new zn(14.2,96),P("#cdc6b8",{mapa:gt("baldosa"),rep:[14,14],r:.35}));v.rotation.x=-Di/2,v.position.y=.05,v.receiveShadow=!0,g.add(v),g.add(Cc(11.6,8,P("#3f9c3c",{mapa:gt("hierba"),rep:[6,4],r:.6}),0,.12,0));for(let Q=-5;Q<=5;Q+=2)g.add(Cc(1.05,7.6,P("#57b94b",{mapa:gt("hierba"),rep:[1,4],r:.6}),Q*1.05,.13,0));let T=[[0,-3.6,11,.07],[0,3.6,11,.07],[-5.5,0,.07,7.2],[5.5,0,.07,7.2],[0,0,.07,7.2],[-4.4,0,.07,3.2],[4.4,0,.07,3.2],[-4.95,1.6,1.1,.07],[-4.95,-1.6,1.1,.07],[4.95,1.6,1.1,.07],[4.95,-1.6,1.1,.07]];Cn(g,En(),P("#f6f8f4",{r:.7}),T.map(([Q,ye,le,Se])=>({p:[Q,.15,ye],s:[le,.02,Se]})));let b=new We(new Xi(1.15,1.23,64),P("#f6f8f4",{r:.7}));b.rotation.x=-Di/2,b.position.y=.16,g.add(b);let S=(Q,ye,le,Se,Be,re,ve)=>[...Array(Se)].map((ge,De)=>{let _e=De/Se*2*Di,tt=bi(_e)*Q,Xe=li(_e)*ye,st=-li(_e)*Q,xt=bi(_e)*ye;return{p:[tt,le,Xe],r:[0,Math.atan2(-xt,st),0],s:[Math.hypot(st,xt)*2*Di/Se*1.04,Be,re],c:typeof ve=="function"?ve(De,Se):ve}}),_=[],y=[];for(let Q=0;Q<11;Q++){let ye=7.1+Q*.47,le=5.1+Q*.47,Se=.25+Q*.33+(Q>5?.35:0);_.push(...S(ye,le,Se/2+.02,96,Se,.5,Q===5?"#8d93a0":"#b9b6ae"));for(let Be of S(ye,le,Se+.12,Math.round((ye+le)*11),.2,.2,(re,ve)=>re/ve*12%1<.07?"#d9d6ce":Q<6?o(["#c92a2f","#b8242c","#c92a2f","#f1efe9"]):o(["#f1efe9","#c92a2f","#2456a8","#f1efe9"])))Be.s=[.17,.17+e()*.1,.18],y.push(Be)}Cn(g,En(),P("#ffffff",{r:.85}),_,!0),Cn(g,En(),P("#ffffff",{r:.7}),y),Cn(g,En(),P("#ffffff",{r:.8}),S(12.25,10.25,2.2,110,4.4,.16,"#3a3d46"),!0),Cn(g,En(),P("#ffffff",{mapa:gt("ladrillo"),rep:[1,4],r:.4,m:.3}),S(12.75,10.75,2.4,72,4.8,.5,"#d5d2c9").map(Q=>({...Q,s:[.3,4.8,.55]})),!0);for(let Q of[1.5,3.1,4.75])Cn(g,En(),P("#ffffff",{r:.3,m:.5}),S(12.85,10.85,Q,110,.22,.42,"#e9e6de"));Cn(g,En(),P("#ffffff",{r:.25,m:.55}),S(12.2,10.2,5.25,110,.14,2.3,Q=>Q%5?"#eef0f4":"#aeb4c0"),!0),Cn(g,En(),P("#ffffff",{r:.4,m:.6}),S(11.05,9.05,5.4,110,.16,.16,"#8b909c")),Cn(g,En(),P("#ffffff",{r:.4,m:.6}),S(13.1,11.1,2.6,24,5.6,.18,"#c8ccd6").map(Q=>({...Q,s:[.16,5.6,.16]})),!0),Cn(s,En(),Qs("#fff6dc",3.2),S(11.05,9.05,4.22,64,.14,.2,"#ffffff").map(Q=>({...Q,p:[Q.p[0]*1.18,Q.p[1],Q.p[2]+Lr],s:[.34,.14,.2]})));let M=new qi("#f4fbe8",55,20,1.6);M.position.set(0,5,Lr),s.add(M);let R=new qi("#ffb870",120,34,1.6);R.position.set(0,4,20),s.add(R);let A=210,w=[...Array(A)].map((Q,ye)=>{let le=ye>=170,Se=ye%4,Be=[-3.7,-1.35,1.35,3.7][Se];return{ronda:le,lado:Be,u:le?ye/40*2*Di:e()*200-100,v:(Be<0?1:-1)*(5+e()*3),c:o(["#e0452f","#f4f6fa","#2d3340","#f0b429","#3b7dd9","#9aa1ad"])}}),I=new Zt,C=(Q,ye,le=A)=>{let Se=new Sn(Q,ye,le);return Se.frustumCulled=!1,i.add(Se),Se},N=C(En(),P("#ffffff",{r:.25,m:.45})),L=C(En(),P("#2a303c",{r:.15,m:.6})),U=C(En(),Qs("#fff1c8",3)),O=C(En(),Qs("#ff3424",2.6));w.forEach((Q,ye)=>N.setColorAt(ye,new Te(Q.c)));let V=Q=>{w.forEach((ye,le)=>{let Se,Be,re;if(ye.ronda){let _e=ye.u+Q*.16;Se=bi(_e)*15.4*1.18,Be=Lr+li(_e)*15.4,re=Math.atan2(-bi(_e)*15.4,-li(_e)*15.4*1.18)}else{let _e=((ye.u+ye.v*Q+100)%200+200)%200-100;[Se,Be]=l(_e,ye.lado),re=ye.v>0?a:a+Di}let ve=bi(re),ge=-li(re),De=(_e,tt,Xe,st,xt,Et)=>{I.position.set(Se+ve*tt,Xe,Be+ge*tt),I.rotation.set(0,re,0),I.scale.set(st,xt,Et),I.updateMatrix(),_e.setMatrixAt(le,I.matrix)};De(N,0,.32,1.15,.3,.6),De(L,-.08,.56,.6,.22,.54),De(U,.6,.32,.06,.12,.5),De(O,-.6,.34,.06,.1,.5)});for(let ye of[N,L,U,O])ye.instanceMatrix.needsUpdate=!0},k=(Q,ye,le,Se)=>{let Be=new Sn(ye,le,Q);Be.frustumCulled=!1,r.add(Be);let re=new Zt;return ve=>{for(let ge=0;ge<Q;ge++)re.position.set(0,-50,0),re.rotation.set(0,0,0),re.scale.setScalar(1),Se(re,ge,ve,Be),re.updateMatrix(),Be.setMatrixAt(ge,re.matrix);Be.instanceMatrix.needsUpdate=!0,Be.instanceColor&&(Be.instanceColor.needsUpdate=!0)}},X=(Q,ye)=>{let le=li(Q*12.9898+ye*78.233)*43758.5453;return le-Math.floor(le)},te=k(2600,En(),new qt({color:"#cfe2ff",transparent:!0,opacity:.34,depthWrite:!1}),(Q,ye,le)=>{Q.position.set((X(ye,1)-.5)*60,30-(X(ye,2)*30+le*26)%30,-15+X(ye,3)*60),Q.scale.set(.018,.95,.018),Q.rotation.z=.09}),xe=k(110,new Ht(1,2),new qt({color:"#ff4a5c",transparent:!0,opacity:.11,depthWrite:!1}),(Q,ye,le)=>{let Se=(X(ye,1)+le*.09)%1,Be=X(ye,2)*2*Di,re=X(ye,3)*5;Q.position.set(bi(Be)*re*1.3+Se*Se*3,.8+Se*9,Lr+li(Be)*re),Q.scale.setScalar(.45+Se*1.9)}),Ee=["#ffd27a","#ffffff","#ff5a6a","#ffb347","#a8d4ff"],K=9,de=90,Ue=new Te,Re=k(K*de,new fe(.21,6,4),Qs("#ffffff",2.8),(Q,ye,le,Se)=>{let Be=ye/de|0,re=ye%de,ve=1.9+X(Be,9)*.8,ge=Math.floor((le+X(Be,8)*ve)/ve),De=(le+X(Be,8)*ve)%ve;if(De>1.5)return;let _e=X(re,Be)*2*Di,tt=X(re,Be+20)*2-1,Xe=Math.sqrt(1-tt*tt),st=(1-Math.exp(-De*3.2))*(3.2+X(Be,ge)*2.4);Q.position.set((X(Be,ge+1)-.5)*34+bi(_e)*Xe*st,10+X(Be,ge+2)*8+tt*st-De*De*1.1,Lr-8-X(Be,ge+3)*12+li(_e)*Xe*st),Q.scale.setScalar(Math.max(.01,1-De/1.5)*(X(re,5)<.5?1:.6)),Se.setColorAt(ye,Ue.set(Ee[(Be+ge)%Ee.length]))}),me=Q=>{V(Q),te(Q),xe(Q),Re(Q)};return me(0),{g:t,trafico:i,ambiente:r,faroles:s,anima:me,sombra:40,niebla:.42,cielo:["#14131c","#7a5c4c"],dia:["#8fb8e6","#e4eef8"],luces:[],pasos:[["Modelado","Estadio, autopista y miles de edificios"],["Color","Un color liso en cada pieza"],["Texturas","C\xE9sped, fachadas y asfalto"],["Materiales","Relieve y suelo mojado"],["Luz","Focos, farolas y ventanas"],["Tr\xE1fico","Doscientos coches en marcha"],["Lluvia y fuegos","Y humo rojo en el estadio"],["Acabado","Resplandor y contraste"]],camara:Q=>{let ye=64-7*Q,le=-.16+.2*Q;return{a:new F(0,.5,-6),p:new F(li(le)*ye,33-3.5*Q,-6+bi(le)*ye),baja:.15}}}}var Ye=Math.PI,H=(n,e,t,i,r=0)=>(n.position.set(e,t,i),n.rotation.y=r,n),Gn=(n,e,t="#ffffff",i=160,r={})=>{let s=W(new Tt(i,i,r.seg??1,r.seg??1),P(t,{mapa:n&&gt(n),rep:n&&[e,e],r:r.r??1,relieve:n&&1.5,m:r.m??0}));return s.rotation.x=-Ye/2,s.castShadow=!1,s};function Ef(n,e,t,i=["#6cc23a","#55a831","#86d44a","#4a9630"]){let r=new Bt;r.setAttribute("position",new Ke([-.035,0,0,.035,0,0,-.022,.5,.02,.022,.5,.02,0,1,.09],3)),r.setIndex([0,1,2,1,3,2,2,3,4]),r.setAttribute("normal",new Ke(Array(5).fill([0,1,0]).flat(),3));let s=P("#ffffff",{r:1,dos:!0}),o={value:0};s.onBeforeCompile=c=>{c.uniforms.uT=o,c.vertexShader=`uniform float uT;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
float fx=instanceMatrix[3].x,fz=instanceMatrix[3].z;transformed.x+=position.y*position.y*(.22*sin(uT*2.1+fx*.7+fz*.4)+.1*sin(uT*5.+fx*2.));`)};let a=[];for(let c=0;c<e;c++){let u=n()*2*Ye,f=Math.sqrt(n())*t,d=Math.cos(u)*f,h=Math.sin(u)*f-2,p=(.16+n()*.26)*(Math.hypot(d,h)<1.6?.5:1);a.push({p:[d,0,h],r:[0,n()*6,0],s:[1,p,1],c:i[n()*i.length|0]})}let l=yt(r,s,a,!1);return l.userData.viento=o,l.userData.hierba=!0,l}function Zy(n,e,t){let i=["#ff5d8f","#ffd23f","#ffffff","#b57bff","#ff8a45"],r=[],s=[];for(let a=0;a<e;a++){let l=n()*2*Ye,c=1.8+n()*t,u=Math.cos(l)*c,f=Math.sin(l)*c-1;if(f>1&&Math.abs(u)<3.5)continue;let d=.28+n()*.2;r.push({p:[u,d/2,f],s:[1,d,1]}),s.push({p:[u,d,f],s:.07+n()*.04,c:i[n()*5|0]})}let o=new Y;return o.add(yt(new pe(.012,.012,1,5),P("#3f8a35"),r,!1),yt(new Ht(1,1),P("#ffffff",{r:.8}),s)),o}function Np(n,e,t=0){let i=new xn({color:n,roughness:.16,metalness:.05,clearcoat:.6,envMapIntensity:1.2}),r={value:0},s={value:new Te(e)};i.onBeforeCompile=a=>{a.uniforms.uT=r,a.uniforms.uK=s,a.vertexShader=`uniform float uT;varying float vH;float ola(vec2 p){return .16*sin(p.x*.55+uT*1.1)+.12*sin(p.y*.8-uT*1.5+p.x*.3)+.05*sin(p.x*2.1+p.y*1.7+uT*2.6)+.03*sin(p.y*4.3-uT*3.1);}
`+a.vertexShader.replace("#include <beginnormal_vertex>","float e=.12;float h0=ola(position.xy),hx=ola(position.xy+vec2(e,0.)),hy=ola(position.xy+vec2(0.,e));vec3 objectNormal=normalize(vec3(h0-hx,h0-hy,e));").replace("#include <begin_vertex>","vec3 transformed=vec3(position.xy,h0);vH=h0;"),a.fragmentShader=`uniform vec3 uK;varying float vH;
`+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=mix(diffuseColor.rgb,uK,smoothstep(.1,.34,vH)*.6);`)};let o=W(new Tt(150,150,220,220),i,0,t,-40);return o.rotation.x=-Ye/2,o.castShadow=!1,o.userData.viento=r,o}var Dr=(n,e,t)=>{let i=-(e+40);return .16*Math.sin(n*.55+t*1.1)+.12*Math.sin(i*.8-t*1.5+n*.3)+.05*Math.sin(n*2.1+i*1.7+t*2.6)};function Up(n,e,t=9,i=45,r=7){let s=new Y;for(let o=0;o<t;o++){let a=-Ye*(.08+.84*o/(t-1)),l=11+n()*10,c=W(new fe(1,28,16),P(e[o%e.length],{r:1}),Math.cos(a)*i,-1.5,Math.sin(a)*i);c.scale.set(l,r*(.6+n()*.7),l*.7),c.castShadow=!1,s.add(c)}return s}function $y(n,e,t,i=11,r=42,s=20){let o=new Y;for(let a=0;a<i;a++){let l=-Ye*(.04+.92*a/(i-1)),c=s*(.55+n()*.7),u=new dt(c*.62,c,9,7),f=u.attributes.position,d=[],h=new Te(e),p=new Te(t);for(let g=0;g<f.count;g++){let v=f.getY(g)/c+.5,T=1+Math.sin(f.getX(g)*3.1+a)*Math.cos(f.getZ(g)*2.7)*.16;f.setX(g,f.getX(g)*T),f.setZ(g,f.getZ(g)*T);let b=h.clone().lerp(p,v>.52+.08*Math.sin(g*2.3)?1:0);d.push(b.r,b.g,b.b)}u.setAttribute("color",new Ke(d,3)),u.computeVertexNormals();let x=P("#ffffff",{r:1,plano:!0});x.vertexColors=!0;let m=W(u,x,Math.cos(l)*r,c/2-1.5,Math.sin(l)*r-4);m.castShadow=!1,o.add(m)}return o}function sa(n,e,t,i,r){let s=new Y,o=7.5,a=4.4,l=7,c=W(new Tt(o,14),P("#ffffff",{mapa:gt(n),rep:[3,5],r:.7,relieve:1}),0,0,2.2);c.rotation.x=-Ye/2;let u=P(e,{r:.95}),f=P(t,{r:.8});return s.add(c,H(z(o,a,.1,u,0),0,a/2,-3.2),H(z(.1,a,12,u,0),-o/2,a/2,2.2),H(z(.1,a,12,u,0),o/2,a/2,2.2),...[[o,.1,0,-3.2],[.1,12,-o/2,2.2],[.1,12,o/2,2.2]].map(([d,h,p,x])=>{let m=H(z(d,5,h,u,0),p,a+2.5,x);return m.castShadow=!1,m}),H(z(o,.16,.16,f,.02),0,.08,-3.1),H(z(.16,.16,12,f,.02),-o/2+.06,.08,2.2),H(z(.16,.16,12,f,.02),o/2-.06,.08,2.2)),s}function Cf(n,e=1.9,t=1.7){let i=new Y,r=new OffscreenCanvas(256,256),s=r.getContext("2d"),o=s.createLinearGradient(0,0,0,256),[a,l]={noche:["#0c1638","#27407a"],atardecer:["#4f5fa8","#ffb27a"],gris:["#8d99a8","#c4ccd5"]}[n.hora]??["#69b7f5","#d5efff"];o.addColorStop(0,a),o.addColorStop(1,l),s.fillStyle=o,s.fillRect(0,0,256,256);let c=sn("vent");for(let h=0;h<9;h++){let p=h*30,x=50+c()*110;s.fillStyle=n.noche?"#101a38":"#6f8fb8",s.fillRect(p,256-x,28,x);for(let m=0;m<14;m++)c()<.5&&(s.fillStyle=n.noche?"#ffd27a":"#dcebf8",s.fillRect(p+4+m%3*8,262-x+(m/3|0)*16,5,8))}let u=new dn(r);u.colorSpace=Nt;let f=new We(new Tt(e,t),new qt({map:u})),d=P("#f5f2ea");i.add(f);for(let[h,p,x,m]of[[0,t/2,e+.16,.1],[0,-t/2,e+.3,.12],[-e/2,0,.1,t],[e/2,0,.1,t],[0,0,.06,t],[0,.1,e,.06]])i.add(H(z(x,m,.12,d,.01),h,p,.03));return i}var Fp=n=>{let e=new Y,t=P("#ffffff",{mapa:gt("madera")}),i=["#d9483b","#3b7dd9","#f0b429","#3aa568","#8a56d6","#f2efe6","#e8763a"];for(let r of[-.72,.72])e.add(H(z(.08,2.5,.38,t,.01),r,1.25,0));e.add(H(z(1.44,2.5,.04,P("#5b3b22"),0),0,1.25,-.17));for(let r=0;r<5;r++)if(e.add(H(z(1.44,.06,.38,t,.01),0,.05+r*.6,0)),r<4){let s=-.62;for(;s<.55;){let o=.06+n()*.07,a=.3+n()*.17,l=z(o,a,.26,P(i[n()*7|0]),.01);l.position.set(s+o/2,.08+r*.6+a/2,.02),n()<.12&&(l.rotation.z=.22,s+=.06),e.add(l),s+=o+.008,n()<.1&&(s+=.16)}}return e},Rf=n=>{let e=new Y;e.add(H(W(new pe(.012,.012,1.2),P("#222")),0,.75,0),W(new pe(.12,.42,.32,32,1,!0),P("#e04f38",{dos:!0,r:.5})));let t=W(new fe(.11),P("#fff1c9",{e:"#ffd98a",ei:3}),0,-.08,0);return t.castShadow=!1,e.add(t),e};var Pc=(n,e,t,i=1)=>{let r=new Y;for(let[s,o,a]of[["#ff5a1a",.16,.5],["#ff9a2a",.11,.38],["#ffe07a",.06,.24]]){let l=W(new dt(o,a,9),P(s,{e:s,ei:1.7}),0,a/2,0);l.castShadow=!1,r.add(l)}return r.scale.setScalar(i),r.position.set(n,e,t),r.userData.ond=n*3+t,r};function oa(n){let e=new Y,t=P("#6a4326",{r:.8}),i=Le("metal","#b9c0c8");for(let r of[-.75,.75])e.add(H(z(.1,1.3,.1,t,.02),r,.65,0));e.add(H(z(1.7,.09,.09,t,.02),0,1.15,0),H(z(1.7,.09,.09,t,.02),0,.35,0));for(let r=0;r<4;r++){let s=new Y;s.add(H(W(new pe(.025,.025,2.1,8),t),0,1.05,0),H(W(new dt(.07,.28,8),i),0,2.22,0)),s.rotation.z=(n()-.5)*.14,s.position.set(-.55+r*.36,0,.08),e.add(s)}for(let[r,s]of[[-.5,"#8d1c17"],[.52,"#1f4d8c"]]){let o=W(new pe(.36,.36,.07,28),P(s,{r:.6}),r,.42,.22);o.rotation.x=Ye/2-.18,e.add(o,H(W(new fe(.09,14,10),Le("oro")),r,.42,.29))}return e}function Jy(){let n=new Y,e=Le("metal","#4a4038");for(let t=0;t<3;t++){let i=t*2*Ye/3,r=W(new pe(.03,.04,1.15,8),e,Math.cos(i)*.2,.55,Math.sin(i)*.2);r.rotation.set(Math.sin(i)*.18,0,-Math.cos(i)*.18),n.add(r)}return n.add(H(W(new pe(.34,.16,.24,20),e),0,1.17,0),Pc(0,1.24,0,1.15)),n}function Op(n,e=3.6){let t=new Y,i=new Y;return t.add(H(W(new pe(.045,.055,e,10),P("#6a4326")),0,e/2,0),H(W(new fe(.11,14,10),Le("oro")),0,e+.06,0),H(z(.95,.06,.06,P("#6a4326"),.01),0,e-.2,.06)),i.add(H(z(.82,1.35,.03,P(n,{r:.85}),.01),0,-.68,0),H(z(.82,.1,.04,Le("oro"),.01),0,-1.36,0),H(W(new qe(.2,.045,10,28),Le("oro")),0,-.55,.04)),i.position.set(0,e-.22,.08),i.userData.ond=e+n.length,t.add(i),t}function jy(n,e){let t=new Y,i=P(["#9aa0a3","#8a8f8c","#a8a49a"][n()*3|0],{r:1}),r=new Y;if(e)r.add(H(z(.16,1.15,.14,i,.03),0,.57,0),H(z(.66,.16,.14,i,.03),0,.82,0));else{let o=W(new pe(.36,.36,.16,28),i,0,.72,0);o.rotation.x=Ye/2,r.add(H(z(.72,.72,.16,i,.02),0,.36,0),o)}r.rotation.set((n()-.5)*.12,(n()-.5)*.25,(n()-.5)*.14);let s=W(new fe(1,18,10),P("#6b5238",{r:1}),0,0,.75);if(s.scale.set(.4,.14,.72),t.add(r,s),n()<.6)for(let o=0;o<4;o++)t.add(H(W(new fe(.06,10,8),P(["#e0526a","#f2f0e8","#d8b93a"][n()*3|0])),-.18+n()*.36,.08,.22+n()*.12));return t}var eo=(n=1.8,e=.22)=>{let t=new Y,i=W(new pe(e,e*1.1,n,14),P("#6d4a2c",{r:1}),0,e,0);i.rotation.z=Ye/2,t.add(i);for(let r of[-1,1]){let s=W(new zn(e*.92,18),P("#c79a62",{r:1}),r*(n/2+.006),e,0);s.rotation.y=r*Ye/2,t.add(s)}return t},Rc=()=>{let n=new Y,e=Le("metal","#3b342c");n.add(W(new Ut([[0,0],[.3,0],[.38,.22],[.4,.42],[.38,.62],[.3,.84],[0,.84]].map(t=>new ae(...t)),24),P("#8a5a30",{r:.8})));for(let t of[.16,.68]){let i=W(new qe(.36,.02,8,32),e,0,t,0);i.rotation.x=Ye/2,n.add(i)}return n},zp=n=>{let e=new Y,t=P(n,{r:1,dos:!0});for(let i of[-1,1]){let r=z(1.5,.05,1.8,t,0);r.position.set(i*.52,.6,0),r.rotation.z=-i*.86,e.add(r)}return e.add(H(z(.07,1.3,.07,P("#5a3a22"),.01),0,.65,.9),H(W(new Tt(.8,.9),P("#2a1c12",{r:1,dos:!0})),0,.45,.55)),e},Ky=n=>{let e=new Y;for(let t=0;t<9;t++){let i=t*2*Ye/9;e.add(H(W(new Ht(.12,0),P("#7d7a74",{r:1,plano:!0})),Math.cos(i)*.42,.07,Math.sin(i)*.42))}for(let t=0;t<3;t++){let i=eo(.62,.06);i.rotation.y=t*Ye/3,e.add(i)}return e.add(Pc(0,.12,0,1.1)),e},Qy={metropoli:(n,e)=>Dp(e.semilla),cementerio(n,e){let t=new Y,i=Le("metal","#23211f"),r=dr(n,5);t.add(Gn("hierba",44,"#a9b88f"),Ef(n,6e3,14,["#5d7a3c","#6f8a47","#4f6a33"]),r);let s=W(new Tt(2.4,30),P("#a8977a",{r:1}),0,.012,-9);s.rotation.x=-Ye/2,s.castShadow=!1,t.add(s);for(let u=0;u<5;u++)for(let f of[-1,1])for(let d=0;d<4;d++){let h=f*(1.9+d*1.5+n()*.3),p=-2.4-u*2.2-n()*.4;t.add(H(jy(n,n()<.3),h,0,p))}for(let u=-22;u<=22;u++){if(Math.abs(u)<3)continue;let f=u*.42;t.add(H(z(.05,1.25,.05,i,.005),f,.62,-13.6),H(W(new dt(.06,.16,6),i),f,1.32,-13.6))}for(let u of[-1,1])t.add(H(z(8.2,.06,.06,i,.005),u*5.2,1.05,-13.6),H(z(.5,2,.5,P("#8a8578",{r:1}),.03),u*1.15,1,-13.6));for(let[u,f,d]of[[-4.6,-4.5,1.15],[5,-7.5,1.35],[-6.5,-11,1],[3.6,-15,1.2]]){let h=new Y,p=P("#3f2f22",{r:1});h.add(H(W(new pe(.11,.24,2.6,9),p),0,1.3,0));for(let x=0;x<7;x++){let m=.7+n()*.9,g=new Y,v=W(new pe(.015,.07,m,6),p,0,m/2,0);g.add(v),g.position.y=1.4+n()*1.2,g.rotation.set((n()-.5)*1.7,0,(x%2?1:-1)*(.5+n()*.7)),h.add(g)}h.scale.setScalar(d),t.add(H(h,u,0,f))}for(let[u,f]of[[-1.75,-1.9],[1.8,-3.9],[-2.1,-6.2]])for(let d=0;d<3;d++)t.add(H(W(new pe(.045,.045,.16+d*.05,10),P("#f1e9d6")),u+d*.12,.08+d*.025,f+d%2*.1),Pc(u+d*.12,.16+d*.05,f+d%2*.1,.22));let o=new Y,a=P("#b7ad9a",{r:1}),l=P("#5b3a30",{r:1});o.add(H(z(5,3.4,3,a,.02),0,1.7,0),H(z(1.6,6.4,1.6,a,.02),-2.4,3.2,.4),H(W(new dt(1.35,1.8,4),l),-2.4,7.3,.4,Ye/4));let c=W(new pe(1.85,1.85,5.2,3),l,0,4.3,0);return c.rotation.z=Ye/2,o.add(c,H(z(.9,1.6,.08,P("#2b1d14"),.02),.6,.8,1.52),H(z(.1,.8,.1,a,.01),-2.4,8.5,.4),H(z(.46,.1,.1,a,.01),-2.4,8.6,.4)),t.add(H(o,3.4,0,-24)),{g:t,nubes:r,niebla:2.2,motas:"#dfe8d0"}},celda(n,e){let t=new Y,i=[],r=P("#5a3a22",{r:.85}),s=Le("metal","#2e2b29"),o=-3.6;t.add(Gn("adoquin",14,"#a58a72",40));let a=[];for(let m=0;m<17;m++)for(let g=-8;g<=8;g++){let v=g*.92+m%2*.46;a.push({p:[v,.22+m*.42,o+n()*.05],s:[.88,.39,.3],c:["#8b7767","#7c6a5c","#96826f","#716054"][n()*4|0]})}for(let m of[-1,1])for(let g=0;g<17;g++)for(let v=0;v<11;v++){let T=o+.6+v*.92+g%2*.46;a.push({p:[m*4,.22+g*.42,T],s:[.3,.39,.88],c:["#7c6a5c","#6b5a4e","#857262"][n()*3|0]})}t.add(yt(new mt(1,1,1),P("#ffffff",{r:.95}),a,!0),H(z(9,7.6,.2,P("#3d322b",{r:1}),0),0,3.8,o-.25));let l=e.noche?"#27407a":"#a9d3ee",c=(m,g,v,T,b)=>{let S=H(z(m,g,.06,b,0),v,T,o+.19);S.castShadow=!1,t.add(S)},u=new qt({color:l,toneMapped:!1});c(1.3,1.1,0,2.55,u);let f=new We(new zn(.65,32,0,Ye),u);t.add(H(f,0,3.1,o+.23));for(let m of[-.36,0,.36])t.add(H(W(new pe(.035,.035,1.75,10),s),m,2.85,o+.27));t.add(H(z(1.4,.07,.07,s,.01),0,2.6,o+.27),H(z(1.62,.16,.36,P("#a2907c"),.03),0,1.93,o+.25),H(W(new qe(.72,.1,10,32,Ye),P("#a2907c")),0,3.1,o+.22));let d=W(new pe(.55,1.5,3.6,24,1,!0),new qt({color:"#fff0c0",transparent:!0,opacity:.09,depthWrite:!1,side:wt,blending:Kr}),0,1.5,o+1.5);d.rotation.x=-.62,d.castShadow=!1,t.add(d);for(let m of[-2.15,2.15])t.add(H(z(.09,.55,.09,r,.02),m,2.05,o+.32),H(W(new pe(.13,.07,.16,12),s),m,2.38,o+.36),Pc(m,2.45,o+.36)),i.push([m,2.75,o+.8]);let h=()=>{let m=new Y;m.add(H(z(.95,.12,1.9,r,.02),0,.34,0),H(z(.86,.14,1.78,P("#b89a5e",{r:1}),.05),0,.46,0),H(z(.6,.12,.38,P("#8a7a62",{r:1}),.05),0,.57,-.64));for(let g of[-.4,.4])for(let v of[-.85,.85])m.add(H(z(.1,.34,.1,r,.01),g,.17,v));return m};t.add(H(h(),-3.15,0,-1.7),H(oa(n),2.75,0,-2.9,-.25));let p=new Y;p.add(H(z(1.5,.1,.42,r,.02),0,.5,0));for(let m of[-.6,.6])p.add(H(z(.1,.46,.36,r,.01),m,.23,0));t.add(H(p,-1.5,0,-3));for(let[m,g,v]of[[1.5,-3.05,1],[1.95,-2.75,.75],[-3.35,-3.1,.9]]){let T=new Y;T.add(W(new Ut([[0,0],[.2,0],[.29,.22],[.27,.46],[.13,.6],[.15,.7]].map(b=>new ae(...b)),20),P("#a4552f",{r:.7,dos:!0}))),T.scale.setScalar(v),t.add(H(T,m,0,g))}let x=[];for(let m=0;m<700;m++){let g=n()<.6,v=g?(n()<.5?-1:1)*(1.6+n()*2.2):(n()-.5)*7.4,T=g?o+.4+n()*4.5:o+.3+n()*1.4;x.push({p:[v,.03+n()*.04,T],r:[0,n()*6,0],s:[.22+n()*.22,.014,.022],c:["#d9b86a","#c9a354","#e6cd8a"][n()*3|0]})}return t.add(yt(new mt(1,1,1),P("#ffffff",{r:1}),x,!1)),{g:t,dentro:!0,luces:i,colorLuz:["#ff9a45","#ff9a45"],motas:"#ffe6b0",cielo:["#17100c","#2a1f18"],nubes:null}},pueblo(n,e){if(e.dibujo==="barrio")return hp(n,e,ra);let t=new Y,i=[],r=dr(n);t.add(Gn("hierba",40));let s=W(new Tt(7,90),P("#ffffff",{mapa:gt("adoquin"),rep:[2,26],r:.85,relieve:3}),0,.012,-25);s.rotation.x=-Ye/2,t.add(s,r);for(let u of[-1,1])for(let f=-5;f<8;f++)t.add(H(Ac(n),u*(5+n()*.4),0,1.5-f*3.6,-u*Ye/2)),f%2&&(f>0&&i.push([u*3.1,3.1,-f*3.6+3]),t.add(H(ra(e.noche),u*3.1,0,-f*3.6+3)));for(let u=-3;u<4;u++)t.add(Lp([-3.7,4.6,-1.5-u*5],[3.7,4.6,-3.5-u*5],n));let o=P("#ffffff",{mapa:gt("ladrillo"),rep:[1,5],relieve:2}),a=new Y;a.add(H(z(3,13,3,o,0),0,6.5,0),H(z(3.4,.4,3.4,P("#d8cdb8"),0),0,10,0),H(W(new dt(2.5,4.4,4),P("#2f9c84",{r:.6})),0,15.2,0,Ye/4));let l=bt.reloj();l.scale.setScalar(1.15),l.position.set(0,10.4,1.55),a.add(l),a.position.set(0,0,-29),t.add(a);let c=new Y;for(let[u,f,d]of[[-2.5,-5.5,"#d9483b"],[2.5,-8.5,"#3a9c68"]]){let h=new Y;for(let p of[-.75,.75])h.add(H(z(.08,2,.08,P("#6d4526"),0),p,1,.4));h.add(H(z(1.7,.8,.8,P("#ffffff",{mapa:gt("madera")}),.02),0,.4,0));for(let p=0;p<6;p++){let x=z(.3,.05,1.2,P(p%2?"#ffffff":d),0);x.position.set(-.75+p*.3,2.05,.1),x.rotation.x=.3,h.add(x)}for(let p=0;p<9;p++)h.add(H(W(new fe(.11,12,10),P(["#ff7a2f","#e0322b","#7ac23f"][p%3])),-.62+p%5*.31,.88,-.15+(p/5|0)*.3));c.add(H(h,u,0,f,u<0?.7:-.7))}return t.add(c),{g:t,luces:i,nubes:r}},ciudad(n,e){let t=new Y,i=[],r=e.noche?null:dr(n,7),s=P("#ffffff",{mapa:gt("asfalto"),rep:[2,24],r:e.clima==="lluvia"?.25:.85}),o=W(new Tt(9,120),s,0,0,-40);o.rotation.x=-Ye/2,t.add(Gn("baldosa",60,"#b9bfc8"),H(new Y,0,0,0)),o.position.y=.012,t.add(o);let a=[];for(let c=0;c<26;c++)for(let u of[-1.5,1.5])a.push({p:[u,.02,8-c*3.4]});t.add(yt(new mt(.13,.01,1.4),P("#f4f1e2"),a,!1));for(let c of[-1,1]){t.add(H(z(3,.16,120,P("#c3c8cf",{r:1}),0),c*6,.08,-40));for(let u=-5;u<12;u++)t.add(H(ia(n,7+n()*17,e.noche),c*(9.2+n()),0,3-u*5));t.add(H(ia(n,16,e.noche),c*2.6,0,34));for(let u=-3;u<6;u++)t.add(H(ra(e.noche),c*4.9,.1,1-u*7)),u>=0&&i.push([c*4.9,3.2,1-u*7]),(!e.noche||u%2)&&t.add(H(na(n),c*6.3,.1,-2.5-u*7))}for(let c=0;c<9;c++)t.add(H(ia(n,18+n()*24,e.noche),(c-4)*5.5,0,-62-n()*9));let l=[];for(let c=0;c<6;c++){let u=bt.coche({color:["#e0452f","#f0b429","#3b7dd9","#f4f6fa","#2d3340","#37a868"][c]},n),f=c%2?1:-1;u.rotation.y=f>0?Ye:0,u.userData.va={x:f*3,z0:-c*11,v:-f*(5+n()*3)},t.add(u),l.push(u)}return r&&t.add(r),{g:t,luces:i,coches:l,nubes:r}},campo(n,e){let t=new Y,i=dr(n);t.add(Gn("hierba",44),Ef(n,14e3,17),Zy(n,150,13),Up(n,["#6fae45","#5b9c3f","#83bd52"]),i);for(let o=0;o<16;o++){let a=-Ye*n(),l=9+n()*22;t.add(H(na(n),Math.cos(a)*l,0,Math.sin(a)*l-3))}let r=P("#ffffff",{mapa:gt("madera")});for(let o=0;o<12;o++)if(t.add(H(z(.13,1,.13,r,.02),-11+o*2,.5,-6)),o<11)for(let a of[.45,.8])t.add(H(z(2,.11,.06,r,.01),-10+o*2,a,-6));for(let[o,a,l]of[[-2.9,-3.4,1],[-3.7,-2.6,.8],[3.6,-4.6,1]]){let c=W(new pe(.5,.5,.75,22),P("#d9b24c",{r:1}),0,.5,0);c.rotation.z=Ye/2;let u=new Y;u.add(c),u.scale.setScalar(l),t.add(H(u,o,0,a,n()*.8-.4))}t.add(H(eo(1.6,.2),2.5,0,-2.6,.5),H(Rc(),-2.2,0,-4.8));for(let[o,a]of[[-1.9,-2.2],[3.1,-1.9],[-4.4,-5]])t.add(H(bt.roca({},n),o,-.2,a,n()*6));let s=Ac(n);return t.add(H(s,-8,0,-17,.7)),{g:t,nubes:i,pajaros:9}},bosque(n,e){let t=new Y;t.add(Gn("hierba",44,"#9fbf8a"),Ef(n,9e3,14,["#4b8f35","#3c7a30","#62a340"]));for(let i=0;i<90;i++){let r=n()*2*Ye,s=4.4+n()*24,o=Math.cos(r)*s,a=Math.sin(r)*s-3;if(a>-1.2&&Math.abs(o)<6)continue;let l=n()<.72?wf(n):na(n);l.scale.setScalar(1.3+n()*1.4),t.add(H(l,o,0,a,n()*6))}for(let i=0;i<14;i++){let r=new Y;r.add(H(W(new pe(.05,.07,.22,10),P("#f3ead8")),0,.11,0),H(W(new fe(.16,18,10,0,2*Ye,0,Ye/2),P("#e0322b",{r:.5})),0,.19,0)),t.add(H(r,(n()-.5)*8,0,-1-n()*6))}for(let i=0;i<9;i++)t.add(H(bt.roca({},n),(n()-.5)*14,-.15,-3-n()*9,n()*6));t.add(H(eo(2.2,.26),-2.9,0,-2.6,.35),H(eo(.35,.3),2.4,0,-3.1,0));for(let i=0;i<16;i++){let r=W(new Ht(.34,1),P(["#3f7a2e","#4d8c38","#356b28"][i%3],{r:1,plano:!0})),s=(i%2?1:-1)*(2.1+n()*3),o=-1.8-n()*5;r.scale.y=.7,t.add(H(r,s,.18,o,n()*6))}return{g:t,niebla:1.3,pajaros:4,motas:"#fff3b0"}},playa(n){let e=new Y,t=dr(n,7),i=Np("#1fa3c9","#d9fbff",-.12);i.position.z=-80,e.add(Gn("arena",26),i,t),e.children[0].position.z=70;let r=W(new Tt(150,2.2),P("#ffffff",{r:1}),0,.03,-5.6);r.rotation.x=-Ye/2,r.material.transparent=!0,r.material.opacity=.75,r.userData.espuma=!0,e.add(r);for(let[c,u,f]of[[-3.4,-2.5,1],[3.9,-3.6,1.2],[-6,-4,1.4],[6.8,-1,1]]){let d=new Y,h=P("#a87a4a",{r:1}),p=0;for(let x=0;x<9;x++)p+=.05*x*.5,d.add(H(W(new pe(.13,.17,.52,10),h),p,.25+x*.47,0));for(let x=0;x<9;x++){let m=W(new fe(1,14,6),P("#3f9c42",{dos:!0,r:.8}));m.scale.set(1.15,.06,.24);let g=new Y;m.position.x=1,g.add(m),g.position.set(p,4.4,0),g.rotation.set(0,x*2*Ye/9,-.42),g.userData.ond=x,d.add(g)}d.scale.setScalar(f),e.add(H(d,c,0,u,n()*6))}let s=new Y;s.add(H(W(new pe(.04,.04,2.6),P("#ffffff")),0,1.3,0));for(let c=0;c<8;c++)s.add(H(W(new dt(1.4,.6,5,1,!0,c*Ye/4,Ye/4),P(c%2?"#ffffff":"#ff5a4f",{dos:!0})),0,2.55,0));e.add(H(s,2.5,0,-2.2));let o=z(1,.03,1.7,P("#3f7fd0",{r:1}),0);e.add(H(o,2.6,.02,-2.1,.35),H(Rc(),-2.5,0,-3.4),H(eo(1.4,.13),-2.2,0,-1.9,-.6));let a=new Y,l=P("#b5522f",{r:.8});for(let c of[-1,1])a.add(H(z(2.1,.42,.09,l,.03),0,.24,c*.42));a.add(H(z(2.1,.1,.84,P("#8a5a30"),.02),0,.06,0),H(z(.09,.42,.84,l,.02),-1.05,.24,0),H(z(.09,.42,.84,l,.02),1.05,.24,0),H(z(.2,.07,.84,P("#d9b47a"),.01),.2,.34,0)),e.add(H(a,-3.3,0,-4.9,.45));for(let c=0;c<26;c++){let u=W(new fe(.07,10,6),P(["#f6d9c4","#e89a8a","#fff4e4"][c%3]));u.scale.y=.4,e.add(H(u,(n()-.5)*8,.02,-.6-n()*4))}return{g:e,nubes:t,pajaros:6}},mar(n,e){let t=new Y,i=Np("#0f63a8","#bfe9ff"),r=dr(n,9),s=new Y;i.position.z+=22,t.add(i,r);for(let o=0;o<7;o++)s.add(H(z(.42,.16,3,P("#ffffff",{mapa:gt("madera")}),.04),-1.32+o*.44,0,0));return s.add(H(z(3.2,.12,.2,P("#6d4526"),.02),0,.12,-1.1),H(z(3.2,.12,.2,P("#6d4526"),.02),0,.12,1.1)),t.add(s),{g:t,nubes:r,balsa:s,pajaros:5}},submarino(n){let e=new Y;e.add(Gn("arena",26,"#7fb7c4"));for(let i=0;i<26;i++){let r=bt.roca({color:["#53707e","#6a5a7e","#4d6672"][i%3]},n);r.scale.setScalar(.6+n()*2.2);let s=-Ye*n(),o=4+n()*20;e.add(H(r,Math.cos(s)*o,-.2,Math.sin(s)*o-1,n()*6))}for(let i=0;i<60;i++){let r=new Y,s=1+n()*3,o=P(["#2f9c6a","#3fb87a","#c2477f","#e8763a"][n()*4|0],{dos:!0}),a=W(new fe(1,10,10),o,0,s/2,0);a.scale.set(.12,s/2,.05),r.add(a),r.userData.ond=n()*6;let l=n()*2*Ye,c=2.2+n()*14;Math.sin(l)*c>2&&Math.abs(Math.cos(l)*c)<3||e.add(H(r,Math.cos(l)*c,0,Math.sin(l)*c-2,n()*6))}let t=[];for(let i=0;i<16;i++){let r=bt.pez({color:["#ff8a2b","#ffd23f","#4fc3ff","#ff5d8f"][i%4]});r.scale.setScalar(.35+n()*.5),r.userData.nada={r:2.5+n()*7,y:.6+n()*4,v:.25+n()*.3,f:n()*6},t.push(r),e.add(r)}return{g:e,peces:t,cielo:["#0a4f7a","#1f9fc0"],niebla:3.2,burbujas:!0,luz:"#9fe8ff"}},montana(n){let e=new Y,t=dr(n,8);e.add(Gn(null,1,"#eef4fb",160),$y(n,"#6f7888","#ffffff"),t);for(let i=0;i<40;i++){let r=-Ye*n(),s=6+n()*24,o=wf(n);o.scale.setScalar(1+n()),o.children.forEach((a,l)=>{if(l){let c=a.clone();c.material=P("#f4f9ff"),c.scale.set(.82,.5,.82),c.position.y+=.24,o.add(c)}}),e.add(H(o,Math.cos(r)*s,0,Math.sin(r)*s-3))}for(let i=0;i<9;i++)e.add(H(bt.roca({},n),(n()-.5)*15,-.1,-2-n()*9,n()*6));return e.add(H(zp("#c2542f"),-3,0,-3.6,.5),H(Ky(n),2.3,0,-2.5),H(eo(1.5,.2),3.3,0,-3.4,-.4),H(Rc(),-2,0,-4.9)),{g:e,nubes:t,clima:"nieve",luces:[[2.3,.9,-2.5]]}},desierto(n){let e=new Y;e.add(Gn("arena",30,"#ffdfae"),Up(n,["#e8b873","#dba75f","#f0c585"],9,38,5));for(let[s,o,a,l]of[[-14,-34,5,8],[-8.5,-38,2.6,11],[11,-40,7,7],[17,-44,3.4,12],[1,-54,9,5]]){let c=new Y,u=0;for(let f=0;f<5;f++){let d=l*(.12+n()*.16),h=a*(1-f*.07)*(.92+n()*.16);c.add(H(W(new pe(h*.96,h,d,11),P(["#c9743f","#dd9055","#b8632f","#e6a468","#cf7d48"][f],{r:1,plano:!0})),0,u+d/2,0)),u+=d}e.add(H(c,s,0,o,n()*6))}for(let s=0;s<12;s++){let o=new Y,a=P("#4d8f4a",{r:.9});o.add(H(W(new zt(.2,1.5,6,14),a),0,.9,0));for(let l of[-1,1])o.add(H(W(new zt(.12,.4,6,12),a),l*.42,1.25+n()*.3,0));e.add(H(o,(n()<.5?-1:1)*(2.8+n()*11),0,-1-n()*15,n()*6))}e.add(H(zp("#d9c7a0"),-3.4,0,-5,.4),H(Rc(),-2.3,0,-3.6));let t=P("#ece3cd",{r:.9});for(let s=0;s<6;s++){let o=W(new qe(.42-s*.035,.035,8,24,Ye),t,2.4+s*.24,0,-2.7-s*.06);o.rotation.y=Ye/2-.35,e.add(o)}let i=W(new fe(.2,16,12),t,2,.14,-2.55);i.scale.set(1.3,.8,.9),e.add(i);for(let[s,o,a]of[[4,-5.5,2.4],[5.1,-6.4,1.3],[3.2,-7.8,3]])e.add(H(W(new pe(.34,.36,a,14),P("#d8c39a",{r:1})),s,a/2,o));let r=W(new pe(.33,.33,1.5,14),P("#d8c39a",{r:1}),2.9,.3,-4.4);r.rotation.set(0,.6,Ye/2),e.add(r);for(let s=0;s<30;s++){let o=W(new Ht(.06+n()*.1,0),P("#b98e58",{r:1,plano:!0}));e.add(H(o,(n()-.5)*11,.03,-1-n()*7,n()*6))}return{g:e,luz:"#ffe2b0",motas:"#f0cf95"}},habitacion(n,e){let t=sa("madera","#8fb7c9","#f5f2ea",n,e),i=P("#ffffff",{mapa:gt("madera")}),r=Rf(e);t.add(H(Cf(e),-1.3,2.3,-3.12),H(Fp(n),2.6,0,-2.85),H(r,0,3.35,-1.2));let s=new Y;s.add(H(z(1.5,.35,2.3,i,.03),0,.25,0),H(z(1.4,.25,2.2,P("#f4f1ea"),.1),0,.52,0),H(z(1.46,.16,1.5,P("#d9534a"),.07),0,.63,.35),H(z(1,.2,.5,P("#ffffff"),.09),0,.72,-.8),H(z(1.5,1.1,.1,i,.03),0,.55,-1.15)),t.add(H(s,-2.75,0,-1.5),H(bt.maceta({},n),1.4,0,-2.6));let o=W(new pe(1.3,1.3,.03,48),P("#f0b45a",{r:1}),0,.02,-.2);t.add(o);for(let[a,l,c]of[[.5,2.7,"#ff8a45"],[1.1,2.2,"#3f6fd9"]])t.add(H(z(.5,.62,.04,P(c),.01),a,l,-3.12));return{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:r}},oficina(n,e){let t=sa("baldosa","#5b4a9e","#3f3278",n,e),i=Rf(e),r=new Y;t.add(H(Cf(e,2.3,1.8),-1.2,2.4,-3.12),H(Fp(n),2.7,0,-2.85),H(i,0,3.35,-1.2));let s=bt.mesa({});s.scale.x=1.15;let o=bt.ordenador({texto:e.pantalla});o.scale.setScalar(.72),r.add(s,H(o,.1,.83,-.15),H(z(.7,.03,.22,P("#e9ecf1"),.01),0,.85,.25));let a=bt.taza({color:"#ff7a45"},n);a.scale.setScalar(.22),r.add(H(a,.85,.83,.15)),t.add(H(r,.3,0,-2.1),H(bt.maceta({},n),-3.1,0,-2.5),H(bt.silla({}),-1.3,0,-1.7,.6));let l=bt.reloj();return l.scale.setScalar(.36),t.add(H(l,1.1,2.75,-3.1)),{g:t,dentro:!0,luces:[[0,3.1,-1.2]],cuelga:i}},aula(n,e){let t=sa("madera","#f0e2c2","#8a5f38",n,e),i=new Y;i.add(z(4,1.9,.08,P("#8a5f38"),.02),H(z(3.8,1.7,.1,P("#22543d",{r:1}),.01),0,0,.01),H(W(new Tt(3.6,1.6),P("#ffffff",{r:1,mapa:lr(e.pantalla??"E = mc\xB2",{fondo:"#22543d",letra:"#f2f5ee",w:720,fuente:"Caveat"})})),0,0,.07)),t.add(H(i,0,2.3,-3.1));for(let[s,o]of[[-2.4,1],[2.4,1],[-2.4,-.9],[2.4,-.9]]){let a=bt.mesa({});a.scale.set(.6,.9,.7),t.add(H(a,s,0,o),H(bt.silla({color:"#3f6fd9"}),s,0,o+.75,Ye));let l=bt.libros({},n);l.scale.setScalar(.3),t.add(H(l,s+.2,.75,o))}let r=bt.planeta({});return r.scale.setScalar(.32),t.add(H(r,1.9,.85,-2.5),H(bt.mesa({}),2,0,-2.6)),{g:t,dentro:!0,luces:[[0,3.6,0]]}},laboratorio(n,e){let t=sa("baldosa","#dfe9f0","#7fa3b8",n,e),i=P("#f7fafc",{r:.35});for(let[s,o,a]of[[0,-2.6,0],[-3.1,-.4,Ye/2],[3.1,-.4,-Ye/2]]){let l=new Y;l.add(H(z(3.2,.1,.8,i,.02),0,.95,0),H(z(3.1,.9,.7,P("#a8c3d2"),.02),0,.45,0));for(let c=0;c<6;c++){let u=["#ff4d6d","#3fd98a","#4fa8ff","#ffc53d","#b06bff","#2fe0d0"][c],f=c%2?[[0,0],[.17,0],[.17,.06],[.05,.32],[.05,.46]]:[[0,0],[.09,0],[.09,.5]],d=new Y;d.add(W(new Ut(f.map(h=>new ae(...h)),24),Le("cristal","#e8f6ff")),H(W(new pe(c%2?.1:.08,c%2?.155:.08,.16,20),P(u,{e:u,ei:.8})),0,.09,0)),l.add(H(d,-1.3+c*.5,1,0))}t.add(H(l,s,0,o,a))}let r=bt.pantalla({texto:e.pantalla??"H\u2082O",color:"#0f3d4f"});return r.scale.setScalar(.8),t.add(H(r,0,1.1,-3)),{g:t,dentro:!0,luces:[[0,3.7,0]]}},nubes(n,e){let t=new Y,i=[],r=new Te;for(let o=0;o<5200;o++){let a=n()*7,l=34*n()**.62,c=(o%5?.16+n()*.3:.5+n()*.7)+l*.03,u=Math.cos(a)*l,f=Math.sin(a)*l-6,d=l<3?0:Math.max(0,Math.sin(u*.5+1)*Math.cos(f*.42))*Math.min(2.2,l*.09);i.push({p:[u,d-c*(o%5?.45:.72),f],s:[c*1.25,c*.8,c],c:r.setScalar(.86+n()*.14).clone()})}let s=yt(new Ht(1,3),P("#ffffff",{r:1}),i);return s.userData.adorno=!0,t.add(s),{g:t,pajaros:5}},castillo(n,e){let t=new Y,i=P("#6d7470",{r:.95}),r=P("#4a504e",{r:.95}),s=P("#ffffff",{mapa:gt("adoquin"),rep:[4,7],r:.55,relieve:2}),o=W(new Tt(14,26),s,0,0,1),a=W(new Tt(2.6,20),P("#2e6b45",{r:1}),0,.012,1.5);o.rotation.x=a.rotation.x=-Ye/2,t.add(o,a,H(z(14,11,.3,r,0),0,5.5,-8.2));for(let p of[-1,1]){t.add(H(z(.3,11,26,r,0),p*7,5.5,1));for(let x=0;x<5;x++){let m=-6.4+x*3.4;t.add(H(W(new pe(.42,.48,9,20),i),p*4.3,4.5,m),H(z(1.3,.5,1.3,i,.04),p*4.3,.25,m),H(z(1.2,.4,1.2,i,.04),p*4.3,7.6,m))}}let l=new OffscreenCanvas(384,768),c=l.getContext("2d"),u=["#1f8a4c","#2fbf6b","#0f5e38","#8fe3a4","#d8c65a","#176b52"];c.fillStyle="#0b1410",c.fillRect(0,0,384,768),c.beginPath(),c.moveTo(12,768),c.lineTo(12,230),c.quadraticCurveTo(30,70,192,10),c.quadraticCurveTo(354,70,372,230),c.lineTo(372,768),c.closePath(),c.clip();for(let p=0;p<14;p++)for(let x=0;x<7;x++){let m=x*56+p%2*28-28,g=p*56;c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(m+28,g),c.lineTo(m+56,g+28),c.lineTo(m+28,g+56),c.lineTo(m,g+28),c.closePath(),c.fill(),c.fillStyle=u[n()*u.length|0],c.beginPath(),c.moveTo(m+56,g+28),c.lineTo(m+84,g+56),c.lineTo(m+56,g+84),c.lineTo(m+28,g+56),c.closePath(),c.fill()}c.strokeStyle="#0b1410",c.lineWidth=5;for(let p=-14;p<21;p++)c.beginPath(),c.moveTo(p*56,0),c.lineTo(p*56+768,768),c.moveTo(p*56+768,0),c.lineTo(p*56,768),c.stroke();c.lineWidth=14,c.beginPath(),c.moveTo(192,0),c.lineTo(192,768),c.moveTo(0,300),c.lineTo(384,300),c.stroke();let f=new dn(l);f.colorSpace=Nt;let d=new qt({map:f,transparent:!0});for(let[p,x,m]of[[0,3.4,6.8],[-3.1,1.7,5],[3.1,1.7,5]])t.add(H(new We(new Tt(x,m),d),p,1.7+m/2,-8.02));for(let p=0;p<3;p++)t.add(H(z(5.4-p*.8,.2,3-p*.5,i,.02),0,.1+p*.2,-6));t.add(H(bt.trono({}),0,.6,-6.1));let h=[];for(let[p,x]of[[-2.7,-4.3],[2.7,-4.3],[-3.3,.4],[3.3,.4]]){let m=W(new dt(.13,.42,12),P("#ffb347",{e:"#ff8a2b",ei:3}),p,1.95,x);m.castShadow=!1,t.add(m,H(W(new pe(.26,.1,.22,16),Le("metal","#3a3d40")),p,1.68,x),H(W(new pe(.04,.06,1.6,10),Le("metal","#3a3d40")),p,.8,x)),h.push([p,2.1,x])}for(let[p,x,m]of[[-2.5,-5.2,"#8d1c17"],[2.5,-5.2,"#8d1c17"],[-3.5,-1.8,"#1f4d8c"],[3.5,-1.8,"#1f4d8c"]])t.add(H(Op(m,3.4),p,0,x));return t.add(H(oa(n),-3.2,0,-3.1,.75),H(oa(n),3.2,0,-3.1,-.75)),{g:t,dentro:!0,luces:[[0,4.6,1.5],...h.slice(0,2)],motas:"#d9f5de"}},cocina(n,e){let t=sa("baldosa","#f7dfb8","#d98a4a",n,e),i=P("#3f8f86",{r:.6}),r=P("#f5efe4",{r:.4});for(let a=0;a<6;a++)t.add(H(z(1.16,.9,.8,i,.02),-3+a*1.2,.45,-2.7),H(z(.4,.04,.05,Le("metal"),.01),-3+a*1.2,.72,-2.28)),(a<2||a>3)&&t.add(H(z(1.16,1,.5,i,.02),-3+a*1.2,2.9,-2.9));t.add(H(z(7.3,.1,.9,r,.02),0,.95,-2.68),H(Cf(e,1.9,1.4),0,2.6,-3.12));let s=bt.mesa({});t.add(H(s,2.3,0,-.9));for(let a=0;a<6;a++)t.add(H(W(new fe(.12,16,12),P(["#ff7a2f","#e0322b","#7ac23f"][a%3])),1.9+a%3*.24,.95,-1+(a/3|0)*.24));for(let[a,l]of[[-1.7,"#d9483b"],[-1,"#3f3f48"]])t.add(H(W(new pe(.24,.22,.28,28),P(l,{m:.5,r:.35})),a,1.14,-2.6));let o=Rf(e);return t.add(H(o,0,3.35,-.9)),{g:t,dentro:!0,luces:[[0,3.1,-.9]],cuelga:o,vapor:[-1.35,1.3,-2.6]}},luna(n){let e=new Y,t=W(new Tt(160,160,120,120),P("#c3c5ca",{mapa:gt("crateres"),rep:[9,9],r:1,relieve:5})),i=t.geometry.attributes.position;for(let a=0;a<i.count;a++){let l=i.getX(a),c=i.getY(a),u=Math.hypot(l,c);i.setZ(a,u<5?0:(Math.sin(l*.22)*Math.cos(c*.19)*1.5+Math.sin(l*.6+c*.4)*.3)*Math.min(1,(u-5)/14))}t.geometry.computeVertexNormals(),t.rotation.x=-Ye/2;let r=bt.planeta({});r.scale.setScalar(5.5),e.add(t,H(r,9,11,-46));for(let a=0;a<16;a++){let l=bt.roca({color:"#a3a5aa"},n);l.scale.setScalar(.3+n()*1.1),e.add(H(l,(n()-.5)*24,-.1,-2-n()*18,n()*6))}let s=bt["modulo-lunar"]({},n);s.scale.setScalar(.9),e.add(H(s,-3.6,0,-6,.5)),e.add(H(W(new pe(.025,.025,1.9,8),Le("metal")),2.3,.95,-2.8),H(z(.8,.5,.03,P("#c9342f",{r:.9}),.005),2.72,1.62,-2.8));let o=[];for(let a=0;a<14;a++)o.push({p:[1.2+a%2*.22+a*.04,.006,1-a*.45],s:[.13,.006,.27]});return e.add(yt(new mt(1,1,1),P("#7d7f85",{r:1}),o,!1)),{g:e,cielo:["#000004","#05070f"],estrellas:!0,dura:!0,gira:r}},espacio(n){let e=new Y,t=bt.planeta({});t.scale.setScalar(9),e.add(H(t,-7,-9,-30));let i=bt.luna({});i.scale.setScalar(1.6),e.add(H(i,9,8,-34));for(let r=0;r<26;r++){let s=bt.roca({color:"#8a7f78"},n);s.scale.setScalar(.15+n()*.6),s.userData.rueda=.2+n(),e.add(H(s,(n()-.5)*26,(n()-.3)*12,-5-n()*22))}return{g:e,cielo:["#02030b","#0a0f2c"],estrellas:!0,aire:!0,gira:t,dura:!0}},datos(n){let e=new Y;e.add(Gn(null,1,"#0a1022",160,{r:.3,m:.4}));let t=new ko(120,80,"#2fd6ff","#164a86");t.position.y=.01,t.material.transparent=!0,t.material.opacity=.7,e.add(t);let i=[],r=[];for(let s=0;s<170;s++){let o=n()*2*Ye,a=5+n()*26,l=Math.cos(o)*a,c=Math.sin(o)*a-5;if(c>-1&&Math.abs(l)<5)continue;let u=.6+n()*n()*7;i.push({p:[l,u/2,c],s:[.9+n(),u,.9+n()]}),r.push({p:[l,u+.03,c],s:[.8,.05,.8],c:["#28e0ff","#7a5cff","#ff4fb0"][n()*3|0]})}return e.add(yt(new mt(1,1,1),P("#152244",{r:.35,m:.5}),i),yt(new mt(1,1,1),new qt({color:"#ffffff",toneMapped:!1}),r,!1)),{g:e,cielo:["#050716","#1b1550"],niebla:1.4,motas:"#5fe6ff",paquetes:26,luces:[[-3,3,-2],[3,3,-4]],colorLuz:["#28e0ff","#ff4fb0"]}},estadio(n,e){let t=new Y,i=[],r=P("#f4f7f2",{r:1}),s=(h,p,x,m)=>{let g=z(h,.012,p,r,0);g.castShadow=!1,t.add(H(g,x,.012,m))};t.add(Gn("hierba",40,"#cfe8c4"));for(let h=0;h<16;h+=2){let p=W(new Tt(36,3.4),P("#8fd05f",{mapa:gt("hierba"),rep:[9,1],r:1}),0,.006,12-h*3.4);p.rotation.x=-Ye/2,p.castShadow=!1,t.add(p)}s(.12,46,-17,-15),s(.12,46,17,-15),s(34,.12,0,-37),s(34,.12,0,-12),s(.12,8,-8,-33),s(.12,8,8,-33),s(16,.12,0,-29);let o=W(new Xi(4.4,4.52,64),r,0,.014,-12);o.rotation.x=-Ye/2,o.castShadow=!1,t.add(o);let a=bt.porteria({});a.scale.setScalar(1.5),t.add(H(a,0,0,-37));let l=P("#5d6678",{r:1}),c=[],u=["#e0452f","#f0b429","#f4f6fa","#3b7dd9","#e8e2d2","#c23b5a","#2d3340"],f=(h,p,x,m)=>{let g=new Y;for(let b=0;b<9;b++)g.add(H(z(m,.8,1.3,l,0),0,1.3+b*.8,-b*1.3));t.add(H(g,h,0,p,x));let v=Math.cos(x),T=Math.sin(x);for(let b=0;b<9;b++)for(let S=-m/2+.4;S<m/2;S+=.75){if(n()<.1)continue;let _=-b*1.3+.1,y=S+n()*.2;c.push({p:[h+y*v+_*T,2.05+b*.8+n()*.12,p-y*T+_*v],r:[0,x,0],c:u[n()*u.length|0]})}};f(0,-42,0,46),f(-22,-15,Ye/2,48),f(22,-15,-Ye/2,48),t.add(yt(new zt(.24,.42,3,8),P("#ffffff",{r:1}),c,!1),yt(new fe(.17,8,6),P("#ffffff",{r:1}),c.map(h=>({...h,p:[h.p[0],h.p[1]+.55,h.p[2]],c:["#f2c9a0","#a86b43","#7a4a2c","#ffd9b8"][n()*4|0]})),!1));let d=["#2f6fd0","#e8663d","#22a06b","#f0b429"];for(let h=0;h<12;h++)t.add(H(z(3.6,.8,.12,P(d[h%4],{r:.5}),.02),-20.5+h*3.7,.42,-39.6));for(let[h,p]of[[-27,-46],[27,-46],[-29,2],[29,2]]){let x=new Y;x.add(H(z(.5,16,.5,P("#aab2bf",{m:.5,r:.4}),.02),0,8,0),H(z(4.6,2.4,.4,P("#39404d"),.03),0,16.6,0));for(let m=0;m<8;m++)x.add(H(z(.8,.8,.1,P("#ffffff",{e:"#fff6dc",ei:e.noche?4:1.2}),.02),-1.65+m%4*1.1,16.1+(m>>2),.26));x.rotation.y=Math.atan2(-h,-12-p),x.position.set(h,0,p),t.add(x)}return i.push([-5,6,3],[5,6,3],[0,7,-9]),{g:t,luces:i,nubes:null}},cancha(n,e){let t=new Y,i=P("#f4f1e8",{r:.6}),r=(_,y,M,R)=>{let A=z(_,.008,y,i,0);A.castShadow=!1,t.add(H(A,M,.012,R))},s=(_,y,M,R=0,A=2*Ye)=>{let w=W(new Xi(_-.04,_+.04,72,1,R,A),i,y,.014,M);w.rotation.x=-Ye/2,w.castShadow=!1,t.add(w)};t.add(Gn(null,1,"#191c28"));let o=["#c98f52","#bd834a","#d39a5c","#b77d45"],a=[];for(let _=-31;_<=31;_++)for(let y=-10.5+n()*1.6;y<12;y+=2.6)a.push({p:[_*.24,.002,y],s:[.232,.004,2.57],c:o[n()*o.length|0]});t.add(yt(new mt(1,1,1),P("#ffffff",{r:.28}),a,!1));let l=W(new Tt(3.6,4.6),P("#24408f",{r:.35}),0,.008,-6.2);l.rotation.x=-Ye/2,l.castShadow=!1,t.add(l),r(.08,4.6,-1.8,-6.2),r(.08,4.6,1.8,-6.2),r(3.68,.08,0,-3.9),r(15,.08,0,-8.5),r(.08,21,-7.4,1.8),r(.08,21,7.4,1.8),r(14.8,.08,0,5.2),s(1.8,0,-3.9),s(6,0,-8.2,Ye,Ye),s(1.8,0,5.2);let c=P("#2a3350",{m:.5,r:.4}),u=P("#ee5a1c",{r:.35}),f=P("#f4f4f4",{r:.9}),d=3.05,h=-7.2;t.add(H(z(.24,3.3,.24,c,.04),0,1.65,h-.85),H(z(.16,.16,.8,c,.03),0,3.3,h-.48),H(z(.5,1.1,.5,P("#1c3f94",{r:.7}),.08),0,.55,h-.85));let p=H(z(1.9,1.15,.05,new xn({color:"#dbeaff",roughness:.08,transparent:!0,opacity:.22,depthWrite:!1}),.01),0,d+.4,h-.08);p.castShadow=!1,t.add(p);for(let[_,y,M,R]of[[1.9,.07,0,.975],[1.9,.07,0,-.175],[.07,1.15,-.915,.4],[.07,1.15,.915,.4],[.66,.05,0,.5],[.66,.05,0,.06],[.05,.46,-.31,.28],[.05,.46,.31,.28]])t.add(H(z(_,y,.04,i,.008),M,d+R,h-.04));let x=W(new qe(.32,.028,10,48),u,0,d,h+.34);x.rotation.x=Ye/2,t.add(x,H(z(.14,.06,.12,u,.02),0,d-.01,h));let m=(_,y)=>{let M=y.clone().sub(_),R=W(new pe(.007,.007,M.length(),4),f);R.position.copy(_).add(y).multiplyScalar(.5),R.quaternion.setFromUnitVectors(new F(0,1,0),M.normalize()),t.add(R)};for(let _=0;_<12;_++)for(let y of[-1,1]){let M=R=>{let A=(_+y*R*.55)/12*2*Ye,w=.31-R*.055;return new F(Math.cos(A)*w,d-R*.22,h+.34+Math.sin(A)*w)};for(let R=0;R<2;R++)m(M(R),M(R+1))}let g=P("#252a3b",{r:1}),v=[],T=["#a9413a","#c99a3a","#c4cad8","#3f66a8","#a39684","#8a3d5c","#343a4e"],b=(_,y,M,R)=>{let A=Math.cos(M),w=Math.sin(M),I=new Y;for(let C=0;C<10;C++)I.add(H(z(R,.7,1.1,g,0),0,.35+C*.6,-C*1.05));t.add(H(I,_,0,y,M));for(let C=0;C<10;C++)for(let N=-R/2+.3;N<R/2;N+=.66){if(n()<.08)continue;let L=-C*1.05+.1,U=N+n()*.2;v.push({p:[_+U*A+L*w,.98+C*.6+n()*.1,y-U*w+L*A],r:[0,M,0],c:T[n()*T.length|0]})}};b(0,-12.6,0,28),b(-10,-1,Ye/2,22),b(10,-1,-Ye/2,22),t.add(yt(new zt(.21,.34,3,8),P("#ffffff",{r:1}),v,!1),yt(new fe(.15,8,6),P("#ffffff",{r:1}),v.map(_=>({..._,p:[_.p[0],_.p[1]+.46,_.p[2]],c:["#e8bd96","#a86b43","#7a4a2c","#f0cdae"][n()*4|0]})),!1));let S=["#1c3f94","#c9252c","#1f7a52","#d08a1e"];for(let _=0;_<8;_++)t.add(H(z(1.9,.6,.1,P(S[_%4],{r:.5}),.02),-7+_*2,.3,-11.4));for(let _=0;_<7;_++)t.add(H(z(.8,.25,.1,P("#ffffff",{e:"#fff1cf",ei:4}),.02),-7.2+_*2.4,7.8,-11));return{g:t,cielo:["#070912","#161b30"],luces:[[-3,5,2.5],[3,5,2],[0,5.5,-5]],colorLuz:["#ffe8c4","#fff4e0","#c4d6ff"],nubes:null}},senado(n,e){let t=new Y,i=[],r=P("#ded5c4",{r:.3}),s=P("#6e241f",{r:.28}),o=P("#18382b",{r:.28}),a=P("#b98b45",{r:.4}),l=Le("oro"),c=P("#3c1d0e",{r:.4}),u=P("#d9ccb6",{r:.6});t.add(Gn(null,1,"#cfc4b0",80,{r:.25}));let f=[[],[]];for(let T=-9;T<=9;T++)for(let b=-16;b<10;b++)T+b&1&&f[b%4?0:1].push({p:[T*.6,.004,b*.6],s:[.58,.008,.58]});t.add(yt(new mt(1,1,1),o,f[0],!1),yt(new mt(1,1,1),s,f[1],!1));let d=-9.4,h=(T,b,S,_,y,M,R)=>t.add(H(z(T,b,S,_,.02),y,M,R));h(20,8,.4,a,0,4,d-.3),h(20,1.4,.5,s,0,.7,d-.1);for(let[T,b,S]of[[1.45,.08,l],[1.6,.2,r],[4.9,.34,r],[5.14,.07,l],[5.3,.16,r]])h(20,b,.6,S,0,T,d);h(2.1,3.1,.2,P("#7d5f2f",{r:.4,m:.8}),0,3.2,d);for(let T=0;T<6;T++)for(let b=0;b<9;b++)t.add(H(W(new fe(.05,10,8),l),-.75+T*.3,1.95+b*.31,d+.12));for(let T of[-4.6,-2.7,2.7,4.6])h(1,1.7,.12,c,T,2.9,d-.02),t.add(H(W(new zn(.5,40),c),T,3.75,d+.05),H(W(new qe(.53,.06,10,40,Math.PI),r),T,3.75,d+.08)),h(.6,.14,.3,r,T,2.2,d+.12),t.add(H(W(new zt(.2,.14,6,16),r),T,2.55,d+.14),H(W(new fe(.17,20,16),r),T,2.98,d+.14));let p=(T,b,S,_)=>{t.add(H(W(new pe(.24,.28,_,24),S),T,_/2,b)),h(.8,.22,.8,r,T,.11,b),h(.78,.24,.78,r,T,_+.12,b),t.add(H(W(new pe(.3,.3,.1,24),l),T,_-.08,b))};for(let T of[-1.55,1.55])p(T,d+.45,s,4.6);for(let T of[-3.65,3.65])p(T,d+.45,o,4.6);for(let T of[-6.6,6.6])for(let b of[-7.6,-3.8,0])p(T,b,r,5.6);let x=[],m=[],g=[],v=[];for(let T of[-1,1])for(let b=0;b<4;b++){let S=T*(2.9+b*.78),_=.34+b*.42;h(.8,_,8.4,r,S+T*.12,_/2,-4.4),h(.52,.08,8.4,P("#8d1c17",{r:.7}),S,_+.04,-4.4),h(.04,.08,8.4,l,S-T*.29,_-.1,-4.4);for(let y=0;y<12;y++){if(n()<.08)continue;let M=-8.2+y*.66+n()*.12,R=_+.08;x.push({p:[S,R+.36,M],s:[1,1+n()*.12,1]},{p:[S-T*.22,R+.1,M],s:[1.1,.5,1]}),m.push({p:[S-T*.02,R+.84,M+(n()-.5)*.06],s:[.92,1.2,1]}),g.push({p:[S-T*.2,R+.42,M],s:[.05,.52,.08],r:[(n()-.5)*.9,0,0]}),v.push({p:[S-T*.02,R+.94,M],r:[Math.PI/2,0,0]})}}t.add(yt(new zt(.2,.3,6,14),P("#e6dfcf",{r:.9}),x,!1),yt(new fe(.12,20,16),u,m,!1),yt(new mt(1,1,1),P("#4c164e",{r:.8}),g,!1),yt(new qe(.115,.022,8,24),P("#3b7a22",{r:.6}),v,!1));for(let T of[-2.7,2.7])h(.6,1.6,.05,P("#8d1c17",{r:.7}),T,3.9,d+.42),h(.64,.09,.07,l,T,3.05,d+.42);return i.push([-3,4.2,2],[3,4.5,-4],[0,5,-7]),{g:t,cielo:["#1a120c","#2a1d12"],luces:i,colorLuz:["#ffd098","#ffb870","#ffc98a"],nubes:null,dentro:!0}},coliseo(n,e){let t=new Y,i=P("#e4cfa8",{r:.9,mapa:gt("ladrillo"),rep:[2,1],relieve:4}),r=P("#3a2a1c",{r:1}),s=P("#8d1c17",{r:.8}),o=Le("oro"),a=15,l=-3;t.add(Gn("arena",34,"#e8bd7e",90));let c=[];for(let b=0;b<260;b++){let S=(n()-.5)*18,_=5-n()*18;c.push({p:[S,.015,_],s:[.3+n(),.15,.3+n()],c:["#b98c54","#d7ae72","#a97d49"][n()*3|0]})}t.add(yt(new fe(.08,6,4),P("#ffffff",{r:1}),c,!1));let u=[],f=[],d=[],h=[],p=46;for(let b=0;b<3;b++){let S=a+b*1.5,_=1.8+b*1.9;for(let y=0;y<=p;y++){let M=-Math.PI*.72+y/p*Math.PI*1.44,R=Math.sin(M)*S,A=l-Math.cos(M)*S,w=S*Math.PI*1.44/p,I=z(w*1.04,.45,.9,i,0);t.add(H(I,R,_-.5,A,-M));let C=z(w*1.04,.12,.08,b?i:s,0);t.add(H(C,Math.sin(M)*(S-.5),_-.2,l-Math.cos(M)*(S-.5),-M)),d.push({p:[Math.sin(M)*(S+.5),_+.45,l-Math.cos(M)*(S+.5)],s:[w*.6,1.3,.1],r:[0,-M,0]}),h.push({p:[Math.sin(M+w/S/2)*(S+.35),_+.4,l-Math.cos(M+w/S/2)*(S+.35)],s:[.22,1.6,.22],r:[0,-M,0]});for(let N=-1;N<=1;N++){if(n()<.12)continue;let L=M+N*w/S/3.1,U=[Math.sin(L)*(S-.1),_+.02+n()*.08,l-Math.cos(L)*(S-.1)];u.push({p:U,c:["#e6dfcf","#d8cdb6","#a9413a","#3f66a8","#c99a3a","#e6dfcf"][n()*6|0]}),f.push({p:[U[0],U[1]+.46,U[2]]})}}}t.add(yt(new mt(1,1,1),r,d,!1),yt(new mt(1,1,1),i,h,!1),yt(new zt(.2,.3,4,8),P("#ffffff",{r:1}),u,!1),yt(new fe(.14,10,8),P("#d9ccb6",{r:.7}),f,!1));for(let b=0;b<=p;b++){let S=-Math.PI*.72+b/p*Math.PI*1.44,_=z(a*Math.PI*1.44/p*1.04,1.2,.5,i,0);t.add(H(_,Math.sin(S)*(a-.8),.6,l-Math.cos(S)*(a-.8),-S));let y=z(.9,.05,2.6,b%2?s:P("#e6dfcf",{r:.9}),0);y.rotation.x=.25;let M=new Y;M.add(y),t.add(H(M,Math.sin(S)*(a+3.4),7.6,l-Math.cos(S)*(a+3.4),-S))}let x=l-a+1.1;t.add(H(z(3.6,1.5,1,s,.03),0,.95,x),H(z(3.8,.16,1.1,o,.03),0,1.76,x),H(z(3.6,.16,1.3,P("#4c164e",{r:.8}),.03),0,3.8,x));for(let b of[-1.7,1.7])t.add(H(W(new pe(.1,.1,2.1,16),o),b,2.8,x+.4));let m=Le("metal","#37302a");for(let b of[-.46,.46]){let S=new Y;S.add(H(z(2.5,2.9,.3,r,0),0,1.45,0));for(let _=0;_<7;_++)S.add(H(z(.08,2.75,.08,m,.01),-.96+_*.32,1.38,.22));for(let _ of[.8,1.75])S.add(H(z(2.2,.08,.08,m,.01),0,_,.24));for(let _ of[-1,1])S.add(H(z(.42,3.2,.6,i,.03),_*1.46,1.6,.1));S.add(H(z(3.5,.45,.7,i,.03),0,3.25,.1),H(W(new fe(.22,18,12),o),0,3.25,.5)),t.add(H(S,Math.sin(b)*(a-1.7),0,l-Math.cos(b)*(a-1.7),-b))}for(let[b,S,_]of[[-4.4,-6.5,"#8d1c17"],[4.4,-6.5,"#8d1c17"],[-2.6,-10.5,"#4c164e"],[2.6,-10.5,"#4c164e"]])t.add(H(Op(_),b,0,S));for(let[b,S]of[[-3.1,-4.2],[3.1,-4.2],[-6.2,-9],[6.2,-9]])t.add(H(Jy(),b,0,S));t.add(H(oa(n),-4.9,0,-3.6,.5),H(oa(n),5.3,0,-4.8,-.55));let g=W(new pe(.34,.34,.07,28),P("#1f4d8c",{r:.6}),2.5,.09,-2.1);g.rotation.set(.12,0,.16),t.add(g,H(W(new fe(.08,12,10),o),2.5,.14,-2.1));let v=new Y;v.add(H(z(.08,.8,.02,Le("metal","#dfe5ea"),.005),0,.4,0),H(z(.3,.07,.07,o,.01),0,.8,0),H(z(.07,.24,.07,P("#5a3418"),.01),0,.95,0)),v.rotation.z=.22,t.add(H(v,-2.5,-.08,-2.4));for(let[b,S,_]of[[-6.8,-5.5,1],[6.9,-6.8,.8]]){let y=new Y;y.add(H(W(new pe(.42,.46,1.9*_,16),i),0,.95*_,0),H(z(1.1,.3,1.1,i,.03),0,.15,0)),t.add(H(y,b,0,S))}let T=dr(n,6);return t.add(T),{g:t,luces:[],nubes:T,motas:"#ffe2ae"}},ring(n,e){let t=new Y,i=4.3,r=P("#dfe6ee",{r:.95}),s=P("#1c3f94",{r:.7}),o=P("#c9252c",{r:.7}),a=P("#f3f5f8",{r:.6}),l=P("#10131d",{r:1});t.add(H(z(i*2+.5,.1,i*2+.5,r,.02),0,-.05,0),H(z(i*2+.5,1.1,i*2+.5,s,.02),0,-.66,0));let c=Gn(null,1,"#1a1f30");c.position.y=-1.2,t.add(c);let u=(x,m,g)=>{let v=W(x,P(m,{r:1}),0,g,0);v.rotation.x=-Ye/2,v.castShadow=!1,t.add(v)};u(new zn(1.95,64),"#c9d6ea",.004),u(new Xi(1.95,2.07,64),"#c9252c",.006),u(new Xi(2.2,2.26,64),"#1c3f94",.006);for(let[x,m,g]of[[-i,-i,o],[i,-i,s],[-i,i,a],[i,i,a]])t.add(H(W(new pe(.07,.07,1.75,16),P("#3a4150",{m:.6,r:.35})),x,.85,m),H(z(.24,1.15,.24,g,.06),x*.975,.82,m*.975));for(let[x,m]of[.45,.8,1.15,1.5].entries())for(let[g,v,T]of[[0,-i,0],[-i,0,Ye/2],[i,0,Ye/2]]){let b=W(new pe(.028,.028,i*2,10),[o,a,s,a][x]);b.rotation.set(0,T,Ye/2,"YXZ"),b.position.set(g,m,v),t.add(b)}let f=[],d=["#8a3a35","#b98a35","#aab0c0","#3b5d99","#8f8674","#7c3550","#262b3a"],h=(x,m,g,v)=>{let T=Math.cos(g),b=Math.sin(g),S=new Y;for(let _=0;_<11;_++)S.add(H(z(v,.75,1.1,l,0),0,-1+_*.62,-_*1.05));t.add(H(S,x,0,m,g));for(let _=0;_<11;_++)for(let y=-v/2;y<v/2;y+=.62){if(n()<.06)continue;let M=-_*1.05,R=y+n()*.2;f.push({p:[x+R*T+M*b,-.28+_*.62+n()*.12,m-R*b+M*T],r:[0,g,0],c:d[n()*d.length|0]})}};h(0,-7.6,0,30),h(-8.4,0,Ye/2,26),h(8.4,0,-Ye/2,26),t.add(yt(new zt(.22,.4,3,8),P("#ffffff",{r:1}),f,!1),yt(new fe(.155,8,6),P("#ffffff",{r:1}),f.map(x=>({...x,p:[x.p[0],x.p[1]+.5,x.p[2]],c:["#c79a74","#8a5736","#5f3a22","#d6b08e"][n()*4|0]})),!1));let p=W(new Tt(14,1),P("#ffffff",{r:.8,mapa:lr(e.pantalla??"\u2605  BOX  \u2605  BOX  \u2605",{fondo:"#141d3d",letra:"#ffd34d",w:1400})}),0,4.1,-11.6);p.castShadow=!1,t.add(p);for(let x=0;x<6;x++){let m=new Y;m.add(z(.9,.5,.3,l,.04),H(z(.75,.36,.06,P("#ffffff",{e:"#fff1cf",ei:4}),.02),0,0,.17)),m.rotation.x=.6,m.position.set(-6.2+x*2.5,7.4,-7.5),t.add(m)}return{g:t,cielo:["#04050c","#10142a"],luces:[[-2.6,4.6,3.2],[2.8,4.8,2.6],[0,5.2,-3]],colorLuz:["#ffe2b0","#fff0d8","#9fc0ff"],nubes:null}},estudio(n,e){let t=new Y,i=new Te(e.color??["#2b3a67","#5b2a6e","#0f5a5a","#8a3b2a"][e.semilla%4]),r=[];for(let f=0;f<=20;f++){let d=f/20*Ye/2;r.push([Math.sin(d)*5,5-Math.cos(d)*5])}new $t().moveTo(14,0);let o=new Bt,a=[],l=[],c=[[22,0],[0,0],...r.map(([f,d])=>[-f-3,d]),[-8,30]];c.forEach(([f,d])=>a.push(-40,d,f,40,d,f));for(let f=0;f<c.length-1;f++)l.push(f*2,f*2+1,f*2+2,f*2+1,f*2+3,f*2+2);o.setAttribute("position",new Ke(a,3)),o.setIndex(l),o.computeVertexNormals();let u=W(o,P(i,{r:1,dos:!0}));return u.castShadow=!1,t.add(u),{g:t,cielo:["#"+i.clone().multiplyScalar(.5).getHexString(),"#"+i.getHexString()],estudio:!0}}},Bp=(n,e,t)=>Qy[n](e,t);var fs=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),to="Montserrat, sans-serif",no="#ffd23f",Pf=(n,e)=>{let[t,i]=n.toFixed(e).split(".");return t.replace(/\B(?=(\d{3})+(?!\d))/g,".")+(i?","+i:"")};function Gp(n,e,t,i,r,s,o,a){let l=Math.min(e,t)/1080,c=h=>{let p=h.clone().project(a);return p.z<1&&Math.abs(p.x)<1.15&&Math.abs(p.y)<1.15?[(p.x*.5+.5)*e,(.5-p.y*.5)*t]:null},u=[];n.save(),n.textBaseline="middle",n.lineJoin="round";for(let h of o.cosas){for(let p of h.g.marcas??[])u.push({...p,de:p.de(r),hasta:p.hasta?.(r)??r+1,radio:p.foco&&p.foco*h.o.tam});h.o.etiqueta&&u.push({texto:h.o.etiqueta,de:(h.o.cuando??.08+h.i*.16)+.25,hasta:r+1,encima:1,en:()=>h.w.position.clone().add(new F(0,h.alto*1.04,0))})}for(let h of u){if(!h.radio||i<h.de||i>h.de+h.dura)continue;let p=h.en(),x=c(p);if(!x)continue;let m=new F().setFromMatrixColumn(a.matrixWorld,0),g=c(p.clone().addScaledVector(m,h.radio))??x,v=Math.max(30*l,Math.abs(g[0]-x[0])),T=(i-h.de)/h.dura;n.globalAlpha=fs((1-T)*2),n.strokeStyle=no,n.lineWidth=6*l,n.beginPath(),n.arc(...x,v*(1.7-.7*(1-(1-T)**4)),0,7),n.stroke()}let f=[],d=(e<t?40:34)*l;for(let h of u){if(!h.texto||i<h.de||i>h.hasta)continue;let p=h.en(),x=c(p);if(!x)continue;let m=fs((i-h.de)/.22),g=1-(1-m)**3;n.font=`800 ${d}px ${to}`;let v=n.measureText(h.texto).width+d*1.1,T=d*1.6,b=x[0],S=x[1]-(h.encima?d*1.6:0);if(h.lado){let _=new F().setFromMatrixColumn(a.matrixWorld,0);b=(c(p.clone().addScaledVector(_,h.lado*h.aparte))??x)[0]+h.lado*(v/2+34*l)}b=fs(b,v/2+26*l,e-v/2-26*l);for(let _=0;_<6;_++){let y=f.find(M=>Math.abs(M[0]-b)<(M[2]+v)/2+8*l&&Math.abs(M[1]-S)<T+6*l);if(!y)break;S=y[1]-T-10*l}f.push([b,S,v]),n.globalAlpha=fs(m*1.6),(h.lado||h.encima)&&(n.strokeStyle="#fff",n.lineWidth=4*l,n.beginPath(),n.moveTo(...x),n.lineTo(x[0]+(b-x[0])*g,x[1]+(S-x[1])*g),n.stroke(),n.fillStyle=no,n.beginPath(),n.arc(...x,8*l,0,7),n.fill()),n.save(),n.translate(b,e<t&&S>t*.67&&S<t*.79?t*.8:S),n.scale(.7+.3*g,.7+.3*g),n.fillStyle="rgba(13,16,28,.9)",n.beginPath(),n.roundRect(-v/2,-T/2,v,T,T*.28),n.fill(),n.strokeStyle=no,n.lineWidth=3*l,n.stroke(),n.fillStyle="#fff",n.textAlign="center",n.fillText(h.texto,0,d*.06),n.restore()}if(n.globalAlpha=1,s.progreso){let[h,p]=s.progreso,x=e*.08,m=e*.84,g=t*(e<t?.052:.035),v=10*l;n.fillStyle="rgba(255,255,255,.3)",n.beginPath(),n.roundRect(x,g,m,v,v/2),n.fill(),n.fillStyle=no,n.beginPath(),n.roundRect(x,g,Math.max(v,m*(h+(p-h)*fs(i/r))),v,v/2),n.fill()}if(s.contador?.suya){let{de:h,a:p,unidad:x}=s.contador,m=fs(i/r/.8),g=h+(p-h)*(1-(1-m)**2),v=(e<t?120:92)*l,T=t*(e<t?.098:.09),b=Pf(g,s.contador.dec??0),S=Pf(p,s.contador.dec??0);n.textAlign="left",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=20*l,n.font=`800 ${v}px ${to}`;let _=n.measureText(S).width,y=x?16*l:0;n.font=`800 ${v*.5}px ${to}`;let M=e/2-(_+y+(x?n.measureText(x).width:0))/2;x&&(n.fillStyle=no,n.fillText(x,M+_+y,T+v*.14)),n.textAlign="right",n.font=`800 ${v}px ${to}`,n.fillStyle="#fff",n.fillText(b,M+_,T)}else if(s.contador){let{de:h,a:p,unidad:x}=s.contador,m=h+(p-h)*fs(i/r),g=(e<t?78:64)*l,v=t*(e<t?.092:.085);n.textAlign="right",n.shadowColor="rgba(0,0,0,.65)",n.shadowBlur=18*l;let T=e*.92;x&&(n.font=`800 ${g*.5}px ${to}`,n.fillStyle=no,n.fillText(x,T,v+g*.14),T-=n.measureText(x).width+10*l),n.font=`800 ${g}px ${to}`,n.fillStyle="#fff",n.fillText(Pf(m,s.contador.dec??0),T,v)}n.restore()}var kp=Math.PI,Vp={campo:"#3f8f35",bosque:"#2c6b3a",pueblo:"#4a8f3c",playa:"#3a9a58",ciudad:"#3c7d45",habitacion:"#3f8a4c",oficina:"#3f8a4c",submarino:"#1f8f72"},Hp={desierto:"#b9793f",luna:"#8d9097",montana:"#7f8ea3"},ev=(n,e)=>{let t=new $t;t.moveTo(0,0),t.quadraticCurveTo(e,n*.45,0,n),t.quadraticCurveTo(-e,n*.45,0,0);let i=new xi(t,10),r=i.attributes.position;for(let s=0;s<r.count;s++)r.setZ(s,.35*r.getY(s)**2/n-Math.abs(r.getX(s))*.4);return i.computeVertexNormals(),i};function Wp(n){if(n.encima||n.gris||n.dibujo==="barrio"&&!["campo","bosque"].includes(n.lugar)||n.semilla%3===2)return null;let e=sn("cerca"+n.lugar+n.semilla),t=new Y,i=[],r=n.semilla%2?1:-1,s=(a,l,c=1)=>{let u=new Y;return u.userData.en=[a,l,c],t.add(u),i.push(u),u};if(Vp[n.lugar])for(let a of[r,-r]){let l=s(a*1.02,-1.06,a===r?1:.7),c=7;for(let u=0;u<c;u++){let f=new Te(Vp[n.lugar]).multiplyScalar(.6+.5*e()),d=W(ev(.5+.35*e(),.1+.05*e()),P(f,{dos:!0,r:.7}));d.rotation.set(-.2+.5*e(),.6*(e()-.5),(u/(c-1)-.5)*2.1+a*.25),l.add(d)}}else if(Hp[n.lugar])for(let a of[r,-r]){let l=s(a*1.05,-1.1,a===r?1:.6);for(let c=0;c<3;c++){let u=W(new qr(.2+.13*e(),0),P(new Te(Hp[n.lugar]).multiplyScalar(.6+.3*e()),{r:1,plano:!0}),(c-1)*.22,.04*c,-.1*c);u.rotation.set(e()*3,e()*3,e()*3),l.add(u)}}else if(n.lugar==="estadio"||n.lugar==="cancha")for(let a of[-1,1]){let l=s(a*.82,-1.12),c=P(["#7a1f2b","#1f3a7a"][a>0?1:0]),u=P(["#8a5a3c","#d9a077"][a>0?1:0]),f=W(new zt(.2,.2,6,16),c,0,-.1,0);f.scale.set(1.25,1,.8),l.add(f,W(new fe(.13,20,16),u,0,.24,0),W(new fe(.137,20,16,0,7,0,1.7),P("#2a1c16"),0,.255,.005))}else if(n.lugar==="ring"){let a=s(0,-.9),l=W(new pe(.045,.045,6,16),P("#c5252f",{r:.5}));l.rotation.z=kp/2+r*.035,a.add(l)}else return null;t.traverse(a=>{a.castShadow=a.receiveShadow=!1,a.frustumCulled=!1,a.userData.hecho=!0});let o=new F;return{g:t,pon(a,l){let u=Math.tan(a.fov*kp/360)*.8,f=u*a.aspect;a.updateMatrixWorld(),t.position.copy(a.position),t.quaternion.copy(a.quaternion),i.forEach((d,h)=>{let[p,x,m]=d.userData.en;o.set(p*f,x*u,-.8),d.position.copy(o),d.scale.setScalar(m*u*.95),d.rotation.z=.035*Math.sin(l*1.1+h*2)})}}}var Xp=[["Modelado","Las formas, sin nada m\xE1s"],["Color","Un color liso en cada pieza"],["Texturas","Piedra, arena y madera"],["Materiales","Metal, brillo y relieve"],["Luz","Sombras, fuego y niebla"],["Vida","La gente entra en escena"],["Ambiente","Polvo, humo y clima"],["Acabado","Resplandor y desenfoque"]],qp="Montserrat, sans-serif";function Yp(n,e){let t=n.sc,i=n.cu.material.uniforms;if(e<8){let s=new pn({color:"#b9bbbf",roughness:1,flatShading:!0}),o=new Map,a=l=>{if(e>=5||!l?.isMeshStandardMaterial)return l;if(!o.has(l)){let c=l.clone();c.onBeforeCompile=l.onBeforeCompile,e<3&&(c.map=null,c.flatShading=!0),e<4&&(c.bumpMap=null,c.roughness=1,c.metalness=0,c.emissive.set("#000000")),o.set(l,c)}return o.get(l)};t.traverse(l=>{if(!(l===n.cu||!l.isMesh))if(e===1){if([l.material].flat().some(c=>c.transparent)){l.visible=!1;return}l.material=s,l.isInstancedMesh&&(l.instanceColor=null)}else l.material=Array.isArray(l.material)?l.material.map(a):a(l.material)})}if(e===1&&(i.a.value.set("#d5d8dd"),i.b.value.set("#eceef0")),e<5){i.k.value=i.q.value=0,t.fog=null,t.environmentIntensity=.15;let s=[];t.traverse(o=>{o.isPointLight&&s.push(o),o.isDirectionalLight&&(o.castShadow=!1,o.color.set("#ffffff"),o.intensity=o===n.sol?1.1:.25),o.isHemisphereLight&&(o.color.set("#ffffff"),o.groundColor.set("#a8a8a8"),o.intensity=1.7)}),s.forEach(o=>{o.visible=!1})}let r=n.st;if(e<5&&r.faroles&&(r.faroles.visible=!1),e<6&&r.trafico&&(r.trafico.visible=!1),e<7&&r.ambiente&&(r.ambiente.visible=!1),e>1&&e<5&&r.dia&&(i.a.value.set(r.dia[0]),i.b.value.set(r.dia[1])),e<6){for(let s of[...n.gente,...n.vecinos??[]])s.w.visible=!1;for(let s of n.st.coches??[])s.visible=!1}if(e<7)for(let s of n.e)s.o.visible=!1}var io=(n,e,t,i,r,s,o)=>{n.fillStyle=o,n.beginPath(),n.roundRect(e,t,i,r,s),n.fill()},Ni=(n,e,t,i,r,s,o)=>{n.font=`${s} ${r}px ${qp}`,n.fillStyle=o,n.fillText(e,t,i)};function Zp(n,e,t,i,r,s=Xp,o){let a=Math.min(e,t)/1080,l=1-(1-Math.min(1,r/.3))**3,[c,u]=s[i-1];n.save(),n.textAlign="center",n.textBaseline="middle";let f=30*a,d=f*7+34*a,h=t*(e<t?.14:.08);io(n,e/2-d/2-24*a,h-24*a,d+48*a,48*a,24*a,"rgba(15,18,28,.6)");for(let x=0,m=e/2-d/2;x<8;x++){let g=x===i-1?40*a:10*a;io(n,m,h-5*a,g,10*a,5*a,x<i?"#fff":"rgba(255,255,255,.4)"),m+=g+(f-10*a)}n.globalAlpha=l,n.translate(e/2,t*(o||(e<t?.6:.74))+(1-l)*30*a),n.font=`800 ${76*a}px ${qp}`;let p=Math.max(n.measureText(c).width,600*a)+90*a;io(n,-p/2,-105*a,p,210*a,40*a,"rgba(255,255,255,.82)"),Ni(n,`Paso ${i} de 8`,0,-66*a,28*a,600,"#5a6070"),Ni(n,c,0,-4*a,76*a,800,"#14171f"),Ni(n,u,0,64*a,32*a,600,"#3a404e"),n.restore()}function Ic(n,e,t,i,r,s){let o=Math.min(e,t)/1080,a=e*(s?.5:.5+.34*Math.sin(r*1.7)),l=t*.6;n.save(),n.drawImage(i,0,0,a,t,0,0,a,t),n.fillStyle="#fff",n.fillRect(a-3*o,0,6*o,t),n.beginPath(),n.arc(a,t*.48,34*o,0,7),n.fill(),n.textBaseline="middle",n.textAlign="center",Ni(n,"\u2039 \u203A",a,t*.48,40*o,800,"#14171f"),n.shadowColor="rgba(0,0,0,.75)",n.shadowBlur=24*o,s||(Ni(n,"De esto",e*.26,l,72*o,800,"#fff"),Ni(n,"a esto",e*.76,l,72*o,800,"#ffd23f")),n.restore()}function $p(n,e,t){let i=Math.min(e,t)/1080,r=t*.12;n.save(),n.textAlign="center",n.textBaseline="middle",io(n,e/2-260*i,r-40*i,520*i,80*i,40*i,"rgba(15,18,28,.72)"),Ni(n,"Claude  +  Clipper",e/2,r,40*i,800,"#fff"),io(n,e/2-220*i,r+56*i,440*i,56*i,28*i,"rgba(15,18,28,.55)"),Ni(n,"Todo dibujado por c\xF3digo",e/2,r+84*i,28*i,600,"#fff"),n.restore()}function Jp(n,e,t,i=Xp,r){let s=Math.min(e,t)/1080,o=1-(1-Math.min(1,r/.35))**3;n.save(),n.globalAlpha=o,n.textAlign="center",n.textBaseline="middle",n.shadowColor="rgba(0,0,0,.8)",n.shadowBlur=24*s,Ni(n,"\xBFQu\xE9 paso lo ha",e/2,t*.17,76*s,800,"#fff"),Ni(n,"cambiado m\xE1s?",e/2,t*.17+90*s,76*s,800,"#fff"),n.shadowBlur=0,i.forEach(([a],l)=>{let c=e*(l<4?.27:.73),u=t*.58+l%4*88*s,f=e*.41;io(n,c-f/2,u-36*s,f,72*s,36*s,"rgba(255,255,255,.85)"),Ni(n,`${l+1}  ${a}`,c,u,31*s,800,"#14171f")}),n.restore()}var ui=Math.sin,ro=Math.cos,pr=Math.PI,Qp=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Ui=n=>1-(1-Qp(n))**3,ci=n=>{let e=ui(n*127.1)*43758.5453;return e-Math.floor(e)},jp={golpe:[.06,.4,.34],radiografia:[.1,1.2,.1],ko:[.1,.85,.38],cristal:[.05,.25,.4]},Kp={golpe:.2,radiografia:.34,ko:.1,cristal:0};function em(n){let e=n.pasa.filter(s=>jp[s.que]).sort((s,o)=>s.cuando-o.cuando).map(s=>({...s})),t=n.quien,i=t.map((s,o)=>o).filter(s=>t[s].hace==="boxea");e.forEach((s,o)=>{let a=s.a?t.findIndex(h=>h.nombre===s.a):-1;s.v=s.que==="cristal"?-1:a>=0?a:i.length?i.at(-1):t.length-1,s.de=s.que==="cristal"?i[0]??(t.length?0:-1):i.find(h=>h!==s.v)??-1;let l=(e[o+1]?.cuando??1e9)-s.cuando,c=s.cuando-(e[o-1]?.cuando??-1e9),[u,f,d]=jp[s.que];s.h=Math.min(u,l*.15),s.l=l<.7?0:Math.min(f,l-.3),s.k=d,s.fuerte=c>.4});let r=s=>e.reduce((o,a)=>{let l=s-a.cuando;return l<=0?o:o-Math.min(l,a.h)-(1-a.k)*Qp(l-a.h,0,a.l)},s);for(let s of e)s.c=r(s.cuando);return{L:e,tm:r}}function tm(n,e,{p:t,a:i},r,s,o){for(let a of n.L){let l=e-a.cuando,c=r(a);if(a.que==="cristal"){let u=s(a),f=Ui((l+.3)/.3)*(1-Ui((l-1)/.3));if(u&&f>0&&(t.lerp(u,f),i.lerp(c,f)),l>0){let d=.3*Math.exp(-l*5);i.y+=d*1.6,t.z+=d*.4}}else{let u=a.que==="radiografia"?Kp.radiografia*Ui((l+.16)/.16)*(1-Ui((l-a.h-a.l)/.35)):l>0?Kp[a.que]*(a.fuerte?1:.5)*Math.exp(-l*2.4):-.05*Ui((l+.2)/.2);u&&(t.lerp(c,u),i.lerp(c,Math.max(0,u)*1.1))}if(a.que==="ko"&&l>.35){let u=o(a).sub(i).multiplyScalar(.6*Ui((l-.35)/1.1));i.add(u),t.add(u.setY(u.y*.3))}if(l>0&&l<.7){let u=(a.fuerte?.13:.07)*Math.exp(-l*8);t.x+=u*ui(l*97),t.y+=u*ui(l*121+1),i.x+=u*.8*ui(l*88+2),i.y+=u*.8*ui(l*109)}}}function nm(n,e){let t=0,i=0;for(let r of n.L){let s=e-r.cuando;r.fuerte&&s>=0&&s<.085&&(t=s<.04?2:1),r.que==="radiografia"&&(i=Math.max(i,Ui((s+.05)/.05)*(1-Ui((s-r.h-r.l)/.15))))}return{impacto:t,rayos:i}}function im(n,e){let t=y=>{let M=new qt({color:y,depthWrite:!1,transparent:!0,toneMapped:!1});return M.onBeforeCompile=R=>{R.vertexShader=R.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
vec4 ce=vec4(mvPosition.xyz*(1.-.24/length(mvPosition.xyz)),1.);ce=projectionMatrix*ce;gl_Position.z=ce.z/ce.w*gl_Position.w;`)},M.customProgramCacheKey=()=>"hueso",M},i=t("#f3fbff"),r=t("#0d3f9e"),s=[],o=(y,M,R,A,w,I,C=i,N=6)=>{let L=new We(M,C);return L.position.set(R,A,w),I&&L.scale.set(...I),L.renderOrder=N,L.visible=!1,L.userData.hecho=L.userData.adorno=L.userData.hueso=!0,y.add(L),s.push(L),L},[a,l,c]=e?.cab??[.27,.27,.25],u=e?l*.96:.28,f=e?.hy??.6,d=e?.sb??.44,h=e?.sp??.17,p=e?.brazo??[.33,.31,.1,.1],x=e?.pierna??[.37,.32,.12,.12],m=new fe(1,20,14),g=Math.min(.034,p[3]*.75);o(n.cab,m,0,u+l*.14,-c*.08,[a*.84,l*.78,c*.86]),o(n.cab,new mt(1,1,1),0,u-l*.58,c*.22,[a*.92,l*.42,c*.8]);for(let y of[-1,1])o(n.cab,m,y*a*.36,u+l*.06,c*.62,[a*.23,l*.19,c*.2],r,7);o(n.cab,m,0,u-l*.2,c*.72,[a*.1,l*.13,c*.1],r,7);for(let y=-2;y<=2;y++)o(n.cab,new mt(1,1,1),y*a*.16,u-l*.52,c*.64,[a*.03,l*.22,c*.06],r,7);let v=8;for(let y=0;y<v;y++)o(n.tr,new pe(.03,.034,f/v*.72,10),0,f*(y+.5)/v,-.03);let T=[];for(let y=0;y<6;y++){let M=d*(.5+.22*ui((y+1)/6*pr)),R=o(n.tr,new qe(M,.0125,6,26,pr*1.82),0,f*(.42+y*.085),.005,[1,.62,1]);R.rotation.set(pr/2+.18,0,pr*.59),T.push(R)}let b=(y,M,R,A=0,w=g)=>{o(y,new zt(w*.62,M*.78,4,10),A,R-M/2,0);for(let I of[0,-M])o(y,m,A,R+I*.92-M*.04,0,[w*1.05,w*.95,w*1.05])};for(let y of[-1,1]){let M=o(n.tr,new zt(.016,d*.8,4,8),y*d*.5,f+.01,.04);M.rotation.z=pr/2+y*.12;let R=o(n.cad,new qe(h*.62,.026,8,20),y*h*.62,.02,0,[1,.85,1]);R.rotation.y=y*.5}n.bra.forEach(y=>{b(y,p[0],0,0,g*1.1),b(y.b,p[1],0,-g*.5,g*.72),b(y.b,p[1],0,g*.6,g*.72),o(y.b,m,0,-p[1]-.05,0,[g*1.7,g*2.1,g*1.3])}),n.pie.forEach(y=>{b(y,x[0],0,0,g*1.45),b(y.b,x[1],0,-g*.3,g*1.15),o(y.b,m,0,-x[1]-.03,.06,[g*1.4,g,g*3.2])});let S=t("#ff3a2f"),_={cabeza:s.slice(0,2),cuerpo:T.slice(0,4)};return(y,M,R)=>{for(let A of s)A.visible=y;for(let[A,w]of Object.entries(_))for(let I of w)I.material=y&&A===M?S:i;S.color.set("#ff3a2f").lerp(new Te("#ffffff"),.35+.35*ui(R*16))}}function rm(n,e,t,i,r,s,o){let a=Math.min(e,t*.7);for(let l of r.L){let c=i-l.cuando;if(c<0||c>1.6)continue;let u=s(l);if(!u)continue;let f=u[0]*e,d=u[1]*t,h=Math.round(l.cuando*100)+3,p=l.fuerte?1:.6;if(n.save(),n.lineJoin=n.lineCap="round",c<.24){let x=1-c/.24;n.fillStyle=`rgba(255,255,255,${.5*x*p})`,n.beginPath();let m=34,g=Math.floor(i*24);for(let v=0;v<m;v++){let T=v/m*2*pr+ci(h+v+g)*.16,b=.008+.03*ci(v*3+g),S=a*(.3+.3*ci(v*7+g));n.moveTo(f+ro(T)*S,d+ui(T)*S),n.lineTo(f+ro(T-b)*(e+t),d+ui(T-b)*(e+t)),n.lineTo(f+ro(T+b)*(e+t),d+ui(T+b)*(e+t))}n.fill()}if(l.fuerte&&c>.08&&c<.2&&(n.fillStyle=`rgba(255,250,238,${.5*(1-(c-.08)/.12)})`,n.fillRect(0,0,e,t)),c<.42){let x=a*(.05+.3*Ui(c/.42)),m=1-c/.42;n.strokeStyle=`rgba(255,255,255,${m})`,n.lineWidth=a*.014*m+1,n.beginPath(),n.arc(f,d,x,0,7),n.stroke()}if(c<.62)for(let x=0;x<13;x++){let m=-pr*ci(h+x*5)*1.1+.15,g=a*(.35+.75*ci(h+x*9)),v=f+ro(m)*g*c,T=d+ui(m)*g*c+a*1.3*c*c,b=a*(.004+.009*ci(x+h))*(1-c/.62);n.fillStyle=o?"#fff":"#d9f1ff",n.beginPath(),n.arc(v,T,Math.max(.1,b),0,7),n.fill()}if(c<.3&&l.que!=="cristal"){let x=a*(l.fuerte?.15:.1)*(c<.05?.6+8*c:1-.7*Ui((c-.05)/.25)),m=(g,v=11)=>{n.beginPath();for(let T=0;T<v*2;T++){let b=T/v*pr+h+c*2,S=x*g*(T%2?.42:.8+.35*ci(h+T));n[T?"lineTo":"moveTo"](f+ro(b)*S,d+ui(b)*S)}n.closePath()};m(1),n.lineWidth=a*.012,n.strokeStyle="#1c0f08",n.stroke(),n.fillStyle=o?"#fff":"#ffb800",n.fill(),m(.72),n.fillStyle=o?"#fff":"#fff27a",n.fill(),m(.4),n.fillStyle="#fff",n.fill()}if(l.que==="cristal"&&c<1.25){let x=c<1?1:1-(c-1)/.25,m=[];for(let g=0;g<15;g++){let v=g/15*2*pr+ci(h+g)*.3,T=a*.02,b=[[f,d]],S=(e+t)*(.22+.5*ci(h+g*4));for(;T<S*Ui((c+.03)/.07);)T+=a*(.05+.09*ci(h+T+g)),v+=(ci(h+T*3+g)-.5)*.2,b.push([f+ro(v)*T,d+ui(v)*T]);m.push(b)}for(let[g,v]of[[`rgba(10,14,24,${.55*x})`,5],[`rgba(255,255,255,${.95*x})`,2]]){n.strokeStyle=g,n.lineWidth=Math.max(1,a/1080*v*1.6),n.beginPath();for(let T of m)T.forEach((b,S)=>n[S?"lineTo":"moveTo"](...b));for(let T=1;T<5;T++)m.forEach((b,S)=>{let _=b[T],y=m[(S+1)%m.length][T];_&&y&&ci(h+S*3+T)>.28&&(n.moveTo(..._),n.lineTo(...y))});n.stroke()}n.fillStyle=`rgba(255,255,255,${.35*x})`;for(let g=0;g<9;g++){let v=m[g][1+g%3],T=m[(g+1)%15][1+g%3];v&&T&&(n.beginPath(),n.moveTo(f,d),n.lineTo(...v),n.lineTo(...T),ci(g+h)>.6&&n.fill())}}n.restore()}}var mr=Math.PI,at=Math.sin,jn=Math.cos,Fi=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),aa=n=>(n=Fi(n),n*n*(3-2*n)),so=n=>1-(1-Fi(n))**3,tv=n=>(n=Fi(n),n===0?0:n===1?1:2**(-9*n)*at((n*9-.75)*2*mr/3)+1),Lc=(n,e,t)=>n+(e-n)*t,nv={dia:["#2f8fe6","#c9ecff"],atardecer:["#4a5fae","#ffc08a"],noche:["#050a24","#1d2f66"],gris:["#8494a6","#cbd3db"]},sm={dia:["#fff4dc",3.1,[6,11,7]],atardecer:["#ffb070",3,[-9,5,6]],noche:["#8fb0ff",1.05,[-5,10,5]],gris:["#e6edf5",1.5,[4,12,5]]},iv={dia:1.05,atardecer:.85,noche:.55,gris:1.15},rv={general:1.9,medio:1.28,"primer-plano":.74,bajo:.95,orbita:1.15,dron:2.6,cenital:2.1,espalda:1.3,seguir:1.15,zambullida:1.1,revelar:1.9,lateral:1.2,detalle:.5},If={"primer-plano":1,detalle:1,medio:.5,bajo:.45,espalda:.5,seguir:.35,orbita:.4,lateral:.3},sv="varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",ov="precision highp float;varying vec2 v;uniform sampler2D a;uniform vec2 d;uniform float corte;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/18.);vec3 c=texture2D(a,v+d*float(i)).rgb;if(corte>0.)c=max(vec3(0.),min(c,vec3(8.))-corte);s+=c*k;w+=k;}gl_FragColor=vec4(s/w,1.);}",av="precision highp float;varying vec2 v;uniform sampler2D a,z;uniform mat4 inv,antes;void main(){vec4 w=inv*vec4(v*2.-1.,texture2D(z,v).x*2.-1.,1.);vec4 q=antes*vec4(w.xyz/w.w,1.);vec2 d=q.w>0.?v-(q.xy/q.w*.5+.5):vec2(0.);float l=length(d);if(l>.2)d*=.2/l;float r=fract(sin(dot(v,vec2(12.9898,78.233)))*43758.5453)-.5;vec3 s=vec3(0.);for(int i=0;i<16;i++)s+=min(texture2D(a,clamp(v+d*((float(i)+.5+r)/16.-.5),0.,1.)).rgb,vec3(12.));gl_FragColor=vec4(s/16.,1.);}",om=new F(0,1,0),lv=`precision highp float;varying vec2 v;uniform sampler2D a,b,g,n,z;uniform vec2 px;uniform int modo;uniform float quieto,foco,nitido,cerca,lejos,exp_,t,destello,bloom,impacto,rayos,gris;uniform vec3 luzc;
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
`,""),cv={bloques:0,cine:1,comic:2,pizarra:3,boceto:4,linea:5,pixel:6,retro:7,maqueta:8,realista:9,plastilina:10,poligonos:11,ladrillos:12,dibujos:13,anime:14,acuarela:15,oleo:16,papel:17,archivo:18,vhs:19,grabado:20,plano:21,holograma:22,termica:23,riso:24,goma:25,sombras:26,vidriera:27,ukiyo:28,inflado:29,atleta:30,arcade:31,nocturno:32,ilustrado:33,soleado:34,muneco:35,cubos:36,manga:37,macro:38,barrio:39,maniqui:40},uv=[37,2,3,4,5,13,14,15,17,20,21,22,25,26,27,28,30,31],Lf={},am=n=>(n.userData.media??=(()=>{let e=new OffscreenCanvas(1,1),t=e.getContext("2d");t.imageSmoothingQuality="high",t.drawImage(n.image,0,0,1,1);let[i,r,s]=t.getImageData(0,0,1,1).data;return[i/255,r/255,s/255]})(),new Te().setRGB(...n.userData.media,Nt)),fv=(n,e)=>{let t=e!=="plastilina",i=e==="retro"?".04":e==="poligonos"?".0004":".12";n.onBeforeCompile=r=>{r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",t?`vec3 transformed=sign(position)*floor(abs(position)/${i}+${e==="facetas"?".5":".02"})*${i};vLp=transformed;`:"vec3 transformed=position-normal*(.5+.5*sin(position.x*9.+position.y*5.)*cos(position.y*11.-position.z*7.))*.035;vLp=position;"),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`),["poligonos","facetas"].includes(e)&&(r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
vec3 fa=floor(normalize(cross(dFdx(vLp),dFdy(vLp))+1e-6)*5.+.5);diffuseColor.rgb*=.8+.4*fract(sin(dot(fa,vec3(12.98,78.23,37.71)))*437.5);`))},n.customProgramCacheKey=()=>"amasa"+e},hv=n=>{let e=n.geometry;if(!e||n.isInstancedMesh)return!1;e.boundingBox??e.computeBoundingBox();let t=e.boundingBox;return Math.min(t.max.x-t.min.x,t.max.y-t.min.y,t.max.z-t.min.z)>.13&&t.min.distanceTo(t.max)>.32};function dv(n,e,t,i){if(e==="barrio"){let s=new Set,o={};n.traverse(a=>{if(!(a.userData.cielo||a.userData.adorno))for(let l of[a.material].flat())!l?.isMeshStandardMaterial||s.has(l)||l.transparent||l.isMeshPhysicalMaterial||(s.add(l),!l.userData.gastado&&(l.vertexColors||(l.color.getHSL(o),l.color.setHSL(o.h,o.s*.74,o.l*.95)),l.roughness=Math.max(.35,l.roughness),si(l,"mundo",i)))});return}if(e==="cubos"&&pv(n),e==="macro"){let s=new Set;n.traverse(o=>{for(let a of[o.material].flat())a?.isMeshStandardMaterial&&!s.has(a)&&!o.userData.cielo&&(s.add(a),a.envMapIntensity=1.6,a.roughness=Math.max(.08,a.roughness*.42),a.metalness=Math.min(1,a.metalness+.18))})}if(["plastilina","poligonos","retro"].includes(e)){let s=new Map;n.traverse(o=>{o.userData.cielo||o.userData.hecho||!o.material?.isMeshStandardMaterial||o.material.transparent||o.geometry?.type==="PlaneGeometry"||!hv(o)||(s.has(o.material)||s.set(o.material,[e,"facetas"].map(a=>{let l=o.material.clone();return fv(l,a),l})),o.material=s.get(o.material)[e==="poligonos"&&/Sphere|Icosa|Dodeca/.test(o.geometry.type)?1:0])})}if(!["plastilina","poligonos","dibujos","anime","papel","realista","ladrillos","inflado","goma","ukiyo","vidriera"].includes(e))return;let r=new Set;n.traverse(s=>{if(!s.userData.cielo)for(let o of[s.material].flat()){if(!o||r.has(o)||!o.isMeshStandardMaterial)continue;if(r.add(o),e==="realista"){if(o.envMapIntensity=1,o.roughness=Math.max(.12,o.roughness*(o.map&&t,.8)),o.color&&!o.map){let l={};o.color.getHSL(l),o.color.setHSL(l.h,l.s*.82,l.l*.96)}continue}let a=o.transparent&&o.map;if(e==="inflado"){if(a)continue;o.map&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja","crateres"].includes(o.map.userData.n)&&(o.color.multiply(am(o.map)),o.map=null),o.bumpMap=null,o.flatShading=!1,o.metalness=0,o.roughness=.3,o.envMapIntensity=1.5;let l={};o.color.getHSL(l),o.color.setHSL(l.h,Math.min(1,l.s*1.05),l.l+(.72-l.l)*.38),o.needsUpdate=!0;continue}["poligonos","dibujos","papel","goma","ukiyo","vidriera"].includes(e)&&o.map&&!a&&!o.emissiveMap&&["adoquin","madera","ladrillo","hierba","arena","roca","asfalto","baldosa","teja"].includes(o.map.userData.n)&&(o.color.multiply(am(o.map)),o.map=null,o.bumpMap=null),e==="plastilina"?(o.roughness=.82,o.metalness*=.2,!a&&!o.map&&(o.bumpMap=gt("huellas"),o.bumpScale=5)):e==="poligonos"?(o.flatShading=!0,o.roughness=1,o.map&&!a&&!o.emissiveMap&&(o.bumpMap=null)):(o.roughness=1,o.metalness=0,o.bumpMap=null,e!=="ladrillos"&&(o.envMapIntensity=.3)),o.needsUpdate=!0}})}var lm,Df=new Map;function pv(n){lm??=(()=>{let i=sn("grano"),r=8,s=new Uint8Array(r*r*4);for(let a=0;a<r*r;a++){let l=190+i()*65;s.set([l,l,l,255],a*4)}let o=new Xr(s,r,r);return o.colorSpace=Nt,o.magFilter=o.minFilter=en,o.wrapS=o.wrapT=On,o.needsUpdate=!0,o})();let e=i=>{if(!Df.has(i)){let r=new OffscreenCanvas(24,24);r.getContext("2d").drawImage(i.image,0,0,24,24);let s=new dn(r);s.colorSpace=Nt,s.magFilter=s.minFilter=en,s.wrapS=s.wrapT=On,s.repeat.copy(i.repeat),Df.set(i,s)}return Df.get(i)};n.traverse(i=>{if(!i.isMesh||i.isInstancedMesh||!i.geometry||i.material?.transparent||!/Rounded|Sphere|Icosa|Capsule|Lathe|Box/.test(i.geometry.type+i.geometry.constructor.name)||i.userData.cielo)return;let r=i.geometry;r.computeBoundingBox();let s=r.boundingBox,o=s.getSize(new F);if(o.length()>1.6)return;let a=s.getCenter(new F);i.geometry=new mt(Math.max(o.x,.01),Math.max(o.y,.01),Math.max(o.z,.01)).translate(a.x,a.y,a.z)});let t=new Set;n.traverse(i=>{if(!i.userData.cielo)for(let r of[i.material].flat())!r?.isMeshStandardMaterial||t.has(r)||r.transparent||r.emissiveMap||(t.add(r),r.map?r.map.userData.n&&(r.map=e(r.map)):r.map=lm,r.bumpMap=null,r.roughness=.9,r.metalness*=.3,r.needsUpdate=!0)})}function mv(n){let e=sn(n),t=new Y,i=new mt(1,1,1),r={piel:[],rojo:[],azul:[],casco:[],palo:[],punta:[],pluma:[]};for(let o=0;o<9;o++)for(let a=-9;a<=9;a++){let l=a*.66+(e()-.5)*.2,c=-4.2-o*.9-(e()-.5)*.25,u=a<0?r.rojo:r.azul,f=e()*.06;u.push({p:[l,.62+f,c],s:[.34,.5,.22]},{p:[l-.09,.2,c],s:[.13,.4,.16]},{p:[l+.09,.2,c],s:[.13,.4,.16]},{p:[l-.2,.66+f,c+.17],s:[.3,.4,.06]}),r.piel.push({p:[l,1.03+f,c],s:[.3,.3,.3]}),r.casco.push({p:[l,1.2+f,c],s:[.35,.14,.35]}),r.pluma.push({p:[l,1.34+f,c],s:[.07,.2,.24]});let d=(e()-.5)*.5;r.palo.push({p:[l+.25,1.25,c],r:[d,0,(e()-.5)*.25],s:[.04,2,.04]}),r.punta.push({p:[l+.25,2.25,c+d],s:[.09,.18,.09]})}let s={piel:"#d89a6e",rojo:"#b3261e",azul:"#2456b8",casco:"#d79a2b",palo:"#6b4526",punta:"#c9ced6",pluma:"#e23c3c"};for(let[o,a]of Object.entries(r))t.add(yt(i,P(s[o],{r:.9}),a,o!=="punta"));return t}function kn(n,e,t,i){let r=new Sn(e,t,n),s=new Zt;return r.frustumCulled=!1,r.userData.adorno=!0,{o:r,pon(o,a){for(let l=0;l<n;l++)s.scale.setScalar(1),s.rotation.set(0,0,0),i(s,l,o,a),s.updateMatrix(),r.setMatrixAt(l,s.matrix);r.instanceMatrix.needsUpdate=!0}}}var ji=(n,e=1)=>new qt({color:new Te(n).multiplyScalar(e),toneMapped:!1,transparent:!0,opacity:.95}),Nf=n=>n.scale.setScalar(0),Uf=class{constructor(e,t,i){this.m=e,this.D=t,Ip(e.dibujo);let r=sn(e.lugar+e.semilla),s=this.sc=new br,o=e.hora==="noche",a=this.st=Bp(e.lugar,r,{...e,noche:o,clima:e.clima,pantalla:e.pantalla??e.cosas.find(M=>M.texto&&(M.cosa!=="pizarra"||e.lugar==="aula"))?.texto}),l=e.lugar==="espacio",c=!!a.dentro;l&&a.gira&&e.cosas.some(M=>M.cosa==="planeta")&&(a.gira.visible=!1),!a.motas&&!e.clima&&!a.clima&&!l&&!a.estudio&&!a.camara&&!["luna","mar","submarino"].includes(e.lugar)&&(a.motas=o?"#ffd9a0":"#fff6de"),s.add(a.g);let[u,f]=a.cielo??nv[e.clima==="lluvia"&&!o?"gris":e.hora];this.hora=e.hora;let d=new We(new fe(180,32,24),new Xn({side:yn,depthWrite:!1,fog:!1,uniforms:{a:{value:new Te(u)},b:{value:new Te(f)},k:{value:a.estrellas||o&&!a.cielo?1:0},s:{value:new F(...sm[e.hora][2]).normalize()},q:{value:a.cielo||o?0:1}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform vec3 a,b,s;uniform float k,q;float h(vec3 x){return fract(sin(dot(x,vec3(12.98,78.23,37.71)))*43758.54);}void main(){vec3 d=normalize(p);float y=clamp(d.y*1.7+.04,0.,1.);vec3 c=mix(b,a,pow(y,.62));if(k>0.){vec3 g=floor(d*150.);float e=h(g);c+=k*step(.9965,e)*vec3(1.,.96,.9)*(.35+e*.9)*smoothstep(-.1,.2,d.y+(k>1.?1.:0.));}c+=q*vec3(1.,.8,.5)*(pow(max(dot(d,s),0.),260.)*3.+pow(max(dot(d,s),0.),9.)*.14);gl_FragColor=vec4(c,1.);}"}));d.userData.cielo=!0,s.add(d),this.cu=d,a.balsa&&!e.quien.length&&(a.balsa.visible=!1),!l&&!c&&!a.estudio&&e.lugar!=="luna"&&(s.fog=new Ls(f,.0095*(a.niebla??1)*(e.clima==="niebla"?5:e.clima?1.7:1)));let[h,p,x]=sm[e.hora],m=this.sol=new Ar(a.luz??h,c?o?.5:1.6:a.dura?3.6:p);this.lp=a.estudio?[4,8,6]:x,m.castShadow=!0,m.shadow.mapSize.set(2048,2048);let g=a.sombra??(c?6:13);if(a.sombra&&(this.lp=this.lp.map(M=>M*3)),Object.assign(m.shadow.camera,{left:-g,right:g,top:g,bottom:-g,near:.5,far:a.sombra?200:60}),m.shadow.bias=-4e-4,m.shadow.normalBias=.035,m.shadow.radius=4,s.add(m,m.target),s.add(new zo(a.dura?"#8fa3d6":o?"#4a62b5":"#dcefff",o?"#1a2040":"#b79f7c",a.dura?.3:c||o?.75:1.05)),s.environmentIntensity=a.estudio?.7:c?.32:o?.2:.42,a.estudio||a.dura){let M=new Ar(a.estudio?"#ffb0e0":"#7fa8ff",a.estudio?2:1.1);M.position.set(-6,4,-6),s.add(M)}e.quien.length&&!a.colorLuz&&(this.relleno=new Ar("#fff1e0",e.dibujo==="atleta"?c?2.3:o?1.7:1.1:e.dibujo==="barrio"?c?.9:o?.95:.5:c?.75:o?.4:.3),s.add(this.relleno,this.relleno.target)),(a.luces??[]).slice(0,5).forEach((M,R)=>{if(!o&&!c&&!a.colorLuz)return;let A=new qi(a.colorLuz?.[R]??"#ffc075",c?o?26:11:a.colorLuz?23:32,17,1.7);A.position.set(...M),s.add(A)});let v=this.G=em(e);if(this.gente=e.quien.map((M,R)=>{let A={...M,ser:M.ser==="persona"&&(e.lugar==="luna"||l)?"astronauta":M.ser,boxeador:e.lugar==="ring"&&["cae","celebra","asustado","triste"].includes(M.hace),golpea:v.L.filter(te=>te.de===R),recibe:v.L.filter(te=>te.v===R)},w=["perro","gato"].includes(A.ser)?Tp(A):Mf(A,e.dibujo),I=["camina","corre","empuja"].includes(A.hace),C=new Y,N=A.hace==="sentado"&&e.cosas.some(te=>te.cosa==="trono"&&te.en&&Math.hypot(te.en[0]-A.en[0],te.en[1]-A.en[1])<1),L=new Y;L.add(w.g),N&&L.position.set(0,.3,.22),C.add(L),s.add(C);let U=["pueblo","ciudad","bosque"].includes(e.lugar),O=A.hacia??(A.hace==="trepa"?"fondo":I?U?"camara":"derecha":null),V=O==="derecha"?1.2:O==="izquierda"?-1.2:O==="fondo"?mr:O==="camara"?0:w.plano&&["escribe","sentado"].includes(A.hace)?A.en[0]>.1?-1.3:1.3:e.quien.length>1?-Math.sign(A.en[0]||.01)*(A.hace==="boxea"?1.25:.42):["escribe","sentado"].includes(A.hace)?.5:.16;w.plano&&(w.lado=A.hace==="empuja"?Math.sign(at(V))||1:Math.abs(at(V))>.6?Math.sign(at(V)):0),C.rotation.y=V;let k=I?w.pon(t,t):0,X=c&&k>4.4?4.4/k:1;if(A.lleva){let te=Af({cosa:A.lleva,forma:A.forma_mano,tam:1},r,{noche:o}),xe={taza:.17,moneda:.2,gota:.2,corazon:.22,movil:.24,sobre:.26,rotulador:.26}[A.lleva];te.scale.setScalar(xe??.34),te.position.set(0,xe?-.5:-.42,.16),w.mano.add(te)}if(A.hace==="trepa"){let te=bt.escalera();te.position.set(0,0,.5),C.add(te)}if(["escribe","sentado"].includes(A.hace)&&(N||C.add(bt.silla({})),A.hace==="escribe")){let te=bt.mesa({}),xe=bt.ordenador({});te.scale.set(.8,.95,.72),te.position.z=.92,xe.scale.setScalar(.42),xe.rotation.y=mr,xe.position.set(0,.8,1.02),C.add(te,xe)}if(A.hace==="lee"){let te=bt.libro({});te.scale.set(.42,.3,.36),te.rotation.x=-.7,te.position.set(0,w.libro??1.12,.5),C.add(te)}return A.talla&&(C.scale.setScalar(A.talla),w.alto*=A.talla),{q:A,p:w,w:C,dir:[at(V),jn(V)],fre:X,tot:k*X,x:A.en[0],z:A.en[1],y:A.en[2]??(l?.4:0)}}),this.vecinos=(e.vecinos??[]).map((M,R)=>{let A=Mf(M,e.dibujo),w=new Y,I=M.hace==="camina",C=R%2?1:-1;return w.add(A.g),w.rotation.y=I?R%4<2?0:mr:-C*(.9+.3*at(R*3)),w.position.set(M.en[0],0,M.en[1]),s.add(w),{p:A,w,z:M.en[1],an:I?R%4<2?1:-1:0,f:R*1.7}}),e.cielo==="mar")this.techo=dp(e.lugar==="ciudad"?15:11.5),s.add(this.techo.g),s.fog&&(s.fog=new Ls("#0f3e49",.022)),d.material.uniforms.a.value.set("#062028"),d.material.uniforms.b.value.set("#0f3e49"),d.material.uniforms.q.value=d.material.uniforms.k.value=0,a.nubes&&(a.nubes.visible=!1),this.sol.color.set("#8fd6dc"),this.sol.intensity*=o?1.6:.7;else if(e.cielo){let M=new Te(e.cielo);d.material.uniforms.a.value.copy(M).multiplyScalar(.5),d.material.uniforms.b.value.copy(M),s.fog&&s.fog.color.copy(M),this.sol.color.lerp(M,.4)}if(e.dibujo==="barrio"&&!a.estudio){let M=new Ar(o||e.cielo==="mar"?"#6fa8c8":"#ffd9a0",o?1.1:.9);M.position.set(-5,5,-7),s.add(M),s.environmentIntensity*=o?.7:.8,this.sol.shadow.radius=7,a.nubes&&(a.nubes.visible=!1),s.fog&&e.cielo!=="mar"&&(s.fog.density*=o?2.4:1.7)}this.cosas=e.cosas.map((M,R)=>{let A=Af(M,r,{noche:o}),w=new Y;w.add(A),w.position.set(M.en[0],M.en[2]??0,M.en[1]);let I;M.mueve==="lluvia"&&(I=[...Array(26)].map((L,U)=>{let O=A.clone();return O.scale.setScalar(.3),O.position.set((U*.618%1-.5)*1.4,0,(U*.377%1-.5)*1.1),O}),A.visible=!1,w.add(...I)),w.rotation.y=(M.giro??{coche:38,barco:60,avion:40,pez:65,caja:24,cubo:24,cofre:18,libro:20,servidor:18,casa:16}[M.cosa]??0)*mr/180,s.add(w),A.anima?.(0,t);let C=new mi().setFromObject(A);A.ancho&&(C.min.set(-A.ancho/2,0,-.6),C.max.set(A.ancho/2,A.alto,.6));let N=["ola","charco","agujero","arbol","casa","edificio","farola","faro","mesa","silla","muro","roca","escalera","libros","maceta","ordenador","pantalla","cartel","servidor","volcan","fuego","coche","barco","avion","cohete","taza","caja","cofre","monedas","billetes","torno","tubo","corte","despiece","pierna"].includes(M.cosa);return{o:M,g:A,w,i:R,gotas:I,alto:Math.max(.3,C.max.y)*M.tam,ancho:Math.max(.3,C.max.x-C.min.x,(C.max.z-C.min.z)*.85)*M.tam,hondo:(C.max.z-C.min.z)*M.tam/2,mueve:M.mueve??(M.cosa==="avion"?"pasa":N?"quieto":"balancea")}}),this.nub=[];let T=[],b=new Ht(1,1),S=new mt(1,1,1),_=(M,R)=>{let A=at(M*12.9898+R*78.233)*43758.5453;return A-Math.floor(A)},y=e.clima??a.clima;y==="lluvia"&&T.push(kn(700,S,ji("#b9d6ff",.8),(M,R,A,w)=>{let I=9-(_(R,1)*9+A*13)%9;M.position.set(w.x+(_(R,2)-.5)*15-I*.08,I,w.z+(_(R,3)-.55)*15),M.scale.set(.011,.42,.011),M.rotation.z=.08}),kn(130,new qe(1,.06,4,18),ji("#cfe2ff",.5),(M,R,A,w)=>{let I=(A*1.9+_(R,4))%1,C=Math.floor(A*1.9+_(R,4));M.position.set(w.x+(_(R+C*7,5)-.5)*9,.03,w.z+(_(R+C*3,6)-.5)*9),M.rotation.x=mr/2,M.scale.setScalar((c?0:.2)*I)})),y==="nieve"&&T.push(kn(520,b,ji("#ffffff"),(M,R,A,w)=>{M.position.set(w.x+(_(R,2)-.5)*16+at(A*.8+R)*.4,8-(_(R,1)*8+A*(.8+_(R,7)))%8,w.z+(_(R,3)-.55)*15),M.scale.setScalar(.022+_(R,9)*.035)})),y==="viento"&&T.push(kn(120,S,P("#e79a3a",{dos:!0}),(M,R,A,w)=>{M.position.set(w.x-9+(_(R,1)*18+A*(3+2*_(R,5)))%18,.3+_(R,2)*4+at(A*2+R)*.4,w.z+(_(R,3)-.5)*10),M.rotation.set(A*4+R,A*3+R,R),M.scale.set(.13,.01,.09)})),(y==="chispas"||a.motas)&&T.push(kn(110,b,ji(y==="chispas"?"#ffa53a":a.motas,y==="chispas"?3:1.4),(M,R,A,w)=>{let I=y==="chispas"?.9:.12;M.position.set(w.x+(_(R,1)-.5)*9+at(A*.6+R)*.4,.1+(_(R,2)*5+A*I*(.5+_(R,4)))%5,w.z+(_(R,3)-.5)*9),M.scale.setScalar((.009+.014*_(R,5))*(.6+.4*at(A*3+R)))})),a.burbujas&&T.push(kn(120,b,Object.assign(ji("#d8f8ff"),{opacity:.55}),(M,R,A,w)=>{M.position.set((_(R%9,1)-.5)*9+at(A*2+R)*.12,(_(R,2)*7+A*1.1)%7,-4+(_(R%9,3)-.5)*9),M.scale.setScalar(.02+_(R,5)*.05)})),a.pajaros&&!o&&T.push(kn(a.pajaros*2,S,P("#ffffff",{r:1}),(M,R,A)=>{let w=R>>1,I=R%2?1:-1,C=A*.22+w*.5,N=.55*at(A*9+w*2);M.position.set(jn(C)*(9+w)+I*.17*jn(N),7.4+w*.5+at(A+w)*.3+.17*at(N),-15+at(C)*6),M.rotation.set(0,0,I*N),M.scale.set(.36,.025,.13)})),a.paquetes&&T.push(kn(a.paquetes,S,ji("#5ff0ff",2.6),(M,R,A)=>{let w=R%2,I=(_(R,1)*50+A*(6+_(R,2)*8))%50-25,C=Math.round((_(R,3)-.5)*14)*1.5;M.position.set(w?I:C,.1,w?C-6:I-8),M.scale.set(w?.8:.08,.08,w?.08:.8)})),a.vapor&&T.push(kn(26,b,Object.assign(ji("#ffffff",.9),{opacity:.13}),(M,R,A)=>{let w=(_(R,1)+A*.35)%1;M.position.set(a.vapor[0]+at(A+R)*.1*w+(R%2-.5)*.7,a.vapor[1]+w*1.2,a.vapor[2]),M.scale.setScalar(.06+w*.2)})),e.cosas.forEach((M,R)=>{if(M.cosa==="volcan"||M.cosa==="fuego"){let A=M.cosa==="volcan";T.push(kn(A?90:34,b,ji("#ff9a2a",2.6),(w,I,C)=>{let N=(_(I,1)+C*(A?.55:.8))%1,L=_(I,2)*7,U=A?1.8*_(I,3):.35;w.position.set(M.en[0]+jn(L)*U*N*M.tam,(A?3.2+4.5*N-5.5*N*N:.5+N*1.7)*M.tam,M.en[1]+at(L)*U*N*M.tam),w.scale.setScalar((A?.075:.03)*(1-N)*M.tam)}))}});for(let M of e.pasa){let R=this.gente[0]??this.cosas[0]?.w.position??{x:0,z:0},A=Math.min(0,...this.gente.map(w=>w.z-Math.max(0,w.dir[1])*w.tot/2))-(e.dibujo==="inflado"?2.6:1.7);if(M.que==="explosion"&&T.push(kn(90,new Ht(1,0),P("#ff9a3a",{e:"#ff5a10",ei:2,plano:!0}),(w,I,C)=>{let N=C-M.cuando;if(N<0||N>1.8)return Nf(w);let L=_(I,1)*7,U=2+_(I,2)*6;w.position.set(R.x+jn(L)*U*N,Math.max(.05,.8+(2+_(I,3)*6)*N-5.5*N*N),A+at(L)*U*N),w.rotation.set(N*9,I,N*7),w.scale.setScalar((.05+_(I,4)*.17)*(1-N/1.8))})),(M.que==="humo"||M.que==="explosion")&&T.push(kn(40,b,P("#8b8f96",{r:1}),(w,I,C)=>{let N=C-M.cuando;if(N<0||N>2.6)return Nf(w);let L=_(I,1)*7;w.position.set(R.x+jn(L)*N*(.5+_(I,2)),.3+N*(.7+_(I,3)),A+at(L)*N*.7),w.scale.setScalar((.2+.55*so(N))*(1-N/2.6)*(.6+_(I,5)))})),M.que==="confeti"){let w=["#ff4d6d","#ffd23f","#3fd98a","#4fa8ff","#b06bff"].map((I,C)=>kn(60,S,P(I,{r:.6,dos:!0}),(N,L,U,O)=>{let V=U-M.cuando;if(V<0)return Nf(N);L+=C*60;let k=_(L,1)*7,X=.8+_(L,2)*2.6;N.position.set(O.x+jn(k)*X*so(V*.7),Math.max(.02,1.4+4.8*so(V*1.2)*(.5+_(L,3)*.5)-1.1*V*V*.7),O.z+at(k)*X*so(V*.7)+.4),N.rotation.set(V*7+L,V*5+L,L),N.scale.set(.07,.012,.045)}));T.push(...w)}}e.dibujo==="cubos"&&!a.dentro&&!a.estudio&&!l&&e.lugar!=="mar"&&e.lugar!=="luna"&&s.add(mv(e.lugar+e.semilla)),e.dibujo==="manga"&&(T.push(kn(70,S,P("#7fbf3f",{r:1,dos:!0,e:"#2c5a18",ei:.6}),(M,R,A,w)=>{let I=5-(_(R,1)*5+A*(.5+_(R,6)*.6))%5;M.position.set(w.x+(_(R,2)-.5)*9+at(A*1.6+R)*.5,I,w.z+(_(R,3)-.45)*7),M.scale.set(.11,.012,.055),M.rotation.set(A*2+R,R,A*1.4)})),T.push(kn(60,b,ji("#c8fff0",1.6),(M,R,A,w)=>{M.position.set(w.x+(_(R,4)-.5)*10+at(A*.5+R)*.3,.2+_(R,5)*3.6,w.z-_(R,7)*6),M.scale.setScalar(.008+_(R,8)*.022)}))),e.dibujo==="macro"&&T.push(kn(90,b,ji("#ffd9a0",1.3),(M,R,A,w)=>{M.position.set(w.x+(_(R,4)-.5)*6+at(A*.4+R)*.2,.2+(_(R,5)*3+A*.12)%3,w.z+(_(R,7)-.5)*4),M.scale.setScalar(.004+_(R,8)*.012)})),this.e=T,T.forEach(M=>s.add(M.o)),this.ond=[],this.viento=[],s.traverse(M=>{M.userData.ond!=null&&this.ond.push([M,M.rotation.clone()]),M.userData.viento&&this.viento.push(M.userData.viento)}),this.marco=Wp(e),this.marco&&s.add(this.marco.g),this.planos(i)}planos(e){let t=this.m,i=this.D,r=this.gente[0]?.q,s=t.camara;if(!s.length){let o=t.encima?Math.max(1,Math.round(i/4)):Math.max(1,Math.round(i/1.8)),a=t.semilla,l=r?.hace,c=t.encima?["medio","orbita","lateral"]:!r&&t.cosas[0]?.cosa==="numero"?["medio","orbita","bajo"]:!r&&t.cosas[0]?.cosa==="corte"?["medio"]:!r&&t.cosas[0]?.cosa==="despiece"?["medio","orbita"]:!r&&t.cosas[0]?.cosa==="pierna"?["detalle","detalle"]:t.cosas.some(u=>["invento","modulo-lunar","panel"].includes(u.cosa)||u.fila||u.mueve==="lluvia")?["general","medio","general"]:t.cosas.some(u=>u.etiqueta||["corte","despiece"].includes(u.cosa))?["medio","medio","bajo"]:t.cosas.some(u=>u.cosa==="numero")?["medio","bajo","general"]:r?["camina","corre"].includes(l)?["seguir","bajo","espalda","primer-plano","lateral"]:l==="trepa"?["bajo","medio","dron"]:l==="mira-arriba"?[t.cosas.some(u=>u.texto)?"general":"espalda","primer-plano","bajo"]:l==="duerme"?["dron","orbita","general"]:["medio","primer-plano","bajo","general","orbita"]:["orbita","detalle","bajo","general","lateral"];s=[...Array(o)].map((u,f)=>c[(f+a)%c.length]),!a&&!t.encima&&t.cosas[0]?.cosa!=="pierna"&&(s[0]="zambullida"),t.pasa.some(u=>u.que==="explosion"||u.que==="confeti")&&o>1&&(s[o-1]="general"),t.dibujo==="maniqui"&&o>1&&s[0]!=="zambullida"&&!t.encima&&(s[0]="general")}t.cielo==="mar"&&!t.camara.length&&(s=s.map((o,a)=>a?{dron:"general",cenital:"bajo",orbita:"bajo",zambullida:"general"}[o]??o:"general")),t.gris&&(s=[s[0]==="zambullida"?"medio":s[0]]),this.L=t.etapa?["general"]:s,this.asp=e}pon(e,t){let i=this.D,r=this.m,s=r.lugar==="mar";for(let C of this.viento)C.value=e;for(let[C,N]of this.ond){let L=C.userData.ond;C.rotation.z=N.z+.07*at(e*1.9+L*1.3),C.rotation.x=N.x+.05*at(e*1.5+L)}let o=this.st;o.nubes&&(o.nubes.position.x=e*.35),o.gira&&(o.gira.rotation.y=e*.05),o.cuelga&&(o.cuelga.rotation.z=.05*at(e*1.4)),o.coches?.forEach((C,N)=>{let L=C.userData.va;C.position.set(L.x,.02,((L.z0+L.v*e-14)%78-78)%78+10),Math.abs(C.position.x-(this.gente[0]?.x??99))<1.7&&(C.position.z-=22),Ec(C,e,Math.abs(L.v)*e)}),o.peces?.forEach(C=>{let N=C.userData.nada,L=e*N.v+N.f;C.position.set(jn(L)*N.r,N.y+.2*at(e+N.f),-3.5+at(L)*N.r*.6),C.rotation.y=-L,Ec(C,e+N.f)}),this.st.g.children.forEach(C=>{C.userData.rueda&&C.rotation.set(e*C.userData.rueda,e*.3,0),C.userData.espuma&&(C.position.z=-5.6+.7*at(e*.8))}),o.balsa&&(o.balsa.position.y=Dr(0,0,e)+.1,o.balsa.rotation.set((Dr(0,1,e)-Dr(0,-1,e))*.4,0,(Dr(1,0,e)-Dr(-1,0,e))*.4));for(let C of this.vecinos??[]){let N=C.p.pon(e+C.f,i);C.an&&(C.w.position.z=C.z+C.an*(N-C.f*1.35))}this.techo?.pon(e),o.anima?.(e);let a=new F,l=9,c=-9,u=0,f=0;for(let C of this.gente){let N=C.p.pon(this.G.tm(e),i)*C.fre,L=C.x+C.dir[0]*(N-C.tot/2),U=C.z+C.dir[1]*(N-C.tot/2);if(C.w.position.set(L,C.y+(s?Dr(L,U,e)+.2:0),U),Math.abs(C.z)<3||this.gente.length<2){a.x+=L,a.z+=U,a.y+=C.w.position.y+(C.q.hace==="trepa"?e*.75:C.q.hace==="cae"?1.4:C.q.hace==="flota"?.7:0);let O=r.dibujo==="inflado"?.72:.55;l=Math.min(l,L-O),c=Math.max(c,L+O),u=Math.max(u,C.p.alto*(C.q.hace==="duerme"?.7:1)),f++}}for(let C of this.cosas){let N=C.o,L=e-(N.cuando??(C.mueve==="crece"||C.mueve==="balancea"?.08+C.i*.16:0)),U=C.w,O=C.g,V=N.tam,k=0,X=0,te=0,xe=L;if((N.cuando!=null||C.mueve==="crece"||C.mueve==="balancea"||C.mueve==="cuenta")&&(V*=Math.max(1e-4,tv(L/.8))),O.cifras?.(L),C.mueve==="lluvia")C.gotas.forEach((Ee,K)=>{let de=(e*.7+K*.618)%1;Ee.position.y=3.4*(1-de*de),Ee.rotation.set(de*5+K,K,de*3)});else if(C.mueve==="gira")O.rotation.y=e*1.3;else if(C.mueve==="balancea")O.rotation.y=.5*at(e*1.3+C.i),k=.06+.06*at(e*2+C.i);else if(C.mueve==="flota")k=.35+.16*at(e*1.6+C.i),O.rotation.y=.4*at(e*.8+C.i);else if(C.mueve==="late")V*=1+.12*Math.max(0,at(e*7))**3;else if(C.mueve==="tiembla")X=.025*at(e*61),O.rotation.z=.03*at(e*53);else if(C.mueve==="rebota")k=1.1*Math.abs(at(e*3.4+C.i));else if(C.mueve==="cae"){let Ee=6-9*Math.max(0,L)**2;k=Ee>0?Ee:.35*Math.abs(at((L-.816)*6))*Math.exp(-(L-.816)*3.5),O.rotation.x=Ee>0?Ee*.22:0}else if(C.mueve==="pasa"){let Ee=13/i;X=-6.5+Ee*e-N.en[0],xe=Math.abs(Ee)*e,U.rotation.y=mr/2,N.cosa==="avion"&&(k=1.6+.1*at(e*2))}else if(C.mueve==="sube"){let Ee=Math.max(0,e-.35);k=Ee*Ee*1.4,X=Ee<.6?.015*at(e*70):0}else C.mueve==="se-abre"&&!O.abre&&O.children.forEach((Ee,K)=>{Ee.userData.p0??=Ee.position.clone(),Ee.position.copy(Ee.userData.p0).add(new F((K%3-1)*.5,.18*K,K%2*.4).multiplyScalar(aa((L-.4)/1.2)))});O.abre&&(O.abre.rotation.x=C.mueve==="quieto"?0:-1.9*so((L-.5)/.7)),s&&(N.cosa==="barco"||C.mueve!=="pasa")&&(k+=Dr(N.en[0]+X,N.en[1],e)),U.position.set(N.en[0]+X,(N.en[2]??0)+k,N.en[1]+te),U.scale.setScalar(V),N.cosa==="barco"&&(U.rotation.z=.07*at(e*1.2)),O.llama&&(O.llama.visible=C.mueve==="sube"||C.mueve==="pasa"||C.mueve==="flota"),O.anima&&(O.anima(e,i),C.alto=O.alto*N.tam),Ec(O,e+C.i,N.cosa==="coche"&&C.mueve!=="pasa"?0:xe),N.decorado||(this.gente.length?Math.abs(N.en[1])<2.2&&(C.ancho<2.6||["numero","corte","despiece"].includes(N.cosa))&&C.mueve!=="pasa"&&(l=Math.min(l,U.position.x-C.ancho/2),c=Math.max(c,U.position.x+C.ancho/2),O.anima&&(u=Math.max(u,C.alto))):(a.x+=U.position.x,a.z+=U.position.z,a.y+=Math.min(k,C.mueve==="cae"?0:99)*(C.mueve==="rebota"?.3:1),l=Math.min(l,U.position.x-C.ancho/2),c=Math.max(c,U.position.x+C.ancho/2),u=Math.max(u,C.alto),f++))}if(f)a.multiplyScalar(1/f);else{let C=this.cosas[0];u=2,c=C?.o.cosa==="numero"?(u=Math.max(1.4,C.alto),C.ancho/2+.15):1,l=-c}r.globo&&(u*=1.55);for(let C of this.e)C.pon(e,a);let d=this.L.length,h=this.asp<1?46:36,p=Math.tan(h*mr/360),x=(C,N)=>{let L=this.L[C],U=Lc(N,aa(N),.3),O=u/2/p*1.12,V=Math.max(a.x-l,c-a.x,.4)/(p*this.asp),k=["primer-plano","detalle"].includes(L),X=Math.max(O,k?0:V)*rv[L]*(r.dibujo==="maniqui"&&L==="general"?.8:1)*(r.encima?this.asp<1.05?1.62:1.4:1)+(this.gente.length?0:Math.max(0,...this.cosas.map(le=>le.o.decorado?0:le.hondo))),te=u,xe=this.gente[k?C%Math.max(1,this.gente.length):0],Ee=k&&xe?xe.w.position.clone():a.clone(),K=xe?.dir??[0,1],de=(r.semilla+C)%2?-1:1;k&&xe&&(Ee.y=a.y);let Ue=Ee.clone(),Re=Ee.clone(),me=le=>{Ue.y+=le*te*(r.globo?.84:1)},Q=this.gente.some(le=>le.tot>0),ye=r.cielo==="mar";if(L==="general")me(ye?1.45:.62),Re.add(new F(de*(1-U*.7)*X*.3,te*(ye?.34:.9-.2*U),X*(1.06-.14*U)));else if(L==="medio")me(.6),Re.add(new F(de*X*(.24-.16*U),te*.74,X*(1.05-.15*U)));else if(k){me(xe?.8:.55);let le=Math.atan2(K[0],K[1])*(xe?.75:0)+de*(.3-.16*U),Se=Math.max(X,.95)*(1.08-.16*U);Re.add(new F(at(le)*Se,te*(xe?.84:.62),jn(le)*Se))}else if(L==="bajo")me(ye?1.02:.66),Re.add(new F(de*X*(.42-.3*U),te*.13,X*(.98-.08*U)));else if(L==="orbita"){me(.55);let le=de*(-.62+1.24*U);Re.add(new F(at(le)*X,te*(.8+.15*U),jn(le)*X))}else if(L==="dron")me(.3),Re.add(new F(de*X*.3*(1-U),X*(.5+.22*U),X*(.86+.12*U)));else if(L==="cenital")me(.2),Re.add(new F(.01,X*(1.05-.2*U),X*.32));else if(L==="espalda")Re.add(new F(-K[0]*X+de*.45,te*1.05,-K[1]*X)),Ue.add(new F(K[0]*5,te*(xe?.q.hace==="mira-arriba"?1.6:.62),K[1]*5));else if(L==="seguir"){me(.6);let le=Math.atan2(K[0],K[1])*.72+de*.34;Re.add(new F(at(le)*X,te*(.72+.06*U),jn(le)*X))}else if(L==="zambullida"){me(.62);let le=1-so(N*1.25),Se=this.st.dentro?.55:1;Re.add(new F(de*le*5*Se,te*.8+le*8*Se,X+le*13*Se))}else if(L==="revelar"){me(.62);let le=Lc(.32,1.25,aa(N));Re.add(new F(de*.3,te*(.75+.7*U),X*le))}else me(.58),Re.add(new F(de*X*(.62-1.24*U),te*.68,X*.95));return this.st.dentro?(Re.x=Fi(Re.x,-3.4,3.4),Re.z=Fi(Re.z,-2.8,8),Re.y=Math.min(Re.y,L==="zambullida"||L==="dron"||L==="cenital"?9:4)):["pueblo","ciudad"].includes(r.lugar)&&Re.y<6&&(Re.x=Fi(Re.x,-3.2,3.2)),Re.y=Math.max(Re.y,s?.7:["campo","bosque"].includes(r.lugar)?.62:.16),L==="espalda"&&xe&&this.st.dentro&&(Re.z=Math.max(Re.z,-2.6)),{p:Re,a:Ue,P:Ee,q:L}},m=C=>{let N=Fi(C/i)*d,L=Math.min(d-1,Math.floor(N)),U=x(L,N-L),O=Math.min(.42,.3*i/d)*d/i,V=Math.round(N);if(V<1||V>=d||Math.abs(N-V)>=O)return U;let k=[V-1,V].map(me=>me===L?U:x(me,N-me)),X=aa((N-V+O)/(2*O)),te=k.map(me=>me.p.clone().sub(me.P)),xe=te.map(me=>Math.atan2(me.x,me.z)),Ee=Math.atan2(at(xe[1]-xe[0]),jn(xe[1]-xe[0]));if(Math.abs(Ee)>1.9||k.some(me=>me.q==="espalda"))return U;let K=te.map(me=>Math.hypot(me.x,me.z)),de=K[0]**(1-X)*K[1]**X,Ue=xe[0]+Ee*X,Re=k[0].P.clone().lerp(k[1].P,X);return{P:Re,a:k[0].a.clone().lerp(k[1].a,X),p:Re.clone().add(new F(at(Ue)*de,Lc(te[0].y,te[1].y,X),jn(Ue)*de)),q:k[X<.5?0:1].q,mezcla:[k[0].q,k[1].q,X]}},g=({p:C,a:N},L)=>{let[U,O]=r.enlace??[];for(let[V,k]of[[O,L>i-.28?((L-i+.28)/.28)**2.4:0],[U,L<.4?-((1-L/.4)**2.6):0]]){if(!k||!V||V==="corte")continue;let X=N.clone().sub(C);if(V==="empuje")C.addScaledVector(X,k>0?.62*k:.75*k);else{let te=V==="sube"?0:V==="derecha"?-1.05:1.05;te?X.applyAxisAngle(om,te*k):X.applyAxisAngle(new F().crossVectors(X,om).normalize(),.75*k),N.copy(C).add(X)}}},v=0,T=({p:C,a:N},L)=>{let U=.012;v=0;for(let V of r.pasa){let k=L-V.cuando;k>=0&&(V.que==="temblor"&&(U+=.13*Math.exp(-k*1.4)),V.que==="explosion"&&(U+=.3*Math.exp(-k*3),v=Math.max(v,.85*Math.exp(-k*9))),V.que==="destello"&&(v=Math.max(v,Math.exp(-k*6))),V.que==="rayo"&&(v=Math.max(v,.75*Math.exp(-k*8)+.5*Math.exp(-Math.abs(k-.22)*26))))}let O=U>.03?31:1.3;C.x+=U*at(L*O),C.y+=U*at(L*O*1.3+1),N.x+=U*.6*at(L*O*.9+2),N.y+=U*.5*at(L*O*1.1)},b=C=>{if(this.st.camara){let L=this.st.camara(C/i);return{...L,P:L.a.clone(),q:"general",mezcla:null}}if(r.gris||r.etapa)return{...x(0,.5),mezcla:null};let N=m(C);return T(N,C),this.G.L.length&&tm(this.G,C,N,L=>this.punto(L),L=>{let U=this.gente[L.de];return U&&new F(U.w.position.x+U.dir[0]*1.32,U.p.alto*.86,U.w.position.z+U.dir[1]*1.32)},L=>{let U=this.gente[L.v],O=this.gente[L.de];if(!U)return this.punto(L);let V=U.w.position.clone(),k=O?V.clone().sub(O.w.position).setY(0).normalize():new F(-U.dir[0],0,-U.dir[1]);return V.addScaledVector(k,.55).setY(V.y+.45)}),g(N,C),this.st.dentro&&(N.p.x=Fi(N.p.x,-3.4,3.4),N.p.z=Math.min(N.p.z,8)),s||(N.p.y=Math.max(N.p.y,.12)),N},S=({p:C,a:N})=>{let L=this.sc.fog;L&&r.lugar==="pueblo"&&r.clima!=="niebla"&&(this.fo_??=L.density,L.density=this.fo_*Math.min(1,Math.max(.3,11/C.distanceTo(N)))),t.position.copy(C),t.up.set(0,1,0),t.lookAt(N)},{p:_,a:y,P:M,q:R,mezcla:A}=b(e),w=b(e-.016),I=u;this.vista=()=>{S(w),t.updateMatrixWorld();let C=t.projectionMatrix.clone().multiply(t.matrixWorldInverse);return S({p:_,a:y}),t.updateMatrixWorld(),C};for(let C of this.gente)if(C.p.plano){let N=Math.atan2(_.x-C.w.position.x,_.z-C.w.position.z),L=at(N)*C.dir[0]+jn(N)*C.dir[1]<-.5;C.p.g.rotation.order="YXZ",C.p.g.rotation.y=N+(L?mr:0)-C.w.rotation.y}if(this.prisa=Math.max(_.distanceTo(w.p)/Math.max(.6,_.distanceTo(M)),y.clone().sub(_).angleTo(w.a.clone().sub(w.p))),t.fov=h,t.aspect=this.asp,S({p:_,a:y}),r.encima){let C=1e3*this.asp;this.asp>1.05?t.setViewOffset(C,1e3,-.235*C,0,C,1e3):t.setViewOffset(C,1e3,0,-240,C,1e3)}else if(this.st.camara){let C=1e3*this.asp;t.setViewOffset(C,1e3,0,-1e3*this.st.camara(e/i).baja,C,1e3)}else t.clearViewOffset();return t.near=.08,t.far=260,t.updateProjectionMatrix(),this.marco?.pon(t,e),this.cu.position.copy(_),this.relleno&&(this.relleno.position.copy(_).setY(_.y+.6),this.relleno.target.position.copy(y)),this.sol.position.set(a.x+this.lp[0],this.lp[1],a.z+this.lp[2]),this.sol.target.position.set(a.x,0,a.z),{foco:_.distanceTo(M.clone().setY(M.y+I*.6)),nitido:r.dibujo==="maniqui"?["primer-plano","detalle"].includes(R)?.8:.3:r.dibujo==="cine"||r.dibujo==="macro"?1:r.dibujo==="realista"?.55:(A?Lc(If[A[0]]??.15,If[A[1]]??.15,A[2]):If[R]??.15)*.85,destello:v}}punto(e){let t=this.gente[e.que==="cristal"?e.de:e.v],i=t?.w.position??this.cosas[0]?.w.position??new F(0,1,0),r=this.gente[e.de]?.w.position;if(!t)return i.clone().setY(i.y+.8);let s=i.clone();if(s.y+=t.p.alto*(e.zona==="cuerpo"?.56:.85),e.que==="cristal")return s;let o=r?r.clone().sub(i).setY(0).normalize():new F(t.dir[0],0,t.dir[1]);return s.addScaledVector(o,.17)}radio(e){for(let t of this.G.L){if(t.que!=="radiografia")continue;let i=this.gente[t.v];if(!i?.p.e)continue;let r=e-t.cuando,s=r>-.02&&r<t.h+t.l+.06;if(i.hueso||(i.hueso=im(i.p.e,i.p.K),i.azul=new qt({color:"#0f4fc4"})),s!==!!i.radio&&(i.radio=s,i.p.g.traverse(o=>{!o.isMesh||o.userData.hueso||(s?(o.userData.suyo=o.material,o.material=i.azul,(o.userData.suyo.transparent||o.userData.bulto)&&(o.userData.veia=o.visible,o.visible=!1)):o.userData.suyo&&(o.material=o.userData.suyo,o.userData.veia!=null&&(o.visible=o.userData.veia),delete o.userData.suyo,delete o.userData.veia))})),i.hueso(s,t.zona,e),s)break}}fuera(){this.env?.dispose(),this.sc.traverse(e=>{e.geometry?.dispose(),e.dispose?.();for(let t of[e.material].flat())t?.dispose()})}},Ff=class{constructor(){let e=this.r=new mc({canvas:new OffscreenCanvas(16,16),antialias:!1,preserveDrawingBuffer:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Jr,e.outputColorSpace=Vr,e.toneMapping=yi;let t=this.pm=new Xs(e);this.amb=t.fromScene(new yc,.04).texture,this.cam=new Un,this.ya=new Map,this.sq=new br,this.qc=new $r(-1,1,1,-1,0,1),this.tri=new We(new Tt(2,2)),this.tri.frustumCulled=!1,this.sq.add(this.tri);let i=(r,s)=>new Xn({vertexShader:sv,fragmentShader:r,depthTest:!1,depthWrite:!1,uniforms:Object.fromEntries(Object.entries(s).map(([o,a])=>[o,{value:a}]))});this.mb=i(ov,{a:null,d:new ae,corte:0}),this.mf=i(lv,{a:null,b:null,g:null,n:null,z:null,px:new ae,modo:0,quieto:1,foco:5,nitido:0,cerca:.08,lejos:260,exp_:1,t:0,destello:0,impacto:0,rayos:0,gris:0,bloom:.5,luzc:new Te("#fffdf4")}),this.mn=new Fs,this.me=i(av,{a:null,z:null,inv:new Pt,antes:new Pt})}medida(e,t){if(this.W===e&&this.H===t)return;this.W=e,this.H=t,this.r.setSize(e,t,!1);for(let s of["A","N","E","b1","b2","g1","g2"])this[s]?.dispose();let i={type:ii};this.A=new gn(e,t,{...i,samples:4,depthTexture:new Pi(e,t,ni)}),this.N=new gn(e,t,{samples:4}),this.E=new gn(e,t,i);let r=s=>[Math.max(8,e/s|0),Math.max(8,t/s|0)];this.b1=new gn(...r(5),i),this.b2=new gn(...r(5),i),this.g1=new gn(...r(2.5),i),this.g2=new gn(...r(2.5),i)}pasa(e,t){this.tri.material=e,this.r.setRenderTarget(t),this.r.render(this.sq,this.qc)}pinta(e,t,i,r){if(e.etapa==="todo")return this.todo(e,t,i,r);if(e.etapa!=="comparar")return this.pinta1(e,t,i,r);let s=this.antes??=new OffscreenCanvas(16,16);s.width=r.width,s.height=r.height,this.pinta1({...e,etapa:1},t,i,s,!0),this.pinta1({...e,etapa:8},t,i,r,!0),Ic(r.getContext("2d"),r.width,r.height,s,i)}todo(e,t,i,r){let s=Fi(i/t),o=r.width,a=r.height,l=r.getContext("2d"),c=f=>({...e,etapa:f});if(s>=.18&&s<.82){let f=Math.min(8,1+Math.floor((s-.18)/.08));return this.pinta1(c(f),t,i,r,!1,i-(.18+(f-1)*.08)*t)}if(s>=.82&&s<.92)return this.pinta1(c(8),t,i,r,!0);let u=this.antes??=new OffscreenCanvas(16,16);u.width=o,u.height=a,this.pinta1(c(2),t,i,u,!0),this.pinta1(c(8),t,i,r,!0),s<.18?(Ic(l,o,a,u,i),$p(l,o,a)):(Ic(l,o,a,u,.3,!0),Jp(l,o,a,this.nombres,i-.92*t))}pinta1(e,t,i,r,s,o){let a=r.width,l=r.height,c=JSON.stringify([e,t,+(a/l).toFixed(3)]);this.medida(a,l);let u=this.ya.get(c);if(u)this.ya.delete(c);else{if(u=new Uf(e,t,a/l),u.sc.environment=this.amb,dv(u.sc,e.dibujo,e.hora==="noche"||e.clima==="lluvia"||u.st.dentro,!!u.st.dentro),e.dibujo==="realista"&&!u.st.estudio){for(let _ of u.gente)_.w.visible=!1;u.env=this.pm.fromScene(u.sc,.012,.1,200,{position:new F(0,1.4,1)});for(let _ of u.gente)_.w.visible=!0;u.sc.environment=u.env.texture,u.sc.environmentIntensity=u.st.dentro?.9:.8}if(e.etapa&&Yp(u,e.etapa),this.ya.size>9){let[_,y]=this.ya.entries().next().value;y.fuera(),this.ya.delete(_)}}this.ya.set(c,u);let f=this.r,d=u.pon(Lf[e.dibujo]?Math.floor(Fi(i,0,t)*Lf[e.dibujo]+.001)/Lf[e.dibujo]:Fi(i,0,t),this.cam),h=(u.radio(i),cv[e.dibujo]??0),p=this.mf.uniforms,x=nm(u.G,i),m=uv.includes(h);if(f.setClearColor("#000000",1),f.setRenderTarget(this.A),f.render(u.sc,this.cam),m){let _=[];u.sc.traverse(M=>{M.visible&&(M.userData.hierba||M.userData.adorno||M.userData.cielo)&&(M.visible=!1,_.push(M))});let y=u.sc.fog;u.sc.fog=null,u.sc.overrideMaterial=h===22?this.mf_??=new Fs({flatShading:!0}):this.mn,f.shadowMap.autoUpdate=!1,f.setRenderTarget(this.N),f.render(u.sc,this.cam),f.shadowMap.autoUpdate=!0,u.sc.overrideMaterial=null,u.sc.fog=y,_.forEach(M=>{M.visible=!0})}let g=this.mb.uniforms,v=(_,y,M,R,A)=>{g.a.value=_.texture,g.corte.value=R,g.d.value.set(A/y.width,0),this.pasa(this.mb,y),g.a.value=y.texture,g.corte.value=0,g.d.value.set(0,A/y.height),this.pasa(this.mb,M)},T=this.A,b=u.prisa;if(b>.0025){let _=this.me.uniforms;_.antes.value.copy(u.vista()),_.inv.value.copy(this.cam.projectionMatrix).multiply(this.cam.matrixWorldInverse).invert(),_.a.value=this.A.texture,_.z.value=this.A.depthTexture,this.pasa(this.me,T=this.E)}if(p.quieto.value=1-aa((b-.01)/.05),v(T,this.b1,this.b2,1.7,1.5),v(T,this.g1,this.g2,0,.95),p.a.value=T.texture,p.z.value=this.A.depthTexture,p.b.value=this.b2.texture,p.g.value=this.g2.texture,p.n.value=this.N.texture,p.px.value.set(1/a,1/l),p.modo.value=h,p.foco.value=d.foco,p.nitido.value=e.encima?.7:d.nitido,p.t.value=i,p.destello.value=d.destello,p.impacto.value=x.impacto,p.rayos.value=x.rayos,p.gris.value=e.gris?.94:0,p.exp_.value=(iv[e.hora]??1)*(u.st.dentro?.95:u.st.dura||u.st.estudio?.8:1)*(e.hora==="noche"?1.75:.8),p.bloom.value=e.hora==="noche"||u.st.colorLuz?.6:.24,e.etapa){let _=e.etapa>7;p.bloom.value=_?.6:e.etapa>4?.2:0,p.nitido.value=_&&!u.st.camara?.3:0,e.etapa<5&&(p.exp_.value=.9)}e.etapa&&(this.nombres=u.st.pasos),this.pasa(this.mf,null);let S=r.getContext("2d");S.drawImage(f.domElement,0,0),Gp(S,a,l,i,t,e,u,this.cam),u.G.L.length&&rm(S,a,l,i,u.G,_=>{if(_.que==="cristal")return[.5,.43];let y=u.punto(_).project(this.cam);return y.z<1&&[y.x*.5+.5,.5-y.y*.5]},["goma","archivo","grabado","sombras"].includes(e.dibujo)),e.etapa&&!s&&Zp(S,a,l,e.etapa,o??i,u.st.pasos,u.st.camara&&.73)}},gv,cM=()=>gv??=new Ff;export{Ff as Mundo,cM as motor};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
