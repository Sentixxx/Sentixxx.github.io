import{a as dl,b as fl,c as pl,d as Kc}from"/assets/app/chunk-KJXGSRU3.js";import{a as Fe,b as ni,c as Qc,d as Ve,e as ve,f as Qi,g as Tn,h as $e,i as xs}from"/assets/app/chunk-LI4SUSOQ.js";var Iu=0,Jl=1,Du=2;var ls=1,Lu=2,Ws=3,Vi=0,en=1,Ye=2,cs=0,Xs=1,Fr=2,Kl=3,Ql=4,qn=5;var us=100,Nu=101,Fu=102,Uu=103,Bu=104,Ou=200,$n=201,zu=202,ku=203,jl=204,Un=205,Hu=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,$u=212,Yu=213,Zu=214,Ia=0,Da=1,La=2,Ls=3,Na=4,Fa=5,Ua=6,Ba=7,tc=0,Ju=1,Ku=2,Bn=0,ec=1,nc=2,ic=3,sc=4,rc=5,ac=6,oc=7;var lc=300,Ai=301,Wi=302,Ur=303,Br=304,Ns=1e3,ri=1001,Oa=1002,We=1003,oo=1004;var cc=1005;var tn=1006,Qu=1007;var Ei=1008;var rn=1009,uc=1010,hc=1011,qs=1012,lo=1013,In=1014,yn=1015,on=1016,co=1017,uo=1018,hs=1020,dc=35902,fc=35899,pc=1021,mc=1022,Yn=1023,oi=1026,fi=1027,$s=1028,ho=1029,pi=1030,fo=1031;var po=1033,Or=33776,zr=33777,kr=33778,Hr=33779,mo=35840,go=35841,xo=35842,vo=35843,_o=36196,yo=37492,Mo=37496,So=37488,bo=37489,Gr=37490,To=37491,wo=37808,Ao=37809,Eo=37810,Ro=37811,Co=37812,Po=37813,Io=37814,Do=37815,Lo=37816,No=37817,Fo=37818,Uo=37819,Bo=37820,Oo=37821,zo=36492,ko=36494,Ho=36495,Go=36283,Vo=36284,Vr=36285,Wo=36286;var pr=2300,za=2301,Ca=2302,Gl=2303,Vl=2400,Wl=2401,Xl=2402;var ju=3200;var Xo=0,th=1,Zn="",En="srgb",mr="srgb-linear",gr="linear",Pe="srgb";var Pa=7680;var eh=519,nh=512,ih=513,sh=514,gc=515,rh=516,ah=517,xc=518,vc=519,oh=35044;var _c="300 es",Nn=2e3,Fs=2001;function xd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var vd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vd.Float16Array=Float16Array);function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function lh(){let i=xr("canvas");return i.style.display="block",i}var jc={},Us=null;function yc(...i){let t="THREE."+i.shift();Us?Us("log",t,...i):console.log(t,...i)}function ch(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=ch(i);let t="THREE."+i.shift();if(Us)Us("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=ch(i);let t="THREE."+i.shift();if(Us)Us("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ai(...i){let t=i.join(" ");t in jc||(jc[t]=!0,ue(...i))}function uh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var hh={[Ia]:Ia,[La]:Ua,[Na]:Na,[Ls]:Fa,[Da]:Da,[Ua]:La,[Ba]:Ba,[Fa]:Ls},li=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ml=Math.PI/180,ka=180/Math.PI;function Wr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]).toLowerCase()}function Se(i,t,e){return Math.max(t,Math.min(e,i))}function yd(i,t){return(i%t+t)%t}function gl(i,t,e){return(1-e)*i+e*t}function qo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Mc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Md(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Sd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Mc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ot=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],u=n[s+1],c=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],h=r[a+2],v=r[a+3];if(p!==v||l!==f||u!==m||c!==h){let d=l*f+u*m+c*h+p*v;d<0&&(f=-f,m=-m,h=-h,v=-v,d=-d);let g=1-o;if(d<.9995){let y=Math.acos(d),A=Math.sin(y);g=Math.sin(g*y)/A,o=Math.sin(o*y)/A,l=l*g+f*o,u=u*g+m*o,c=c*g+h*o,p=p*g+v*o}else{l=l*g+f*o,u=u*g+m*o,c=c*g+h*o,p=p*g+v*o;let y=1/Math.sqrt(l*l+u*u+c*c+p*p);l*=y,u*=y,c*=y,p*=y}}t[e]=l,t[e+1]=u,t[e+2]=c,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],u=n[s+2],c=n[s+3],p=r[a],f=r[a+1],m=r[a+2],h=r[a+3];return t[e]=o*h+c*p+l*m-u*f,t[e+1]=l*h+c*f+u*p-o*m,t[e+2]=u*h+c*m+o*f-l*p,t[e+3]=c*h-o*p-l*f-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,u=o(n/2),c=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),h=l(r/2);switch(a){case"XYZ":this._x=f*c*p+u*m*h,this._y=u*m*p-f*c*h,this._z=u*c*h+f*m*p,this._w=u*c*p-f*m*h;break;case"YXZ":this._x=f*c*p+u*m*h,this._y=u*m*p-f*c*h,this._z=u*c*h-f*m*p,this._w=u*c*p+f*m*h;break;case"ZXY":this._x=f*c*p-u*m*h,this._y=u*m*p+f*c*h,this._z=u*c*h+f*m*p,this._w=u*c*p-f*m*h;break;case"ZYX":this._x=f*c*p-u*m*h,this._y=u*m*p+f*c*h,this._z=u*c*h-f*m*p,this._w=u*c*p+f*m*h;break;case"YZX":this._x=f*c*p+u*m*h,this._y=u*m*p+f*c*h,this._z=u*c*h-f*m*p,this._w=u*c*p-f*m*h;break;case"XZY":this._x=f*c*p-u*m*h,this._y=u*m*p-f*c*h,this._z=u*c*h+f*m*p,this._w=u*c*p+f*m*h;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],u=e[2],c=e[6],p=e[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(c-l)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(c-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,u=e._z,c=e._w;return this._x=n*c+a*o+s*u-r*l,this._y=s*c+a*l+r*o-n*u,this._z=r*c+a*u+n*l-s*o,this._w=a*c-n*o-s*l-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,e=Math.sin(e*u)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,u=2*(a*s-o*n),c=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*u+a*p-o*c,this.y=n+l*c+o*u-r*p,this.z=s+l*p+r*c-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xl.copy(this).projectOnVector(t),this.sub(xl)}reflect(t){return this.sub(xl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Se(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xl=new H,tu=new Fn,me=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,u)}set(t,e,n,s,r,a,o,l,u){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],u=n[1],c=n[4],p=n[7],f=n[2],m=n[5],h=n[8],v=s[0],d=s[3],g=s[6],y=s[1],A=s[4],w=s[7],C=s[2],T=s[5],x=s[8];return r[0]=a*v+o*y+l*C,r[3]=a*d+o*A+l*T,r[6]=a*g+o*w+l*x,r[1]=u*v+c*y+p*C,r[4]=u*d+c*A+p*T,r[7]=u*g+c*w+p*x,r[2]=f*v+m*y+h*C,r[5]=f*d+m*A+h*T,r[8]=f*g+m*w+h*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8];return e*a*c-e*o*u-n*r*c+n*o*l+s*r*u-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],p=c*a-o*u,f=o*l-c*r,m=u*r-a*l,h=e*p+n*f+s*m;if(h===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/h;return t[0]=p*v,t[1]=(s*u-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-u*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),u=Math.sin(r);return this.set(n*l,n*u,-n*(l*a+u*o)+a+t,-s*u,s*l,-s*(-u*a+l*o)+o+e,0,0,1),this}scale(t,e){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vl.makeScale(t,e)),this}rotate(t){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vl.makeRotation(-t)),this}translate(t,e){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vl=new me,eu=new me().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nu=new me().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bd(){let i={enabled:!0,workingColorSpace:mr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Pe&&(s.r=bi(s.r),s.g=bi(s.g),s.b=bi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Pe&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Zn?gr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[mr]:{primaries:t,whitePoint:n,transfer:gr,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:En},outputColorSpaceConfig:{drawingBufferColorSpace:En}},[En]:{primaries:t,whitePoint:n,transfer:Pe,toXYZ:eu,fromXYZ:nu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:En}}}),i}var we=bd();function bi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var vs,Ha=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{vs===void 0&&(vs=xr("canvas")),vs.width=t.width,vs.height=t.height;let s=vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(bi(e[n]/255)*255):e[n]=bi(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Td=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Wr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_l(s[a].image)):r.push(_l(s[a]))}else r=_l(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _l(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ha.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var wd=0,yl=new H,fn=class i extends li{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ri,s=ri,r=tn,a=Ei,o=Yn,l=rn,u=i.DEFAULT_ANISOTROPY,c=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Wr(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ot(0,0),this.repeat=new Ot(1,1),this.center=new Ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new me,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(yl).x}get height(){return this.source.getSize(yl).y}get depth(){return this.source.getSize(yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=lc;fn.DEFAULT_ANISOTROPY=1;var Ie=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Se(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,u=l[0],c=l[4],p=l[8],f=l[1],m=l[5],h=l[9],v=l[2],d=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(p-v)<.01&&Math.abs(h-d)<.01){if(Math.abs(c+f)<.1&&Math.abs(p+v)<.1&&Math.abs(h+d)<.1&&Math.abs(u+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(u+1)/2,w=(m+1)/2,C=(g+1)/2,T=(c+f)/4,x=(p+v)/4,M=(h+d)/4;return A>w&&A>C?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=T/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=M/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((d-h)*(d-h)+(p-v)*(p-v)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(d-h)/y,this.y=(p-v)/y,this.z=(f-c)/y,this.w=Math.acos((u+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Se(this.x,t.x,e.x),this.y=Se(this.y,t.y,e.y),this.z=Se(this.z,t.z,e.z),this.w=Se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Se(this.x,t,e),this.y=Se(this.y,t,e),this.z=Se(this.z,t,e),this.w=Se(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Se(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends li{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:tn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends Ga{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fi=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=We,this.minFilter=We,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,u,c,p,f,m,h,v,d){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,u,c,p,f,m,h,v,d)}set(t,e,n,s,r,a,o,l,u,c,p,f,m,h,v,d){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=u,g[6]=c,g[10]=p,g[14]=f,g[3]=m,g[7]=h,g[11]=v,g[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),u=Math.sin(s),c=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*c,m=a*p,h=o*c,v=o*p;e[0]=l*c,e[4]=-l*p,e[8]=u,e[1]=m+h*u,e[5]=f-v*u,e[9]=-o*l,e[2]=v-f*u,e[6]=h+m*u,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,m=l*p,h=u*c,v=u*p;e[0]=f+v*o,e[4]=h*o-m,e[8]=a*u,e[1]=a*p,e[5]=a*c,e[9]=-o,e[2]=m*o-h,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,m=l*p,h=u*c,v=u*p;e[0]=f-v*o,e[4]=-a*p,e[8]=h+m*o,e[1]=m+h*o,e[5]=a*c,e[9]=v-f*o,e[2]=-a*u,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,m=a*p,h=o*c,v=o*p;e[0]=l*c,e[4]=h*u-m,e[8]=f*u+v,e[1]=l*p,e[5]=v*u+f,e[9]=m*u-h,e[2]=-u,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*u,h=o*l,v=o*u;e[0]=l*c,e[4]=v-f*p,e[8]=h*p+m,e[1]=p,e[5]=a*c,e[9]=-o*c,e[2]=-u*c,e[6]=m*p+h,e[10]=f-v*p}else if(t.order==="XZY"){let f=a*l,m=a*u,h=o*l,v=o*u;e[0]=l*c,e[4]=-p,e[8]=u*c,e[1]=f*p+v,e[5]=a*c,e[9]=m*p-h,e[2]=h*p-m,e[6]=o*c,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ad,t,Ed)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Ii.crossVectors(n,wn),Ii.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Ii.crossVectors(n,wn)),Ii.normalize(),ea.crossVectors(wn,Ii),s[0]=Ii.x,s[4]=ea.x,s[8]=wn.x,s[1]=Ii.y,s[5]=ea.y,s[9]=wn.y,s[2]=Ii.z,s[6]=ea.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],u=n[12],c=n[1],p=n[5],f=n[9],m=n[13],h=n[2],v=n[6],d=n[10],g=n[14],y=n[3],A=n[7],w=n[11],C=n[15],T=s[0],x=s[4],M=s[8],D=s[12],R=s[1],O=s[5],F=s[9],U=s[13],G=s[2],X=s[6],Q=s[10],q=s[14],ot=s[3],Z=s[7],ut=s[11],Pt=s[15];return r[0]=a*T+o*R+l*G+u*ot,r[4]=a*x+o*O+l*X+u*Z,r[8]=a*M+o*F+l*Q+u*ut,r[12]=a*D+o*U+l*q+u*Pt,r[1]=c*T+p*R+f*G+m*ot,r[5]=c*x+p*O+f*X+m*Z,r[9]=c*M+p*F+f*Q+m*ut,r[13]=c*D+p*U+f*q+m*Pt,r[2]=h*T+v*R+d*G+g*ot,r[6]=h*x+v*O+d*X+g*Z,r[10]=h*M+v*F+d*Q+g*ut,r[14]=h*D+v*U+d*q+g*Pt,r[3]=y*T+A*R+w*G+C*ot,r[7]=y*x+A*O+w*X+C*Z,r[11]=y*M+A*F+w*Q+C*ut,r[15]=y*D+A*U+w*q+C*Pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],u=t[13],c=t[2],p=t[6],f=t[10],m=t[14],h=t[3],v=t[7],d=t[11],g=t[15],y=l*m-u*f,A=o*m-u*p,w=o*f-l*p,C=a*m-u*c,T=a*f-l*c,x=a*p-o*c;return e*(v*y-d*A+g*w)-n*(h*y-d*C+g*T)+s*(h*A-v*C+g*x)-r*(h*w-v*T+d*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],u=t[6],c=t[10];return e*(a*c-o*u)-n*(r*c-o*l)+s*(r*u-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],u=t[7],c=t[8],p=t[9],f=t[10],m=t[11],h=t[12],v=t[13],d=t[14],g=t[15],y=e*o-n*a,A=e*l-s*a,w=e*u-r*a,C=n*l-s*o,T=n*u-r*o,x=s*u-r*l,M=c*v-p*h,D=c*d-f*h,R=c*g-m*h,O=p*d-f*v,F=p*g-m*v,U=f*g-m*d,G=y*U-A*F+w*O+C*R-T*D+x*M;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/G;return t[0]=(o*U-l*F+u*O)*X,t[1]=(s*F-n*U-r*O)*X,t[2]=(v*x-d*T+g*C)*X,t[3]=(f*T-p*x-m*C)*X,t[4]=(l*R-a*U-u*D)*X,t[5]=(e*U-s*R+r*D)*X,t[6]=(d*w-h*x-g*A)*X,t[7]=(c*x-f*w+m*A)*X,t[8]=(a*F-o*R+u*M)*X,t[9]=(n*R-e*F-r*M)*X,t[10]=(h*T-v*w+g*y)*X,t[11]=(p*w-c*T-m*y)*X,t[12]=(o*D-a*O-l*M)*X,t[13]=(e*O-n*D+s*M)*X,t[14]=(v*A-h*C-d*y)*X,t[15]=(c*C-p*A+f*y)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,u=r*a,c=r*o;return this.set(u*a+n,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+n,c*l-s*a,0,u*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,u=r+r,c=a+a,p=o+o,f=r*u,m=r*c,h=r*p,v=a*c,d=a*p,g=o*p,y=l*u,A=l*c,w=l*p,C=n.x,T=n.y,x=n.z;return s[0]=(1-(v+g))*C,s[1]=(m+w)*C,s[2]=(h-A)*C,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(f+g))*T,s[6]=(d+y)*T,s[7]=0,s[8]=(h+A)*x,s[9]=(d-y)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_s.set(s[0],s[1],s[2]).length(),o=_s.set(s[4],s[5],s[6]).length(),l=_s.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let u=1/a,c=1/o,p=1/l;return kn.elements[0]*=u,kn.elements[1]*=u,kn.elements[2]*=u,kn.elements[4]*=c,kn.elements[5]*=c,kn.elements[6]*=c,kn.elements[8]*=p,kn.elements[9]*=p,kn.elements[10]*=p,e.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Nn,l=!1){let u=this.elements,c=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),h,v;if(l)h=r/(a-r),v=a*r/(a-r);else if(o===Nn)h=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Fs)h=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=p,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=h,u[14]=v,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Nn,l=!1){let u=this.elements,c=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),h,v;if(l)h=1/(a-r),v=a/(a-r);else if(o===Nn)h=-2/(a-r),v=-(a+r)/(a-r);else if(o===Fs)h=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=p,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=h,u[14]=v,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_s=new H,kn=new Te,Ad=new H(0,0,0),Ed=new H(1,1,1),Ii=new H,ea=new H,wn=new H,iu=new Te,su=new Fn,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],u=s[5],c=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return iu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(iu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return su.setFromEuler(this),this.setFromQuaternion(su,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var _r=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Rd=0,ru=new H,ys=new Fn,vi=new Te,na=new H,lr=new H,Cd=new H,Pd=new Fn,au=new H(1,0,0),ou=new H(0,1,0),lu=new H(0,0,1),cu={type:"added"},Id={type:"removed"},Ms={type:"childadded",child:null},Ml={type:"childremoved",child:null},Sl=!0,bl=!0,an=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Wr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new H,e=new Cn,n=new Fn,s=new H(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new me}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=Sl,this.matrixWorldAutoUpdate=bl,this.matrixWorldNeedsUpdate=!1,this.layers=new _r,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(au,t)}rotateY(t){return this.rotateOnAxis(ou,t)}rotateZ(t){return this.rotateOnAxis(lu,t)}translateOnAxis(t,e){return ru.copy(t).applyQuaternion(this.quaternion),this.position.add(ru.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(au,t)}translateY(t){return this.translateOnAxis(ou,t)}translateZ(t){return this.translateOnAxis(lu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?na.copy(t):na.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt(lr,na,this.up):vi.lookAt(na,lr,this.up),this.quaternion.setFromRotationMatrix(vi),s&&(vi.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(vi),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),vi.multiply(t.parent.matrixWorld)),t.applyMatrix4(vi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cu),Ms.child=t,this.dispatchEvent(Ms),Ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let p=l[u];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),u=a(t.textures),c=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),h=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),u.length>0&&(n.textures=u),c.length>0&&(n.images=c),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),h.length>0&&(n.nodes=h)}return n.object=s,n;function a(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Sl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),bl=t}};an.DEFAULT_UP=new H(0,1,0);var Rn=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dd={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let v of t.hand.values()){let d=e.getJointPose(v,n),g=this._getHandJoint(u,v);d!==null&&(g.matrix.fromArray(d.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=d.radius),g.visible=d!==null}let c=u.joints["index-finger-tip"],p=u.joints["thumb-tip"],f=c.position.distanceTo(p.position),m=.02,h=.005;u.inputState.pinching&&f>m+h?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=m-h&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Rn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hn={h:0,s:0,l:0},ji={h:0,s:0,l:0};function Tl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=En){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=yd(t,1),e=Se(e,0,1),n=Se(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Tl(a,r,t+1/3),this.g=Tl(a,r,t),this.b=Tl(a,r,t-1/3)}return we.colorSpaceToWorking(this,s),this}setStyle(t,e=En){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=En){let n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=bi(t.r),this.g=bi(t.g),this.b=bi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=En){return we.workingToColorSpace(dn.copy(this),t),Math.round(Se(dn.r*255,0,255))*65536+Math.round(Se(dn.g*255,0,255))*256+Math.round(Se(dn.b*255,0,255))}getHexString(t=En){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.workingToColorSpace(dn.copy(this),e);let n=dn.r,s=dn.g,r=dn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,u,c=(o+a)/2;if(o===a)l=0,u=0;else{let p=a-o;switch(u=c<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=u,t.l=c,t}getRGB(t,e=we.workingColorSpace){return we.workingToColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=En){we.workingToColorSpace(dn.copy(this),t);let e=dn.r,n=dn.g,s=dn.b;return t!==En?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Hn),this.setHSL(Hn.h+t,Hn.s+e,Hn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Hn),t.getHSL(ji),Hn.s===0&&(Hn.h=ji.h),ji.s===0&&(ji.h=Hn.h);let n=gl(Hn.h,ji.h,e),s=gl(Hn.s,ji.s,e),r=gl(Hn.l,ji.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new de;de.NAMES=dh;var zs=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Gn=new H,_i=new H,wl=new H,yi=new H,Ss=new H,bs=new H,uu=new H,Al=new H,El=new H,Rl=new H,Cl=new Ie,Pl=new Ie,Il=new Ie,yr=class i{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),_i.subVectors(n,e),wl.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(_i),l=Gn.dot(wl),u=_i.dot(_i),c=_i.dot(wl),p=a*u-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(u*l-o*c)*f,h=(a*c-o*l)*f;return r.set(1-m-h,h,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Cl.setScalar(0),Pl.setScalar(0),Il.setScalar(0),Cl.fromBufferAttribute(t,e),Pl.fromBufferAttribute(t,n),Il.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Cl,r.x),a.addScaledVector(Pl,r.y),a.addScaledVector(Il,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),_i.subVectors(t,e),Gn.cross(_i).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),Gn.cross(_i).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ss.subVectors(s,n),bs.subVectors(r,n),Al.subVectors(t,n);let l=Ss.dot(Al),u=bs.dot(Al);if(l<=0&&u<=0)return e.copy(n);El.subVectors(t,s);let c=Ss.dot(El),p=bs.dot(El);if(c>=0&&p<=c)return e.copy(s);let f=l*p-c*u;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Ss,a);Rl.subVectors(t,r);let m=Ss.dot(Rl),h=bs.dot(Rl);if(h>=0&&m<=h)return e.copy(r);let v=m*u-l*h;if(v<=0&&u>=0&&h<=0)return o=u/(u-h),e.copy(n).addScaledVector(bs,o);let d=c*h-m*p;if(d<=0&&p-c>=0&&m-h>=0)return uu.subVectors(r,s),o=(p-c)/(p-c+(m-h)),e.copy(s).addScaledVector(uu,o);let g=1/(d+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Ss,a).addScaledVector(bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ia.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ia.copy(n.boundingBox)),ia.applyMatrix4(t.matrixWorld),this.union(ia)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(cr),sa.subVectors(this.max,cr),Ts.subVectors(t.a,cr),ws.subVectors(t.b,cr),As.subVectors(t.c,cr),!Dl(Ld,Ts,ws,As,sa)))return!1;Di.subVectors(ws,Ts),Li.subVectors(As,ws),ts.subVectors(Ts,As);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-ts.z,ts.y,Di.z,0,-Di.x,Li.z,0,-Li.x,ts.z,0,-ts.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-ts.y,ts.x,0];return Dl(e,Ts,ws,As,sa)?(ra.crossVectors(Di,Li),e=[ra.x,ra.y,ra.z],Dl(e,Ts,ws,As,sa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Mi=[new H,new H,new H,new H,new H,new H,new H,new H],Vn=new H,ia=new ci,Ts=new H,ws=new H,As=new H,Di=new H,Li=new H,ts=new H,cr=new H,sa=new H,ra=new H,es=new H,Ld=[1,0,0,0,1,0,0,0,1];function Dl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){es.fromArray(i,r);let o=s.x*Math.abs(es.x)+s.y*Math.abs(es.y)+s.z*Math.abs(es.z),l=t.dot(es),u=e.dot(es),c=n.dot(es);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var Ze=new H,aa=new Ot,Nd=0,Je=class extends li{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Nd++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=oh,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Mc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)aa.fromBufferAttribute(this,e),aa.applyMatrix3(t),this.setXY(e,aa.x,aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix3(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Md(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Sd(t,this.array)}};var ks=class extends Je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ui=class extends Je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ie=class extends Je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fd=new ci,ur=new H,Ll=new H,Ti=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Fd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ll.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(Ll)),this.expandByPoint(ur.copy(t.center).sub(Ll))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ud=0,Ln=new Te,Nl=new an,Es=new H,An=new ci,hr=new ci,ii=new H,oa=new H,la=new H,De=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=Wr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xd(t)?Ui:ks)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new me().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return Nl.lookAt(t),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ie(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,An.min),la.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(la)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];hr.setFromBufferAttribute(o),this.morphTargetsRelative?(oa.addVectors(An.min,hr.min),la.addVectors(An.max,hr.max),An.expandByPoint(oa),An.expandByPoint(la)):(An.expandByPoint(hr.min),An.expandByPoint(hr.max))}An.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ii.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)ii.fromBufferAttribute(o,u),l&&(Es.fromBufferAttribute(t,u),ii.add(Es)),s=Math.max(s,n.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],u=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new H,l[D]=new H;let c=new H,p=new H,f=new H,m=new Ot,h=new Ot,v=new Ot,d=new H,g=new H;function y(D,R,O){u[D]=u[R]=u[O]=1,c.fromBufferAttribute(n,D),p.fromBufferAttribute(n,R),f.fromBufferAttribute(n,O),m.fromBufferAttribute(r,D),h.fromBufferAttribute(r,R),v.fromBufferAttribute(r,O),p.sub(c),f.sub(c),h.sub(m),v.sub(m);let F=1/(h.x*v.y-v.x*h.y);isFinite(F)&&(d.copy(p).multiplyScalar(v.y).addScaledVector(f,-h.y).multiplyScalar(F),g.copy(f).multiplyScalar(h.x).addScaledVector(p,-v.x).multiplyScalar(F),o[D].add(d),o[R].add(d),o[O].add(d),l[D].add(g),l[R].add(g),l[O].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let D=0,R=A.length;D<R;++D){let O=A[D],F=O.start,U=O.count;for(let G=F,X=Math.min(t.count,F+U);G<X;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let w=new H,C=new H,T=new H,x=new H;function M(D){T.fromBufferAttribute(s,D),x.copy(T);let R=o[D];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,R);let F=C.dot(l[D])<0?-1:1;a.setXYZW(D,w.x,w.y,w.z,F)}for(let D=0,R=n.count;D<R;++D)u[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,l=new H,u=new H,c=new H,p=new H;if(t)for(let f=0,m=t.count;f<m;f+=3){let h=t.getX(f+0),v=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,h),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,d),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),o.fromBufferAttribute(n,h),l.fromBufferAttribute(n,v),u.fromBufferAttribute(n,d),o.add(c),l.add(c),u.add(c),n.setXYZ(h,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(d,u.x,u.y,u.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),p.subVectors(s,r),c.cross(p),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ii.fromBufferAttribute(t,e),ii.normalize(),t.setXYZ(e,ii.x,ii.y,ii.z)}toNonIndexed(){function t(o,l){let u=o.array,c=o.itemSize,p=o.normalized,f=new u.constructor(l.length*c),m=0,h=0;for(let v=0,d=l.length;v<d;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*c;for(let g=0;g<c;g++)f[h++]=u[m++]}return new Je(f,c,p)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=t(l,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let l=[],u=r[o];for(let c=0,p=u.length;c<p;c++){let f=u[c],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(t[u]=l[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let u=n[l];t.data.attributes[l]=u.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let p=0,f=u.length;p<f;p++){let m=u[p];c.push(m.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(e))}let r=t.morphAttributes;for(let u in r){let c=[],p=r[u];for(let f=0,m=p.length;f<m;f++)c.push(p[f].clone(e));this.morphAttributes[u]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,c=a.length;u<c;u++){let p=a[u];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Fl=new H,Bd=new H,Od=new me,Wn=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fl.subVectors(n,e).cross(Bd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Fl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Od.getNormalMatrix(t),s=this.coplanarPoint(Fl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},zd=0,wi=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=Wr(),this.name="",this.type="Material",this.blending=Xs,this.side=Vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=Un,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pa,this.stencilZFail=Pa,this.stencilZPass=Pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Wn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ot().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ot().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Si=new H,Ul=new H,ca=new H,ua=new H,Mr=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Si.copy(this.origin).addScaledVector(this.direction,e),Si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ul.copy(t).add(e).multiplyScalar(.5),ca.copy(e).sub(t).normalize(),ua.copy(this.origin).sub(Ul);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ca),o=ua.dot(this.direction),l=-ua.dot(ca),u=ua.lengthSq(),c=Math.abs(1-a*a),p,f,m,h;if(c>0)if(p=a*l-o,f=a*o-l,h=r*c,p>=0)if(f>=-h)if(f<=h){let v=1/c;p*=v,f*=v,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+u}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;else f<=-h?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+u):f<=h?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+u):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+u);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Ul).addScaledVector(ca,f),m}intersectSphere(t,e){if(t.radius<0)return null;Si.subVectors(t.center,this.origin);let n=Si.dot(this.direction),s=Si.dot(Si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,u=1/this.direction.x,c=1/this.direction.y,p=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,p=t.x-a.x,f=t.y-a.y,m=t.z-a.z,h=e.x-a.x,v=e.y-a.y,d=e.z-a.z,g=n.x-a.x,y=n.y-a.y,A=n.z-a.z,w=Math.abs(l),C=Math.abs(u),T=Math.abs(c),x,M,D,R,O,F,U,G,X,Q,q,ot;if(w>=C&&w>=T?(D=l,F=p,X=h,ot=g,l>=0?(x=u,M=c,R=f,O=m,U=v,G=d,Q=y,q=A):(x=c,M=u,R=m,O=f,U=d,G=v,Q=A,q=y)):C>=T?(D=u,F=f,X=v,ot=y,u>=0?(x=c,M=l,R=m,O=p,U=d,G=h,Q=A,q=g):(x=l,M=c,R=p,O=m,U=h,G=d,Q=g,q=A)):(D=c,F=m,X=d,ot=A,c>=0?(x=l,M=u,R=p,O=f,U=h,G=v,Q=g,q=y):(x=u,M=l,R=f,O=p,U=v,G=h,Q=y,q=g)),D===0)return null;let Z=x/D,ut=M/D,Pt=1/D,zt=R-Z*F,te=O-ut*F,tt=U-Z*X,At=G-ut*X,Ht=Q-Z*ot,Zt=q-ut*ot,Dt=Ht*At-Zt*tt,Vt=zt*Zt-te*Ht,Ee=tt*te-At*zt;if(s){if(Dt<0||Vt<0||Ee<0)return null}else if((Dt<0||Vt<0||Ee<0)&&(Dt>0||Vt>0||Ee>0))return null;let Yt=Dt+Vt+Ee;if(Yt===0)return null;let xe=Pt*(Dt*F+Vt*X+Ee*ot);return(Yt>0?xe<0:xe>0)?null:this.at(xe/Yt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Hs=class extends wi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},hu=new Te,ns=new Mr,ha=new Ti,du=new H,da=new H,fa=new H,pa=new H,fu=new H,pu=new H,mu=new H,ma=new Ot,ga=new Ot,xa=new Ot,Bl=new Ie,va=new Ie,gu=new H,_a=new H,ze=class extends an{constructor(t=new De,e=new Hs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){va.setScalar(0);for(let u=0,c=a.length;u<c;u++){let p=l[u];p!==0&&(Bl.fromBufferAttribute(a[u],e),o?va.addScaledVector(Bl,p):va.addScaledVector(Bl.sub(n),p))}n.add(va)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ns.copy(t.ray).recast(t.near),!(ha.containsPoint(ns.origin)===!1&&(ns.intersectSphere(ha,du)===null||ns.origin.distanceToSquared(du)>(t.far-t.near)**2))&&(hu.copy(r).invert(),ns.copy(t.ray).applyMatrix4(hu),!(n.boundingBox!==null&&ns.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ns)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,u=r.attributes.uv,c=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let h=0,v=f.length;h<v;h++){let d=f[h],g=a[d.materialIndex],y=Math.max(d.start,m.start),A=Math.min(o.count,Math.min(d.start+d.count,m.start+m.count));for(let w=y,C=A;w<C;w+=3){let T=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);s=ya(this,g,t,n,u,c,p,T,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let h=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let d=h,g=v;d<g;d+=3){let y=o.getX(d),A=o.getX(d+1),w=o.getX(d+2);s=ya(this,a,t,n,u,c,p,y,A,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let h=0,v=f.length;h<v;h++){let d=f[h],g=a[d.materialIndex],y=Math.max(d.start,m.start),A=Math.min(l.count,Math.min(d.start+d.count,m.start+m.count));for(let w=y,C=A;w<C;w+=3){let T=w,x=w+1,M=w+2;s=ya(this,g,t,n,u,c,p,T,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let h=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let d=h,g=v;d<g;d+=3){let y=d,A=d+1,w=d+2;s=ya(this,a,t,n,u,c,p,y,A,w),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function kd(i,t,e,n,s,r,a,o){let l;if(t.side===en?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Vi,o),l===null)return null;_a.copy(o),_a.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(_a);return u<e.near||u>e.far?null:{distance:u,point:_a.clone(),object:i}}function ya(i,t,e,n,s,r,a,o,l,u){i.getVertexAttribute("position",o,da),i.getVertexAttribute("position",l,fa),i.getVertexAttribute("position",u,pa);let c=kd(i,t,e,n,da,fa,pa,gu);if(c){let p=new H;yr.getBarycoord(gu,da,fa,pa,p),s&&(i.getVertexAttribute("uv",o,ma),i.getVertexAttribute("uv",l,ga),i.getVertexAttribute("uv",u,xa),c.uv=new Ot().addScaledVector(ma,p.x).addScaledVector(ga,p.y).addScaledVector(xa,p.z)),r&&(i.getVertexAttribute("uv1",o,ma),i.getVertexAttribute("uv1",l,ga),i.getVertexAttribute("uv1",u,xa),c.uv1=new Ot().addScaledVector(ma,p.x).addScaledVector(ga,p.y).addScaledVector(xa,p.z)),a&&(i.getVertexAttribute("normal",o,fu),i.getVertexAttribute("normal",l,pu),i.getVertexAttribute("normal",u,mu),c.normal=new H().addScaledVector(fu,p.x).addScaledVector(pu,p.y).addScaledVector(mu,p.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:u,normal:new H,materialIndex:0};yr.getNormal(da,fa,pa,f.normal),c.face=f,c.barycoord=p}return c}var Sr=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,u=We,c=We,p,f){super(null,a,o,l,u,c,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class extends Je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Rs=new Te,xu=new Te,Ma=[],vu=new ci,Hd=new Te,dr=new ze,fr=new Ti,br=class extends ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ui(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ci),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),vu.copy(t.boundingBox).applyMatrix4(Rs),this.boundingBox.union(vu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Rs),fr.copy(t.boundingSphere).applyMatrix4(Rs),this.boundingSphere.union(fr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(dr.geometry=this.geometry,dr.material=this.material,dr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fr.copy(this.boundingSphere),fr.applyMatrix4(n),t.ray.intersectsSphere(fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rs),xu.multiplyMatrices(n,Rs),dr.matrixWorld=xu,dr.raycast(t,Ma);for(let a=0,o=Ma.length;a<o;a++){let l=Ma[a];l.instanceId=r,l.object=this,e.push(l)}Ma.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ui(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Sr(new Float32Array(s*this.count),s,this.count,$s,yn));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},is=new Ti,Gd=new Ot(.5,.5),Sa=new H,Bi=class{constructor(t=new Wn,e=new Wn,n=new Wn,s=new Wn,r=new Wn,a=new Wn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],u=r[3],c=r[4],p=r[5],f=r[6],m=r[7],h=r[8],v=r[9],d=r[10],g=r[11],y=r[12],A=r[13],w=r[14],C=r[15];if(s[0].setComponents(u-a,m-c,g-h,C-y).normalize(),s[1].setComponents(u+a,m+c,g+h,C+y).normalize(),s[2].setComponents(u+o,m+p,g+v,C+A).normalize(),s[3].setComponents(u-o,m-p,g-v,C-A).normalize(),n)s[4].setComponents(l,f,d,w).normalize(),s[5].setComponents(u-l,m-f,g-d,C-w).normalize();else if(s[4].setComponents(u-l,m-f,g-d,C-w).normalize(),e===Nn)s[5].setComponents(u+l,m+f,g+d,C+w).normalize();else if(e===Fs)s[5].setComponents(l,f,d,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(is)}intersectsSprite(t){is.center.set(0,0,0);let e=Gd.distanceTo(t.center);return is.radius=.7071067811865476+e,is.applyMatrix4(t.matrixWorld),this.intersectsSphere(is)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Sa.x=s.normal.x>0?t.max.x:t.min.x,Sa.y=s.normal.y>0?t.max.y:t.min.y,Sa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Sa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_u=new Te,Va=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_u.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Bi),n[s].setFromProjectionMatrix(_u,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends wi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},yu=new Te,ql=new Mr,ba=new Ti,Ta=new H,Oi=class extends an{constructor(t=new De,e=new Wa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ba.copy(n.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,t.ray.intersectsSphere(ba)===!1)return;yu.copy(s).invert(),ql.copy(t.ray).applyMatrix4(yu);let o=r/s.getMaxScaleOnAxis(),l=o*o,u=n.index,p=n.attributes.position;if(u!==null){let f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let h=f,v=m;h<v;h++){let d=u.getX(h);Ta.fromBufferAttribute(p,d),Mu(Ta,d,l,s,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let h=f,v=m;h<v;h++)Ta.fromBufferAttribute(p,h),Mu(Ta,h,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Mu(i,t,e,n,s,r,a){let o=ql.distanceSqToPoint(i);if(o<e){let l=new H;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;r.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends fn{constructor(t=[],e=Ai,n,s,r,a,o,l,u,c){super(t,e,n,s,r,a,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Xn=class extends fn{constructor(t,e,n=In,s,r,a,o=We,l=We,u,c=oi,p=1){if(c!==oi&&c!==fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,c,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},wr=class extends Xn{constructor(t,e=In,n=Ai,s,r,a=We,o=We,l,u=oi){let c={width:t,height:t,depth:1},p=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,u),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},hi=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],u=[],c=[],p=[],f=0,m=0;h("z","y","x",-1,-1,n,e,t,a,r,0),h("z","y","x",1,-1,n,e,-t,a,r,1),h("x","z","y",1,1,t,n,e,s,a,2),h("x","z","y",1,-1,t,n,-e,s,a,3),h("x","y","z",1,-1,t,e,n,s,r,4),h("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ie(u,3)),this.setAttribute("normal",new ie(c,3)),this.setAttribute("uv",new ie(p,2));function h(v,d,g,y,A,w,C,T,x,M,D){let R=w/x,O=C/M,F=w/2,U=C/2,G=T/2,X=x+1,Q=M+1,q=0,ot=0,Z=new H;for(let ut=0;ut<Q;ut++){let Pt=ut*O-U;for(let zt=0;zt<X;zt++){let te=zt*R-F;Z[v]=te*y,Z[d]=Pt*A,Z[g]=G,u.push(Z.x,Z.y,Z.z),Z[v]=0,Z[d]=0,Z[g]=T>0?1:-1,c.push(Z.x,Z.y,Z.z),p.push(zt/x),p.push(1-ut/M),q+=1}}for(let ut=0;ut<M;ut++)for(let Pt=0;Pt<x;Pt++){let zt=f+Pt+X*ut,te=f+Pt+X*(ut+1),tt=f+(Pt+1)+X*(ut+1),At=f+(Pt+1)+X*ut;l.push(zt,te,At),l.push(te,tt,At),ot+=6}o.addGroup(m,ot,D),m+=ot,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Er=class i extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],u=new H,c=new Ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let m=n+p/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("normal",new ie(o,3)),this.setAttribute("uv",new ie(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Rr=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let u=this;s=Math.floor(s),r=Math.floor(r);let c=[],p=[],f=[],m=[],h=0,v=[],d=n/2,g=0;y(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(c),this.setAttribute("position",new ie(p,3)),this.setAttribute("normal",new ie(f,3)),this.setAttribute("uv",new ie(m,2));function y(){let w=new H,C=new H,T=0,x=(e-t)/n;for(let M=0;M<=r;M++){let D=[],R=M/r,O=R*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,G=U*l+o,X=Math.sin(G),Q=Math.cos(G);C.x=O*X,C.y=-R*n+d,C.z=O*Q,p.push(C.x,C.y,C.z),w.set(X,x,Q).normalize(),f.push(w.x,w.y,w.z),m.push(U,1-R),D.push(h++)}v.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let R=v[D][M],O=v[D+1][M],F=v[D+1][M+1],U=v[D][M+1];(t>0||D!==0)&&(c.push(R,O,U),T+=3),(e>0||D!==r-1)&&(c.push(O,F,U),T+=3)}u.addGroup(g,T,0),g+=T}function A(w){let C=h,T=new Ot,x=new H,M=0,D=w===!0?t:e,R=w===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,d*R,0),f.push(0,R,0),m.push(.5,.5),h++;let O=h;for(let F=0;F<=s;F++){let G=F/s*l+o,X=Math.cos(G),Q=Math.sin(G);x.x=D*Q,x.y=d*R,x.z=D*X,p.push(x.x,x.y,x.z),f.push(0,R,0),T.x=X*.5+.5,T.y=Q*.5*R+.5,m.push(T.x,T.y),h++}for(let F=0;F<s;F++){let U=C+F,G=O+F;w===!0?c.push(G,G+1,U):c.push(G+1,G,U),M+=3}u.addGroup(g,M,w===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Xa=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),u(n),c(),this.setAttribute("position",new ie(r,3)),this.setAttribute("normal",new ie(r.slice(),3)),this.setAttribute("uv",new ie(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let A=new H,w=new H,C=new H;for(let T=0;T<e.length;T+=3)m(e[T+0],A),m(e[T+1],w),m(e[T+2],C),l(A,w,C,y)}function l(y,A,w,C){let T=C+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let D=y.clone().lerp(w,M/T),R=A.clone().lerp(w,M/T),O=T-M;for(let F=0;F<=O;F++)F===0&&M===T?x[M][F]=D:x[M][F]=D.clone().lerp(R,F/O)}for(let M=0;M<T;M++)for(let D=0;D<2*(T-M)-1;D++){let R=Math.floor(D/2);D%2===0?(f(x[M][R+1]),f(x[M+1][R]),f(x[M][R])):(f(x[M][R+1]),f(x[M+1][R+1]),f(x[M+1][R]))}}function u(y){let A=new H;for(let w=0;w<r.length;w+=3)A.x=r[w+0],A.y=r[w+1],A.z=r[w+2],A.normalize().multiplyScalar(y),r[w+0]=A.x,r[w+1]=A.y,r[w+2]=A.z}function c(){let y=new H;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let w=d(y)/2/Math.PI+.5,C=g(y)/Math.PI+.5;a.push(w,1-C)}h(),p()}function p(){for(let y=0;y<a.length;y+=6){let A=a[y+0],w=a[y+2],C=a[y+4],T=Math.max(A,w,C),x=Math.min(A,w,C);T>.9&&x<.1&&(A<.2&&(a[y+0]+=1),w<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function m(y,A){let w=y*3;A.x=t[w+0],A.y=t[w+1],A.z=t[w+2]}function h(){let y=new H,A=new H,w=new H,C=new H,T=new Ot,x=new Ot,M=new Ot;for(let D=0,R=0;D<r.length;D+=9,R+=6){y.set(r[D+0],r[D+1],r[D+2]),A.set(r[D+3],r[D+4],r[D+5]),w.set(r[D+6],r[D+7],r[D+8]),T.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),C.copy(y).add(A).add(w).divideScalar(3);let O=d(C);v(T,R+0,y,O),v(x,R+2,A,O),v(M,R+4,w,O)}}function v(y,A,w,C){C<0&&y.x===1&&(a[A]=y.x-1),w.x===0&&w.z===0&&(a[A]=C/2/Math.PI+.5)}function d(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var qa=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,u;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,m=(a-c)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ot:new H);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new H,s=[],r=[],a=[],o=new H,l=new Te;for(let m=0;m<=t;m++){let h=m/t;s[m]=this.getTangentAt(h,new H)}r[0]=new H,a[0]=new H;let u=Number.MAX_VALUE,c=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=u&&(u=c,n.set(1,0,0)),p<=u&&(u=p,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let h=Math.acos(Se(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,h))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Se(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let h=1;h<=t;h++)r[h].applyMatrix4(l.makeRotationAxis(s[h],m*h)),a[h].crossVectors(s[h],r[h])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,u){s(a,o,u*(o-r),u*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,u,c,p){let f=(a-r)/u-(o-r)/(u+c)+(o-a)/c,m=(o-a)/c-(l-a)/(c+p)+(l-o)/p;f*=c,m*=c,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Su=new H,bu=new H,Ol=new Sc,zl=new Sc,kl=new Sc,zi=class extends qa{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let u,c;this.closed||o>0?u=s[(o-1)%r]:(bu.subVectors(s[0],s[1]).add(s[0]),u=bu);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Su.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Su),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,h=Math.pow(u.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(c),m);v<1e-4&&(v=1),h<1e-4&&(h=v),d<1e-4&&(d=v),Ol.initNonuniformCatmullRom(u.x,p.x,f.x,c.x,h,v,d),zl.initNonuniformCatmullRom(u.y,p.y,f.y,c.y,h,v,d),kl.initNonuniformCatmullRom(u.z,p.z,f.z,c.z,h,v,d)}else this.curveType==="catmullrom"&&(Ol.initCatmullRom(u.x,p.x,f.x,c.x,this.tension),zl.initCatmullRom(u.y,p.y,f.y,c.y,this.tension),kl.initCatmullRom(u.z,p.z,f.z,c.z,this.tension));return n.set(Ol.calc(l),zl.calc(l),kl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Cr=class i extends Xa{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Gs=class i extends De{constructor(t=[new Ot(0,-.5),new Ot(.5,0),new Ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Se(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],u=[],c=1/e,p=new H,f=new Ot,m=new H,h=new H,v=new H,d=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-d,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:d=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,m.x=g*1,m.y=-d,m.z=g*0,h.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(h)}for(let y=0;y<=e;y++){let A=n+y*c*s,w=Math.sin(A),C=Math.cos(A);for(let T=0;T<=t.length-1;T++){p.x=t[T].x*w,p.y=t[T].y,p.z=t[T].x*C,a.push(p.x,p.y,p.z),f.x=y/e,f.y=T/(t.length-1),o.push(f.x,f.y);let x=l[3*T+0]*w,M=l[3*T+1],D=l[3*T+0]*C;u.push(x,M,D)}}for(let y=0;y<e;y++)for(let A=0;A<t.length-1;A++){let w=A+y*t.length,C=w,T=w+t.length,x=w+t.length+1,M=w+1;r.push(C,T,M),r.push(x,M,T)}this.setIndex(r),this.setAttribute("position",new ie(a,3)),this.setAttribute("uv",new ie(o,2)),this.setAttribute("normal",new ie(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var di=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),u=o+1,c=l+1,p=t/o,f=e/l,m=[],h=[],v=[],d=[];for(let g=0;g<c;g++){let y=g*f-a;for(let A=0;A<u;A++){let w=A*p-r;h.push(w,-y,0),v.push(0,0,1),d.push(A/o),d.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<o;y++){let A=y+u*g,w=y+u*(g+1),C=y+1+u*(g+1),T=y+1+u*g;m.push(A,w,T),m.push(w,C,T)}this.setIndex(m),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ss=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),u=0,c=[],p=new H,f=new H,m=[],h=[],v=[],d=[];for(let g=0;g<=n;g++){let y=[],A=g/n,w=a+A*o,C=t*Math.cos(w),T=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let D=M/e,R=s+D*r;p.x=-T*Math.cos(R),p.y=C,p.z=T*Math.sin(R),h.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),d.push(D+x,1-A),y.push(u++)}c.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let A=c[g][y+1],w=c[g][y],C=c[g+1][y],T=c[g+1][y+1];(g!==0||a>0)&&m.push(A,w,T),(g!==n-1||l<Math.PI)&&m.push(w,C,T)}this.setIndex(m),this.setAttribute("position",new ie(h,3)),this.setAttribute("normal",new ie(v,3)),this.setAttribute("uv",new ie(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function ds(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Tu(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Tu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=ds(i[e]);for(let s in n)t[s]=n[s]}return t}function Tu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Xr={clone:ds,merge:pn},Wd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Be=class extends wi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Wd,this.fragmentShader=Xd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[n].value=new me().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Te().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},$a=class extends Be{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Pr=class extends wi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xo,this.normalScale=new Ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var rs=class extends wi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ya=class extends wi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function wa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ki=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Za=class extends ki{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wl:r=t,o=2*e-n;break;case Xl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wl:a=t,l=2*n-e;break;case Xl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let u=(n-e)*.5,c=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,h=(n-e)/(s-e),v=h*h,d=v*h,g=-f*d+2*f*v-f*h,y=(1+f)*d+(-1.5-2*f)*v+(-.5+f)*h+1,A=(-1-m)*d+(1.5+m)*v+.5*h,w=m*d-m*v;for(let C=0;C!==o;++C)r[C]=g*a[c+C]+y*a[u+C]+A*a[l+C]+w*a[p+C];return r}},Ja=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=(n-e)/(s-e),p=1-c;for(let f=0;f!==o;++f)r[f]=a[u+f]*p+a[l+f]*c;return r}},Ka=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qa=class extends ki{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,u=l-o,c=this.inTangents,p=this.outTangents;if(!c||!p){let h=(n-e)/(s-e),v=1-h;for(let d=0;d!==o;++d)r[d]=a[u+d]*v+a[l+d]*h;return r}let f=o*2,m=t-1;for(let h=0;h!==o;++h){let v=a[u+h],d=a[l+h],g=m*f+h*2,y=p[g],A=p[g+1],w=t*f+h*2,C=c[w],T=c[w+1],x=$d(n,e,y,C,s);r[h]=fh(x,v,A,T,d)}return r}};function fh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function $d(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=qd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Cs(e,this.TimeBufferType),this.values=Cs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Cs(t.times,Array),values:Cs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),wa(t.settings)&&(n.settings={inTangents:Cs(t.settings.inTangents,Array),outTangents:Cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ja(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case pr:e=this.InterpolantFactoryMethodDiscrete;break;case za:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break;case Gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pr;case this.InterpolantFactoryMethodLinear:return za;case this.InterpolantFactoryMethodSmooth:return Ca;case this.InterpolantFactoryMethodBezier:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;wa(this.settings)&&(wu(this.settings.inTangents,t),wu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;wa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_d(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){ce("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,u=t[o],c=t[o+1];if(u!==c&&(o!==1||u!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let h=0;h!==n;++h){let v=e[p+h];if(v!==e[f+h]||v!==e[m+h]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,u=0;u!==n;++u)e[l+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,wa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=za;var Hi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Hi.prototype.ValueTypeName="bool";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=pr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ja=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};ja.prototype.ValueTypeName="color";var to=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};to.prototype.ValueTypeName="number";var eo=class extends ki{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),u=t*o;for(let c=u+o;u!==c;u+=4)Fn.slerpFlat(r,0,a,u-o,a,u,l);return r}},Ir=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}};Ir.prototype.ValueTypeName="quaternion";Ir.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=pr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var no=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};no.prototype.ValueTypeName="vector";var io=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,p){return u.push(c,p),this},this.removeHandler=function(c){let p=u.indexOf(c);return p!==-1&&u.splice(p,2),this},this.getHandler=function(c){for(let p=0,f=u.length;p<f;p+=2){let m=u[p],h=u[p+1];if(m.global&&(m.lastIndex=0),m.test(c))return h}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ph=new io,so=class{constructor(t){this.manager=t!==void 0?t:ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};so.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=class extends an{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lr=class extends Dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hl=new Te,Eu=new H,Ru=new H,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ot(512,512),this.mapType=rn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bi,this._frameExtents=new Ot(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Eu),Ru.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ru),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===Fs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Aa=new H,Ea=new Fn,si=new H,Nr=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Aa,Ea,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,si.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Aa,Ea,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Aa,Ea,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ni=new H,Cu=new Ot,Pu=new Ot,_n=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ml*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(ml*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ni.x,Ni.y).multiplyScalar(-t/Ni.z)}getViewSize(t,e){return this.getViewBounds(t,Cu,Pu),e.subVectors(Pu,Cu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ml*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/u,s*=a.width/l,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var as=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$l=class extends ro{constructor(){super(new as(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},os=class extends Dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new $l}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Ps=-90,Is=1,Vs=class extends an{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Ps,Is,t,e);s.layers=this.layers,this.add(s);let r=new _n(Ps,Is,t,e);r.layers=this.layers,this.add(r);let a=new _n(Ps,Is,t,e);a.layers=this.layers,this.add(a);let o=new _n(Ps,Is,t,e);o.layers=this.layers,this.add(o);let l=new _n(Ps,Is,t,e);l.layers=this.layers,this.add(l);let u=new _n(Ps,Is,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let u of e)this.remove(u);if(t===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,u,c]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),h=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let d=!1;t.isWebGLRenderer===!0?d=t.state.buffers.depth.getReversed():d=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),d&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(p,f,m),t.xr.enabled=h,n.texture.needsPMREMUpdate=!0}},ao=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tc="\\[\\]\\.:\\/",Yd=new RegExp("["+Tc+"]","g"),wc="[^"+Tc+"]",Zd="[^"+Tc.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",wc),Kd=/(WCOD+)?/.source.replace("WCOD",Zd),Qd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wc),jd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wc),tf=new RegExp("^"+Jd+Kd+Qd+jd+"$"),ef=["material","materials","bones","map"],Ra=["__proto__","constructor","prototype"],Yl=class{constructor(t,e,n){let s=n||He.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},He=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let e=tf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ef.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ra.includes(n)||Ra.includes(e.objectIndex)||Ra.includes(s)||Ra.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===u){u=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};He.Composite=Yl;He.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};He.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};He.prototype.GetterByBindingType=[He.prototype._getValue_direct,He.prototype._getValue_array,He.prototype._getValue_arrayElement,He.prototype._getValue_toArray];He.prototype.SetterByBindingTypeAndVersioning=[[He.prototype._setValue_direct,He.prototype._setValue_direct_setNeedsUpdate,He.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[He.prototype._setValue_array,He.prototype._setValue_array_setNeedsUpdate,He.prototype._setValue_array_setMatrixWorldNeedsUpdate],[He.prototype._setValue_arrayElement,He.prototype._setValue_arrayElement_setNeedsUpdate,He.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[He.prototype._setValue_fromArray,He.prototype._setValue_fromArray_setNeedsUpdate,He.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Px=new Float32Array(1);var Zl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ac(i,t,e,n){let s=nf(n);switch(e){case pc:return i*t;case $s:return i*t/s.components*s.byteLength;case ho:return i*t/s.components*s.byteLength;case pi:return i*t*2/s.components*s.byteLength;case fo:return i*t*2/s.components*s.byteLength;case mc:return i*t*3/s.components*s.byteLength;case Yn:return i*t*4/s.components*s.byteLength;case po:return i*t*4/s.components*s.byteLength;case Or:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case kr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(i,16)*Math.max(t,8)/4;case mo:case xo:return Math.max(i,8)*Math.max(t,8)/2;case _o:case yo:case So:case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Mo:case Gr:case To:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Uo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Oo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zo:case ko:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Go:case Vo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case Wo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nf(i){switch(i){case rn:case uc:return{byteLength:1,components:1};case qs:case hc:case on:return{byteLength:2,components:1};case co:case uo:return{byteLength:2,components:4};case In:case lo:case yn:return{byteLength:4,components:1};case dc:case fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hf(i){let t=new WeakMap;function e(l,u){let c=l.array,p=l.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,c,p),l.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,u,c){let p=u.array,f=u.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,p);else{f.sort(s);let m=0;for(let h=1;h<f.length;h++){let v=f[m],d=f[h];d.start<=v.start+v.count+1?v.count=Math.max(v.count,d.start+d.count-v.start):(++m,f[m]=d)}f.length=m+1;for(let h=0,v=f.length;h<v;h++){let d=f[h];i.bufferSubData(c,d.start*p.BYTES_PER_ELEMENT,p,d.start,d.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=t.get(l);u&&(i.deleteBuffer(u.buffer),t.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,u),c.version=l.version}}return{get:r,remove:a,update:o}}var df=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ff=`#ifdef USE_ALPHAHASH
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
#endif`,pf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vf=`#ifdef USE_AOMAP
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
#endif`,_f=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yf=`#ifdef USE_BATCHING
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
#endif`,Mf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wf=`#ifdef USE_IRIDESCENCE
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
#endif`,Af=`#ifdef USE_BUMPMAP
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
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,If=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Df=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ff=`#define PI 3.141592653589793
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
} // validated`,Uf=`vec3 transformedNormal = objectNormal;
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
#endif`,Bf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Of=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Wf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xf=`#ifdef USE_ENVMAP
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
#endif`,qf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$f=`#ifdef USE_ENVMAP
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
#endif`,Yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qf=`#ifdef USE_GRADIENTMAP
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
}`,jf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ip=`#ifdef USE_ANISOTROPY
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
#endif`,sp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`uniform sampler2D dfgLUT;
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
}`,up=`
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mp=`#if defined( USE_POINTS_UV )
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
#endif`,Sp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,Rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ip=`#ifndef FLAT_SHADED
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
#endif`,Lp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
#endif`,Up=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bp=`#ifdef USE_CLEARCOATMAP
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
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wp=`#ifdef DITHERING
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
#endif`,qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
}`,Kp=`#ifdef USE_SKINNING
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
#endif`,jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tm=`#ifdef USE_SKINNING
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
#endif`,em=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,nm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,im=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rm=`#ifdef USE_TRANSMISSION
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
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,um=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hm=`varying vec2 vUv;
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
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform float backgroundBlurriness;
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
}`,mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gm=`uniform samplerCube tCube;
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
}`,vm=`#if DEPTH_PACKING == 3200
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
}`,ym=`#define DISTANCE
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
}`,Mm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`uniform float scale;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`#define LAMBERT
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
}`,Rm=`#define LAMBERT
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
}`,Cm=`#define MATCAP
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
}`,Pm=`#define MATCAP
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
}`,Im=`#define NORMAL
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
}`,Lm=`#define PHONG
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
}`,Um=`#define STANDARD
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
}`,Bm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform float rotation;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Me={alphahash_fragment:df,alphahash_pars_fragment:ff,alphamap_fragment:pf,alphamap_pars_fragment:mf,alphatest_fragment:gf,alphatest_pars_fragment:xf,aomap_fragment:vf,aomap_pars_fragment:_f,batching_pars_vertex:yf,batching_vertex:Mf,begin_vertex:Sf,beginnormal_vertex:bf,bsdfs:Tf,iridescence_fragment:wf,bumpmap_pars_fragment:Af,clipping_planes_fragment:Ef,clipping_planes_pars_fragment:Rf,clipping_planes_pars_vertex:Cf,clipping_planes_vertex:Pf,color_fragment:If,color_pars_fragment:Df,color_pars_vertex:Lf,color_vertex:Nf,common:Ff,defaultnormal_vertex:Uf,displacementmap_pars_vertex:Bf,displacementmap_vertex:Of,emissivemap_fragment:zf,emissivemap_pars_fragment:kf,colorspace_fragment:Hf,colorspace_pars_fragment:Gf,envmap_fragment:Vf,envmap_common_pars_fragment:Wf,envmap_pars_fragment:Xf,envmap_pars_vertex:qf,envmap_physical_pars_fragment:ip,envmap_vertex:$f,fog_vertex:Yf,fog_pars_vertex:Zf,fog_fragment:Jf,fog_pars_fragment:Kf,gradientmap_pars_fragment:Qf,lightmap_pars_fragment:jf,lights_lambert_fragment:tp,lights_lambert_pars_fragment:ep,lights_pars_begin:np,lights_toon_fragment:sp,lights_toon_pars_fragment:rp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:hp,lights_fragment_end:dp,lightprobes_pars_fragment:fp,logdepthbuf_fragment:pp,logdepthbuf_pars_fragment:mp,logdepthbuf_pars_vertex:gp,logdepthbuf_vertex:xp,map_fragment:vp,map_pars_fragment:_p,map_particle_fragment:yp,map_particle_pars_fragment:Mp,metalnessmap_fragment:Sp,metalnessmap_pars_fragment:bp,morphinstance_vertex:Tp,morphcolor_vertex:wp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Ep,morphtarget_vertex:Rp,normal_fragment_begin:Cp,normal_fragment_maps:Pp,normal_pars_fragment:Ip,normal_pars_vertex:Dp,normal_vertex:Lp,normalmap_pars_fragment:Np,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Up,clearcoat_pars_fragment:Bp,iridescence_pars_fragment:Op,opaque_fragment:zp,packing:kp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Vp,dithering_pars_fragment:Wp,roughnessmap_fragment:Xp,roughnessmap_pars_fragment:qp,shadowmap_pars_fragment:$p,shadowmap_pars_vertex:Yp,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:Kp,skinning_pars_vertex:Qp,skinning_vertex:jp,skinnormal_vertex:tm,specularmap_fragment:em,specularmap_pars_fragment:nm,tonemapping_fragment:im,tonemapping_pars_fragment:sm,transmission_fragment:rm,transmission_pars_fragment:am,uv_pars_fragment:om,uv_pars_vertex:lm,uv_vertex:cm,worldpos_vertex:um,background_vert:hm,background_frag:dm,backgroundCube_vert:fm,backgroundCube_frag:pm,cube_vert:mm,cube_frag:gm,depth_vert:xm,depth_frag:vm,distance_vert:_m,distance_frag:ym,equirect_vert:Mm,equirect_frag:Sm,linedashed_vert:bm,linedashed_frag:Tm,meshbasic_vert:wm,meshbasic_frag:Am,meshlambert_vert:Em,meshlambert_frag:Rm,meshmatcap_vert:Cm,meshmatcap_frag:Pm,meshnormal_vert:Im,meshnormal_frag:Dm,meshphong_vert:Lm,meshphong_frag:Nm,meshphysical_vert:Fm,meshphysical_frag:Um,meshtoon_vert:Bm,meshtoon_frag:Om,points_vert:zm,points_frag:km,shadow_vert:Hm,shadow_frag:Gm,sprite_vert:Vm,sprite_frag:Wm},Yr=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new hi(5,5,5),r=new Be({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:cs});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===Ei&&(e.minFilter=tn),new Vs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Vs(1,10,null),this._boxMesh=new ze(new hi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ai||t.mapping===Wi?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Jo(i,t,e){return new Yr(i,{minFilter:Ei,generateMipmaps:t,type:on,colorSpace:mr,depthBuffer:e})}function Js(i,t,e){return new Be({name:i,uniforms:t,vertexShader:Me.cube_vert,fragmentShader:e,side:en,blending:cs,depthTest:!1,depthWrite:!1})}function mh(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function gh(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xm=256,xh=256,qm=512,Cc=class{constructor(t){this._cubeMapGenerator=new Zo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qo(6/r),16),Xm),o=Math.min(2*a,xh),l=2/o,u=2/a,c=Math.max(Math.sqrt(Math.max(r*r-u*u/3-l*l/6,0)),.25*u);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Jo(a,!1,!1),n.texture.minFilter=tn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=$m());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ai||t.mapping===Wi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(qo(s),xh),qm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Jo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function $m(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ut={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new me}},envmap:{envMap:{value:null},envMapRotation:{value:new me},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new me}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new me}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new me},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new me},normalScale:{value:new Ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new me},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new me}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new me}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new me}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0},uvTransform:{value:new me}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new me},alphaMap:{value:null},alphaMapTransform:{value:new me},alphaTest:{value:0}}},gi={basic:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:Me.meshbasic_vert,fragmentShader:Me.meshbasic_frag},lambert:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Me.meshlambert_vert,fragmentShader:Me.meshlambert_frag},phong:{uniforms:pn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Me.meshphong_vert,fragmentShader:Me.meshphong_frag},standard:{uniforms:pn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag},toon:{uniforms:pn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new de(0)}}]),vertexShader:Me.meshtoon_vert,fragmentShader:Me.meshtoon_frag},matcap:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:Me.meshmatcap_vert,fragmentShader:Me.meshmatcap_frag},points:{uniforms:pn([Ut.points,Ut.fog]),vertexShader:Me.points_vert,fragmentShader:Me.points_frag},dashed:{uniforms:pn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Me.linedashed_vert,fragmentShader:Me.linedashed_frag},depth:{uniforms:pn([Ut.common,Ut.displacementmap]),vertexShader:Me.depth_vert,fragmentShader:Me.depth_frag},normal:{uniforms:pn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:Me.meshnormal_vert,fragmentShader:Me.meshnormal_frag},sprite:{uniforms:pn([Ut.sprite,Ut.fog]),vertexShader:Me.sprite_vert,fragmentShader:Me.sprite_frag},background:{uniforms:{uvTransform:{value:new me},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Me.background_vert,fragmentShader:Me.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new me}},vertexShader:Me.backgroundCube_vert,fragmentShader:Me.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Me.cube_vert,fragmentShader:Me.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Me.equirect_vert,fragmentShader:Me.equirect_frag},distance:{uniforms:pn([Ut.common,Ut.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Me.distance_vert,fragmentShader:Me.distance_frag},shadow:{uniforms:pn([Ut.lights,Ut.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Me.shadow_vert,fragmentShader:Me.shadow_frag}};gi.physical={uniforms:pn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new me},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new me},clearcoatNormalScale:{value:new Ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new me},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new me},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new me},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new me},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new me},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new me},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new me},transmissionSamplerSize:{value:new Ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new me},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new me},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new me},anisotropyVector:{value:new Ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new me}}]),vertexShader:Me.meshphysical_vert,fragmentShader:Me.meshphysical_frag};var $o={r:0,b:0,g:0},Ym=new Te,Bh=new me;Bh.set(-1,0,0,0,1,0,0,0,1);function Zm(i,t,e,n,s,r){let a=new de(0),o=s===!0?0:1,l,u,c=null,p=0,f=null,m=new WeakMap,h=null;function v(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===Ai||x===Wi||x===Ur||x===Br)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=d(C):T=t.get(T)}return T}function d(C){let T=C.background,x=m.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(C,x));let M=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==M){let D=T.image;if(!(D&&(T.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;h===null&&(h=new Cc(i)),x.renderTarget=h.fromTexture(T,M,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(C){let T=!1,x=v(C);x===null?A(a,o):x&&x.isColor&&(A(x,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(C,T){let x=v(T);x&&x.isCubeTexture?(u===void 0&&(u=new ze(new hi(1,1,1),new Be({name:"BackgroundCubeMaterial",uniforms:ds(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ym.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(Bh),u.material.toneMapped=we.getTransfer(x.colorSpace)!==Pe,(c!==x||p!==x.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,c=x,p=x.version,f=i.toneMapping),u.layers.enableAll(),C.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ze(new di(2,2),new Be({name:"BackgroundMaterial",uniforms:ds(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:Vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=we.getTransfer(x.colorSpace)!==Pe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function A(C,T){C.getRGB($o,bc(i)),e.buffers.color.setClear($o.r,$o.g,$o.b,T,r)}function w(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,h!==null&&(h.dispose(),h=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,A(a,o)},render:g,addToRenderList:y,dispose:w}}function Jm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(O,F,U,G,X){let Q=!1,q=p(O,G,U,F);r!==q&&(r=q,u(r.object)),Q=m(O,G,U,X),Q&&h(O,G,U,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,w(O,F,U,G),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function u(O){return i.bindVertexArray(O)}function c(O){return i.deleteVertexArray(O)}function p(O,F,U,G){let X=G.wireframe===!0,Q=n[F.id];Q===void 0&&(Q={},n[F.id]=Q);let q=O.isInstancedMesh===!0?O.id:0,ot=Q[q];ot===void 0&&(ot={},Q[q]=ot);let Z=ot[U.id];Z===void 0&&(Z={},ot[U.id]=Z);let ut=Z[X];return ut===void 0&&(ut=f(l()),Z[X]=ut),ut}function f(O){let F=[],U=[],G=[];for(let X=0;X<e;X++)F[X]=0,U[X]=0,G[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:G,object:O,attributes:{},index:null}}function m(O,F,U,G){let X=r.attributes,Q=F.attributes,q=0,ot=U.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let Pt=X[Z],zt=Q[Z];if(zt===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(zt=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(zt=O.instanceColor)),Pt===void 0||Pt.attribute!==zt||zt&&Pt.data!==zt.data)return!0;q++}return r.attributesNum!==q||r.index!==G}function h(O,F,U,G){let X={},Q=F.attributes,q=0,ot=U.getAttributes();for(let Z in ot)if(ot[Z].location>=0){let Pt=Q[Z];Pt===void 0&&(Z==="instanceMatrix"&&O.instanceMatrix&&(Pt=O.instanceMatrix),Z==="instanceColor"&&O.instanceColor&&(Pt=O.instanceColor));let zt={};zt.attribute=Pt,Pt&&Pt.data&&(zt.data=Pt.data),X[Z]=zt,q++}r.attributes=X,r.attributesNum=q,r.index=G}function v(){let O=r.newAttributes;for(let F=0,U=O.length;F<U;F++)O[F]=0}function d(O){g(O,0)}function g(O,F){let U=r.newAttributes,G=r.enabledAttributes,X=r.attributeDivisors;U[O]=1,G[O]===0&&(i.enableVertexAttribArray(O),G[O]=1),X[O]!==F&&(i.vertexAttribDivisor(O,F),X[O]=F)}function y(){let O=r.newAttributes,F=r.enabledAttributes;for(let U=0,G=F.length;U<G;U++)F[U]!==O[U]&&(i.disableVertexAttribArray(U),F[U]=0)}function A(O,F,U,G,X,Q,q){q===!0?i.vertexAttribIPointer(O,F,U,X,Q):i.vertexAttribPointer(O,F,U,G,X,Q)}function w(O,F,U,G){v();let X=G.attributes,Q=U.getAttributes(),q=F.defaultAttributeValues;for(let ot in Q){let Z=Q[ot];if(Z.location>=0){let ut=X[ot];if(ut===void 0&&(ot==="instanceMatrix"&&O.instanceMatrix&&(ut=O.instanceMatrix),ot==="instanceColor"&&O.instanceColor&&(ut=O.instanceColor)),ut!==void 0){let Pt=ut.normalized,zt=ut.itemSize,te=t.get(ut);if(te===void 0)continue;let tt=te.buffer,At=te.type,Ht=te.bytesPerElement,Zt=At===i.INT||At===i.UNSIGNED_INT||ut.gpuType===lo;if(ut.isInterleavedBufferAttribute){let Dt=ut.data,Vt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Ee=ut.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let Yt=0;Yt<Z.locationSize;Yt++)g(Z.location+Yt,Dt.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let Yt=0;Yt<Z.locationSize;Yt++)d(Z.location+Yt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Yt=0;Yt<Z.locationSize;Yt++)A(Z.location+Yt,zt/Z.locationSize,At,Pt,Vt*Ht,(Ee+zt/Z.locationSize*Yt)*Ht,Zt)}else{if(ut.isInstancedBufferAttribute){for(let Dt=0;Dt<Z.locationSize;Dt++)g(Z.location+Dt,ut.meshPerAttribute);O.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let Dt=0;Dt<Z.locationSize;Dt++)d(Z.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Dt=0;Dt<Z.locationSize;Dt++)A(Z.location+Dt,zt/Z.locationSize,At,Pt,zt*Ht,zt/Z.locationSize*Dt*Ht,Zt)}}else if(q!==void 0){let Pt=q[ot];if(Pt!==void 0)switch(Pt.length){case 2:i.vertexAttrib2fv(Z.location,Pt);break;case 3:i.vertexAttrib3fv(Z.location,Pt);break;case 4:i.vertexAttrib4fv(Z.location,Pt);break;default:i.vertexAttrib1fv(Z.location,Pt)}}}}y()}function C(){D();for(let O in n){let F=n[O];for(let U in F){let G=F[U];for(let X in G){let Q=G[X];for(let q in Q)c(Q[q].object),delete Q[q];delete G[X]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let U in F){let G=F[U];for(let X in G){let Q=G[X];for(let q in Q)c(Q[q].object),delete Q[q];delete G[X]}}delete n[O.id]}function x(O){for(let F in n){let U=n[F];for(let G in U){let X=U[G];if(X[O.id]===void 0)continue;let Q=X[O.id];for(let q in Q)c(Q[q].object),delete Q[q];delete X[O.id]}}}function M(O){for(let F in n){let U=n[F],G=O.isInstancedMesh===!0?O.id:0,X=U[G];if(X!==void 0){for(let Q in X){let q=X[Q];for(let ot in q)c(q[ot].object),delete q[ot];delete X[Q]}delete U[G],Object.keys(U).length===0&&delete n[F]}}}function D(){R(),a=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:d,disableUnusedAttributes:y}}function Km(i,t,e){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,c){c!==0&&(i.drawArraysInstanced(n,l,u,c),e.update(u,n,c))}function o(l,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,c);let f=0;for(let m=0;m<c;m++)f+=u[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Qm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Yn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===on&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==rn&&x!==yn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",c=l(u);c!==u&&(ue("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),h=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:h,maxTextureSize:v,maxCubemapSize:d,maxAttributes:g,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:w,maxSamples:C,samples:T}}function jm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Wn,o=new me,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=c(p,f,0)},this.setState=function(p,f,m){let h=p.clippingPlanes,v=p.clipIntersection,d=p.clipShadows,g=i.get(p);if(!s||h===null||h.length===0||r&&!d)r?c(null):u();else{let y=r?0:n,A=y*4,w=g.clippingState||null;l.value=w,w=c(h,f,A,m);for(let C=0;C!==A;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function u(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(p,f,m,h){let v=p!==null?p.length:0,d=null;if(v!==0){if(d=l.value,h!==!0||d===null){let g=m+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(d===null||d.length<g)&&(d=new Float32Array(g));for(let A=0,w=m;A!==v;++A,w+=4)a.copy(p[A]).applyMatrix4(y,o),a.normal.toArray(d,w),d[w+3]=a.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,d}}var vh=256,t0=3,e0=20,Oh=256,zh=16,n0=3,i0=new H,s0=new de,Zs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Zo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=i0}=r,l=this._renderer;this._setSize(a);let u=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,h=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(s0));let d=new Vs(n,s,c);return d.position.copy(o),d.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=h,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vh,qo(t))}_fromTexture(t,e){t.mapping===Ai||t.mapping===Wi?this._setSize(t.image.length===0?vh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Jo(t,!1,!1),n=Math.log2(t)-t0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Jo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=r0(),this._integrationMaterial=a0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/zh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-n0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Oh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=o0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function r0(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Oh}u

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
	`)}function a0(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:zh}},`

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
	`)}function o0(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${e0}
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
	`)}function l0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ur||m===Br)if(t.has(f)){let h=t.get(f).texture;return o(h,f.mapping)}else{let h=f.image;if(h&&h.height>0){let v=new Yr(h.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",u),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,h=m===Ur||m===Br,v=m===Ai||m===Wi;if(h||v){let d=e.get(f),g=d!==void 0?d.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Zs(i)),d=h?n.fromEquirectangular(f,d):n.fromCubemap(f,d),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),d.texture;if(d!==void 0)return d.texture;{let y=f.image;return h&&y&&y.height>0||v&&y&&l(y)?(n===null&&(n=new Zs(i)),d=h?n.fromEquirectangular(f):n.fromCubemap(f),d.texture.pmremVersion=f.pmremVersion,e.set(f,d),f.addEventListener("dispose",c),d.texture):null}}}return f}function o(f,m){return m===Ur?f.mapping=Ai:m===Br&&(f.mapping=Wi),f}function l(f){let m=0,h=6;for(let v=0;v<h;v++)f[v]!==void 0&&m++;return m===h}function u(f){let m=f.target;m.removeEventListener("dispose",u);let h=t.get(m);h!==void 0&&(t.delete(m),h.dispose())}function c(f){let m=f.target;m.removeEventListener("dispose",c);let h=e.get(m);h!==void 0&&(e.delete(m),h.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function c0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ai("WebGLRenderer: "+n+" extension not supported."),s}}}function u0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&t.remove(h.index);for(let d in h.attributes)t.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let v=r.get(h);v&&(t.remove(v),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function u(h,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(h){let v=h.attributes;for(let d in v)t.update(v[d],i.ARRAY_BUFFER)}function p(h){let v=h.index,d=h.attributes.position,g=0;if(d===void 0)return;let y=v!==null?v.count:d.count-1,A=d.count>=65535?Ui:ks,w=new A(Math.ceil(y/3)*6,1),C=w.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,D=0;M<y;M+=3){let R=x[M+0],O=x[M+1],F=x[M+2];C[D++]=R,C[D++]=O,C[D++]=O,C[D++]=F,C[D++]=F,C[D++]=R}}else{g=d.version;for(let x=0,M=0;x<y;x+=3){let D=x+0,R=x+1,O=x+2;C[M++]=D,C[M++]=R,C[M++]=R,C[M++]=O,C[M++]=O,C[M++]=D}}w.version=g;let T=r.get(h);T&&t.remove(T),r.set(h,w)}function f(h){let v=r.get(h);if(v){let d=h.index;d!==null&&v.version<d.version&&p(h)}else p(h);return r.get(h)}function m(){for(let h in s){let v=s[h].deref();v!==void 0&&l(v)}}return{get:u,update:c,getWireframeAttribute:f,dispose:m}}function h0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function u(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),e.update(f,n,m))}function c(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let v=0;for(let d=0;d<m;d++)v+=f[d];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function d0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function f0(i,t,e){let n=new WeakMap,s=new Ie;function r(a,o,l){let u=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==p){let D=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",D)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,h=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],A=0;m===!0&&(A=1),h===!0&&(A=2),v===!0&&(A=3);let w=o.attributes.position.count*A,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*C*4*p),x=new vr(T,w,C,p);x.type=yn,x.needsUpdate=!0;let M=A*4;for(let R=0;R<p;R++){let O=d[R],F=g[R],U=y[R],G=w*C*4*R;for(let X=0;X<O.count;X++){let Q=X*M;m===!0&&(s.fromBufferAttribute(O,X),T[G+Q+0]=s.x,T[G+Q+1]=s.y,T[G+Q+2]=s.z,T[G+Q+3]=0),h===!0&&(s.fromBufferAttribute(F,X),T[G+Q+4]=s.x,T[G+Q+5]=s.y,T[G+Q+6]=s.z,T[G+Q+7]=0),v===!0&&(s.fromBufferAttribute(U,X),T[G+Q+8]=s.x,T[G+Q+9]=s.y,T[G+Q+10]=s.z,T[G+Q+11]=U.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new Ot(w,C)},n.set(o,f),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];let h=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",h),l.getUniforms().setValue(i,"morphTargetInfluences",u)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function p0(i,t,e,n,s){let r=new WeakMap;function a(u){let c=s.render.frame,p=u.geometry,f=t.get(u,p);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),r.get(u)!==c&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,c))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var m0={[ec]:"LINEAR_TONE_MAPPING",[nc]:"REINHARD_TONE_MAPPING",[ic]:"CINEON_TONE_MAPPING",[sc]:"ACES_FILMIC_TONE_MAPPING",[ac]:"AGX_TONE_MAPPING",[oc]:"NEUTRAL_TONE_MAPPING",[rc]:"CUSTOM_TONE_MAPPING"};function g0(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new De;c.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ie([0,2,0,0,2,0],2));let p=new $a({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ze(c,p),m=new as(-1,1,1,-1,0,1),h=null,v=null,d=!1,g,y=null,A=[],w=!1,C=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let M=0;M<A.length;M++){let D=A[M];D.setSize&&D.setSize(T,x)}},this.setEffects=function(T){A=T,w=A.length>0&&A[0].isRenderPass===!0;let x=a.width,M=a.height;A.length>0&&o===null&&(o=new Ke(x,M,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(x,M,{type:on,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&A.some(R=>R.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&u===null&&(u=new Xn(x,M),r===!0&&(u.format=fi,u.type=hs)),a.dispose(),a.depthTexture=D?u:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let R=0;R<A.length;R++){let O=A[R];O.setSize&&O.setSize(x,M),D&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(u)}},this.begin=function(T,x){if(d||T.toneMapping===Bn&&A.length===0)return!1;if(y=x,x!==null){let M=x.width,D=x.height;(a.width!==M||a.height!==D)&&this.setSize(M,D)}return w===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Bn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,d=!0;let x=performance.now(),M=(x-C)/1e3;C=x;let D=a,R=o;for(let O=0;O<A.length;O++){let F=A[O];F.enabled!==!1&&(F.render(T,R,D,M),F.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(h!==T.outputColorSpace||v!==T.toneMapping){h=T.outputColorSpace,v=T.toneMapping,p.defines={},we.getTransfer(h)===Pe&&(p.defines.SRGB_TRANSFER="");let O=m0[v];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=D.texture,T.setRenderTarget(y),T.render(f,m),y=null,d=!1},this.isCompositing=function(){return d},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),p.dispose()}}var kh=new fn,Hh=new Xn(1,1),Gh=new wr(1),Vh=new vr,Wh=new Fi,Xh=new Tr,_h=[],yh=[],Mh=new Float32Array(16),Sh=new Float32Array(9),bh=new Float32Array(4);function Ks(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function nn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qo(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2fv(this.addr,t),sn(e,t)}}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;i.uniform3fv(this.addr,t),sn(e,t)}}function y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4fv(this.addr,t),sn(e,t)}}function M0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),sn(e,n)}}function S0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Sh.set(n),i.uniformMatrix3fv(this.addr,!1,Sh),sn(e,n)}}function b0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(nn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,n))return;Mh.set(n),i.uniformMatrix4fv(this.addr,!1,Mh),sn(e,n)}}function T0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function w0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2iv(this.addr,t),sn(e,t)}}function A0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3iv(this.addr,t),sn(e,t)}}function E0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4iv(this.addr,t),sn(e,t)}}function R0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function C0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;i.uniform2uiv(this.addr,t),sn(e,t)}}function P0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;i.uniform3uiv(this.addr,t),sn(e,t)}}function I0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;i.uniform4uiv(this.addr,t),sn(e,t)}}function jo(i){return i.version===0&&(i.compareFunction=vc,i.needsUpdate=!0),i}function D0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jo(Hh):r=kh,e.setTexture2D(t||r,s)}function L0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function N0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jo(Gh):r=Xh,e.setTextureCube(t||r,s)}function F0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vh,s)}function U0(i){switch(i){case 5126:return x0;case 35664:return v0;case 35665:return _0;case 35666:return y0;case 35674:return M0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return T0;case 35667:case 35671:return w0;case 35668:case 35672:return A0;case 35669:case 35673:return E0;case 5125:return R0;case 36294:return C0;case 36295:return P0;case 36296:return I0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return L0;case 35680:case 36300:case 36308:case 36293:return N0;case 36289:case 36303:case 36311:case 36292:return F0}}function B0(i,t){i.uniform1fv(this.addr,t)}function O0(i,t){let e=Ks(t,this.size,2);i.uniform2fv(this.addr,e)}function z0(i,t){let e=Ks(t,this.size,3);i.uniform3fv(this.addr,e)}function k0(i,t){let e=Ks(t,this.size,4);i.uniform4fv(this.addr,e)}function H0(i,t){let e=Ks(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function G0(i,t){let e=Ks(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function V0(i,t){let e=Ks(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W0(i,t){i.uniform1iv(this.addr,t)}function X0(i,t){i.uniform2iv(this.addr,t)}function q0(i,t){i.uniform3iv(this.addr,t)}function $0(i,t){i.uniform4iv(this.addr,t)}function Y0(i,t){i.uniform1uiv(this.addr,t)}function Z0(i,t){i.uniform2uiv(this.addr,t)}function J0(i,t){i.uniform3uiv(this.addr,t)}function K0(i,t){i.uniform4uiv(this.addr,t)}function Q0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=jo(Hh):a=kh;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function j0(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wh,r[a])}function tg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=jo(Gh):a=Xh;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function eg(i,t,e){let n=this.cache,s=t.length,r=Qo(e,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vh,r[a])}function ng(i){switch(i){case 5126:return B0;case 35664:return O0;case 35665:return z0;case 35666:return k0;case 35674:return H0;case 35675:return G0;case 35676:return V0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return q0;case 35669:case 35673:return $0;case 5125:return Y0;case 36294:return Z0;case 36295:return J0;case 36296:return K0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return j0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Pc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=U0(e.type)}},Ic=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},Dc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ec=/(\w+)(\])?(\[|\.)?/g;function Th(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(Ec.lastIndex=0;;){let r=Ec.exec(n),a=Ec.lastIndex,o=r[1],l=r[2]==="]",u=r[3];if(l&&(o=o|0),u===void 0||u==="["&&a+2===s){Th(e,u===void 0?new Pc(o,i,t):new Ic(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Dc(o),Th(e,p)),e=p}}}var Ys=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ig(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function wh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ah=new me;function og(i){we._getMatrix(Ah,we.workingColorSpace,i);let t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case gr:return[t,"LinearTransferOETF"];case Pe:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ag(i.getShaderSource(t),o)}else return r}function lg(i,t){let e=og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var cg={[ec]:"Linear",[nc]:"Reinhard",[ic]:"Cineon",[sc]:"ACESFilmic",[ac]:"AgX",[oc]:"Neutral",[rc]:"Custom"};function ug(i,t){let e=cg[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yo=new H;function hg(){we.getLuminanceCoefficients(Yo);let i=Yo.x.toFixed(4),t=Yo.y.toFixed(4),e=Yo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function pg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function $r(i){return i!==""}function Rh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ch(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var mg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lc(i){return i.replace(mg,gg)}function gg(i,t){let e=Me[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Lc(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ph(i){return i.replace(xg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ih(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var _g={[ls]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function yg(i){return _g[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[Wi]:"ENVMAP_MODE_REFRACTION"};function Sg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var bg={[tc]:"ENVMAP_BLENDING_MULTIPLY",[Ju]:"ENVMAP_BLENDING_MIX",[Ku]:"ENVMAP_BLENDING_ADD"};function Tg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":bg[i.combine]||"ENVMAP_BLENDING_NONE"}function wg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yg(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Sg(e),p=Tg(e),f=dg(e),m=fg(r),h=s.createProgram(),v,d,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),v.length>0&&(v+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter($r).join(`
`),d.length>0&&(d+=`
`)):(v=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),d=[Ih(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Me.tonemapping_pars_fragment:"",e.toneMapping!==Bn?ug("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Me.colorspace_pars_fragment,lg("linearToOutputTexel",e.outputColorSpace),hg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter($r).join(`
`)),a=Lc(a),a=Rh(a,e),a=Ch(a,e),o=Lc(o),o=Rh(o,e),o=Ch(o,e),a=Ph(a),o=Ph(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,d=["#define varying in",e.glslVersion===_c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=g+v+a,A=g+d+o,w=wh(s,s.VERTEX_SHADER,y),C=wh(s,s.FRAGMENT_SHADER,A);s.attachShader(h,w),s.attachShader(h,C),e.index0AttributeName!==void 0?s.bindAttribLocation(h,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(h,0,"position"),s.linkProgram(h);function T(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(h)||"",F=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(C)||"",G=O.trim(),X=F.trim(),Q=U.trim(),q=!0,ot=!0;if(s.getProgramParameter(h,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,h,w,C);else{let Z=Eh(s,w,"vertex"),ut=Eh(s,C,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(h,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+Z+`
`+ut)}else G!==""?ue("WebGLProgram: Program Info Log:",G):(X===""||Q==="")&&(ot=!1);ot&&(R.diagnostics={runnable:q,programLog:G,vertexShader:{log:X,prefix:v},fragmentShader:{log:Q,prefix:d}})}s.deleteShader(w),s.deleteShader(C),x=new Ys(s,h),M=pg(s,h)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(h,sg)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(h),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=w,this.fragmentShader=C,this}var Ag=0,Nc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fc(t),e.set(t,n)),n}},Fc=class{constructor(t){this.id=Ag++,this.code=t,this.usedTimes=0}};function Eg(i){return i===pi||i===Gr||i===Vr}function Rg(i,t,e,n,s,r){let a=new _r,o=new Nc,l=new Set,u=[],c=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function h(x,M,D,R,O,F){let U=R.fog,G=O.geometry,X=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||X,Q),ot=f[x.type],Z=n.precision;x.precision!==null&&(Z=n.getMaxPrecision(x.precision),Z!==x.precision&&ue("WebGLProgram.getParameters:",x.precision,"not supported, using",Z,"instead."));let ut=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Pt=ut!==void 0?ut.length:0,zt=0;G.morphAttributes.position!==void 0&&(zt=1),G.morphAttributes.normal!==void 0&&(zt=2),G.morphAttributes.color!==void 0&&(zt=3);let te,tt,At,Ht;if(ot){let nt=gi[ot];te=nt.vertexShader,tt=nt.fragmentShader}else{te=x.vertexShader,tt=x.fragmentShader;let nt=o.getVertexShaderStage(x),Tt=o.getFragmentShaderStage(x);o.update(x,nt,Tt),At=nt.id,Ht=Tt.id}let Zt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Vt=O.isInstancedMesh===!0,Ee=O.isBatchedMesh===!0,Yt=!!x.map,xe=!!x.matcap,be=!!q,J=be&&q.isPMREMTexture===!0,_t=!!x.aoMap,yt=!!x.lightMap,Gt=!!x.bumpMap&&x.wireframe===!1,Nt=!!x.normalMap,Xt=!!x.displacementMap,qt=!!x.emissiveMap,Qt=!!x.metalnessMap,_e=!!x.roughnessMap,Ae=x.anisotropy>0,z=x.clearcoat>0,Le=x.diffuseRoughness>0,oe=x.dispersion>0,Jt=x.retroreflectivity>0,mt=x.iridescence>0,ae=x.sheen>0,Wt=x.transmission>0,re=Ae&&!!x.anisotropyMap,I=z&&!!x.clearcoatMap,S=z&&!!x.clearcoatNormalMap,V=z&&!!x.clearcoatRoughnessMap,dt=Le&&!!x.diffuseRoughnessMap,lt=mt&&!!x.iridescenceMap,bt=mt&&!!x.iridescenceThicknessMap,Rt=ae&&!!x.sheenColorMap,j=ae&&!!x.sheenRoughnessMap,st=!!x.specularMap,Et=!!x.specularColorMap,kt=!!x.specularIntensityMap,N=Wt&&!!x.transmissionMap,it=Wt&&!!x.thicknessMap,ft=!!x.gradientMap,xt=!!x.alphaMap,Ct=x.alphaTest>0,Lt=!!x.alphaHash,ee=!!x.extensions,B=Bn;x.toneMapped&&(Zt===null||Zt.isXRRenderTarget===!0)&&(B=i.toneMapping);let rt=J?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,at={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:te,fragmentShader:tt,defines:x.defines,customVertexShaderID:At,customFragmentShaderID:Ht,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Z,batching:Ee,batchingColor:Ee&&O._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&O.instanceColor!==null,instancingMorph:Vt&&O.morphTexture!==null,outputColorSpace:Zt===null?i.outputColorSpace:Zt.isXRRenderTarget===!0?Zt.texture.colorSpace:we.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Yt,matcap:xe,envMap:be,envMapMode:be&&q.mapping,envMapPMREM:J,envMapMaxLod:J?rt.length-1:null,envMapSize:J?rt[0].width:null,aoMap:_t,lightMap:yt,bumpMap:Gt,normalMap:Nt,displacementMap:Xt,emissiveMap:qt,normalMapObjectSpace:Nt&&x.normalMapType===th,normalMapTangentSpace:Nt&&x.normalMapType===Xo,packedNormalMap:Nt&&x.normalMapType===Xo&&Eg(x.normalMap.format),metalnessMap:Qt,roughnessMap:_e,anisotropy:Ae,anisotropyMap:re,clearcoat:z,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:Le,diffuseRoughnessMap:dt,dispersion:oe,retroreflection:Jt,iridescence:mt,iridescenceMap:lt,iridescenceThicknessMap:bt,sheen:ae,sheenColorMap:Rt,sheenRoughnessMap:j,specularMap:st,specularColorMap:Et,specularIntensityMap:kt,transmission:Wt,transmissionMap:N,thicknessMap:it,gradientMap:ft,opaque:x.transparent===!1&&x.blending===Xs&&x.alphaToCoverage===!1,alphaMap:xt,alphaTest:Ct,alphaHash:Lt,combine:x.combine,mapUv:Yt&&m(x.map.channel),aoMapUv:_t&&m(x.aoMap.channel),lightMapUv:yt&&m(x.lightMap.channel),bumpMapUv:Gt&&m(x.bumpMap.channel),normalMapUv:Nt&&m(x.normalMap.channel),displacementMapUv:Xt&&m(x.displacementMap.channel),emissiveMapUv:qt&&m(x.emissiveMap.channel),metalnessMapUv:Qt&&m(x.metalnessMap.channel),roughnessMapUv:_e&&m(x.roughnessMap.channel),anisotropyMapUv:re&&m(x.anisotropyMap.channel),clearcoatMapUv:I&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Rt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&m(x.sheenRoughnessMap.channel),specularMapUv:st&&m(x.specularMap.channel),specularColorMapUv:Et&&m(x.specularColorMap.channel),specularIntensityMapUv:kt&&m(x.specularIntensityMap.channel),transmissionMapUv:N&&m(x.transmissionMap.channel),thicknessMapUv:it&&m(x.thicknessMap.channel),alphaMapUv:xt&&m(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Nt||Ae),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&(Yt||xt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&Nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Dt,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Pt,morphTextureStride:zt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(nt=>nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:B,decodeVideoTexture:Yt&&x.map.isVideoTexture===!0&&we.getTransfer(x.map.colorSpace)===Pe,decodeVideoTextureEmissive:qt&&x.emissiveMap.isVideoTexture===!0&&we.getTransfer(x.emissiveMap.colorSpace)===Pe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===en,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ee&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ee&&x.extensions.multiDraw===!0||Ee)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)M.push(D),M.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(d(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function d(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let M=f[x.type],D;if(M){let R=gi[M];D=Xr.clone(R.uniforms)}else D=x.uniforms;return D}function A(x,M){let D=c.get(M);return D!==void 0?++D.usedTimes:(D=new wg(i,M,x,s),u.push(D),c.set(M,D)),D}function w(x){if(--x.usedTimes===0){let M=u.indexOf(x);u[M]=u[u.length-1],u.pop(),c.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function T(){o.dispose()}return{getParameters:h,getProgramCacheKey:v,getUniforms:y,acquireProgram:A,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:T}}function Cg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Pg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Dh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,h,v,d,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:m,material:h,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:d,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=m,y.material=h,y.materialVariant=a(f),y.groupOrder=v,y.renderOrder=f.renderOrder,y.z=d,y.group=g),t++,y}function l(f,m,h,v,d,g,y){y.reversedDepth===!0&&(d=-d);let A=o(f,m,h,v,d,g);h.transmission>0?n.push(A):h.transparent===!0?s.push(A):e.push(A)}function u(f,m,h,v,d,g){let y=o(f,m,h,v,d,g);h.transmission>0?n.unshift(y):h.transparent===!0?s.unshift(y):e.unshift(y)}function c(f,m){e.length>1&&e.sort(f||Pg),n.length>1&&n.sort(m||Dh),s.length>1&&s.sort(m||Dh)}function p(){for(let f=t,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:u,finish:p,sort:c}}function Ig(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lh,i.set(n,[a])):s>=r.length?(a=new Lh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new H,color:new de};break;case"SpotLight":e={position:new H,direction:new H,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ng=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ug(i){let t=new Dg,e=Lg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new H,r=new Te,a=new Te;function o(u){let c=0,p=0,f=0,m=0,h=0,v=0,d=0,g=0,y=0,A=0,w=0,C=0,T=0,x=0,M=0,D=0;u.sort(Fg);for(let O=0,F=u.length;O<F;O++){let U=u[O],G=U.color,X=U.intensity,Q=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===pi?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=G.r*X,p+=G.g*X,f+=G.b*X;else if(U.isSunLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ut=e.get(U);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),n.sunShadow[h]=ut,n.sunShadowMap[h]=q;let Pt=Z.getViewportCount();for(let zt=0;zt<Pt;zt++)n.sunShadowMatrix[v+zt]=Z.getMatrix(zt),n.sunShadowCascade[v+zt]=Z._cascadeData[zt];v+=Pt,h++}n.sun[m]=ot,m++}else if(U.isDirectionalLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Z=U.shadow,ut=e.get(U);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.directionalShadow[d]=ut,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=U.shadow.matrix,C++}n.directional[d]=ot,d++}else if(U.isSpotLight){let ot=t.get(U);ot.position.setFromMatrixPosition(U.matrixWorld),ot.color.copy(G).multiplyScalar(X),ot.distance=Q,ot.coneCos=Math.cos(U.angle),ot.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),ot.decay=U.decay,n.spot[y]=ot;let Z=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,Z.updateMatrices(U),U.castShadow&&D++),n.spotLightMatrix[y]=Z.matrix,U.castShadow){let ut=e.get(U);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,n.spotShadow[y]=ut,n.spotShadowMap[y]=q,x++}y++}else if(U.isRectAreaLight){let ot=t.get(U);ot.color.copy(G).multiplyScalar(X),ot.halfWidth.set(U.width*.5,0,0),ot.halfHeight.set(0,U.height*.5,0),n.rectArea[A]=ot,A++}else if(U.isPointLight){let ot=t.get(U);if(ot.color.copy(U.color).multiplyScalar(U.intensity),ot.distance=U.distance,ot.decay=U.decay,U.castShadow){let Z=U.shadow,ut=e.get(U);ut.shadowIntensity=Z.intensity,ut.shadowBias=Z.bias,ut.shadowNormalBias=Z.normalBias,ut.shadowRadius=Z.radius,ut.shadowMapSize=Z.mapSize,ut.shadowCameraNear=Z.camera.near,ut.shadowCameraFar=Z.camera.far,n.pointShadow[g]=ut,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=ot,g++}else if(U.isHemisphereLight){let ot=t.get(U);ot.skyColor.copy(U.color).multiplyScalar(X),ot.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[w]=ot,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=p,n.ambient[2]=f;let R=n.hash;(R.sunLength!==m||R.directionalLength!==d||R.pointLength!==g||R.spotLength!==y||R.rectAreaLength!==A||R.hemiLength!==w||R.numSunShadows!==h||R.numDirectionalShadows!==C||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=d,n.spot.length=y,n.rectArea.length=A,n.point.length=g,n.hemi.length=w,n.sunShadow.length=h,n.sunShadowMap.length=h,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,R.sunLength=m,R.directionalLength=d,R.pointLength=g,R.spotLength=y,R.rectAreaLength=A,R.hemiLength=w,R.numSunShadows=h,R.numDirectionalShadows=C,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=M,n.version=Ng++)}function l(u,c){let p=0,f=0,m=0,h=0,v=0,d=0,g=c.matrixWorldInverse;for(let y=0,A=u.length;y<A;y++){let w=u[y];if(w.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(w.isSpotLight){let C=n.spot[h];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),h++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let C=n.hemi[d];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),d++}}}return{setup:o,setupView:l,state:n}}function Nh(i){let t=new Ug(i),e=[],n=[],s=[];function r(p){c.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function u(p){t.setupView(e,p)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:u,pushLight:a,pushShadow:o}}function Bg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Nh(i),t.set(s,[o])):r>=a.length?(o=new Nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`,kg=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Hg=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Fh=new Te,qr=new H,Rc=new H;function Gg(i,t,e){let n=new Bi,s=new Ot,r=new Ot,a=new Ie,o=new rs,l=new Ya,u={},c=e.maxTextureSize,p={[Vi]:en,[en]:Vi,[Ye]:Ye},f=new Be({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ot},radius:{value:4}},vertexShader:Og,fragmentShader:zg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new De;h.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(h,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ls;let g=this.type;this.render=function(T,x,M){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||T.length===0)return;this.type===Lu&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ls);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(cs),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(X=>X.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,X=T.length;G<X;G++){let Q=T[G],q=Q.shadow;if(q===void 0){ue("WebGLShadowMap:",Q,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let ot=q.getFrameExtents();s.multiply(ot),r.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/ot.x),s.x=r.x*ot.x,q.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/ot.y),s.y=r.y*ot.y,q.mapSize.y=r.y));let Z=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Z,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Ws){if(Q.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new Ke(s.x,s.y,{format:pi,type:on,minFilter:tn,magFilter:tn,generateMipmaps:!1}),q.map.texture.name=Q.name+".shadowMap",q.map.depthTexture=new Xn(s.x,s.y,yn),q.map.depthTexture.name=Q.name+".shadowMapDepth",q.map.depthTexture.format=oi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=We,q.map.depthTexture.magFilter=We}else Q.isPointLight?(q.map=new Yr(s.x),q.map.depthTexture=new wr(s.x,In)):(q.map=new Ke(s.x,s.y),q.map.depthTexture=new Xn(s.x,s.y,In)),q.map.depthTexture.name=Q.name+".shadowMap",q.map.depthTexture.format=oi,this.type===ls?(q.map.depthTexture.compareFunction=Z?xc:gc,q.map.depthTexture.minFilter=tn,q.map.depthTexture.magFilter=tn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=We,q.map.depthTexture.magFilter=We);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ut=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Q.isPointLight!==!0&&q.updateMatrices(Q,M);let Pt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let zt=0;zt<ut;zt++){let te=q.getCamera(zt);if(Q.isPointLight){let tt=q.camera,At=q.matrix,Ht=Q.distance||tt.far;Ht!==tt.far&&(tt.far=Ht,tt.updateProjectionMatrix()),qr.setFromMatrixPosition(Q.matrixWorld),tt.position.copy(qr),Rc.copy(tt.position),Rc.add(kg[zt]),tt.up.copy(Hg[zt]),tt.lookAt(Rc),tt.updateMatrixWorld(),At.makeTranslation(-qr.x,-qr.y,-qr.z),Fh.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Fh,tt.coordinateSystem,tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,zt),i.clear();else{zt===0&&(i.setRenderTarget(q.map),i.clear());let tt=q.getViewport(zt);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),F.viewport(a)}n=q.getFrustum(zt),w(x,M,te,Q,Pt,this.type)}q.isPointLightShadow!==!0&&this.type===Ws&&y(q,M),q.needsUpdate=!1}g=this.type,d.needsUpdate=!1,i.setRenderTarget(D,R,O)};function y(T,x){let M=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new Ke(s.x,s.y,{format:pi,type:on}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,m,v,null)}function A(T,x,M,D){let R=null,O=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)R=O;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,U=x.uuid,G=u[F];G===void 0&&(G={},u[F]=G);let X=G[U];X===void 0&&(X=R.clone(),G[U]=X,x.addEventListener("dispose",C)),R=X}if(R.visible=x.visible,R.wireframe=x.wireframe,D===Ws?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function w(T,x,M,D,R,O){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===Ws)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let G=t.update(T),X=T.material;if(Array.isArray(X)){let Q=G.groups;for(let q=0,ot=Q.length;q<ot;q++){let Z=Q[q],ut=X[Z.materialIndex];if(ut&&ut.visible){let Pt=A(T,ut,D,O);T.onBeforeShadow(i,T,x,M,G,Pt,Z),i.renderBufferDirect(M,null,G,Pt,T,Z),T.onAfterShadow(i,T,x,M,G,Pt,Z)}}}else if(X.visible){let Q=A(T,X,D,O);T.onBeforeShadow(i,T,x,M,G,Q,null),i.renderBufferDirect(M,null,G,Q,T,null),T.onAfterShadow(i,T,x,M,G,Q,null)}}let U=T.children;for(let G=0,X=U.length;G<X;G++)w(U[G],x,M,D,R,O)}function C(T){T.target.removeEventListener("dispose",C);for(let M in u){let D=u[M],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Vg(i,t){function e(){let N=!1,it=new Ie,ft=null,xt=new Ie(0,0,0,0);return{setMask:function(Ct){ft!==Ct&&!N&&(i.colorMask(Ct,Ct,Ct,Ct),ft=Ct)},setLocked:function(Ct){N=Ct},setClear:function(Ct,Lt,ee,B,rt){rt===!0&&(Ct*=B,Lt*=B,ee*=B),it.set(Ct,Lt,ee,B),xt.equals(it)===!1&&(i.clearColor(Ct,Lt,ee,B),xt.copy(it))},reset:function(){N=!1,ft=null,xt.set(-1,0,0,0)}}}function n(){let N=!1,it=!1,ft=null,xt=null,Ct=null;return{setReversed:function(Lt){if(it!==Lt){let ee=t.get("EXT_clip_control");Lt?ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.ZERO_TO_ONE_EXT):ee.clipControlEXT(ee.LOWER_LEFT_EXT,ee.NEGATIVE_ONE_TO_ONE_EXT),it=Lt;let B=Ct;Ct=null,this.setClear(B)}},getReversed:function(){return it},setTest:function(Lt){Lt?Dt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(Lt){ft!==Lt&&!N&&(i.depthMask(Lt),ft=Lt)},setFunc:function(Lt){if(it&&(Lt=hh[Lt]),xt!==Lt){switch(Lt){case Ia:i.depthFunc(i.NEVER);break;case Da:i.depthFunc(i.ALWAYS);break;case La:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case Na:i.depthFunc(i.EQUAL);break;case Fa:i.depthFunc(i.GEQUAL);break;case Ua:i.depthFunc(i.GREATER);break;case Ba:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}xt=Lt}},setLocked:function(Lt){N=Lt},setClear:function(Lt){Ct!==Lt&&(Ct=Lt,it&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){N=!1,ft=null,xt=null,Ct=null,it=!1}}}function s(){let N=!1,it=null,ft=null,xt=null,Ct=null,Lt=null,ee=null,B=null,rt=null;return{setTest:function(at){N||(at?Dt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(at){it!==at&&!N&&(i.stencilMask(at),it=at)},setFunc:function(at,nt,Tt){(ft!==at||xt!==nt||Ct!==Tt)&&(i.stencilFunc(at,nt,Tt),ft=at,xt=nt,Ct=Tt)},setOp:function(at,nt,Tt){(Lt!==at||ee!==nt||B!==Tt)&&(i.stencilOp(at,nt,Tt),Lt=at,ee=nt,B=Tt)},setLocked:function(at){N=at},setClear:function(at){rt!==at&&(i.clearStencil(at),rt=at)},reset:function(){N=!1,it=null,ft=null,xt=null,Ct=null,Lt=null,ee=null,B=null,rt=null}}}let r=new e,a=new n,o=new s,l={},u=new WeakMap,c={},p={},f={},m=new WeakMap,h=[],v=null,d=!1,g=null,y=null,A=null,w=null,C=null,T=null,x=null,M=new de(0,0,0),D=0,R=!1,O=null,F=null,U=null,G=null,X=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,ot=0,Z=i.getParameter(i.VERSION);Z.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=ot>=1):Z.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=ot>=2);let ut=null,Pt={},zt=i.getParameter(i.SCISSOR_BOX),te=i.getParameter(i.VIEWPORT),tt=new Ie().fromArray(zt),At=new Ie().fromArray(te);function Ht(N,it,ft,xt){let Ct=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(N,Lt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<ft;ee++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,xt,0,i.RGBA,i.UNSIGNED_BYTE,Ct):i.texImage2D(it+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ct);return Lt}let Zt={};Zt[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Zt[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Zt[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Zt[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Dt(i.DEPTH_TEST),a.setFunc(Ls),Nt(!1),Xt(Jl),Dt(i.CULL_FACE),yt(cs);function Dt(N){c[N]!==!0&&(i.enable(N),c[N]=!0)}function Vt(N){c[N]!==!1&&(i.disable(N),c[N]=!1)}function Ee(N,it){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===it&&f[i.READ_FRAMEBUFFER]===it?!1:(i.bindFramebuffer(i.FRAMEBUFFER,it),f[i.DRAW_FRAMEBUFFER]=it,f[i.READ_FRAMEBUFFER]=it,!0):f[N]===it?!1:(i.bindFramebuffer(N,it),f[N]=it,!0)}function Yt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function xe(N,it){let ft=h,xt=!1;if(N){ft=m.get(it),ft===void 0&&(ft=[],m.set(it,ft));let Ct=N.textures;if(ft.length!==Ct.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,ee=Ct.length;Lt<ee;Lt++)ft[Lt]=i.COLOR_ATTACHMENT0+Lt;ft.length=Ct.length,xt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,xt=!0);xt&&i.drawBuffers(ft)}function be(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let J={[us]:i.FUNC_ADD,[Nu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};J[Uu]=i.MIN,J[Bu]=i.MAX;let _t={[Ou]:i.ZERO,[$n]:i.ONE,[zu]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Xu]:i.SRC_ALPHA_SATURATE,[Vu]:i.DST_COLOR,[Hu]:i.DST_ALPHA,[ku]:i.ONE_MINUS_SRC_COLOR,[Un]:i.ONE_MINUS_SRC_ALPHA,[Wu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[qu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Yu]:i.CONSTANT_ALPHA,[Zu]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(N,it,ft,xt,Ct,Lt,ee,B,rt,at){if(N===cs){d===!0&&(Vt(i.BLEND),d=!1);return}if(d===!1&&(Dt(i.BLEND),d=!0),N!==qn){if(N!==g||at!==R){if((y!==us||C!==us)&&(i.blendEquation(i.FUNC_ADD),y=us,C=us),at)switch(N){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFunc(i.ONE,i.ONE);break;case Kl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ql:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",N);break}else switch(N){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Fr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kl:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",N);break}A=null,w=null,T=null,x=null,M.set(0,0,0),D=0,g=N,R=at}return}Ct=Ct||it,Lt=Lt||ft,ee=ee||xt,(it!==y||Ct!==C)&&(i.blendEquationSeparate(J[it],J[Ct]),y=it,C=Ct),(ft!==A||xt!==w||Lt!==T||ee!==x)&&(i.blendFuncSeparate(_t[ft],_t[xt],_t[Lt],_t[ee]),A=ft,w=xt,T=Lt,x=ee),(B.equals(M)===!1||rt!==D)&&(i.blendColor(B.r,B.g,B.b,rt),M.copy(B),D=rt),g=N,R=!1}function Gt(N,it){N.side===Ye?Vt(i.CULL_FACE):Dt(i.CULL_FACE);let ft=N.side===en;it&&(ft=!ft),Nt(ft),N.blending===Xs&&N.transparent===!1?yt(cs):yt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Qt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(N){O!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),O=N)}function Xt(N){N!==Iu?(Dt(i.CULL_FACE),N!==F&&(N===Jl?i.cullFace(i.BACK):N===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),F=N}function qt(N){N!==U&&(q&&i.lineWidth(N),U=N)}function Qt(N,it,ft){N?(Dt(i.POLYGON_OFFSET_FILL),(G!==it||X!==ft)&&(G=it,X=ft,a.getReversed()&&(it=-it,ft=-ft),i.polygonOffset(it,ft))):Vt(i.POLYGON_OFFSET_FILL)}function _e(N){N?Dt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function Ae(N){N===void 0&&(N=i.TEXTURE0+Q-1),ut!==N&&(i.activeTexture(N),ut=N)}function z(N,it,ft){ft===void 0&&(ut===null?ft=i.TEXTURE0+Q-1:ft=ut);let xt=Pt[ft];xt===void 0&&(xt={type:void 0,texture:void 0},Pt[ft]=xt),(xt.type!==N||xt.texture!==it)&&(ut!==ft&&(i.activeTexture(ft),ut=ft),i.bindTexture(N,it||Zt[N]),xt.type=N,xt.texture=it)}function Le(){let N=Pt[ut];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function oe(){try{i.compressedTexImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function mt(){try{i.texSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function ae(){try{i.texSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function Wt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function re(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function I(){try{i.texStorage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function V(){try{i.texImage2D(...arguments)}catch(N){ce("WebGLState:",N)}}function dt(){try{i.texImage3D(...arguments)}catch(N){ce("WebGLState:",N)}}function lt(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function bt(N,it){p[N]!==it&&(i.pixelStorei(N,it),p[N]=it)}function Rt(N){tt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function j(N){At.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),At.copy(N))}function st(N,it){let ft=u.get(it);ft===void 0&&(ft=new WeakMap,u.set(it,ft));let xt=ft.get(N);xt===void 0&&(xt=i.getUniformBlockIndex(it,N.name),i.uniformBlockBinding(it,xt,xt),ft.set(N,xt))}function Et(N,it,ft){let Ct=u.get(it).get(N);l[Ct]!==ft&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ct,ft),l[Ct]=ft)}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},p={},ut=null,Pt={},f={},l={},m=new WeakMap,h=[],v=null,d=!1,g=null,y=null,A=null,w=null,C=null,T=null,x=null,M=new de(0,0,0),D=0,R=!1,O=null,F=null,U=null,G=null,X=null,tt.set(0,0,i.canvas.width,i.canvas.height),At.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Dt,disable:Vt,bindFramebuffer:Ee,getBoundFramebuffer:Yt,drawBuffers:xe,useProgram:be,setBlending:yt,setMaterial:Gt,setFlipSided:Nt,setCullFace:Xt,setLineWidth:qt,setPolygonOffset:Qt,setScissorTest:_e,activeTexture:Ae,bindTexture:z,unbindTexture:Le,compressedTexImage2D:oe,compressedTexImage3D:Jt,texImage2D:V,texImage3D:dt,pixelStorei:bt,getParameter:lt,updateUBOMapping:st,uniformBlockBinding:Et,texStorage2D:I,texStorage3D:S,texSubImage2D:mt,texSubImage3D:ae,compressedTexSubImage2D:Wt,compressedTexSubImage3D:re,scissor:Rt,viewport:j,reset:kt}}function Wg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ot,c=new WeakMap,p=new Set,f,m=new WeakMap,h=new Set,v=new FinalizationRegistry(I=>h.delete(I)),d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return d?new OffscreenCanvas(I,S):xr("canvas")}function y(I,S,V){let dt=1,lt=re(I);if((lt.width>V||lt.height>V)&&(dt=V/Math.max(lt.width,lt.height)),dt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let bt=Math.floor(dt*lt.width),Rt=Math.floor(dt*lt.height);f===void 0&&(f=g(bt,Rt));let j=S?g(bt,Rt):f;return j.width=bt,j.height=Rt,j.getContext("2d").drawImage(I,0,0,bt,Rt),ue("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+bt+"x"+Rt+")."),j}else return"data"in I&&ue("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function A(I){return I.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(I,S,V,dt,lt,bt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let Rt;dt&&(Rt=t.get("EXT_texture_norm16"),Rt||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=S;if(S===i.RED&&(V===i.FLOAT&&(j=i.R32F),V===i.HALF_FLOAT&&(j=i.R16F),V===i.UNSIGNED_BYTE&&(j=i.R8),V===i.UNSIGNED_SHORT&&Rt&&(j=Rt.R16_EXT),V===i.SHORT&&Rt&&(j=Rt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.R8UI),V===i.UNSIGNED_SHORT&&(j=i.R16UI),V===i.UNSIGNED_INT&&(j=i.R32UI),V===i.BYTE&&(j=i.R8I),V===i.SHORT&&(j=i.R16I),V===i.INT&&(j=i.R32I)),S===i.RG&&(V===i.FLOAT&&(j=i.RG32F),V===i.HALF_FLOAT&&(j=i.RG16F),V===i.UNSIGNED_BYTE&&(j=i.RG8),V===i.UNSIGNED_SHORT&&Rt&&(j=Rt.RG16_EXT),V===i.SHORT&&Rt&&(j=Rt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RG8UI),V===i.UNSIGNED_SHORT&&(j=i.RG16UI),V===i.UNSIGNED_INT&&(j=i.RG32UI),V===i.BYTE&&(j=i.RG8I),V===i.SHORT&&(j=i.RG16I),V===i.INT&&(j=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGB8UI),V===i.UNSIGNED_SHORT&&(j=i.RGB16UI),V===i.UNSIGNED_INT&&(j=i.RGB32UI),V===i.BYTE&&(j=i.RGB8I),V===i.SHORT&&(j=i.RGB16I),V===i.INT&&(j=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),V===i.UNSIGNED_INT&&(j=i.RGBA32UI),V===i.BYTE&&(j=i.RGBA8I),V===i.SHORT&&(j=i.RGBA16I),V===i.INT&&(j=i.RGBA32I)),S===i.RGB&&(V===i.UNSIGNED_SHORT&&Rt&&(j=Rt.RGB16_EXT),V===i.SHORT&&Rt&&(j=Rt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),S===i.RGBA){let st=bt?gr:we.getTransfer(lt);V===i.FLOAT&&(j=i.RGBA32F),V===i.HALF_FLOAT&&(j=i.RGBA16F),V===i.UNSIGNED_BYTE&&(j=st===Pe?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&Rt&&(j=Rt.RGBA16_EXT),V===i.SHORT&&Rt&&(j=Rt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(I,S){let V;return I?S===null||S===In||S===hs?V=i.DEPTH24_STENCIL8:S===yn?V=i.DEPTH32F_STENCIL8:S===qs&&(V=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===In||S===hs?V=i.DEPTH_COMPONENT24:S===yn?V=i.DEPTH_COMPONENT32F:S===qs&&(V=i.DEPTH_COMPONENT16),V}function M(I,S){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==We&&I.minFilter!==tn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function D(I){let S=new WeakRef(I);n.get(I).__ref=S,h.add(S),v.register(I,S,S)}function R(I){let S=n.get(I).__ref;S!==void 0&&(h.delete(S),v.unregister(S))}function O(I){U(I.target)}function F(I){G(I.target)}function U(I){I.removeEventListener("dispose",O),R(I),Q(I),I.isVideoTexture&&c.delete(I),I.isHTMLTexture&&p.delete(I)}function G(I){I.removeEventListener("dispose",F),R(I),ot(I)}function X(){for(let I of h){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?G(S):U(S))}h.clear(),p.clear()}function Q(I){let S=n.get(I);if(S.__webglInit===void 0)return;let V=I.source,dt=m.get(V);if(dt){let lt=dt[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&q(I),Object.keys(dt).length===0&&m.delete(V)}n.remove(I)}function q(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let V=I.source,dt=m.get(V);delete dt[S.__cacheKey],a.memory.textures--}function ot(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=I.depthTexture;if(V&&V.renderTarget===I&&U(V),I.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(S.__webglFramebuffer[lt]))for(let bt=0;bt<S.__webglFramebuffer[lt].length;bt++)i.deleteFramebuffer(S.__webglFramebuffer[lt][bt]);else i.deleteFramebuffer(S.__webglFramebuffer[lt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[lt])}else{if(Array.isArray(S.__webglFramebuffer))for(let lt=0;lt<S.__webglFramebuffer.length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[lt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let lt=0;lt<S.__webglColorRenderbuffer.length;lt++)S.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[lt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=I.textures;for(let lt=0,bt=dt.length;lt<bt;lt++){let Rt=n.get(dt[lt]);Rt.__webglTexture&&(i.deleteTexture(Rt.__webglTexture),a.memory.textures--),n.remove(dt[lt])}n.remove(I)}let Z=0;function ut(){Z=0}function Pt(){return Z}function zt(I){Z=I}function te(){let I=Z;return I>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),Z+=1,I}function tt(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function At(I,S){let V=n.get(I);if(I.isVideoTexture&&ae(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&V.__version!==I.version){let dt=I.image;if(dt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(V,I,S);return}}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function Ht(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){yt(V,I,S);return}else I.isExternalTexture&&(V.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function Zt(I,S){let V=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&V.__version!==I.version){yt(V,I,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function Dt(I,S){let V=n.get(I);if(I.version>0&&V.__version!==I.version){Gt(V,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}let Vt={[Ns]:i.REPEAT,[ri]:i.CLAMP_TO_EDGE,[Oa]:i.MIRRORED_REPEAT},Ee={[We]:i.NEAREST,[oo]:i.NEAREST_MIPMAP_NEAREST,[cc]:i.NEAREST_MIPMAP_LINEAR,[tn]:i.LINEAR,[Qu]:i.LINEAR_MIPMAP_NEAREST,[Ei]:i.LINEAR_MIPMAP_LINEAR},Yt={[nh]:i.NEVER,[vc]:i.ALWAYS,[ih]:i.LESS,[gc]:i.LEQUAL,[sh]:i.EQUAL,[xc]:i.GEQUAL,[rh]:i.GREATER,[ah]:i.NOTEQUAL};function xe(I,S){let V=S.magFilter,dt=S.minFilter;if(S.type===yn&&S.format!==oi&&S.format!==fi&&t.has("OES_texture_float_linear")===!1&&((V!==We||dt!==We&&dt!==oo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=We,dt=dt!==We&&dt!==tn&&S.mipmaps.length>0?oo:We),i.texParameteri(I,i.TEXTURE_WRAP_S,Vt[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Vt[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Vt[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ee[V]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ee[dt]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===We||S.minFilter!==cc&&S.minFilter!==Ei||S.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function be(I,S){let V=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",O),D(S));let dt=S.source,lt=m.get(dt);lt===void 0&&(lt={},m.set(dt,lt));let bt=tt(S);if(bt!==I.__cacheKey){lt[bt]===void 0&&(lt[bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),lt[bt].usedTimes++;let Rt=lt[I.__cacheKey];Rt!==void 0&&(lt[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&q(S)),I.__cacheKey=bt,I.__webglTexture=lt[bt].texture}return V}function J(I,S,V){return Math.floor(Math.floor(I/V)/S)}function _t(I,S,V,dt){let bt=I.updateRanges;if(bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,V,dt,S.data);else{bt.sort((kt,N)=>kt.start-N.start);let Rt=0;for(let kt=1;kt<bt.length;kt++){let N=bt[Rt],it=bt[kt],ft=N.start+N.count,xt=J(it.start,S.width,4),Ct=J(N.start,S.width,4);it.start<=ft+1&&xt===Ct&&J(it.start+it.count-1,S.width,4)===xt?N.count=Math.max(N.count,it.start+it.count-N.start):(++Rt,bt[Rt]=it)}bt.length=Rt+1;let j=e.getParameter(i.UNPACK_ROW_LENGTH),st=e.getParameter(i.UNPACK_SKIP_PIXELS),Et=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let kt=0,N=bt.length;kt<N;kt++){let it=bt[kt],ft=Math.floor(it.start/4),xt=Math.ceil(it.count/4),Ct=ft%S.width,Lt=Math.floor(ft/S.width),ee=xt,B=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Lt,ee,B,V,dt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,j),e.pixelStorei(i.UNPACK_SKIP_PIXELS,st),e.pixelStorei(i.UNPACK_SKIP_ROWS,Et)}}function yt(I,S,V){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let lt=be(I,S),bt=S.source;e.bindTexture(dt,I.__webglTexture,i.TEXTURE0+V);let Rt=n.get(bt);if(bt.version!==Rt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let B=we.getPrimaries(we.workingColorSpace),rt=S.colorSpace===Zn?null:we.getPrimaries(S.colorSpace),at=S.colorSpace===Zn||B===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let st=y(S.image,!1,s.maxTextureSize);st=Wt(S,st);let Et=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),N=T(S.internalFormat,Et,kt,S.normalized,S.colorSpace,S.isVideoTexture);xe(dt,S);let it,ft=S.mipmaps,xt=S.isVideoTexture!==!0,Ct=Rt.__version===void 0||lt===!0,Lt=bt.dataReady,ee=M(S,st);if(S.isDepthTexture)N=x(S.format===fi,S.type),Ct&&(xt?e.texStorage2D(i.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,Et,kt,null));else if(S.isDataTexture)if(ft.length>0){xt&&Ct&&e.texStorage2D(i.TEXTURE_2D,ee,N,ft[0].width,ft[0].height);for(let B=0,rt=ft.length;B<rt;B++)it=ft[B],xt?Lt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,it.width,it.height,Et,kt,it.data):e.texImage2D(i.TEXTURE_2D,B,N,it.width,it.height,0,Et,kt,it.data);S.generateMipmaps=!1}else xt?(Ct&&e.texStorage2D(i.TEXTURE_2D,ee,N,st.width,st.height),Lt&&_t(S,st,Et,kt)):e.texImage2D(i.TEXTURE_2D,0,N,st.width,st.height,0,Et,kt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xt&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,N,ft[0].width,ft[0].height,st.depth);for(let B=0,rt=ft.length;B<rt;B++)if(it=ft[B],S.format!==Yn)if(Et!==null)if(xt){if(Lt)if(S.layerUpdates.size>0){let at=Ac(it.width,it.height,S.format,S.type);for(let nt of S.layerUpdates){let Tt=it.data.subarray(nt*at/it.data.BYTES_PER_ELEMENT,(nt+1)*at/it.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,nt,it.width,it.height,1,Et,Tt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,it.width,it.height,st.depth,Et,it.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,B,N,it.width,it.height,st.depth,0,it.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?Lt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,B,0,0,0,it.width,it.height,st.depth,Et,kt,it.data):e.texImage3D(i.TEXTURE_2D_ARRAY,B,N,it.width,it.height,st.depth,0,Et,kt,it.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{xt&&Ct&&e.texStorage2D(i.TEXTURE_2D,ee,N,ft[0].width,ft[0].height);for(let B=0,rt=ft.length;B<rt;B++)it=ft[B],S.format!==Yn?Et!==null?xt?Lt&&e.compressedTexSubImage2D(i.TEXTURE_2D,B,0,0,it.width,it.height,Et,it.data):e.compressedTexImage2D(i.TEXTURE_2D,B,N,it.width,it.height,0,it.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?Lt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,it.width,it.height,Et,kt,it.data):e.texImage2D(i.TEXTURE_2D,B,N,it.width,it.height,0,Et,kt,it.data)}else if(S.isDataArrayTexture)if(xt){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ee,N,st.width,st.height,st.depth),Lt)if(S.layerUpdates.size>0){let B=Ac(st.width,st.height,S.format,S.type);for(let rt of S.layerUpdates){let at=st.data.subarray(rt*B/st.data.BYTES_PER_ELEMENT,(rt+1)*B/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,st.width,st.height,1,Et,kt,at)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Et,kt,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,Et,kt,st.data);else if(S.isData3DTexture)xt?(Ct&&e.texStorage3D(i.TEXTURE_3D,ee,N,st.width,st.height,st.depth),Lt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Et,kt,st.data)):e.texImage3D(i.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,Et,kt,st.data);else if(S.isFramebufferTexture){if(Ct)if(xt)e.texStorage2D(i.TEXTURE_2D,ee,N,st.width,st.height);else{let B=st.width,rt=st.height;for(let at=0;at<ee;at++)e.texImage2D(i.TEXTURE_2D,at,N,B,rt,0,Et,kt,null),B>>=1,rt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let B=i.canvas;if(B.getAttribute("content")!=="drawable"&&B.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==B){B.appendChild(st),p.add(S),B.onpaint=Tt=>{let vt=Tt.changedElements;for(let Ft of p)vt.includes(Ft.image)&&(Ft.needsUpdate=!0)},B.requestPaint();return}let rt;try{rt=B.getElementImageDefaultSize(st)}catch(Tt){if(Tt.name!=="InvalidStateError")throw Tt;B.requestPaint();return}let at=Math.ceil(rt.width),nt=Math.ceil(rt.height);if(at===0||nt===0)return;(Ct||I.__width!==at||I.__height!==nt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,at,nt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=at,I.__height=nt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,st,{width:at,height:nt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ft.length>0){if(xt&&Ct){let B=re(ft[0]);e.texStorage2D(i.TEXTURE_2D,ee,N,B.width,B.height)}for(let B=0,rt=ft.length;B<rt;B++)it=ft[B],xt?Lt&&e.texSubImage2D(i.TEXTURE_2D,B,0,0,Et,kt,it):e.texImage2D(i.TEXTURE_2D,B,N,Et,kt,it);S.generateMipmaps=!1}else if(xt){if(Ct){let B=re(st);e.texStorage2D(i.TEXTURE_2D,ee,N,B.width,B.height)}Lt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,st)}else e.texImage2D(i.TEXTURE_2D,0,N,Et,kt,st);A(S)&&S.mipmapsAutoUpdate===!0&&w(dt),Rt.__version=bt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Gt(I,S,V){if(S.image.length!==6)return;let dt=be(I,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+V);let bt=n.get(lt);if(lt.version!==bt.__version||dt===!0){e.activeTexture(i.TEXTURE0+V);let Rt=we.getPrimaries(we.workingColorSpace),j=S.colorSpace===Zn?null:we.getPrimaries(S.colorSpace),st=S.colorSpace===Zn||Rt===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Et=S.isCompressedTexture||S.image[0].isCompressedTexture,kt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let nt=0;nt<6;nt++)!Et&&!kt?N[nt]=y(S.image[nt],!0,s.maxCubemapSize):N[nt]=kt?S.image[nt].image:S.image[nt],N[nt]=Wt(S,N[nt]);let it=N[0],ft=r.convert(S.format,S.colorSpace),xt=r.convert(S.type),Ct=T(S.internalFormat,ft,xt,S.normalized,S.colorSpace),Lt=S.isVideoTexture!==!0,ee=bt.__version===void 0||dt===!0,B=lt.dataReady,rt=M(S,it);xe(i.TEXTURE_CUBE_MAP,S);let at;if(S.isDepthTexture){if(Ct=x(S.format===fi,S.type),ee)if(Lt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,it.width,it.height);else for(let nt=0;nt<6;nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ct,it.width,it.height,0,ft,xt,null)}else if(Et){Lt&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ct,it.width,it.height);for(let nt=0;nt<6;nt++){at=N[nt].mipmaps;for(let Tt=0;Tt<at.length;Tt++){let vt=at[Tt];S.format!==Yn?ft!==null?Lt?B&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,vt.width,vt.height,ft,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,Ct,vt.width,vt.height,0,vt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,0,0,vt.width,vt.height,ft,xt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt,Ct,vt.width,vt.height,0,ft,xt,vt.data)}}}else{if(at=S.mipmaps,Lt&&ee){at.length>0&&rt++;let nt=re(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,rt,Ct,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(kt){Lt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,N[nt].width,N[nt].height,ft,xt,N[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ct,N[nt].width,N[nt].height,0,ft,xt,N[nt].data);for(let Tt=0;Tt<at.length;Tt++){let Ft=at[Tt].image[nt].image;Lt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,Ft.width,Ft.height,ft,xt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,Ct,Ft.width,Ft.height,0,ft,xt,Ft.data)}}else{Lt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,ft,xt,N[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,Ct,ft,xt,N[nt]);for(let Tt=0;Tt<at.length;Tt++){let vt=at[Tt];Lt?B&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,0,0,ft,xt,vt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Tt+1,Ct,ft,xt,vt.image[nt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),bt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function Nt(I,S,V,dt,lt,bt){let Rt=r.convert(V.format,V.colorSpace),j=r.convert(V.type),st=T(V.internalFormat,Rt,j,V.normalized,V.colorSpace),Et=n.get(S),kt=n.get(V);if(kt.__renderTarget=S,!Et.__hasExternalTextures){let N=Math.max(1,S.width>>bt),it=Math.max(1,S.height>>bt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,bt,st,N,it,S.depth,0,Rt,j,null):e.texImage2D(lt,bt,st,N,it,0,Rt,j,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,lt,kt.__webglTexture,0,Jt(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,lt,kt.__webglTexture,bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(I,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let dt=S.depthTexture,lt=dt&&dt.isDepthTexture?dt.type:null,bt=x(S.stencilBuffer,lt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(S),bt,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(S),bt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{let dt=S.textures;for(let lt=0;lt<dt.length;lt++){let bt=dt[lt],Rt=r.convert(bt.format,bt.colorSpace),j=r.convert(bt.type),st=T(bt.internalFormat,Rt,j,bt.normalized,bt.colorSpace);mt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(S),st,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(S),st,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,st,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function qt(I,S,V){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(S.depthTexture);lt.__renderTarget=S;let bt=dt?S.depthTexture.image[0]:S.depthTexture.image;(!lt.__webglTexture||bt.width!==S.width||bt.height!==S.height)&&(bt.width=S.width,bt.height=S.height,S.depthTexture.needsUpdate=!0),dt?Dt(S.depthTexture,0):At(S.depthTexture,0);let Rt=lt.__webglTexture,j=Jt(S),st=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,Et=S.depthTexture.format===fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===oi)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,st,Rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Et,st,Rt,0);else if(S.depthTexture.format===fi)mt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Et,st,Rt,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Et,st,Rt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(I){let S=n.get(I),V=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let dt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",lt)};dt.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=dt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let dt=0;dt<6;dt++)qt(S.__webglFramebuffer[dt],I,dt);else I.texture.mipmaps.length>0?qt(S.__webglFramebuffer[0],I,0):qt(S.__webglFramebuffer,I,0);else if(V){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Xt(S.__webglDepthbuffer[dt],I,!1);else{let lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Xt(S.__webglDepthbuffer,I,!1);else{let lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _e(I,S,V){let dt=n.get(I);S!==void 0&&Nt(dt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Qt(I)}function Ae(I){let S=I.texture,V=n.get(I),dt=n.get(S);I.addEventListener("dispose",F),D(I);let lt=I.textures,bt=I.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),bt){V.__webglFramebuffer=[];for(let j=0;j<6;j++)if(S.mipmaps.length>0){V.__webglFramebuffer[j]=[];for(let st=0;st<S.mipmaps.length;st++)V.__webglFramebuffer[j][st]=i.createFramebuffer()}else V.__webglFramebuffer[j]=i.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let j=0;j<S.mipmaps.length;j++)V.__webglFramebuffer[j]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let j=0,st=lt.length;j<st;j++){let Et=n.get(lt[j]);Et.__webglTexture===void 0&&(Et.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&mt(I)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let j=0;j<lt.length;j++){let st=lt[j];V.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[j]);let Et=r.convert(st.format,st.colorSpace),kt=r.convert(st.type),N=T(st.internalFormat,Et,kt,st.normalized,st.colorSpace,I.isXRRenderTarget===!0),it=Jt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,N,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,V.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Xt(V.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(bt){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),xe(i.TEXTURE_CUBE_MAP,S);for(let j=0;j<6;j++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Nt(V.__webglFramebuffer[j][st],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,st);else Nt(V.__webglFramebuffer[j],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Rt){for(let j=0,st=lt.length;j<st;j++){let Et=lt[j],kt=n.get(Et),N=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(N=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,kt.__webglTexture),xe(N,Et),Nt(V.__webglFramebuffer,I,Et,i.COLOR_ATTACHMENT0+j,N,0),A(Et)&&w(N)}e.unbindTexture()}else{let j=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(j=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,dt.__webglTexture),xe(j,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)Nt(V.__webglFramebuffer[st],I,S,i.COLOR_ATTACHMENT0,j,st);else Nt(V.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,j,0);A(S)?w(j):S.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Qt(I)}function z(I){let S=I.textures;for(let V=0,dt=S.length;V<dt;V++){let lt=S[V];if(A(lt)&&lt.mipmapsAutoUpdate===!0){let bt=C(I),Rt=n.get(lt).__webglTexture;e.bindTexture(bt,Rt),w(bt),e.unbindTexture()}}}let Le=[];function oe(I){if(I.samples>0){if(mt(I)===!1){let S=I.textures,V=I.width,dt=I.height,lt=i.COLOR_BUFFER_BIT,bt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),j=S.length>1;if(j)for(let Et=0;Et<S.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Et=0;Et<S.length;Et++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let kt=n.get(S[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,kt,0)}i.blitFramebuffer(0,0,V,dt,0,0,V,dt,lt,i.NEAREST),l===!0&&(Le.length=0,Le.push(i.COLOR_ATTACHMENT0+Et),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Le.push(bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Le))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Et=0;Et<S.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Et]);let kt=n.get(S[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Jt(I){return Math.min(s.maxSamples,I.samples)}function mt(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ae(I){let S=a.render.frame;c.get(I)!==S&&(c.set(I,S),I.update())}function Wt(I,S){let V=I.colorSpace,dt=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||V!==mr&&V!==Zn&&(we.getTransfer(V)===Pe?(dt!==Yn||lt!==rn)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",V)),S}function re(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(u.width=I.naturalWidth||I.width,u.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(u.width=I.displayWidth,u.height=I.displayHeight):(u.width=I.width,u.height=I.height),u}this.allocateTextureUnit=te,this.resetTextureUnits=ut,this.getTextureUnits=Pt,this.setTextureUnits=zt,this.setTexture2D=At,this.setTexture2DArray=Ht,this.setTexture3D=Zt,this.setTextureCube=Dt,this.rebindTextures=_e,this.setupRenderTarget=Ae,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=Nt,this.useMultisampledRTT=mt,this.dispose=X}function Xg(i,t){function e(n,s=Zn){let r,a=we.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===co)return i.UNSIGNED_SHORT_4_4_4_4;if(n===uo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===dc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===uc)return i.BYTE;if(n===hc)return i.SHORT;if(n===qs)return i.UNSIGNED_SHORT;if(n===lo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===on)return i.HALF_FLOAT;if(n===pc)return i.ALPHA;if(n===mc)return i.RGB;if(n===Yn)return i.RGBA;if(n===oi)return i.DEPTH_COMPONENT;if(n===fi)return i.DEPTH_STENCIL;if(n===$s)return i.RED;if(n===ho)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===fo)return i.RG_INTEGER;if(n===po)return i.RGBA_INTEGER;if(n===Or||n===zr||n===kr||n===Hr)if(a===Pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Or)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Or)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===mo||n===go||n===xo||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===mo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===yo||n===Mo||n===So||n===bo||n===Gr||n===To)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===yo)return a===Pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Mo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===So)return r.COMPRESSED_R11_EAC;if(n===bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Gr)return r.COMPRESSED_RG11_EAC;if(n===To)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wo||n===Ao||n===Eo||n===Ro||n===Co||n===Po||n===Io||n===Do||n===Lo||n===No||n===Fo||n===Uo||n===Bo||n===Oo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ao)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ro)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Co)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Po)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Io)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Do)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Lo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===No)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Uo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Oo)return a===Pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zo||n===ko||n===Ho)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zo)return a===Pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ho)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Go||n===Vo||n===Vr||n===Wo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var qg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,Uc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Be({vertexShader:qg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ze(new di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bc=class extends li{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,u=null,c=null,p=null,f=null,m=null,h=null,v=typeof XRWebGLBinding<"u",d=new Uc,g={},y=e.getContextAttributes(),A=null,w=null,C=[],T=[],x=new Ot,M=null,D=null,R=new _n;R.viewport=new Ie;let O=new _n;O.viewport=new Ie;let F=[R,O],U=new ao,G=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let At=C[tt];return At===void 0&&(At=new Os,C[tt]=At),At.getTargetRaySpace()},this.getControllerGrip=function(tt){let At=C[tt];return At===void 0&&(At=new Os,C[tt]=At),At.getGripSpace()},this.getHand=function(tt){let At=C[tt];return At===void 0&&(At=new Os,C[tt]=At),At.getHandSpace()};function Q(tt){let At=T.indexOf(tt.inputSource);if(At===-1)return;let Ht=C[At];Ht!==void 0&&(Ht.update(tt.inputSource,tt.frame,u||a),Ht.dispatchEvent({type:tt.type,data:tt.inputSource}))}function q(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",ot);for(let tt=0;tt<C.length;tt++){let At=T[tt];At!==null&&(T[tt]=null,C[tt].disconnect(At))}G=null,X=null,d.reset();for(let tt in g)delete g[tt];if(t.setRenderTarget(A),m=null,f=null,p=null,s=null,w=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),D!==null){let tt=D.camera;tt.fov=D.fov,tt.zoom=D.zoom,tt.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(tt){u=tt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return h},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",q),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Zt=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=y.stencil?fi:oi,Zt=y.stencil?hs:In);let Vt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(Vt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Ke(f.textureWidth,f.textureHeight,{format:Yn,type:rn,depthTexture:new Xn(f.textureWidth,f.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ht={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new Ke(m.framebufferWidth,m.framebufferHeight,{format:Yn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),u=null,a=await s.requestReferenceSpace(o),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return d.getDepthTexture()};function ot(tt){for(let At=0;At<tt.removed.length;At++){let Ht=tt.removed[At],Zt=T.indexOf(Ht);Zt>=0&&(T[Zt]=null,C[Zt].disconnect(Ht))}for(let At=0;At<tt.added.length;At++){let Ht=tt.added[At],Zt=T.indexOf(Ht);if(Zt===-1){for(let Vt=0;Vt<C.length;Vt++)if(Vt>=T.length){T.push(Ht),Zt=Vt;break}else if(T[Vt]===null){T[Vt]=Ht,Zt=Vt;break}if(Zt===-1)break}let Dt=C[Zt];Dt&&Dt.connect(Ht)}}function Z(tt,At){At===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(At.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let At=tt.near,Ht=tt.far;d.texture!==null&&(d.depthNear>0&&(At=d.depthNear),d.depthFar>0&&(Ht=d.depthFar)),U.near=O.near=R.near=At,U.far=O.far=R.far=Ht,(G!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,X=U.far),U.layers.mask=tt.layers.mask|6,R.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let Zt=tt.parent,Dt=U.cameras;Z(U,Zt);for(let Vt=0;Vt<Dt.length;Vt++)Z(Dt[Vt],Zt);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&tt.isPerspectiveCamera&&(D={camera:tt,fov:tt.fov,zoom:tt.zoom}),ut(tt,U,Zt)};function ut(tt,At,Ht){Ht===null?tt.matrix.copy(At.matrixWorld):(tt.matrix.copy(Ht.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(At.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(At.projectionMatrix),tt.projectionMatrixInverse.copy(At.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=ka*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(tt){l=tt,f!==null&&(f.fixedFoveation=tt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=tt)},this.hasDepthSensing=function(){return d.texture!==null},this.getDepthSensingMesh=function(){return d.getMesh(U)},this.getCameraTexture=function(tt){return g[tt]};let Pt=null;function zt(tt,At){if(c=At.getViewerPose(u||a),h=At,c!==null){let Ht=c.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let Zt=!1;Ht.length!==U.cameras.length&&(U.cameras.length=0,Zt=!0);for(let Yt=0;Yt<Ht.length;Yt++){let xe=Ht[Yt],be=null;if(m!==null)be=m.getViewport(xe);else{let _t=p.getViewSubImage(f,xe);be=_t.viewport,Yt===0&&(t.setRenderTargetTextures(w,_t.colorTexture,_t.depthStencilTexture),t.setRenderTarget(w))}let J=F[Yt];J===void 0&&(J=new _n,J.layers.enable(Yt),J.viewport=new Ie,F[Yt]=J),J.matrix.fromArray(xe.transform.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale),J.projectionMatrix.fromArray(xe.projectionMatrix),J.projectionMatrixInverse.copy(J.projectionMatrix).invert(),J.viewport.set(be.x,be.y,be.width,be.height),Yt===0&&(U.matrix.copy(J.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Zt===!0&&U.cameras.push(J)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let Yt=p.getDepthInformation(Ht[0]);Yt&&Yt.isValid&&Yt.texture&&d.init(Yt,s.renderState)}if(Dt&&Dt.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let Yt=0;Yt<Ht.length;Yt++){let xe=Ht[Yt].camera;if(xe){let be=g[xe];be||(be=new Ar,g[xe]=be);let J=p.getCameraImage(xe);be.sourceTexture=J}}}}for(let Ht=0;Ht<C.length;Ht++){let Zt=T[Ht],Dt=C[Ht];Zt!==null&&Dt!==void 0&&Dt.update(Zt,At,u||a)}Pt&&Pt(tt,At),At.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:At}),h=null}let te=new Uh;te.setAnimationLoop(zt),this.setAnimationLoop=function(tt){Pt=tt},this.dispose=function(){}}},Yg=new Te,qh=new me;qh.set(-1,0,0,0,1,0,0,0,1);function Zg(i,t){function e(d,g){d.matrixAutoUpdate===!0&&d.updateMatrix(),g.value.copy(d.matrix)}function n(d,g){g.color.getRGB(d.fogColor.value,bc(i)),g.isFog?(d.fogNear.value=g.near,d.fogFar.value=g.far):g.isFogExp2&&(d.fogDensity.value=g.density)}function s(d,g,y,A,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(d,g):g.isMeshLambertMaterial?(r(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(d,g),p(d,g)):g.isMeshPhongMaterial?(r(d,g),c(d,g),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(d,g),f(d,g),g.isMeshPhysicalMaterial&&m(d,g,w)):g.isMeshMatcapMaterial?(r(d,g),h(d,g)):g.isMeshDepthMaterial?r(d,g):g.isMeshDistanceMaterial?(r(d,g),v(d,g)):g.isMeshNormalMaterial?r(d,g):g.isLineBasicMaterial?(a(d,g),g.isLineDashedMaterial&&o(d,g)):g.isPointsMaterial?l(d,g,y,A):g.isSpriteMaterial?u(d,g):g.isShadowMaterial?(d.color.value.copy(g.color),d.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(d,g){d.opacity.value=g.opacity,g.color&&d.diffuse.value.copy(g.color),g.emissive&&d.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.bumpMap&&(d.bumpMap.value=g.bumpMap,e(g.bumpMap,d.bumpMapTransform),d.bumpScale.value=g.bumpScale,g.side===en&&(d.bumpScale.value*=-1)),g.normalMap&&(d.normalMap.value=g.normalMap,e(g.normalMap,d.normalMapTransform),d.normalScale.value.copy(g.normalScale),g.side===en&&d.normalScale.value.negate()),g.displacementMap&&(d.displacementMap.value=g.displacementMap,e(g.displacementMap,d.displacementMapTransform),d.displacementScale.value=g.displacementScale,d.displacementBias.value=g.displacementBias),g.emissiveMap&&(d.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,d.emissiveMapTransform)),g.specularMap&&(d.specularMap.value=g.specularMap,e(g.specularMap,d.specularMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest);let y=t.get(g),A=y.envMap,w=y.envMapRotation;A&&(d.envMap.value=A,d.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&d.envMapRotation.value.premultiply(qh),d.reflectivity.value=g.reflectivity,d.ior.value=g.ior,d.refractionRatio.value=g.refractionRatio),g.lightMap&&(d.lightMap.value=g.lightMap,d.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,d.lightMapTransform)),g.aoMap&&(d.aoMap.value=g.aoMap,d.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,d.aoMapTransform))}function a(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform))}function o(d,g){d.dashSize.value=g.dashSize,d.totalSize.value=g.dashSize+g.gapSize,d.scale.value=g.scale}function l(d,g,y,A){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.size.value=g.size*y,d.scale.value=A*.5,g.map&&(d.map.value=g.map,e(g.map,d.uvTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function u(d,g){d.diffuse.value.copy(g.color),d.opacity.value=g.opacity,d.rotation.value=g.rotation,g.map&&(d.map.value=g.map,e(g.map,d.mapTransform)),g.alphaMap&&(d.alphaMap.value=g.alphaMap,e(g.alphaMap,d.alphaMapTransform)),g.alphaTest>0&&(d.alphaTest.value=g.alphaTest)}function c(d,g){d.specular.value.copy(g.specular),d.shininess.value=Math.max(g.shininess,1e-4)}function p(d,g){g.gradientMap&&(d.gradientMap.value=g.gradientMap)}function f(d,g){d.metalness.value=g.metalness,g.metalnessMap&&(d.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,d.metalnessMapTransform)),d.roughness.value=g.roughness,g.roughnessMap&&(d.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,d.roughnessMapTransform)),g.envMap&&(d.envMapIntensity.value=g.envMapIntensity)}function m(d,g,y){d.ior.value=g.ior,g.diffuseRoughness>0&&(d.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(d.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,d.diffuseRoughnessMapTransform))),g.sheen>0&&(d.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),d.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(d.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,d.sheenColorMapTransform)),g.sheenRoughnessMap&&(d.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,d.sheenRoughnessMapTransform))),g.clearcoat>0&&(d.clearcoat.value=g.clearcoat,d.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(d.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,d.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(d.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===en&&d.clearcoatNormalScale.value.negate())),g.dispersion>0&&(d.dispersion.value=g.dispersion),g.retroreflectivity>0&&(d.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(d.iridescence.value=g.iridescence,d.iridescenceIOR.value=g.iridescenceIOR,d.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,d.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(d.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,d.iridescenceMapTransform)),g.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),g.transmission>0&&(d.transmission.value=g.transmission,d.transmissionSamplerMap.value=y.texture,d.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(d.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,d.transmissionMapTransform)),d.thickness.value=g.thickness,g.thicknessMap&&(d.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=g.attenuationDistance,d.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(d.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(d.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=g.specularIntensity,d.specularColor.value.copy(g.specularColor),g.specularColorMap&&(d.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,d.specularColorMapTransform)),g.specularIntensityMap&&(d.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,d.specularIntensityMapTransform))}function h(d,g){g.matcap&&(d.matcap.value=g.matcap)}function v(d,g){let y=t.get(g).light;d.referencePosition.value.setFromMatrixPosition(y.matrixWorld),d.nearDistance.value=y.shadow.camera.near,d.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Jg(i,t,e,n){let s={},r={};function a(y,A){let w=A.program;n.uniformBlockBinding(y,w,s[y.id])}function o(y,A){let w=s[y.id];w===void 0&&(h(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",d));let C=A.program;n.updateUBOMapping(y,C);let T=t.render.frame;r[y.id]!==T&&(u(y),r[y.id]=T)}function l(y){let A=i.createBuffer(),w=y.__size,C=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function u(y){let A=s[y.id],w=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let T=0,x=w.length;T<x;T++){let M=w[T];if(Array.isArray(M))for(let D=0,R=M.length;D<R;D++)c(M[D],T,D,C);else c(M,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(y,A,w,C){if(f(y,A,w,C)===!0){let T=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let D=0;D<x.length;D++){let R=x[D],O=v(R,!0);p(R,y.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,y.__data)}}function p(y,A,w){typeof y=="number"||typeof y=="boolean"?A[w]=y:y.isMatrix3?(A[w]=y.elements[0],A[w+1]=y.elements[1],A[w+2]=y.elements[2],A[w+3]=0,A[w+4]=y.elements[3],A[w+5]=y.elements[4],A[w+6]=y.elements[5],A[w+7]=0,A[w+8]=y.elements[6],A[w+9]=y.elements[7],A[w+10]=y.elements[8],A[w+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-w),w):y.toArray(A,w)}function f(y,A,w,C){let T=y.value,x=A+"_"+w;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let M=C[x],D=!1;for(let R=0;R<T.length;R++)m(T[R],M,R)===!0&&(D=!0);return D}return m(T,C,x)}function m(y,A,w){if(A[w]===void 0)return typeof y=="number"||typeof y=="boolean"?A[w]=y:ArrayBuffer.isView(y)?A[w]=y.slice():A[w]=y.clone(),!0;{let C=A[w];if(typeof y=="number"||typeof y=="boolean"){if(C!==y)return A[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(C.equals(y)===!1)return C.copy(y),!0}}return!1}function h(y){let A=y.uniforms,w=0,C=16;for(let x=0,M=A.length;x<M;x++){let D=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,O=D.length;R<O;R++){let F=D[R],U=Array.isArray(F.value)?F.value:[F.value],G=Array.isArray(A[x])||Array.isArray(F.value),X=w;for(let q=0,ot=U.length;q<ot;q++){let Z=U[q],ut=v(Z,G),Pt=w%C,zt=Pt%ut.boundary,te=Pt+zt;w+=zt,te!==0&&C-te<ut.storage&&(w+=C-te),q===0&&(X=w),w+=ut.storage}let Q=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Q((w-X)/Float32Array.BYTES_PER_ELEMENT),F.__offset=X}}let T=w%C;return T>0&&(w+=C-T),y.__size=w,y.__cache={},this}function v(y,A){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function d(y){let A=y.target;A.removeEventListener("dispose",d),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:g}}var Kg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mi=null;function Qg(){return mi===null&&(mi=new Sr(Kg,16,16,pi,on),mi.name="DFG_LUT",mi.minFilter=tn,mi.magFilter=tn,mi.wrapS=ri,mi.wrapT=ri,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}var Ko=class{constructor(t={}){let{canvas:e=lh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=rn}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=a;let v=m,d=new Set([po,fo,ho]),g=new Set([rn,In,qs,hs,co,uo]),y=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,F=null,U=null,G=null,X=null;this._outputColorSpace=En;let Q=0,q=0,ot=null,Z=-1,ut=null,Pt=new Ie,zt=new Ie,te=null,tt=new de(0),At=0,Ht=e.width,Zt=e.height,Dt=1,Vt=null,Ee=null,Yt=new Ie(0,0,Ht,Zt),xe=new Ie(0,0,Ht,Zt),be=!1,J=new Bi,_t=new Va,yt=!1,Gt=!1,Nt=new Te,Xt=new H,qt=new Ie,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function Ae(){return ot===null?Dt:1}let z=n;function Le(b,k){return e.getContext(b,k)}let oe,Jt,mt,ae,Wt,re,I,S,V,dt,lt,bt,Rt,j,st,Et,kt,N,it,ft,xt,Ct,Lt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",at,!1),e.addEventListener("webglcontextcreationerror",nt,!1),z===null){let k="webgl2";if(z=Le(k,b),z===null)throw Le(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ee()}catch(b){throw e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),ce("WebGLRenderer: "+b.message),b}function ee(){oe=new c0(z),oe.init(),xt=new Xg(z,oe),Jt=new Qm(z,oe,t,xt),mt=new Vg(z,oe),Jt.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),U=z.createFramebuffer(),G=z.createFramebuffer(),X=z.createFramebuffer(),ae=new d0(z),Wt=new Cg,re=new Wg(z,oe,mt,Wt,Jt,xt,ae),I=new l0(R),S=new hf(z),Ct=new Jm(z,S),V=new u0(z,S,ae,Ct),dt=new p0(z,V,S,Ct,ae),N=new f0(z,Jt,re),st=new jm(Wt),lt=new Rg(R,I,oe,Jt,Ct,st),bt=new Zg(R,Wt),Rt=new Ig,j=new Bg(oe),kt=new Zm(R,I,mt,dt,h,l),Et=new Gg(R,dt,Jt),Lt=new Jg(z,ae,Jt,mt),it=new Km(z,oe,ae),ft=new h0(z,oe,ae),ae.programs=lt.programs,R.capabilities=Jt,R.extensions=oe,R.properties=Wt,R.renderLists=Rt,R.shadowMap=Et,R.state=mt,R.info=ae}v!==rn&&(D=new g0(v,e.width,e.height,o,s,r));let B=new Bc(R,z);this.xr=B,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=oe.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=oe.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(b){b===void 0||b===Dt||(Dt=b,this.setSize(Ht,Zt,!1))},this.getSize=function(b){return b.set(Ht,Zt)},this.setSize=function(b,k,K=!0){if(B.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=b,Zt=k,e.width=Math.floor(b*Dt),e.height=Math.floor(k*Dt),K===!0&&(e.style.width=b+"px",e.style.height=k+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(Ht*Dt,Zt*Dt).floor()},this.setDrawingBufferSize=function(b,k,K){Ht=b,Zt=k,Dt=K,e.width=Math.floor(b*K),e.height=Math.floor(k*K),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(v===rn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Pt)},this.getViewport=function(b){return b.copy(Yt)},this.setViewport=function(b,k,K,$){b.isVector4?Yt.set(b.x,b.y,b.z,b.w):Yt.set(b,k,K,$),mt.viewport(Pt.copy(Yt).multiplyScalar(Ae()).round())},this.getScissor=function(b){return b.copy(xe)},this.setScissor=function(b,k,K,$){b.isVector4?xe.set(b.x,b.y,b.z,b.w):xe.set(b,k,K,$),mt.scissor(zt.copy(xe).multiplyScalar(Ae()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(b){mt.setScissorTest(be=b)},this.setOpaqueSort=function(b){Vt=b},this.setTransparentSort=function(b){Ee=b},this.getClearColor=function(b){return b.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor(...arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,K=!0){let $=0;if(b){let Y=!1;if(ot!==null){let It=ot.texture.format;Y=d.has(It)}if(Y){let It=ot.texture.type,_=g.has(It),E=kt.getClearColor(),P=kt.getClearAlpha(),L=E.r,W=E.g,ct=E.b;_?(y[0]=L,y[1]=W,y[2]=ct,y[3]=P,z.clearBufferuiv(z.COLOR,0,y)):(A[0]=L,A[1]=W,A[2]=ct,A[3]=P,z.clearBufferiv(z.COLOR,0,A))}else $|=z.COLOR_BUFFER_BIT}k&&($|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&($|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&z.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",at,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),D!==null&&D.dispose(),kt.dispose(),Rt.dispose(),j.dispose(),re.dispose(),Wt.dispose(),I.dispose(),dt.dispose(),V.dispose(),Ct.dispose(),Lt.dispose(),lt.dispose(),B.dispose(),B.removeEventListener("sessionstart",xn),B.removeEventListener("sessionend",Kt),he.stop()};function rt(b){b.preventDefault(),yc("WebGLRenderer: Context Lost."),O=!0}function at(){yc("WebGLRenderer: Context Restored."),O=!1;let b=ae.autoReset,k=Et.enabled,K=Et.autoUpdate,$=Et.needsUpdate,Y=Et.type;ee(),ae.autoReset=b,Et.enabled=k,Et.autoUpdate=K,Et.needsUpdate=$,Et.type=Y}function nt(b){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Tt(b){let k=b.target;k.removeEventListener("dispose",Tt),vt(k)}function vt(b){Ft(b),Wt.remove(b)}function Ft(b){let k=Wt.get(b).programs;k!==void 0&&(k.forEach(function(K){lt.releaseProgram(K)}),(b.isShaderMaterial||b.isNodeMaterial)&&lt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,K,$,Y,It){k===null&&(k=Qt);let _=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,E=jr(b,k,K,$,Y);mt.setMaterial($,_);let P=K.index,L=1;if($.wireframe===!0){if(P=V.getWireframeAttribute(K),P===void 0)return;L=2}let W=K.drawRange,ct=K.attributes.position,et=W.start*L,ht=(W.start+W.count)*L;It!==null&&(et=Math.max(et,It.start*L),ht=Math.min(ht,(It.start+It.count)*L)),P!==null?(et=Math.max(et,0),ht=Math.min(ht,P.count)):ct!=null&&(et=Math.max(et,0),ht=Math.min(ht,ct.count));let St=ht-et;if(St<0||St===1/0)return;Ct.setup(Y,$,E,K,P);let pt,Mt=it;if(P!==null&&(pt=S.get(P),Mt=ft,Mt.setIndex(pt)),Y.isMesh)$.wireframe===!0?(mt.setLineWidth($.wireframeLinewidth*Ae()),Mt.setMode(z.LINES)):Mt.setMode(z.TRIANGLES);else if(Y.isLine){let jt=$.linewidth;jt===void 0&&(jt=1),mt.setLineWidth(jt*Ae()),Y.isLineSegments?Mt.setMode(z.LINES):Y.isLineLoop?Mt.setMode(z.LINE_LOOP):Mt.setMode(z.LINE_STRIP)}else Y.isPoints?Mt.setMode(z.POINTS):Y.isSprite&&Mt.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))Mt.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let jt=Y._multiDrawStarts,gt=Y._multiDrawCounts,se=Y._multiDrawCount,Bt=P?S.get(P).bytesPerElement:1,le=Wt.get($).currentProgram.getUniforms();for(let pe=0;pe<se;pe++)le.setValue(z,"_gl_DrawID",pe),Mt.render(jt[pe]/Bt,gt[pe])}else if(Y.isInstancedMesh)Mt.renderInstances(et,St,Y.count);else if(K.isInstancedBufferGeometry){let jt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,gt=Math.min(K.instanceCount,jt);Mt.renderInstances(et,St,gt)}else Mt.render(et,St)};function $t(b,k,K,$){F!==null&&b.isNodeMaterial&&F.setObject($,b),yt===!0&&st.setState(b,K,!1),b.transparent===!0&&b.side===Ye&&b.forceSinglePass===!1?(b.side=en,b.needsUpdate=!0,Ki(b,k,$),b.side=Vi,b.needsUpdate=!0,Ki(b,k,$),b.side=Ye):Ki(b,k,$)}this.compile=function(b,k,K=null){K===null&&(K=b),F!==null&&F.renderStart(b,k,K),T=j.get(K),T.init(k),M.push(T),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),b!==K&&b.traverseVisible(function(Y){Y.isLight&&Y.layers.test(k.layers)&&(T.pushLight(Y),Y.castShadow&&T.pushShadow(Y))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Gt=this.localClippingEnabled,yt=st.init(this.clippingPlanes,Gt),yt===!0&&st.setGlobalState(this.clippingPlanes,k),F!==null&&Et.render(T.state.shadowsArray,K,k);let $=new Set;return b.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let It=Y.material;if(It)if(Array.isArray(It))for(let _=0;_<It.length;_++){let E=It[_];$t(E,K,k,Y),$.add(E)}else $t(It,K,k,Y),$.add(It)}),T=M.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(b,k,K=null){let $=this.compile(b,k,K);return new Promise(Y=>{function It(){if($.forEach(function(_){let P=Wt.get(_).currentProgram;(P===void 0||P.isReady())&&$.delete(_)}),$.size===0){Y(b);return}setTimeout(It,10)}oe.get("KHR_parallel_shader_compile")!==null?It():setTimeout(It,10)})};let fe=null;function Qe(b){fe&&fe(b)}function xn(){he.stop()}function Kt(){he.start()}let he=new Uh;he.setAnimationLoop(Qe),typeof self<"u"&&he.setContext(self),this.setAnimationLoop=function(b){fe=b,B.setAnimationLoop(b),b===null?he.stop():he.start()},B.addEventListener("sessionstart",xn),B.addEventListener("sessionend",Kt),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(b,k);let K=B.enabled===!0&&B.isPresenting===!0,$=D!==null&&(ot===null||K)&&D.begin(R,ot);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(k),k=B.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,k,ot),T=j.get(b,M.length),T.init(k),T.state.textureUnits=re.getTextureUnits(),M.push(T),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?_t.setFromArrayCamera(k):J.setFromProjectionMatrix(Nt,Nn,k.reversedDepth),Gt=this.localClippingEnabled,yt=st.init(this.clippingPlanes,Gt),C=Rt.get(b,x.length),C.init(),x.push(C),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let _=R.xr.getDepthSensingMesh();_!==null&&Re(_,k,-1/0,R.sortObjects)}Re(b,k,0,R.sortObjects),C.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(Vt,Ee),_e=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,_e&&kt.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),yt===!0&&st.beginShadows();let Y=T.state.shadowsArray;if(Et.render(Y,b,k),yt===!0&&st.endShadows(),($&&D.hasRenderPass())===!1){let _=C.opaque,E=C.transmissive;if(T.setupLights(),k.isArrayCamera){let P=k.cameras;if(E.length>0)for(let L=0,W=P.length;L<W;L++){let ct=P[L];un(_,E,b,ct)}_e&&kt.render(b);for(let L=0,W=P.length;L<W;L++){let ct=P[L];Sn(C,b,ct,ct.viewport)}}else E.length>0&&un(_,E,b,k),_e&&kt.render(b),Sn(C,b,k)}ot!==null&&q===0&&(re.updateMultisampleRenderTarget(ot),re.updateRenderTargetMipmap(ot)),$&&D.end(R),b.isScene===!0&&b.onAfterRender(R,b,k),Ct.resetDefaultState(),Z=-1,ut=null,M.pop(),M.length>0?(T=M[M.length-1],re.setTextureUnits(T.state.textureUnits),yt===!0&&st.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,F!==null&&F.renderEnd()};function Re(b,k,K,$){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)K=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let _=k.isArrayCamera?_t:J;if(!b.frustumCulled||b.intersectsFrustum(_)){$&&qt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Nt);let E=dt.update(b),P=b.material;P.visible&&C.push(b,E,P,K,qt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let _=k.isArrayCamera?_t:J;if(!b.frustumCulled||b.intersectsFrustum(_)){let E=dt.update(b),P=b.material;if($&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),qt.copy(b.boundingSphere.center)):(E.boundingSphere===null&&E.computeBoundingSphere(),qt.copy(E.boundingSphere.center)),qt.applyMatrix4(b.matrixWorld).applyMatrix4(Nt)),Array.isArray(P)){let L=E.groups;for(let W=0,ct=L.length;W<ct;W++){let et=L[W],ht=P[et.materialIndex];ht&&ht.visible&&C.push(b,E,ht,K,qt.z,et,k)}}else P.visible&&C.push(b,E,P,K,qt.z,null,k)}}}let It=b.children;for(let _=0,E=It.length;_<E;_++)Re(It[_],k,K,$)}function Sn(b,k,K,$){let{opaque:Y,transmissive:It,transparent:_}=b;T.setupLightsView(K),yt===!0&&st.setGlobalState(R.clippingPlanes,K),$&&mt.viewport(Pt.copy($)),Y.length>0&&vn(Y,k,K),It.length>0&&vn(It,k,K),_.length>0&&vn(_,k,K),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function un(b,k,K,$){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[$.id]===void 0){let et=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[$.id]=new Ke(1,1,{generateMipmaps:!0,type:et?on:rn,minFilter:Ei,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:we.workingColorSpace})}let It=T.state.transmissionRenderTarget[$.id],_=$.viewport||Pt;It.setSize(_.z*R.transmissionResolutionScale,_.w*R.transmissionResolutionScale);let E=R.getRenderTarget(),P=R.getActiveCubeFace(),L=R.getActiveMipmapLevel();R.setRenderTarget(It),R.getClearColor(tt),At=R.getClearAlpha(),At<1&&R.setClearColor(16777215,.5),R.clear(),_e&&kt.render(K);let W=R.toneMapping;R.toneMapping=Bn;let ct=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),T.setupLightsView($),yt===!0&&st.setGlobalState(R.clippingPlanes,$),vn(b,K,$),re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It),oe.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ht=0,St=k.length;ht<St;ht++){let pt=k[ht],{object:Mt,geometry:jt,material:gt,group:se}=pt;if(gt.side===Ye&&Mt.layers.test($.layers)){let Bt=gt.side;gt.side=en,gt.needsUpdate=!0,Ci(Mt,K,$,jt,gt,se),gt.side=Bt,gt.needsUpdate=!0,et=!0}}et===!0&&(re.updateMultisampleRenderTarget(It),re.updateRenderTargetMipmap(It))}R.setRenderTarget(E,P,L),R.setClearColor(tt,At),ct!==void 0&&($.viewport=ct),R.toneMapping=W}function vn(b,k,K){let $=k.isScene===!0?k.overrideMaterial:null;for(let Y=0,It=b.length;Y<It;Y++){let _=b[Y],{object:E,geometry:P,group:L}=_,W=_.material;W.allowOverride===!0&&$!==null&&(W=$),E.layers.test(K.layers)&&Ci(E,k,K,P,W,L)}}function Ci(b,k,K,$,Y,It){F!==null&&Y.isNodeMaterial&&F.setObject(b,Y),b.onBeforeRender(R,k,K,$,Y,It),b.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),Y.onBeforeRender(R,k,K,$,b,It),Y.transparent===!0&&Y.side===Ye&&Y.forceSinglePass===!1?(Y.side=en,Y.needsUpdate=!0,R.renderBufferDirect(K,k,$,Y,b,It),Y.side=Vi,Y.needsUpdate=!0,R.renderBufferDirect(K,k,$,Y,b,It),Y.side=Ye):R.renderBufferDirect(K,k,$,Y,b,It),b.onAfterRender(R,k,K,$,Y,It)}function ti(b){let k=0;for(let K of b)K.texture!==null&&k++;return k}function Ki(b,k,K){k.isScene!==!0&&(k=Qt);let $=Wt.get(b),Y=T.state.lights,It=T.state.shadowsArray,_=Y.state.version,E=lt.getParameters(b,Y.state,It,k,K,T.state.lightProbeGridArray),P=lt.getProgramCacheKey(E),L=$.programs;$.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,$.fog=k.fog;let W=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;$.envMap=I.get(b.envMap||$.environment,W),$.envMapRotation=$.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,L===void 0&&(b.addEventListener("dispose",Tt),L=new Map,$.programs=L,$.programVariants=new Map);let ct=L.get(P);if(ct!==void 0){if($.currentProgram===ct&&$.lightsStateVersion===_)return Pi(b,E),ct}else E.uniforms=lt.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,K,E),b.onBeforeCompile(E,R),ct=lt.acquireProgram(E,P),L.set(P,ct),$.uniforms=E.uniforms;let et=$.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(et.clippingPlanes=st.uniform),Pi(b,E),$.needsLights=or(b),$.lightsStateVersion=_,$.needsLights&&(et.ambientLightColor.value=Y.state.ambient,et.sunLights.value=Y.state.sun,et.sunLightShadows.value=Y.state.sunShadow,et.directionalLights.value=Y.state.directional,et.directionalLightShadows.value=Y.state.directionalShadow,et.spotLights.value=Y.state.spot,et.spotLightShadows.value=Y.state.spotShadow,et.rectAreaLights.value=Y.state.rectArea,et.ltc_1.value=Y.state.rectAreaLTC1,et.ltc_2.value=Y.state.rectAreaLTC2,et.pointLights.value=Y.state.point,et.pointLightShadows.value=Y.state.pointShadow,et.hemisphereLights.value=Y.state.hemi,et.sunShadowMatrix.value=Y.state.sunShadowMatrix,et.sunShadowCascade.value=Y.state.sunShadowCascade,et.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,et.spotLightMatrix.value=Y.state.spotLightMatrix,et.spotLightMap.value=Y.state.spotLightMap,et.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.numLightProbeGrids=ti(T.state.lightProbeGridArray),$.currentProgram=ct,$.uniformsList=null,ct}function Qr(b,k,K,$,Y){let It=Wt.get(b),_=It.currentProgram.id+","+$+","+Y,E=It.programVariants.get(_);return E===void 0?(E=Ki(b,k,K),It.programVariants.set(_,E)):(It.currentProgram=E,It.uniformsList=null,It.outputColorSpace=$,It.toneMapping=Y),E}function gs(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=Ys.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function Pi(b,k){let K=Wt.get(b);K.outputColorSpace=k.outputColorSpace,K.batching=k.batching,K.batchingColor=k.batchingColor,K.instancing=k.instancing,K.instancingColor=k.instancingColor,K.instancingMorph=k.instancingMorph,K.skinning=k.skinning,K.morphTargets=k.morphTargets,K.morphNormals=k.morphNormals,K.morphColors=k.morphColors,K.morphTargetsCount=k.morphTargetsCount,K.numClippingPlanes=k.numClippingPlanes,K.numIntersection=k.numClipIntersection,K.vertexAlphas=k.vertexAlphas,K.vertexTangents=k.vertexTangents,K.toneMapping=k.toneMapping}function jr(b,k,K,$,Y){k.isScene!==!0&&(k=Qt),re.resetTextureUnits();let It=k.fog,_=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?k.environment:null,E=ot===null?R.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:we.workingColorSpace,P=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,L=I.get($.envMap||_,P),W=$.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),et=!!K.morphAttributes.position,ht=!!K.morphAttributes.normal,St=!!K.morphAttributes.color,pt=Bn;$.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(pt=R.toneMapping);let Mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,jt=Mt!==void 0?Mt.length:0,gt=Wt.get($),se=T.state.lights;if(yt===!0&&(Gt===!0||b!==ut)){let Ue=b===ut&&$.id===Z;st.setState($,b,Ue)}let Bt=!1,le=!1;$.version===gt.__version?gt.needsLights&&gt.lightsStateVersion!==se.state.version||Y.isBatchedMesh&&gt.batching===!1||!Y.isBatchedMesh&&gt.batching===!0||Y.isBatchedMesh&&gt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&gt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&gt.instancing===!1||!Y.isInstancedMesh&&gt.instancing===!0||Y.isSkinnedMesh&&gt.skinning===!1||!Y.isSkinnedMesh&&gt.skinning===!0||Y.isInstancedMesh&&gt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&gt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&gt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&gt.instancingMorph===!1&&Y.morphTexture!==null||gt.envMap!==L||$.fog===!0&&gt.fog!==It||gt.numClippingPlanes!==void 0&&(gt.numClippingPlanes!==st.numPlanes||gt.numIntersection!==st.numIntersection)||gt.vertexAlphas!==W||gt.vertexTangents!==ct||gt.morphTargets!==et||gt.morphNormals!==ht||gt.morphColors!==St||gt.morphTargetsCount!==jt||gt.numLightProbeGrids!==ti(T.state.lightProbeGridArray)?Bt=!0:(gt.outputColorSpace!==E||gt.toneMapping!==pt)&&(le=!0):(Bt=!0,gt.__version=$.version);let pe=gt.currentProgram;(Bt===!0||le===!0)&&(pe=le===!0?Qr($,k,Y,E,pt):Ki($,k,Y),F&&$.isNodeMaterial&&F.onUpdateProgram($,pe,gt));let Ce=!1,Ne=!1,Ge=!1,ye=pe.getUniforms(),qe=gt.uniforms;if(mt.useProgram(pe.program)&&(Ce=!0,Ne=!0,Ge=!0),$.id!==Z&&(Z=$.id,Ne=!0),Ce||ut!==b){mt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",b.projectionMatrix),ye.setValue(z,"viewMatrix",b.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(z,Xt.setFromMatrixPosition(b.matrixWorld)),Jt.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ye.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),ut!==b&&(ut=b,Ne=!0,Ge=!0)}if(gt.needsLights&&(se.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",se.state.sunShadowMap,re),se.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",se.state.directionalShadowMap,re),se.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",se.state.spotShadowMap,re),se.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",se.state.pointShadowMap,re)),Y.isSkinnedMesh){ye.setOptional(z,Y,"bindMatrix"),ye.setOptional(z,Y,"bindMatrixInverse");let Ue=Y.skeleton;Ue&&(Ue.boneTexture===null&&Ue.computeBoneTexture(),ye.setValue(z,"boneTexture",Ue.boneTexture,re))}Y.isBatchedMesh&&(ye.setOptional(z,Y,"batchingTexture"),ye.setValue(z,"batchingTexture",Y._matricesTexture,re),ye.setOptional(z,Y,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",Y._indirectTexture,re),ye.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",Y._colorsTexture,re));let bn=K.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&N.update(Y,K,pe),(Ne||gt.receiveShadow!==Y.receiveShadow)&&(gt.receiveShadow=Y.receiveShadow,ye.setValue(z,"receiveShadow",Y.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&k.environment!==null&&(qe.envMapIntensity.value=k.environmentIntensity),qe.dfgLUT!==void 0&&(qe.dfgLUT.value=Qg()),Ne){if(ye.setValue(z,"toneMappingExposure",R.toneMappingExposure),gt.needsLights&&hl(qe,Ge),It&&$.fog===!0&&bt.refreshFogUniforms(qe,It),bt.refreshMaterialUniforms(qe,$,Dt,Zt,T.state.transmissionRenderTarget[b.id]),gt.needsLights&&gt.numLightProbeGrids>0){let Ue=w,je=0;for(let ei of T.state.lightProbeGridArray)ei.texture!==null&&(Ue.textures[je]=ei.texture,Ue.min[je]=ei.boundingBox.min,Ue.max[je]=ei.boundingBox.max,Ue.resolution[je]=ei.resolution,Ue.intensity[je]=ei.intensity,je++);for(let ei in Ue)Ue[ei].length=je;qe.probesSH.value=Ue.textures,qe.probesMin.value=Ue.min,qe.probesMax.value=Ue.max,qe.probesResolution.value=Ue.resolution,qe.probesIntensity.value=Ue.intensity}Ys.upload(z,gs(gt),qe,re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Ys.upload(z,gs(gt),qe,re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ye.setValue(z,"center",Y.center),ye.setValue(z,"modelViewMatrix",Y.modelViewMatrix),ye.setValue(z,"normalMatrix",Y.normalMatrix),ye.setValue(z,"modelMatrix",Y.matrixWorld),$.uniformsGroups!==void 0){let Ue=$.uniformsGroups;for(let je=0,ei=Ue.length;je<ei;je++){let Jc=Ue[je];Lt.update(Jc,pe),Lt.bind(Jc,pe)}}return pe}function hl(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function or(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(b,k,K){let $=Wt.get(b);$.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Wt.get(b.texture).__webglTexture=k,Wt.get(b.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:K,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let K=Wt.get(b);K.__webglFramebuffer=k,K.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,K=0){ot=b,Q=k,q=K;let $=null,Y=!1,It=!1;if(b){let E=Wt.get(b);if(E.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(z.FRAMEBUFFER,E.__webglFramebuffer),Pt.copy(b.viewport),zt.copy(b.scissor),te=b.scissorTest,mt.viewport(Pt),mt.scissor(zt),mt.setScissorTest(te),Z=-1;return}else if(E.__webglFramebuffer===void 0)re.setupRenderTarget(b);else if(E.__hasExternalTextures)re.rebindTextures(b,Wt.get(b.texture).__webglTexture,Wt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let W=b.depthTexture;if(E.__boundDepthTexture!==W){if(W!==null&&Wt.has(W)&&(b.width!==W.image.width||b.height!==W.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");re.setupDepthRenderbuffer(b)}}let P=b.texture;(P.isData3DTexture||P.isDataArrayTexture||P.isCompressedArrayTexture)&&(It=!0);let L=Wt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(L[k])?$=L[k][K]:$=L[k],Y=!0):b.samples>0&&re.useMultisampledRTT(b)===!1?$=Wt.get(b).__webglMultisampledFramebuffer:Array.isArray(L)?$=L[K]:$=L,Pt.copy(b.viewport),zt.copy(b.scissor),te=b.scissorTest}else Pt.copy(Yt).multiplyScalar(Dt).round(),zt.copy(xe).multiplyScalar(Dt).round(),te=be;if(K!==0&&($=U),mt.bindFramebuffer(z.FRAMEBUFFER,$)&&mt.drawBuffers(b,$),mt.viewport(Pt),mt.scissor(zt),mt.setScissorTest(te),Y){let E=Wt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,E.__webglTexture,K)}else if(It){let E=k;for(let P=0;P<b.textures.length;P++){let L=Wt.get(b.textures[P]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+P,L.__webglTexture,K,E)}}else if(b!==null&&K!==0){let E=Wt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,E.__webglTexture,K)}Z=-1};function ta(b){let k=Wt.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=Jt.textureFormatReadable(b.format),k.__typeReadable=Jt.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,K,$,Y,It,_,E=0){if(!(b&&b.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let P=Wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_!==void 0&&(P=P[_]),Array.isArray(P)&&(P=P[0]),P){let L=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,P);try{let W=b.textures[E],ct=W.format,et=W.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+E);let ht=ta(W);if(ht.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ht.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-$&&K>=0&&K<=b.height-Y&&z.readPixels(k,K,$,Y,xt.convert(ct),xt.convert(et),It)}finally{mt.bindFramebuffer(z.READ_FRAMEBUFFER,L)}}},this.readRenderTargetPixelsAsync=async function(b,k,K,$,Y,It,_,E=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let P=Wt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&_!==void 0&&(P=P[_]),Array.isArray(P)&&(P=P[0]),P)if(k>=0&&k<=b.width-$&&K>=0&&K<=b.height-Y){let L=mt.getBoundFramebuffer(z.READ_FRAMEBUFFER);mt.bindFramebuffer(z.READ_FRAMEBUFFER,P);let W=b.textures[E],ct=W.format,et=W.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+E);let ht=ta(W);if(ht.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ht.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let St=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.bufferData(z.PIXEL_PACK_BUFFER,It.byteLength,z.STREAM_READ),z.readPixels(k,K,$,Y,xt.convert(ct),xt.convert(et),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(z.READ_FRAMEBUFFER,L);let pt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await uh(z,pt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,St),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,It),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(St),z.deleteSync(pt),It}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,K=0){let $=Math.pow(2,-K),Y=Math.floor(b.image.width*$),It=Math.floor(b.image.height*$),_=k!==null?k.x:0,E=k!==null?k.y:0;re.setTexture2D(b,0),mt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,_,E,Y,It),mt.unbindTexture()},this.copyTextureToTexture=function(b,k,K=null,$=null,Y=0,It=0){let _,E,P,L,W,ct,et,ht,St,pt=b.isCompressedTexture?b.mipmaps[It]:b.image;if(K!==null)_=K.max.x-K.min.x,E=K.max.y-K.min.y,P=K.isBox3?K.max.z-K.min.z:1,L=K.min.x,W=K.min.y,ct=K.isBox3?K.min.z:0;else{let ye=Math.pow(2,-Y);_=Math.floor(b.width*ye),E=Math.floor(b.height*ye),b.isDataArrayTexture?P=pt.depth:b.isData3DTexture?P=Math.floor(pt.depth*ye):P=1,L=0,W=0,ct=0}$!==null?(et=$.x,ht=$.y,St=$.z):(et=0,ht=0,St=0);let Mt=xt.convert(k.format),jt=xt.convert(k.type),gt;k.isData3DTexture?(re.setTexture3D(k,0),gt=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(re.setTexture2DArray(k,0),gt=z.TEXTURE_2D_ARRAY):(re.setTexture2D(k,0),gt=z.TEXTURE_2D),mt.activeTexture(z.TEXTURE0),mt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),mt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),mt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let se=mt.getParameter(z.UNPACK_ROW_LENGTH),Bt=mt.getParameter(z.UNPACK_IMAGE_HEIGHT),le=mt.getParameter(z.UNPACK_SKIP_PIXELS),pe=mt.getParameter(z.UNPACK_SKIP_ROWS),Ce=mt.getParameter(z.UNPACK_SKIP_IMAGES);mt.pixelStorei(z.UNPACK_ROW_LENGTH,pt.width),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,pt.height),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,L),mt.pixelStorei(z.UNPACK_SKIP_ROWS,W),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,ct);let Ne=b.isDataArrayTexture||b.isData3DTexture,Ge=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let ye=Wt.get(b),qe=Wt.get(k),bn=Wt.get(ye.__renderTarget),Ue=Wt.get(qe.__renderTarget);mt.bindFramebuffer(z.READ_FRAMEBUFFER,bn.__webglFramebuffer),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let je=0;je<P;je++)Ne&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(b).__webglTexture,Y,ct+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.get(k).__webglTexture,It,St+je)),z.blitFramebuffer(L,W,L+_,W+E,et,ht,et+_,ht+E,z.DEPTH_BUFFER_BIT,z.NEAREST);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||b.isRenderTargetTexture||Wt.has(b)){let ye=Wt.get(b),qe=Wt.get(k);mt.bindFramebuffer(z.READ_FRAMEBUFFER,G),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,X);for(let bn=0;bn<P;bn++)Ne?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,Y,ct+bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,Y),Ge?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qe.__webglTexture,It,St+bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,qe.__webglTexture,It),Y!==0?z.blitFramebuffer(L,W,L+_,W+E,et,ht,et+_,ht+E,z.COLOR_BUFFER_BIT,z.NEAREST):Ge?z.copyTexSubImage3D(gt,It,et,ht,St+bn,L,W,_,E):z.copyTexSubImage2D(gt,It,et,ht,L,W,_,E);mt.bindFramebuffer(z.READ_FRAMEBUFFER,null),mt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ge?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(gt,It,et,ht,St,_,E,P,Mt,jt,pt.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(gt,It,et,ht,St,pt.width,pt.height,P,Mt,pt.data):z.texSubImage3D(gt,It,et,ht,St,_,E,P,Mt,jt,pt):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,It,et,ht,_,E,Mt,jt,pt.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,It,et,ht,pt.width,pt.height,Mt,pt.data):z.texSubImage2D(z.TEXTURE_2D,It,et,ht,_,E,Mt,jt,pt);mt.pixelStorei(z.UNPACK_ROW_LENGTH,se),mt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Bt),mt.pixelStorei(z.UNPACK_SKIP_PIXELS,le),mt.pixelStorei(z.UNPACK_SKIP_ROWS,pe),mt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ce),It===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(gt),mt.unbindTexture()},this.initRenderTarget=function(b){Wt.get(b).__webglFramebuffer===void 0&&re.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?re.setTextureCube(b,0):b.isData3DTexture?re.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?re.setTexture2DArray(b,0):re.setTexture2D(b,0),mt.unbindTexture()},this.resetState=function(){Q=0,q=0,ot=null,mt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}};var tl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},jg=new as(-1,1,1,-1,0,1),Oc=class extends De{constructor(){super(),this.setAttribute("position",new ie([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ie([0,2,0,0,2,0],2))}},tx=new Oc,js=class{constructor(t){this._mesh=new ze(tx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,jg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var el={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var $h={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new de(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var tr=class i extends tl{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Ot(t.x,t.y):new Ot(256,256),this.clearColor=new de(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Ke(r,a,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let p=new Ke(r,a,{type:on,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+c,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new Ke(r,a,{type:on,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=$h;this.highPassUniforms=Xr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Be({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new Ot(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let u=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=u,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Xr.clone(el.uniforms),this.blendMaterial=new Be({uniforms:this.copyUniforms,vertexShader:el.vertexShader,fragmentShader:el.fragmentShader,premultipliedAlpha:!0,blending:Fr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new de,this._oldClearAlpha=1,this._basic=new Hs,this._fsQuad=new js(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ot(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,u=o+l;s.push((a*o+(a+1)*l)/u),r.push(u)}return new Be({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ot(.5,.5)},direction:{value:new Ot(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(t){return new Be({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};tr.BlurDirectionX=new Ot(1,0);tr.BlurDirectionY=new Ot(0,1);var wt=(i,t,e)=>new H(i,t,e);var ex=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)});async function zc(i,{slice:t=12,alive:e=()=>!0}={}){let n=performance.now();for(;;){let s=i.next();if(s.done)return s.value;if(!(performance.now()-n<t)){if(await ex(),!e())return null;n=performance.now()}}}function Zr(i,t,e=8,{flow:n=[0,1],rough:s=0,seed:r=1,cap:a=!0}={}){let o=[],l=[],u=[],c=[],p=[],f=i.length,m=i.map((y,A)=>i[Math.min(f-1,A+1)].clone().sub(i[Math.max(0,A-1)]).normalize()),h=Math.abs(m[0].y)>.9?wt(1,0,0):wt(0,1,0);h.sub(m[0].clone().multiplyScalar(h.dot(m[0]))).normalize();let v=0;for(let y=0;y<f;y++){y&&(v+=i[y].distanceTo(i[y-1]),h.sub(m[y].clone().multiplyScalar(h.dot(m[y]))).normalize());let A=m[y].clone().cross(h),w=ve(n[0],n[1],y/(f-1));for(let C=0;C<=e;C++){let T=C/e*Fe,x=s?1+s*(Math.sin(T*3+r+v*2.1)*.5+Math.sin(T*5-r*2+v*5)*.3+Math.sin(T*2+v*9+r)*.25):1,M=t[y]*x,D=Math.cos(T)*M,R=Math.sin(T)*M;if(o.push(i[y].x+h.x*D+A.x*R,i[y].y+h.y*D+A.y*R,i[y].z+h.z*D+A.z*R),l.push(C/e,v),c.push(w),p.push(h.x*D+A.x*R,h.y*D+A.y*R,h.z*D+A.z*R,v+r*3.3),y<f-1&&C<e){let O=y*(e+1)+C;u.push(O,O+1,O+e+1,O+1,O+e+2,O+e+1)}}}if(a){let y=o.length/3,A=i[f-1];o.push(A.x,A.y,A.z),l.push(0,v),c.push(n[1]),p.push(0,0,0,v+r*3.3);for(let w=0;w<e;w++)u.push((f-1)*(e+1)+w,(f-1)*(e+1)+w+1,y)}let d=new De;d.setAttribute("position",new ie(o,3)),d.setAttribute("uv",new ie(l,2)),d.setAttribute("aD",new ie(p,4)),d.setIndex(u),d.computeVertexNormals();let g=d.attributes.normal;for(let y=0;y<f;y++){let A=y*(e+1),w=A+e,C=g.getX(A)+g.getX(w),T=g.getY(A)+g.getY(w),x=g.getZ(A)+g.getZ(w),M=Math.hypot(C,T,x)||1;g.setXYZ(A,C/M,T/M,x/M),g.setXYZ(w,C/M,T/M,x/M)}return d}var On=(i,t=24)=>new zi(i,!1,"centripetal").getPoints(t);function*il({seeds:i,limbs:t=[],attract:e,step:n=.07,infl:s=.6,kill:r=.12,iters:a=140,bias:o=wt(0,0,0),jitter:l=.15,seed:u=7}){let c=ni(u),p=[];for(let h of i){let v=-1;for(let d of h)p.push({p:d.clone(),par:v,kids:[]}),v>=0&&p[v].kids.push(p.length-1),v=p.length-1}for(let[h,v]of t){let d=h;for(let g of v)p.push({p:g.clone(),par:d,kids:[]}),p[d].kids.push(p.length-1),d=p.length-1}let f=e.map(h=>({p:h,near:-1,d:1e9})),m=0;for(let h=0;h<a&&f.length;h++){yield;for(let d of f)for(let g=m;g<p.length;g++){let y=d.p.distanceTo(p[g].p);y<d.d&&(d.d=y,d.near=g)}for(let d=f.length-1;d>=0;d--)f[d].d<r&&f.splice(d,1);m=p.length;let v=new Map;for(let d of f)if(d.d<s){let g=v.get(d.near)||wt(0,0,0);g.add(d.p.clone().sub(p[d.near].p).normalize()),v.set(d.near,g)}if(!v.size){if(s*=1.3,s>3)break;continue}for(let[d,g]of v){let y=p[d];g.normalize().add(o),y.par>=0&&g.add(y.p.clone().sub(p[y.par].p).normalize().multiplyScalar(.55)),g.add(wt(c()-.5,c()-.5,c()-.5).multiplyScalar(l*2)).normalize().multiplyScalar(n).add(y.p),!y.kids.some(A=>p[A].p.distanceTo(g)<n*.35)&&(p.push({p:g,par:d,kids:[]}),y.kids.push(p.length-1))}}return p}function sl(i,{tip:t=.006,pow:e=2.3,base:n=null,smooth:s=3,thin:r=0}={}){for(let c=i.length-1;c>=0;c--){let p=i[c];p.r=p.kids.length?Math.pow(p.kids.reduce((f,m)=>f+Math.pow(i[m].r,e),0),1/e):t}let a=i.map((c,p)=>[c,p]).filter(([c])=>c.par<0);for(let[c]of a)c.dist=0;let o=0;for(let c of i)c.par>=0&&(c.dist=i[c.par].dist+c.p.distanceTo(i[c.par].p),o=Math.max(o,c.dist));for(let c=0;c<s;c++){let p=i.map(f=>{if(f.par<0||!f.kids.length)return f.p;let m=f.kids.reduce((h,v)=>i[h].r>i[v].r?h:v);return f.p.clone().multiplyScalar(.5).add(i[f.par].p.clone().add(i[m].p).multiplyScalar(.25))});i.forEach((f,m)=>f.p=p[m])}if(n){let c=Math.max(...a.map(([f])=>f.r)),p=Math.log(n/t)/Math.log(c/t);for(let f of i)f.r=t*Math.pow(f.r/t,p)}if(r)for(let c of i)c.r*=ve(1,r,Math.sqrt(c.dist/o));let l=[],u=a.map(([,c])=>[c]);for(;u.length;){let c=u.pop(),p=c[c.length-1];for(;i[p].kids.length;){let m=i[p].kids.slice().sort((h,v)=>i[v].r-i[h].r);for(let h of m.slice(1))u.push([p,h]);p=m[0],c.push(p)}let f=c.map(m=>i[m].r);(i[c[0]].par>=0||c[0]!==c[1])&&c.length>1&&f[0]>f[1]*1.5&&i[c[0]].par>=0&&(f[0]=f[1]*1.4),l.push({pts:c.map(m=>i[m].p),r:f,flow:[i[c[0]].dist/o,i[p].dist/o]})}return{list:l,max:o}}var nl=class{constructor(t,e,n){this.o=t,this.h=n,this.n=[0,1,2].map(s=>Math.ceil((e[s]-t[s])/n)+1),this.f=new Float32Array(this.n[0]*this.n[1]*this.n[2]).fill(1),this.own=null,this.seg=[]}box(t,e,n){let{o:s,h:r,n:a,f:o}=this,l=[0,1,2].map(c=>Math.max(0,Math.floor((t[c]-s[c])/r))),u=[0,1,2].map(c=>Math.min(a[c]-1,Math.ceil((e[c]-s[c])/r)));for(let c=l[2];c<=u[2];c++)for(let p=l[1];p<=u[1];p++){let f=l[0]+a[0]*(p+a[1]*c);for(let m=l[0];m<=u[0];m++,f++)o[f]=n(s[0]+m*r,s[1]+p*r,s[2]+c*r,o[f],f)}}limb(t,e,n){let s=this.t||=new Float32Array(this.f.length).fill(9),r=[],a=this.ts||=new Int32Array(this.f.length),o=this.own||=new Int32Array(this.f.length).fill(-1),l=.13+n,u=this.f;this.f=s;let c=0,p=this.seg.length*1.7%23;for(let f=0;f<t.length-1;f++){let m=t[f],h=t[f+1],v=this.seg.push({a:m,b:h,s:c+p})-1,d=Math.max(e[f],e[f+1])+l,g=h.x-m.x,y=h.y-m.y,A=h.z-m.z,w=g*g+y*y+A*A||1e-9;this.box([Math.min(m.x,h.x)-d,Math.min(m.y,h.y)-d,Math.min(m.z,h.z)-d],[Math.max(m.x,h.x)+d,Math.max(m.y,h.y)+d,Math.max(m.z,h.z)+d],(C,T,x,M,D)=>{let R=((C-m.x)*g+(T-m.y)*y+(x-m.z)*A)/w;R=R<0?0:R>1?1:R;let O=C-m.x-g*R,F=T-m.y-y*R,U=x-m.z-A*R,G=Math.sqrt(O*O+F*F+U*U)-e[f]-(e[f+1]-e[f])*R;return M===9&&r.push(D),G<M&&(a[D]=v),Math.min(M,G)}),c+=Math.sqrt(w)}this.f=u;for(let f of r)s[f]<u[f]&&(o[f]=a[f]),u[f]=xs(u[f],s[f],n),s[f]=9}local(t,e,n){let{o:s,h:r,n:a}=this,o=Math.round((t-s[0])/r)+a[0]*(Math.round((e-s[1])/r)+a[1]*Math.round((n-s[2])/r)),l=this.seg[this.own[o]];if(!l)return[0,0,0,0];let u=l.b.x-l.a.x,c=l.b.y-l.a.y,p=l.b.z-l.a.z,f=Math.hypot(u,c,p)||1e-6,m=((t-l.a.x)*u+(e-l.a.y)*c+(n-l.a.z)*p)/f;return[t-l.a.x-u/f*m,e-l.a.y-c/f*m,n-l.a.z-p/f*m,l.s+m]}at(t,e,n){let{o:s,h:r,n:a,f:o}=this,l=Ve((t-s[0])/r,0,a[0]-1.001),u=Ve((e-s[1])/r,0,a[1]-1.001),c=Ve((n-s[2])/r,0,a[2]-1.001),p=l|0,f=u|0,m=c|0,h=l-p,v=u-f,d=c-m,g=1,y=a[0],A=a[0]*a[1],w=p+y*f+A*m,C=T=>o[T]*(1-h)+o[T+g]*h;return(C(w)*(1-v)+C(w+y)*v)*(1-d)+(C(w+A)*(1-v)+C(w+A+y)*v)*d}grad(t,e,n,s=this.h){return wt(this.at(t+s,e,n)-this.at(t-s,e,n),this.at(t,e+s,n)-this.at(t,e-s,n),this.at(t,e,n+s)-this.at(t,e,n-s)).normalize()}*mesh(){let{o:t,h:e,n,f:s}=this,[r,a,o]=n,l=new Int32Array(s.length).fill(-1),u=[],c=[],p=[],f=[1,r,r*a],m=[0,1,r,r+1,r*a,r*a+1,r*a+r,r*a+r+1],h=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let d=0;d<o-1;d++){yield;for(let g=0;g<a-1;g++){let y=r*(g+a*d);for(let A=0;A<r-1;A++,y++){let w=0;for(let U=0;U<8;U++)s[y+m[U]]<0&&w++;if(!w||w===8)continue;let C=0,T=0,x=0,M=0;for(let[U,G]of h){let X=s[y+m[U]],Q=s[y+m[G]];if(X<0==Q<0)continue;let q=X/(X-Q);C+=ve(U&1,G&1,q),T+=ve(U>>1&1,G>>1&1,q),x+=ve(U>>2,G>>2,q),M++}let D=t[0]+(A+C/M)*e,R=t[1]+(g+T/M)*e,O=t[2]+(d+x/M)*e;l[y]=u.length/3,u.push(D,R,O);let F=this.grad(D,R,O);c.push(F.x,F.y,F.z)}}}for(let d=1;d<o-1;d++){d%8===0&&(yield);for(let g=1;g<a-1;g++)for(let y=1;y<r-1;y++){let A=y+r*(g+a*d);for(let w=0;w<3;w++){let C=s[A]<0;if(C===s[A+f[w]]<0)continue;let T=f[(w+1)%3],x=f[(w+2)%3],M=l[A-T-x],D=l[A-x],R=l[A],O=l[A-T];M<0||D<0||R<0||O<0||(C?p.push(M,D,R,M,R,O):p.push(M,R,D,M,O,R))}}}let v=new De;return v.setAttribute("position",new ie(u,3)),v.setAttribute("normal",new ie(c,3)),v.setIndex(u.length>196605?new Ui(p,1):p),v}};function*Yh(i=48){let t=ni(11),e=new Uint8Array(i*i*i*2),n=c=>{let p=Float32Array.from({length:c**3*3},t),f=Int32Array.from({length:c+2},(m,h)=>(h+c-1)%c);return(m,h,v)=>{m*=c,h*=c,v*=c;let d=m|0,g=h|0,y=v|0,A=9;for(let w=0;w<3;w++){let C=d+w-1-m,T=f[d+w]*c;for(let x=0;x<3;x++){let M=g+x-1-h,D=(T+f[g+x])*c;for(let R=0;R<3;R++){let O=(D+f[y+R])*3,F=C+p[O],U=M+p[O+1],G=y+R-1-v+p[O+2],X=F*F+U*U+G*G;X<A&&(A=X)}}}return 1-Math.min(1,Math.sqrt(A))}},s=n(3),r=n(6),a=n(12),o=n(9),l=0;for(let c=0;c<i*i;c++){c%24===0&&(yield);let p=c/i|0,f=c%i;for(let m=0;m<i;m++){let h=m/i,v=f/i,d=p/i;e[l++]=255*(s(h,v,d)*.6+r(h,v,d)*.28+a(h,v,d)*.12),e[l++]=255*(o(h,v,d)*.6+a(v,d,h)*.4)}}let u=new Fi(e,i,i,i);return u.format=pi,u.type=rn,u.minFilter=u.magFilter=tn,u.wrapS=u.wrapT=u.wrapR=Ns,u.unpackAlignment=1,u.needsUpdate=!0,u}var fs=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 bumpN(vec3 n,vec3 vp,float h,float k){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`,ne={uTime:{value:0},uKeyV:{value:wt(-.4,.75,.5).normalize()},uDay:{value:1},uOpen:{value:1},uK:{value:new Array(13).fill(0)},uV:{value:new Array(13).fill(0)},uSweep:{value:0},uJade:{value:0},uSweepY:{value:9},uCloud:{value:0},uRain:{value:0},uMist:{value:0},uGold:{value:0},uDawn:{value:0},uDisc:{value:1},uSX:{value:0},uWave:{value:99},uWaveA:{value:0},uLamp:{value:0},uLampP:{value:wt(0,-99,0)},uHome:{value:0},uDoor:{value:0},uTree:{value:[0,0,0,0]}};function er(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new De;l.morphTargetsRelative=o;let u=0;for(let c=0;c<i.length;++c){let p=i[c],f=0,m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in p.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;r[h]===void 0&&(r[h]=[]),r[h].push(p.attributes[h]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in p.morphAttributes){if(!s.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[h].length!==i[0].morphAttributes[h].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+h+'" morph attribute.'),null;a[h]===void 0&&(a[h]=[]),a[h].push(p.morphAttributes[h]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let h;if(e)h=p.index.count;else if(p.attributes.position!==void 0)h=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,h,c),u+=h}}if(e){let c=0,p=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let h=0;h<m.count;++h)p.push(m.getX(h)+c);c+=i[f].attributes.position.count}l.setIndex(p)}for(let c in r){let p=Zh(r[c]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,p)}for(let c in a){let p=a[c][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<p;++f){let m=[];for(let v=0;v<a[c].length;++v)m.push(a[c][v][f]);let h=Zh(m);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(h)}}}return l}function Zh(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let c=i[u];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=c.isInterleavedBufferAttribute?yn:c.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new Je(a,e,n),l=0;for(let u=0;u<i.length;++u){let c=i[u];if(c.isInterleavedBufferAttribute){let p=l/e;for(let f=0,m=c.count;f<m;f++)for(let h=0;h<e;h++){let v=c.getComponent(f,h);o.setComponent(f+p,h,v)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var nx=new Float64Array(1),h1=new Int32Array(nx.buffer);var Jh=i=>.45*$e(.5,-7,i)-2.5*$e(1.3,8.2,i),Oe=(i,t)=>{let e=i*i+t*t,n=Math.min(24,Math.max(0,-t-1)),s=(Tn(i*.7+3,1,t*.7+8,3)-.44)*.62*$e(.4,1.6,Math.sqrt(e));return Jh(i)+.13*n*$e(3,-6,i)-.15*n*$e(-1,7,i)+.16*Math.exp(-e/.4)+.36*Math.exp(-e/1.5)-.16+s-.19*Math.exp(-(((i+1.18)/.62)**2))*$e(-.45,.75,t)},ln=i=>1.5+(Tn(i*.5+2,3,1,3)-.44)*1.7+.2*Math.sin(i*.9+1)-.95*Math.exp(-(i*i)/2.4),Jn=i=>Oe(i,ln(i))-.1,ix=(i,t)=>{let e=(t+(Tn(i*.5+2,t*.6+2,2,3)-.47)*.9)*3.6,n=Math.floor(e),s=e-n;return(Qi(n*3.7,2,5)-.5)*.34*$e(0,.18,s)*(1-$e(.82,1,s))};function Jr(i,t){let e=Jn(i)-t;return ln(i)+.34*t-.2*Math.exp(-(((t-.38)/.24)**2))+((Tn(i*.9+1,e*.9,4,4)-.46)*1+ix(i,e)*$e(.9,1.5,t))*$e(0,.5,t)}function*kc(i=250,t=46,e=66){let n=i+1,s=t+e+1,r=new Float32Array(n*s*3),a=new Float32Array(n*s*2),o=new Uint32Array(i*(s-1)*6),l=0;for(let u=0;u<s;u++){u%4===0&&(yield);for(let c=0;c<=i;c++,l++){let p=c/i*2-1,f=1+13*(.55*p+.45*p*p*p),m=ln(f),h=f,v,d,g=0;if(u<=t){let y=1-u/t;d=m-.03-27*y**2.3,h=f*(1+Math.max(0,-d)*.03),v=Oe(h,d)-.1*(1-Math.min(1,(m-d)/.4))**2}else g=5.4*((u-t)/e)**1.25,v=Jn(f)-g,d=Jr(f,g);r[l*3]=h,r[l*3+1]=v,r[l*3+2]=d,a[l*2]=g,a[l*2+1]=Jh(f)}}l=0;for(let u=0;u<s-1;u++)for(let c=0;c<i;c++){let p=u*n+c,f=p+1,m=p+n,h=m+1;o[l++]=p,o[l++]=m,o[l++]=f,o[l++]=f,o[l++]=m,o[l++]=h}return{pos:r,uv:a,ix:o}}var Kh="/assets/scene/leaves-6NW42QRV.webp";var Xe={leaf:0,sprig:1,round:2,needle:3,fern:4,daisy:5,herb:6,clover:7};var rx=async()=>{let i=await fetch(Kh);if(!i.ok)throw new Error(`叶片图集没有取到：${i.status}`);return createImageBitmap(await i.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})};function Qh(i){let t=new fn(i);return t.colorSpace=Zn,t.flipY=!1,t.needsUpdate=!0,t.generateMipmaps=!0,t.minFilter=Ei,t.anisotropy=4,t}var rl=(i,t,e)=>Math.min(e,Math.max(t,i)),Xi=(i,t)=>Number.isFinite(i)?i:t,Kn=i=>Math.round(i*1e4)/1e4,Hc=i=>{let t=Math.max(1,Xi(i,14));return t<12?Math.log(1+t)/Math.log(13):t<=16?1:Math.min(1.25,1+.25*Math.log2(t/16))},Gc=[{x:-5.12,z:-1.75,h:4,r:1.38},{x:2.95,z:-2.1,h:2.75,r:.98},{x:1.5,z:-4.9,h:2.3,r:.74}],Vc=[{x:-5,z:-8.4},{x:-2.75,z:-9.4},{x:-7,z:-10.6},{x:-7.9,z:-11.4},{x:-5.35,z:-12.6},{x:-1.9,z:-13.4}];function jh(i){let{main:t={},past:e=[],far:n=[],fruits:s=[4],clouds:r=3,gems:a=4}=i??{},o=Hc(t.count),l=e.slice(0,Gc.length).map((c,p)=>{let f=Math.max(1,Xi(c.age,p+1)),m=Hc(c.count),h=Gc[p],v=(.8+.2*Math.min(1,m))*(1-.03*(f-p-1));return{year:c.year,count:c.count,age:f,i:p,x:h.x,z:Kn(h.z-.25*(f-p-1)),h:Kn(h.h*v),r:Kn(h.r*(.66+.34*Math.min(1,m))*(1-.03*(f-p-1))),leaf:Kn(.5+.5*m),fruits:rl(Math.round(Xi(s[p+1],0)),0,3)}}),u=[...e.slice(Gc.length),...n].map((c,p)=>{let f=Vc[p%Vc.length],m=Math.floor(p/Vc.length),h=Math.max(4,Xi(c.age,4+p)),v=Hc(c.count);return{year:c.year,count:c.count,age:h,i:p,x:Kn(f.x+m*.8),z:Kn(f.z-m*2),h:Kn((4.7+1*Math.min(1,v))*(1-.02*Math.min(h-4,8))),r:Kn(1+.5*Math.min(1,v))}});return{main:{year:t.year,count:Xi(t.count,14),crown:Kn(o<=1?.68+.32*o:1+.2*(o-1)),leaf:Kn(o<=1?.45+.55*o:1+.4*(o-1)),trunk:Kn(.62+.38*Math.min(1,o)),fruits:rl(Math.round(Xi(s[0],4)),1,4)},past:l,far:u,clouds:rl(Math.round(Xi(r,3)),3,5),gems:rl(Math.round(Xi(a,4)),1,4),filler:{left:l.length<1,right:l.length<2}}}var zn={x:-2.34,z:-1.22,yaw:.38,k:1.16},ke=.62,ge=.46,Mn=.58,Wc=.44,td=.16,qc=Oe(zn.x,zn.z)+.1,al=Math.cos(zn.yaw),ol=Math.sin(zn.yaw),qi=zn.k,Dn=(i,t,e)=>wt(zn.x+(i*al+e*ol)*qi,qc+t*qi,zn.z+(-i*ol+e*al)*qi),gn={x0:.13,x1:.43,h:.47},mn={x0:-.44,x1:-.08,y0:.24,y1:.5},Xc=Dn(.28,0,ge+.14),nr=new zi([[-.5,.34],[-.92,.6],[-1.36,.5],[-1.62,.06],[Xc.x+.06,-.36],[Xc.x,Xc.z]].map(([i,t])=>wt(i,0,t))).getSpacedPoints(8).map(i=>[i.x,i.z]),ax=(i,t,[e,n],[s,r])=>{let a=Ve(((i-e)*(s-e)+(t-n)*(r-n))/((s-e)**2+(r-n)**2));return Math.hypot(i-e-a*(s-e),t-n-a*(r-n))},ox=(i,t)=>{let e=9;for(let n=0;n<8;n++)e=Math.min(e,ax(i,t,nr[n],nr[n+1]));return e},lx=(i,t)=>{let e=9;for(let n=0;n<8;n++){let[s,r]=nr[n],[a,o]=nr[n+1],l=(i-s)/(a-s);if(l>=-.2&&l<=1.2){let u=t-r-(o-r)*l;u>0&&(e=Math.min(e,u))}}return e};function ed(i,t,e,n){if(t>1.9)return!1;let s=(i-zn.x)/qi,r=(e-zn.z)/qi,a=s*al-r*ol,o=s*ol+r*al,l=t-Oe(i,e);if(l<-.15)return!1;if(Math.abs(a)<ke+.2&&Math.abs(o)<ge+.24||ox(i,e)<.15+n*.3&&l<.6)return!0;if(l<.5){let u=lx(i,e);if(u<.95&&n>.07+u*.07)return!0}return a>-.95&&a<.95&&o>0&&o<1.7&&(n>.3||l>.2)}var nd={value:nr.map(i=>new Ot(...i))},id=Dn(gn.x0,0,ge-.01),$i={attr:"attribute vec3 aP;uniform float uDoor;uniform vec3 uHinge;varying vec3 vP;",move:"if(aP.z>.5){vec2 h=position.xz-uHinge.xz;float a=-uDoor*1.25,ca=cos(a),sa=sin(a);transformed.xz=uHinge.xz+vec2(h.x*ca-h.y*sa,h.x*sa+h.y*ca);}vL=transformed;vP=aP;vK=.5+.5*uHome;",vary:"varying vec3 vP;",color:`float id=floor(vP.x+.5),sd=vP.y*17.;float gr=vn(vec3(vQ.x*2.6+sd,vQ.y*24.,sd*3.))*.62+vn(vec3(vQ.x*8.+sd,vQ.y*76.,sd))*.38,hh=gr,em=0.;vec3 hc=mix(C(92.,68.,48.),C(196.,160.,118.),smoothstep(.16,.86,gr));hc*=.80+.30*fract(sd*.618);float low=smoothstep(.62,.0,vL.y-${qc.toFixed(3)});
    if(id<1.5&&id>.5){float r=length(vQ);hh=.5+.5*sin(r*190.+vn(vec3(vQ*20.,sd))*5.);hc=mix(C(150.,110.,70.),C(224.,186.,134.),hh)*(1.-.35*smoothstep(.035,.06,r));}
    if(id<.5)hc=mix(hc,mossC(vL)*.95,smoothstep(.52,.74,fbm(vL*6.)+low*.20)*.75);
    if(id>1.5&&id<2.5){float m=fbm(vL*7.),f=vn(vL*64.);hh=m*.6+f*.4;hc=mossC(vL*1.3)*(.62+.62*f);hc=mix(hc,C(152.,158.,84.),smoothstep(.50,.72,fbm(vL*2.7+3.))*.55);hc=mix(hc,C(120.,92.,62.)*(.7+.5*f),smoothstep(.63,.72,fbm(vL*4.3+8.))*.55);}
    if(id>2.5&&id<3.5){float a=fbm(vL*9.),f=vn(vL*44.);hh=a*.7+f*.3;hc=mix(C(128.,122.,108.),C(206.,198.,178.),a)*(.60+.5*f);hc=mix(hc,mossC(vL),smoothstep(.46,.66,fbm(vL*5.+1.)+low*.18)*.8);}
    if(id>4.5&&id<5.5)hc*=1.12;if(id>5.5&&id<6.5){float pl=abs(fract(vQ.y*17.)-.5);hc=mix(C(82.,56.,38.),C(158.,114.,76.),gr)*mix(.45,1.,smoothstep(.47,.40,pl));hh*=smoothstep(.49,.42,pl);}
    if(id>3.5&&id<4.5)hc=vec3(.030,.036,.034);if(id>6.5&&id<7.5)hc=vec3(.10,.05,.02);if(id>8.5)hc=vec3(.05,.03,.02);
    diffuseColor.rgb=hc;`,rough:"if(id>3.5&&id<4.5)roughnessFactor=.10;if(id>1.5&&id<2.5)roughnessFactor=1.;",normal:"if(!(id>3.5&&id<4.5))normal=bumpN(normal,-vViewPosition,hh,id>1.5&&id<2.5?.030:.012);",emis:`vec3 amb=vec3(1.,.50,.14);if(id>3.5&&id<4.5){vec2 w=vQ-vec2(.5,.38);float g=exp(-dot(w,w)*mix(2.6,6.5,uDay)),cu=smoothstep(.36,.47,abs(vQ.x-.5));em=uLamp*(mix(.34,.13,uDay)+mix(.95,1.7,uDay)*g)*mix(1.,.50+.16*sin(vQ.x*90.),cu);}if(id>6.5&&id<7.5)em=(.34+uLamp*.72)*(.5+.9*exp(-dot(vQ-.5,vQ-.5)*3.))*(.4+1.1*uDoorF);if(id>8.5)em=uLamp*1.5;
    totalEmissiveRadiance+=mix(mix(vec3(1.,.40,.075),amb,uDay),vec3(1.,.60,.22),clamp(em-.55,0.,1.)*.6)*em*mix(.80,1.25,uDay);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.34)*uHome*.16*(1.-step(3.5,id)*step(id,4.5));
    if(id>1.5&&id<2.5)totalEmissiveRadiance+=vec3(.50,.62,.62)*uRain*mix(.10,.16,uDay)*smoothstep(.72,.86,vn(vL*26.+vec3(0.,uTime*.5,0.)));`};function sd({geo:i,lump:t,ico:e,rockAt:n,near:s,CELL:r,ramp:a,GC:o,LC:l,O3:u}){let c=ni(77),p=[],f=e(1),m=e(2),h=(J,_t,yt=c(),Gt=0)=>{J.index||J.setIndex([...Array(J.attributes.position.count).keys()]);for(let qt of Object.keys(J.attributes))["position","normal","uv"].includes(qt)||J.deleteAttribute(qt);let Nt=J.attributes.position.count,Xt=new Float32Array(Nt*3);for(let qt=0;qt<Nt;qt++)Xt.set([_t,yt,Gt],qt*3);return J.setAttribute("aP",new Je(Xt,3)),p.push(J),J},v=new Te().makeRotationY(zn.yaw).scale(wt(qi,qi,qi)).setPosition(zn.x,qc,zn.z),d=J=>J.applyMatrix4(v),g=(J,_t,yt,Gt,Nt,Xt,qt=5,Qt=null,_e=0)=>{let Ae=new hi(Gt,Nt,Xt),z=Ae.attributes.position,Le=Ae.attributes.uv,oe=[Gt,Nt,Xt],Jt=oe.indexOf(Math.max(...oe)),mt=[0,1,2].filter(ae=>ae!==Jt);for(let ae=0;ae<z.count;ae++){let Wt=[z.getX(ae),z.getY(ae),z.getZ(ae)];Le.setXY(ae,Wt[Jt],Wt[mt[0]]+Wt[mt[1]])}return Qt&&Ae.applyMatrix4(new Te().makeRotationFromEuler(new Cn(...Qt))),Ae.translate(J,_t,yt),h(d(Ae),qt,c(),_e)},y=(J,_t,yt,Gt=!0)=>{let Nt=wt(_t[0]-J[0],_t[1]-J[1],_t[2]-J[2]),Xt=Nt.length(),qt=new Fn().setFromUnitVectors(wt(0,1,0),Nt.clone().normalize()),Qt=wt((J[0]+_t[0])/2,(J[1]+_t[1])/2,(J[2]+_t[2])/2),_e=c(),Ae=new Rr(yt*(.95+c()*.08),yt*(.97+c()*.08),Xt,11,3,!0),z=Ae.attributes.uv,Le=Ae.attributes.position;for(let oe=0;oe<z.count;oe++){z.setXY(oe,Le.getY(oe),z.getX(oe)*Fe*yt);let Jt=1+(Tn(Le.getX(oe)*9+_e*9,Le.getY(oe)*3,Le.getZ(oe)*9,2)-.37)*.16;Le.setX(oe,Le.getX(oe)*Jt),Le.setZ(oe,Le.getZ(oe)*Jt)}if(Ae.computeVertexNormals(),h(d(Ae.applyQuaternion(qt).translate(Qt.x,Qt.y,Qt.z)),0,_e),Gt)for(let oe of[-1,1]){let Jt=new Er(yt*.97,11).rotateX(oe>0?-Math.PI/2:Math.PI/2).translate(0,oe*Xt/2,0),mt=Jt.attributes.uv;for(let ae=0;ae<mt.count;ae++)mt.setXY(ae,(mt.getX(ae)-.5)*2*yt,(mt.getY(ae)-.5)*2*yt);h(d(Jt.applyQuaternion(qt).translate(Qt.x,Qt.y,Qt.z)),1,_e)}},A=(J,_t,yt,Gt,Nt=1,Xt=.8,qt=1)=>h(d(t(f,c,{c:wt(J,_t,yt),s:[Gt*Nt,Gt*Xt,Gt*qt],cuts:4,rough:.1,tilt:.5})),3);g(0,-.1,0,ke*2-.02,.3,ge*2-.02,3);for(let[J,_t]of[[11,yt=>[ve(-ke,ke,yt),ge]],[8,yt=>[-ke,ve(-ge,ge,yt)]],[8,yt=>[ke,ve(-ge,ge,yt)]]])for(let yt=0;yt<2;yt++)for(let Gt=0;Gt<J;Gt++){let[Nt,Xt]=_t((Gt+.25+yt*.4)/J);A(Nt+(c()-.5)*.02,.005-yt*.085,Xt+(c()-.5)*.02,.062+c()*.018,1.12)}let w=.054,C=5,T=(Mn-.06)/C,x=J=>.085+J*T;for(let J=0;J<C;J++){let _t=x(J),yt=[];_t<gn.h+.02&&yt.push([gn.x0-.02,gn.x1+.02]),_t>mn.y0-.03&&_t<mn.y1+.03&&yt.push([mn.x0-.02,mn.x1+.02]),yt.sort((Xt,qt)=>Xt[0]-qt[0]);let Gt=-ke-.085;for(let[Xt,qt]of[...yt,[ke+.085,9]])Xt-Gt>.02&&y([Gt,_t,ge],[Xt,_t,ge],w),Gt=qt;y([-ke-.08,_t,-ge],[ke+.08,_t,-ge],w);let Nt=_t+T/2;for(let Xt of[-1,1])J<C&&y([Xt*ke,Nt,-ge-.08],[Xt*ke,Nt,ge+.085],w)}for(let J=0;J<4;J++){let _t=Mn+.045+J*.098,yt=ge*(1-(_t-Mn+.01)/Wc);if(yt>.06)for(let Gt of[-1,1])y([Gt*ke,_t,-yt],[Gt*ke,_t,yt],w)}g(0,Mn/2+.04,0,ke*2-.05,Mn,ge*2-.34,7).name="inner";let M=ge+td,D=Wc/ge*M,R=Mn+Wc+.055,O=Math.hypot(M,D),F=Math.atan2(D,M),U=ke+td,G=(J,_t,yt,Gt)=>{let Nt=yt*_t*M,Xt=R-_t*D,qt=yt*Math.sin(F),Qt=Math.cos(F);return[J*U,Xt+Qt*Gt,Nt+qt*Gt]};for(let J of[-1,1]){g(0,R-D/2-.012,J*M/2,U*2-.02,.026,O,5,[J*F,0,0]);let _t=[],yt=[],Gt=[],Nt=44,Xt=16;for(let qt=0;qt<=Xt;qt++)for(let Qt=0;Qt<=Nt;Qt++){let _e=Qt/Nt*2-1,Ae=qt/Xt,z=Math.min((1-Math.abs(_e))*U,(1-Ae)*O),Le=Math.min(1,z/.045)**.5,oe=G(_e*(1+.012*Math.sin(Ae*17+J)),Ae*(1+.018*Math.sin(_e*21+J*2)+.012*Math.sin(_e*47)),J,-.006+Le*(.062+(Tn(_e*5+3,Ae*3+J,2,3)-.44)*.12));if(_t.push(...oe),yt.push(_e,Ae),Qt<Nt&&qt<Xt){let Jt=qt*(Nt+1)+Qt,mt=Jt+1,ae=Jt+Nt+1,Wt=ae+1;J>0?Gt.push(Jt,ae,mt,mt,ae,Wt):Gt.push(Jt,mt,ae,mt,Wt,ae)}}h(d(i(_t,yt,Gt)),2)}for(let J of[-1,1])for(let _t of[-1,1])g(J*(U-.012),R-D/2-.045,_t*M/2,.03,.052,O,5,[_t*F,0,0]);g(0,R-D-.032,M-.008,U*2-.03,.04,.026,5);for(let J of[-.56,.56])y([J,.02,ge+.135],[J,Mn-.075,ge+.135],.022);for(let[J,_t,yt,Gt]of Array.from({length:96},()=>[(c()*2-1)*.93,.03+c()*.92,c(),c()])){let Nt=Dn(...G(J,_t,1,.045)),Xt=Gt<.74?r.clover:Gt<.86?r.herb:r.fern;s.add(Nt.x,Nt.y-.02,Nt.z,(c()-.5)*.4,1,.35,c()*Fe,(Xt===r.clover?.085:.13)*(.8+yt*.6),a(Xt===r.clover?l:o,.3+c()*.55),{aOff:u,aN:[0,1,.4],aRnd:c(),aReg:7,aCell:Xt})}g(.34,Mn+.4,-.17,.13,.62,.13,3);for(let J=0;J<7;J++)for(let _t=0;_t<5;_t++){let yt=_t/5*Fe+J*.7;A(.34+Math.cos(yt)*.066,Mn+.13+J*.088,-.17+Math.sin(yt)*.066,.052+c()*.012)}g(.34,Mn+.735,-.17,.2,.03,.2,3);let X=(mn.x0+mn.x1)/2,Q=(mn.y0+mn.y1)/2,q=mn.x1-mn.x0,ot=mn.y1-mn.y0,Z=(J,_t,yt,Gt,Nt,Xt,qt=0)=>{let Qt=i([-Gt/2,-Nt/2,0,Gt/2,-Nt/2,0,-Gt/2,Nt/2,0,Gt/2,Nt/2,0],[0,0,1,0,0,1,1,1],[0,1,3,0,3,2]);return qt&&Qt.rotateY(-Math.PI/2),Qt.translate(J,_t,yt),h(d(Qt),Xt,.5)};Z(X,Q,ge+.012,q,ot,4);for(let J of[-1,1])g(X+J*q/2,Q,ge+.03,.036,ot+.07,.07),g(X,Q+J*ot/2,ge+.03,q+.07,.036,.07);g(X,Q,ge+.03,.017,ot,.03),g(X,Q+.01,ge+.03,q,.017,.03),g(X,mn.y0-.045,ge+.085,q+.1,.055,.085,6);for(let J=0;J<17;J++){let _t=Dn(ve(mn.x0-.01,mn.x1+.01,(J+c()*.6)/17),mn.y0-.025,ge+.085+(c()-.5)*.05);s.add(_t.x,_t.y,_t.z,(c()-.5)*.5,1,.35,c()*Fe,.085+c()*.04,a(o,.4+c()*.5),{aOff:u,aN:[0,.8,.6],aRnd:c(),aReg:7,aCell:J%3?r.herb:r.clover})}Z(-ke-.06,Mn*.62,.02,.24,.21,4,1);for(let J of[-1,1])g(-ke-.062,Mn*.62,.02+J*.13,.05,.27,.032),g(-ke-.062,Mn*.62+J*.118,.02,.05,.032,.29);g(-ke-.066,Mn*.62,.02,.022,.21,.014);let ut=gn.x1-gn.x0,Pt=(gn.x0+gn.x1)/2;g(Pt,gn.h/2+.03,ge-.01,ut,gn.h-.02,.03,6,null,1);for(let J of[.13,.38])g(Pt,J,ge+.008,ut-.03,.03,.014,5,null,1);h(d(new ss(.014,8,6).translate(gn.x1-.045,.25,ge+.022)),5,.3,1);for(let J of[gn.x0-.012,gn.x1+.012])g(J,gn.h/2+.03,ge+.03,.034,gn.h+.02,.07);g(Pt,gn.h+.045,ge+.03,ut+.09,.04,.075);for(let[J,_t,yt]of[[ge+.1,0,.4],[ge+.21,-.055,.5]])h(d(t(m,c,{c:wt(Pt,_t-.02,J),s:[yt/2,.045,.1],cuts:5,rough:.06,tilt:0})),3);g(.055,.475,ge+.085,.012,.012,.09,6),g(.055,.425,ge+.12,.034,.048,.034,9),g(.055,.455,ge+.12,.048,.01,.048,6),g(.055,.397,ge+.12,.044,.01,.044,6);for(let J=0;J<3;J++)for(let _t=0;_t<4-J;_t++)y([-ke-.1-c()*.02,.02+J*.062,.3-(_t+J*.5)*.068],[-ke-.27-c()*.03,.02+J*.062,.3-(_t+J*.5)*.068],.033);{let J=new zi(nr.map(([yt,Gt])=>wt(yt,0,Gt))),_t=10;for(let yt=0;yt<_t;yt++){let Gt=J.getPointAt(.03+yt/(_t-1)*.9),Nt=J.getTangentAt(.03+yt/(_t-1)*.9),Xt=yt%2?.04:-.04,qt=Gt.x+Nt.z*Xt,Qt=Gt.z-Nt.x*Xt,_e=.03;n(wt(qt,Oe(qt,Qt)+.012,Qt),ve(.15,.112,yt/(_t-1))*(.92+c()*.2),(Oe(qt-_e,Qt)-Oe(qt+_e,Qt))/(2*_e),(Oe(qt,Qt-_e)-Oe(qt,Qt+_e))/(2*_e)+.1)}}for(let J=0;J<74;J++){let _t=c(),yt=_t<.55?ve(-.86,.06,c()):_t<.78?-ke-.14-c()*.25:ke+.02+c()*.3,Gt=_t<.55?ge+.14+c()*.16:ve(-.2,ge+.2,c()),Nt=Dn(yt,0,Gt),Xt=c();s.add(Nt.x,Oe(Nt.x,Nt.z)-.02,Nt.z,(c()-.5)*.4,1,.2,c()*Fe,Xt<.5?.14+c()*.06:.18+c()*.07,a(o,.3+c()*.6),{aOff:u,aN:[0,1,.3],aRnd:c(),aReg:7,aCell:Xt<.5?r.clover:r.herb})}let zt=er(p);ne.uLampP.value.copy(Dn(-.05,.16,ge+.34));let te=(J,_t)=>{let yt=[],Gt=[];for(let Xt=0;Xt<J;Xt++)yt.push(..._t(Xt)),Gt.push(c(),c(),c());let Nt=new De;return Nt.setAttribute("position",new ie(yt,3)),Nt.setAttribute("s",new ie(Gt,3)),Nt},tt={...ne,uPx:{value:1}},At={transparent:!0,depthWrite:!1,blending:qn,blendSrc:$n,blendDst:Un,uniforms:tt},Ht=Dn(.34,Mn+.77,-.17),Zt=new di(1,1,1,24).translate(0,.5,0),Dt=new ze(Zt,new Be({...At,side:Ye,uniforms:{...tt,uCh:{value:Ht}},vertexShader:"uniform vec3 uCh;varying vec2 u;void main(){u=vec2(position.x*1.5,position.y);vec3 p=uCh+vec3(position.x*1.5,position.y*2.0-.03,0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);vec4 q=projectionMatrix*modelViewMatrix*vec4(p+normalize(cameraPosition-p)*3.3*smoothstep(.01,.12,position.y),1.);gl_Position.z=q.z/q.w*gl_Position.w;}",fragmentShader:fs+`varying vec2 u;uniform float uTime,uDay,uRain,uCloud,uGold,uLamp,uHome;
    float wisp(float y,float k){float t=uTime*.16;return (sin(y*5.2-t*3.1+k*2.1)*.075+sin(y*11.-t*5.3+k*4.)*.022)*smoothstep(.02,.5,y)+(vn(vec3(y*3.4-t*2.2,k*7.,t*.5))-.5)*.34*y*y;}
    void main(){float y=u.y,c=.20*y*y-.06*sin(y*4.2),a=0.;for(int i=0;i<3;i++){float k=float(i),x=u.x-c-wisp(y,k)-(k-1.)*.115*y*smoothstep(0.,.5,y),w=mix(.024,.100+.03*k,smoothstep(0.,.8,y));float n=.45+.85*vn(vec3(x*9.,y*7.-uTime*.55,k*5.+uTime*.06));a+=exp(-x*x/(w*w))*n*(k==1.?.62:.42);}
      a*=smoothstep(0.,.03,y)*pow(1.-y,1.05)*(1.-.35*uRain);a=1.-exp(-a*mix(.95,2.0,uDay));vec3 col=mix(vec3(.27,.33,.38),mix(vec3(1.04,1.02,.97),vec3(1.10,.92,.74),uGold),uDay);col+=vec3(1.,.48,.16)*uLamp*exp(-y*11.)*mix(.5,.12,uDay);gl_FragColor=vec4(col*a,a);}`})),Vt=Dn(...G(-1,1,1,0)),Ee=Dn(...G(1,1,1,0)),Yt=new Oi(te(30,J=>{let _t=(J+c()*.95)/30;return[ve(Vt.x,Ee.x,_t),ve(Vt.y,Ee.y,_t)-.01,ve(Vt.z,Ee.z,_t)+.015]}),new Be({...At,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uRain;varying float a;varying float h;void main(){float c=uTime*(.55+.35*s.x)+s.y*9.,f=fract(c);float hang=step(f,.62);float t=max(0.,f-.62)/.38;vec3 p=position;p.y-=t*t*.82;h=hang;a=uRain*(hang>.5?smoothstep(0.,.5,f):1.-smoothstep(.75,1.,t));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(2.2+1.7*s.z);if(uRain<.02)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying float a,h;uniform float uDay,uLamp;void main(){vec2 q=gl_PointCoord-.5;q.x*=mix(2.6,1.,h);float k=a*smoothstep(.5,.05,length(q));k*=.78;gl_FragColor=vec4((mix(vec3(.55,.68,.76),vec3(.96,1.02,1.02),uDay)+vec3(1.,.55,.2)*uLamp*mix(.7,.15,uDay))*k,k*.7);}"}));for(let J of[Dt,Yt])J.frustumCulled=!1,J.renderOrder=4;let xe=Dn(0,R,0).y,be=[[-U,R-D,M],[U,R-D,M],[-U,R,0],[U,R,0],[-ke,-.04,ge],[ke,-.04,ge],[-U,R-D,-M]].map(J=>Dn(...J));return{g:zt,extras:[Dt,Yt],U:tt,house:be,door:Dn(.28,.27,ge),win:Dn(X,Q,ge),roofTop:xe}}var Yi=Pr,rd=i=>[.11*Math.sin(i*1.25+.5)-.05,.06*Math.sin(i*1.05)],cx=i=>`vec3(${i.map(t=>t.toFixed(4)).join()})`,ux="vec3 C(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}",Yc=[0,2.75,0],ud=`uniform float uTime,uOpen,uRain,uHome,uSweep,uSweepY;uniform float uK[13],uV[13];
uniform float uTree[4];
// 元素下标：12 起是往年的树，12+i 是第 i 棵，15 是远林；各棵分开亮
int RG(float r){return int(min(r,12.)+.5);}
float KV(float r){return r<11.5?uV[int(r+.5)]:uV[12]*uTree[int(r-11.5)];}
float A(int i){return uOpen*(.4+.6*uK[i]);}
vec3 crown(vec3 p){vec3 d=p-${cx(Yc)};return d*vec3(1.,.72,1.)*smoothstep(2.0,3.3,p.y+length(p.xz)*.35)*.10*A(4);}
vec3 rootv(vec3 p){return vec3(p.x*.018,-.03,.07)*smoothstep(-.3,-1.3,p.y)*A(8);}
mat3 rotv(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}`,ad="transpose(mat3(instanceMatrix))",od="dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz)",hd={wood:"float mn=step(uv.x,.5);transformed+=crown(position)*mn+rootv(position)*mn;float lw=smoothstep(-.35,.05,position.y-.0*position.x)*step(position.z,1.2);vK=mix(uV[8],mix(uV[5],uV[6]*(1.-smoothstep(1.9,2.5,position.y))+uV[5]*smoothstep(1.9,2.5,position.y),mn),lw);if(uv.x>11.5)vK=KV(uv.x);",rock:`vL=(instanceMatrix*vec4(position,1.)).xyz;int rg=int(aReg+.5);float am=A(rg);float bob=sin(uTime*.5+aRnd*40.)*.5+.5;mat3 rm=rotv(normalize(vec3(sin(aRnd*50.),cos(aRnd*31.),.6)),(am*(.12+aRnd*.4)+bob*.04*am)*step(.001,dot(aOff,aOff)));transformed=rm*position+${ad}*(aOff*am*(.94+.06*bob))/${od};vNw=mat3(instanceMatrix)*normal;vKind=aKind;vK=uV[rg];`,card:`vec3 ip=instanceMatrix[3].xyz;vL=ip;int rg=RG(aReg);float am=A(rg);float gu=sin(uTime*.7+ip.x*1.3+ip.y*.8)*.5+sin(uTime*1.7+ip.z*3.+aRnd*20.)*.35+uSweep*exp(-pow((ip.y-uSweepY)*.9,2.))*1.5*sin(uSweepY*2.4+ip.x*1.6+aRnd*2.);vec3 lo=(rg==4?crown(ip):vec3(0.))+aOff*am*(.11+.26*pow(aRnd,7.))+vec3(.014,.004,.008)*gu*smoothstep(.4,4.5,ip.y);lo.y-=pow(aRnd,7.)*.12*am*step(.001,dot(aOff,aOff));
    transformed.z+=position.y*position.y*gu*.10;transformed.y-=position.y*uRain*(.05+.07*pow(.5+.5*sin(uTime*(5.+aRnd*6.)+aRnd*90.),6.));transformed+=${ad}*lo/${od};vK=KV(aReg);vCell=vec3((vec2(mod(aCell,4.),1.-floor(aCell/4.))+uv)*vec2(.25,.5),aRnd);`,blade:"vec3 ip=instanceMatrix[3].xyz;vL=ip;transformed.x+=position.y*position.y*.16*sin(uTime*.9+ip.x*2.+ip.z*1.5);vK=uV[7];",land:"vNw=normal;vD2=uv;vK=mix(uV[7],uV[9],smoothstep(.1,.5,uv.x));",still:"vK=uV[3];",cap:"vK=uV[7];",house:$i.move},dd={wood:"",rock:"attribute vec3 aOff;attribute float aReg,aRnd,aKind;varying vec3 vNw;varying float vKind;",card:"attribute vec3 aOff,aN;attribute float aRnd,aReg,aCell;varying vec3 vCell;",blade:"",land:"varying vec3 vNw;varying vec2 vD2;",still:"",cap:"",house:$i.attr},hx={rock:"varying vec3 vNw;varying float vKind;",card:"varying vec3 vCell;uniform sampler2D tL;",land:"varying vec3 vNw;varying vec2 vD2;",house:$i.vary};function Zi(i,t,e,{head:n="",color:s="",rough:r="",normal:a="",emis:o="",uniforms:l={}}={}){let u=e==="wood",c=`varying vec3 vL;varying vec2 vQ;varying float vK;${u?"attribute vec4 aD;varying vec4 vD;":""}${ud}${dd[e]}
`,p=`#include <begin_vertex>
vL=position;vQ=uv;${u?"vD=aD;":""}
${hd[e]}`;return i.onBeforeCompile=f=>{Object.assign(f.uniforms,ne,l),f.vertexShader=c+f.vertexShader.replace("#include <begin_vertex>",p),e==="card"&&(f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal*sign(dot(mat3(instanceMatrix)*normal,aN)+.0001),normalize(transpose(mat3(instanceMatrix))*aN),.66));")),f.fragmentShader=`${u?"varying vec4 vD;":""}varying vec3 vL;varying vec2 vQ;varying float vK;uniform float uTime,uDay,uOpen,uWave,uWaveA,uRain,uLamp,uHome,uSweep,uSweepY,uJade;uniform float uK[13],uV[13];uniform vec3 uKeyV,uLampP;${hx[e]||""}
${fs}${ux}
${n}
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${s}diffuseColor.rgb*=1.-.13*uRain;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r}roughnessFactor*=1.-.34*uRain;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${a}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float wv=uWaveA*exp(-pow((vL.y-uWave)*1.9,2.));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.56)*uSweep*exp(-pow((vL.y-uSweepY)*1.15,2.))*mix(.55,.42,uDay);
${o}{vec3 lq=vL-uLampP;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.54,.20)*uLamp*exp(-dot(lq*vec3(1.,1.5,1.),lq)*2.0)*mix(.85,.30,uDay);}`).replace("#include <opaque_fragment>",`outgoingLight*=mix(vec3(mix(.74,.97,uDay)),vec3(1.17,1.11,1.01),vK);outgoingLight=min(outgoingLight,vec3(6.));
#include <opaque_fragment>`)},i.defines={...i.defines||{},USE_UV:""},i.customProgramCacheKey=()=>t,i}var $c=(i,t)=>{let e=new rs({side:Ye});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,ne,{tL:t}),n.vertexShader=`varying vec3 vL;varying vec2 vQ;varying float vK;${ud}${dd[i]}
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${hd[i].replace(/vNw=[^;]+;/,"")}`),i==="card"&&(n.fragmentShader=`varying vec3 vCell;uniform sampler2D tL;
`+n.fragmentShader.replace("void main() {",`void main() {
if(texture2D(tL,vCell.xy).r<.45)discard;`))},e.defines={USE_UV:""},e.customProgramCacheKey=()=>"sh"+i,e},dx="float bk0=fbm(vL*vec3(4.5,1.6,4.5)+2.);float th=clamp(length(vD.xyz)*4.,.0,1.);vec3 bp=vD.xyz*mix(31.,16.,th)+vD.w*vec3(2.1,2.9,1.7)*mix(1.5,1.,th)+bk0*vec3(3.,1.2,-3.);float bk=abs(vn(bp)*2.-1.)*.62+abs(vn(bp*vec3(2.1,1.7,2.1)+4.)*2.-1.)*.38;float ridge=smoothstep(.04,.52,bk);float fine=vn(vD.xyz*64.+vD.w*vec3(9.,15.,11.));float jn=smoothstep(1.5,3.,length(fwidth(vD))/(length(fwidth(vL))+1e-6));ridge=mix(ridge,smoothstep(.25,.7,fbm(vL*vec3(11.,6.,11.))),jn);fine=mix(fine,.5,jn);float hgt=ridge*.78+fine*.22;float bf=1.-.8*smoothstep(.5,1.5,length(fwidth(bp)));hgt=mix(.58,hgt,bf);",ld=`float veinV(vec3 p,float d){float a=abs(fbm(p*vec3(.55,1.3,.55)+5.)-.47+.022*(vn(p*6.)-.5));return (smoothstep(.0055,.0008,a)+.22*smoothstep(.030,.0,a))*smoothstep(1.3,2.1,d)*smoothstep(.34,.60,vn(p*.7+1.));}
vec3 earth(vec3 p,float d0,float rocky,out float h,out float wet){float w=(fbm(p*vec3(.7,.6,.7)+2.)-.47)*1.0+(vn(p*5.)-.5)*.10;float y=-d0+w;
  vec3 c=C(74.,60.,47.);float e;e=smoothstep(-.16,-.34,y);c=mix(c,C(110.,86.,66.),e);e=smoothstep(-.80,-1.0,y);c=mix(c,C(150.,122.,94.),e);e=smoothstep(-1.5,-1.64,y);c=mix(c,C(178.,158.,130.),e);e=smoothstep(-2.3,-2.46,y);c=mix(c,C(140.,138.,126.),e);
  float b=fract(y*3.6),id=h13(vec3(floor(y*3.6),3.,8.)),deep=smoothstep(-1.1,-1.6,y);c*=mix(1.,.82+.36*id,deep);c=mix(c,C(168.,134.,104.),deep*step(.8,id)*.6);float seam=smoothstep(0.,.14,b)*(1.-smoothstep(.90,1.,b));c*=mix(1.,mix(.72,1.,seam),deep*.7);
  float g=fbm(p*6.),g2=vn(p*30.);float peb=smoothstep(.70,.78,vn(p*11.+4.))*(1.-deep);c=mix(c,C(176.,150.,118.)*(.7+.5*g2),peb*.22);c*=.60+.56*g+.32*g2;wet=smoothstep(-.1,-.5,y)*(1.-smoothstep(-.9,-1.3,y));h=g*.6+g2*.25*(1.-rocky*.5)*(1.-smoothstep(.3,.9,length(fwidth(p*30.))))+seam*.3*deep+peb*.15;return c;}`,ll="vec3 mossC(vec3 p){return mix(C(66.,86.,40.),C(150.,166.,80.),fbm(p*5.)*.85+vn(p*26.)*.32);}",fx="float tl=pow(clamp(dot(normalize(vViewPosition),-uKeyV)*.5+.62,0.,1.),2.)*.55+max(dot(normal,uKeyV),0.)*.28;",cd="vec3 hue(float i){return i<.5?vec3(.92,.56,.20):i<1.5?mix(vec3(.50,.36,.76),vec3(.95,.58,.20),uJade):i<2.5?mix(vec3(.26,.62,.60),vec3(.16,.72,.70),uJade):mix(vec3(.84,.50,.50),vec3(.30,.66,.52),uJade);}";function px(i,t,e){let n="vec3(.34,.78,.58)*ve*(.6+.4*sin(uTime*.9-vL.x*1.7+vL.y*2.3))*(mix(.55,.20,uDay)+vK*.20+wv*1.1+uJade*.75)",s=Zi(new Yi({roughness:.9}),"wood","wood",{head:ll,color:`${dx}float sp=vQ.x;vec3 wc=mix(C(70.,53.,41.),C(180.,154.,124.),smoothstep(.12,.95,hgt));wc=mix(wc,C(198.,180.,154.),.34*smoothstep(.5,.8,bk0));
    wc=mix(wc,mix(C(88.,66.,50.),C(190.,160.,126.),hgt),smoothstep(-.1,-.8,vL.y)*.85);
    if(sp>.5&&sp<1.5){float ln=smoothstep(.62,.74,vn(vec3(vD.xz*9.,vD.w*13.)))*smoothstep(.35,.6,vn(vec3(vD.w*3.,vD.xz*3.)));wc=mix(mix(C(206.,200.,184.),C(238.,233.,218.),fine),C(70.,64.,56.),ln*.85);hgt=.6-ln*.3;}
    if(sp>1.5&&sp<11.5)wc*=vec3(.66,.60,.58);
    float ms=smoothstep(.48,.66,fbm(vL*2.6+4.)+.18*smoothstep(1.5,.0,abs(vL.y-.2)))*smoothstep(-.9,-.1,vL.y)*(1.-smoothstep(1.9,3.0,vL.y))*step(sp,1.5)*(1.-.7*step(.5,sp));wc=mix(wc,mossC(vL),ms*.72*(.45+.55*ridge));diffuseColor.rgb=wc*mix(.8,1.,uDay);`,normal:"normal=bumpN(normal,-vViewPosition,hgt,.042*bf);",emis:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*vK*.10+vec3(.62,.86,.42)*wv*.30*(1.-ridge*.6);float rk=uV[8]*smoothstep(-.15,-.5,vL.y);totalEmissiveRadiance+=vec3(1.,.66,.28)*rk*(.05+.30*pow(.5+.5*sin(vD.w*3.2-uTime*1.5),6.))*(.35+.65*ridge);"}),r=Zi(new Yi({roughness:.95}),"land","land",{uniforms:{uGem:t,uPath:e},head:ld+ll+`uniform vec3 uGem[4];uniform vec2 uPath[9];float sg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}${cd}`,color:`float eh,wet;float dp=max(vD2.x,0.);vec3 ec=earth(vL,dp,0.,eh,wet);float ve=veinV(vL,dp);ec=mix(ec,C(132.,178.,150.),ve*.7);
    float gm=smoothstep(.25,.62,normalize(vNw).y)*smoothstep(.30,.03,dp+(vn(vL*6.)-.5)*.3);float bare=smoothstep(.60,.72,fbm(vL*1.3+9.));vec3 gc=mix(mossC(vL)*.86,C(150.,126.,92.)*(.7+.5*eh),bare*.55);gc=mix(gc,C(132.,156.,84.)*(.75+.4*vn(vL*3.)),smoothstep(-2.,-9.,vL.z)*.7);float pd=9.;for(int i=0;i<8;i++)pd=min(pd,sg(vL.xz,uPath[i],uPath[i+1]));pd+=(vn(vL*9.)-.5)*.10;gc=mix(gc,mix(C(158.,128.,92.),C(222.,196.,152.),eh)*(.84+.3*vn(vL*22.)),smoothstep(.24,.10,pd)*.95);ec=mix(ec,gc,gm);ve*=1.-gm;vec3 gl=vec3(0.);float gd=9.;for(int i=0;i<4;i++){float q=distance(vL,uGem[i]);gd=min(gd,q);gl+=hue(float(i))*exp(-q*q*9.);}ec*=mix(.13,1.,smoothstep(.20,.50,gd+.20*(eh-.4)));diffuseColor.rgb=ec;`,rough:"roughnessFactor=mix(mix(.95,.68,wet),.28,ve);",normal:"normal=bumpN(normal,-vViewPosition,eh,.085*(1.-gm*.7));",emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.74,.46)*vK*.09+${n}+vec3(.45,.72,.5)*wv*.10+gl*(.5+eh)*(mix(.16,.07,uDay)+uJade*.45+uV[11]*.20+.02*sin(uTime*1.1));`}),a=Zi(new Yi({roughness:.88}),"rock","rock",{head:ld+ll,color:`float eh,wet;float dp=vKind>.5&&vKind<1.5?1.15:max(-(vL.y)-.1,0.);vec3 ec=earth(vL,dp,1.,eh,wet);float ve=0.;float rg1=fbm(vL*7.),rg2=vn(vL*31.);if(vKind>1.5){ec=mix(C(146.,142.,128.),C(200.,192.,172.),rg1)*(.60+.48*rg2);ve=veinV(vL,dp);}if(vKind>2.5)ec=mix(C(74.,57.,45.),C(178.,152.,122.),smoothstep(.2,.75,rg1+.3*(vn(vL*vec3(38.,7.,38.))-.5)))*(.66+.44*rg2);
    float ms=vKind>1.5&&vKind<2.5?smoothstep(.10,.75,normalize(vNw).y+(fbm(vL*4.)-.45)*1.4)*smoothstep(1.3,.1,dp):0.;if(abs(vKind-1.6)<.05){ms*=smoothstep(.46,.62,fbm(vL*8.+2.))*.7;ec*=1.42;}ec=mix(ec,mossC(vL),ms*.92);diffuseColor.rgb=ec;`,normal:"normal=bumpN(normal,-vViewPosition,mix(eh,rg1*.8,ms),.05);",emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.76,.46)*vK*.10+${n}*.8+vec3(.45,.72,.5)*wv*.10;`}),o=Zi(new Yi({roughness:.16,flatShading:!0,envMapIntensity:1.5}),"gem","rock",{head:cd,color:"vec3 hc=hue(vKind);float up=vQ.y,mk=fbm(vL*9.);diffuseColor.rgb=mix(mix(vec3(.50,.46,.42),hc*.55,.45),hc*.72+.10,smoothstep(.05,.75,up+(mk-.45)*.5))*(.72+.5*mk);",rough:"roughnessFactor=mix(.62,.12,smoothstep(.1,.6,vQ.y))+.10*mk;",emis:"float nv=abs(dot(normal,normalize(vViewPosition)));totalEmissiveRadiance+=hc*((.03+.34*pow(1.-nv,2.2)+.16*smoothstep(.35,1.,vQ.y)*(.3+1.2*mk))*(mix(1.3,.75,uDay)+uJade*1.3+uV[11]*.9+.14*sin(uTime*1.1+vKind*1.7)));"}),l=Zi(new Yi({roughness:.58,side:Ye,alphaToCoverage:!0}),"card","card",{uniforms:{tL:i},color:"vec4 tx=texture2D(tL,vCell.xy);float aw=fwidth(tx.r);diffuseColor.a=clamp((tx.r-.42)/max(aw,.02)+.5,0.,1.);if(diffuseColor.a<.02)discard;float sd=tx.g/max(tx.r,.2),pt=smoothstep(.35,.8,tx.b/max(tx.r,.2)),ey=smoothstep(.15,.4,tx.b/max(tx.r,.2))*(1.-pt);vec3 pc=vCell.z<.55?vec3(1.,.96,.88):(vCell.z<.8?vec3(1.,.80,.42):vec3(.86,.76,.95));diffuseColor.rgb=mix(mix(diffuseColor.rgb*(.34+.92*sd),pc*sd*.95,pt),vec3(.95,.60,.16),ey);",normal:"normal=normalize(vNormal);",emis:`${fx}totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(1.15,1.1,.5),vec3(.12),pt)*tl*mix(.14,.42,uDay)*(1.+.35*vK)+vec3(.75,1.,.5)*wv*.16*sd;`}),u=Zi(new Yi({roughness:.7,side:Ye}),"blade","blade",{color:"diffuseColor.rgb*=.46+.80*vQ.y;",normal:"normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.7));",emis:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.1,.5)*.13*vQ.y*uDay+vec3(.6,.9,.5)*wv*.25*vQ.y;"}),c=(f,m,h)=>v=>Zi(new Yi({roughness:.5,side:Ye,vertexColors:!0}),f,f==="cap"?"cap":"still",{head:m,emis:h,uniforms:v});return{house:Zi(new Yi({roughness:.86,side:Ye}),"house","house",{head:ll+"uniform float uDoorF;",color:$i.color,rough:$i.rough,normal:$i.normal,emis:$i.emis,uniforms:{uHinge:{value:id},uDoorF:ne.uDoor}}),wood:s,land:r,rock:a,gem:o,card:l,blade:u,petal:c("petal","uniform float uGl;","float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);float vein=smoothstep(.16,.0,abs(fract(vQ.x*6.)-.5))*.25;if(vQ.y>-.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.34),vec3(1.,.86,.66),vQ.y)*(.16+.34*fr+vein*.3+uGl*.42)*mix(1.25,.42,uDay);"),cap:c("cap","","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.5)*.12;")({})}}var sr=(i,t=0)=>{let e=i.attributes.position.count,n=new Float32Array(e*2);if(t)for(let s=0;s<e;s++)n[s*2]=t;return i.setAttribute("uv",new Je(n,2)),i};function cl(i){let t=new Cr(1,i).deleteAttribute("uv").deleteAttribute("normal"),e=t.attributes.position,n=new Map,s=[],r=[];for(let a=0;a<e.count;a++){let o=[e.getX(a),e.getY(a),e.getZ(a)].map(l=>Math.round(l*1e4)).join();n.has(o)||(n.set(o,s.length/3),s.push(e.getX(a),e.getY(a),e.getZ(a))),r.push(n.get(o))}return{q:s,ix:r}}function ir(i,t,{c:e,s:n,cuts:s=0,rough:r=.28,tilt:a=.3}){let o=Array.from({length:s},()=>{let m=t()*Fe,h=t()*2-1,v=Math.sqrt(1-h*h);return[v*Math.cos(m),h,v*Math.sin(m),.52+t()*.3]}),l=t()*50,u=[],c=new Cn((t()-.5)*a,t()*Fe,(t()-.5)*a),p=wt(0,0,0);for(let m=0;m<i.q.length;m+=3){let h=i.q[m],v=i.q[m+1],d=i.q[m+2],g=1;for(let y of o){let A=h*y[0]+v*y[1]+d*y[2];A>.01&&(g=xs(g,y[3]/A,.06))}g*=1+(Tn(h*1.6+l,v*1.6,d*1.6,4)-.47)*r*3+(s?0:(Qi(h*7+l,v*7,d*7)-.5)*r*.6),p.set(h*g*n[0],v*g*n[1],d*g*n[2]).applyEuler(c),u.push(p.x+e.x,p.y+e.y,p.z+e.z)}let f=new De;return f.setAttribute("position",new ie(u,3)),f.setIndex(i.ix.slice()),f.computeVertexNormals(),sr(f)}var Ri=i=>new de(i),Qn=(...i)=>i.map(Ri),mx=new de,xi=(i,t)=>{let e=Ve(t,0,.9999)*(i.length-1),n=e|0;return mx.copy(i[n]).lerp(i[n+1],e-n)},ps=(i,t,e,n)=>{let s=new De;return s.setAttribute("position",new ie(i,3)),s.setAttribute("uv",new ie(t,2)),s.setIndex(e.length>65535*3||i.length>196605?new Je(e instanceof Uint32Array?e:new Uint32Array(e),1):Array.from(e)),n?s.setAttribute("normal",new ie(n,3)):s.computeVertexNormals(),s},gx=()=>ps([-.5,0,.1,0,0,0,.5,0,.1,-.5,1,.02,0,1,-.08,.5,1,.02],[0,0,.5,0,1,0,0,1,.5,1,1,1],[0,1,4,0,4,3,1,2,5,1,5,4]),xx=()=>{let i=[],t=[],e=[];for(let n=0;n<=5;n++){let s=n/5,r=1.25-s*1.75,a=s*.86-.16*s*s,o=.62*s-.98*(s-.5)**2+.245;if(i.push(-.34,o*.72,a,.34,o*.72,a),t.push(.02,s,.98,s),n<5){let l=n*2;e.push(l,l+1,l+3,l,l+3,l+2)}}return ps(i,t,e)},vx=i=>{let t=[],e=[],n=[];for(let s=0;s<7;s++){let r=s/7*Fe+i(),a=.65+i()*.5,o=.18+i()*.42,l=.05,u=Math.cos(r),c=Math.sin(r),p=u*.07,f=c*.07,m=t.length/3;for(let h of[0,.5])for(let v of[-1,1])t.push(p+u*o*h*h-c*v*l*(1-h*.35),a*h,f+c*o*h*h+u*v*l*(1-h*.35)),e.push(v*.5+.5,h*a);t.push(p+u*o,a*(1-o*.3),f+c*o),e.push(.5,a),n.push(m,m+1,m+3,m,m+3,m+2,m+2,m+3,m+4)}return ps(t,e,n)},cn=class i{constructor(t,e,n=1){this.keep=n,this.swell=n<1?n**-.38:1,this.cap=t,this.n=this.seen=0,this.m=new Float32Array(t*16),this.c=new Float32Array(t*3),this.x={};for(let[s,r]of Object.entries(e))this.x[s]=[new Float32Array(t*r),r]}add(t,e,n,s,r,a,o,l,u,c){if(this.seen++,!this.always&&(e<i.lo||e>i.hi)||this.keep<1&&!c.hold&&this.seen*.618034%1>=this.keep||i.gap?.(t,e,n,l)||this.n>=this.cap)return;l*=this.swell;let p=this.n++,f=1/(Math.hypot(s,r,a)||1);s*=f,r*=f,a*=f;let m=Math.abs(r)>.95?1:0,h=m?0:1,v=h*a,d=-m*a,g=m*r-h*s,y=1/Math.hypot(v,d,g);v*=y,d*=y,g*=y;let A=d*a-g*r,w=g*s-v*a,C=v*r-d*s,T=Math.cos(o),x=Math.sin(o),M=v*T+A*x,D=d*T+w*x,R=g*T+C*x;this.m.set([M*l,D*l,R*l,0,s*l,r*l,a*l,0,(D*a-R*r)*l,(R*s-M*a)*l,(M*r-D*s)*l,0,t,e,n,1],p*16),this.c[p*3]=u.r,this.c[p*3+1]=u.g,this.c[p*3+2]=u.b;for(let O in this.x){let[F,U]=this.x[O];c[O]!==void 0&&(U>1?F.set(c[O],p*U):F[p]=c[O])}}mesh(t,e,n){let s=this.n,r=new br(t,e,0);r.count=s,r.instanceMatrix=new ui(this.m.subarray(0,s*16),16),r.instanceColor=new ui(this.c.subarray(0,s*3),3);for(let a in this.x){let[o,l]=this.x[a];t.setAttribute(a,new ui(o.subarray(0,s*l),l))}return r.receiveShadow=!0,r.castShadow=!!n,n&&(r.customDepthMaterial=n),r.frustumCulled=!1,r}};function _x(i){let t=[],e=Ri("#e27f62"),n=Ri("#ffe9d2"),s=Ri("#7f9d4c"),r=Ri("#b9c77c"),a=(l,u,c,p,f,m,h,v,d,g)=>{let w=[],C=[],T=[],x=[],M=u/l*Fe;for(let R=0;R<=8;R++)for(let O=0;O<=4;O++){let F=R/8,U=O/4*2-1,G=Math.sin(Math.PI*Math.min(1,F*.93+.05)**.78),X=f*Math.sqrt(Math.max(0,1-F**5))*(.62+.38*Math.sin(Math.PI*Math.min(1,F*1.1))),Q=M+U*X+F*h,q=p*G*(1+.05*U)+m*F*F,ot=v.clone().lerp(d,F**.8);if(w.push(Math.cos(Q)*q,F*c,Math.sin(Q)*q),C.push(O/4,g?F:-1),T.push(ot.r,ot.g,ot.b),R<8&&O<4){let Z=R*5+O;x.push(Z,Z+1,Z+4+1,Z+1,Z+4+2,Z+4+1)}}let D=ps(w,C,x);D.setAttribute("color",new ie(T,3)),t.push(D)};for(let l=0;l<3;l++)a(3,l,.95,.19,1.25,0,.7,e,n,1);for(let l=0;l<4;l++)a(4,l+.5,.98,.26,.86,.09,.3,e,n,1);for(let l=0;l<5;l++)a(5,l,.8,.29,.66,.24,.15,e,n,1);for(let l=0;l<5;l++)a(5,l+.5,.36,.27,.34,.12,.1,s,r,0);let o={value:0};return{me:new ze(er(t),i.petal({uGl:o})),uGl:o}}var yx={cloud:{lo:2,hi:99,far:!0},trunk:{lo:-.7,hi:99,far:!0},rain:{lo:-1.4,hi:99,far:!0},window:{lo:-1.1,hi:99,far:!0},gem:{lo:-99,hi:99,far:!1}},Mx={decor:-1485509779,right:-2100760839,deep:1886580927,broad:552029296,firs:788257231,far:-532851310,grass:-267977158,stones:-1757902890,buried:2111290221,pebbles:838213169};function*fd(i,{cabin:t=!1,plan:e,lite:n=!1,shot:s}={}){let r=yx[s]??{lo:-99,hi:99,far:!0};cn.gap=null,cn.lo=r.lo,cn.hi=r.hi;let a=jh(e),{crown:o,leaf:l,trunk:u}=a.main,c=null,p={value:Array.from({length:9},(_,E)=>new Ot(E,99))},f=new Rn,m={value:Qh(i)},h=[[-3.35,1.75],[-1.12,2.02],[1.72,1.98],[3.6,1.3]].map(([_,E])=>wt(_,Jn(_)-E,Jr(_,E)-.02)),v=px(m,{value:h.map((_,E)=>E<a.gems?_:wt(0,-99,0))},t?nd:p),d=Qc(21),g=[performance.now()],y=()=>g.push(performance.now()),A=_=>d.seek(Mx[_]),w={wood:$c("wood",m),rock:$c("rock",m),card:$c("card",m)},C=(_,E,P)=>{let L=new ze(_,E);return L.receiveShadow=!0,L.castShadow=!!P,P&&(L.customDepthMaterial=P),L.frustumCulled=!1,f.add(L),L},T={aOff:3,aN:3,aRnd:1,aReg:1,aCell:1},x=new cn(44e3,T,n?.48:1),M=new cn(20500,T,n?.45:1),D=new cn(900,T),R=[],O=[0,0,0];M.always=!0;let F=(_,E,P,L,W,ct=1)=>R.push(sr(Zr(_,_.map((et,ht)=>ve(E,P,ht/(_.length-1))),L,{seed:ct%6,cap:!1}),W));{let _=yield*n?kc(150,30,42):kc(),E=ps(_.pos,_.uv,_.ix);C(E,v.land)}y();let U=[[-1.6,3.05,.3,.86],[1.7,3.2,.15,.9],[-.95,3.95,-.1,.94],[.85,4.15,.05,.92],[-.1,4.75,-.1,.78],[-.35,3.35,1,.7],[.3,3.3,-1,.9],[2.65,2.78,-.05,.62],[-2.7,2.72,.05,.62],[1,2.9,.95,.56],[-1.15,2.72,-.85,.66],[1.15,3,-.85,.68],[-2.15,3.65,-.2,.56],[2.1,3.95,-.15,.52],[.45,3.4,1.05,.5],[-3.25,2.42,.1,.36],[3.25,2.5,0,.34]].map(([_,E,P,L])=>[_*o,2.3+(E-2.3)*o,P*o,L*o]),G=([_,E,P])=>[_*o,2.3+(E-2.3)*o,P*o],X=_=>wt(rd(_)[0],_,rd(_)[1]),Q=Array.from({length:27},(_,E)=>X(-.5+E*.1)),q=Q.length-1,ot=(_,E,P,L=.78)=>{let W=d()*Fe,ct=d()*2-1,et=Math.sqrt(1-ct*ct),ht=ve(E,P,Math.cbrt(d()))*_[3],St=et*Math.cos(W),pt=et*Math.sin(W);return[_[0]+St*ht,_[1]+ct*ht*L,_[2]+pt*ht,St,ct,pt]},Z=[];for(let _ of U)for(let E=0;E<62*_[3]*_[3]+14;E++){let P=ot(_,0,1);Z.push(wt(P[0],P[1],P[2]))}let ut=(_,...E)=>[_,On([Q[_],...E.map(P=>wt(...G(P)))],12).slice(1)];yield;let Pt=yield*il({seeds:[Q.map(_=>_.clone())],limbs:[ut(q-1,[-.35,2.4,.08],[-.9,2.62,.22],[-1.55,2.7,.25],[-2.3,2.6,.1]),ut(q,[.38,2.5,.05],[.95,2.68,.12],[1.6,2.8,.1],[2.3,2.7,0]),ut(q,[-.14,2.7,-.12],[-.45,3.2,-.15],[-.7,3.7,-.15]),ut(q,[.2,2.75,0],[.45,3.3,.02],[.62,3.9,.05]),ut(q-2,[0,2.3,.3],[-.15,2.65,.7],[-.25,3,.95]),ut(q-1,[.15,2.45,-.35],[.28,2.9,-.8])],attract:Z,step:.1,infl:.66,kill:.15,iters:70,jitter:.2,seed:5}),zt=sl(Pt,{tip:.008,base:.3,smooth:3});y();let te=(_,E,P=.03)=>wt(_,Jn(_)-E,Jr(_,E)+P),tt=(_,...E)=>On([..._,...E.map(([P,L,W])=>te(P,L,W))],26),At=(_,E,P=.06)=>[X(.3),wt(_,P,E)],Ht=[tt(At(-.34,.36,.1),[-.85,.3],[-1.3,.85],[-1,1.4],[-1.55,2.1],[-1.3,2.9]),tt(At(-.17,.46),[-.42,.35],[-.78,.95],[-.42,1.6],[-.85,2.3],[-.5,3.2]),tt(At(.05,.5),[.06,.35],[-.12,.95],[.28,1.65],[0,2.4],[.35,3.3]),tt(At(.25,.42),[.55,.3],[.42,.9],[.98,1.5],[.7,2.2],[1.1,3]),tt(At(.38,.3,.1),[1,.25],[1.55,.7],[1.42,1.25],[2.15,1.75],[2,2.5]),tt(At(.46,.14,.1),[1.35,.1],[2.3,.42],[3.1,.8],[3.9,.95],[4.9,1.4]),tt(At(-.46,.14,.1),[-1.35,.1],[-2.3,.4],[-3.1,.75],[-4,.85],[-5,1.3]),On([X(.3),wt(-.5,.06,-.4),wt(-.95,-.2,-.85),wt(-1.3,-.8,-1)],10),On([X(.3),wt(.5,.05,-.4),wt(.9,-.2,-.85),wt(1.2,-.9,-1)],10)],Zt=(_,...E)=>On([wt(_,Oe(_,ln(_)-.6)+.1,ln(_)-.7),te(_,.02,-.02),...E.map(([P,L])=>te(P,L))],24),Dt=[Zt(-4.3,[-4,.45],[-3.2,1.15],[-2.4,1.5],[-1.9,2.3],[-2.2,3.1]),Zt(-5.9,[-5.6,.6],[-4.7,1.3],[-4.2,2.2],[-3.3,2.8]),Zt(3.5,[3.3,.5],[2.6,1.2],[2.9,1.9],[1.8,2.7]),Zt(5.6,[5.2,.5],[4.3,1.3],[3.7,2.1],[2.9,2.6]),Zt(-2.6,[-2.9,.6],[-2.5,1.2],[-3.1,2],[-2.7,2.9])],Vt=[];for(;Vt.length<1150;){let _=(d()+d()-1)*6.6,E=.25+3.3*d()**1.15;Vt.push(te(_,E,(d()-.35)*.14)),Vt.length%200===0&&(yield)}yield;let Ee=sl(yield*il({seeds:Ht,attract:Vt,step:.1,infl:.62,kill:.17,iters:46,bias:wt(0,-.1,0),jitter:.3,seed:9}),{tip:.0105,base:.175,thin:.6,smooth:3});yield;let Yt=sl(yield*il({seeds:Dt,attract:Vt.slice(0,760).map(_=>_.clone().add(wt(.05,-.04,.02))),step:.11,infl:.5,kill:.18,iters:34,bias:wt(0,-.12,0),jitter:.34,seed:19}),{tip:.0095,base:.1,thin:.5,smooth:3});y();let xe=[-2,-1.9,-1.2],be=[2,3.5,2.5],J=new nl(xe,be,.052),_t=.046,yt=[],Gt=_=>_.x>xe[0]+.2&&_.x<be[0]-.2&&_.y>xe[1]+.2&&_.y<be[1]-.2&&_.z>xe[2]+.2&&_.z<be[2]-.2,Nt=(_,E)=>{let P=_.r.findIndex((W,ct)=>W<_t||!Gt(_.pts[ct]));P<0&&(P=_.r.length),P>=2&&J.limb(_.pts.slice(0,P+1),_.r.slice(0,P+1),E(_.r[0]));let L=Math.max(0,P-2);P<_.pts.length&&_.pts.length-L>1&&yt.push(sr(Zr(_.pts.slice(L),_.r.slice(L).map(W=>W*.985),_.r[L]>.05?7:_.r[L]>.018?5:3,{seed:yt.length*.37%6,cap:!1})))};J.limb(Q,Q.map(({y:_})=>(.33+.26*Math.exp(-Math.max(0,_+.1)*2.5)+.05*$e(1.5,2.1,_))*ve(.35,1,$e(-.5,.05,_))*u),.1),yield;let Xt=0;for(let _ of zt.list){if(_.pts[0].y<0){let E=_.pts.findIndex(P=>P.y>2.05);_.pts=_.pts.slice(E),_.r=_.r.slice(E)}Nt(_,E=>.05+E*.9),++Xt%4===0&&(yield)}for(let _ of[Ee,Yt])for(let E of _.list)E.pts=E.pts.map((P,L)=>{let W=Jn(P.x)-P.y;return P.z>.3&&W>.12?wt(P.x,P.y,Math.max(P.z,Jr(P.x,W)+E.r[L]*.45)):P});for(let _ of Ee.list)Nt(_,E=>.04+E*1.1),++Xt%4===0&&(yield);for(let _ of Yt.list)Nt({pts:_.pts,r:_.r},()=>.05),++Xt%8===0&&(yield);J.box([-.8,-.6,-.8],[.8,2.3,.8],(_,E,P,L)=>L<.3?L+(Tn(_*4.5,E*1.1,P*4.5,3)-.44)*.14:L),yield;{let _=sr(yield*J.mesh()),E=_.attributes.position,P=new Float32Array(E.count*4);for(let L=0;L<E.count;L++)P.set(J.local(E.getX(L),E.getY(L),E.getZ(L)),L*4);_.setAttribute("aD",new Je(P,4)),C(_,v.wood,w.wood),R.push(...yt)}y();let qt=Qn("#3f6a38","#527f43","#6c9550","#8dac5e","#b9c474"),Qt=wt(...Yc),_e={BL:U,mid:[0,2.9,0],cy:Yc[1],pal:qt,reg:4},Ae=(_,E,P,L,W)=>{let[ct,et,ht,St,pt,Mt]=E,[jt,gt,se]=_.mid,Bt=0;for(let Ge of _.BL){let ye=ct-Ge[0],qe=(et-Ge[1])/.78,bn=ht-Ge[2],Ue=1-Math.sqrt(ye*ye+qe*qe+bn*bn)/Ge[3];Ue>Bt&&(Bt=Ue)}let le=d(),pe=Math.hypot(P[0]-jt,P[1]-gt,P[2]-se)||1,Ce=1/Math.hypot(ct-jt,et-_.cy,ht-se),Ne=xi(_.pal,.46+pt*.26-St*.14+Mt*.08+(Qi(ct*1.4,et*1.4,ht*1.4)-.5)*.6+(d()-.5)*.3);Ne.multiplyScalar(ve(1,.42,Ve(Bt*1.7))),x.add(ct,et,ht,St*.7+(d()-.5)*1.7,pt*.7+(d()-.75)*1.5,Mt*.7+(d()-.5)*1.7,d()*Fe,L*(.75+d()*.55),Ne,{aOff:[(P[0]-jt)/pe+St*.7,(P[1]-gt)/pe+pt*.6,(P[2]-se)/pe+Mt*.7],aN:[St*.8+(ct-jt)*Ce*.45,pt*.8+(et-_.cy)*Ce*.45,Mt*.8+(ht-se)*Ce*.45],aRnd:le,aReg:_.reg,aCell:W})},z=_=>U.reduce((E,P)=>Math.hypot(_.x-E[0],_.y-E[1],_.z-E[2])/E[3]<Math.hypot(_.x-P[0],_.y-P[1],_.z-P[2])/P[3]?E:P),Le=(_,E)=>{let P=_.x-E[0],L=(_.y-E[1])/.78,W=_.z-E[2],ct=1/(Math.hypot(P,L,W)||1);return[P*ct,L*ct,W*ct]},oe=0;for(let _ of Pt)if(_.r<.018&&_.p.y>2.1){++oe%200===0&&(yield);let E=z(_.p),P=_.kids.length?1:5;for(let L=0;L<P;L++){let W=P>1?.26:.16;Ae(_e,[_.p.x+(d()-.5)*W,_.p.y+(d()-.5)*W,_.p.z+(d()-.5)*W,...Le(_.p,E)],E,L%2?.125:.25,L%2?Xe.leaf:Xe.sprig)}}for(let _ of U)for(let E=0;E<1500*_[3]*_[3]*l;E++){E%300===0&&(yield);let P=ot(_,.7,1.1);if(Tn(P[0]*2.6,P[1]*2.6,P[2]*2.6,3)>.4){let L=d()<.42;Ae(_e,P,_,L?.13:.25,L?Xe.leaf:Xe.sprig)}}let Jt=x.n,mt=[[-2.75,3.12,.62],[-1.75,4.12,.65],[1.5,4.42,.62],[2.72,3.25,.58]].map(_=>{let[E,P,L]=G(_),W=L;for(let St=0;St<Jt;St++){let pt=x.m[St*16+12]-E,Mt=x.m[St*16+13]-P;pt*pt+Mt*Mt<.06&&(W=Math.max(W,x.m[St*16+14]))}let ct=wt(E,P,W+.07),et=Math.hypot(E,P-2.9,L),ht=[E/et,(P-2.9)/et,L/et];for(let St=0;St<7;St++){let pt=St/7*Fe,Mt=St<3?.35:.95;x.add(ct.x,ct.y,ct.z,Math.cos(pt)*Mt,.95,Math.sin(pt)*Mt+.35,d()*Fe,St<3?.19:.24,Ri(St<3?"#e2ecaa":"#b6d46c"),{aOff:ht,aN:[0,.5,.8],aRnd:.4,aReg:4,aCell:Xe.leaf,hold:!0})}return ct});y(),A("decor"),t&&(cn.gap=ed);let ae={broad:Qn("#3c6340","#50794a","#6f9657","#98b06a"),birch:Qn("#5b7f45","#7c9c50","#a3b45c","#cdc773"),fir:Qn("#2f5546","#3f6a50","#5a8260","#86a271"),shrub:Qn("#44693a","#5f8745","#86a353","#b0b868"),far:Qn("#54785a","#6c8f66","#8fa971","#b9bd7c")},Wt=(_,E,P,L,W,ct,et,ht=.8,St=.5,pt=.5)=>{for(let Mt=0;Mt<P;Mt++){let[jt,gt,se,Bt,le,pe]=ot(E,pt,1.08,ht),Ce=xi(ct,.44+le*.34-Bt*.16+(Qi(jt*1.1,gt*1.1,se*1.1)-.5)*.5+(d()-.5)*.3);_.add(jt,gt,se,Bt*.8+d()-.5,le*.6+d()-.5-St,pe*.8+d()-.5,d()*Fe,L*(.7+d()*.6),Ce,{aOff:_===M?O:[Bt*.5,le*.35,pe*.5],aN:[Bt,le+.25,pe],aRnd:d(),aReg:et,aCell:W})}};function re(_,E,P,L=x,W=1){let ct=Oe(_,E)-.15,et=(d()-.5)*.5,ht=P*.024+.03,St=On([wt(_,ct,E),wt(_+et*.3,ct+P*.3,E),wt(_+et,ct+P*.62,E)],8);F(St,ht*1.25,ht*.6,7,2,P);let pt=9;for(let Mt=0;Mt<pt;Mt++){let jt=Mt*2.4+d(),gt=.42+Mt/pt*.55,se=P*.24*Math.sin(Math.PI*(gt*.8+.1))**.7,Bt=[_+et+Math.cos(jt)*se,ct+P*(gt+d()*.06),E+Math.sin(jt)*se,P*(.17-Math.abs(gt-.62)*.1)],le=St[Math.min(8,4+(Mt/2|0))];F(On([le,wt((le.x+Bt[0])/2,(le.y+Bt[1])/2+.04,(le.z+Bt[2])/2),wt(Bt[0],Bt[1],Bt[2])],4),ht*.4,.012,4,2,Mt),Wt(L,Bt,620*Bt[3]*Bt[3]*W+16,.36,Xe.sprig,ae.broad,5)}}function I(_,E,P,L=0,W=1){let ct=Oe(_,E)-.15,et=P*.013+.02,ht=pt=>wt(_+L*pt*pt,ct+P*pt,E+Math.sin(pt*4)*.05),St=Array.from({length:13},(pt,Mt)=>ht(Mt/12));F(St,et*1.3,et*.2,7,1,P);for(let pt=0;pt<15;pt++){let Mt=.36+pt/15*.62,jt=pt*2.4+d(),gt=P*.17*(1.12-Mt)**.6*(.7+d()*.5),se=ht(Mt-.06),Bt=wt(se.x+Math.cos(jt)*gt,se.y+P*.05+gt*.3,se.z+Math.sin(jt)*gt);F(On([se,se.clone().lerp(Bt,.5).add(wt(0,.07,0)),Bt],4),et*.3,.007,4,1,pt),Wt(x,[Bt.x,Bt.y-.07,Bt.z,.13+gt*.42],56*W,.3,Xe.round,ae.birch,5,1.05,1,.2)}}function S(_,E,P,L=x,W=1){let ct=Oe(_,E)-.15,et=P*.014+.02;F([wt(_,ct,E),wt(_,ct+P*.5,E),wt(_,ct+P,E)],et*1.2,.01,6,2,P);let ht=Math.max(13,Math.round(P*4.6*W));for(let St=0;St<ht;St++){let pt=St/ht,Mt=P*.22*(1-pt)**.9+.09,jt=Math.max(4,Math.round((5+Mt*7)*W)),gt=ct+P*(.13+.86*pt);for(let se=0;se<jt;se++){let Bt=se/jt*Fe+St*1.3+d()*.4,le=Math.cos(Bt),pe=Math.sin(Bt),Ce=Mt*(.8+d()*.35);for(let Ne=0;Ne<(Ce>.5?2:1);Ne++){let Ge=Ne*.45,ye=xi(ae.fir,.2+pt*.4+Ne*.1+Ge*.3-le*.14+d()*.24);L.add(_+le*Ce*Ge,gt-Ce*Ge*.25,E+pe*Ce*Ge,le,-.28+pt*.55,pe,Math.PI/2+(d()-.5)*.5,Ce*(Ne?.8:1),ye,{aOff:L===M?O:[le*.4,.08,pe*.4],aN:[le*.8,.7,pe*.8],aRnd:d(),aReg:5,aCell:Xe.needle})}}}}let V=[[-.55,-.16,.22,.52],[.56,-.1,.18,.54],[.02,.42,0,.56],[-.34,.2,.4,.46],[.36,.16,.38,.46],[0,-.12,-.4,.55],[-.86,-.34,0,.33],[.87,-.3,0,.33],[.04,-.2,.55,.42]],dt=[Qn("#3b683c","#548546","#7ba150","#a5b95d","#d0cc78"),Qn("#31634a","#457c52","#659a5c","#90b168","#c0c97c"),Qn("#47683f","#647f48","#8b9a56","#b2ad62","#d6c27a")];function*lt(_){d.seek(Math.imul((_.year|0)+7,2654435761));let E=Oe(_.x,_.z)-.1,P=(d()-.5)*.3*_.r,L=_.x+P,W=_.h*.34,ct=E+_.h*.66,et=12+_.i,ht=.03*_.h+.035,St=E+_.h*.46,pt=V.map(([le,pe,Ce,Ne])=>[L+(le+(d()-.5)*.14)*_.r,ct+(pe+(d()-.5)*.12)*W,_.z+Ce*_.r*.8,Ne*(.92+d()*.16)*Math.min(_.r,W*1.25)]),Mt=On([wt(_.x,E,_.z),wt(_.x+P*.1,E+(St-E)*.5,_.z),wt(L-P*.3,St,_.z),wt(L,ct+W*.2,_.z)],14);R.push(sr(Zr(Mt,Mt.map((le,pe)=>ht*(1-.66*(pe/14))*(1+.9*Math.exp(-(le.y-E)*7))),9,{seed:_.i+1,cap:!1}),et)),pt.forEach((le,pe)=>{let Ce=Mt[6+pe%5],Ne=wt(le[0],le[1],le[2]);F(On([Ce,Ce.clone().lerp(Ne,.55).add(wt(0,-.05*_.r,0)),Ne],6),ht*.42,.011,5,et,pe)}),yield;let jt={BL:pt,mid:[L,ct,_.z],cy:ct-W*.1,pal:dt[_.i%3],reg:et},gt=x.n,se=ve(.7,1,Ve((_.r-.6)/.9));for(let le of pt)for(let pe=0;pe<880*le[3]*le[3]*_.leaf/(se*se)+14;pe++){pe%300===0&&(yield);let Ce=ot(le,.6,1.08);if(Tn(Ce[0]*2.9,Ce[1]*2.9,Ce[2]*2.9,3)<.36)continue;let Ne=d()<.3;Ae(jt,Ce,le,(Ne?.15:.28)*se,Ne?Xe.leaf:Xe.sprig)}let Bt=[[-.5,-.3,.35],[.52,-.02,-.3],[-.06,.46,.1]];return{..._,cx:L,cy:ct,vr:W,BL:pt,range:[gt,x.n],size:.2*ve(.72,1,Ve((_.r-.6)/.9)),fruits:Bt.slice(0,_.fruits).map(([le,pe,Ce])=>[L+le*_.r,ct+pe*W,_.z+.3*_.r,Ce])}}let bt=Qn("#234638","#31563d","#456a45","#5d7d4e");function Rt(_){d.seek(Math.imul((_.year|0)+7,2654435761));let E=Oe(_.x,_.z)-.3;F([wt(_.x,E,_.z),wt(_.x+.05,E+_.h*.6,_.z)],.13,.07,5,15,_.i);for(let[P,L,W]of[[0,.82,.62],[-.55,.64,.58],[.55,.66,.58],[0,.56,.66]])Wt(M,[_.x+P*_.r,E+_.h*L,_.z+(d()-.5)*.3,_.r*W],92,_.r*.46,Xe.round,bt,15,.86,.3,.5);return wt(_.x,E+_.h*.78,_.z+_.r)}let{filler:j}=a;j.left&&(I(-3.75,-1.7,5.3,-.35),I(-4.5,-2.5,5.9,.3),yield),A("right"),j.right&&I(3.75,-2.3,3.9,.3),A("deep"),I(-2.55,-3.1,4.6,.2,.8),yield,j.left&&re(-5.9,-3.4,5.9),yield,A("broad"),j.right&&re(2.6,-4.1,4.5),A("firs"),re(-1.2,-6,5.2,x,.8),yield,S(-3.1,-5.2,6.6),S(-7,-5.6,7.4),yield,S(4.9,-5.4,4.8),S(1.2,-7,5.6),S(j.left?-5:-6.45,-.5,1.5),S(j.right?3:3.95,-1.4,1.25),yield;for(let[_,E,P]of[[-2.15,-.9,.42],[-2.9,-.4,.36],[1.95,-1.1,.4],[4.4,-1.1,.44],[5.5,-.5,.36],[-5.9,.2,.42],[-6.6,-1,.6],[-1.3,-1.8,.4],[.9,-2.2,.5],[6.6,-1.6,.5],[7.9,-.9,.44],[-3.9,.25,.26],[3.5,0,.25]]){let L=Oe(_,E);for(let W=0;W<4;W++){let ct=W*1.7+d(),et=P*.62;Wt(x,[_+Math.cos(ct)*et,L+P*(.42+d()*.35),E+Math.sin(ct)*et*.7,P*(.62+d()*.25)],70+190*P*P,.2,W%2?Xe.sprig:Xe.round,ae.shrub,7,.85,.1)}}y(),yield,A("far");for(let _=0;r.far&&_<400&&M.seen<18800;_++){_%24===0&&(yield);let E=-7.5-18*(_/400)**.9,P=9-E*.42,L=(d()*2-1)*P+1.2;if(L>1&&E>-11||L<1&&a.far.some(et=>Math.abs(L-et.x*(1-(E-et.z)*.025))<et.r*1.15&&E>et.z-2))continue;let W=(2.6+d()*2.6)*(L>2?1.05:a.far.length?.74:1),ct=Oe(L,E)-.3;if(L>1||d()<.45)for(let ht=0;ht<9;ht++)for(let St=0;St<5;St++){let pt=ht/9,Mt=St/5*Fe+ht,jt=W*.22*(1-pt)+.12,gt=xi(ae.fir,.25+pt*.4-Math.cos(Mt)*.15+d()*.3);M.add(L,ct+W*(.1+.88*pt),E,Math.cos(Mt),-.3+pt*.6,Math.sin(Mt),Math.PI/2+d()-.5,jt*1.15,gt,{aN:[Math.cos(Mt),.7,Math.sin(Mt)],aRnd:d(),aReg:5,aCell:Xe.needle})}else for(let et=0;et<5;et++){let ht=et*2.4+d(),St=W*.17;Wt(M,[L+Math.cos(ht)*St,ct+W*(.45+et*.1),E+Math.sin(ht)*St,W*.2],16,W*.2,Xe.round,ae.far,5,.8,.3,.3)}}y();let st=[];for(let _ of a.past)st.push(yield*lt(_)),yield;let Et=a.far.map(Rt);y(),yield,A("grass");let kt=Qn("#56773a","#6f8e48","#8ea45a","#bcbd78"),N=new cn(3600,{},n?.45:1),it=_=>{let E=ln(_),P=d();return E+.02-6.5*P**2.1},ft=(_,E)=>Tn(_*1.1,4,E*1.1,3);for(let _=0;_<9e3&&N.seen<3600;_++){_%400===0&&(yield);let E=1+(d()+d()-1)*10,P=it(E),L=ln(E),W=ft(E,P);if(W<.3||Math.hypot(E,P)<.5)continue;let ct=$e(.28,0,L-P),et=(W-.3)*1.5;N.add(E,Oe(E,P)-.02-.09*ct,P,(d()-.5)*.5,1-ct*.45,(d()-.5)*.5+ct*.95,d()*Fe,(.13+d()*.15)*(.7+et),xi(kt,d()*.7+et*.5-.05),{})}let xt=(_,E,P,L,W,ct,et=null)=>{for(let ht=0;ht<W;ht++){let St=d()*Math.PI,pt=Oe(_,E);x.add(_,pt-.02,E,(d()-.5)*.3,1,(d()-.5)*.3+.1,St,P,et||xi(kt,.35+d()*.5),{aOff:O,aN:[0,1,.3],aRnd:d(),aReg:ct,aCell:L})}},Ct=(_,E,P,L=9,W=Oe(_,E),ct=0)=>{let et=d();for(let ht=0;ht<L;ht++){let St=ht/L*Fe+d()*.5,pt=xi(kt,.15+d()*.55);D.add(_,W,E,(d()-.5)*.25,1,ct+(d()-.5)*.25,St,P*(.75+d()*.4),pt,{aOff:O,aN:[0,1,.25],aRnd:et,aReg:7,aCell:Xe.fern})}};for(let[_,E,P]of[[-.95,.35,.62],[.98,.2,.58],[-1.75,.55,.7],[1.75,.45,.62],[-2.5,.1,.72],[2.25,.95,.55],[-3.3,.7,.66],[3.35,.75,.62],[-.5,-.9,.7],[.8,-.95,.66],[-4.5,.6,.72],[4.6,.2,.7],[-5.5,.9,.7],[5.9,.6,.66],[-1.6,-.6,.66],[2.7,-.6,.7],[-3.5,-1,.8],[7,.4,.7],[1.45,-.4,.5],[-6.6,.4,.8]])Ct(_,Math.min(E,ln(_)-.12),P);for(let _=0;_<18;_++){let E=(d()*2-1)*6.4,P=.06+d()*.5,L=te(E,P);Ct(L.x,L.z,.15+d()*.14,4,L.y,.35)}let Lt={daisy:[1.15,.42],fern:[-1.75,.55],cap:[-3.15,.85],clover:[3.45,.5]},ee=_=>{let[E,P]=Lt[_];return[E,Math.min(P,ln(E)-.12)]};{let[_,E]=ee("daisy");for(let P=0;P<19;P++){let L=d()*Fe,W=Math.sqrt(d())*.5;xt(_+Math.cos(L)*W,Math.min(E+Math.sin(L)*W*.5,ln(_)-.05),.27+d()*.12,Xe.herb,1,7)}}{let[_,E]=ee("fern");Ct(_-.3,E-.05,.72,11),Ct(_+.35,E+.05,.6,9)}{let[_,E]=ee("clover");for(let P=0;P<46;P++){let L=d()*Fe,W=Math.sqrt(d())*.5;xt(_+Math.cos(L)*W,Math.min(E+Math.sin(L)*W*.5,ln(_)-.03),.22+d()*.12,Xe.clover,1,7,xi(qt,.45+d()*.5))}}for(let _=0;_<300;_++){let E=1+(d()+d()-1)*8.6,P=ln(E)-.08-3.4*d()**1.6;Math.hypot(E,P)<.6||Qi(E*1.5,7,P*1.5)<.42||xt(E,P,.24+d()*.14,Xe.herb,1,7)}for(let _=0;_<420;_++){let E=(d()+d()-1)*8,P=ln(E)-2.6*d()**1.5;Math.hypot(E,P)>.45&&xt(E,P,.14+d()*.1,Xe.clover,1,7,xi(qt,.2+d()*.5))}yield,A("stones");let B=cl(n?3:4),rt=cl(n?1:2),at=cl(1),nt={aOff:3,aRnd:1,aReg:1,aKind:1},Tt=wt(0,0,0),vt=Ri("#fff"),Ft=[0,1,2,3].map(_=>ir(B,d,{c:Tt,s:[1,.56+_*.06,.86],cuts:8,rough:.06,tilt:.3})),$t=[0,1,2].map(()=>ir(rt,d,{c:Tt,s:[1,.78,.9],cuts:6,rough:.12,tilt:1})),fe=[0,1].map(()=>ir(at,d,{c:Tt,s:[1,.72,.88],cuts:4,rough:.1,tilt:1})),Qe=[0,1].map(()=>ir(rt,d,{c:Tt,s:[.42,1.5,.09],cuts:5,rough:.16,tilt:0})),xn=Ft.map(()=>new cn(60,nt)),Kt=$t.map(()=>new cn(90,nt)),he=fe.map(()=>new cn(420,nt)),Re=Qe.map(()=>new cn(40,nt)),Sn=[],un=[],vn=(_,E,P)=>Sn.some(L=>Math.hypot(L[0]-_,L[1]-E)<(P+L[2])*.8)?!1:(Sn.push([_,E,P]),!0),Ci=_=>_[d()*_.length|0],ti=(_,E,P,L,W,ct,et=0)=>Ci(_).add(E.x,E.y,E.z,et+(d()-.5)*.3,1,(d()-.5)*.3,d()*Fe,P,vt,{aOff:L,aRnd:d(),aReg:W,aKind:ct});for(let[_,E,P]of[[2.55,.55,.56],[4.3,.95,.3],[1.95,.95,.22],[-2.75,.75,.44],[-2.2,1.15,.22],[-5.1,.2,.62],[5.3,.1,.5],[5.9,.75,.3],[-3.3,-1.3,.5],[6.9,.2,.46],[1.35,.78,.13],[-1.2,.85,.15],[2.2,-1.5,.4],[2.95,.1,.34],[-6.3,.9,.5]]){let L=Math.min(E,ln(_)-P*.35);un.push([_,Oe(_,L)+P*.3,L,P]),ti(xn,wt(_,Oe(_,L)+P*.16,L),P,[.02,.05,.05],10,2)}{let _=(()=>{let L=[],W=[],ct=(Mt,jt)=>Array.from({length:6},(gt,se)=>{let Bt=se/6*Fe,le=jt*(1+.16*Math.sin(se*2.3));return[Math.cos(Bt)*le,Mt+.03*Math.sin(se*1.7),Math.sin(Bt)*le]}),et=ct(-.25,.2),ht=ct(.7,.185),St=[.035,1,.02];ht.forEach((Mt,jt)=>Mt[1]+=.07*Math.sin(jt*1.9+1));for(let Mt=0;Mt<6;Mt++){let jt=(Mt+1)%6;for(let gt of[et[Mt],ht[Mt],ht[jt],et[Mt],ht[jt],et[jt],ht[Mt],St,ht[jt]])L.push(...gt),W.push(0,Math.max(0,gt[1]))}let pt=new De;return pt.setAttribute("position",new ie(L,3)),pt.setAttribute("uv",new ie(W,2)),pt.computeVertexNormals(),pt})(),E=new cn(60,nt);h.slice(0,a.gems).forEach((L,W)=>{let ct=9+W%3,et=[.36,.33,.37,.31][W];for(let ht=0;ht<ct;ht++){let St=ht?ht*.618%1*2-1:.06,pt=St*1.15+(d()-.5)*.25,Mt=et*(ht?1.05-.62*(ht/ct):1.25)*(.88+d()*.25);E.add(L.x+St*.15+(d()-.5)*.04,L.y-.17+d()*.05-Math.abs(St)*.01,L.z+.05-.12*(ht/ct)+d()*.05,Math.sin(pt),Math.cos(pt),.1+d()*.5,d()*Fe,Mt,vt,{aOff:[Math.sin(pt)*.05,.06,.07],aRnd:d()*.3,aReg:11,aKind:W})}Sn.push([L.x,L.y,.34]);for(let ht=0;ht<11;ht++){let St=ht/11*Fe+d()*.3,pt=Math.max(0,-Math.sin(St)),Mt=.34+d()*.07-pt*.09,jt=.07+d()*.07+pt*.05,gt=L.x+Math.cos(St)*Mt,se=Jn(L.x+Math.cos(St)*Mt)-(L.y+Math.sin(St)*Mt*.86),Bt=te(gt,se,.01+pt*.08);ti(Kt,Bt,jt,[Math.cos(St)*.22,Math.sin(St)*.2,.1],11,2)}});let P=E.mesh(_,v.gem,w.rock);f.add(P)}yield,A("buried");let Ki=[Ee,Yt].flatMap(_=>_.list.flatMap(E=>E.pts.map((P,L)=>[P.x,P.y,P.z,E.r[L]]))).filter(_=>_[3]>.035&&_[2]>.2),Qr=(_,E)=>{let P=_.z;for(let L of Ki)Math.hypot(L[0]-_.x,L[1]-_.y)<L[3]+E*.8&&(P=Math.min(P,L[2]-E*.62));return _.z=Math.max(P,_.z-E*.6),_};for(let[_,E,P]of[[2.72,.92,.33],[-2.55,1.25,.34],[1.04,1.18,.26],[-4.3,1.5,.36],[4.75,1,.34]]){let L=Qr(te(_,E,-P*.2),P);Sn.push([_,L.y,P]),un.push([_,L.y,L.z,P]),ti(xn,L,P,[.03,.02,.14],10,2)}for(let _=0;_<900&&Sn.length<92;_++){let E=(d()*2-1)*8.4,P=.7+d()**.8*3.7,L=ve(.1,.46,d()**1.7)*$e(.3,2.4,P)+.05,W=Qr(te(E,P,-L*.25),L);_%60===0&&(yield),vn(E,W.y,L)&&(ti(L>.2?xn:Kt,W,L,[(d()-.5)*.14,(d()-.6)*.12,.1+d()*.14],10,2),un.push([W.x,W.y,W.z,L]))}for(let _=0;_<1500&&Kt.reduce((E,P)=>E+P.seen,0)<190;_++){let E=(d()*2-1)*7.4,P=.18+d()*1.5,L=.035+d()**2*.1,W=te(E,P,0);vn(E,W.y,L*1.2)&&ti(Kt,W,L,[(d()-.5)*.24,(d()-.55)*.2,.08+d()*.2],9,1)}yield,A("pebbles");for(let _=0;_<760;_++){_%200===0&&(yield);let E=(d()*2-1)*8,P=d()<.22,L=.15+d()*3.6,W=.014+d()**2*.04;if(P){let ct=ln(E)-d()*2;ti(he,wt(E,Oe(E,ct),ct),W*1.2,O,10,2)}else ti(he,te(E,L,0),W,[(d()-.5)*.3,(d()-.5)*.24,d()*.24],d()<.5?9:10,d()<.5?1:2)}for(let _=0;_<34;_++){let E=.25+d()*1.75,P=(d()-.5)*2.5,L=X(E),W=Math.sin(P),ct=Math.cos(P),et=.9;for(let pt=0;pt<24;pt++){let Mt=J.at(L.x+W*et,E,L.z+ct*et);if(Mt<.004)break;et-=Math.min(Mt,.05)*.85}let ht=J.grad(L.x+W*et,E,L.z+ct*et),St=.06+d()*.07;Ci(Re).add(L.x+W*et,E,L.z+ct*et,.06*(d()-.5),1,0,Math.atan2(ht.x,ht.z),St,vt,{aOff:[ht.x*.12,ht.y*.1+.02,ht.z*.12],aRnd:d(),aReg:6,aKind:3})}if(yield,t){cn.gap=null;let _=ni(5),E=[0,1].map(()=>ir(rt,_,{c:Tt,s:[1,.17,.72],cuts:7,rough:.05,tilt:0})),P=E.map(()=>new cn(20,nt));c=sd({geo:ps,lump:ir,ico:cl,near:x,CELL:Xe,ramp:xi,GC:kt,LC:qt,O3:O,rockAt:(L,W,ct,et)=>P[_()*2|0].add(L.x,L.y,L.z,ct,1,et,(_()-.5)*.7,W,vt,{aOff:O,aRnd:0,aReg:7,aKind:1.6})}),E.forEach((L,W)=>f.add(P[W].mesh(L,v.rock,w.rock))),C(c.g,v.house,new rs({side:Ye})),c.extras.forEach(L=>f.add(L))}Ft.forEach((_,E)=>f.add(xn[E].mesh(_,v.rock,w.rock))),$t.forEach((_,E)=>f.add(Kt[E].mesh(_,v.rock,w.rock))),fe.forEach((_,E)=>f.add(he[E].mesh(_,v.rock))),Qe.forEach((_,E)=>f.add(Re[E].mesh(_,v.rock,w.rock))),yield;{let _=[],E=(P,L,W,ct,et)=>{let ht=new Gs([[0,.5],[.16,.48],[.32,.38],[.42,.22],[.4,.17],[.1,.2]].map(pt=>new Ot(pt[0],pt[1]+.45)),10),St=new Gs([[.1,0],[.075,.3],[.085,.66]].map(pt=>new Ot(...pt)),7);for(let[pt,Mt]of[[ht,Ri(et)],[St,Ri("#f3e6cc")]]){let jt=pt.attributes.position.count,gt=new Float32Array(jt*3),se=pt.attributes.position;for(let Bt=0;Bt<jt;Bt++){let le=Mt===void 0?1:.72+.4*Ve(se.getY(Bt));gt.set([Mt.r*le,Mt.g*le,Mt.b*le],Bt*3)}pt.setAttribute("color",new Je(gt,3)),pt.rotateZ((d()-.5)*.4).scale(ct,ct,ct).translate(P,L,W),_.push(pt)}};for(let[P,L,W,ct]of[[-.62,.5,4,"#d98a4e"],[1.55,.62,5,"#e3a25c"],[2.15,.6,4,"#c9764a"],[-3.15,.95,9,"#dd8a48"]])for(let et=0;et<W;et++){let ht=P+(d()-.5)*(W>6?.62:.3),St=Math.min(L+(d()-.5)*.24,ln(ht)-.05);E(ht,Oe(ht,St)-.015,St,(W>6?.15:.085)+d()*.1,ct)}C(er(_),v.cap)}f.add(x.mesh(gx(),v.card,w.card),M.mesh(ps([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],[0,0,1,0,0,1,1,1],[0,1,3,0,3,2]),v.card),D.mesh(xx(),v.card,w.card),N.mesh(vx(d),v.blade)),y();let gs=x.m,Pi=[],jr=([_,E,P,L],W,[ct,et],ht,St)=>{let pt=P,Mt=St?.22:.16;for(let Ge=ct;Ge<et;Ge++)Math.hypot(gs[Ge*16+12]-_,gs[Ge*16+13]-E)<Mt&&(pt=Math.max(pt,gs[Ge*16+14]));let jt=wt(_,E,pt+.08),gt=new Rn,se=new Rn,Bt=W.clone().lerp(jt,.5);Bt.y+=.09;let le=On([W,Bt,jt],8);R.push(sr(Zr(le,Array.from({length:9},(Ge,ye)=>(.013-ye*4e-4)*(St?1:.8)),5,{cap:!1})));let{me:pe,uGl:Ce}=_x(v);pe.castShadow=!0,se.add(pe),gt.add(se),gt.position.copy(jt),gt.rotation.z=L,f.add(gt);let Ne=new an;Ne.position.y=ht*.6,se.add(Ne),Pi.push({g:gt,bend:se,anchor:Ne,me:pe,uGl:Ce,base:jt,size:ht,own:St,hover:0,want:0,ph:Pi.length*2.1})},hl=Pt.filter(_=>!_.kids.length);for(let[_,E,P,L]of[[-1.35,2.72,1.05,.4],[.5,3.72,1,-.15],[1.62,2.72,.75,-.45],[-.75,4.3,.75,.25]].slice(0,a.main.fruits)){let W=wt(...G([_,E,P]));jr([W.x,W.y,W.z,L],hl.reduce((ct,et)=>ct.p.distanceTo(W)<et.p.distanceTo(W)?ct:et).p,[0,Jt],.27,!0)}yield;for(let _ of st){for(let E of _.fruits)jr(E,_.BL.map(P=>wt(P[0],P[1],P[2])).reduce((P,L)=>P.distanceTo(wt(E[0],E[1],E[2]))<L.distanceTo(wt(E[0],E[1],E[2]))?P:L),_.range,_.size,!1);yield}for(let _ of R)for(let E of Object.keys(_.attributes))["position","normal","uv","aD"].includes(E)||_.deleteAttribute(E);yield,C(er(R),v.wood,w.wood),y();let or=wt(0,0,0);function ta(_,E){let P=ne.uOpen.value*(.4+.6*ne.uK.value[1]);for(let L of Pi){L.hover+=(L.want-L.hover)*(1-Math.exp(-E*6));let W=L.base;or.copy(W).sub(Qt),or.y*=.72,L.own&&L.g.position.copy(W).addScaledVector(or,$e(2,3.3,W.y+Math.hypot(W.x,W.z)*.35)*.1*P),L.bend.rotation.z=Math.sin(_*.8+L.ph)*.05+Math.sin(_*3.4+L.ph)*.2*L.hover,L.bend.rotation.x=Math.sin(_*.63+L.ph)*.04+Math.cos(_*2.9)*.1*L.hover,L.me.scale.setScalar(L.size*(1+L.hover*.14)),L.uGl.value=.25+.15*Math.sin(_*1.2+L.ph)+L.hover*1.1}}let b=[];for(let _ of[Ee,Yt])for(let E of _.list)E.pts.forEach((P,L)=>{P.z>.3&&Jn(P.x)-P.y>.1&&b.push([P.x,P.y,P.z,Math.max(.05,E.r[L])])});let k=[];for(let _ of zt.list)_.pts.forEach((E,P)=>{_.r[P]>.035&&E.y>2.15&&k.push([E.x,E.y,E.z,_.r[P]+.04])});let K=_=>{let[E,P]=ee(_);return wt(E,Oe(E,P)+.26,P)},$={fruit:Pi.map(_=>_.anchor),leaf:mt.map(_=>wt(_.x,_.y+.13,_.z+.05)),gem:h.slice(0,a.gems).map(_=>wt(_.x,_.y+.03,_.z+.25)),flower:["daisy","fern","cap","clover"].map(K),stone:[wt(2.72,un.find(_=>_[0]===2.72)[1],un.find(_=>_[0]===2.72)[2]+.3)],root:[te(-1.28,.85,.16)],soil:[te(-3.55,.72,.06)],trunk:[wt(X(1.15).x+.02,1.15,.42)],branch:[wt(...G([-.66,2.5,.32]))],tree:[...st.map(_=>wt(_.cx,_.cy+.02,_.z+_.r*.9)),...Et.slice(0,1)]},Y={stones:un,roots:b,limbs:k,BL:U,mates:[...j.left?[[-3.9,3.7,-1.7,.95,1.9],[-4.5,4.1,-2.5,1,2.1],[-5.9,4.1,-3.4,1.7,2.3]]:[],...j.right?[[3.9,2.1,-2.3,.85,1.5],[2.6,2.6,-4.1,1.3,1.6]]:[],[-3.1,4,-5.2,1,3],[4.9,1.5,-5.4,.9,2.2]],kin:st.map(_=>({x:_.x,cx:_.cx,cy:_.cy,z:_.z,rx:_.r*1.12,ry:_.vr*1.05}))},It=f.children.map(_=>{let E=_.geometry;return E&&!_.isPoints?[_.material.customProgramCacheKey(),(E.index?E.index.count:E.attributes.position.count)/3*(_.isInstancedMesh?_.count:1),_.castShadow]:0}).filter(Boolean).reduce((_,[E,P,L])=>(_[E]=(_[E]||0)+P,L&&(_.shadow=(_.shadow||0)+P),_),{});return{group:f,hut:c,buds:Pi,spots:$,hit:Y,forest:a,atlas:m.value,tick:ta,count:{main:Jt,near:x.n,far:M.n,fronds:D.n,grass:N.n,tris:It,ms:g.slice(1).map((_,E)=>Math.round(_-g[E]))}}}var rr=[-9,3.3,-8],ar=[10,7.4,1.8],Sx=[[-6.2,5.9,-6.4,1.5],[-4.9,6.3,-6.8,1.3],[-7.4,5.6,-6,1.2],[-2.6,6.5,-6.6,1.1],[2.9,6,-6.2,1.5],[4.3,6.35,-6.6,1.35],[1.7,5.7,-5.6,1],[6.9,5.7,-6.8,1.4],[8.2,5.9,-6.6,1.1],[5.6,5.4,-6.2,1],[-4.5,4.85,.5,.8],[-3.6,5,.55,.95],[-2.6,4.9,.6,.95],[-1.7,4.78,.7,.75],[1.9,4.72,.7,.75],[2.8,4.85,.6,.9],[3.7,4.7,.55,.75],[.4,5.75,-1.6,1],[-.8,5.6,-1.8,1],[1.5,5.6,-1.8,.9]],bx=[[[-5.9,5.55,-3.2,.95],[-5,5.65,-3.2,.8]],[[3.6,5.7,-3,.9],[4.5,5.75,-3,.75]]],pd=i=>[[-4.15,4.95,.55],[-2.35,4.95,.6],[1.9,6,-5.6],[-5.5,5.6,-3.2],[3.75,5.72,-3]].slice(0,i).map(([t,e,n])=>new H(t,e,n));function*Tx(i){let s=new Uint8Array(119808),r=0;for(let o=0;o<48;o++){yield;let l=ve(rr[2],ar[2],o/47);for(let u=0;u<26;u++)for(let c=0;c<96;c++){let p=ve(rr[0],ar[0],c/95),f=ve(rr[1],ar[1],u/25),m=2;for(let h of i){let v=(f-h[1])/(f>h[1]?.72:.4),d=(p-h[0])*.86,g=l-h[2];m=xs(m,Math.sqrt(d*d+v*v+g*g)/h[3],.35)}s[r++]=255*Ve(1.25-m)}}let a=new Fi(s,96,26,48);return a.format=$s,a.minFilter=a.magFilter=tn,a.unpackAlignment=1,a.needsUpdate=!0,a}function*md(i,t,{steps:e=40,count:n=3}={}){let s=rr.map((l,u)=>(l+ar[u])/2),r=new hi(...rr.map((l,u)=>ar[u]-l)).translate(...s),a=new Be({uniforms:{...ne,tN:{value:yield*Yh()},tC:{value:yield*Tx([...Sx,...bx.slice(0,n-3).flat()])},tDepth:{value:null},uSun:{value:i},uSunP:{value:t},uInv:{value:new Te},uCam:{value:new H},uIVP:{value:new Te},uRes:{value:new Ot}},side:en,transparent:!0,depthTest:!1,depthWrite:!1,blending:qn,blendSrc:$n,blendDst:Un,premultipliedAlpha:!0,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp sampler3D;varying vec3 vP;uniform sampler3D tN,tC;uniform sampler2D tDepth;uniform vec3 uSun,uSunP,uCam;uniform mat4 uInv,uIVP;uniform vec2 uRes;uniform float uTime,uDay,uOpen,uCloud,uRain,uMist;uniform float uK[13],uV[13];
    const vec3 LO=vec3(${rr.map(l=>l.toFixed(2))}),HI=vec3(${ar.map(l=>l.toFixed(2))});float am;
    float dens(vec3 p,bool fine){p.xz/=1.+am*.05;p.y-=am*.12;p.x+=sin(uTime*.05)*.06;vec3 u=(p-LO)/(HI-LO);float c=texture(tC,u).r*1.0;if(c<.04)return 0.;vec3 q=p*vec3(.46,.58,.46)+vec3(uTime*.005,0.,uTime*.002);float n=texture(tN,q).r*.72+texture(tN,q*2.3+.3).r*.28;float d=c*1.55+n*2.3-2.12+uCloud*.42*smoothstep(.02,.3,c);if(fine&&d>0.)d-=texture(tN,q*5.1+uTime*.004).g*.34*(1.-clamp(d*1.5,0.,1.));return clamp(d*3.6,0.,1.);}
    void main(){am=uOpen*(.4+.6*uK[1]);vec3 ro=uCam,rd=normalize(vP-uCam),ia=1./rd,a=(LO-ro)*ia,b=(HI-ro)*ia,mn=min(a,b),mx=max(a,b);float t0=max(mn.x,max(mn.y,mn.z)),t1=min(mx.x,min(mx.y,mx.z));
      vec2 uv=gl_FragCoord.xy/uRes;float z=texture2D(tDepth,uv).r;vec4 w=uIVP*vec4(uv*2.-1.,z*2.-1.,1.);vec3 lp=(uInv*vec4(w.xyz/w.w,1.)).xyz;t1=min(t1,dot(lp-ro,rd));if(t1<=t0)discard;
      float N=${e.toFixed(1)},dt=(t1-t0)/N,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.;vec3 L=vec3(0.);
      for(float i=0.;i<N;i++){if(T<.02)break;vec3 p=ro+rd*(t0+(i+j)*dt);float d=dens(p,true);if(d>.004){
        float sh=dens(p+uSun*.12,false)+dens(p+uSun*.28,false)*1.3+dens(p+uSun*.52,false)*1.5;float e=exp(-sh*.85);float ds=distance(p,uSunP);float gl=1./(1.+ds*ds*.55);float up=clamp((p.y-4.9)*.7,0.,1.);
        vec3 day=mix(vec3(.70,.77,.84),vec3(1.09,1.02,.94),e)*mix(.86,1.,up)+vec3(1.,.72,.42)*gl*(.30+.45*e);vec3 ngt=mix(vec3(.030,.045,.062),vec3(.17,.205,.25),e)+vec3(.30,.30,.28)*gl*.35*(.3+e);
        vec3 c=mix(ngt,day,uDay);c*=.97+.10*min(uV[1],1.)+.10*max(uV[1]-uK[1],0.)+.16*uV[2]*smoothstep(1.2,2.4,p.x);c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.80,.86,.90),uRain*.55);float al=1.-exp(-d*dt*5.2);L+=T*al*c;T*=1.-al;}}
      float al=1.-T;gl_FragColor=vec4(L,al)*.95*uMist;}`}),o=new ze(r,a);return o.layers.set(1),o.frustumCulled=!1,o}var ul={sun:[-.7,2.25,8.9],cloud:[-.2,2.25,8.9],rain:[0,1.9,8.9],fruit:[.1,2.35,7.8],leaf:[.1,2.5,7.9],branch:[-.5,2.3,7.8],trunk:[-.2,1.5,7.6],flower:[.3,.95,7.4],root:[0,.35,7.8],soil:[-.3,.3,7.9],stone:[.5,.3,7.5],gem:[.1,0,7.1],door:[-1.75,.42,1.5]},gd=[[-2.1,1.95,8.1],[1.1,1.45,8.1],[.5,1.5,7.8]],wx=[-1.5,2.5,8.6],Kr=[0,1.66,10],Ax=[-.95,1.72,10.7],jn=wt(-1.65,6.4,-9),Ji=wt(-6.4,8.6,5.2),ms={night:"#b9d2ea",day:"#ffe3b8",gold:"#ffbf85",dawn:"#ffd2b4"};for(let i in ms)ms[i]=new de(ms[i]);function Ex(i){let t=new zs;return t.add(new ze(new ss(20,48,32),new Be({side:en,uniforms:{d:{value:i},k:{value:Ji.clone().normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float d;uniform vec3 k;void main(){vec3 n=normalize(p);float t=n.y;vec3 a=mix(vec3(.50,.40,.27),vec3(1.0,.93,.80),smoothstep(-.5,.08,t));a=mix(a,vec3(.60,.80,.96),smoothstep(.05,.8,t));float s=max(dot(n,k),0.);a+=vec3(1.,.80,.52)*(pow(s,6.)*1.3+pow(s,60.)*9.);vec3 b=mix(vec3(.020,.030,.030),vec3(.075,.11,.15),smoothstep(-.4,.8,t))+vec3(.5,.62,.75)*(pow(s,8.)*.25+pow(s,90.)*4.);gl_FragColor=vec4(mix(b,a,d),1.);}"}))),t}var Rx="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Zc={full:{msaa:4,shadow:2048,ao:14,rays:36,blur:16,cloud:40,dust:420,rain:2400,glow:1},lite:{msaa:2,shadow:1024,ao:6,rays:16,blur:6,cloud:18,dust:160,rain:900,glow:.5}};async function Cx(i,{mode:t="home",plan:e,view:n,cabin:s=t==="home"||n==="rain",tier:r="full",still:a=!1,calm:o=a,leaves:l,onLost:u,signal:c}={}){let p=Zc[r]??Zc.full,f=p===Zc.lite,m=()=>!c?.aborted&&!h.lost,h={open:1,openT:1,active:"fruit",wx:"sun",hover:null,home:0,near:0,breeze:-1,ex:1,sky:0,invite:0,enter:0,day:1,dayT:1,yaw:0,yawT:0,pitch:0,pitchT:0,px:0,py:0,t:0,water:99,focus:null,W:1,H:1,dpr:1,drag:0,spin:0,lit:null,litT:null,item:0,hoverItem:null,lost:!1,gone:!1},v=new Ko({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:a});v.shadowMap.enabled=!0,v.shadowMap.type=ls,v.toneMapping=Bn,v.info.autoReset=!0;let d=B=>{B.preventDefault(),!h.lost&&(h.lost=!0,u?.())};i.addEventListener("webglcontextlost",d);let g=new zs,y=new Rn,A=new _n(20,1,8,80);g.add(y);let w=new Zs(v),C=[null,null],T=B=>C[B]??=w.fromScene(Ex(B),.015).texture,x=new ze(new di(2,2),new Be({depthWrite:!1,depthTest:!1,uniforms:{...ne,uC:{value:new Ot(.41,.5)},uAsp:{value:1.6},uSn:{value:new Ot(.2,.9)},uZm:{value:wt(0,0,1)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vUv;uniform float uDay,uAsp,uTime,uCloud,uRain,uGold,uDawn;uniform vec2 uC,uSn;uniform vec3 uZm;${fs}
float F(vec3 p){return vn(p)*.55+vn(p*2.1+3.)*.28+vn(p*4.3+1.)*.17;}vec3 S(vec3 c){return pow(c,vec3(2.2));}
    void main(){float y=vUv.y;vec2 q=vec2((vUv.x-uC.x)*uAsp,y)*uZm.z+uZm.xy;vec2 sp=(vUv-uSn)*vec2(uAsp,1.);float sr=length(sp),su=exp(-sr*sr*3.2);y=q.y;
    vec3 n=mix(vec3(.016,.027,.036),vec3(.008,.016,.030),smoothstep(.5,1.,y));n+=vec3(.030,.042,.050)*exp(-sr*sr*9.);n+=vec3(.010,.020,.022)*smoothstep(.75,.5,y);
    vec3 d=mix(S(vec3(.996,.950,.850)),S(vec3(.895,.945,.935)),smoothstep(.60,.82,y));d=mix(d,S(vec3(.640,.825,.905)),smoothstep(.74,1.12,y));
    float cl=F(vec3(q*vec2(1.5,4.2)+vec2(uTime*.004,0.),2.))*.65+F(vec3(q*vec2(3.1,8.),5.))*.35;d=mix(d,S(vec3(1.,.985,.955)),smoothstep(.40,.72,cl)*smoothstep(.62,.9,y)*.7);
    float ov=clamp(uCloud*.35+uRain*.55,0.,1.);vec3 gk=mix(mix(S(vec3(1.,.840,.580)),S(vec3(.985,.735,.560)),smoothstep(.58,.84,y)),S(vec3(.690,.665,.770)),smoothstep(.80,1.14,y)),dk=mix(mix(S(vec3(1.,.900,.790)),S(vec3(.965,.865,.840)),smoothstep(.58,.84,y)),S(vec3(.700,.800,.890)),smoothstep(.80,1.14,y));d=mix(d,gk,uGold*.9*(.55+.45*(1.-smoothstep(.40,.72,cl))));d=mix(d,dk,uDawn*.8);d=mix(d,mix(S(vec3(.930,.925,.880)),S(vec3(.790,.845,.855)),smoothstep(.62,1.1,y)),ov);su*=1.-.55*ov;d=mix(d,mix(S(vec3(1.,.955,.83)),S(vec3(1.,.800,.480)),uGold),su*.75);d=mix(d,mix(S(vec3(1.,.90,.70)),S(vec3(1.,.72,.36)),uGold),exp(-sr*sr*26.)*.35*(1.-ov*.8));
    // 远山：一层比一层近、比一层绿，山脚都化在暖雾里；近的一层看得出林梢
    for(int i=0;i<5;i++){float k=float(i),x=q.x*(.95+k*.42)+k*7.3;float h=.735-k*.036+(F(vec3(x,k*3.,1.))-.5)*(.17-k*.018);h+=(abs(fract(x*(13.+k*5.))-.5)*.5+vn(vec3(x*41.,k,0.))*.7)*.0065*k;
      float e=smoothstep(-.0022-.002*(4.-k),.0022+.002*(4.-k),h-y),dn=smoothstep(.0,.15-k*.008,h-y);vec3 hc=mix(S(vec3(.660,.800,.830)),S(vec3(.480,.640,.450)),k/4.);hc=mix(hc,S(vec3(.985,.930,.790)),clamp(dn*.82+su*.55,0.,.94));d=mix(d,hc,e*(.72+.06*k));
      vec3 nc=mix(vec3(.026,.042,.052),vec3(.012,.026,.028),k/4.);n=mix(n,mix(nc,vec3(.032,.050,.058),dn*.8),e*.85);}
    gl_FragColor=vec4(mix(n,d*1.06,uDay),1.);}`}));x.frustumCulled=!1,x.renderOrder=-10,g.add(x);let M=new os("#eef6f5",2.6);M.castShadow=!0,M.shadow.mapSize.set(p.shadow,p.shadow),M.shadow.bias=-6e-4,M.shadow.normalBias=.018,M.shadow.radius=2.5,g.add(M,M.target);let D=new os("#dff0e4",1.3),R=new os("#ffc98f",.7),O=new Lr("#b9d4d8","#1a2422",.35);g.add(D,D.target,R,R.target,O);let F=await zc(fd(l,{cabin:s,plan:e,lite:f,shot:t==="window"?"window":n}),{alive:m});if(!F)return i.removeEventListener("webglcontextlost",d),v.dispose(),null;y.add(F.group);let U={};for(let B of fl)U[B]={name:B,k:B==="fruit"?1:0,h:0};let G=Ji.clone().normalize(),X=async()=>{let B=await zc(md(G,jn,{steps:p.cloud,count:F.forest.clouds}),{alive:m});if(!(!B||h.gone)){if(!a&&v.getContext().getExtension("KHR_parallel_shader_compile")){v.setRenderTarget(xe);let rt=v.compileAsync(B,A,g);if(v.setRenderTarget(null),await rt,h.gone)return}B.material.uniforms.uRes.value.copy(yt.u.uR.value),Q=B,y.add(B)}},Q=null,q=0,ot=new ze(new di(10,10),new Be({transparent:!0,depthWrite:!1,blending:qn,blendSrc:$n,blendDst:Un,uniforms:ne,vertexShader:"varying vec2 u;void main(){u=uv*7.-3.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uDay,uTime,uCloud,uRain,uGold,uDisc;uniform float uK[13],uV[13];void main(){float r=length(u);float c=smoothstep(.52,.36,r),e=1.-smoothstep(1.6,3.4,r);float h=(exp(-r*1.9)*.75+exp(-r*.9)*.14)*e*(.94+.06*sin(uTime*.4)+uK[0]*.12+max(uV[0]-uK[0],0.)*.22);vec3 day=mix(vec3(1.05,.93,.70),vec3(1.75,1.6,1.22),c);day=mix(day,mix(vec3(1.25,.80,.36),vec3(3.2,2.3,1.25),c),uGold);vec3 n=mix(vec3(.30,.38,.46),vec3(1.05,1.08,1.02),c);c*=(1.-.9*uRain)*uDisc;h*=.4+.6*uDisc;h*=1.-.35*uCloud-.35*uRain;float a=max(c,h);gl_FragColor=vec4(mix(n*max(c,h*.45),day*a,uDay),mix(c,a,uDay));}"}));g.add(ot);let Z=ni(5),ut=(B,rt)=>{let at=[],nt=[];for(let vt=0;vt<B;vt++)at.push(...rt()),nt.push(Z(),Z(),Z());let Tt=new De;return Tt.setAttribute("position",new ie(at,3)),Tt.setAttribute("s",new ie(nt,3)),Tt},Pt={...ne,uPx:{value:1},uTop:{value:8}},zt=new Oi(ut(p.dust,()=>[(Z()*2-1)*7.5+.8,Z(),2.2-Z()*6]),new Be({transparent:!0,depthWrite:!1,blending:qn,blendSrc:$n,blendDst:Un,uniforms:Pt,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uTop;varying float a;varying vec3 c;void main(){vec3 p=position;float fl=step(.90,s.z);p.y=mix(p.y*uTop-.6,fract(p.y-uTime*(.004+.005*s.x))*6.4-.4,fl)+sin(uTime*.2+s.x*40.)*.12;p.x+=sin(uTime*.13+s.y*30.)*mix(.15,.5,fl)+fl*mod(uTime*.05+s.x*3.,3.);a=(.25+.75*pow(.5+.5*sin(uTime*(.3+s.z*.5)+s.x*50.),2.));c=mix(vec3(.5,.95,.82),vec3(1.,.72,.42),step(.72,s.y));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(1.5+2.4*s.z*s.z+fl*(3.+4.*s.y));a*=mix(1.,.8,fl);c=mix(c,vec3(1.,.97,.88),fl);}",fragmentShader:"varying float a;varying vec3 c;uniform float uDay;void main(){float d=length(gl_PointCoord-.5);float k=a*smoothstep(.5,.0,d)*.85;gl_FragColor=vec4(mix(c*k,max(c,vec3(1.1,.92,.62))*k,uDay),k*uDay*.8);}"}));zt.frustumCulled=!1,y.add(zt);let te={...ne,uPx:{value:1}},tt=new Oi(ut(p.rain,()=>[(Z()*2-1)*8.5+.8,Z(),Z()<.45?1+Z()*2.4:1-Z()*7]),new Be({transparent:!0,depthWrite:!1,blending:qn,blendSrc:$n,blendDst:Un,uniforms:te,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uRain;varying float a;void main(){float t=fract(position.y-uTime*(1.05+s.x*.35));vec3 p=vec3(position.x-t*.55,t*10.5-3.6,position.z);float gy=.45*smoothstep(.5,-7.,p.x)-2.5*smoothstep(1.3,8.2,p.x);a=uRain*(.45+.55*s.y)*smoothstep(gy-.1,gy+.4,p.y)*step(s.z,uRain+.02);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(20.+16.*s.y)*(p.z*.035+1.);if(uRain<.01)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying float a;uniform float uDay;void main(){vec2 q=gl_PointCoord-.5;q.x+=q.y*.075;float w=a*smoothstep(.042,.0,abs(q.x))*smoothstep(.5,.0,abs(q.y));w*=mix(.55,.95,uDay);gl_FragColor=vec4(mix(vec3(.46,.58,.66),vec3(.93,.98,1.),uDay)*w,w*.9);}"}));tt.frustumCulled=!1,tt.renderOrder=5,y.add(tt);let At=(B,rt,at={})=>{let nt=[],Tt=[],vt=[],Ft=[];B.forEach(([Qe,xn],Kt)=>{Qe.forEach(Re=>nt.push(...Re)),Tt.push(0,0,1,0,0,1,1,1);for(let Re=0;Re<4;Re++)vt.push(...xn);let he=Kt*4;Ft.push(he,he+1,he+3,he,he+3,he+2)});let $t=new De;$t.setAttribute("position",new ie(nt,3)),$t.setAttribute("uv",new ie(Tt,2)),$t.setAttribute("k",new ie(vt,3)),$t.setIndex(Ft);let fe=new ze($t,new Be({transparent:!0,depthWrite:!1,side:Ye,blending:qn,blendSrc:$n,blendDst:Un,uniforms:ne,vertexShader:"attribute vec3 k;uniform float uSX;varying vec2 u;varying vec3 q,w;void main(){u=uv;q=k;w=position;vec3 p=position;if(k.z==0.)p.x+=uSX*(1.15-uv.y*1.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying vec3 q,w;uniform float uTime,uDay,uOpen,uCloud,uRain,uGold,uDawn;uniform float uK[13];${fs}${rt}`}));return fe.frustumCulled=!1,Object.assign(fe,at),y.add(fe),fe},Ht=[[-2.2,.9,.34],[-3.6,1.3,.42],[-5.2,1.7,.5],[-7.2,2.1,.62],[-10,2.6,.72],[-14,3.4,.8],[-19,4.4,.86]].reverse().map(([B,rt,at],nt)=>{let Tt=12-B*.5,vt=-1.6+B*.02,Ft=-Tt*1.9,$t=Tt*2,fe=Qe=>vt-.9*(Qe+Tt)/(2.2*Tt);return[[[Ft,fe(Ft),B],[$t,fe($t),B],[Ft,fe(Ft)+rt*2.3,B],[$t,fe($t)+rt*2.3,B]],[nt*3.7,at,rt]]});At(Ht,"void main(){float n=fbm(vec3(w.x*.34+q.x+uTime*.02,w.y*.9,q.x));float a=smoothstep(0.,.35,u.y)*smoothstep(1.,.38,u.y+(n-.45)*.5)*smoothstep(.22,.66,n+.16)*q.y*(1.+.35*uRain);vec3 c=mix(vec3(.055,.082,.095),mix(vec3(1.,.93,.77),vec3(.90,.96,.90),smoothstep(-5.,5.,w.x)),uDay);c=mix(c,vec3(1.04,.80,.56),uGold*uDay*.8);c=mix(c,vec3(1.,.90,.83),uDawn*uDay*.7);a*=mix(.5,.74,uDay)*(1.+.22*uDawn);gl_FragColor=vec4(c*a,a);}",{renderOrder:2});let Zt=[[-3.3,.5,.9,-1.4],[-2.1,.34,.75,-.9],[-1,.62,1,-1.9],[.5,.4,.8,-1],[1.7,.7,.95,-1.2],[3.1,.5,.7,-2.4],[-4.5,.6,.8,-2.2]].map(([B,rt,at,nt],Tt)=>{let vt=[jn.x+.9+Tt*.1,7.2],Ft=[.2-7.2,-(B+1.5-vt[0])],$t=Math.hypot(...Ft),fe=[Ft[0]/$t,Ft[1]/$t];return[[[vt[0]-fe[0]*rt*.3,vt[1]-fe[1]*rt*.3,nt],[vt[0]+fe[0]*rt*.3,vt[1]+fe[1]*rt*.3,nt],[B+1.5-fe[0]*rt,-.5-fe[1]*rt,nt],[B+1.5+fe[0]*rt,-.5+fe[1]*rt,nt]],[Tt*2.3,at,0]]});At(Zt,"void main(){float x=abs(u.x-.5)*2.;float a=pow(max(1.-x*x,0.),1.6)*smoothstep(.02,.30,u.y)*smoothstep(1.,.62,u.y)*q.y*(.72+.28*sin(uTime*.23+q.x));a*=.65+.7*vn(vec3(u.x*5.+q.x,u.y*1.4-uTime*.03,q.x));a*=mix(.06,.34,uDay)*(1.+.5*uK[0])*(1.-.6*uCloud)*(1.-uRain);gl_FragColor=vec4(mix(vec3(.5,.62,.7),mix(vec3(1.5,1.22,.74),vec3(1.6,.96,.42),uGold),uDay)*a*(1.+.35*uGold),a*.55);}",{renderOrder:3});let Dt=on,Vt=new Ke(4,4,{type:Dt,samples:p.msaa});Vt.depthTexture=new Xn(4,4,In);let Ee=(B={})=>new Ke(4,4,{type:Dt,depthBuffer:!1,...B}),Yt=Ee({type:rn}),xe=Ee(),be=Ee(),J=new tr(new Ot(4,4),.5,.62,1),_t=(B,rt)=>{let at=new Be({uniforms:B,vertexShader:Rx,fragmentShader:rt,depthTest:!1,depthWrite:!1});return{u:B,q:new js(at)}},yt=_t({tD:{value:Vt.depthTexture},uP:{value:new Ie},uI:{value:new Te},uR:{value:new Ot}},`varying vec2 vUv;uniform sampler2D tD;uniform mat4 uI;uniform vec2 uR;uniform vec4 uP;
    vec3 P(vec2 u){float z=texture2D(tD,u).r;vec4 v=uI*vec4(vec3(u,z)*2.-1.,1.);return v.xyz/v.w;}
    void main(){float z0=texture2D(tD,vUv).r;if(z0>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=P(vUv);vec2 e=1./uR;vec3 a=P(vUv+vec2(e.x,0.))-p,b=p-P(vUv-vec2(e.x,0.)),c=P(vUv+vec2(0.,e.y))-p,d=p-P(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
    float rad=.30,px=rad*uP.x/-p.z;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.;
    for(int i=0;i<${p.ao};i++){float k=(float(i)+.5)/${p.ao}.,an=(float(i)*2.399963+j*6.2831853);vec2 u=vUv+vec2(cos(an),sin(an))*sqrt(k)*px*vec2(uP.y,1.);vec3 v=P(u)-p;float l=length(v);o+=max(dot(n,v)/max(l,.001)-.12,0.)*smoothstep(rad*1.5,rad*.25,l);}
    gl_FragColor=vec4(vec3(clamp(1.-o/${p.ao}.*2.1,0.,1.)),1.);}`),Gt=Ee(),Nt=_t({tD:{value:Vt.depthTexture},uS:{value:new Ot},uAs:{value:1}},`varying vec2 vUv;uniform sampler2D tD;uniform vec2 uS;uniform float uAs;void main(){vec2 d=(uS-vUv)/${p.rays}.,u=vUv+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float s=0.,w=1.;for(int i=0;i<${p.rays};i++){vec2 q=(u-uS)*vec2(uAs,1.);s+=step(.99999,texture2D(tD,u).r)*w*exp(-dot(q,q)*9.);w*=${(.985**(36/p.rays)).toFixed(4)};u+=d;}gl_FragColor=vec4(vec3(s/${p.rays}.),1.);}`),Xt=_t({tR:{value:Gt.texture},tA:{value:Vt.texture},tO:{value:Yt.texture},tC:{value:xe.texture},tD:{value:Vt.depthTexture},uZ:{value:new Ie},uR:{value:new Ot},uDay:ne.uDay,uSn:x.material.uniforms.uSn,uCloud:ne.uCloud,uRain:ne.uRain,uGold:ne.uGold,uDawn:ne.uDawn},"varying vec2 vUv;uniform vec2 uSn;uniform sampler2D tA,tO,tC,tD,tR;uniform vec4 uZ;uniform vec2 uR;uniform float uDay,uCloud,uRain,uGold,uDawn;void main(){vec3 a=texture2D(tA,vUv).rgb;a=min(a,vec3(24.));float o=0.;for(int x=-1;x<=2;x++)for(int y=-1;y<=2;y++)o+=texture2D(tO,vUv+(vec2(float(x),float(y))-.5)/uR).r;o/=16.;float l=max(a.r,max(a.g,a.b));a*=mix(mix(vec3(.10,.13,.14),vec3(.40,.29,.21),uDay)*1.4,vec3(1.),mix(o,1.,smoothstep(.6,1.6,l)));float zd=texture2D(tD,vUv).r;if(zd<.99999){float z=uZ.x*uZ.y/(uZ.y-zd*(uZ.y-uZ.x));float sr=length((vUv-uSn)*vec2(uR.x/uR.y,1.)),f=1.-exp(-max(z-uZ.z-.9,0.)*mix(.085,.072,uDay));vec3 hz=mix(vec3(.80,.90,.80),vec3(1.10,.97,.68),exp(-sr*sr*2.1));hz=mix(hz,mix(vec3(.90,.70,.56),vec3(1.20,.80,.42),exp(-sr*sr*2.1)),uGold*.85);hz=mix(hz,vec3(.98,.88,.82),uDawn*.7);hz=mix(hz,vec3(.80,.86,.84),clamp(uCloud*.3+uRain*.5,0.,1.));a=mix(a,mix(vec3(.018,.032,.038),hz,uDay),f*.9);}float rr=0.;for(int x=0;x<2;x++)for(int y=0;y<2;y++)rr+=texture2D(tR,vUv+(vec2(float(x),float(y))-.5)*3./uR).r;a+=mix(vec3(.10,.13,.17),vec3(1.,.80,.46),uDay)*rr*.25*mix(.5,.30,uDay)*(1.-.35*uCloud-.5*uRain)*(zd<.99999?1.:.0);vec4 c=vec4(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o2=vec2(float(x),float(y));c+=texture2D(tC,vUv+o2*1.5/uR)*(x==0?2.:1.)*(y==0?2.:1.);}c*=.0625;gl_FragColor=vec4(a*(1.-c.a)+c.rgb,1.);}"),qt=_t({tB:{value:be.texture},uE:{value:1.25},uG:{value:wt(1,1,1)},uDay:ne.uDay,uT:ne.uTime,tD:{value:Vt.depthTexture},uZ:Xt.u.uZ,uR:{value:new Ot}},`varying vec2 vUv;uniform sampler2D tB,tD;uniform vec4 uZ;uniform vec2 uR;
    float coc(vec2 u){float d=texture2D(tD,u).r;if(d>=.99999)return 0.;float z=uZ.x*uZ.y/(uZ.y-d*(uZ.y-uZ.x));return clamp(max((z-uZ.z-1.4)*.0042,(uZ.z-2.7-z)*.030)*uZ.w,0.,uZ.w*.085);}uniform float uE,uDay,uT;uniform vec3 uG;
    vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(b*v,0.,1.);}
    vec3 neu(vec3 c){float p=max(c.r,max(c.g,c.b));if(p<.82)return c;float d=.18,np=1.-d*d/(p+d-.82);c*=np/p;float g=1.-1./(.15*(p-np)+1.);return mix(c,vec3(np),g);}
    void main(){float k=coc(vUv);vec3 c=texture2D(tB,vUv).rgb;if(k>.35){float w=1.;float j=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<${p.blur};i++){float a=float(i)*2.399963+j,r=sqrt((float(i)+.5)/${p.blur}.)*k;vec2 u=vUv+vec2(cos(a),sin(a))*r/uR;float s=step(.3,coc(u));c+=texture2D(tB,u).rgb*s;w+=s;}c/=w;}c*=uE*uG;c=mix(aces(c*1.35),neu(c),uDay);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,mix(1.06,1.12,uDay));c=mix(c,c*c*(3.-2.*c),.16*(1.+uDay*.9));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor=vec4(c+(g-.5)/255.*1.5,1.);}`),Qt={open:1,openV:0},_e=Kr;function Ae(B,rt,at){h.W=B,h.H=rt,h.dpr=at,v.setPixelRatio(at),v.setSize(B,rt,!1);let nt=Math.round(B*at),Tt=Math.round(rt*at),vt=nt>>1,Ft=Tt>>1;Vt.setSize(nt,Tt),be.setSize(nt,Tt),Yt.setSize(vt,Ft),xe.setSize(vt,Ft),Gt.setSize(vt,Ft),Nt.u.uAs.value=B/rt,J.setSize(Math.max(4,nt*p.glow),Math.max(4,Tt*p.glow)),yt.u.uR.value.set(vt,Ft),Xt.u.uR.value.set(vt,Ft),qt.u.uR.value.set(nt,Tt),F.hut&&(F.hut.U.uPx.value=at*Ve(rt/900,.45,1.3)*10/(h.hh||10)),Pt.uPx.value=te.uPx.value=at*Ve(rt/900,.7,1.3),x.material.uniforms.uAsp.value=B/rt,Q?.material.uniforms.uRes.value.set(vt,Ft),A.aspect=B/rt;let $t=_e;_e=B/rt<1.3&&F.forest.past.length?Ax:Kr,Jt.x===$t[0]&&Jt.y===$t[1]&&([Jt.x,Jt.y,Jt.h]=_e)}let z={cx:.5,cy:.5,scale:1},Le=B=>{let rt=B-F.forest.main.fruits;return rt<0?-1:F.forest.past.findIndex(at=>(rt-=at.fruits)<0)},oe=B=>B==="tree"?h.item<F.forest.past.length?gd[h.item]:wx:B==="fruit"&&gd[Le(h.item)]||ul[B],Jt={x:Kr[0],y:Kr[1],h:Kr[2]};function mt(){let B=h.pitch,rt=0,at,nt,Tt;t!=="home"?(rt=z.tx||0,at=z.ty,nt=z.hh,Tt=(t==="post"?.1:.045)+B):(rt=Jt.x,at=Jt.y,nt=Jt.h/z.scale,Tt=.072+B),h.hh=nt;let vt=nt/2/Math.tan(A.fov*Math.PI/360);h.dist=vt-(t==="post"?.8:0),A.near=Math.max(.5,vt-9),A.far=vt+44,A.position.set(rt,at+Math.sin(Tt)*vt,Math.cos(Tt)*vt),A.lookAt(rt,at,0),A.setViewOffset(h.W,h.H,(.5-z.cx)*h.W,(.5-z.cy)*h.H,h.W,h.H),A.updateMatrixWorld(),ot.position.copy(jn),ot.quaternion.copy(A.quaternion);let Ft=t==="post"?.55:nt/10*.35+.65;x.material.uniforms.uC.value.set(z.cx,1-z.cy),x.material.uniforms.uZm.value.set(rt*.02-h.yaw*.35,.665*(1-Ft)+h.sky,Ft);{let xn=dt(jn);x.material.uniforms.uSn.value.set(xn.x/h.W,1-xn.y/h.H)}let $t=t!=="home"?[z.tx||0,z.ty,t==="post"?3.4:5.2]:[.4,1.2,7.6];M.position.set(Ji.x+$t[0],Ji.y+$t[1],Ji.z),M.target.position.set($t[0],$t[1],0);let fe=M.shadow.camera,Qe=$t[2];fe.right!==Qe&&(fe.left=fe.bottom=-Qe,fe.right=fe.top=Qe,fe.near=1,fe.far=26,fe.updateProjectionMatrix()),ne.uKeyV.value.copy(Ji).normalize().transformDirection(A.matrixWorldInverse),D.position.set(-5,at+4,-9),D.target.position.set(0,at,0),R.position.set(6,at+.2,6),R.target.position.set(0,at-1,0)}function ae(B){if(h.gone)return;B=Math.min(B,.05),h.t+=B,h.dt=B,ne.uTime.value=h.t,h.water+=B;let rt=at=>1-Math.exp(-B*at);{let nt=Qt.open-h.openT,Tt=-3.6*3.6*nt-2*3.6*.92*Qt.openV;Qt.openV+=Tt*B,Qt.open+=Qt.openV*B,Math.abs(nt)<1e-4&&Math.abs(Qt.openV)<1e-4&&(Qt.open=h.openT,Qt.openV=0)}if(h.day+=(h.dayT-h.day)*rt(4),Math.abs(h.dayT-h.day)<.002&&(h.day=h.dayT),h.lit){let at=h.lit,nt=h.litT,Tt=rt(2.2),vt=(Ft,$t)=>Math.abs($t-Ft)<.002?$t:Ft+($t-Ft)*Tt;for(let Ft of["gold","dawn","disc"])at[Ft]=vt(at[Ft],nt[Ft]);at.sun=at.sun.map((Ft,$t)=>vt(Ft,nt.sun[$t])),at.key=at.key.map((Ft,$t)=>vt(Ft,nt.key[$t]))}h.spin*=Math.exp(-B*2.4),h.drag||(h.yawT+=h.spin*B),h.yawT=Ve(h.yawT,-.34,.34),h.pitchT=Ve(h.pitchT,-.05,.16),h.yaw+=(h.yawT+h.px*.07-h.yaw)*rt(5),h.pitch+=(h.pitchT-h.py*.022-h.pitch)*rt(5),y.rotation.y=h.yaw+Math.sin(h.t*.1)*(t==="post"?.05:.025);{let at=h.focus&&oe(h.focus)||_e,nt=rt(h.enter?3.4:1.9);Jt.x+=(at[0]-Jt.x)*nt,Jt.y+=(at[1]-Jt.y)*nt,Jt.h+=(at[2]*(h.focus?1:1+.03*(1-Ve(Qt.open)))-Jt.h)*nt}{if(h.breeze>=0){let vt=h.breezeAt??(performance.now()-h.breeze0)/1e3;h.breeze=vt>2.3?-1:vt}let nt=Math.max(h.breeze,0),Tt=h.breeze>=0?$e(0,.18,nt)*(1-$e(1.5,2.1,nt)):0;ne.uSweep.value=Tt,ne.uSweepY.value=ve(6.6,-2.9,Ve(nt/1.55))}h.ex+=((z.ex??1)-h.ex)*rt(2.6),h.sky+=((z.sky??0)-h.sky)*rt(2.6),ne.uJade.value+=((z.jade??0)-ne.uJade.value)*rt(2.6),re(rt)}let Wt=B=>h.breeze<0?0:Math.exp(-(((h.breeze-pl[B]-.16)/.2)**2));function re(B){let rt=Ve(Qt.open,0,1.1);ne.uDay.value=h.day,ne.uOpen.value=rt;let at=0,nt=0;if(h.lit){let vt=h.lit,Ft=1-.33*ne.uCloud.value-.35*ne.uRain.value;at=vt.gold*Ft,nt=vt.dawn*Ft,ne.uDisc.value=vt.disc,jn.x=vt.sun[0],jn.y=vt.sun[1],ne.uSX.value=jn.x+1.65,Ji.fromArray(vt.key),G.copy(Ji).normalize()}ne.uGold.value=at,ne.uDawn.value=nt;{let vt=h.day,Ft=ne.uJade.value;qt.u.uG.value.set((1+vt*(.05*at+.03*nt))*(1-.42*Ft),1-vt*(.045*at+.025*nt),(1-vt*(.15*at+.06*nt))*(1+.16*Ft))}g.environment=T(h.day>.5?1:0),g.environmentIntensity=ve(.9,.62,h.day),O.intensity=ve(.3,.62,h.day),M.intensity=ve(1.5,3.3,h.day),M.color.copy(ms.night).lerp(ms.day,h.day).lerp(ms.gold,at*h.day).lerp(ms.dawn,nt*h.day*.8),M.intensity*=1+.12*at*h.day,D.intensity=ve(.9,1.7,h.day),R.intensity=ve(.25,.85,h.day),qt.u.uE.value=ve(1.25,1,h.day)*h.ex,J.strength=ve(.3,.2,h.day),J.threshold=ve(.9,1.15,h.day);{let vt=ne.uCloud,Ft=ne.uRain,$t=B(1.5);vt.value+=((h.wx==="sun"?0:1)-vt.value)*$t,Ft.value+=((h.wx==="rain"?1:0)-Ft.value)*$t,M.intensity*=1-.24*vt.value-.36*Ft.value,D.intensity*=1-.3*vt.value-.3*Ft.value,O.intensity*=1+.35*vt.value+.2*Ft.value}dl.forEach((vt,Ft)=>{let $t=U[vt];$t.k+=(Math.max(vt===h.active?1:0,vt===h.hover?.6:0)-$t.k)*B(3.2),$t.h+=((vt===h.hover?1:0)-$t.h)*B(12),ne.uK.value[Ft]=$t.k,ne.uV.value[Ft]=$t.k+$t.h*.95+Wt(vt)*1.1});{let vt=ne.uTree.value,Ft=F.forest.past.length;for(let $t=0;$t<4;$t++){let fe=$t<3?$t:Ft,Qe=h.active==="tree"&&h.item===fe||h.hover==="tree"&&(h.hoverItem===null||h.hoverItem===fe)||h.breeze>=0;vt[$t]+=((Qe?1:0)-vt[$t])*B(8)}}{let vt=ne.uHome,Ft=ne.uDoor,$t=ne.uLamp,fe=B(4.5);vt.value+=((h.home||h.enter?1:0)-vt.value)*fe,Ft.value+=((h.enter?1:h.home?.36:.1*h.near)-Ft.value)*B(h.enter?3.4:4.5);let Qe=F.hut?Math.max(ve(1,.36,$e(.2,.8,h.day)),at*.72,.5*ne.uCloud.value,.62*ne.uRain.value)*(1+.2*Math.sin(h.t*1.25)):0;$t.value+=(Qe+vt.value*.85+h.near*.28+Wt("hut")*.7+(h.invite?.34*(.5-.5*Math.cos(h.t*1.5)):0)+(h.day<.5?.04*Math.sin(h.t*2.3)*Math.sin(h.t*.7):0)-$t.value)*fe}let Tt=(h.water-1.1)/4.6;ne.uWaveA.value=Tt>0&&Tt<1?Math.min(1,Tt*8,(1-Tt)*6):0,ne.uWave.value=ve(6.6,-4,Ve(Tt)),F.tick(h.t,h.dt),Pt.uTop.value=6.6,tt.visible=ne.uRain.value>.01}let I=0;v.shadowMap.autoUpdate=!1;function S(){if(!(h.lost||h.gone)){if(h.later&&++q>2){let B=h.later;h.later=null,setTimeout(B,30)}if(Q&&(ne.uMist.value=a?1:Math.min(1,ne.uMist.value+(h.dt||.016)*1.2)),v.shadowMap.needsUpdate=a||I++%2===0,mt(),g.updateMatrixWorld(),v.setRenderTarget(Vt),v.clear(),v.render(g,A),yt.u.uI.value.copy(A.projectionMatrixInverse),yt.u.uP.value.set(1/(2*Math.tan(A.fov*Math.PI/360)),h.H/h.W,0,0),v.setRenderTarget(Yt),yt.q.render(v),v.setRenderTarget(xe),v.setClearColor(0,0),v.clear(),Q){let B=Q,rt=B.material.uniforms;rt.tDepth.value=Vt.depthTexture,rt.uInv.value.copy(B.matrixWorld).invert(),rt.uCam.value.copy(A.position).applyMatrix4(rt.uInv.value),rt.uIVP.value.multiplyMatrices(A.matrixWorld,A.projectionMatrixInverse),A.layers.set(1);let at=g.environment;v.autoClear=!1,v.render(g,A),v.autoClear=!0,g.environment=at,A.layers.set(0)}{let B=dt(jn);Nt.u.uS.value.set(B.x/h.W,1-B.y/h.H),v.setRenderTarget(Gt),Nt.q.render(v)}Xt.u.uZ.value.set(A.near,A.far,h.dist,h.H*h.dpr/h.hh),v.setRenderTarget(be),Xt.q.render(v),J.render(v,null,be,0,!1),v.setRenderTarget(null),qt.q.render(v)}}let V=wt(0,0,0),dt=B=>(V.copy(B).project(A),{x:(V.x*.5+.5)*h.W,y:(-V.y*.5+.5)*h.H}),lt=wt(0,0,0),bt=B=>B.isVector3?dt(lt.copy(B).applyMatrix4(y.matrixWorld)):dt(B.getWorldPosition(lt)),Rt=wt(3.05,4.9,.6),j=pd(F.forest.clouds),st=(B,rt=0)=>{if(B==="sun")return rt?null:dt(jn);if(B==="rain")return rt?null:bt(Rt);let at=(B==="cloud"?j:F.spots[B])?.[rt];return at?bt(at):null};function Et(B,rt){let at=h.H/h.hh,nt=(Kt,he)=>{let Re=bt(Kt);return Math.hypot(Re.x-B,Re.y-rt)<he},Tt=wt(0,0,0),vt=(Kt,he)=>{let Re=dt(Tt.set(Kt[0],Kt[1],Kt[2]).applyMatrix4(y.matrixWorld));return Math.hypot(Re.x-B,Re.y-rt)<he*at};for(let Kt of["fruit","leaf","gem"])for(let he=0;he<F.spots[Kt].length;he++)if(nt(F.spots[Kt][he],Math.max(18,(Kt==="gem"?.3:.2)*at)))return{el:Kt,i:he};for(let Kt=0;Kt<4;Kt++)if(nt(F.spots.flower[Kt],20))return{el:"flower",i:Kt};for(let Kt=0;Kt<j.length;Kt++)if(nt(j[Kt],26))return{el:"cloud",i:Kt};if(nt(Rt,24))return{el:"rain"};if(Math.hypot(dt(jn).x-B,dt(jn).y-rt)<.62*at)return{el:"sun"};let Ft=Kt=>{let he=wt(B/h.W*2-1,1-rt/h.H*2,.5).unproject(A).sub(A.position),Re=(Kt-A.position.z)/he.z;return he.multiplyScalar(Re).add(A.position).applyAxisAngle(wt(0,1,0),-y.rotation.y)},$t=Ft(1.3),fe=Ft(.3);if($t.y<Jn($t.x)-.06)return F.hit.stones.some(Kt=>vt(Kt,Kt[3]*.85))?{el:"stone"}:F.hit.roots.some(Kt=>vt(Kt,Kt[3]*1.2))?{el:"root"}:{el:"soil"};if(F.hit.stones.some(Kt=>vt(Kt,Kt[3]*.7)))return{el:"stone"};if(Math.abs(fe.x)<.42&&fe.y<2.25)return{el:fe.y<.05?"root":"trunk"};if($t.y<Jn($t.x)+.62){let Kt=0,he=9;return F.spots.flower.forEach((Re,Sn)=>{let un=Math.abs(Re.x-$t.x);un<he&&(he=un,Kt=Sn)}),{el:"flower",i:Kt}}if(F.hit.limbs.some(Kt=>vt(Kt,Kt[3])))return{el:"branch"};if(F.hit.BL.some(Kt=>Math.hypot(fe.x-Kt[0],(fe.y-Kt[1])/.8)<Kt[3]*1.08))return{el:"leaf"};for(let[Kt,he]of F.hit.kin.entries()){let Re=Ft(he.z);if(Math.hypot((Re.x-he.cx)/he.rx,(Re.y-he.cy)/he.ry)<1||Math.abs(Re.x-he.x)<.14&&Re.y<he.cy)return{el:"tree",i:Kt}}let Qe=Kt=>{let he=-1,Re=Kt*at;return j.forEach((Sn,un)=>{let vn=bt(Sn),Ci=Math.hypot(vn.x-B,(vn.y-rt)*1.9);Ci<Re&&(Re=Ci,he=un)}),he<0?null:{el:"cloud",i:he}},xn=Qe(.95);if(xn)return xn;for(let[Kt,he,Re,Sn,un]of F.hit.mates){let vn=Ft(Re);if(Math.hypot((vn.x-Kt)/Sn,(vn.y-he)/un)<1||Math.abs(vn.x-Kt)<.2&&vn.y<he)return{el:"branch"}}return rt>h.H*.3?null:h.wx==="rain"?{el:"rain"}:Qe(99)}let kt=B=>{let rt=B.map(bt),at=rt.map(Ft=>Ft.x),nt=rt.map(Ft=>Ft.y),Tt=Math.min(...at),vt=Math.min(...nt);return{x:Tt,y:vt,w:Math.max(...at)-Tt,h:Math.max(...nt)-vt}},N=F.hut&&{house:()=>kt(F.hut.house),look(B){let rt=ul[B];B==="door"&&([rt[0],rt[1]]=[F.hut.door.x,F.hut.door.y+.06]),[Jt.x,Jt.y,Jt.h]=rt}};N&&(ul.door[0]=F.hut.door.x,ul.door[1]=F.hut.door.y+.06);let it=async()=>{if(a||!v.getContext().getExtension("KHR_parallel_shader_compile"))return;mt(),g.updateMatrixWorld(),v.setRenderTarget(Vt);let B=v.compileAsync(g,A);v.setRenderTarget(null),await B},ft=!1,xt=()=>{if(!ft){if(ft=!0,o)return X();h.later=X}};t!=="post"&&await xt();let Ct=(B=240)=>{for(let rt=0;rt<B;rt++)ae(1/30)},Lt=(B,rt)=>{h.litT=B,h.dayT=B.day,(rt||!h.lit)&&(h.lit={...B,sun:[...B.sun],key:[...B.key]},h.day=B.day)};return{warm:it,dispose:()=>{if(!h.gone){h.gone=!0,i.removeEventListener("webglcontextlost",d),g.traverse(B=>{B.geometry?.dispose();for(let rt of[B.material,B.customDepthMaterial].flat())if(rt){for(let at of Object.values(rt.uniforms??{}))at.value?.isTexture&&at.value.dispose();rt.dispose()}B.dispose?.()}),F.atlas.dispose();for(let B of[Vt,Yt,be,xe,Gt,J,w,...C])B?.dispose();for(let B of[yt,Nt,Xt,qt])B.q.material.dispose(),B.q.dispose();v.dispose(),h.lost||v.forceContextLoss()}},forest:F.forest,mode:t,light:Lt,clouds:xt,breeze(){h.breeze=0,h.breeze0=performance.now()},S:h,L:U,sp:Qt,cam:A,view:z,size:Ae,step:ae,render:S,project:dt,pick:Et,settle:Ct,renderer:v,rig:y,scene:g,shared:ne,buds:F.buds,count:F.count,spot:st,cur:Jt,hut:N,wave(){h.water=0},world:B=>dt(B.getWorldPosition(wt(0,0,0)))}}export{pl as BREEZE,fl as ORDER,dl as SLOT,Kc as VIEWS,Cx as createStage,rx as leaves};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
