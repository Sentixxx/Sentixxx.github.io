import{a as wl,b as Tl,c as El,d as hu}from"/assets/app/chunk-JPDGL2FU.js";import{a as We,b as pi,c as du,d as Je,e as Ae,f as fs,g as Ln,h as an,i as Ds}from"/assets/app/chunk-LI4SUSOQ.js";var Xu=0,lc=1,qu=2;var bs=1,$u=2,rr=3,es=0,mn=1,un=2,ws=0,ar=1,Kr=2,cc=3,uc=4,ii=5;var Ts=100,Yu=101,Zu=102,Ju=103,Ku=104,Qu=200,si=201,ju=202,th=203,hc=204,$n=205,eh=206,nh=207,ih=208,sh=209,rh=210,ah=211,oh=212,lh=213,ch=214,Xa=0,qa=1,$a=2,Ys=3,Ya=4,Za=5,Ja=6,Ka=7,dc=0,uh=1,hh=2,Yn=0,fc=1,pc=2,mc=3,gc=4,xc=5,vc=6,_c=7;var yc=300,zi=301,ns=302,Qr=303,jr=304,Zs=1e3,xi=1001,Qa=1002,on=1003,So=1004;var Mc=1005;var pn=1006,dh=1007;var ki=1008;var _n=1009,Sc=1010,bc=1011,or=1012,bo=1013,Hn=1014,Pn=1015,Sn=1016,wo=1017,To=1018,Es=1020,wc=35902,Tc=35899,Ec=1021,Ac=1022,ri=1023,_i=1026,Ti=1027,lr=1028,Eo=1029,Ei=1030,Ao=1031;var Ro=1033,ta=33776,ea=33777,na=33778,ia=33779,Co=35840,Po=35841,Io=35842,Do=35843,Lo=36196,Fo=37492,No=37496,Uo=37488,Bo=37489,sa=37490,Oo=37491,zo=37808,ko=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,qo=37815,$o=37816,Yo=37817,Zo=37818,Jo=37819,Ko=37820,Qo=37821,jo=36492,tl=36494,el=36495,nl=36283,il=36284,ra=36285,sl=36286;var Pr=2300,ja=2301,Va=2302,tc=2303,ec=2400,nc=2401,ic=2402;var fh=3200;var rl=0,ph=1,ai="",On="srgb",Ir="srgb-linear",Dr="linear",Xe="srgb";var Wa=7680;var mh=519,gh=512,xh=513,vh=514,Rc=515,_h=516,yh=517,Cc=518,Pc=519,Mh=35044;var Ic="300 es",Xn=2e3,Js=2001;function Od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(zd.Float16Array=Float16Array);function kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sh(){let i=Lr("canvas");return i.style.display="block",i}var fu={},Ks=null;function Dc(...i){let t="THREE."+i.shift();Ks?Ks("log",t,...i):console.log(t,...i)}function bh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function _e(...i){i=bh(i);let t="THREE."+i.shift();if(Ks)Ks("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ve(...i){i=bh(i);let t="THREE."+i.shift();if(Ks)Ks("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vi(...i){let t=i.join(" ");t in fu||(fu[t]=!0,_e(...i))}function wh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Th={[Xa]:Xa,[$a]:Ja,[Ya]:Ya,[Ys]:Za,[qa]:qa,[Ja]:$a,[Ka]:Ka,[Za]:Ys},yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Al=Math.PI/180,to=180/Math.PI;function aa(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[t&255]+bn[t>>8&255]+"-"+bn[t>>16&15|64]+bn[t>>24&255]+"-"+bn[e&63|128]+bn[e>>8&255]+"-"+bn[e>>16&255]+bn[e>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function Fe(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Rl(i,t,e){return(1-e)*i+e*t}function al(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Lc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Vd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Lc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Vt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],d=n[s+1],h=n[s+2],p=n[s+3],f=r[a+0],m=r[a+1],c=r[a+2],v=r[a+3];if(p!==v||l!==f||d!==m||h!==c){let u=l*f+d*m+h*c+p*v;u<0&&(f=-f,m=-m,c=-c,v=-v,u=-u);let g=1-o;if(u<.9995){let _=Math.acos(u),E=Math.sin(_);g=Math.sin(g*_)/E,o=Math.sin(o*_)/E,l=l*g+f*o,d=d*g+m*o,h=h*g+c*o,p=p*g+v*o}else{l=l*g+f*o,d=d*g+m*o,h=h*g+c*o,p=p*g+v*o;let _=1/Math.sqrt(l*l+d*d+h*h+p*p);l*=_,d*=_,h*=_,p*=_}}t[e]=l,t[e+1]=d,t[e+2]=h,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],d=n[s+2],h=n[s+3],p=r[a],f=r[a+1],m=r[a+2],c=r[a+3];return t[e]=o*c+h*p+l*m-d*f,t[e+1]=l*c+h*f+d*p-o*m,t[e+2]=d*c+h*m+o*f-l*p,t[e+3]=h*c-o*p-l*f-d*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,d=o(n/2),h=o(s/2),p=o(r/2),f=l(n/2),m=l(s/2),c=l(r/2);switch(a){case"XYZ":this._x=f*h*p+d*m*c,this._y=d*m*p-f*h*c,this._z=d*h*c+f*m*p,this._w=d*h*p-f*m*c;break;case"YXZ":this._x=f*h*p+d*m*c,this._y=d*m*p-f*h*c,this._z=d*h*c-f*m*p,this._w=d*h*p+f*m*c;break;case"ZXY":this._x=f*h*p-d*m*c,this._y=d*m*p+f*h*c,this._z=d*h*c+f*m*p,this._w=d*h*p-f*m*c;break;case"ZYX":this._x=f*h*p-d*m*c,this._y=d*m*p+f*h*c,this._z=d*h*c-f*m*p,this._w=d*h*p+f*m*c;break;case"YZX":this._x=f*h*p+d*m*c,this._y=d*m*p+f*h*c,this._z=d*h*c-f*m*p,this._w=d*h*p-f*m*c;break;case"XZY":this._x=f*h*p-d*m*c,this._y=d*m*p-f*h*c,this._z=d*h*c+f*m*p,this._w=d*h*p+f*m*c;break;default:_e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],d=e[2],h=e[6],p=e[10],f=n+o+p;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-l)*m,this._y=(r-d)*m,this._z=(a-s)*m}else if(n>o&&n>p){let m=2*Math.sqrt(1+n-o-p);this._w=(h-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+d)/m}else if(o>p){let m=2*Math.sqrt(1+o-n-p);this._w=(r-d)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+h)/m}else{let m=2*Math.sqrt(1+p-n-o);this._w=(a-s)/m,this._x=(r+d)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,d=e._z,h=e._w;return this._x=n*h+a*o+s*d-r*l,this._y=s*h+a*l+r*o-n*d,this._z=r*h+a*d+n*l-s*o,this._w=a*h-n*o-s*l-r*d,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let d=Math.acos(o),h=Math.sin(d);l=Math.sin(l*d)/h,e=Math.sin(e*d)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,d=2*(a*s-o*n),h=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*d+a*p-o*h,this.y=n+l*h+o*d-r*p,this.z=s+l*p+r*h-a*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Cl=new G,pu=new qn,we=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,d){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,d)}set(t,e,n,s,r,a,o,l,d){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],d=n[1],h=n[4],p=n[7],f=n[2],m=n[5],c=n[8],v=s[0],u=s[3],g=s[6],_=s[1],E=s[4],w=s[7],C=s[2],T=s[5],x=s[8];return r[0]=a*v+o*_+l*C,r[3]=a*u+o*E+l*T,r[6]=a*g+o*w+l*x,r[1]=d*v+h*_+p*C,r[4]=d*u+h*E+p*T,r[7]=d*g+h*w+p*x,r[2]=f*v+m*_+c*C,r[5]=f*u+m*E+c*T,r[8]=f*g+m*w+c*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],h=t[8];return e*a*h-e*o*d-n*r*h+n*o*l+s*r*d-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],h=t[8],p=h*a-o*d,f=o*l-h*r,m=d*r-a*l,c=e*p+n*f+s*m;if(c===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/c;return t[0]=p*v,t[1]=(s*d-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(n*l-d*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),d=Math.sin(r);return this.set(n*l,n*d,-n*(l*a+d*o)+a+t,-s*d,s*l,-s*(-d*a+l*o)+o+e,0,0,1),this}scale(t,e){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Pl.makeScale(t,e)),this}rotate(t){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Pl.makeRotation(-t)),this}translate(t,e){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Pl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pl=new we,mu=new we().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new we().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wd(){let i={enabled:!0,workingColorSpace:Ir,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Xe&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Xe&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ir]:{primaries:t,whitePoint:n,transfer:Dr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:On},outputColorSpaceConfig:{drawingBufferColorSpace:On}},[On]:{primaries:t,whitePoint:n,transfer:Xe,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:On}}}),i}var Oe=Wd();function Ui(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ls,eo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ls===void 0&&(Ls=Lr("canvas")),Ls.width=t.width,Ls.height=t.height;let s=Ls.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ls}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ui(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ui(e[n]/255)*255):e[n]=Ui(e[n]);return{data:e,width:t.width,height:t.height}}else return _e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xd=0,Qs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=aa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Il(s[a].image)):r.push(Il(s[a]))}else r=Il(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Il(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?eo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(_e("Texture: Unable to serialize Texture."),{})}var qd=0,Dl=new G,Tn=class i extends yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xi,s=xi,r=pn,a=ki,o=ri,l=_n,d=i.DEFAULT_ANISOTROPY,h=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=aa(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=d,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Dl).x}get height(){return this.source.getSize(Dl).y}get depth(){return this.source.getSize(Dl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){_e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case xi:t.x=t.x<0?0:1;break;case Qa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case xi:t.y=t.y<0?0:1;break;case Qa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Tn.DEFAULT_IMAGE=null;Tn.DEFAULT_MAPPING=yc;Tn.DEFAULT_ANISOTROPY=1;var qe=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Fe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,d=l[0],h=l[4],p=l[8],f=l[1],m=l[5],c=l[9],v=l[2],u=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(p-v)<.01&&Math.abs(c-u)<.01){if(Math.abs(h+f)<.1&&Math.abs(p+v)<.1&&Math.abs(c+u)<.1&&Math.abs(d+m+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(d+1)/2,w=(m+1)/2,C=(g+1)/2,T=(h+f)/4,x=(p+v)/4,M=(c+u)/4;return E>w&&E>C?E<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(E),s=T/n,r=x/n):w>C?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=T/s,r=M/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((u-c)*(u-c)+(p-v)*(p-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(u-c)/_,this.y=(p-v)/_,this.z=(f-h)/_,this.w=Math.acos((d+m+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Fe(this.x,t.x,e.x),this.y=Fe(this.y,t.y,e.y),this.z=Fe(this.z,t.z,e.z),this.w=Fe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Fe(this.x,t,e),this.y=Fe(this.y,t,e),this.z=Fe(this.z,t,e),this.w=Fe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Fe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},no=class extends yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Tn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Qs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends no{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fr=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $i=class extends Tn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=on,this.minFilter=on,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Be=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,d,h,p,f,m,c,v,u){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,d,h,p,f,m,c,v,u)}set(t,e,n,s,r,a,o,l,d,h,p,f,m,c,v,u){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=d,g[6]=h,g[10]=p,g[14]=f,g[3]=m,g[7]=c,g[11]=v,g[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),a=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),d=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let f=a*h,m=a*p,c=o*h,v=o*p;e[0]=l*h,e[4]=-l*p,e[8]=d,e[1]=m+c*d,e[5]=f-v*d,e[9]=-o*l,e[2]=v-f*d,e[6]=c+m*d,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,m=l*p,c=d*h,v=d*p;e[0]=f+v*o,e[4]=c*o-m,e[8]=a*d,e[1]=a*p,e[5]=a*h,e[9]=-o,e[2]=m*o-c,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,m=l*p,c=d*h,v=d*p;e[0]=f-v*o,e[4]=-a*p,e[8]=c+m*o,e[1]=m+c*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*d,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,m=a*p,c=o*h,v=o*p;e[0]=l*h,e[4]=c*d-m,e[8]=f*d+v,e[1]=l*p,e[5]=v*d+f,e[9]=m*d-c,e[2]=-d,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,m=a*d,c=o*l,v=o*d;e[0]=l*h,e[4]=v-f*p,e[8]=c*p+m,e[1]=p,e[5]=a*h,e[9]=-o*h,e[2]=-d*h,e[6]=m*p+c,e[10]=f-v*p}else if(t.order==="XZY"){let f=a*l,m=a*d,c=o*l,v=o*d;e[0]=l*h,e[4]=-p,e[8]=d*h,e[1]=f*p+v,e[5]=a*h,e[9]=m*p-c,e[2]=c*p-m,e[6]=o*h,e[10]=v*p+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($d,t,Yd)}lookAt(t,e,n){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Vi.crossVectors(n,Un),Vi.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Vi.crossVectors(n,Un)),Vi.normalize(),ma.crossVectors(Un,Vi),s[0]=Vi.x,s[4]=ma.x,s[8]=Un.x,s[1]=Vi.y,s[5]=ma.y,s[9]=Un.y,s[2]=Vi.z,s[6]=ma.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],d=n[12],h=n[1],p=n[5],f=n[9],m=n[13],c=n[2],v=n[6],u=n[10],g=n[14],_=n[3],E=n[7],w=n[11],C=n[15],T=s[0],x=s[4],M=s[8],I=s[12],R=s[1],O=s[5],F=s[9],U=s[13],V=s[2],$=s[6],K=s[10],q=s[14],st=s[3],Y=s[7],ot=s[11],At=s[15];return r[0]=a*T+o*R+l*V+d*st,r[4]=a*x+o*O+l*$+d*Y,r[8]=a*M+o*F+l*K+d*ot,r[12]=a*I+o*U+l*q+d*At,r[1]=h*T+p*R+f*V+m*st,r[5]=h*x+p*O+f*$+m*Y,r[9]=h*M+p*F+f*K+m*ot,r[13]=h*I+p*U+f*q+m*At,r[2]=c*T+v*R+u*V+g*st,r[6]=c*x+v*O+u*$+g*Y,r[10]=c*M+v*F+u*K+g*ot,r[14]=c*I+v*U+u*q+g*At,r[3]=_*T+E*R+w*V+C*st,r[7]=_*x+E*O+w*$+C*Y,r[11]=_*M+E*F+w*K+C*ot,r[15]=_*I+E*U+w*q+C*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],d=t[13],h=t[2],p=t[6],f=t[10],m=t[14],c=t[3],v=t[7],u=t[11],g=t[15],_=l*m-d*f,E=o*m-d*p,w=o*f-l*p,C=a*m-d*h,T=a*f-l*h,x=a*p-o*h;return e*(v*_-u*E+g*w)-n*(c*_-u*C+g*T)+s*(c*E-v*C+g*x)-r*(c*w-v*T+u*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],d=t[6],h=t[10];return e*(a*h-o*d)-n*(r*h-o*l)+s*(r*d-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],d=t[7],h=t[8],p=t[9],f=t[10],m=t[11],c=t[12],v=t[13],u=t[14],g=t[15],_=e*o-n*a,E=e*l-s*a,w=e*d-r*a,C=n*l-s*o,T=n*d-r*o,x=s*d-r*l,M=h*v-p*c,I=h*u-f*c,R=h*g-m*c,O=p*u-f*v,F=p*g-m*v,U=f*g-m*u,V=_*U-E*F+w*O+C*R-T*I+x*M;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let $=1/V;return t[0]=(o*U-l*F+d*O)*$,t[1]=(s*F-n*U-r*O)*$,t[2]=(v*x-u*T+g*C)*$,t[3]=(f*T-p*x-m*C)*$,t[4]=(l*R-a*U-d*I)*$,t[5]=(e*U-s*R+r*I)*$,t[6]=(u*w-c*x-g*E)*$,t[7]=(h*x-f*w+m*E)*$,t[8]=(a*F-o*R+d*M)*$,t[9]=(n*R-e*F-r*M)*$,t[10]=(c*T-v*w+g*_)*$,t[11]=(p*w-h*T-m*_)*$,t[12]=(o*I-a*O-l*M)*$,t[13]=(e*O-n*I+s*M)*$,t[14]=(v*E-c*C-u*_)*$,t[15]=(h*C-p*E+f*_)*$,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,d=r*a,h=r*o;return this.set(d*a+n,d*o-s*l,d*l+s*o,0,d*o+s*l,h*o+n,h*l-s*a,0,d*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,d=r+r,h=a+a,p=o+o,f=r*d,m=r*h,c=r*p,v=a*h,u=a*p,g=o*p,_=l*d,E=l*h,w=l*p,C=n.x,T=n.y,x=n.z;return s[0]=(1-(v+g))*C,s[1]=(m+w)*C,s[2]=(c-E)*C,s[3]=0,s[4]=(m-w)*T,s[5]=(1-(f+g))*T,s[6]=(u+_)*T,s[7]=0,s[8]=(c+E)*x,s[9]=(u-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Fs.set(s[0],s[1],s[2]).length(),o=Fs.set(s[4],s[5],s[6]).length(),l=Fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let d=1/a,h=1/o,p=1/l;return Kn.elements[0]*=d,Kn.elements[1]*=d,Kn.elements[2]*=d,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=p,Kn.elements[9]*=p,Kn.elements[10]*=p,e.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Xn,l=!1){let d=this.elements,h=2*r/(e-t),p=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),c,v;if(l)c=r/(a-r),v=a*r/(a-r);else if(o===Xn)c=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Js)c=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return d[0]=h,d[4]=0,d[8]=f,d[12]=0,d[1]=0,d[5]=p,d[9]=m,d[13]=0,d[2]=0,d[6]=0,d[10]=c,d[14]=v,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Xn,l=!1){let d=this.elements,h=2/(e-t),p=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),c,v;if(l)c=1/(a-r),v=a/(a-r);else if(o===Xn)c=-2/(a-r),v=-(a+r)/(a-r);else if(o===Js)c=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return d[0]=h,d[4]=0,d[8]=0,d[12]=f,d[1]=0,d[5]=p,d[9]=0,d[13]=m,d[2]=0,d[6]=0,d[10]=c,d[14]=v,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fs=new G,Kn=new Be,$d=new G(0,0,0),Yd=new G(1,1,1),Vi=new G,ma=new G,Un=new G,xu=new Be,vu=new qn,zn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],d=s[5],h=s[9],p=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Fe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,d)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-p,m),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Fe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(Fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Fe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:_e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zd=0,_u=new G,Ns=new qn,Ii=new Be,ga=new G,wr=new G,Jd=new G,Kd=new qn,yu=new G(1,0,0),Mu=new G(0,1,0),Su=new G(0,0,1),bu={type:"added"},Qd={type:"removed"},Us={type:"childadded",child:null},Ll={type:"childremoved",child:null},Fl=!0,Nl=!0,Mn=class i extends yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zd++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new zn,n=new qn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new we}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=Fl,this.matrixWorldAutoUpdate=Nl,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ga.copy(t):ga.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),wr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ii.lookAt(wr,ga,this.up):Ii.lookAt(ga,wr,this.up),this.quaternion.setFromRotationMatrix(Ii),s&&(Ii.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ii),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ve("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),Us.child=t,this.dispatchEvent(Us),Us.child=null):ve("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qd),Ll.child=t,this.dispatchEvent(Ll),Ll.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),Us.child=t,this.dispatchEvent(Us),Us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,t,Jd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wr,Kd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let d=0,h=l.length;d<h;d++){let p=l[d];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,d=this.material.length;l<d;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),d=a(t.textures),h=a(t.images),p=a(t.shapes),f=a(t.skeletons),m=a(t.animations),c=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),d.length>0&&(n.textures=d),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),c.length>0&&(n.nodes=c)}return n.object=s,n;function a(o){let l=[];for(let d in o){let h=o[d];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Fl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Nl=t}};Mn.DEFAULT_UP=new G(0,1,0);var vn=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},jd={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,d=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(d&&t.hand){a=!0;for(let v of t.hand.values()){let u=e.getJointPose(v,n),g=this._getHandJoint(d,v);u!==null&&(g.matrix.fromArray(u.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=u.radius),g.visible=u!==null}let h=d.joints["index-finger-tip"],p=d.joints["thumb-tip"],f=h.position.distanceTo(p.position),m=.02,c=.005;d.inputState.pinching&&f>m+c?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&f<=m-c&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(jd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new vn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qn={h:0,s:0,l:0},ps={h:0,s:0,l:0};function Ul(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=On){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=Hd(t,1),e=Fe(e,0,1),n=Fe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ul(a,r,t+1/3),this.g=Ul(a,r,t),this.b=Ul(a,r,t-1/3)}return Oe.colorSpaceToWorking(this,s),this}setStyle(t,e=On){function n(r){r!==void 0&&parseFloat(r)<1&&_e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:_e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);_e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=On){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):_e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=On){return Oe.workingToColorSpace(wn.copy(this),t),Math.round(Fe(wn.r*255,0,255))*65536+Math.round(Fe(wn.g*255,0,255))*256+Math.round(Fe(wn.b*255,0,255))}getHexString(t=On){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.workingToColorSpace(wn.copy(this),e);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,d,h=(o+a)/2;if(o===a)l=0,d=0;else{let p=a-o;switch(d=h<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=d,t.l=h,t}getRGB(t,e=Oe.workingColorSpace){return Oe.workingToColorSpace(wn.copy(this),e),t.r=wn.r,t.g=wn.g,t.b=wn.b,t}getStyle(t=On){Oe.workingToColorSpace(wn.copy(this),t);let e=wn.r,n=wn.g,s=wn.b;return t!==On?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Qn),this.setHSL(Qn.h+t,Qn.s+e,Qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Qn),t.getHSL(ps),Qn.s===0&&(Qn.h=ps.h),ps.s===0&&(ps.h=Qn.h);let n=Rl(Qn.h,ps.h,e),s=Rl(Qn.s,ps.s,e),r=Rl(Qn.l,ps.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new Se;Se.NAMES=Eh;var tr=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new G,Di=new G,Bl=new G,Li=new G,Bs=new G,Os=new G,wu=new G,Ol=new G,zl=new G,kl=new G,Hl=new qe,Gl=new qe,Vl=new qe,Ur=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),Di.subVectors(n,e),Bl.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(Di),l=jn.dot(Bl),d=Di.dot(Di),h=Di.dot(Bl),p=a*d-o*o;if(p===0)return r.set(0,0,0),null;let f=1/p,m=(d*l-o*h)*f,c=(a*h-o*l)*f;return r.set(1-m-c,c,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Li.x),l.addScaledVector(a,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hl.setScalar(0),Gl.setScalar(0),Vl.setScalar(0),Hl.fromBufferAttribute(t,e),Gl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hl,r.x),a.addScaledVector(Gl,r.y),a.addScaledVector(Vl,r.z),a}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),Di.subVectors(t,e),jn.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),jn.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,n),Os.subVectors(r,n),Ol.subVectors(t,n);let l=Bs.dot(Ol),d=Os.dot(Ol);if(l<=0&&d<=0)return e.copy(n);zl.subVectors(t,s);let h=Bs.dot(zl),p=Os.dot(zl);if(h>=0&&p<=h)return e.copy(s);let f=l*p-h*d;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Bs,a);kl.subVectors(t,r);let m=Bs.dot(kl),c=Os.dot(kl);if(c>=0&&m<=c)return e.copy(r);let v=m*d-l*c;if(v<=0&&d>=0&&c<=0)return o=d/(d-c),e.copy(n).addScaledVector(Os,o);let u=h*c-m*p;if(u<=0&&p-h>=0&&m-c>=0)return wu.subVectors(r,s),o=(p-h)/(p-h+(m-c)),e.copy(s).addScaledVector(wu,o);let g=1/(u+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Bs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mi=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Tr),va.subVectors(this.max,Tr),zs.subVectors(t.a,Tr),ks.subVectors(t.b,Tr),Hs.subVectors(t.c,Tr),!Wl(tf,zs,ks,Hs,va)))return!1;Wi.subVectors(ks,zs),Xi.subVectors(Hs,ks),ms.subVectors(zs,Hs);let e=[0,-Wi.z,Wi.y,0,-Xi.z,Xi.y,0,-ms.z,ms.y,Wi.z,0,-Wi.x,Xi.z,0,-Xi.x,ms.z,0,-ms.x,-Wi.y,Wi.x,0,-Xi.y,Xi.x,0,-ms.y,ms.x,0];return Wl(e,zs,ks,Hs,va)?(_a.crossVectors(Wi,Xi),e=[_a.x,_a.y,_a.z],Wl(e,zs,ks,Hs,va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new G,new G,new G,new G,new G,new G,new G,new G],ti=new G,xa=new Mi,zs=new G,ks=new G,Hs=new G,Wi=new G,Xi=new G,ms=new G,Tr=new G,va=new G,_a=new G,gs=new G,tf=[1,0,0,0,1,0,0,0,1];function Wl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=t.dot(gs),d=e.dot(gs),h=n.dot(gs);if(Math.max(-Math.max(l,d,h),Math.min(l,d,h))>o)return!1}return!0}var hn=new G,ya=new Vt,ef=0,dn=class extends yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Mh,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?Lc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ya.fromBufferAttribute(this,e),ya.applyMatrix3(t),this.setXY(e,ya.x,ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix3(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyMatrix4(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.applyNormalMatrix(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hn.fromBufferAttribute(this,e),hn.transformDirection(t),this.setXYZ(e,hn.x,hn.y,hn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Vd(t,this.array)}};var er=class extends dn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yi=class extends dn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var pe=class extends dn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=new Mi,Er=new G,Xl=new G,Bi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Er.subVectors(t,this.center);let e=Er.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Xl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Er.copy(t.center).add(Xl)),this.expandByPoint(Er.copy(t.center).sub(Xl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sf=0,Wn=new Be,ql=new Mn,Gs=new G,Bn=new Mi,Ar=new Mi,mi=new G,Ma=new G,Sa=new G,Ve=class i extends yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Od(t)?Yi:er)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new we().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Wn.makeRotationFromQuaternion(t),this.applyMatrix4(Wn),this}rotateX(t){return Wn.makeRotationX(t),this.applyMatrix4(Wn),this}rotateY(t){return Wn.makeRotationY(t),this.applyMatrix4(Wn),this}rotateZ(t){return Wn.makeRotationZ(t),this.applyMatrix4(Wn),this}translate(t,e,n){return Wn.makeTranslation(t,e,n),this.applyMatrix4(Wn),this}scale(t,e,n){return Wn.makeScale(t,e,n),this.applyMatrix4(Wn),this}lookAt(t){return ql.lookAt(t),ql.updateMatrix(),this.applyMatrix4(ql.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&_e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ma.addVectors(this.boundingBox.min,Bn.min),Sa.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(Ma),this.boundingBox.expandByPoint(Sa)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ar.setFromBufferAttribute(o),this.morphTargetsRelative?(Ma.addVectors(Bn.min,Ar.min),Sa.addVectors(Bn.max,Ar.max),Bn.expandByPoint(Ma),Bn.expandByPoint(Sa)):(Bn.expandByPoint(Ar.min),Bn.expandByPoint(Ar.max))}Bn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(mi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let d=0,h=o.count;d<h;d++)mi.fromBufferAttribute(o,d),l&&(Gs.fromBufferAttribute(t,d),mi.add(Gs)),s=Math.max(s,n.distanceToSquared(mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new dn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],d=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,l[I]=new G;let h=new G,p=new G,f=new G,m=new Vt,c=new Vt,v=new Vt,u=new G,g=new G;function _(I,R,O){d[I]=d[R]=d[O]=1,h.fromBufferAttribute(n,I),p.fromBufferAttribute(n,R),f.fromBufferAttribute(n,O),m.fromBufferAttribute(r,I),c.fromBufferAttribute(r,R),v.fromBufferAttribute(r,O),p.sub(h),f.sub(h),c.sub(m),v.sub(m);let F=1/(c.x*v.y-v.x*c.y);isFinite(F)&&(u.copy(p).multiplyScalar(v.y).addScaledVector(f,-c.y).multiplyScalar(F),g.copy(f).multiplyScalar(c.x).addScaledVector(p,-v.x).multiplyScalar(F),o[I].add(u),o[R].add(u),o[O].add(u),l[I].add(g),l[R].add(g),l[O].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let I=0,R=E.length;I<R;++I){let O=E[I],F=O.start,U=O.count;for(let V=F,$=Math.min(t.count,F+U);V<$;V+=3)_(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let w=new G,C=new G,T=new G,x=new G;function M(I){T.fromBufferAttribute(s,I),x.copy(T);let R=o[I];w.copy(R),w.sub(T.multiplyScalar(T.dot(R))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),C.crossVectors(x,R);let F=C.dot(l[I])<0?-1:1;a.setXYZW(I,w.x,w.y,w.z,F)}for(let I=0,R=n.count;I<R;++I)d[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new dn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,d=new G,h=new G,p=new G;if(t)for(let f=0,m=t.count;f<m;f+=3){let c=t.getX(f+0),v=t.getX(f+1),u=t.getX(f+2);s.fromBufferAttribute(e,c),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,u),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,c),l.fromBufferAttribute(n,v),d.fromBufferAttribute(n,u),o.add(h),l.add(h),d.add(h),n.setXYZ(c,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(u,d.x,d.y,d.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mi.fromBufferAttribute(t,e),mi.normalize(),t.setXYZ(e,mi.x,mi.y,mi.z)}toNonIndexed(){function t(o,l){let d=o.array,h=o.itemSize,p=o.normalized,f=new d.constructor(l.length*h),m=0,c=0;for(let v=0,u=l.length;v<u;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*h;for(let g=0;g<h;g++)f[c++]=d[m++]}return new dn(f,h,p)}if(this.index===null)return _e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],d=t(l,n);e.setAttribute(o,d)}let r=this.morphAttributes;for(let o in r){let l=[],d=r[o];for(let h=0,p=d.length;h<p;h++){let f=d[h],m=t(f,n);l.push(m)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let d=a[o];e.addGroup(d.start,d.count,d.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let d in l)l[d]!==void 0&&(t[d]=l[d]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let d=n[l];t.data.attributes[l]=d.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let d=this.morphAttributes[l],h=[];for(let p=0,f=d.length;p<f;p++){let m=d[p];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let d in s){let h=s[d];this.setAttribute(d,h.clone(e))}let r=t.morphAttributes;for(let d in r){let h=[],p=r[d];for(let f=0,m=p.length;f<m;f++)h.push(p[f].clone(e));this.morphAttributes[d]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let d=0,h=a.length;d<h;d++){let p=a[d];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var $l=new G,rf=new G,af=new we,ei=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$l.subVectors(n,e).cross(rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta($l),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint($l).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},of=0,Oi=class extends yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=ar,this.side=es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=$n,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){_e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){_e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ei().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ni=new G,Yl=new G,ba=new G,wa=new G,Br=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ni.copy(this.origin).addScaledVector(this.direction,e),Ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yl.copy(t).add(e).multiplyScalar(.5),ba.copy(e).sub(t).normalize(),wa.copy(this.origin).sub(Yl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ba),o=wa.dot(this.direction),l=-wa.dot(ba),d=wa.lengthSq(),h=Math.abs(1-a*a),p,f,m,c;if(h>0)if(p=a*l-o,f=a*o-l,c=r*h,p>=0)if(f>=-c)if(f<=c){let v=1/h;p*=v,f*=v,m=p*(p+a*f+2*o)+f*(a*p+f+2*l)+d}else f=r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+d;else f=-r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+d;else f<=-c?(p=Math.max(0,-(-a*r+o)),f=p>0?-r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+d):f<=c?(p=0,f=Math.min(Math.max(-r,-l),r),m=f*(f+2*l)+d):(p=Math.max(0,-(a*r+o)),f=p>0?r:Math.min(Math.max(-r,-l),r),m=-p*p+f*(f+2*l)+d);else f=a>0?-r:r,p=Math.max(0,-(a*f+o)),m=-p*p+f*(f+2*l)+d;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Yl).addScaledVector(ba,f),m}intersectSphere(t,e){if(t.radius<0)return null;Ni.subVectors(t.center,this.origin);let n=Ni.dot(this.direction),s=Ni.dot(Ni)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,d=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,f=this.origin;return d>=0?(n=(t.min.x-f.x)*d,s=(t.max.x-f.x)*d):(n=(t.max.x-f.x)*d,s=(t.min.x-f.x)*d),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-f.z)*p,l=(t.max.z-f.z)*p):(o=(t.max.z-f.z)*p,l=(t.min.z-f.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ni)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,d=o.y,h=o.z,p=t.x-a.x,f=t.y-a.y,m=t.z-a.z,c=e.x-a.x,v=e.y-a.y,u=e.z-a.z,g=n.x-a.x,_=n.y-a.y,E=n.z-a.z,w=Math.abs(l),C=Math.abs(d),T=Math.abs(h),x,M,I,R,O,F,U,V,$,K,q,st;if(w>=C&&w>=T?(I=l,F=p,$=c,st=g,l>=0?(x=d,M=h,R=f,O=m,U=v,V=u,K=_,q=E):(x=h,M=d,R=m,O=f,U=u,V=v,K=E,q=_)):C>=T?(I=d,F=f,$=v,st=_,d>=0?(x=h,M=l,R=m,O=p,U=u,V=c,K=E,q=g):(x=l,M=h,R=p,O=m,U=c,V=u,K=g,q=E)):(I=h,F=m,$=u,st=E,h>=0?(x=l,M=d,R=p,O=f,U=c,V=v,K=g,q=_):(x=d,M=l,R=f,O=p,U=v,V=c,K=_,q=g)),I===0)return null;let Y=x/I,ot=M/I,At=1/I,Gt=R-Y*F,Ee=O-ot*F,Q=U-Y*$,Rt=V-ot*$,kt=K-Y*st,ue=q-ot*st,Ct=kt*Rt-ue*Q,se=Gt*ue-Ee*kt,ze=Q*Ee-Rt*Gt;if(s){if(Ct<0||se<0||ze<0)return null}else if((Ct<0||se<0||ze<0)&&(Ct>0||se>0||ze>0))return null;let ne=Ct+se+ze;if(ne===0)return null;let Re=At*(Ct*F+se*$+ze*st);return(ne>0?Re<0:Re>0)?null:this.at(Re/ne,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nr=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Tu=new Be,xs=new Br,Ta=new Bi,Eu=new G,Ea=new G,Aa=new G,Ra=new G,Au=new G,Ru=new G,Cu=new G,Ca=new Vt,Pa=new Vt,Ia=new Vt,Zl=new qe,Da=new qe,Pu=new G,La=new G,Ze=class extends Mn{constructor(t=new Ve,e=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let d=0,h=a.length;d<h;d++){let p=l[d];p!==0&&(Zl.fromBufferAttribute(a[d],e),o?Da.addScaledVector(Zl,p):Da.addScaledVector(Zl.sub(n),p))}n.add(Da)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),xs.copy(t.ray).recast(t.near),!(Ta.containsPoint(xs.origin)===!1&&(xs.intersectSphere(Ta,Eu)===null||xs.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(Tu.copy(r).invert(),xs.copy(t.ray).applyMatrix4(Tu),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,xs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,d=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let c=0,v=f.length;c<v;c++){let u=f[c],g=a[u.materialIndex],_=Math.max(u.start,m.start),E=Math.min(o.count,Math.min(u.start+u.count,m.start+m.count));for(let w=_,C=E;w<C;w+=3){let T=o.getX(w),x=o.getX(w+1),M=o.getX(w+2);s=Fa(this,g,t,n,d,h,p,T,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let c=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let u=c,g=v;u<g;u+=3){let _=o.getX(u),E=o.getX(u+1),w=o.getX(u+2);s=Fa(this,a,t,n,d,h,p,_,E,w),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let c=0,v=f.length;c<v;c++){let u=f[c],g=a[u.materialIndex],_=Math.max(u.start,m.start),E=Math.min(l.count,Math.min(u.start+u.count,m.start+m.count));for(let w=_,C=E;w<C;w+=3){let T=w,x=w+1,M=w+2;s=Fa(this,g,t,n,d,h,p,T,x,M),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=u.materialIndex,e.push(s))}}else{let c=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let u=c,g=v;u<g;u+=3){let _=u,E=u+1,w=u+2;s=Fa(this,a,t,n,d,h,p,_,E,w),s&&(s.faceIndex=Math.floor(u/3),e.push(s))}}}};function lf(i,t,e,n,s,r,a,o){let l;if(t.side===mn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===es,o),l===null)return null;La.copy(o),La.applyMatrix4(i.matrixWorld);let d=e.ray.origin.distanceTo(La);return d<e.near||d>e.far?null:{distance:d,point:La.clone(),object:i}}function Fa(i,t,e,n,s,r,a,o,l,d){i.getVertexAttribute("position",o,Ea),i.getVertexAttribute("position",l,Aa),i.getVertexAttribute("position",d,Ra);let h=lf(i,t,e,n,Ea,Aa,Ra,Pu);if(h){let p=new G;Ur.getBarycoord(Pu,Ea,Aa,Ra,p),s&&(i.getVertexAttribute("uv",o,Ca),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",d,Ia),h.uv=new Vt().addScaledVector(Ca,p.x).addScaledVector(Pa,p.y).addScaledVector(Ia,p.z)),r&&(i.getVertexAttribute("uv1",o,Ca),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",d,Ia),h.uv1=new Vt().addScaledVector(Ca,p.x).addScaledVector(Pa,p.y).addScaledVector(Ia,p.z)),a&&(i.getVertexAttribute("normal",o,Au),i.getVertexAttribute("normal",l,Ru),i.getVertexAttribute("normal",d,Cu),h.normal=new G().addScaledVector(Au,p.x).addScaledVector(Ru,p.y).addScaledVector(Cu,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c:d,normal:new G,materialIndex:0};Ur.getNormal(Ea,Aa,Ra,f.normal),h.face=f,h.barycoord=p}return h}var Or=class extends Tn{constructor(t=null,e=1,n=1,s,r,a,o,l,d=on,h=on,p,f){super(null,a,o,l,d,h,s,r,p,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Si=class extends dn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vs=new Be,Iu=new Be,Na=[],Du=new Mi,cf=new Be,Rr=new Ze,Cr=new Bi,zr=class extends Ze{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Si(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Du.copy(t.boundingBox).applyMatrix4(Vs),this.boundingBox.union(Du)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vs),Cr.copy(t.boundingSphere).applyMatrix4(Vs),this.boundingSphere.union(Cr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Rr.geometry=this.geometry,Rr.material=this.material,Rr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cr.copy(this.boundingSphere),Cr.applyMatrix4(n),t.ray.intersectsSphere(Cr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Vs),Iu.multiplyMatrices(n,Vs),Rr.matrixWorld=Iu,Rr.raycast(t,Na);for(let a=0,o=Na.length;a<o;a++){let l=Na[a];l.instanceId=r,l.object=this,e.push(l)}Na.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Si(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Or(new Float32Array(s*this.count),s,this.count,lr,Pn));let r=this.morphTexture.source.data.data,a=0;for(let d=0;d<n.length;d++)a+=n[d];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},vs=new Bi,uf=new Vt(.5,.5),Ua=new G,Zi=class{constructor(t=new ei,e=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],d=r[3],h=r[4],p=r[5],f=r[6],m=r[7],c=r[8],v=r[9],u=r[10],g=r[11],_=r[12],E=r[13],w=r[14],C=r[15];if(s[0].setComponents(d-a,m-h,g-c,C-_).normalize(),s[1].setComponents(d+a,m+h,g+c,C+_).normalize(),s[2].setComponents(d+o,m+p,g+v,C+E).normalize(),s[3].setComponents(d-o,m-p,g-v,C-E).normalize(),n)s[4].setComponents(l,f,u,w).normalize(),s[5].setComponents(d-l,m-f,g-u,C-w).normalize();else if(s[4].setComponents(d-l,m-f,g-u,C-w).normalize(),e===Xn)s[5].setComponents(d+l,m+f,g+u,C+w).normalize();else if(e===Js)s[5].setComponents(l,f,u,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(t){vs.center.set(0,0,0);let e=uf.distanceTo(t.center);return vs.radius=.7071067811865476+e,vs.applyMatrix4(t.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ua.x=s.normal.x>0?t.max.x:t.min.x,Ua.y=s.normal.y>0?t.max.y:t.min.y,Ua.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ua)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new Be,io=class i{constructor(){this.coordinateSystem=Xn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var so=class extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fu=new Be,sc=new Br,Ba=new Bi,Oa=new G,Ji=class extends Mn{constructor(t=new Ve,e=new so){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(s),Ba.radius+=r,t.ray.intersectsSphere(Ba)===!1)return;Fu.copy(s).invert(),sc.copy(t.ray).applyMatrix4(Fu);let o=r/s.getMaxScaleOnAxis(),l=o*o,d=n.index,p=n.attributes.position;if(d!==null){let f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let c=f,v=m;c<v;c++){let u=d.getX(c);Oa.fromBufferAttribute(p,u),Nu(Oa,u,l,s,t,e,this)}}else{let f=Math.max(0,a.start),m=Math.min(p.count,a.start+a.count);for(let c=f,v=m;c<v;c++)Oa.fromBufferAttribute(p,c),Nu(Oa,c,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nu(i,t,e,n,s,r,a){let o=sc.distanceSqToPoint(i);if(o<e){let l=new G;sc.closestPointToPoint(i,l),l.applyMatrix4(n);let d=s.ray.origin.distanceTo(l);if(d<s.near||d>s.far)return;r.push({distance:d,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends Tn{constructor(t=[],e=zi,n,s,r,a,o,l,d,h){super(t,e,n,s,r,a,o,l,d,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ni=class extends Tn{constructor(t,e,n=Hn,s,r,a,o=on,l=on,d,h=_i,p=1){if(h!==_i&&h!==Ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:p};super(f,s,r,a,o,l,h,n,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Qs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Hr=class extends ni{constructor(t,e=Hn,n=zi,s,r,a=on,o=on,l,d=_i){let h={width:t,height:t,depth:1},p=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,d),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Gr=class extends Tn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},bi=class i extends Ve{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],d=[],h=[],p=[],f=0,m=0;c("z","y","x",-1,-1,n,e,t,a,r,0),c("z","y","x",1,-1,n,e,-t,a,r,1),c("x","z","y",1,1,t,n,e,s,a,2),c("x","z","y",1,-1,t,n,-e,s,a,3),c("x","y","z",1,-1,t,e,n,s,r,4),c("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new pe(d,3)),this.setAttribute("normal",new pe(h,3)),this.setAttribute("uv",new pe(p,2));function c(v,u,g,_,E,w,C,T,x,M,I){let R=w/x,O=C/M,F=w/2,U=C/2,V=T/2,$=x+1,K=M+1,q=0,st=0,Y=new G;for(let ot=0;ot<K;ot++){let At=ot*O-U;for(let Gt=0;Gt<$;Gt++){let Ee=Gt*R-F;Y[v]=Ee*_,Y[u]=At*E,Y[g]=V,d.push(Y.x,Y.y,Y.z),Y[v]=0,Y[u]=0,Y[g]=T>0?1:-1,h.push(Y.x,Y.y,Y.z),p.push(Gt/x),p.push(1-ot/M),q+=1}}for(let ot=0;ot<M;ot++)for(let At=0;At<x;At++){let Gt=f+At+$*ot,Ee=f+At+$*(ot+1),Q=f+(At+1)+$*(ot+1),Rt=f+(At+1)+$*ot;l.push(Gt,Ee,Rt),l.push(Ee,Q,Rt),st+=6}o.addGroup(m,st,I),m+=st,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Vr=class i extends Ve{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],d=new G,h=new Vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,f=3;p<=e;p++,f+=3){let m=n+p/e*s;d.x=t*Math.cos(m),d.y=t*Math.sin(m),a.push(d.x,d.y,d.z),o.push(0,0,1),h.x=(a[f]/t+1)/2,h.y=(a[f+1]/t+1)/2,l.push(h.x,h.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("normal",new pe(o,3)),this.setAttribute("uv",new pe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Wr=class i extends Ve{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let d=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],f=[],m=[],c=0,v=[],u=n/2,g=0;_(),a===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new pe(p,3)),this.setAttribute("normal",new pe(f,3)),this.setAttribute("uv",new pe(m,2));function _(){let w=new G,C=new G,T=0,x=(e-t)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,O=R*(e-t)+t;for(let F=0;F<=s;F++){let U=F/s,V=U*l+o,$=Math.sin(V),K=Math.cos(V);C.x=O*$,C.y=-R*n+u,C.z=O*K,p.push(C.x,C.y,C.z),w.set($,x,K).normalize(),f.push(w.x,w.y,w.z),m.push(U,1-R),I.push(c++)}v.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=v[I][M],O=v[I+1][M],F=v[I+1][M+1],U=v[I][M+1];(t>0||I!==0)&&(h.push(R,O,U),T+=3),(e>0||I!==r-1)&&(h.push(O,F,U),T+=3)}d.addGroup(g,T,0),g+=T}function E(w){let C=c,T=new Vt,x=new G,M=0,I=w===!0?t:e,R=w===!0?1:-1;for(let F=1;F<=s;F++)p.push(0,u*R,0),f.push(0,R,0),m.push(.5,.5),c++;let O=c;for(let F=0;F<=s;F++){let V=F/s*l+o,$=Math.cos(V),K=Math.sin(V);x.x=I*K,x.y=u*R,x.z=I*$,p.push(x.x,x.y,x.z),f.push(0,R,0),T.x=$*.5+.5,T.y=K*.5*R+.5,m.push(T.x,T.y),c++}for(let F=0;F<s;F++){let U=C+F,V=O+F;w===!0?h.push(V,V+1,U):h.push(V+1,V,U),M+=3}d.addGroup(g,M,w===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ro=class i extends Ve{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),d(n),h(),this.setAttribute("position",new pe(r,3)),this.setAttribute("normal",new pe(r.slice(),3)),this.setAttribute("uv",new pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let E=new G,w=new G,C=new G;for(let T=0;T<e.length;T+=3)m(e[T+0],E),m(e[T+1],w),m(e[T+2],C),l(E,w,C,_)}function l(_,E,w,C){let T=C+1,x=[];for(let M=0;M<=T;M++){x[M]=[];let I=_.clone().lerp(w,M/T),R=E.clone().lerp(w,M/T),O=T-M;for(let F=0;F<=O;F++)F===0&&M===T?x[M][F]=I:x[M][F]=I.clone().lerp(R,F/O)}for(let M=0;M<T;M++)for(let I=0;I<2*(T-M)-1;I++){let R=Math.floor(I/2);I%2===0?(f(x[M][R+1]),f(x[M+1][R]),f(x[M][R])):(f(x[M][R+1]),f(x[M+1][R+1]),f(x[M+1][R]))}}function d(_){let E=new G;for(let w=0;w<r.length;w+=3)E.x=r[w+0],E.y=r[w+1],E.z=r[w+2],E.normalize().multiplyScalar(_),r[w+0]=E.x,r[w+1]=E.y,r[w+2]=E.z}function h(){let _=new G;for(let E=0;E<r.length;E+=3){_.x=r[E+0],_.y=r[E+1],_.z=r[E+2];let w=u(_)/2/Math.PI+.5,C=g(_)/Math.PI+.5;a.push(w,1-C)}c(),p()}function p(){for(let _=0;_<a.length;_+=6){let E=a[_+0],w=a[_+2],C=a[_+4],T=Math.max(E,w,C),x=Math.min(E,w,C);T>.9&&x<.1&&(E<.2&&(a[_+0]+=1),w<.2&&(a[_+2]+=1),C<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function m(_,E){let w=_*3;E.x=t[w+0],E.y=t[w+1],E.z=t[w+2]}function c(){let _=new G,E=new G,w=new G,C=new G,T=new Vt,x=new Vt,M=new Vt;for(let I=0,R=0;I<r.length;I+=9,R+=6){_.set(r[I+0],r[I+1],r[I+2]),E.set(r[I+3],r[I+4],r[I+5]),w.set(r[I+6],r[I+7],r[I+8]),T.set(a[R+0],a[R+1]),x.set(a[R+2],a[R+3]),M.set(a[R+4],a[R+5]),C.copy(_).add(E).add(w).divideScalar(3);let O=u(C);v(T,R+0,_,O),v(x,R+2,E,O),v(M,R+4,w,O)}}function v(_,E,w,C){C<0&&_.x===1&&(a[E]=_.x-1),w.x===0&&w.z===0&&(a[E]=C/2/Math.PI+.5)}function u(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ao=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){_e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,d;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),d=n[s]-a,d<0)o=s+1;else if(d>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,m=(a-h)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Vt:new G);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,s=[],r=[],a=[],o=new G,l=new Be;for(let m=0;m<=t;m++){let c=m/t;s[m]=this.getTangentAt(c,new G)}r[0]=new G,a[0]=new G;let d=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=d&&(d=h,n.set(1,0,0)),p<=d&&(d=p,n.set(0,1,0)),f<=d&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let c=Math.acos(Fe(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(l.makeRotationAxis(o,c))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Fe(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let c=1;c<=t;c++)r[c].applyMatrix4(l.makeRotationAxis(s[c],m*c)),a[c].crossVectors(s[c],r[c])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function Fc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,d){s(a,o,d*(o-r),d*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,d,h,p){let f=(a-r)/d-(o-r)/(d+h)+(o-a)/h,m=(o-a)/h-(l-a)/(h+p)+(l-o)/p;f*=h,m*=h,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Uu=new G,Bu=new G,Jl=new Fc,Kl=new Fc,Ql=new Fc,Ki=class extends ao{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new G){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let d,h;this.closed||o>0?d=s[(o-1)%r]:(Bu.subVectors(s[0],s[1]).add(s[0]),d=Bu);let p=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uu),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,c=Math.pow(d.distanceToSquared(p),m),v=Math.pow(p.distanceToSquared(f),m),u=Math.pow(f.distanceToSquared(h),m);v<1e-4&&(v=1),c<1e-4&&(c=v),u<1e-4&&(u=v),Jl.initNonuniformCatmullRom(d.x,p.x,f.x,h.x,c,v,u),Kl.initNonuniformCatmullRom(d.y,p.y,f.y,h.y,c,v,u),Ql.initNonuniformCatmullRom(d.z,p.z,f.z,h.z,c,v,u)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(d.x,p.x,f.x,h.x,this.tension),Kl.initCatmullRom(d.y,p.y,f.y,h.y,this.tension),Ql.initCatmullRom(d.z,p.z,f.z,h.z,this.tension));return n.set(Jl.calc(l),Kl.calc(l),Ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new G().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};var Xr=class i extends ro{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ir=class i extends Ve{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Fe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],d=[],h=1/e,p=new G,f=new Vt,m=new G,c=new G,v=new G,u=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:u=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,m.x=g*1,m.y=-u,m.z=g*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:u=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,m.x=g*1,m.y=-u,m.z=g*0,c.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(c)}for(let _=0;_<=e;_++){let E=n+_*h*s,w=Math.sin(E),C=Math.cos(E);for(let T=0;T<=t.length-1;T++){p.x=t[T].x*w,p.y=t[T].y,p.z=t[T].x*C,a.push(p.x,p.y,p.z),f.x=_/e,f.y=T/(t.length-1),o.push(f.x,f.y);let x=l[3*T+0]*w,M=l[3*T+1],I=l[3*T+0]*C;d.push(x,M,I)}}for(let _=0;_<e;_++)for(let E=0;E<t.length-1;E++){let w=E+_*t.length,C=w,T=w+t.length,x=w+t.length+1,M=w+1;r.push(C,T,M),r.push(x,M,T)}this.setIndex(r),this.setAttribute("position",new pe(a,3)),this.setAttribute("uv",new pe(o,2)),this.setAttribute("normal",new pe(d,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class i extends Ve{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),d=o+1,h=l+1,p=t/o,f=e/l,m=[],c=[],v=[],u=[];for(let g=0;g<h;g++){let _=g*f-a;for(let E=0;E<d;E++){let w=E*p-r;c.push(w,-_,0),v.push(0,0,1),u.push(E/o),u.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let E=_+d*g,w=_+d*(g+1),C=_+1+d*(g+1),T=_+1+d*g;m.push(E,w,T),m.push(w,C,T)}this.setIndex(m),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var _s=class i extends Ve{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),d=0,h=[],p=new G,f=new G,m=[],c=[],v=[],u=[];for(let g=0;g<=n;g++){let _=[],E=g/n,w=a+E*o,C=t*Math.cos(w),T=Math.sqrt(t*t-C*C),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let I=M/e,R=s+I*r;p.x=-T*Math.cos(R),p.y=C,p.z=T*Math.sin(R),c.push(p.x,p.y,p.z),f.copy(p).normalize(),v.push(f.x,f.y,f.z),u.push(I+x,1-E),_.push(d++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let E=h[g][_+1],w=h[g][_],C=h[g+1][_],T=h[g+1][_+1];(g!==0||a>0)&&m.push(E,w,T),(g!==n-1||l<Math.PI)&&m.push(w,C,T)}this.setIndex(m),this.setAttribute("position",new pe(c,3)),this.setAttribute("normal",new pe(v,3)),this.setAttribute("uv",new pe(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function As(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Ou(s))s.isRenderTargetTexture?(_e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Ou(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function En(i){let t={};for(let e=0;e<i.length;e++){let n=As(i[e]);for(let s in n)t[s]=n[s]}return t}function Ou(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}var oa={clone:As,merge:En},df=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ff=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ye=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=df,this.fragmentShader=ff,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new we().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Be().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},oo=class extends Ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qr=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=rl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ys=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ws(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},co=class extends Qi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ec,endingEnd:ec}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nc:r=t,o=2*e-n;break;case ic:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nc:a=t,l=2*n-e;break;case ic:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let d=(n-e)*.5,h=this.valueSize;this._weightPrev=d/(e-o),this._weightNext=d/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,d=l-o,h=this._offsetPrev,p=this._offsetNext,f=this._weightPrev,m=this._weightNext,c=(n-e)/(s-e),v=c*c,u=v*c,g=-f*u+2*f*v-f*c,_=(1+f)*u+(-1.5-2*f)*v+(-.5+f)*c+1,E=(-1-m)*u+(1.5+m)*v+.5*c,w=m*u-m*v;for(let C=0;C!==o;++C)r[C]=g*a[h+C]+_*a[d+C]+E*a[l+C]+w*a[p+C];return r}},uo=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,d=l-o,h=(n-e)/(s-e),p=1-h;for(let f=0;f!==o;++f)r[f]=a[d+f]*p+a[l+f]*h;return r}},ho=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fo=class extends Qi{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,d=l-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let c=(n-e)/(s-e),v=1-c;for(let u=0;u!==o;++u)r[u]=a[d+u]*v+a[l+u]*c;return r}let f=o*2,m=t-1;for(let c=0;c!==o;++c){let v=a[d+c],u=a[l+c],g=m*f+c*2,_=p[g],E=p[g+1],w=t*f+c*2,C=h[w],T=h[w+1],x=mf(n,e,_,C,s);r[c]=Ah(x,v,E,T,u)}return r}};function Ah(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function pf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function mf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ah(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ws(e,this.TimeBufferType),this.values=Ws(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ws(t.times,Array),values:Ws(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),za(t.settings)&&(n.settings={inTangents:Ws(t.settings.inTangents,Array),outTangents:Ws(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new co(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pr:e=this.InterpolantFactoryMethodDiscrete;break;case ja:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break;case tc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return _e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return ja;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;za(this.settings)&&(zu(this.settings.inTangents,t),zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;za(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ve("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ve("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ve("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ve("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&kd(s))for(let o=0,l=s.length;o!==l;++o){let d=s[o];if(isNaN(d)){ve("KeyframeTrack: Value is not a valid number.",this,o,d),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,d=t[o],h=t[o+1];if(d!==h&&(o!==1||d!==t[0]))if(s)l=!0;else{let p=o*n,f=p-n,m=p+n;for(let c=0;c!==n;++c){let v=e[p+c];if(v!==e[f+c]||v!==e[m+c]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[p+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,d=0;d!==n;++d)e[l+d]=e[o+d];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function zu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ku(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=ja;var ji=class extends kn{constructor(t,e,n){super(t,e,n)}};ji.prototype.ValueTypeName="bool";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Pr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};po.prototype.ValueTypeName="color";var mo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};mo.prototype.ValueTypeName="number";var go=class extends Qi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),d=t*o;for(let h=d+o;d!==h;d+=4)qn.slerpFlat(r,0,a,d-o,a,d,l);return r}},$r=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new go(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends kn{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Pr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var xo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};xo.prototype.ValueTypeName="vector";var vo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,d=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,p){return d.push(h,p),this},this.removeHandler=function(h){let p=d.indexOf(h);return p!==-1&&d.splice(p,2),this},this.getHandler=function(h){for(let p=0,f=d.length;p<f;p+=2){let m=d[p],c=d[p+1];if(m.global&&(m.lastIndex=0),m.test(h))return c}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Rh=new vo,_o=class{constructor(t){this.manager=t!==void 0?t:Rh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Zr=class extends Yr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},jl=new Be,Hu=new G,Gu=new G,yo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Gu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Gu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){jl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(jl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,d=s?s.y/r.y:0;t.coordinateSystem===Js||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+d,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+d,0,0,.5,.5,0,0,0,1),e.multiply(jl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ka=new G,Ha=new qn,gi=new G,Jr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=Xn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ka,Ha,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,gi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ka,Ha,gi),gi.x===1&&gi.y===1&&gi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ka,Ha,gi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new G,Vu=new Vt,Wu=new Vt,Cn=class extends Jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=to*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Al*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return to*2*Math.atan(Math.tan(Al*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Wu),e.subVectors(Wu,Vu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Al*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,d=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/d,s*=a.width/l,n*=a.height/d}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ms=class extends Jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let d=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=d*this.view.offsetX,a=r+d*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rc=class extends yo{constructor(){super(new Ms(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new rc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Xs=-90,qs=1,sr=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(Xs,qs,t,e);s.layers=this.layers,this.add(s);let r=new Cn(Xs,qs,t,e);r.layers=this.layers,this.add(r);let a=new Cn(Xs,qs,t,e);a.layers=this.layers,this.add(a);let o=new Cn(Xs,qs,t,e);o.layers=this.layers,this.add(o);let l=new Cn(Xs,qs,t,e);l.layers=this.layers,this.add(l);let d=new Cn(Xs,qs,t,e);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let d of e)this.remove(d);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Js)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let d of e)this.add(d),d.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,d,h]=this.children,p=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),c=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let u=!1;t.isWebGLRenderer===!0?u=t.state.buffers.depth.getReversed():u=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),u&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(p,f,m),t.xr.enabled=c,n.texture.needsPMREMUpdate=!0}},Mo=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Uc="\\[\\]\\.:\\/",gf=new RegExp("["+Uc+"]","g"),Bc="[^"+Uc+"]",xf="[^"+Uc.replace("\\.","")+"]",vf=/((?:WC+[\/:])*)/.source.replace("WC",Bc),_f=/(WCOD+)?/.source.replace("WCOD",xf),yf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Bc),Mf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Bc),Sf=new RegExp("^"+vf+_f+yf+Mf+"$"),bf=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],ac=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(gf,"")}static parseTrackName(t){let e=Sf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);bf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){_e("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(e.objectIndex)||Ga.includes(s)||Ga.includes(r)){ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let d=e.objectIndex;switch(n){case"materials":if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===d){d=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(d!==void 0){if(t[d]===void 0){ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[d]}}let a=t[s];if(a===void 0){let d=e.nodeName;ve("PropertyBinding: Trying to update property for track: "+d+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=ac;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qx=new Float32Array(1);var oc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Oc(i,t,e,n){let s=wf(n);switch(e){case Ec:return i*t;case lr:return i*t/s.components*s.byteLength;case Eo:return i*t/s.components*s.byteLength;case Ei:return i*t*2/s.components*s.byteLength;case Ao:return i*t*2/s.components*s.byteLength;case Ac:return i*t*3/s.components*s.byteLength;case ri:return i*t*4/s.components*s.byteLength;case Ro:return i*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Co:case Io:return Math.max(i,8)*Math.max(t,8)/2;case Lo:case Fo:case Uo:case Bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case sa:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case $o:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ko:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case jo:case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nl:case il:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ra:case sl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wf(i){switch(i){case _n:case Sc:return{byteLength:1,components:1};case or:case bc:case Sn:return{byteLength:2,components:1};case wo:case To:return{byteLength:2,components:4};case Hn:case bo:case Pn:return{byteLength:4,components:1};case wc:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?_e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jh(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Df(i){let t=new WeakMap;function e(l,d){let h=l.array,p=l.usage,f=h.byteLength,m=i.createBuffer();i.bindBuffer(d,m),i.bufferData(d,h,p),l.onUploadCallback();let c;if(h instanceof Float32Array)c=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)c=i.HALF_FLOAT;else if(h instanceof Uint16Array)c=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)c=i.SHORT;else if(h instanceof Uint32Array)c=i.UNSIGNED_INT;else if(h instanceof Int32Array)c=i.INT;else if(h instanceof Int8Array)c=i.BYTE;else if(h instanceof Uint8Array)c=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)c=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:c,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,d,h){let p=d.array,f=d.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,p);else{f.sort(s);let m=0;for(let c=1;c<f.length;c++){let v=f[m],u=f[c];u.start<=v.start+v.count+1?v.count=Math.max(v.count,u.start+u.count-v.start):(++m,f[m]=u)}f.length=m+1;for(let c=0,v=f.length;c<v;c++){let u=f[c];i.bufferSubData(h,u.start*p.BYTES_PER_ELEMENT,p,u.start,u.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(l,d){return l.start-d.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let d=t.get(l);d&&(i.deleteBuffer(d.buffer),t.delete(l))}function o(l,d){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,d));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,d),h.version=l.version}}return{get:r,remove:a,update:o}}var Lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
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
#endif`,Nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Of=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zf=`#ifdef USE_AOMAP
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
#endif`,kf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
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
#endif`,Gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qf=`#ifdef USE_IRIDESCENCE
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
#endif`,$f=`#ifdef USE_BUMPMAP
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
#endif`,Yf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,jf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,np=`#define PI 3.141592653589793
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
} // validated`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dp=`#ifdef USE_ENVMAP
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
#endif`,fp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_p=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wp=`#ifdef USE_ANISOTROPY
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
#endif`,Tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`uniform sampler2D dfgLUT;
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
}`,Ip=`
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
#endif`,Dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Np=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Op=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yp=`#ifdef USE_MORPHTARGETS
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
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,em=`#ifdef USE_NORMALMAP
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
#endif`,nm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,im=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,am=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,om=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,um=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xm=`float getShadowMask() {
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
}`,vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_m=`#ifdef USE_SKINNING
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
#endif`,ym=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mm=`#ifdef USE_SKINNING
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
#endif`,Sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Em=`#ifdef USE_TRANSMISSION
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
#endif`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Im=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lm=`uniform sampler2D t2D;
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
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform float backgroundBlurriness;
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`#include <common>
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
}`,zm=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Hm=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wm=`uniform float scale;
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
}`,Xm=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,$m=`uniform vec3 diffuse;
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
}`,Ym=`#define LAMBERT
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
}`,Zm=`#define LAMBERT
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
}`,Jm=`#define MATCAP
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
}`,Km=`#define MATCAP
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
}`,Qm=`#define NORMAL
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
}`,jm=`#define NORMAL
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
}`,t0=`#define PHONG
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
}`,e0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,Le={alphahash_fragment:Lf,alphahash_pars_fragment:Ff,alphamap_fragment:Nf,alphamap_pars_fragment:Uf,alphatest_fragment:Bf,alphatest_pars_fragment:Of,aomap_fragment:zf,aomap_pars_fragment:kf,batching_pars_vertex:Hf,batching_vertex:Gf,begin_vertex:Vf,beginnormal_vertex:Wf,bsdfs:Xf,iridescence_fragment:qf,bumpmap_pars_fragment:$f,clipping_planes_fragment:Yf,clipping_planes_pars_fragment:Zf,clipping_planes_pars_vertex:Jf,clipping_planes_vertex:Kf,color_fragment:Qf,color_pars_fragment:jf,color_pars_vertex:tp,color_vertex:ep,common:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:lp,colorspace_pars_fragment:cp,envmap_fragment:up,envmap_common_pars_fragment:hp,envmap_pars_fragment:dp,envmap_pars_vertex:fp,envmap_physical_pars_fragment:wp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:xp,fog_pars_fragment:vp,gradientmap_pars_fragment:_p,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:bp,lights_toon_fragment:Tp,lights_toon_pars_fragment:Ep,lights_phong_fragment:Ap,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:Dp,lights_fragment_end:Lp,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Np,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Bp,logdepthbuf_vertex:Op,map_fragment:zp,map_pars_fragment:kp,map_particle_fragment:Hp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Wp,morphinstance_vertex:Xp,morphcolor_vertex:qp,morphnormal_vertex:$p,morphtarget_pars_vertex:Yp,morphtarget_vertex:Zp,normal_fragment_begin:Jp,normal_fragment_maps:Kp,normal_pars_fragment:Qp,normal_pars_vertex:jp,normal_vertex:tm,normalmap_pars_fragment:em,clearcoat_normal_fragment_begin:nm,clearcoat_normal_fragment_maps:im,clearcoat_pars_fragment:sm,iridescence_pars_fragment:rm,opaque_fragment:am,packing:om,premultiplied_alpha_fragment:lm,project_vertex:cm,dithering_fragment:um,dithering_pars_fragment:hm,roughnessmap_fragment:dm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:pm,shadowmap_pars_vertex:mm,shadowmap_vertex:gm,shadowmask_pars_fragment:xm,skinbase_vertex:vm,skinning_pars_vertex:_m,skinning_vertex:ym,skinnormal_vertex:Mm,specularmap_fragment:Sm,specularmap_pars_fragment:bm,tonemapping_fragment:wm,tonemapping_pars_fragment:Tm,transmission_fragment:Em,transmission_pars_fragment:Am,uv_pars_fragment:Rm,uv_pars_vertex:Cm,uv_vertex:Pm,worldpos_vertex:Im,background_vert:Dm,background_frag:Lm,backgroundCube_vert:Fm,backgroundCube_frag:Nm,cube_vert:Um,cube_frag:Bm,depth_vert:Om,depth_frag:zm,distance_vert:km,distance_frag:Hm,equirect_vert:Gm,equirect_frag:Vm,linedashed_vert:Wm,linedashed_frag:Xm,meshbasic_vert:qm,meshbasic_frag:$m,meshlambert_vert:Ym,meshlambert_frag:Zm,meshmatcap_vert:Jm,meshmatcap_frag:Km,meshnormal_vert:Qm,meshnormal_frag:jm,meshphong_vert:t0,meshphong_frag:e0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:u0,sprite_frag:h0},ua=class extends fn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new bi(5,5,5),r=new Ye({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:ws});r.uniforms.tEquirect.value=e;let a=new Ze(s,r),o=e.minFilter;return e.minFilter===ki&&(e.minFilter=pn),new sr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},cl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Ze(new bi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===zi||t.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ul(i,t,e){return new ua(i,{minFilter:ki,generateMipmaps:t,type:Sn,colorSpace:Ir,depthBuffer:e})}function hr(i,t,e){return new Ye({name:i,uniforms:t,vertexShader:Le.cube_vert,fragmentShader:e,side:mn,blending:ws,depthTest:!1,depthWrite:!1})}function Ch(i){return hr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ph(i){return hr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,Ih=256,f0=512,Hc=class{constructor(t){this._cubeMapGenerator=new cl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(al(6/r),16),d0),o=Math.min(2*a,Ih),l=2/o,d=2/a,h=Math.max(Math.sqrt(Math.max(r*r-d*d/3-l*l/6,0)),.25*d);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ul(a,!1,!1),n.texture.minFilter=pn);let p=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=p0());let f=this._blurMaterial.uniforms;return f.envMap.value=p.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(p.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===zi||t.mapping===ns?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(al(s),Ih),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ul(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function p0(){return hr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Ri={basic:{uniforms:En([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:Le.meshbasic_vert,fragmentShader:Le.meshbasic_frag},lambert:{uniforms:En([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:Le.meshlambert_vert,fragmentShader:Le.meshlambert_frag},phong:{uniforms:En([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Le.meshphong_vert,fragmentShader:Le.meshphong_frag},standard:{uniforms:En([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag},toon:{uniforms:En([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new Se(0)}}]),vertexShader:Le.meshtoon_vert,fragmentShader:Le.meshtoon_frag},matcap:{uniforms:En([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:Le.meshmatcap_vert,fragmentShader:Le.meshmatcap_frag},points:{uniforms:En([Ht.points,Ht.fog]),vertexShader:Le.points_vert,fragmentShader:Le.points_frag},dashed:{uniforms:En([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Le.linedashed_vert,fragmentShader:Le.linedashed_frag},depth:{uniforms:En([Ht.common,Ht.displacementmap]),vertexShader:Le.depth_vert,fragmentShader:Le.depth_frag},normal:{uniforms:En([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:Le.meshnormal_vert,fragmentShader:Le.meshnormal_frag},sprite:{uniforms:En([Ht.sprite,Ht.fog]),vertexShader:Le.sprite_vert,fragmentShader:Le.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Le.background_vert,fragmentShader:Le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:Le.backgroundCube_vert,fragmentShader:Le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Le.cube_vert,fragmentShader:Le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Le.equirect_vert,fragmentShader:Le.equirect_frag},distance:{uniforms:En([Ht.common,Ht.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Le.distance_vert,fragmentShader:Le.distance_frag},shadow:{uniforms:En([Ht.lights,Ht.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:Le.shadow_vert,fragmentShader:Le.shadow_frag}};Ri.physical={uniforms:En([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new we},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:Le.meshphysical_vert,fragmentShader:Le.meshphysical_frag};var ol={r:0,b:0,g:0},m0=new Be,Kh=new we;Kh.set(-1,0,0,0,1,0,0,0,1);function g0(i,t,e,n,s,r){let a=new Se(0),o=s===!0?0:1,l,d,h=null,p=0,f=null,m=new WeakMap,c=null;function v(C){let T=C.isScene===!0?C.background:null;if(T&&T.isTexture){let x=T.mapping;(x===zi||x===ns||x===Qr||x===jr)&&C.backgroundBlurriness>0&&T.isPMREMTexture===!1?T=u(C):T=t.get(T)}return T}function u(C){let T=C.background,x=m.get(C);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},m.set(C,x));let M=C.backgroundBlurriness;if(x.texture!==T||x.version!==T.pmremVersion||x.blurriness!==M){let I=T.image;if(!(I&&(T.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;c===null&&(c=new Hc(i)),x.renderTarget=c.fromTexture(T,M,x.renderTarget),x.texture!==T&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),T.addEventListener("dispose",x.onTextureDispose),x.texture=T),x.version=T.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(C){let T=!1,x=v(C);x===null?E(a,o):x&&x.isColor&&(E(x,1),T=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||T)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(C,T){let x=v(T);x&&x.isCubeTexture?(d===void 0&&(d=new Ze(new bi(1,1,1),new Ye({name:"BackgroundCubeMaterial",uniforms:As(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(d)),d.material.uniforms.envMap.value=x,d.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&d.material.uniforms.backgroundRotation.value.premultiply(Kh),d.material.toneMapped=Oe.getTransfer(x.colorSpace)!==Xe,(h!==x||p!==x.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),d.layers.enableAll(),C.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ze(new wi(2,2),new Ye({name:"BackgroundMaterial",uniforms:As(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(x.colorSpace)!==Xe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,p=x.version,f=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function E(C,T){C.getRGB(ol,Nc(i)),e.buffers.color.setClear(ol.r,ol.g,ol.b,T,r)}function w(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,c!==null&&(c.dispose(),c=null)}return{getClearColor:function(){return a},setClearColor:function(C,T=1){a.set(C),o=T,E(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,E(a,o)},render:g,addToRenderList:_,dispose:w}}function x0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(O,F,U,V,$){let K=!1,q=p(O,V,U,F);r!==q&&(r=q,d(r.object)),K=m(O,V,U,$),K&&c(O,V,U,$),$!==null&&t.update($,i.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,w(O,F,U,V),$!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get($).buffer))}function l(){return i.createVertexArray()}function d(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function p(O,F,U,V){let $=V.wireframe===!0,K=n[F.id];K===void 0&&(K={},n[F.id]=K);let q=O.isInstancedMesh===!0?O.id:0,st=K[q];st===void 0&&(st={},K[q]=st);let Y=st[U.id];Y===void 0&&(Y={},st[U.id]=Y);let ot=Y[$];return ot===void 0&&(ot=f(l()),Y[$]=ot),ot}function f(O){let F=[],U=[],V=[];for(let $=0;$<e;$++)F[$]=0,U[$]=0,V[$]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:U,attributeDivisors:V,object:O,attributes:{},index:null}}function m(O,F,U,V){let $=r.attributes,K=F.attributes,q=0,st=U.getAttributes();for(let Y in st)if(st[Y].location>=0){let At=$[Y],Gt=K[Y];if(Gt===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(Gt=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(Gt=O.instanceColor)),At===void 0||At.attribute!==Gt||Gt&&At.data!==Gt.data)return!0;q++}return r.attributesNum!==q||r.index!==V}function c(O,F,U,V){let $={},K=F.attributes,q=0,st=U.getAttributes();for(let Y in st)if(st[Y].location>=0){let At=K[Y];At===void 0&&(Y==="instanceMatrix"&&O.instanceMatrix&&(At=O.instanceMatrix),Y==="instanceColor"&&O.instanceColor&&(At=O.instanceColor));let Gt={};Gt.attribute=At,At&&At.data&&(Gt.data=At.data),$[Y]=Gt,q++}r.attributes=$,r.attributesNum=q,r.index=V}function v(){let O=r.newAttributes;for(let F=0,U=O.length;F<U;F++)O[F]=0}function u(O){g(O,0)}function g(O,F){let U=r.newAttributes,V=r.enabledAttributes,$=r.attributeDivisors;U[O]=1,V[O]===0&&(i.enableVertexAttribArray(O),V[O]=1),$[O]!==F&&(i.vertexAttribDivisor(O,F),$[O]=F)}function _(){let O=r.newAttributes,F=r.enabledAttributes;for(let U=0,V=F.length;U<V;U++)F[U]!==O[U]&&(i.disableVertexAttribArray(U),F[U]=0)}function E(O,F,U,V,$,K,q){q===!0?i.vertexAttribIPointer(O,F,U,$,K):i.vertexAttribPointer(O,F,U,V,$,K)}function w(O,F,U,V){v();let $=V.attributes,K=U.getAttributes(),q=F.defaultAttributeValues;for(let st in K){let Y=K[st];if(Y.location>=0){let ot=$[st];if(ot===void 0&&(st==="instanceMatrix"&&O.instanceMatrix&&(ot=O.instanceMatrix),st==="instanceColor"&&O.instanceColor&&(ot=O.instanceColor)),ot!==void 0){let At=ot.normalized,Gt=ot.itemSize,Ee=t.get(ot);if(Ee===void 0)continue;let Q=Ee.buffer,Rt=Ee.type,kt=Ee.bytesPerElement,ue=Rt===i.INT||Rt===i.UNSIGNED_INT||ot.gpuType===bo;if(ot.isInterleavedBufferAttribute){let Ct=ot.data,se=Ct.isInterleavedBuffer===!0?Ct.stride:Ct.itemSize,ze=ot.offset;if(Ct.isInstancedInterleavedBuffer||Ct.isInstancedBufferAttribute){for(let ne=0;ne<Y.locationSize;ne++)g(Y.location+ne,Ct.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let ne=0;ne<Y.locationSize;ne++)u(Y.location+ne);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let ne=0;ne<Y.locationSize;ne++)E(Y.location+ne,Gt/Y.locationSize,Rt,At,se*kt,(ze+Gt/Y.locationSize*ne)*kt,ue)}else{if(ot.isInstancedBufferAttribute){for(let Ct=0;Ct<Y.locationSize;Ct++)g(Y.location+Ct,ot.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Ct=0;Ct<Y.locationSize;Ct++)u(Y.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Ct=0;Ct<Y.locationSize;Ct++)E(Y.location+Ct,Gt/Y.locationSize,Rt,At,Gt*kt,Gt/Y.locationSize*Ct*kt,ue)}}else if(q!==void 0){let At=q[st];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(Y.location,At);break;case 3:i.vertexAttrib3fv(Y.location,At);break;case 4:i.vertexAttrib4fv(Y.location,At);break;default:i.vertexAttrib1fv(Y.location,At)}}}}_()}function C(){I();for(let O in n){let F=n[O];for(let U in F){let V=F[U];for(let $ in V){let K=V[$];for(let q in K)h(K[q].object),delete K[q];delete V[$]}}delete n[O]}}function T(O){if(n[O.id]===void 0)return;let F=n[O.id];for(let U in F){let V=F[U];for(let $ in V){let K=V[$];for(let q in K)h(K[q].object),delete K[q];delete V[$]}}delete n[O.id]}function x(O){for(let F in n){let U=n[F];for(let V in U){let $=U[V];if($[O.id]===void 0)continue;let K=$[O.id];for(let q in K)h(K[q].object),delete K[q];delete $[O.id]}}}function M(O){for(let F in n){let U=n[F],V=O.isInstancedMesh===!0?O.id:0,$=U[V];if($!==void 0){for(let K in $){let q=$[K];for(let st in q)h(q[st].object),delete q[st];delete $[K]}delete U[V],Object.keys(U).length===0&&delete n[F]}}}function I(){R(),a=!0,r!==s&&(r=s,d(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:u,disableUnusedAttributes:_}}function v0(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function a(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function o(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let m=0;m<h;m++)f+=d[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function _0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ri&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let M=x===Sn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==_n&&x!==Pn&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=e.precision!==void 0?e.precision:"highp",h=l(d);h!==d&&(_e("WebGLRenderer:",d,"not supported, using",h,"instead."),d=h);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&_e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&_e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),c=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),u=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:d,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:m,maxVertexTextures:c,maxTextureSize:v,maxCubemapSize:u,maxAttributes:g,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:w,maxSamples:C,samples:T}}function y0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ei,o=new we,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,f){let m=p.length!==0||f||n!==0||s;return s=f,n=p.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,f){e=h(p,f,0)},this.setState=function(p,f,m){let c=p.clippingPlanes,v=p.clipIntersection,u=p.clipShadows,g=i.get(p);if(!s||c===null||c.length===0||r&&!u)r?h(null):d();else{let _=r?0:n,E=_*4,w=g.clippingState||null;l.value=w,w=h(c,f,E,m);for(let C=0;C!==E;++C)w[C]=e[C];g.clippingState=w,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function d(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(p,f,m,c){let v=p!==null?p.length:0,u=null;if(v!==0){if(u=l.value,c!==!0||u===null){let g=m+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(u===null||u.length<g)&&(u=new Float32Array(g));for(let E=0,w=m;E!==v;++E,w+=4)a.copy(p[E]).applyMatrix4(_,o),a.normal.toArray(u,w),u[w+3]=a.constant}l.value=u,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,u}}var Dh=256,M0=3,S0=20,Qh=256,jh=16,b0=3,w0=new G,T0=new Se,ur=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new cl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=w0}=r,l=this._renderer;this._setSize(a);let d=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,f=l.autoClearColor,m=l.autoClearDepth,c=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(T0));let u=new sr(n,s,h);return u.position.copy(o),u.update(l,t),l.autoClear=p,l.autoClearColor=f,l.autoClearDepth=m,l.autoClearStencil=c,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(d,e)),this._applyPMREM(d),d}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Dh,al(t))}_fromTexture(t,e){t.mapping===zi||t.mapping===ns?this._setSize(t.image.length===0?Dh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=ul(t,!1,!1),n=Math.log2(t)-M0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ul(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=E0(),this._integrationMaterial=A0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-b0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Qh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=R0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function E0(){return hr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qh}u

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
	`)}function A0(){return hr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jh}},`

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
	`)}function R0(){return hr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${S0}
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
	`)}function C0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Qr||m===jr)if(t.has(f)){let c=t.get(f).texture;return o(c,f.mapping)}else{let c=f.image;if(c&&c.height>0){let v=new ua(c.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",d),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,c=m===Qr||m===jr,v=m===zi||m===ns;if(c||v){let u=e.get(f),g=u!==void 0?u.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ur(i)),u=c?n.fromEquirectangular(f,u):n.fromCubemap(f,u),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),u.texture;if(u!==void 0)return u.texture;{let _=f.image;return c&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new ur(i)),u=c?n.fromEquirectangular(f):n.fromCubemap(f),u.texture.pmremVersion=f.pmremVersion,e.set(f,u),f.addEventListener("dispose",h),u.texture):null}}}return f}function o(f,m){return m===Qr?f.mapping=zi:m===jr&&(f.mapping=ns),f}function l(f){let m=0,c=6;for(let v=0;v<c;v++)f[v]!==void 0&&m++;return m===c}function d(f){let m=f.target;m.removeEventListener("dispose",d);let c=t.get(m);c!==void 0&&(t.delete(m),c.dispose())}function h(f){let m=f.target;m.removeEventListener("dispose",h);let c=e.get(m);c!==void 0&&(e.delete(m),c.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function P0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function I0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(c=>delete s[c]);function o(c){l(c.target)}function l(c){c.index!==null&&t.remove(c.index);for(let u in c.attributes)t.remove(c.attributes[u]);c.removeEventListener("dispose",o),delete s[c.id],a.unregister(c);let v=r.get(c);v&&(t.remove(v),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function d(c,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(c){let v=c.attributes;for(let u in v)t.update(v[u],i.ARRAY_BUFFER)}function p(c){let v=c.index,u=c.attributes.position,g=0;if(u===void 0)return;let _=v!==null?v.count:u.count-1,E=u.count>=65535?Yi:er,w=new E(Math.ceil(_/3)*6,1),C=w.array;if(v!==null){let x=v.array;g=v.version;for(let M=0,I=0;M<_;M+=3){let R=x[M+0],O=x[M+1],F=x[M+2];C[I++]=R,C[I++]=O,C[I++]=O,C[I++]=F,C[I++]=F,C[I++]=R}}else{g=u.version;for(let x=0,M=0;x<_;x+=3){let I=x+0,R=x+1,O=x+2;C[M++]=I,C[M++]=R,C[M++]=R,C[M++]=O,C[M++]=O,C[M++]=I}}w.version=g;let T=r.get(c);T&&t.remove(T),r.set(c,w)}function f(c){let v=r.get(c);if(v){let u=c.index;u!==null&&v.version<u.version&&p(c)}else p(c);return r.get(c)}function m(){for(let c in s){let v=s[c].deref();v!==void 0&&l(v)}}return{get:d,update:h,getWireframeAttribute:f,dispose:m}}function D0(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,f){i.drawElements(n,f,r,p*a),e.update(f,n,1)}function d(p,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,p*a,m),e.update(f,n,m))}function h(p,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,p,0,m);let v=0;for(let u=0;u<m;u++)v+=f[u];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=d,this.renderMultiDraw=h}function L0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function F0(i,t,e){let n=new WeakMap,s=new qe;function r(a,o,l){let d=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==p){let I=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,c=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;m===!0&&(E=1),c===!0&&(E=2),v===!0&&(E=3);let w=o.attributes.position.count*E,C=1;w>t.maxTextureSize&&(C=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let T=new Float32Array(w*C*4*p),x=new Fr(T,w,C,p);x.type=Pn,x.needsUpdate=!0;let M=E*4;for(let R=0;R<p;R++){let O=u[R],F=g[R],U=_[R],V=w*C*4*R;for(let $=0;$<O.count;$++){let K=$*M;m===!0&&(s.fromBufferAttribute(O,$),T[V+K+0]=s.x,T[V+K+1]=s.y,T[V+K+2]=s.z,T[V+K+3]=0),c===!0&&(s.fromBufferAttribute(F,$),T[V+K+4]=s.x,T[V+K+5]=s.y,T[V+K+6]=s.z,T[V+K+7]=0),v===!0&&(s.fromBufferAttribute(U,$),T[V+K+8]=s.x,T[V+K+9]=s.y,T[V+K+10]=s.z,T[V+K+11]=U.itemSize===4?s.w:1)}}f={count:p,texture:x,size:new Vt(w,C)},n.set(o,f),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let v=0;v<d.length;v++)m+=d[v];let c=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",c),l.getUniforms().setValue(i,"morphTargetInfluences",d)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function N0(i,t,e,n,s){let r=new WeakMap;function a(d){let h=s.render.frame,p=d.geometry,f=t.get(d,p);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),d.isInstancedMesh&&(d.hasEventListener("dispose",l)===!1&&d.addEventListener("dispose",l),r.get(d)!==h&&(e.update(d.instanceMatrix,i.ARRAY_BUFFER),d.instanceColor!==null&&e.update(d.instanceColor,i.ARRAY_BUFFER),r.set(d,h))),d.isSkinnedMesh){let m=d.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return f}function o(){r=new WeakMap}function l(d){let h=d.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var U0={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[vc]:"AGX_TONE_MAPPING",[_c]:"NEUTRAL_TONE_MAPPING",[xc]:"CUSTOM_TONE_MAPPING"};function B0(i,t,e,n,s,r){let a=new fn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,d=null,h=new Ve;h.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new pe([0,2,0,0,2,0],2));let p=new oo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ze(h,p),m=new Ms(-1,1,1,-1,0,1),c=null,v=null,u=!1,g,_=null,E=[],w=!1,C=performance.now();this.setSize=function(T,x){a.setSize(T,x),o!==null&&o.setSize(T,x),l!==null&&l.setSize(T,x);for(let M=0;M<E.length;M++){let I=E[M];I.setSize&&I.setSize(T,x)}},this.setEffects=function(T){E=T,w=E.length>0&&E[0].isRenderPass===!0;let x=a.width,M=a.height;E.length>0&&o===null&&(o=new fn(x,M,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(x,M,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&E.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&d===null&&(d=new ni(x,M),r===!0&&(d.format=Ti,d.type=Es)),a.dispose(),a.depthTexture=I?d:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<E.length;R++){let O=E[R];O.setSize&&O.setSize(x,M),I&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(d)}},this.begin=function(T,x){if(u||T.toneMapping===Yn&&E.length===0)return!1;if(_=x,x!==null){let M=x.width,I=x.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return w===!1&&T.setRenderTarget(a),g=T.toneMapping,T.toneMapping=Yn,!0},this.hasRenderPass=function(){return w},this.end=function(T){T.toneMapping=g,u=!0;let x=performance.now(),M=(x-C)/1e3;C=x;let I=a,R=o;for(let O=0;O<E.length;O++){let F=E[O];F.enabled!==!1&&(F.render(T,R,I,M),F.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(c!==T.outputColorSpace||v!==T.toneMapping){c=T.outputColorSpace,v=T.toneMapping,p.defines={},Oe.getTransfer(c)===Xe&&(p.defines.SRGB_TRANSFER="");let O=U0[v];O&&(p.defines[O]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,T.setRenderTarget(_),T.render(f,m),_=null,u=!1},this.isCompositing=function(){return u},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d!==null&&d.dispose(),h.dispose(),p.dispose()}}var td=new Tn,ed=new ni(1,1),nd=new Hr(1),id=new Fr,sd=new $i,rd=new kr,Lh=[],Fh=[],Nh=new Float32Array(16),Uh=new Float32Array(9),Bh=new Float32Array(4);function dr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function gn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function dl(i,t){let e=Fh[t];e===void 0&&(e=new Int32Array(t),Fh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function O0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2fv(this.addr,t),xn(e,t)}}function k0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gn(e,t))return;i.uniform3fv(this.addr,t),xn(e,t)}}function H0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4fv(this.addr,t),xn(e,t)}}function G0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),xn(e,n)}}function V0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Uh.set(n),i.uniformMatrix3fv(this.addr,!1,Uh),xn(e,n)}}function W0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xn(e,t)}else{if(gn(e,n))return;Nh.set(n),i.uniformMatrix4fv(this.addr,!1,Nh),xn(e,n)}}function X0(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2iv(this.addr,t),xn(e,t)}}function $0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3iv(this.addr,t),xn(e,t)}}function Y0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4iv(this.addr,t),xn(e,t)}}function Z0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gn(e,t))return;i.uniform2uiv(this.addr,t),xn(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gn(e,t))return;i.uniform3uiv(this.addr,t),xn(e,t)}}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gn(e,t))return;i.uniform4uiv(this.addr,t),xn(e,t)}}function fl(i){return i.version===0&&(i.compareFunction=Pc,i.needsUpdate=!0),i}function j0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fl(ed):r=td,e.setTexture2D(t||r,s)}function tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||sd,s)}function eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fl(nd):r=rd,e.setTextureCube(t||r,s)}function ng(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||id,s)}function ig(i){switch(i){case 5126:return O0;case 35664:return z0;case 35665:return k0;case 35666:return H0;case 35674:return G0;case 35675:return V0;case 35676:return W0;case 5124:case 35670:return X0;case 35667:case 35671:return q0;case 35668:case 35672:return $0;case 35669:case 35673:return Y0;case 5125:return Z0;case 36294:return J0;case 36295:return K0;case 36296:return Q0;case 35678:case 36198:case 36298:case 36306:case 35682:return j0;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(i,t){i.uniform1fv(this.addr,t)}function rg(i,t){let e=dr(t,this.size,2);i.uniform2fv(this.addr,e)}function ag(i,t){let e=dr(t,this.size,3);i.uniform3fv(this.addr,e)}function og(i,t){let e=dr(t,this.size,4);i.uniform4fv(this.addr,e)}function lg(i,t){let e=dr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function cg(i,t){let e=dr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ug(i,t){let e=dr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function hg(i,t){i.uniform1iv(this.addr,t)}function dg(i,t){i.uniform2iv(this.addr,t)}function fg(i,t){i.uniform3iv(this.addr,t)}function pg(i,t){i.uniform4iv(this.addr,t)}function mg(i,t){i.uniform1uiv(this.addr,t)}function gg(i,t){i.uniform2uiv(this.addr,t)}function xg(i,t){i.uniform3uiv(this.addr,t)}function vg(i,t){i.uniform4uiv(this.addr,t)}function _g(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fl(ed):a=td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function yg(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sd,r[a])}function Mg(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fl(nd):a=rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Sg(i,t,e){let n=this.cache,s=t.length,r=dl(e,s);gn(n,r)||(i.uniform1iv(this.addr,r),xn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||id,r[a])}function bg(i){switch(i){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return ug;case 5124:case 35670:return hg;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Sg}}var Gc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},Vc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}},Wc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},zc=/(\w+)(\])?(\[|\.)?/g;function Oh(i,t){i.seq.push(t),i.map[t.id]=t}function wg(i,t,e){let n=i.name,s=n.length;for(zc.lastIndex=0;;){let r=zc.exec(n),a=zc.lastIndex,o=r[1],l=r[2]==="]",d=r[3];if(l&&(o=o|0),d===void 0||d==="["&&a+2===s){Oh(e,d===void 0?new Gc(o,i,t):new Vc(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Wc(o),Oh(e,p)),e=p}}}var cr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);wg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Tg=37297,Eg=0;function Ag(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var kh=new we;function Rg(i){Oe._getMatrix(kh,Oe.workingColorSpace,i);let t=`mat3( ${kh.elements.map(e=>e.toFixed(4))} )`;switch(Oe.getTransfer(i)){case Dr:return[t,"LinearTransferOETF"];case Xe:return[t,"sRGBTransferOETF"];default:return _e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ag(i.getShaderSource(t),o)}else return r}function Cg(i,t){let e=Rg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Pg={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[vc]:"AgX",[_c]:"Neutral",[xc]:"Custom"};function Ig(i,t){let e=Pg[t];return e===void 0?(_e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ll=new G;function Dg(){Oe.getLuminanceCoefficients(ll);let i=ll.x.toFixed(4),t=ll.y.toFixed(4),e=ll.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ca).join(`
`)}function Fg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ca(i){return i!==""}function Gh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xc(i){return i.replace(Ug,Bg)}function Bg(i,t){let e=Le[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Xc(e)}var Og=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wh(i){return i.replace(Og,zg)}function zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var kg={[bs]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function Hg(i){return kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Gg={[ns]:"ENVMAP_MODE_REFRACTION"};function Vg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Gg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wg={[dc]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[hh]:"ENVMAP_BLENDING_ADD"};function Xg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Wg[i.combine]||"ENVMAP_BLENDING_NONE"}function qg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Hg(e),d=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Vg(e),p=Xg(e),f=Lg(e),m=Fg(r),c=s.createProgram(),v,u,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ca).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ca).join(`
`),u.length>0&&(u+=`
`)):(v=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ca).join(`
`),u=[Xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Le.tonemapping_pars_fragment:"",e.toneMapping!==Yn?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Le.colorspace_pars_fragment,Cg("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ca).join(`
`)),a=Xc(a),a=Gh(a,e),a=Vh(a,e),o=Xc(o),o=Gh(o,e),o=Vh(o,e),a=Wh(a),o=Wh(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",e.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let _=g+v+a,E=g+u+o,w=zh(s,s.VERTEX_SHADER,_),C=zh(s,s.FRAGMENT_SHADER,E);s.attachShader(c,w),s.attachShader(c,C),e.index0AttributeName!==void 0?s.bindAttribLocation(c,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(c,0,"position"),s.linkProgram(c);function T(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(c)||"",F=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(C)||"",V=O.trim(),$=F.trim(),K=U.trim(),q=!0,st=!0;if(s.getProgramParameter(c,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,c,w,C);else{let Y=Hh(s,w,"vertex"),ot=Hh(s,C,"fragment");ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(c,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+Y+`
`+ot)}else V!==""?_e("WebGLProgram: Program Info Log:",V):($===""||K==="")&&(st=!1);st&&(R.diagnostics={runnable:q,programLog:V,vertexShader:{log:$,prefix:v},fragmentShader:{log:K,prefix:u}})}s.deleteShader(w),s.deleteShader(C),x=new cr(s,c),M=Ng(s,c)}let x;this.getUniforms=function(){return x===void 0&&T(this),x};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(c,Tg)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(c),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=c,this.vertexShader=w,this.fragmentShader=C,this}var $g=0,qc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new $c(t),e.set(t,n)),n}},$c=class{constructor(t){this.id=$g++,this.code=t,this.usedTimes=0}};function Yg(i){return i===Ei||i===sa||i===ra}function Zg(i,t,e,n,s,r){let a=new Nr,o=new qc,l=new Set,d=[],h=new Map,p=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function c(x,M,I,R,O,F){let U=R.fog,V=O.geometry,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,q=t.get(x.envMap||$,K),st=f[x.type],Y=n.precision;x.precision!==null&&(Y=n.getMaxPrecision(x.precision),Y!==x.precision&&_e("WebGLProgram.getParameters:",x.precision,"not supported, using",Y,"instead."));let ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,At=ot!==void 0?ot.length:0,Gt=0;V.morphAttributes.position!==void 0&&(Gt=1),V.morphAttributes.normal!==void 0&&(Gt=2),V.morphAttributes.color!==void 0&&(Gt=3);let Ee,Q,Rt,kt;if(st){let Ft=Ri[st];Ee=Ft.vertexShader,Q=Ft.fragmentShader}else{Ee=x.vertexShader,Q=x.fragmentShader;let Ft=o.getVertexShaderStage(x),be=o.getFragmentShaderStage(x);o.update(x,Ft,be),Rt=Ft.id,kt=be.id}let ue=i.getRenderTarget(),Ct=i.state.buffers.depth.getReversed(),se=O.isInstancedMesh===!0,ze=O.isBatchedMesh===!0,ne=!!x.map,Re=!!x.matcap,Ue=!!q,j=Ue&&q.isPMREMTexture===!0,gt=!!x.aoMap,_t=!!x.lightMap,Yt=!!x.bumpMap&&x.wireframe===!1,zt=!!x.normalMap,Qt=!!x.displacementMap,ie=!!x.emissiveMap,oe=!!x.metalnessMap,De=!!x.roughnessMap,ke=x.anisotropy>0,z=x.clearcoat>0,Pe=x.diffuseRoughness>0,he=x.dispersion>0,Ce=x.retroreflectivity>0,pt=x.iridescence>0,ye=x.sheen>0,Zt=x.transmission>0,fe=ke&&!!x.anisotropyMap,A=z&&!!x.clearcoatMap,S=z&&!!x.clearcoatNormalMap,W=z&&!!x.clearcoatRoughnessMap,dt=Pe&&!!x.diffuseRoughnessMap,rt=pt&&!!x.iridescenceMap,St=pt&&!!x.iridescenceThicknessMap,Dt=ye&&!!x.sheenColorMap,it=ye&&!!x.sheenRoughnessMap,nt=!!x.specularMap,wt=!!x.specularColorMap,Xt=!!x.specularIntensityMap,N=Zt&&!!x.transmissionMap,et=Zt&&!!x.thicknessMap,ut=!!x.gradientMap,vt=!!x.alphaMap,Pt=x.alphaTest>0,Tt=!!x.alphaHash,Kt=!!x.extensions,lt=Yn;x.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ge=j?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Jt={shaderID:st,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:Q,defines:x.defines,customVertexShaderID:Rt,customFragmentShaderID:kt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:Y,batching:ze,batchingColor:ze&&O._colorsTexture!==null,instancing:se,instancingColor:se&&O.instanceColor!==null,instancingMorph:se&&O.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Oe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ne,matcap:Re,envMap:Ue,envMapMode:Ue&&q.mapping,envMapPMREM:j,envMapMaxLod:j?ge.length-1:null,envMapSize:j?ge[0].width:null,aoMap:gt,lightMap:_t,bumpMap:Yt,normalMap:zt,displacementMap:Qt,emissiveMap:ie,normalMapObjectSpace:zt&&x.normalMapType===ph,normalMapTangentSpace:zt&&x.normalMapType===rl,packedNormalMap:zt&&x.normalMapType===rl&&Yg(x.normalMap.format),metalnessMap:oe,roughnessMap:De,anisotropy:ke,anisotropyMap:fe,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:W,diffuseRoughness:Pe,diffuseRoughnessMap:dt,dispersion:he,retroreflection:Ce,iridescence:pt,iridescenceMap:rt,iridescenceThicknessMap:St,sheen:ye,sheenColorMap:Dt,sheenRoughnessMap:it,specularMap:nt,specularColorMap:wt,specularIntensityMap:Xt,transmission:Zt,transmissionMap:N,thicknessMap:et,gradientMap:ut,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:vt,alphaTest:Pt,alphaHash:Tt,combine:x.combine,mapUv:ne&&m(x.map.channel),aoMapUv:gt&&m(x.aoMap.channel),lightMapUv:_t&&m(x.lightMap.channel),bumpMapUv:Yt&&m(x.bumpMap.channel),normalMapUv:zt&&m(x.normalMap.channel),displacementMapUv:Qt&&m(x.displacementMap.channel),emissiveMapUv:ie&&m(x.emissiveMap.channel),metalnessMapUv:oe&&m(x.metalnessMap.channel),roughnessMapUv:De&&m(x.roughnessMap.channel),anisotropyMapUv:fe&&m(x.anisotropyMap.channel),clearcoatMapUv:A&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&m(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:dt&&m(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:it&&m(x.sheenRoughnessMap.channel),specularMapUv:nt&&m(x.specularMap.channel),specularColorMapUv:wt&&m(x.specularColorMap.channel),specularIntensityMapUv:Xt&&m(x.specularIntensityMap.channel),transmissionMapUv:N&&m(x.transmissionMap.channel),thicknessMapUv:et&&m(x.thicknessMap.channel),alphaMapUv:vt&&m(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(zt||ke),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(ne||vt),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&zt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:Ct,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:ne&&x.map.isVideoTexture===!0&&Oe.getTransfer(x.map.colorSpace)===Xe,decodeVideoTextureEmissive:ie&&x.emissiveMap.isVideoTexture===!0&&Oe.getTransfer(x.emissiveMap.colorSpace)===Xe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===un,flipSided:x.side===mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function v(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)M.push(I),M.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(u(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function u(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let M=f[x.type],I;if(M){let R=Ri[M];I=oa.clone(R.uniforms)}else I=x.uniforms;return I}function E(x,M){let I=h.get(M);return I!==void 0?++I.usedTimes:(I=new qg(i,M,x,s),d.push(I),h.set(M,I)),I}function w(x){if(--x.usedTimes===0){let M=d.indexOf(x);d[M]=d[d.length-1],d.pop(),h.delete(x.cacheKey),x.destroy()}}function C(x){o.remove(x)}function T(){o.dispose()}return{getParameters:c,getProgramCacheKey:v,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:C,programs:d,dispose:T}}function Jg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Kg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,c,v,u,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:m,material:c,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:u,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=m,_.material=c,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=u,_.group=g),t++,_}function l(f,m,c,v,u,g,_){_.reversedDepth===!0&&(u=-u);let E=o(f,m,c,v,u,g);c.transmission>0?n.push(E):c.transparent===!0?s.push(E):e.push(E)}function d(f,m,c,v,u,g){let _=o(f,m,c,v,u,g);c.transmission>0?n.unshift(_):c.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,m){e.length>1&&e.sort(f||Kg),n.length>1&&n.sort(m||qh),s.length>1&&s.sort(m||qh)}function p(){for(let f=t,m=i.length;f<m;f++){let c=i[f];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:d,finish:p,sort:h}}function Qg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new $h,i.set(n,[a])):s>=r.length?(a=new $h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function jg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Se};break;case"SpotLight":e={position:new G,direction:new G,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function tx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ex=0;function nx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ix(i){let t=new jg,e=tx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new Be,a=new Be;function o(d){let h=0,p=0,f=0,m=0,c=0,v=0,u=0,g=0,_=0,E=0,w=0,C=0,T=0,x=0,M=0,I=0;d.sort(nx);for(let O=0,F=d.length;O<F;O++){let U=d[O],V=U.color,$=U.intensity,K=U.distance,q=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Ei?q=U.shadow.map.texture:q=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=V.r*$,p+=V.g*$,f+=V.b*$;else if(U.isSunLight){let st=t.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,ot=e.get(U);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),n.sunShadow[c]=ot,n.sunShadowMap[c]=q;let At=Y.getViewportCount();for(let Gt=0;Gt<At;Gt++)n.sunShadowMatrix[v+Gt]=Y.getMatrix(Gt),n.sunShadowCascade[v+Gt]=Y._cascadeData[Gt];v+=At,c++}n.sun[m]=st,m++}else if(U.isDirectionalLight){let st=t.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let Y=U.shadow,ot=e.get(U);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,n.directionalShadow[u]=ot,n.directionalShadowMap[u]=q,n.directionalShadowMatrix[u]=U.shadow.matrix,C++}n.directional[u]=st,u++}else if(U.isSpotLight){let st=t.get(U);st.position.setFromMatrixPosition(U.matrixWorld),st.color.copy(V).multiplyScalar($),st.distance=K,st.coneCos=Math.cos(U.angle),st.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),st.decay=U.decay,n.spot[_]=st;let Y=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,Y.updateMatrices(U),U.castShadow&&I++),n.spotLightMatrix[_]=Y.matrix,U.castShadow){let ot=e.get(U);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,n.spotShadow[_]=ot,n.spotShadowMap[_]=q,x++}_++}else if(U.isRectAreaLight){let st=t.get(U);st.color.copy(V).multiplyScalar($),st.halfWidth.set(U.width*.5,0,0),st.halfHeight.set(0,U.height*.5,0),n.rectArea[E]=st,E++}else if(U.isPointLight){let st=t.get(U);if(st.color.copy(U.color).multiplyScalar(U.intensity),st.distance=U.distance,st.decay=U.decay,U.castShadow){let Y=U.shadow,ot=e.get(U);ot.shadowIntensity=Y.intensity,ot.shadowBias=Y.bias,ot.shadowNormalBias=Y.normalBias,ot.shadowRadius=Y.radius,ot.shadowMapSize=Y.mapSize,ot.shadowCameraNear=Y.camera.near,ot.shadowCameraFar=Y.camera.far,n.pointShadow[g]=ot,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=U.shadow.matrix,T++}n.point[g]=st,g++}else if(U.isHemisphereLight){let st=t.get(U);st.skyColor.copy(U.color).multiplyScalar($),st.groundColor.copy(U.groundColor).multiplyScalar($),n.hemi[w]=st,w++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ht.LTC_FLOAT_1,n.rectAreaLTC2=Ht.LTC_FLOAT_2):(n.rectAreaLTC1=Ht.LTC_HALF_1,n.rectAreaLTC2=Ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=f;let R=n.hash;(R.sunLength!==m||R.directionalLength!==u||R.pointLength!==g||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==w||R.numSunShadows!==c||R.numDirectionalShadows!==C||R.numPointShadows!==T||R.numSpotShadows!==x||R.numSpotMaps!==M)&&(n.sun.length=m,n.directional.length=u,n.spot.length=_,n.rectArea.length=E,n.point.length=g,n.hemi.length=w,n.sunShadow.length=c,n.sunShadowMap.length=c,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=m,R.directionalLength=u,R.pointLength=g,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=w,R.numSunShadows=c,R.numDirectionalShadows=C,R.numPointShadows=T,R.numSpotShadows=x,R.numSpotMaps=M,n.version=ex++)}function l(d,h){let p=0,f=0,m=0,c=0,v=0,u=0,g=h.matrixWorldInverse;for(let _=0,E=d.length;_<E;_++){let w=d[_];if(w.isSunLight){let C=n.sun[p];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),p++}else if(w.isDirectionalLight){let C=n.directional[f];C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),f++}else if(w.isSpotLight){let C=n.spot[c];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),c++}else if(w.isRectAreaLight){let C=n.rectArea[v];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(w.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(w.width*.5,0,0),C.halfHeight.set(0,w.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),v++}else if(w.isPointLight){let C=n.point[m];C.position.setFromMatrixPosition(w.matrixWorld),C.position.applyMatrix4(g),m++}else if(w.isHemisphereLight){let C=n.hemi[u];C.direction.setFromMatrixPosition(w.matrixWorld),C.direction.transformDirection(g),u++}}}return{setup:o,setupView:l,state:n}}function Yh(i){let t=new ix(i),e=[],n=[],s=[];function r(p){h.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,f)=>p.priority-f.priority||p.id-f.id)}function d(p){t.setupView(e,p)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:d,pushLight:a,pushShadow:o}}function sx(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yh(i),t.set(s,[o])):r>=a.length?(o=new Yh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],lx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Zh=new Be,la=new G,kc=new G;function cx(i,t,e){let n=new Zi,s=new Vt,r=new Vt,a=new qe,o=new ys,l=new lo,d={},h=e.maxTextureSize,p={[es]:mn,[mn]:es,[un]:un},f=new Ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let c=new Ve;c.setAttribute("position",new dn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ze(c,f),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(T,x,M){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||T.length===0)return;this.type===$u&&(_e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),F=i.state;F.setBlending(ws),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach($=>$.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,$=T.length;V<$;V++){let K=T[V],q=K.shadow;if(q===void 0){_e("WebGLShadowMap:",K,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let st=q.getFrameExtents();s.multiply(st),r.copy(q.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/st.x),s.x=r.x*st.x,q.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/st.y),s.y=r.y*st.y,q.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=Y,q.map===null||U===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===rr){if(K.isPointLight){_e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new fn(s.x,s.y,{format:Ei,type:Sn,minFilter:pn,magFilter:pn,generateMipmaps:!1}),q.map.texture.name=K.name+".shadowMap",q.map.depthTexture=new ni(s.x,s.y,Pn),q.map.depthTexture.name=K.name+".shadowMapDepth",q.map.depthTexture.format=_i,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on}else K.isPointLight?(q.map=new ua(s.x),q.map.depthTexture=new Hr(s.x,Hn)):(q.map=new fn(s.x,s.y),q.map.depthTexture=new ni(s.x,s.y,Hn)),q.map.depthTexture.name=K.name+".shadowMap",q.map.depthTexture.format=_i,this.type===bs?(q.map.depthTexture.compareFunction=Y?Cc:Rc,q.map.depthTexture.minFilter=pn,q.map.depthTexture.magFilter=pn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=on,q.map.depthTexture.magFilter=on);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let ot=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();K.isPointLight!==!0&&q.updateMatrices(K,M);let At=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:M.layers;for(let Gt=0;Gt<ot;Gt++){let Ee=q.getCamera(Gt);if(K.isPointLight){let Q=q.camera,Rt=q.matrix,kt=K.distance||Q.far;kt!==Q.far&&(Q.far=kt,Q.updateProjectionMatrix()),la.setFromMatrixPosition(K.matrixWorld),Q.position.copy(la),kc.copy(Q.position),kc.add(ox[Gt]),Q.up.copy(lx[Gt]),Q.lookAt(kc),Q.updateMatrixWorld(),Rt.makeTranslation(-la.x,-la.y,-la.z),Zh.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(Zh,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,Gt),i.clear();else{Gt===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(Gt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),F.viewport(a)}n=q.getFrustum(Gt),w(x,M,Ee,K,At,this.type)}q.isPointLightShadow!==!0&&this.type===rr&&_(q,M),q.needsUpdate=!1}g=this.type,u.needsUpdate=!1,i.setRenderTarget(I,R,O)};function _(T,x){let M=t.update(v);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null?T.mapPass=new fn(s.x,s.y,{format:Ei,type:Sn}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(x,null,M,m,v,null)}function E(T,x,M,I){let R=null,O=M.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(O!==void 0)R=O;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let F=R.uuid,U=x.uuid,V=d[F];V===void 0&&(V={},d[F]=V);let $=V[U];$===void 0&&($=R.clone(),V[U]=$,x.addEventListener("dispose",C)),R=$}if(R.visible=x.visible,R.wireframe=x.wireframe,I===rr?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:p[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let F=i.properties.get(R);F.light=M}return R}function w(T,x,M,I,R,O){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&O===rr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,T.matrixWorld);let V=t.update(T),$=T.material;if(Array.isArray($)){let K=V.groups;for(let q=0,st=K.length;q<st;q++){let Y=K[q],ot=$[Y.materialIndex];if(ot&&ot.visible){let At=E(T,ot,I,O);T.onBeforeShadow(i,T,x,M,V,At,Y),i.renderBufferDirect(M,null,V,At,T,Y),T.onAfterShadow(i,T,x,M,V,At,Y)}}}else if($.visible){let K=E(T,$,I,O);T.onBeforeShadow(i,T,x,M,V,K,null),i.renderBufferDirect(M,null,V,K,T,null),T.onAfterShadow(i,T,x,M,V,K,null)}}let U=T.children;for(let V=0,$=U.length;V<$;V++)w(U[V],x,M,I,R,O)}function C(T){T.target.removeEventListener("dispose",C);for(let M in d){let I=d[M],R=T.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function ux(i,t){function e(){let N=!1,et=new qe,ut=null,vt=new qe(0,0,0,0);return{setMask:function(Pt){ut!==Pt&&!N&&(i.colorMask(Pt,Pt,Pt,Pt),ut=Pt)},setLocked:function(Pt){N=Pt},setClear:function(Pt,Tt,Kt,lt,ge){ge===!0&&(Pt*=lt,Tt*=lt,Kt*=lt),et.set(Pt,Tt,Kt,lt),vt.equals(et)===!1&&(i.clearColor(Pt,Tt,Kt,lt),vt.copy(et))},reset:function(){N=!1,ut=null,vt.set(-1,0,0,0)}}}function n(){let N=!1,et=!1,ut=null,vt=null,Pt=null;return{setReversed:function(Tt){if(et!==Tt){let Kt=t.get("EXT_clip_control");Tt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),et=Tt;let lt=Pt;Pt=null,this.setClear(lt)}},getReversed:function(){return et},setTest:function(Tt){Tt?Ct(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Tt){ut!==Tt&&!N&&(i.depthMask(Tt),ut=Tt)},setFunc:function(Tt){if(et&&(Tt=Th[Tt]),vt!==Tt){switch(Tt){case Xa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case $a:i.depthFunc(i.LESS);break;case Ys:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case Za:i.depthFunc(i.GEQUAL);break;case Ja:i.depthFunc(i.GREATER);break;case Ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}vt=Tt}},setLocked:function(Tt){N=Tt},setClear:function(Tt){Pt!==Tt&&(Pt=Tt,et&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){N=!1,ut=null,vt=null,Pt=null,et=!1}}}function s(){let N=!1,et=null,ut=null,vt=null,Pt=null,Tt=null,Kt=null,lt=null,ge=null;return{setTest:function(Jt){N||(Jt?Ct(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(Jt){et!==Jt&&!N&&(i.stencilMask(Jt),et=Jt)},setFunc:function(Jt,Ft,be){(ut!==Jt||vt!==Ft||Pt!==be)&&(i.stencilFunc(Jt,Ft,be),ut=Jt,vt=Ft,Pt=be)},setOp:function(Jt,Ft,be){(Tt!==Jt||Kt!==Ft||lt!==be)&&(i.stencilOp(Jt,Ft,be),Tt=Jt,Kt=Ft,lt=be)},setLocked:function(Jt){N=Jt},setClear:function(Jt){ge!==Jt&&(i.clearStencil(Jt),ge=Jt)},reset:function(){N=!1,et=null,ut=null,vt=null,Pt=null,Tt=null,Kt=null,lt=null,ge=null}}}let r=new e,a=new n,o=new s,l={},d=new WeakMap,h={},p={},f={},m=new WeakMap,c=[],v=null,u=!1,g=null,_=null,E=null,w=null,C=null,T=null,x=null,M=new Se(0,0,0),I=0,R=!1,O=null,F=null,U=null,V=null,$=null,K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,st=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=st>=1):Y.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=st>=2);let ot=null,At={},Gt=i.getParameter(i.SCISSOR_BOX),Ee=i.getParameter(i.VIEWPORT),Q=new qe().fromArray(Gt),Rt=new qe().fromArray(Ee);function kt(N,et,ut,vt){let Pt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(N,Tt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Kt=0;Kt<ut;Kt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,vt,0,i.RGBA,i.UNSIGNED_BYTE,Pt):i.texImage2D(et+Kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Pt);return Tt}let ue={};ue[i.TEXTURE_2D]=kt(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=kt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=kt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=kt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ct(i.DEPTH_TEST),a.setFunc(Ys),zt(!1),Qt(lc),Ct(i.CULL_FACE),_t(ws);function Ct(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function se(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function ze(N,et){return N===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===et&&f[i.READ_FRAMEBUFFER]===et?!1:(i.bindFramebuffer(i.FRAMEBUFFER,et),f[i.DRAW_FRAMEBUFFER]=et,f[i.READ_FRAMEBUFFER]=et,!0):f[N]===et?!1:(i.bindFramebuffer(N,et),f[N]=et,!0)}function ne(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),f[N]||null}function Re(N,et){let ut=c,vt=!1;if(N){ut=m.get(et),ut===void 0&&(ut=[],m.set(et,ut));let Pt=N.textures;if(ut.length!==Pt.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Kt=Pt.length;Tt<Kt;Tt++)ut[Tt]=i.COLOR_ATTACHMENT0+Tt;ut.length=Pt.length,vt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,vt=!0);vt&&i.drawBuffers(ut)}function Ue(N){return v!==N?(i.useProgram(N),v=N,!0):!1}let j={[Ts]:i.FUNC_ADD,[Yu]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};j[Ju]=i.MIN,j[Ku]=i.MAX;let gt={[Qu]:i.ZERO,[si]:i.ONE,[ju]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[rh]:i.SRC_ALPHA_SATURATE,[ih]:i.DST_COLOR,[eh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[$n]:i.ONE_MINUS_SRC_ALPHA,[sh]:i.ONE_MINUS_DST_COLOR,[nh]:i.ONE_MINUS_DST_ALPHA,[ah]:i.CONSTANT_COLOR,[oh]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[ch]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(N,et,ut,vt,Pt,Tt,Kt,lt,ge,Jt){if(N===ws){u===!0&&(se(i.BLEND),u=!1);return}if(u===!1&&(Ct(i.BLEND),u=!0),N!==ii){if(N!==g||Jt!==R){if((_!==Ts||C!==Ts)&&(i.blendEquation(i.FUNC_ADD),_=Ts,C=Ts),Jt)switch(N){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFunc(i.ONE,i.ONE);break;case cc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ve("WebGLState: Invalid blending: ",N);break}else switch(N){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cc:ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uc:ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ve("WebGLState: Invalid blending: ",N);break}E=null,w=null,T=null,x=null,M.set(0,0,0),I=0,g=N,R=Jt}return}Pt=Pt||et,Tt=Tt||ut,Kt=Kt||vt,(et!==_||Pt!==C)&&(i.blendEquationSeparate(j[et],j[Pt]),_=et,C=Pt),(ut!==E||vt!==w||Tt!==T||Kt!==x)&&(i.blendFuncSeparate(gt[ut],gt[vt],gt[Tt],gt[Kt]),E=ut,w=vt,T=Tt,x=Kt),(lt.equals(M)===!1||ge!==I)&&(i.blendColor(lt.r,lt.g,lt.b,ge),M.copy(lt),I=ge),g=N,R=!1}function Yt(N,et){N.side===un?se(i.CULL_FACE):Ct(i.CULL_FACE);let ut=N.side===mn;et&&(ut=!ut),zt(ut),N.blending===ar&&N.transparent===!1?_t(ws):_t(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let vt=N.stencilWrite;o.setTest(vt),vt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),oe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){O!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),O=N)}function Qt(N){N!==Xu?(Ct(i.CULL_FACE),N!==F&&(N===lc?i.cullFace(i.BACK):N===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),F=N}function ie(N){N!==U&&(q&&i.lineWidth(N),U=N)}function oe(N,et,ut){N?(Ct(i.POLYGON_OFFSET_FILL),(V!==et||$!==ut)&&(V=et,$=ut,a.getReversed()&&(et=-et,ut=-ut),i.polygonOffset(et,ut))):se(i.POLYGON_OFFSET_FILL)}function De(N){N?Ct(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function ke(N){N===void 0&&(N=i.TEXTURE0+K-1),ot!==N&&(i.activeTexture(N),ot=N)}function z(N,et,ut){ut===void 0&&(ot===null?ut=i.TEXTURE0+K-1:ut=ot);let vt=At[ut];vt===void 0&&(vt={type:void 0,texture:void 0},At[ut]=vt),(vt.type!==N||vt.texture!==et)&&(ot!==ut&&(i.activeTexture(ut),ot=ut),i.bindTexture(N,et||ue[N]),vt.type=N,vt.texture=et)}function Pe(){let N=At[ot];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function he(){try{i.compressedTexImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function Ce(){try{i.compressedTexImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function ye(){try{i.texSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function Zt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function A(){try{i.texStorage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function S(){try{i.texStorage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function W(){try{i.texImage2D(...arguments)}catch(N){ve("WebGLState:",N)}}function dt(){try{i.texImage3D(...arguments)}catch(N){ve("WebGLState:",N)}}function rt(N){return p[N]!==void 0?p[N]:i.getParameter(N)}function St(N,et){p[N]!==et&&(i.pixelStorei(N,et),p[N]=et)}function Dt(N){Q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function it(N){Rt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Rt.copy(N))}function nt(N,et){let ut=d.get(et);ut===void 0&&(ut=new WeakMap,d.set(et,ut));let vt=ut.get(N);vt===void 0&&(vt=i.getUniformBlockIndex(et,N.name),i.uniformBlockBinding(et,vt,vt),ut.set(N,vt))}function wt(N,et,ut){let Pt=d.get(et).get(N);l[Pt]!==ut&&(i.bindBufferBase(i.UNIFORM_BUFFER,Pt,ut),l[Pt]=ut)}function Xt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},ot=null,At={},f={},l={},m=new WeakMap,c=[],v=null,u=!1,g=null,_=null,E=null,w=null,C=null,T=null,x=null,M=new Se(0,0,0),I=0,R=!1,O=null,F=null,U=null,V=null,$=null,Q.set(0,0,i.canvas.width,i.canvas.height),Rt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ct,disable:se,bindFramebuffer:ze,getBoundFramebuffer:ne,drawBuffers:Re,useProgram:Ue,setBlending:_t,setMaterial:Yt,setFlipSided:zt,setCullFace:Qt,setLineWidth:ie,setPolygonOffset:oe,setScissorTest:De,activeTexture:ke,bindTexture:z,unbindTexture:Pe,compressedTexImage2D:he,compressedTexImage3D:Ce,texImage2D:W,texImage3D:dt,pixelStorei:St,getParameter:rt,updateUBOMapping:nt,uniformBlockBinding:wt,texStorage2D:A,texStorage3D:S,texSubImage2D:pt,texSubImage3D:ye,compressedTexSubImage2D:Zt,compressedTexSubImage3D:fe,scissor:Dt,viewport:it,reset:Xt}}function hx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Vt,h=new WeakMap,p=new Set,f,m=new WeakMap,c=new Set,v=new FinalizationRegistry(A=>c.delete(A)),u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return u?new OffscreenCanvas(A,S):Lr("canvas")}function _(A,S,W){let dt=1,rt=fe(A);if((rt.width>W||rt.height>W)&&(dt=W/Math.max(rt.width,rt.height)),dt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let St=Math.floor(dt*rt.width),Dt=Math.floor(dt*rt.height);f===void 0&&(f=g(St,Dt));let it=S?g(St,Dt):f;return it.width=St,it.height=Dt,it.getContext("2d").drawImage(A,0,0,St,Dt),_e("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+St+"x"+Dt+")."),it}else return"data"in A&&_e("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),A;return A}function E(A){return A.type===Pn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function w(A){i.generateMipmap(A)}function C(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(A,S,W,dt,rt,St=!1){if(A!==null){if(i[A]!==void 0)return i[A];_e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Dt;dt&&(Dt=t.get("EXT_texture_norm16"),Dt||_e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===i.RED&&(W===i.FLOAT&&(it=i.R32F),W===i.HALF_FLOAT&&(it=i.R16F),W===i.UNSIGNED_BYTE&&(it=i.R8),W===i.UNSIGNED_SHORT&&Dt&&(it=Dt.R16_EXT),W===i.SHORT&&Dt&&(it=Dt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.R8UI),W===i.UNSIGNED_SHORT&&(it=i.R16UI),W===i.UNSIGNED_INT&&(it=i.R32UI),W===i.BYTE&&(it=i.R8I),W===i.SHORT&&(it=i.R16I),W===i.INT&&(it=i.R32I)),S===i.RG&&(W===i.FLOAT&&(it=i.RG32F),W===i.HALF_FLOAT&&(it=i.RG16F),W===i.UNSIGNED_BYTE&&(it=i.RG8),W===i.UNSIGNED_SHORT&&Dt&&(it=Dt.RG16_EXT),W===i.SHORT&&Dt&&(it=Dt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RG8UI),W===i.UNSIGNED_SHORT&&(it=i.RG16UI),W===i.UNSIGNED_INT&&(it=i.RG32UI),W===i.BYTE&&(it=i.RG8I),W===i.SHORT&&(it=i.RG16I),W===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGB8UI),W===i.UNSIGNED_SHORT&&(it=i.RGB16UI),W===i.UNSIGNED_INT&&(it=i.RGB32UI),W===i.BYTE&&(it=i.RGB8I),W===i.SHORT&&(it=i.RGB16I),W===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),W===i.UNSIGNED_INT&&(it=i.RGBA32UI),W===i.BYTE&&(it=i.RGBA8I),W===i.SHORT&&(it=i.RGBA16I),W===i.INT&&(it=i.RGBA32I)),S===i.RGB&&(W===i.UNSIGNED_SHORT&&Dt&&(it=Dt.RGB16_EXT),W===i.SHORT&&Dt&&(it=Dt.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(it=i.R11F_G11F_B10F)),S===i.RGBA){let nt=St?Dr:Oe.getTransfer(rt);W===i.FLOAT&&(it=i.RGBA32F),W===i.HALF_FLOAT&&(it=i.RGBA16F),W===i.UNSIGNED_BYTE&&(it=nt===Xe?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&Dt&&(it=Dt.RGBA16_EXT),W===i.SHORT&&Dt&&(it=Dt.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(A,S){let W;return A?S===null||S===Hn||S===Es?W=i.DEPTH24_STENCIL8:S===Pn?W=i.DEPTH32F_STENCIL8:S===or&&(W=i.DEPTH24_STENCIL8,_e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hn||S===Es?W=i.DEPTH_COMPONENT24:S===Pn?W=i.DEPTH_COMPONENT32F:S===or&&(W=i.DEPTH_COMPONENT16),W}function M(A,S){return E(A)===!0||A.isFramebufferTexture&&A.minFilter!==on&&A.minFilter!==pn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function I(A){let S=new WeakRef(A);n.get(A).__ref=S,c.add(S),v.register(A,S,S)}function R(A){let S=n.get(A).__ref;S!==void 0&&(c.delete(S),v.unregister(S))}function O(A){U(A.target)}function F(A){V(A.target)}function U(A){A.removeEventListener("dispose",O),R(A),K(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&p.delete(A)}function V(A){A.removeEventListener("dispose",F),R(A),st(A)}function $(){for(let A of c){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?V(S):U(S))}c.clear(),p.clear()}function K(A){let S=n.get(A);if(S.__webglInit===void 0)return;let W=A.source,dt=m.get(W);if(dt){let rt=dt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&q(A),Object.keys(dt).length===0&&m.delete(W)}n.remove(A)}function q(A){let S=n.get(A);i.deleteTexture(S.__webglTexture);let W=A.source,dt=m.get(W);delete dt[S.__cacheKey],a.memory.textures--}function st(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let W=A.depthTexture;if(W&&W.renderTarget===A&&U(W),A.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let St=0;St<S.__webglFramebuffer[rt].length;St++)i.deleteFramebuffer(S.__webglFramebuffer[rt][St]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let dt=A.textures;for(let rt=0,St=dt.length;rt<St;rt++){let Dt=n.get(dt[rt]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(dt[rt])}n.remove(A)}let Y=0;function ot(){Y=0}function At(){return Y}function Gt(A){Y=A}function Ee(){let A=Y;return A>=s.maxTextures&&_e("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,A}function Q(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function Rt(A,S){let W=n.get(A);if(A.isVideoTexture&&ye(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&W.__version!==A.version){let dt=A.image;if(dt===null)_e("WebGLRenderer: Texture marked for update but no image data found.");else if(dt.complete===!1)_e("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(W,A,S);return}}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+S)}function kt(A,S){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){_t(W,A,S);return}else A.isExternalTexture&&(W.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+S)}function ue(A,S){let W=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&W.__version!==A.version){_t(W,A,S);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+S)}function Ct(A,S){let W=n.get(A);if(A.version>0&&W.__version!==A.version){Yt(W,A,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+S)}let se={[Zs]:i.REPEAT,[xi]:i.CLAMP_TO_EDGE,[Qa]:i.MIRRORED_REPEAT},ze={[on]:i.NEAREST,[So]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[pn]:i.LINEAR,[dh]:i.LINEAR_MIPMAP_NEAREST,[ki]:i.LINEAR_MIPMAP_LINEAR},ne={[gh]:i.NEVER,[Pc]:i.ALWAYS,[xh]:i.LESS,[Rc]:i.LEQUAL,[vh]:i.EQUAL,[Cc]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function Re(A,S){let W=S.magFilter,dt=S.minFilter;if(S.type===Pn&&S.format!==_i&&S.format!==Ti&&t.has("OES_texture_float_linear")===!1&&((W!==on||dt!==on&&dt!==So)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=on,dt=dt!==on&&dt!==pn&&S.mipmaps.length>0?So:on),i.texParameteri(A,i.TEXTURE_WRAP_S,se[S.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,se[S.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,se[S.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ze[W]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ze[dt]),S.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ne[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===on||S.minFilter!==Mc&&S.minFilter!==ki||S.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ue(A,S){let W=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",O),I(S));let dt=S.source,rt=m.get(dt);rt===void 0&&(rt={},m.set(dt,rt));let St=Q(S);if(St!==A.__cacheKey){rt[St]===void 0&&(rt[St]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,W=!0),rt[St].usedTimes++;let Dt=rt[A.__cacheKey];Dt!==void 0&&(rt[A.__cacheKey].usedTimes--,Dt.usedTimes===0&&q(S)),A.__cacheKey=St,A.__webglTexture=rt[St].texture}return W}function j(A,S,W){return Math.floor(Math.floor(A/W)/S)}function gt(A,S,W,dt){let St=A.updateRanges;if(St.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,W,dt,S.data);else{St.sort((Xt,N)=>Xt.start-N.start);let Dt=0;for(let Xt=1;Xt<St.length;Xt++){let N=St[Dt],et=St[Xt],ut=N.start+N.count,vt=j(et.start,S.width,4),Pt=j(N.start,S.width,4);et.start<=ut+1&&vt===Pt&&j(et.start+et.count-1,S.width,4)===vt?N.count=Math.max(N.count,et.start+et.count-N.start):(++Dt,St[Dt]=et)}St.length=Dt+1;let it=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),wt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Xt=0,N=St.length;Xt<N;Xt++){let et=St[Xt],ut=Math.floor(et.start/4),vt=Math.ceil(et.count/4),Pt=ut%S.width,Tt=Math.floor(ut/S.width),Kt=vt,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Tt,Kt,lt,W,dt,S.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,it),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,wt)}}function _t(A,S,W){let dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(dt=i.TEXTURE_3D);let rt=Ue(A,S),St=S.source;e.bindTexture(dt,A.__webglTexture,i.TEXTURE0+W);let Dt=n.get(St);if(St.version!==Dt.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let lt=Oe.getPrimaries(Oe.workingColorSpace),ge=S.colorSpace===ai?null:Oe.getPrimaries(S.colorSpace),Jt=S.colorSpace===ai||lt===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let nt=_(S.image,!1,s.maxTextureSize);nt=Zt(S,nt);let wt=r.convert(S.format,S.colorSpace),Xt=r.convert(S.type),N=T(S.internalFormat,wt,Xt,S.normalized,S.colorSpace,S.isVideoTexture);Re(dt,S);let et,ut=S.mipmaps,vt=S.isVideoTexture!==!0,Pt=Dt.__version===void 0||rt===!0,Tt=St.dataReady,Kt=M(S,nt);if(S.isDepthTexture)N=x(S.format===Ti,S.type),Pt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,wt,Xt,null));else if(S.isDataTexture)if(ut.length>0){vt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,ut[0].width,ut[0].height);for(let lt=0,ge=ut.length;lt<ge;lt++)et=ut[lt],vt?Tt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,wt,Xt,et.data):e.texImage2D(i.TEXTURE_2D,lt,N,et.width,et.height,0,wt,Xt,et.data);S.generateMipmaps=!1}else vt?(Pt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,nt.width,nt.height),Tt&&gt(S,nt,wt,Xt)):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,wt,Xt,nt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){vt&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,N,ut[0].width,ut[0].height,nt.depth);for(let lt=0,ge=ut.length;lt<ge;lt++)if(et=ut[lt],S.format!==ri)if(wt!==null)if(vt){if(Tt)if(S.layerUpdates.size>0){let Jt=Oc(et.width,et.height,S.format,S.type);for(let Ft of S.layerUpdates){let be=et.data.subarray(Ft*Jt/et.data.BYTES_PER_ELEMENT,(Ft+1)*Jt/et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,Ft,et.width,et.height,1,wt,be)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,nt.depth,wt,et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,N,et.width,et.height,nt.depth,0,et.data,0,0);else _e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?Tt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,et.width,et.height,nt.depth,wt,Xt,et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,N,et.width,et.height,nt.depth,0,wt,Xt,et.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{vt&&Pt&&e.texStorage2D(i.TEXTURE_2D,Kt,N,ut[0].width,ut[0].height);for(let lt=0,ge=ut.length;lt<ge;lt++)et=ut[lt],S.format!==ri?wt!==null?vt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,wt,et.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,N,et.width,et.height,0,et.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?Tt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,et.width,et.height,wt,Xt,et.data):e.texImage2D(i.TEXTURE_2D,lt,N,et.width,et.height,0,wt,Xt,et.data)}else if(S.isDataArrayTexture)if(vt){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,N,nt.width,nt.height,nt.depth),Tt)if(S.layerUpdates.size>0){let lt=Oc(nt.width,nt.height,S.format,S.type);for(let ge of S.layerUpdates){let Jt=nt.data.subarray(ge*lt/nt.data.BYTES_PER_ELEMENT,(ge+1)*lt/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,nt.width,nt.height,1,wt,Xt,Jt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,wt,Xt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,wt,Xt,nt.data);else if(S.isData3DTexture)vt?(Pt&&e.texStorage3D(i.TEXTURE_3D,Kt,N,nt.width,nt.height,nt.depth),Tt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,wt,Xt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,wt,Xt,nt.data);else if(S.isFramebufferTexture){if(Pt)if(vt)e.texStorage2D(i.TEXTURE_2D,Kt,N,nt.width,nt.height);else{let lt=nt.width,ge=nt.height;for(let Jt=0;Jt<Kt;Jt++)e.texImage2D(i.TEXTURE_2D,Jt,N,lt,ge,0,wt,Xt,null),lt>>=1,ge>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==lt){lt.appendChild(nt),p.add(S),lt.onpaint=be=>{let je=be.changedElements;for(let $e of p)je.includes($e.image)&&($e.needsUpdate=!0)},lt.requestPaint();return}let ge;try{ge=lt.getElementImageDefaultSize(nt)}catch(be){if(be.name!=="InvalidStateError")throw be;lt.requestPaint();return}let Jt=Math.ceil(ge.width),Ft=Math.ceil(ge.height);if(Jt===0||Ft===0)return;(Pt||A.__width!==Jt||A.__height!==Ft)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Jt,Ft,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Jt,A.__height=Ft),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Jt,height:Ft}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ut.length>0){if(vt&&Pt){let lt=fe(ut[0]);e.texStorage2D(i.TEXTURE_2D,Kt,N,lt.width,lt.height)}for(let lt=0,ge=ut.length;lt<ge;lt++)et=ut[lt],vt?Tt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,wt,Xt,et):e.texImage2D(i.TEXTURE_2D,lt,N,wt,Xt,et);S.generateMipmaps=!1}else if(vt){if(Pt){let lt=fe(nt);e.texStorage2D(i.TEXTURE_2D,Kt,N,lt.width,lt.height)}Tt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Xt,nt)}else e.texImage2D(i.TEXTURE_2D,0,N,wt,Xt,nt);E(S)&&S.mipmapsAutoUpdate===!0&&w(dt),Dt.__version=St.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Yt(A,S,W){if(S.image.length!==6)return;let dt=Ue(A,S),rt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+W);let St=n.get(rt);if(rt.version!==St.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);let Dt=Oe.getPrimaries(Oe.workingColorSpace),it=S.colorSpace===ai?null:Oe.getPrimaries(S.colorSpace),nt=S.colorSpace===ai||Dt===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let wt=S.isCompressedTexture||S.image[0].isCompressedTexture,Xt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Ft=0;Ft<6;Ft++)!wt&&!Xt?N[Ft]=_(S.image[Ft],!0,s.maxCubemapSize):N[Ft]=Xt?S.image[Ft].image:S.image[Ft],N[Ft]=Zt(S,N[Ft]);let et=N[0],ut=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Pt=T(S.internalFormat,ut,vt,S.normalized,S.colorSpace),Tt=S.isVideoTexture!==!0,Kt=St.__version===void 0||dt===!0,lt=rt.dataReady,ge=M(S,et);Re(i.TEXTURE_CUBE_MAP,S);let Jt;if(S.isDepthTexture){if(Pt=x(S.format===Ti,S.type),Kt)if(Tt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,et.width,et.height);else for(let Ft=0;Ft<6;Ft++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,et.width,et.height,0,ut,vt,null)}else if(wt){Tt&&Kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Pt,et.width,et.height);for(let Ft=0;Ft<6;Ft++){Jt=N[Ft].mipmaps;for(let be=0;be<Jt.length;be++){let je=Jt[be];S.format!==ri?ut!==null?Tt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,je.width,je.height,ut,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,Pt,je.width,je.height,0,je.data):_e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,0,0,je.width,je.height,ut,vt,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be,Pt,je.width,je.height,0,ut,vt,je.data)}}}else{if(Jt=S.mipmaps,Tt&&Kt){Jt.length>0&&ge++;let Ft=fe(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ge,Pt,Ft.width,Ft.height)}for(let Ft=0;Ft<6;Ft++)if(Xt){Tt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,N[Ft].width,N[Ft].height,ut,vt,N[Ft].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,N[Ft].width,N[Ft].height,0,ut,vt,N[Ft].data);for(let be=0;be<Jt.length;be++){let $e=Jt[be].image[Ft].image;Tt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,$e.width,$e.height,ut,vt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,Pt,$e.width,$e.height,0,ut,vt,$e.data)}}else{Tt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,0,0,ut,vt,N[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,0,Pt,ut,vt,N[Ft]);for(let be=0;be<Jt.length;be++){let je=Jt[be];Tt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,0,0,ut,vt,je.image[Ft]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ft,be+1,Pt,ut,vt,je.image[Ft])}}}E(S)&&S.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),St.__version=rt.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function zt(A,S,W,dt,rt,St){let Dt=r.convert(W.format,W.colorSpace),it=r.convert(W.type),nt=T(W.internalFormat,Dt,it,W.normalized,W.colorSpace),wt=n.get(S),Xt=n.get(W);if(Xt.__renderTarget=S,!wt.__hasExternalTextures){let N=Math.max(1,S.width>>St),et=Math.max(1,S.height>>St);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,St,nt,N,et,S.depth,0,Dt,it,null):e.texImage2D(rt,St,nt,N,et,0,Dt,it,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,rt,Xt.__webglTexture,0,Ce(S)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,dt,rt,Xt.__webglTexture,St),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Qt(A,S,W){if(i.bindRenderbuffer(i.RENDERBUFFER,A),S.depthBuffer){let dt=S.depthTexture,rt=dt&&dt.isDepthTexture?dt.type:null,St=x(S.stencilBuffer,rt),Dt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(S),St,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(S),St,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,St,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,A)}else{let dt=S.textures;for(let rt=0;rt<dt.length;rt++){let St=dt[rt],Dt=r.convert(St.format,St.colorSpace),it=r.convert(St.type),nt=T(St.internalFormat,Dt,it,St.normalized,St.colorSpace);pt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ce(S),nt,S.width,S.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce(S),nt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,nt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ie(A,S,W){let dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(S.depthTexture);rt.__renderTarget=S;let St=dt?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||St.width!==S.width||St.height!==S.height)&&(St.width=S.width,St.height=S.height,S.depthTexture.needsUpdate=!0),dt?Ct(S.depthTexture,0):Rt(S.depthTexture,0);let Dt=rt.__webglTexture,it=Ce(S),nt=dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,wt=S.depthTexture.format===Ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===_i)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,nt,Dt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,wt,nt,Dt,0);else if(S.depthTexture.format===Ti)pt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,nt,Dt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,wt,nt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(A){let S=n.get(A),W=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let dt=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),dt){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,dt.removeEventListener("dispose",rt)};dt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=dt}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(W)for(let dt=0;dt<6;dt++)ie(S.__webglFramebuffer[dt],A,dt);else A.texture.mipmaps.length>0?ie(S.__webglFramebuffer[0],A,0):ie(S.__webglFramebuffer,A,0);else if(W){S.__webglDepthbuffer=[];for(let dt=0;dt<6;dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[dt]),S.__webglDepthbuffer[dt]===void 0)S.__webglDepthbuffer[dt]=i.createRenderbuffer(),Qt(S.__webglDepthbuffer[dt],A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer[dt];i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Qt(S.__webglDepthbuffer,A,!1);else{let rt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,St),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,St)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function De(A,S,W){let dt=n.get(A);S!==void 0&&zt(dt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&oe(A)}function ke(A){let S=A.texture,W=n.get(A),dt=n.get(S);A.addEventListener("dispose",F),I(A);let rt=A.textures,St=A.isWebGLCubeRenderTarget===!0,Dt=rt.length>1;if(Dt||(dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture()),dt.__version=S.version,a.memory.textures++),St){W.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){W.__webglFramebuffer[it]=[];for(let nt=0;nt<S.mipmaps.length;nt++)W.__webglFramebuffer[it][nt]=i.createFramebuffer()}else W.__webglFramebuffer[it]=i.createFramebuffer()}else{if(S.mipmaps.length>0){W.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)W.__webglFramebuffer[it]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let it=0,nt=rt.length;it<nt;it++){let wt=n.get(rt[it]);wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&pt(A)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let nt=rt[it];W.__webglColorRenderbuffer[it]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[it]);let wt=r.convert(nt.format,nt.colorSpace),Xt=r.convert(nt.type),N=T(nt.internalFormat,wt,Xt,nt.normalized,nt.colorSpace,A.isXRRenderTarget===!0),et=Ce(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,et,N,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,W.__webglColorRenderbuffer[it])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Qt(W.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(St){e.bindTexture(i.TEXTURE_CUBE_MAP,dt.__webglTexture),Re(i.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)zt(W.__webglFramebuffer[it][nt],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,nt);else zt(W.__webglFramebuffer[it],A,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);E(S)?w(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let it=0,nt=rt.length;it<nt;it++){let wt=rt[it],Xt=n.get(wt),N=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(N=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Xt.__webglTexture),Re(N,wt),zt(W.__webglFramebuffer,A,wt,i.COLOR_ATTACHMENT0+it,N,0),E(wt)&&w(N)}e.unbindTexture()}else{let it=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(it=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(it,dt.__webglTexture),Re(it,S),S.mipmaps.length>0)for(let nt=0;nt<S.mipmaps.length;nt++)zt(W.__webglFramebuffer[nt],A,S,i.COLOR_ATTACHMENT0,it,nt);else zt(W.__webglFramebuffer,A,S,i.COLOR_ATTACHMENT0,it,0);E(S)?w(it):S.mipmaps.length>0&&i.texParameteri(it,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&oe(A)}function z(A){let S=A.textures;for(let W=0,dt=S.length;W<dt;W++){let rt=S[W];if(E(rt)&&rt.mipmapsAutoUpdate===!0){let St=C(A),Dt=n.get(rt).__webglTexture;e.bindTexture(St,Dt),w(St),e.unbindTexture()}}}let Pe=[];function he(A){if(A.samples>0){if(pt(A)===!1){let S=A.textures,W=A.width,dt=A.height,rt=i.COLOR_BUFFER_BIT,St=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(A),it=S.length>1;if(it)for(let wt=0;wt<S.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let wt=0;wt<S.length;wt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),it){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let Xt=n.get(S[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xt,0)}i.blitFramebuffer(0,0,W,dt,0,0,W,dt,rt,i.NEAREST),l===!0&&(Pe.length=0,Pe.push(i.COLOR_ATTACHMENT0+wt),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Pe.push(St),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),it)for(let wt=0;wt<S.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[wt]);let Xt=n.get(S[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,Xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ce(A){return Math.min(s.maxSamples,A.samples)}function pt(A){let S=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ye(A){let S=a.render.frame;h.get(A)!==S&&(h.set(A,S),A.update())}function Zt(A,S){let W=A.colorSpace,dt=A.format,rt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||W!==Ir&&W!==ai&&(Oe.getTransfer(W)===Xe?(dt!==ri||rt!==_n)&&_e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ve("WebGLTextures: Unsupported texture color space:",W)),S}function fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(d.width=A.naturalWidth||A.width,d.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(d.width=A.displayWidth,d.height=A.displayHeight):(d.width=A.width,d.height=A.height),d}this.allocateTextureUnit=Ee,this.resetTextureUnits=ot,this.getTextureUnits=At,this.setTextureUnits=Gt,this.setTexture2D=Rt,this.setTexture2DArray=kt,this.setTexture3D=ue,this.setTextureCube=Ct,this.rebindTextures=De,this.setupRenderTarget=ke,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=he,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=pt,this.dispose=$}function dx(i,t){function e(n,s=ai){let r,a=Oe.getTransfer(s);if(n===_n)return i.UNSIGNED_BYTE;if(n===wo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===To)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sc)return i.BYTE;if(n===bc)return i.SHORT;if(n===or)return i.UNSIGNED_SHORT;if(n===bo)return i.INT;if(n===Hn)return i.UNSIGNED_INT;if(n===Pn)return i.FLOAT;if(n===Sn)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Ac)return i.RGB;if(n===ri)return i.RGBA;if(n===_i)return i.DEPTH_COMPONENT;if(n===Ti)return i.DEPTH_STENCIL;if(n===lr)return i.RED;if(n===Eo)return i.RED_INTEGER;if(n===Ei)return i.RG;if(n===Ao)return i.RG_INTEGER;if(n===Ro)return i.RGBA_INTEGER;if(n===ta||n===ea||n===na||n===ia)if(a===Xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Co||n===Po||n===Io||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Po)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Lo||n===Fo||n===No||n===Uo||n===Bo||n===sa||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Lo||n===Fo)return a===Xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===No)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uo)return r.COMPRESSED_R11_EAC;if(n===Bo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===sa)return r.COMPRESSED_RG11_EAC;if(n===Oo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zo||n===ko||n===Ho||n===Go||n===Vo||n===Wo||n===Xo||n===qo||n===$o||n===Yo||n===Zo||n===Jo||n===Ko||n===Qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ho)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Go)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===$o)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ko)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qo)return a===Xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===jo||n===tl||n===el)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===jo)return a===Xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===el)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nl||n===il||n===ra||n===sl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Yc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Gr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ye({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ze(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zc=class extends yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,d=null,h=null,p=null,f=null,m=null,c=null,v=typeof XRWebGLBinding<"u",u=new Yc,g={},_=e.getContextAttributes(),E=null,w=null,C=[],T=[],x=new Vt,M=null,I=null,R=new Cn;R.viewport=new qe;let O=new Cn;O.viewport=new qe;let F=[R,O],U=new Mo,V=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Rt=C[Q];return Rt===void 0&&(Rt=new js,C[Q]=Rt),Rt.getTargetRaySpace()},this.getControllerGrip=function(Q){let Rt=C[Q];return Rt===void 0&&(Rt=new js,C[Q]=Rt),Rt.getGripSpace()},this.getHand=function(Q){let Rt=C[Q];return Rt===void 0&&(Rt=new js,C[Q]=Rt),Rt.getHandSpace()};function K(Q){let Rt=T.indexOf(Q.inputSource);if(Rt===-1)return;let kt=C[Rt];kt!==void 0&&(kt.update(Q.inputSource,Q.frame,d||a),kt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",st);for(let Q=0;Q<C.length;Q++){let Rt=T[Q];Rt!==null&&(T[Q]=null,C[Q].disconnect(Rt))}V=null,$=null,u.reset();for(let Q in g)delete g[Q];if(t.setRenderTarget(E),m=null,f=null,p=null,s=null,w=null,Ee.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),I!==null){let Q=I.camera;Q.fov=I.fov,Q.zoom=I.zoom,Q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,n.isPresenting===!0&&_e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&_e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(Q){d=Q},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return p===null&&v&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return c},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",q),s.addEventListener("inputsourceschange",st),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let kt=null,ue=null,Ct=null;_.depth&&(Ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,kt=_.stencil?Ti:_i,ue=_.stencil?Es:Hn);let se={colorFormat:e.RGBA8,depthFormat:Ct,scaleFactor:r};p=this.getBinding(),f=p.createProjectionLayer(se),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new fn(f.textureWidth,f.textureHeight,{format:ri,type:_n,depthTexture:new ni(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,kt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let kt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,kt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),w=new fn(m.framebufferWidth,m.framebufferHeight,{format:ri,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),d=null,a=await s.requestReferenceSpace(o),Ee.setContext(s),Ee.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return u.getDepthTexture()};function st(Q){for(let Rt=0;Rt<Q.removed.length;Rt++){let kt=Q.removed[Rt],ue=T.indexOf(kt);ue>=0&&(T[ue]=null,C[ue].disconnect(kt))}for(let Rt=0;Rt<Q.added.length;Rt++){let kt=Q.added[Rt],ue=T.indexOf(kt);if(ue===-1){for(let se=0;se<C.length;se++)if(se>=T.length){T.push(kt),ue=se;break}else if(T[se]===null){T[se]=kt,ue=se;break}if(ue===-1)break}let Ct=C[ue];Ct&&Ct.connect(kt)}}function Y(Q,Rt){Rt===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Rt.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Rt=Q.near,kt=Q.far;u.texture!==null&&(u.depthNear>0&&(Rt=u.depthNear),u.depthFar>0&&(kt=u.depthFar)),U.near=O.near=R.near=Rt,U.far=O.far=R.far=kt,(V!==U.near||$!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),V=U.near,$=U.far),U.layers.mask=Q.layers.mask|6,R.layers.mask=U.layers.mask&-5,O.layers.mask=U.layers.mask&-3;let ue=Q.parent,Ct=U.cameras;Y(U,ue);for(let se=0;se<Ct.length;se++)Y(Ct[se],ue);U.projectionMatrix.copy(R.projectionMatrix),U.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Q.isPerspectiveCamera&&(I={camera:Q,fov:Q.fov,zoom:Q.zoom}),ot(Q,U,ue)};function ot(Q,Rt,kt){kt===null?Q.matrix.copy(Rt.matrixWorld):(Q.matrix.copy(kt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Rt.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Rt.projectionMatrix),Q.projectionMatrixInverse.copy(Rt.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=to*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(Q){l=Q,f!==null&&(f.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return u.texture!==null},this.getDepthSensingMesh=function(){return u.getMesh(U)},this.getCameraTexture=function(Q){return g[Q]};let At=null;function Gt(Q,Rt){if(h=Rt.getViewerPose(d||a),c=Rt,h!==null){let kt=h.views;m!==null&&(t.setRenderTargetFramebuffer(w,m.framebuffer),t.setRenderTarget(w));let ue=!1;kt.length!==U.cameras.length&&(U.cameras.length=0,ue=!0);for(let ne=0;ne<kt.length;ne++){let Re=kt[ne],Ue=null;if(m!==null)Ue=m.getViewport(Re);else{let gt=p.getViewSubImage(f,Re);Ue=gt.viewport,ne===0&&(t.setRenderTargetTextures(w,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(w))}let j=F[ne];j===void 0&&(j=new Cn,j.layers.enable(ne),j.viewport=new qe,F[ne]=j),j.matrix.fromArray(Re.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Re.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Ue.x,Ue.y,Ue.width,Ue.height),ne===0&&(U.matrix.copy(j.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),ue===!0&&U.cameras.push(j)}let Ct=s.enabledFeatures;if(Ct&&Ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){p=n.getBinding();let ne=p.getDepthInformation(kt[0]);ne&&ne.isValid&&ne.texture&&u.init(ne,s.renderState)}if(Ct&&Ct.includes("camera-access")&&v){t.state.unbindTexture(),p=n.getBinding();for(let ne=0;ne<kt.length;ne++){let Re=kt[ne].camera;if(Re){let Ue=g[Re];Ue||(Ue=new Gr,g[Re]=Ue);let j=p.getCameraImage(Re);Ue.sourceTexture=j}}}}for(let kt=0;kt<C.length;kt++){let ue=T[kt],Ct=C[kt];ue!==null&&Ct!==void 0&&Ct.update(ue,Rt,d||a)}At&&At(Q,Rt),Rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Rt}),c=null}let Ee=new Jh;Ee.setAnimationLoop(Gt),this.setAnimationLoop=function(Q){At=Q},this.dispose=function(){}}},mx=new Be,ad=new we;ad.set(-1,0,0,0,1,0,0,0,1);function gx(i,t){function e(u,g){u.matrixAutoUpdate===!0&&u.updateMatrix(),g.value.copy(u.matrix)}function n(u,g){g.color.getRGB(u.fogColor.value,Nc(i)),g.isFog?(u.fogNear.value=g.near,u.fogFar.value=g.far):g.isFogExp2&&(u.fogDensity.value=g.density)}function s(u,g,_,E,w){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(u,g):g.isMeshLambertMaterial?(r(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(u,g),p(u,g)):g.isMeshPhongMaterial?(r(u,g),h(u,g),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(u,g),f(u,g),g.isMeshPhysicalMaterial&&m(u,g,w)):g.isMeshMatcapMaterial?(r(u,g),c(u,g)):g.isMeshDepthMaterial?r(u,g):g.isMeshDistanceMaterial?(r(u,g),v(u,g)):g.isMeshNormalMaterial?r(u,g):g.isLineBasicMaterial?(a(u,g),g.isLineDashedMaterial&&o(u,g)):g.isPointsMaterial?l(u,g,_,E):g.isSpriteMaterial?d(u,g):g.isShadowMaterial?(u.color.value.copy(g.color),u.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(u,g){u.opacity.value=g.opacity,g.color&&u.diffuse.value.copy(g.color),g.emissive&&u.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.bumpMap&&(u.bumpMap.value=g.bumpMap,e(g.bumpMap,u.bumpMapTransform),u.bumpScale.value=g.bumpScale,g.side===mn&&(u.bumpScale.value*=-1)),g.normalMap&&(u.normalMap.value=g.normalMap,e(g.normalMap,u.normalMapTransform),u.normalScale.value.copy(g.normalScale),g.side===mn&&u.normalScale.value.negate()),g.displacementMap&&(u.displacementMap.value=g.displacementMap,e(g.displacementMap,u.displacementMapTransform),u.displacementScale.value=g.displacementScale,u.displacementBias.value=g.displacementBias),g.emissiveMap&&(u.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,u.emissiveMapTransform)),g.specularMap&&(u.specularMap.value=g.specularMap,e(g.specularMap,u.specularMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest);let _=t.get(g),E=_.envMap,w=_.envMapRotation;E&&(u.envMap.value=E,u.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(w)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&u.envMapRotation.value.premultiply(ad),u.reflectivity.value=g.reflectivity,u.ior.value=g.ior,u.refractionRatio.value=g.refractionRatio),g.lightMap&&(u.lightMap.value=g.lightMap,u.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,u.lightMapTransform)),g.aoMap&&(u.aoMap.value=g.aoMap,u.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,u.aoMapTransform))}function a(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform))}function o(u,g){u.dashSize.value=g.dashSize,u.totalSize.value=g.dashSize+g.gapSize,u.scale.value=g.scale}function l(u,g,_,E){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.size.value=g.size*_,u.scale.value=E*.5,g.map&&(u.map.value=g.map,e(g.map,u.uvTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function d(u,g){u.diffuse.value.copy(g.color),u.opacity.value=g.opacity,u.rotation.value=g.rotation,g.map&&(u.map.value=g.map,e(g.map,u.mapTransform)),g.alphaMap&&(u.alphaMap.value=g.alphaMap,e(g.alphaMap,u.alphaMapTransform)),g.alphaTest>0&&(u.alphaTest.value=g.alphaTest)}function h(u,g){u.specular.value.copy(g.specular),u.shininess.value=Math.max(g.shininess,1e-4)}function p(u,g){g.gradientMap&&(u.gradientMap.value=g.gradientMap)}function f(u,g){u.metalness.value=g.metalness,g.metalnessMap&&(u.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,u.metalnessMapTransform)),u.roughness.value=g.roughness,g.roughnessMap&&(u.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,u.roughnessMapTransform)),g.envMap&&(u.envMapIntensity.value=g.envMapIntensity)}function m(u,g,_){u.ior.value=g.ior,g.diffuseRoughness>0&&(u.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(u.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,u.diffuseRoughnessMapTransform))),g.sheen>0&&(u.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),u.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(u.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,u.sheenColorMapTransform)),g.sheenRoughnessMap&&(u.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,u.sheenRoughnessMapTransform))),g.clearcoat>0&&(u.clearcoat.value=g.clearcoat,u.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(u.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,u.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(u.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,u.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(u.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,u.clearcoatNormalMapTransform),u.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===mn&&u.clearcoatNormalScale.value.negate())),g.dispersion>0&&(u.dispersion.value=g.dispersion),g.retroreflectivity>0&&(u.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(u.iridescence.value=g.iridescence,u.iridescenceIOR.value=g.iridescenceIOR,u.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,u.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(u.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,u.iridescenceMapTransform)),g.iridescenceThicknessMap&&(u.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,u.iridescenceThicknessMapTransform))),g.transmission>0&&(u.transmission.value=g.transmission,u.transmissionSamplerMap.value=_.texture,u.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(u.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,u.transmissionMapTransform)),u.thickness.value=g.thickness,g.thicknessMap&&(u.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,u.thicknessMapTransform)),u.attenuationDistance.value=g.attenuationDistance,u.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(u.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(u.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,u.anisotropyMapTransform))),u.specularIntensity.value=g.specularIntensity,u.specularColor.value.copy(g.specularColor),g.specularColorMap&&(u.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,u.specularColorMapTransform)),g.specularIntensityMap&&(u.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,u.specularIntensityMapTransform))}function c(u,g){g.matcap&&(u.matcap.value=g.matcap)}function v(u,g){let _=t.get(g).light;u.referencePosition.value.setFromMatrixPosition(_.matrixWorld),u.nearDistance.value=_.shadow.camera.near,u.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xx(i,t,e,n){let s={},r={};function a(_,E){let w=E.program;n.uniformBlockBinding(_,w,s[_.id])}function o(_,E){let w=s[_.id];w===void 0&&(c(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",u));let C=E.program;n.updateUBOMapping(_,C);let T=t.render.frame;r[_.id]!==T&&(d(_),r[_.id]=T)}function l(_){let E=i.createBuffer(),w=_.__size,C=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,w,C),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function d(_){let E=s[_.id],w=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let T=0,x=w.length;T<x;T++){let M=w[T];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)h(M[I],T,I,C);else h(M,T,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,E,w,C){if(f(_,E,w,C)===!0){let T=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let I=0;I<x.length;I++){let R=x[I],O=v(R,!0);p(R,_.__data,M),M+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else p(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,_.__data)}}function p(_,E,w){typeof _=="number"||typeof _=="boolean"?E[w]=_:_.isMatrix3?(E[w]=_.elements[0],E[w+1]=_.elements[1],E[w+2]=_.elements[2],E[w+3]=0,E[w+4]=_.elements[3],E[w+5]=_.elements[4],E[w+6]=_.elements[5],E[w+7]=0,E[w+8]=_.elements[6],E[w+9]=_.elements[7],E[w+10]=_.elements[8],E[w+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-w),w):_.toArray(E,w)}function f(_,E,w,C){let T=_.value,x=E+"_"+w;if(Array.isArray(T)){C[x]===void 0&&(C[x]=[]);let M=C[x],I=!1;for(let R=0;R<T.length;R++)m(T[R],M,R)===!0&&(I=!0);return I}return m(T,C,x)}function m(_,E,w){if(E[w]===void 0)return typeof _=="number"||typeof _=="boolean"?E[w]=_:ArrayBuffer.isView(_)?E[w]=_.slice():E[w]=_.clone(),!0;{let C=E[w];if(typeof _=="number"||typeof _=="boolean"){if(C!==_)return E[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(C.equals(_)===!1)return C.copy(_),!0}}return!1}function c(_){let E=_.uniforms,w=0,C=16;for(let x=0,M=E.length;x<M;x++){let I=Array.isArray(E[x])?E[x]:[E[x]];for(let R=0,O=I.length;R<O;R++){let F=I[R],U=Array.isArray(F.value)?F.value:[F.value],V=Array.isArray(E[x])||Array.isArray(F.value),$=w;for(let q=0,st=U.length;q<st;q++){let Y=U[q],ot=v(Y,V),At=w%C,Gt=At%ot.boundary,Ee=At+Gt;w+=Gt,Ee!==0&&C-Ee<ot.storage&&(w+=C-Ee),q===0&&($=w),w+=ot.storage}let K=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new K((w-$)/Float32Array.BYTES_PER_ELEMENT),F.__offset=$}}let T=w%C;return T>0&&(w+=C-T),_.__size=w,_.__cache={},this}function v(_,E){let w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?_e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):_e("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function u(_){let E=_.target;E.removeEventListener("dispose",u),i.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ai=null;function _x(){return Ai===null&&(Ai=new Or(vx,16,16,Ei,Sn),Ai.name="DFG_LUT",Ai.minFilter=pn,Ai.magFilter=pn,Ai.wrapS=xi,Ai.wrapT=xi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}var hl=class{constructor(t={}){let{canvas:e=Sh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:d=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:f=!1,outputBufferType:m=_n}=t;this.isWebGLRenderer=!0;let c;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");c=n.getContextAttributes().alpha}else c=a;let v=m,u=new Set([Ro,Ao,Eo]),g=new Set([_n,Hn,or,Es,wo,To]),_=new Uint32Array(4),E=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,T=null,x=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,F=null,U=null,V=null,$=null;this._outputColorSpace=On;let K=0,q=0,st=null,Y=-1,ot=null,At=new qe,Gt=new qe,Ee=null,Q=new Se(0),Rt=0,kt=e.width,ue=e.height,Ct=1,se=null,ze=null,ne=new qe(0,0,kt,ue),Re=new qe(0,0,kt,ue),Ue=!1,j=new Zi,gt=new io,_t=!1,Yt=!1,zt=new Be,Qt=new G,ie=new qe,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function ke(){return st===null?Ct:1}let z=n;function Pe(b,k){return e.getContext(b,k)}let he,Ce,pt,ye,Zt,fe,A,S,W,dt,rt,St,Dt,it,nt,wt,Xt,N,et,ut,vt,Pt,Tt;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:d,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",Jt,!1),e.addEventListener("webglcontextcreationerror",Ft,!1),z===null){let k="webgl2";if(z=Pe(k,b),z===null)throw Pe(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(b){throw e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),ve("WebGLRenderer: "+b.message),b}function Kt(){he=new P0(z),he.init(),vt=new dx(z,he),Ce=new _0(z,he,t,vt),pt=new ux(z,he),Ce.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),U=z.createFramebuffer(),V=z.createFramebuffer(),$=z.createFramebuffer(),ye=new L0(z),Zt=new Jg,fe=new hx(z,he,pt,Zt,Ce,vt,ye),A=new C0(R),S=new Df(z),Pt=new x0(z,S),W=new I0(z,S,ye,Pt),dt=new N0(z,W,S,Pt,ye),N=new F0(z,Ce,fe),nt=new y0(Zt),rt=new Zg(R,A,he,Ce,Pt,nt),St=new gx(R,Zt),Dt=new Qg,it=new sx(he),Xt=new g0(R,A,pt,dt,c,l),wt=new cx(R,dt,Ce),Tt=new xx(z,ye,Ce,pt),et=new v0(z,he,ye),ut=new D0(z,he,ye),ye.programs=rt.programs,R.capabilities=Ce,R.extensions=he,R.properties=Zt,R.renderLists=Dt,R.shadowMap=wt,R.state=pt,R.info=ye}v!==_n&&(I=new B0(v,e.width,e.height,o,s,r));let lt=new Zc(R,z);this.xr=lt,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=he.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=he.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Ct},this.setPixelRatio=function(b){b===void 0||b===Ct||(Ct=b,this.setSize(kt,ue,!1))},this.getSize=function(b){return b.set(kt,ue)},this.setSize=function(b,k,Z=!0){if(lt.isPresenting){_e("WebGLRenderer: Can't change size while VR device is presenting.");return}kt=b,ue=k,e.width=Math.floor(b*Ct),e.height=Math.floor(k*Ct),Z===!0&&(e.style.width=b+"px",e.style.height=k+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(kt*Ct,ue*Ct).floor()},this.setDrawingBufferSize=function(b,k,Z){kt=b,ue=k,Ct=Z,e.width=Math.floor(b*Z),e.height=Math.floor(k*Z),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(v===_n){ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){_e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(At)},this.getViewport=function(b){return b.copy(ne)},this.setViewport=function(b,k,Z,B){b.isVector4?ne.set(b.x,b.y,b.z,b.w):ne.set(b,k,Z,B),pt.viewport(At.copy(ne).multiplyScalar(ke()).round())},this.getScissor=function(b){return b.copy(Re)},this.setScissor=function(b,k,Z,B){b.isVector4?Re.set(b.x,b.y,b.z,b.w):Re.set(b,k,Z,B),pt.scissor(Gt.copy(Re).multiplyScalar(ke()).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(b){pt.setScissorTest(Ue=b)},this.setOpaqueSort=function(b){se=b},this.setTransparentSort=function(b){ze=b},this.getClearColor=function(b){return b.copy(Xt.getClearColor())},this.setClearColor=function(){Xt.setClearColor(...arguments)},this.getClearAlpha=function(){return Xt.getClearAlpha()},this.setClearAlpha=function(){Xt.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Z=!0){let B=0;if(b){let H=!1;if(st!==null){let mt=st.texture.format;H=u.has(mt)}if(H){let mt=st.texture.type,$t=g.has(mt),Mt=Xt.getClearColor(),Nt=Xt.getClearAlpha(),le=Mt.r,xe=Mt.g,Ne=Mt.b;$t?(_[0]=le,_[1]=xe,_[2]=Ne,_[3]=Nt,z.clearBufferuiv(z.COLOR,0,_)):(E[0]=le,E[1]=xe,E[2]=Ne,E[3]=Nt,z.clearBufferiv(z.COLOR,0,E))}else B|=z.COLOR_BUFFER_BIT}k&&(B|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(B|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&z.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),F=b},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",Jt,!1),e.removeEventListener("webglcontextcreationerror",Ft,!1),I!==null&&I.dispose(),Xt.dispose(),Dt.dispose(),it.dispose(),fe.dispose(),Zt.dispose(),A.dispose(),dt.dispose(),W.dispose(),Pt.dispose(),Tt.dispose(),rt.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Pi),lt.removeEventListener("sessionend",hi),Nn.stop()};function ge(b){b.preventDefault(),Dc("WebGLRenderer: Context Lost."),O=!0}function Jt(){Dc("WebGLRenderer: Context Restored."),O=!1;let b=ye.autoReset,k=wt.enabled,Z=wt.autoUpdate,B=wt.needsUpdate,H=wt.type;Kt(),ye.autoReset=b,wt.enabled=k,wt.autoUpdate=Z,wt.needsUpdate=B,wt.type=H}function Ft(b){ve("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function be(b){let k=b.target;k.removeEventListener("dispose",be),je(k)}function je(b){$e(b),Zt.remove(b)}function $e(b){let k=Zt.get(b).programs;k!==void 0&&(k.forEach(function(Z){rt.releaseProgram(Z)}),(b.isShaderMaterial||b.isNodeMaterial)&&rt.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Z,B,H,mt){k===null&&(k=oe);let $t=H.isMesh&&H.matrixWorld.determinantAffine()<0,Mt=ae(b,k,Z,B,H);pt.setMaterial(B,$t);let Nt=Z.index,le=1;if(B.wireframe===!0){if(Nt=W.getWireframeAttribute(Z),Nt===void 0)return;le=2}let xe=Z.drawRange,Ne=Z.attributes.position,te=xe.start*le,Ie=(xe.start+xe.count)*le;mt!==null&&(te=Math.max(te,mt.start*le),Ie=Math.min(Ie,(mt.start+mt.count)*le)),Nt!==null?(te=Math.max(te,0),Ie=Math.min(Ie,Nt.count)):Ne!=null&&(te=Math.max(te,0),Ie=Math.min(Ie,Ne.count));let nn=Ie-te;if(nn<0||nn===1/0)return;Pt.setup(H,B,Mt,Z,Nt);let y,P=et;if(Nt!==null&&(y=S.get(Nt),P=ut,P.setIndex(y)),H.isMesh)B.wireframe===!0?(pt.setLineWidth(B.wireframeLinewidth*ke()),P.setMode(z.LINES)):P.setMode(z.TRIANGLES);else if(H.isLine){let L=B.linewidth;L===void 0&&(L=1),pt.setLineWidth(L*ke()),H.isLineSegments?P.setMode(z.LINES):H.isLineLoop?P.setMode(z.LINE_LOOP):P.setMode(z.LINE_STRIP)}else H.isPoints?P.setMode(z.POINTS):H.isSprite&&P.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(he.get("WEBGL_multi_draw"))P.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let L=H._multiDrawStarts,D=H._multiDrawCounts,J=H._multiDrawCount,tt=Nt?S.get(Nt).bytesPerElement:1,Et=Zt.get(B).currentProgram.getUniforms();for(let ft=0;ft<J;ft++)Et.setValue(z,"_gl_DrawID",ft),P.render(L[ft]/tt,D[ft])}else if(H.isInstancedMesh)P.renderInstances(te,nn,H.count);else if(Z.isInstancedBufferGeometry){let L=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,D=Math.min(Z.instanceCount,L);P.renderInstances(te,nn,D)}else P.render(te,nn)};function ci(b,k,Z,B){F!==null&&b.isNodeMaterial&&F.setObject(B,b),_t===!0&&nt.setState(b,Z,!1),b.transparent===!0&&b.side===un&&b.forceSinglePass===!1?(b.side=mn,b.needsUpdate=!0,Lt(b,k,B),b.side=es,b.needsUpdate=!0,Lt(b,k,B),b.side=un):Lt(b,k,B)}this.compile=function(b,k,Z=null){Z===null&&(Z=b),F!==null&&F.renderStart(b,k,Z),T=it.get(Z),T.init(k),M.push(T),Z.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),b!==Z&&b.traverseVisible(function(H){H.isLight&&H.layers.test(k.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),F!==null&&F.updateLights(T.state.lightsArray),Yt=this.localClippingEnabled,_t=nt.init(this.clippingPlanes,Yt),_t===!0&&nt.setGlobalState(this.clippingPlanes,k),F!==null&&wt.render(T.state.shadowsArray,Z,k);let B=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let mt=H.material;if(mt)if(Array.isArray(mt))for(let $t=0;$t<mt.length;$t++){let Mt=mt[$t];ci(Mt,Z,k,H),B.add(Mt)}else ci(mt,Z,k,H),B.add(mt)}),T=M.pop(),F!==null&&F.renderEnd(),B},this.compileAsync=function(b,k,Z=null){let B=this.compile(b,k,Z);return new Promise(H=>{function mt(){if(B.forEach(function($t){let Nt=Zt.get($t).currentProgram;(Nt===void 0||Nt.isReady())&&B.delete($t)}),B.size===0){H(b);return}setTimeout(mt,10)}he.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ui=null;function Ci(b){ui&&ui(b)}function Pi(){Nn.stop()}function hi(){Nn.start()}let Nn=new Jh;Nn.setAnimationLoop(Ci),typeof self<"u"&&Nn.setContext(self),this.setAnimationLoop=function(b){ui=b,lt.setAnimationLoop(b),b===null?Nn.stop():Nn.start()},lt.addEventListener("sessionstart",Pi),lt.addEventListener("sessionend",hi),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;F!==null&&F.renderStart(b,k);let Z=lt.enabled===!0&&lt.isPresenting===!0,B=I!==null&&(st===null||Z)&&I.begin(R,st);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(k),k=lt.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,k,st),T=it.get(b,M.length),T.init(k),T.state.textureUnits=fe.getTextureUnits(),M.push(T),zt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?gt.setFromArrayCamera(k):j.setFromProjectionMatrix(zt,Xn,k.reversedDepth),Yt=this.localClippingEnabled,_t=nt.init(this.clippingPlanes,Yt),C=Dt.get(b,x.length),C.init(),x.push(C),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let $t=R.xr.getDepthSensingMesh();$t!==null&&di($t,k,-1/0,R.sortObjects)}di(b,k,0,R.sortObjects),C.finish(),F!==null&&F.updateLights(T.state.lightsArray),R.sortObjects===!0&&C.sort(se,ze),De=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,De&&Xt.addToRenderList(C,b),this.info.autoReset===!0&&this.info.reset(),_t===!0&&nt.beginShadows();let H=T.state.shadowsArray;if(wt.render(H,b,k),_t===!0&&nt.endShadows(),(B&&I.hasRenderPass())===!1){let $t=C.opaque,Mt=C.transmissive;if(T.setupLights(),k.isArrayCamera){let Nt=k.cameras;if(Mt.length>0)for(let le=0,xe=Nt.length;le<xe;le++){let Ne=Nt[le];hs($t,Mt,b,Ne)}De&&Xt.render(b);for(let le=0,xe=Nt.length;le<xe;le++){let Ne=Nt[le];fi(C,b,Ne,Ne.viewport)}}else Mt.length>0&&hs($t,Mt,b,k),De&&Xt.render(b),fi(C,b,k)}st!==null&&q===0&&(fe.updateMultisampleRenderTarget(st),fe.updateRenderTargetMipmap(st)),B&&I.end(R),b.isScene===!0&&b.onAfterRender(R,b,k),Pt.resetDefaultState(),Y=-1,ot=null,M.pop(),M.length>0?(T=M[M.length-1],fe.setTextureUnits(T.state.textureUnits),_t===!0&&nt.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,x.pop(),x.length>0?C=x[x.length-1]:C=null,F!==null&&F.renderEnd()};function di(b,k,Z,B){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Z=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)T.pushLight(b),b.castShadow&&T.pushShadow(b);else if(b.isSprite){let $t=k.isArrayCamera?gt:j;if(!b.frustumCulled||b.intersectsFrustum($t)){B&&ie.setFromMatrixPosition(b.matrixWorld).applyMatrix4(zt);let Mt=dt.update(b),Nt=b.material;Nt.visible&&C.push(b,Mt,Nt,Z,ie.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){let $t=k.isArrayCamera?gt:j;if(!b.frustumCulled||b.intersectsFrustum($t)){let Mt=dt.update(b),Nt=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),ie.copy(b.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),ie.copy(Mt.boundingSphere.center)),ie.applyMatrix4(b.matrixWorld).applyMatrix4(zt)),Array.isArray(Nt)){let le=Mt.groups;for(let xe=0,Ne=le.length;xe<Ne;xe++){let te=le[xe],Ie=Nt[te.materialIndex];Ie&&Ie.visible&&C.push(b,Mt,Ie,Z,ie.z,te,k)}}else Nt.visible&&C.push(b,Mt,Nt,Z,ie.z,null,k)}}}let mt=b.children;for(let $t=0,Mt=mt.length;$t<Mt;$t++)di(mt[$t],k,Z,B)}function fi(b,k,Z,B){let{opaque:H,transmissive:mt,transparent:$t}=b;T.setupLightsView(Z),_t===!0&&nt.setGlobalState(R.clippingPlanes,Z),B&&pt.viewport(At.copy(B)),H.length>0&&X(H,k,Z),mt.length>0&&X(mt,k,Z),$t.length>0&&X($t,k,Z),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function hs(b,k,Z,B){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[B.id]===void 0){let te=he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[B.id]=new fn(1,1,{generateMipmaps:!0,type:te?Sn:_n,minFilter:ki,samples:Math.max(4,Ce.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Oe.workingColorSpace})}let mt=T.state.transmissionRenderTarget[B.id],$t=B.viewport||At;mt.setSize($t.z*R.transmissionResolutionScale,$t.w*R.transmissionResolutionScale);let Mt=R.getRenderTarget(),Nt=R.getActiveCubeFace(),le=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Q),Rt=R.getClearAlpha(),Rt<1&&R.setClearColor(16777215,.5),R.clear(),De&&Xt.render(Z);let xe=R.toneMapping;R.toneMapping=Yn;let Ne=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),T.setupLightsView(B),_t===!0&&nt.setGlobalState(R.clippingPlanes,B),X(b,Z,B),fe.updateMultisampleRenderTarget(mt),fe.updateRenderTargetMipmap(mt),he.has("WEBGL_multisampled_render_to_texture")===!1){let te=!1;for(let Ie=0,nn=k.length;Ie<nn;Ie++){let y=k[Ie],{object:P,geometry:L,material:D,group:J}=y;if(D.side===un&&P.layers.test(B.layers)){let tt=D.side;D.side=mn,D.needsUpdate=!0,at(P,Z,B,L,D,J),D.side=tt,D.needsUpdate=!0,te=!0}}te===!0&&(fe.updateMultisampleRenderTarget(mt),fe.updateRenderTargetMipmap(mt))}R.setRenderTarget(Mt,Nt,le),R.setClearColor(Q,Rt),Ne!==void 0&&(B.viewport=Ne),R.toneMapping=xe}function X(b,k,Z){let B=k.isScene===!0?k.overrideMaterial:null;for(let H=0,mt=b.length;H<mt;H++){let $t=b[H],{object:Mt,geometry:Nt,group:le}=$t,xe=$t.material;xe.allowOverride===!0&&B!==null&&(xe=B),Mt.layers.test(Z.layers)&&at(Mt,k,Z,Nt,xe,le)}}function at(b,k,Z,B,H,mt){F!==null&&H.isNodeMaterial&&F.setObject(b,H),b.onBeforeRender(R,k,Z,B,H,mt),b.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,k,Z,B,b,mt),H.transparent===!0&&H.side===un&&H.forceSinglePass===!1?(H.side=mn,H.needsUpdate=!0,R.renderBufferDirect(Z,k,B,H,b,mt),H.side=es,H.needsUpdate=!0,R.renderBufferDirect(Z,k,B,H,b,mt),H.side=un):R.renderBufferDirect(Z,k,B,H,b,mt),b.onAfterRender(R,k,Z,B,H,mt)}function ct(b){let k=0;for(let Z of b)Z.texture!==null&&k++;return k}function Lt(b,k,Z){k.isScene!==!0&&(k=oe);let B=Zt.get(b),H=T.state.lights,mt=T.state.shadowsArray,$t=H.state.version,Mt=rt.getParameters(b,H.state,mt,k,Z,T.state.lightProbeGridArray),Nt=rt.getProgramCacheKey(Mt),le=B.programs;B.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,B.fog=k.fog;let xe=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;B.envMap=A.get(b.envMap||B.environment,xe),B.envMapRotation=B.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,le===void 0&&(b.addEventListener("dispose",be),le=new Map,B.programs=le,B.programVariants=new Map);let Ne=le.get(Nt);if(Ne!==void 0){if(B.currentProgram===Ne&&B.lightsStateVersion===$t)return qt(b,Mt),Ne}else Mt.uniforms=rt.getUniforms(b),F!==null&&b.isNodeMaterial&&F.build(b,Z,Mt),b.onBeforeCompile(Mt,R),Ne=rt.acquireProgram(Mt,Nt),le.set(Nt,Ne),B.uniforms=Mt.uniforms;let te=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(te.clippingPlanes=nt.uniform),qt(b,Mt),B.needsLights=sn(b),B.lightsStateVersion=$t,B.needsLights&&(te.ambientLightColor.value=H.state.ambient,te.sunLights.value=H.state.sun,te.sunLightShadows.value=H.state.sunShadow,te.directionalLights.value=H.state.directional,te.directionalLightShadows.value=H.state.directionalShadow,te.spotLights.value=H.state.spot,te.spotLightShadows.value=H.state.spotShadow,te.rectAreaLights.value=H.state.rectArea,te.ltc_1.value=H.state.rectAreaLTC1,te.ltc_2.value=H.state.rectAreaLTC2,te.pointLights.value=H.state.point,te.pointLightShadows.value=H.state.pointShadow,te.hemisphereLights.value=H.state.hemi,te.sunShadowMatrix.value=H.state.sunShadowMatrix,te.sunShadowCascade.value=H.state.sunShadowCascade,te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,te.spotLightMatrix.value=H.state.spotLightMatrix,te.spotLightMap.value=H.state.spotLightMap,te.pointShadowMatrix.value=H.state.pointShadowMatrix),B.numLightProbeGrids=ct(T.state.lightProbeGridArray),B.currentProgram=Ne,B.uniformsList=null,Ne}function re(b,k,Z,B,H){let mt=Zt.get(b),$t=mt.currentProgram.id+","+B+","+H,Mt=mt.programVariants.get($t);return Mt===void 0?(Mt=Lt(b,k,Z),mt.programVariants.set($t,Mt)):(mt.currentProgram=Mt,mt.uniformsList=null,mt.outputColorSpace=B,mt.toneMapping=H),Mt}function yt(b){if(b.uniformsList===null){let k=b.currentProgram.getUniforms();b.uniformsList=cr.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function qt(b,k){let Z=Zt.get(b);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function ae(b,k,Z,B,H){k.isScene!==!0&&(k=oe),fe.resetTextureUnits();let mt=k.fog,$t=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?k.environment:null,Mt=st===null?R.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:Oe.workingColorSpace,Nt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,le=A.get(B.envMap||$t,Nt),xe=B.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ne=!!Z.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),te=!!Z.morphAttributes.position,Ie=!!Z.morphAttributes.normal,nn=!!Z.morphAttributes.color,y=Yn;B.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(y=R.toneMapping);let P=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,L=P!==void 0?P.length:0,D=Zt.get(B),J=T.state.lights;if(_t===!0&&(Yt===!0||b!==ot)){let Wt=b===ot&&B.id===Y;nt.setState(B,b,Wt)}let tt=!1,Et=!1;B.version===D.__version?D.needsLights&&D.lightsStateVersion!==J.state.version||H.isBatchedMesh&&D.batching===!1||!H.isBatchedMesh&&D.batching===!0||H.isBatchedMesh&&D.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&D.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&D.instancing===!1||!H.isInstancedMesh&&D.instancing===!0||H.isSkinnedMesh&&D.skinning===!1||!H.isSkinnedMesh&&D.skinning===!0||H.isInstancedMesh&&D.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&D.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&D.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&D.instancingMorph===!1&&H.morphTexture!==null||D.envMap!==le||B.fog===!0&&D.fog!==mt||D.numClippingPlanes!==void 0&&(D.numClippingPlanes!==nt.numPlanes||D.numIntersection!==nt.numIntersection)||D.vertexAlphas!==xe||D.vertexTangents!==Ne||D.morphTargets!==te||D.morphNormals!==Ie||D.morphColors!==nn||D.morphTargetsCount!==L||D.numLightProbeGrids!==ct(T.state.lightProbeGridArray)?tt=!0:(D.outputColorSpace!==Mt||D.toneMapping!==y)&&(Et=!0):(tt=!0,D.__version=B.version);let ft=D.currentProgram;(tt===!0||Et===!0)&&(ft=Et===!0?re(B,k,H,Mt,y):Lt(B,k,H),F&&B.isNodeMaterial&&F.onUpdateProgram(B,ft,D));let Ot=!1,xt=!1,It=!1,Ut=ft.getUniforms(),ee=D.uniforms;if(pt.useProgram(ft.program)&&(Ot=!0,xt=!0,It=!0),B.id!==Y&&(Y=B.id,xt=!0),Ot||ot!==b){pt.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ut.setValue(z,"projectionMatrix",b.projectionMatrix),Ut.setValue(z,"viewMatrix",b.matrixWorldInverse);let ht=Ut.map.cameraPosition;ht!==void 0&&ht.setValue(z,Qt.setFromMatrixPosition(b.matrixWorld)),Ce.logarithmicDepthBuffer&&Ut.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Ut.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),ot!==b&&(ot=b,xt=!0,It=!0)}if(D.needsLights&&(J.state.sunShadowMap.length>0&&Ut.setValue(z,"sunShadowMap",J.state.sunShadowMap,fe),J.state.directionalShadowMap.length>0&&Ut.setValue(z,"directionalShadowMap",J.state.directionalShadowMap,fe),J.state.spotShadowMap.length>0&&Ut.setValue(z,"spotShadowMap",J.state.spotShadowMap,fe),J.state.pointShadowMap.length>0&&Ut.setValue(z,"pointShadowMap",J.state.pointShadowMap,fe)),H.isSkinnedMesh){Ut.setOptional(z,H,"bindMatrix"),Ut.setOptional(z,H,"bindMatrixInverse");let Wt=H.skeleton;Wt&&(Wt.boneTexture===null&&Wt.computeBoneTexture(),Ut.setValue(z,"boneTexture",Wt.boneTexture,fe))}H.isBatchedMesh&&(Ut.setOptional(z,H,"batchingTexture"),Ut.setValue(z,"batchingTexture",H._matricesTexture,fe),Ut.setOptional(z,H,"batchingIdTexture"),Ut.setValue(z,"batchingIdTexture",H._indirectTexture,fe),Ut.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&Ut.setValue(z,"batchingColorTexture",H._colorsTexture,fe));let me=Z.morphAttributes;if((me.position!==void 0||me.normal!==void 0||me.color!==void 0)&&N.update(H,Z,ft),(xt||D.receiveShadow!==H.receiveShadow)&&(D.receiveShadow=H.receiveShadow,Ut.setValue(z,"receiveShadow",H.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&k.environment!==null&&(ee.envMapIntensity.value=k.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=_x()),xt){if(Ut.setValue(z,"toneMappingExposure",R.toneMappingExposure),D.needsLights&&jt(ee,It),mt&&B.fog===!0&&St.refreshFogUniforms(ee,mt),St.refreshMaterialUniforms(ee,B,Ct,ue,T.state.transmissionRenderTarget[b.id]),D.needsLights&&D.numLightProbeGrids>0){let Wt=w,ht=0;for(let Bt of T.state.lightProbeGridArray)Bt.texture!==null&&(Wt.textures[ht]=Bt.texture,Wt.min[ht]=Bt.boundingBox.min,Wt.max[ht]=Bt.boundingBox.max,Wt.resolution[ht]=Bt.resolution,Wt.intensity[ht]=Bt.intensity,ht++);for(let Bt in Wt)Wt[Bt].length=ht;ee.probesSH.value=Wt.textures,ee.probesMin.value=Wt.min,ee.probesMax.value=Wt.max,ee.probesResolution.value=Wt.resolution,ee.probesIntensity.value=Wt.intensity}cr.upload(z,yt(D),ee,fe)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(cr.upload(z,yt(D),ee,fe),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Ut.setValue(z,"center",H.center),Ut.setValue(z,"modelViewMatrix",H.modelViewMatrix),Ut.setValue(z,"normalMatrix",H.normalMatrix),Ut.setValue(z,"modelMatrix",H.matrixWorld),B.uniformsGroups!==void 0){let Wt=B.uniformsGroups;for(let ht=0,Bt=Wt.length;ht<Bt;ht++){let ce=Wt[ht];Tt.update(ce,ft),Tt.bind(ce,ft)}}return ft}function jt(b,k){b.ambientLightColor.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function sn(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return st},this.setRenderTargetTextures=function(b,k,Z){let B=Zt.get(b);B.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Zt.get(b.texture).__webglTexture=k,Zt.get(b.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:Z,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){let Z=Zt.get(b);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Z=0){st=b,K=k,q=Z;let B=null,H=!1,mt=!1;if(b){let Mt=Zt.get(b);if(Mt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(z.FRAMEBUFFER,Mt.__webglFramebuffer),At.copy(b.viewport),Gt.copy(b.scissor),Ee=b.scissorTest,pt.viewport(At),pt.scissor(Gt),pt.setScissorTest(Ee),Y=-1;return}else if(Mt.__webglFramebuffer===void 0)fe.setupRenderTarget(b);else if(Mt.__hasExternalTextures)fe.rebindTextures(b,Zt.get(b.texture).__webglTexture,Zt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let xe=b.depthTexture;if(Mt.__boundDepthTexture!==xe){if(xe!==null&&Zt.has(xe)&&(b.width!==xe.image.width||b.height!==xe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");fe.setupDepthRenderbuffer(b)}}let Nt=b.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(mt=!0);let le=Zt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(le[k])?B=le[k][Z]:B=le[k],H=!0):b.samples>0&&fe.useMultisampledRTT(b)===!1?B=Zt.get(b).__webglMultisampledFramebuffer:Array.isArray(le)?B=le[Z]:B=le,At.copy(b.viewport),Gt.copy(b.scissor),Ee=b.scissorTest}else At.copy(ne).multiplyScalar(Ct).round(),Gt.copy(Re).multiplyScalar(Ct).round(),Ee=Ue;if(Z!==0&&(B=U),pt.bindFramebuffer(z.FRAMEBUFFER,B)&&pt.drawBuffers(b,B),pt.viewport(At),pt.scissor(Gt),pt.setScissorTest(Ee),H){let Mt=Zt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+k,Mt.__webglTexture,Z)}else if(mt){let Mt=k;for(let Nt=0;Nt<b.textures.length;Nt++){let le=Zt.get(b.textures[Nt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Nt,le.__webglTexture,Z,Mt)}}else if(b!==null&&Z!==0){let Mt=Zt.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Mt.__webglTexture,Z)}Y=-1};function rn(b){let k=Zt.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=Ce.textureFormatReadable(b.format),k.__typeReadable=Ce.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,Z,B,H,mt,$t,Mt=0){if(!(b&&b.isWebGLRenderTarget)){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=Zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$t!==void 0&&(Nt=Nt[$t]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt){let le=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);try{let xe=b.textures[Mt],Ne=xe.format,te=xe.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Ie=rn(xe);if(Ie.__formatReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-B&&Z>=0&&Z<=b.height-H&&z.readPixels(k,Z,B,H,vt.convert(Ne),vt.convert(te),mt)}finally{pt.bindFramebuffer(z.READ_FRAMEBUFFER,le)}}},this.readRenderTargetPixelsAsync=async function(b,k,Z,B,H,mt,$t,Mt=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=Zt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&$t!==void 0&&(Nt=Nt[$t]),Array.isArray(Nt)&&(Nt=Nt[0]),Nt)if(k>=0&&k<=b.width-B&&Z>=0&&Z<=b.height-H){let le=pt.getBoundFramebuffer(z.READ_FRAMEBUFFER);pt.bindFramebuffer(z.READ_FRAMEBUFFER,Nt);let xe=b.textures[Mt],Ne=xe.format,te=xe.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Mt);let Ie=rn(xe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nn=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,nn),z.bufferData(z.PIXEL_PACK_BUFFER,mt.byteLength,z.STREAM_READ),z.readPixels(k,Z,B,H,vt.convert(Ne),vt.convert(te),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(z.READ_FRAMEBUFFER,le);let y=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await wh(z,y,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,nn),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,mt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(nn),z.deleteSync(y),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Z=0){let B=Math.pow(2,-Z),H=Math.floor(b.image.width*B),mt=Math.floor(b.image.height*B),$t=k!==null?k.x:0,Mt=k!==null?k.y:0;fe.setTexture2D(b,0),pt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,Z,0,0,$t,Mt,H,mt),pt.unbindTexture()},this.copyTextureToTexture=function(b,k,Z=null,B=null,H=0,mt=0){let $t,Mt,Nt,le,xe,Ne,te,Ie,nn,y=b.isCompressedTexture?b.mipmaps[mt]:b.image;if(Z!==null)$t=Z.max.x-Z.min.x,Mt=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,le=Z.min.x,xe=Z.min.y,Ne=Z.isBox3?Z.min.z:0;else{let Ut=Math.pow(2,-H);$t=Math.floor(b.width*Ut),Mt=Math.floor(b.height*Ut),b.isDataArrayTexture?Nt=y.depth:b.isData3DTexture?Nt=Math.floor(y.depth*Ut):Nt=1,le=0,xe=0,Ne=0}B!==null?(te=B.x,Ie=B.y,nn=B.z):(te=0,Ie=0,nn=0);let P=vt.convert(k.format),L=vt.convert(k.type),D;k.isData3DTexture?(fe.setTexture3D(k,0),D=z.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(fe.setTexture2DArray(k,0),D=z.TEXTURE_2D_ARRAY):(fe.setTexture2D(k,0),D=z.TEXTURE_2D),pt.activeTexture(z.TEXTURE0),pt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,k.flipY),pt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),pt.pixelStorei(z.UNPACK_ALIGNMENT,k.unpackAlignment);let J=pt.getParameter(z.UNPACK_ROW_LENGTH),tt=pt.getParameter(z.UNPACK_IMAGE_HEIGHT),Et=pt.getParameter(z.UNPACK_SKIP_PIXELS),ft=pt.getParameter(z.UNPACK_SKIP_ROWS),Ot=pt.getParameter(z.UNPACK_SKIP_IMAGES);pt.pixelStorei(z.UNPACK_ROW_LENGTH,y.width),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,y.height),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,le),pt.pixelStorei(z.UNPACK_SKIP_ROWS,xe),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ne);let xt=b.isDataArrayTexture||b.isData3DTexture,It=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){let Ut=Zt.get(b),ee=Zt.get(k),me=Zt.get(Ut.__renderTarget),Wt=Zt.get(ee.__renderTarget);pt.bindFramebuffer(z.READ_FRAMEBUFFER,me.__webglFramebuffer),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Wt.__webglFramebuffer);for(let ht=0;ht<Nt;ht++)xt&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.get(b).__webglTexture,H,Ne+ht),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Zt.get(k).__webglTexture,mt,nn+ht)),z.blitFramebuffer(le,xe,le+$t,xe+Mt,te,Ie,te+$t,Ie+Mt,z.DEPTH_BUFFER_BIT,z.NEAREST);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Zt.has(b)){let Ut=Zt.get(b),ee=Zt.get(k);pt.bindFramebuffer(z.READ_FRAMEBUFFER,V),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,$);for(let me=0;me<Nt;me++)xt?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ut.__webglTexture,H,Ne+me):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ut.__webglTexture,H),It?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ee.__webglTexture,mt,nn+me):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ee.__webglTexture,mt),H!==0?z.blitFramebuffer(le,xe,le+$t,xe+Mt,te,Ie,te+$t,Ie+Mt,z.COLOR_BUFFER_BIT,z.NEAREST):It?z.copyTexSubImage3D(D,mt,te,Ie,nn+me,le,xe,$t,Mt):z.copyTexSubImage2D(D,mt,te,Ie,le,xe,$t,Mt);pt.bindFramebuffer(z.READ_FRAMEBUFFER,null),pt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else It?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(D,mt,te,Ie,nn,$t,Mt,Nt,P,L,y.data):k.isCompressedArrayTexture?z.compressedTexSubImage3D(D,mt,te,Ie,nn,y.width,y.height,Nt,P,y.data):z.texSubImage3D(D,mt,te,Ie,nn,$t,Mt,Nt,P,L,y):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,mt,te,Ie,$t,Mt,P,L,y.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,mt,te,Ie,y.width,y.height,P,y.data):z.texSubImage2D(z.TEXTURE_2D,mt,te,Ie,$t,Mt,P,L,y);pt.pixelStorei(z.UNPACK_ROW_LENGTH,J),pt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,tt),pt.pixelStorei(z.UNPACK_SKIP_PIXELS,Et),pt.pixelStorei(z.UNPACK_SKIP_ROWS,ft),pt.pixelStorei(z.UNPACK_SKIP_IMAGES,Ot),mt===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&z.generateMipmap(D),pt.unbindTexture()},this.initRenderTarget=function(b){Zt.get(b).__webglFramebuffer===void 0&&fe.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?fe.setTextureCube(b,0):b.isData3DTexture?fe.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?fe.setTexture2DArray(b,0):fe.setTexture2D(b,0),pt.unbindTexture()},this.resetState=function(){K=0,q=0,st=null,pt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Oe._getUnpackColorSpace()}};var pl=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},yx=new Ms(-1,1,1,-1,0,1),Jc=class extends Ve{constructor(){super(),this.setAttribute("position",new pe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new pe([0,2,0,0,2,0],2))}},Mx=new Jc,pr=class{constructor(t){this._mesh=new Ze(Mx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,yx)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var ml={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var od={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Se(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var mr=class i extends pl{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new Vt(t.x,t.y):new Vt(256,256),this.clearColor=new Se(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,a,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let p=new fn(r,a,{type:Sn,depthBuffer:!1});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);let f=new fn(r,a,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=od;this.highPassUniforms=oa.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ye({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Vt(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let d=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=d,this.bloomTintColors=[new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1),new G(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=oa.clone(ml.uniforms),this.blendMaterial=new Ye({uniforms:this.copyUniforms,vertexShader:ml.vertexShader,fragmentShader:ml.fragmentShader,premultipliedAlpha:!0,blending:Kr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Se,this._oldClearAlpha=1,this._basic=new nr,this._fsQuad=new pr(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Vt(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let a=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=a}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let a=0;a<t;a++)e.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<t;a+=2){let o=e[a],l=a+1<t?e[a+1]:0,d=o+l;s.push((a*o+(a+1)*l)/d),r.push(d)}return new Ye({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Vt(.5,.5)},direction:{value:new Vt(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new Ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};mr.BlurDirectionX=new Vt(1,0);mr.BlurDirectionY=new Vt(0,1);var bt=(i,t,e)=>new G(i,t,e);var Sx=()=>globalThis.scheduler?.yield?scheduler.yield():new Promise(i=>{let t=new MessageChannel;t.port1.onmessage=()=>{t.port1.close(),i()},t.port2.postMessage(0)});async function xl(i,{slice:t=12,alive:e=()=>!0}={}){let n=performance.now();for(;;){let s=i.next();if(s.done)return s.value;if(!(performance.now()-n<t)){if(await Sx(),!e())return null;n=performance.now()}}}function ha(i,t,e=8,{flow:n=[0,1],rough:s=0,seed:r=1,cap:a=!0}={}){let o=[],l=[],d=[],h=[],p=[],f=i.length,m=i.map((_,E)=>i[Math.min(f-1,E+1)].clone().sub(i[Math.max(0,E-1)]).normalize()),c=Math.abs(m[0].y)>.9?bt(1,0,0):bt(0,1,0);c.sub(m[0].clone().multiplyScalar(c.dot(m[0]))).normalize();let v=0;for(let _=0;_<f;_++){_&&(v+=i[_].distanceTo(i[_-1]),c.sub(m[_].clone().multiplyScalar(c.dot(m[_]))).normalize());let E=m[_].clone().cross(c),w=Ae(n[0],n[1],_/(f-1));for(let C=0;C<=e;C++){let T=C/e*We,x=s?1+s*(Math.sin(T*3+r+v*2.1)*.5+Math.sin(T*5-r*2+v*5)*.3+Math.sin(T*2+v*9+r)*.25):1,M=t[_]*x,I=Math.cos(T)*M,R=Math.sin(T)*M;if(o.push(i[_].x+c.x*I+E.x*R,i[_].y+c.y*I+E.y*R,i[_].z+c.z*I+E.z*R),l.push(C/e,v),h.push(w),p.push(c.x*I+E.x*R,c.y*I+E.y*R,c.z*I+E.z*R,v+r*3.3),_<f-1&&C<e){let O=_*(e+1)+C;d.push(O,O+1,O+e+1,O+1,O+e+2,O+e+1)}}}if(a){let _=o.length/3,E=i[f-1];o.push(E.x,E.y,E.z),l.push(0,v),h.push(n[1]),p.push(0,0,0,v+r*3.3);for(let w=0;w<e;w++)d.push((f-1)*(e+1)+w,(f-1)*(e+1)+w+1,_)}let u=new Ve;u.setAttribute("position",new pe(o,3)),u.setAttribute("uv",new pe(l,2)),u.setAttribute("aD",new pe(p,4)),u.setIndex(d),u.computeVertexNormals();let g=u.attributes.normal;for(let _=0;_<f;_++){let E=_*(e+1),w=E+e,C=g.getX(E)+g.getX(w),T=g.getY(E)+g.getY(w),x=g.getZ(E)+g.getZ(w),M=Math.hypot(C,T,x)||1;g.setXYZ(E,C/M,T/M,x/M),g.setXYZ(w,C/M,T/M,x/M)}return u}var Gn=(i,t=24)=>new Ki(i,!1,"centripetal").getPoints(t);function*vl({seeds:i,limbs:t=[],attract:e,step:n=.07,infl:s=.6,kill:r=.12,iters:a=140,bias:o=bt(0,0,0),jitter:l=.15,seed:d=7}){let h=pi(d),p=[];for(let c of i){let v=-1;for(let u of c)p.push({p:u.clone(),par:v,kids:[]}),v>=0&&p[v].kids.push(p.length-1),v=p.length-1}for(let[c,v]of t){let u=c;for(let g of v)p.push({p:g.clone(),par:u,kids:[]}),p[u].kids.push(p.length-1),u=p.length-1}let f=e.map(c=>({p:c,near:-1,d:1e9})),m=0;for(let c=0;c<a&&f.length;c++){yield;for(let u of f)for(let g=m;g<p.length;g++){let _=u.p.distanceTo(p[g].p);_<u.d&&(u.d=_,u.near=g)}for(let u=f.length-1;u>=0;u--)f[u].d<r&&f.splice(u,1);m=p.length;let v=new Map;for(let u of f)if(u.d<s){let g=v.get(u.near)||bt(0,0,0);g.add(u.p.clone().sub(p[u.near].p).normalize()),v.set(u.near,g)}if(!v.size){if(s*=1.3,s>3)break;continue}for(let[u,g]of v){let _=p[u];g.normalize().add(o),_.par>=0&&g.add(_.p.clone().sub(p[_.par].p).normalize().multiplyScalar(.55)),g.add(bt(h()-.5,h()-.5,h()-.5).multiplyScalar(l*2)).normalize().multiplyScalar(n).add(_.p),!_.kids.some(E=>p[E].p.distanceTo(g)<n*.35)&&(p.push({p:g,par:u,kids:[]}),_.kids.push(p.length-1))}}return p}function _l(i,{tip:t=.006,pow:e=2.3,base:n=null,smooth:s=3,thin:r=0}={}){for(let h=i.length-1;h>=0;h--){let p=i[h];p.r=p.kids.length?Math.pow(p.kids.reduce((f,m)=>f+Math.pow(i[m].r,e),0),1/e):t}let a=i.map((h,p)=>[h,p]).filter(([h])=>h.par<0);for(let[h]of a)h.dist=0;let o=0;for(let h of i)h.par>=0&&(h.dist=i[h.par].dist+h.p.distanceTo(i[h.par].p),o=Math.max(o,h.dist));for(let h=0;h<s;h++){let p=i.map(f=>{if(f.par<0||!f.kids.length)return f.p;let m=f.kids.reduce((c,v)=>i[c].r>i[v].r?c:v);return f.p.clone().multiplyScalar(.5).add(i[f.par].p.clone().add(i[m].p).multiplyScalar(.25))});i.forEach((f,m)=>f.p=p[m])}if(n){let h=Math.max(...a.map(([f])=>f.r)),p=Math.log(n/t)/Math.log(h/t);for(let f of i)f.r=t*Math.pow(f.r/t,p)}if(r)for(let h of i)h.r*=Ae(1,r,Math.sqrt(h.dist/o));let l=[],d=a.map(([,h])=>[h]);for(;d.length;){let h=d.pop(),p=h[h.length-1];for(;i[p].kids.length;){let m=i[p].kids.slice().sort((c,v)=>i[v].r-i[c].r);for(let c of m.slice(1))d.push([p,c]);p=m[0],h.push(p)}let f=h.map(m=>i[m].r);(i[h[0]].par>=0||h[0]!==h[1])&&h.length>1&&f[0]>f[1]*1.5&&i[h[0]].par>=0&&(f[0]=f[1]*1.4),l.push({pts:h.map(m=>i[m].p),r:f,flow:[i[h[0]].dist/o,i[p].dist/o]})}return{list:l,max:o}}var gl=class{constructor(t,e,n){this.o=t,this.h=n,this.n=[0,1,2].map(s=>Math.ceil((e[s]-t[s])/n)+1),this.f=new Float32Array(this.n[0]*this.n[1]*this.n[2]).fill(1),this.own=null,this.seg=[]}box(t,e,n){let{o:s,h:r,n:a,f:o}=this,l=[0,1,2].map(h=>Math.max(0,Math.floor((t[h]-s[h])/r))),d=[0,1,2].map(h=>Math.min(a[h]-1,Math.ceil((e[h]-s[h])/r)));for(let h=l[2];h<=d[2];h++)for(let p=l[1];p<=d[1];p++){let f=l[0]+a[0]*(p+a[1]*h);for(let m=l[0];m<=d[0];m++,f++)o[f]=n(s[0]+m*r,s[1]+p*r,s[2]+h*r,o[f],f)}}limb(t,e,n){let s=this.t||=new Float32Array(this.f.length).fill(9),r=[],a=this.ts||=new Int32Array(this.f.length),o=this.own||=new Int32Array(this.f.length).fill(-1),l=.13+n,d=this.f;this.f=s;let h=0,p=this.seg.length*1.7%23;for(let f=0;f<t.length-1;f++){let m=t[f],c=t[f+1],v=this.seg.push({a:m,b:c,s:h+p})-1,u=Math.max(e[f],e[f+1])+l,g=c.x-m.x,_=c.y-m.y,E=c.z-m.z,w=g*g+_*_+E*E||1e-9;this.box([Math.min(m.x,c.x)-u,Math.min(m.y,c.y)-u,Math.min(m.z,c.z)-u],[Math.max(m.x,c.x)+u,Math.max(m.y,c.y)+u,Math.max(m.z,c.z)+u],(C,T,x,M,I)=>{let R=((C-m.x)*g+(T-m.y)*_+(x-m.z)*E)/w;R=R<0?0:R>1?1:R;let O=C-m.x-g*R,F=T-m.y-_*R,U=x-m.z-E*R,V=Math.sqrt(O*O+F*F+U*U)-e[f]-(e[f+1]-e[f])*R;return M===9&&r.push(I),V<M&&(a[I]=v),Math.min(M,V)}),h+=Math.sqrt(w)}this.f=d;for(let f of r)s[f]<d[f]&&(o[f]=a[f]),d[f]=Ds(d[f],s[f],n),s[f]=9}local(t,e,n){let{o:s,h:r,n:a}=this,o=Math.round((t-s[0])/r)+a[0]*(Math.round((e-s[1])/r)+a[1]*Math.round((n-s[2])/r)),l=this.seg[this.own[o]];if(!l)return[0,0,0,0];let d=l.b.x-l.a.x,h=l.b.y-l.a.y,p=l.b.z-l.a.z,f=Math.hypot(d,h,p)||1e-6,m=((t-l.a.x)*d+(e-l.a.y)*h+(n-l.a.z)*p)/f;return[t-l.a.x-d/f*m,e-l.a.y-h/f*m,n-l.a.z-p/f*m,l.s+m]}at(t,e,n){let{o:s,h:r,n:a,f:o}=this,l=Je((t-s[0])/r,0,a[0]-1.001),d=Je((e-s[1])/r,0,a[1]-1.001),h=Je((n-s[2])/r,0,a[2]-1.001),p=l|0,f=d|0,m=h|0,c=l-p,v=d-f,u=h-m,g=1,_=a[0],E=a[0]*a[1],w=p+_*f+E*m,C=T=>o[T]*(1-c)+o[T+g]*c;return(C(w)*(1-v)+C(w+_)*v)*(1-u)+(C(w+E)*(1-v)+C(w+E+_)*v)*u}grad(t,e,n,s=this.h){return bt(this.at(t+s,e,n)-this.at(t-s,e,n),this.at(t,e+s,n)-this.at(t,e-s,n),this.at(t,e,n+s)-this.at(t,e,n-s)).normalize()}*mesh(){let{o:t,h:e,n,f:s}=this,[r,a,o]=n,l=new Int32Array(s.length).fill(-1),d=[],h=[],p=[],f=[1,r,r*a],m=[0,1,r,r+1,r*a,r*a+1,r*a+r,r*a+r+1],c=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let u=0;u<o-1;u++){yield;for(let g=0;g<a-1;g++){let _=r*(g+a*u);for(let E=0;E<r-1;E++,_++){let w=0;for(let U=0;U<8;U++)s[_+m[U]]<0&&w++;if(!w||w===8)continue;let C=0,T=0,x=0,M=0;for(let[U,V]of c){let $=s[_+m[U]],K=s[_+m[V]];if($<0==K<0)continue;let q=$/($-K);C+=Ae(U&1,V&1,q),T+=Ae(U>>1&1,V>>1&1,q),x+=Ae(U>>2,V>>2,q),M++}let I=t[0]+(E+C/M)*e,R=t[1]+(g+T/M)*e,O=t[2]+(u+x/M)*e;l[_]=d.length/3,d.push(I,R,O);let F=this.grad(I,R,O);h.push(F.x,F.y,F.z)}}}for(let u=1;u<o-1;u++){u%8===0&&(yield);for(let g=1;g<a-1;g++)for(let _=1;_<r-1;_++){let E=_+r*(g+a*u);for(let w=0;w<3;w++){let C=s[E]<0;if(C===s[E+f[w]]<0)continue;let T=f[(w+1)%3],x=f[(w+2)%3],M=l[E-T-x],I=l[E-x],R=l[E],O=l[E-T];M<0||I<0||R<0||O<0||(C?p.push(M,I,R,M,R,O):p.push(M,R,I,M,O,R))}}}let v=new Ve;return v.setAttribute("position",new pe(d,3)),v.setAttribute("normal",new pe(h,3)),v.setIndex(d.length>196605?new Yi(p,1):p),v}};function*ld(i=48){let t=pi(11),e=new Uint8Array(i*i*i*2),n=h=>{let p=Float32Array.from({length:h**3*3},t),f=Int32Array.from({length:h+2},(m,c)=>(c+h-1)%h);return(m,c,v)=>{m*=h,c*=h,v*=h;let u=m|0,g=c|0,_=v|0,E=9;for(let w=0;w<3;w++){let C=u+w-1-m,T=f[u+w]*h;for(let x=0;x<3;x++){let M=g+x-1-c,I=(T+f[g+x])*h;for(let R=0;R<3;R++){let O=(I+f[_+R])*3,F=C+p[O],U=M+p[O+1],V=_+R-1-v+p[O+2],$=F*F+U*U+V*V;$<E&&(E=$)}}}return 1-Math.min(1,Math.sqrt(E))}},s=n(3),r=n(6),a=n(12),o=n(9),l=0;for(let h=0;h<i*i;h++){h%24===0&&(yield);let p=h/i|0,f=h%i;for(let m=0;m<i;m++){let c=m/i,v=f/i,u=p/i;e[l++]=255*(s(c,v,u)*.6+r(c,v,u)*.28+a(c,v,u)*.12),e[l++]=255*(o(c,v,u)*.6+a(v,u,c)*.4)}}let d=new $i(e,i,i,i);return d.format=Ei,d.type=_n,d.minFilter=d.magFilter=pn,d.wrapS=d.wrapT=d.wrapR=Zs,d.unpackAlignment=1,d.needsUpdate=!0,d}var Rs=`
float h13(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h13(i),h13(i+vec3(1,0,0)),f.x),mix(h13(i+vec3(0,1,0)),h13(i+vec3(1,1,0)),f.x),f.y),mix(mix(h13(i+vec3(0,0,1)),h13(i+vec3(1,0,1)),f.x),mix(h13(i+vec3(0,1,1)),h13(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 bumpN(vec3 n,vec3 vp,float h,float k){vec3 sx=dFdx(vp),sy=dFdy(vp),r1=cross(sy,n),r2=cross(n,sx);float d=dot(sx,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*n-k*g);}
`,de={uTime:{value:0},uKeyV:{value:bt(-.4,.75,.5).normalize()},uDay:{value:1},uOpen:{value:1},uK:{value:new Array(13).fill(0)},uV:{value:new Array(13).fill(0)},uSweep:{value:0},uJade:{value:0},uSweepY:{value:9},uCloud:{value:0},uRain:{value:0},uMist:{value:0},uGold:{value:0},uDawn:{value:0},uDisc:{value:1},uSX:{value:0},uWave:{value:99},uWaveA:{value:0},uLamp:{value:0},uLampP:{value:bt(0,-99,0)},uHome:{value:0},uDoor:{value:0},uTree:{value:[0,0,0,0,0,0]},uWalk:{value:0}};function gr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ve;l.morphTargetsRelative=o;let d=0;for(let h=0;h<i.length;++h){let p=i[h],f=0,m=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let c in p.attributes){if(!n.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+c+'" attribute exists among all geometries, or in none of them.'),null;r[c]===void 0&&(r[c]=[]),r[c].push(p.attributes[c]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let c in p.morphAttributes){if(!s.has(c))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[c].length!==i[0].morphAttributes[c].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+c+'" morph attribute.'),null;a[c]===void 0&&(a[c]=[]),a[c].push(p.morphAttributes[c]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let c;if(e)c=p.index.count;else if(p.attributes.position!==void 0)c=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(d,c,h),d+=c}}if(e){let h=0,p=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let c=0;c<m.count;++c)p.push(m.getX(c)+h);h+=i[f].attributes.position.count}l.setIndex(p)}for(let h in r){let p=cd(r[h]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,p)}for(let h in a){let p=a[h][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<p;++f){let m=[];for(let v=0;v<a[h].length;++v)m.push(a[h][v][f]);let c=cd(m);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(c)}}}return l}function cd(i){let t,e,n,s=-1,r=0;for(let d=0;d<i.length;++d){let h=i[d];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let p=h.isInterleavedBufferAttribute?Pn:h.gpuType;if(s===-1&&(s=p),s!==p)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new dn(a,e,n),l=0;for(let d=0;d<i.length;++d){let h=i[d];if(h.isInterleavedBufferAttribute){let p=l/e;for(let f=0,m=h.count;f<m;f++)for(let c=0;c<e;c++){let v=h.getComponent(f,c);o.setComponent(f+p,c,v)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var bx=new Float64Array(1),A1=new Int32Array(bx.buffer);var Kc=i=>.45*an(.5,-7,i)-2.5*an(1.3,8.2,i),Ge=(i,t)=>{let e=i*i+t*t,n=Math.min(24,Math.max(0,-t-1)),s=(Ln(i*.7+3,1,t*.7+8,3)-.44)*.62*an(.4,1.6,Math.sqrt(e));return Kc(i)+.13*n*an(3,-6,i)-.15*n*an(-1,7,i)+.16*Math.exp(-e/.4)+.36*Math.exp(-e/1.5)-.16+s-.19*Math.exp(-(((i+1.18)/.62)**2))*an(-.45,.75,t)},ln=i=>1.5+(Ln(i*.5+2,3,1,3)-.44)*1.7+.2*Math.sin(i*.9+1)-.95*Math.exp(-(i*i)/2.4),Fn=i=>Ge(i,ln(i))-.1,wx=(i,t)=>{let e=(t+(Ln(i*.5+2,t*.6+2,2,3)-.47)*.9)*3.6,n=Math.floor(e),s=e-n;return(fs(n*3.7,2,5)-.5)*.34*an(0,.18,s)*(1-an(.82,1,s))};function xr(i,t){let e=Fn(i)-t;return ln(i)+.34*t-.2*Math.exp(-(((t-.38)/.24)**2))+((Ln(i*.9+1,e*.9,4,4)-.46)*1+wx(i,e)*an(.9,1.5,t))*an(0,.5,t)}function*Qc(i=250,t=46,e=66){let n=i+1,s=t+e+1,r=new Float32Array(n*s*3),a=new Float32Array(n*s*2),o=new Uint32Array(i*(s-1)*6),l=0;for(let d=0;d<s;d++){d%4===0&&(yield);for(let h=0;h<=i;h++,l++){let p=h/i*2-1,f=1+13*(.55*p+.45*p*p*p),m=ln(f),c=f,v,u,g=0;if(d<=t){let _=1-d/t;u=m-.03-27*_**2.3,c=f*(1+Math.max(0,-u)*.03),v=Ge(c,u)-.1*(1-Math.min(1,(m-u)/.4))**2}else g=5.4*((d-t)/e)**1.25,v=Fn(f)-g,u=xr(f,g);r[l*3]=c,r[l*3+1]=v,r[l*3+2]=u,a[l*2]=g,a[l*2+1]=Kc(f)}}l=0;for(let d=0;d<s-1;d++)for(let h=0;h<i;h++){let p=d*n+h,f=p+1,m=p+n,c=m+1;o[l++]=p,o[l++]=m,o[l++]=f,o[l++]=f,o[l++]=m,o[l++]=c}return{pos:r,uv:a,ix:o}}var ud=-12;function*jc(i,t,e=56,n=46,s=66){let r=e+3,a=n+s+1,o=new Float32Array(r*a*3),l=new Float32Array(r*a*2),d=[],h=[],p=0;for(let f=0;f<a;f++){f%12===0&&(yield);for(let m=-1;m<=e+1;m++,p++){let c=ud-t*i+t*m/e,v=ln(c),u=c,g,_,E=0;if(f<=n){let w=1-f/n;_=v-.03-27*w**2.3,u=c+ud*Math.max(0,-_)*.03,g=Ge(u,_)-.1*(1-Math.min(1,(v-_)/.4))**2}else E=5.4*((f-n)/s)**1.25,g=Fn(c)-E,_=xr(c,E);if(o.set([u,g,_],p*3),l.set([E,Kc(c)],p*2),f<a-1&&m<=e){let w=[p,p+r,p+1,p+1,p+r,p+r+1];d.push(...w),m>=0&&m<e&&h.push(...w)}}}return{pos:o,uv:l,all:d,ix:h}}var hd="/assets/scene/leaves-6NW42QRV.webp";var Ke={leaf:0,sprig:1,round:2,needle:3,fern:4,daisy:5,herb:6,clover:7};var Ex=async()=>{let i=await fetch(hd);if(!i.ok)throw new Error(`叶片图集没有取到：${i.status}`);return createImageBitmap(await i.blob(),{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"})};function dd(i){let t=new Tn(i);return t.colorSpace=ai,t.flipY=!1,t.needsUpdate=!0,t.generateMipmaps=!0,t.minFilter=ki,t.anisotropy=4,t}var vr=(i,t,e)=>Math.min(e,Math.max(t,i)),is=(i,t)=>Number.isFinite(i)?i:t,oi=i=>Math.round(i*1e4)/1e4,fd=i=>{let t=Math.max(1,is(i,14));return t<12?Math.log(1+t)/Math.log(13):t<=16?1:Math.min(1.25,1+.25*Math.log2(t/16))};var pd=[{dx:0,z:-1.75,h:4,r:1.38},{dx:.45,z:-2.25,h:4.7,r:1.72},{dx:-.4,z:-1.6,h:4.5,r:1.64},{dx:.25,z:-2,h:4.85,r:1.78},{dx:-.2,z:-2.4,h:4.6,r:1.68}],da=2;function md(i){let{main:t={},past:e=[],far:n=[],fruits:s=[4],clouds:r=3,gems:a=4}=i??{},o=fd(t.count),l=[...e,...n].map((d,h)=>{let p=vr(is(d.age,h+1)-h-1,0,4),f=fd(d.count),m=pd[h%pd.length],c=1-.03*p;return{year:d.year,count:d.count,age:Math.max(1,is(d.age,h+1)),i:h,x:oi(-5.12-6.4*h+m.dx),z:oi(m.z-.25*p),h:oi(m.h*(.8+.2*Math.min(1,f))*c),r:oi(m.r*(.66+.34*Math.min(1,f))*c),leaf:oi(.5+.5*f),fruits:vr(Math.round(is(s[h+1],0)),0,3)}});return{main:{year:t.year,count:is(t.count,14),crown:oi(o<=1?.68+.32*o:1+.2*(o-1)),leaf:oi(o<=1?.45+.55*o:1+.4*(o-1)),trunk:oi(.62+.38*Math.min(1,o)),fruits:vr(Math.round(is(s[0],4)),1,4)},past:l,edge:oi(-5.12-6.4*l.length),clouds:vr(Math.round(is(r,3)),3,5),gems:vr(Math.round(is(a,4)),1,4),filler:{left:l.length<1,right:!0}}}var ss=(i,t)=>t>0?i.past[Math.min(t,i.past.length)-1].x:0;function Cs(i,t){let e=0;for(let n=1;n<=i.past.length;n++)Math.abs(ss(i,n)-t)<Math.abs(ss(i,e)-t)&&(e=n);return e}function gd(i,t,e){let n=(ss(i,t)-e)/6.4,s=Math.abs(n),r=vr((s-2.3)/.5,0,1);return{x:oi(e+Math.sign(n)*(.1+1.5*s)),z:-9.2-1.1*(t%3),show:oi(r*r*(3-2*r))}}var Zn={x:-2.34,z:-1.22,yaw:.38,k:1.16},Qe=.62,Te=.46,In=.58,tu=.44,xd=.16,nu=Ge(Zn.x,Zn.z)+.1,yl=Math.cos(Zn.yaw),Ml=Math.sin(Zn.yaw),rs=Zn.k,Vn=(i,t,e)=>bt(Zn.x+(i*yl+e*Ml)*rs,nu+t*rs,Zn.z+(-i*Ml+e*yl)*rs),Rn={x0:.13,x1:.43,h:.47},An={x0:-.44,x1:-.08,y0:.24,y1:.5},eu=Vn(.28,0,Te+.14),_r=new Ki([[-.5,.34],[-.92,.6],[-1.36,.5],[-1.62,.06],[eu.x+.06,-.36],[eu.x,eu.z]].map(([i,t])=>bt(i,0,t))).getSpacedPoints(8).map(i=>[i.x,i.z]),Ax=(i,t,[e,n],[s,r])=>{let a=Je(((i-e)*(s-e)+(t-n)*(r-n))/((s-e)**2+(r-n)**2));return Math.hypot(i-e-a*(s-e),t-n-a*(r-n))},Rx=(i,t)=>{let e=9;for(let n=0;n<8;n++)e=Math.min(e,Ax(i,t,_r[n],_r[n+1]));return e},Cx=(i,t)=>{let e=9;for(let n=0;n<8;n++){let[s,r]=_r[n],[a,o]=_r[n+1],l=(i-s)/(a-s);if(l>=-.2&&l<=1.2){let d=t-r-(o-r)*l;d>0&&(e=Math.min(e,d))}}return e};function vd(i,t,e,n){if(t>1.9)return!1;let s=(i-Zn.x)/rs,r=(e-Zn.z)/rs,a=s*yl-r*Ml,o=s*Ml+r*yl,l=t-Ge(i,e);if(l<-.15)return!1;if(Math.abs(a)<Qe+.2&&Math.abs(o)<Te+.24||Rx(i,e)<.15+n*.3&&l<.6)return!0;if(l<.5){let d=Cx(i,e);if(d<.95&&n>.07+d*.07)return!0}return a>-.95&&a<.95&&o>0&&o<1.7&&(n>.3||l>.2)}var _d={value:_r.map(i=>new Vt(...i))},yd=Vn(Rn.x0,0,Te-.01),as={attr:"attribute vec3 aP;uniform float uDoor;uniform vec3 uHinge;varying vec3 vP;",move:"if(aP.z>.5){vec2 h=position.xz-uHinge.xz;float a=-uDoor*1.25,ca=cos(a),sa=sin(a);transformed.xz=uHinge.xz+vec2(h.x*ca-h.y*sa,h.x*sa+h.y*ca);}vL=transformed;vP=aP;vK=.5+.5*uHome;",vary:"varying vec3 vP;",color:`float id=floor(vP.x+.5),sd=vP.y*17.;float gr=vn(vec3(vQ.x*2.6+sd,vQ.y*24.,sd*3.))*.62+vn(vec3(vQ.x*8.+sd,vQ.y*76.,sd))*.38,hh=gr,em=0.;vec3 hc=mix(C(92.,68.,48.),C(196.,160.,118.),smoothstep(.16,.86,gr));hc*=.80+.30*fract(sd*.618);float low=smoothstep(.62,.0,vL.y-${nu.toFixed(3)});
    if(id<1.5&&id>.5){float r=length(vQ);hh=.5+.5*sin(r*190.+vn(vec3(vQ*20.,sd))*5.);hc=mix(C(150.,110.,70.),C(224.,186.,134.),hh)*(1.-.35*smoothstep(.035,.06,r));}
    if(id<.5)hc=mix(hc,mossC(vL)*.95,smoothstep(.52,.74,fbm(vL*6.)+low*.20)*.75);
    if(id>1.5&&id<2.5){float m=fbm(vL*7.),f=vn(vL*64.);hh=m*.6+f*.4;hc=mossC(vL*1.3)*(.62+.62*f);hc=mix(hc,C(152.,158.,84.),smoothstep(.50,.72,fbm(vL*2.7+3.))*.55);hc=mix(hc,C(120.,92.,62.)*(.7+.5*f),smoothstep(.63,.72,fbm(vL*4.3+8.))*.55);}
    if(id>2.5&&id<3.5){float a=fbm(vL*9.),f=vn(vL*44.);hh=a*.7+f*.3;hc=mix(C(128.,122.,108.),C(206.,198.,178.),a)*(.60+.5*f);hc=mix(hc,mossC(vL),smoothstep(.46,.66,fbm(vL*5.+1.)+low*.18)*.8);}
    if(id>4.5&&id<5.5)hc*=1.12;if(id>5.5&&id<6.5){float pl=abs(fract(vQ.y*17.)-.5);hc=mix(C(82.,56.,38.),C(158.,114.,76.),gr)*mix(.45,1.,smoothstep(.47,.40,pl));hh*=smoothstep(.49,.42,pl);}
    if(id>3.5&&id<4.5)hc=vec3(.030,.036,.034);if(id>6.5&&id<7.5)hc=vec3(.10,.05,.02);if(id>8.5)hc=vec3(.05,.03,.02);
    diffuseColor.rgb=hc;`,rough:"if(id>3.5&&id<4.5)roughnessFactor=.10;if(id>1.5&&id<2.5)roughnessFactor=1.;",normal:"if(!(id>3.5&&id<4.5))normal=bumpN(normal,-vViewPosition,hh,id>1.5&&id<2.5?.030:.012);",emis:`vec3 amb=vec3(1.,.50,.14);if(id>3.5&&id<4.5){vec2 w=vQ-vec2(.5,.38);float g=exp(-dot(w,w)*mix(2.6,6.5,uDay)),cu=smoothstep(.36,.47,abs(vQ.x-.5));em=uLamp*(mix(.34,.13,uDay)+mix(.95,1.7,uDay)*g)*mix(1.,.50+.16*sin(vQ.x*90.),cu);}if(id>6.5&&id<7.5)em=(.34+uLamp*.72)*(.5+.9*exp(-dot(vQ-.5,vQ-.5)*3.))*(.4+1.1*uDoorF);if(id>8.5)em=uLamp*1.5;
    totalEmissiveRadiance+=mix(mix(vec3(1.,.40,.075),amb,uDay),vec3(1.,.60,.22),clamp(em-.55,0.,1.)*.6)*em*mix(.80,1.25,uDay);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.66,.34)*uHome*.16*(1.-step(3.5,id)*step(id,4.5));
    if(id>1.5&&id<2.5)totalEmissiveRadiance+=vec3(.50,.62,.62)*uRain*mix(.10,.16,uDay)*smoothstep(.72,.86,vn(vL*26.+vec3(0.,uTime*.5,0.)));`};function Md({geo:i,lump:t,ico:e,rockAt:n,near:s,CELL:r,ramp:a,GC:o,LC:l,O3:d}){let h=pi(77),p=[],f=e(1),m=e(2),c=(j,gt,_t=h(),Yt=0)=>{j.index||j.setIndex([...Array(j.attributes.position.count).keys()]);for(let ie of Object.keys(j.attributes))["position","normal","uv"].includes(ie)||j.deleteAttribute(ie);let zt=j.attributes.position.count,Qt=new Float32Array(zt*3);for(let ie=0;ie<zt;ie++)Qt.set([gt,_t,Yt],ie*3);return j.setAttribute("aP",new dn(Qt,3)),p.push(j),j},v=new Be().makeRotationY(Zn.yaw).scale(bt(rs,rs,rs)).setPosition(Zn.x,nu,Zn.z),u=j=>j.applyMatrix4(v),g=(j,gt,_t,Yt,zt,Qt,ie=5,oe=null,De=0)=>{let ke=new bi(Yt,zt,Qt),z=ke.attributes.position,Pe=ke.attributes.uv,he=[Yt,zt,Qt],Ce=he.indexOf(Math.max(...he)),pt=[0,1,2].filter(ye=>ye!==Ce);for(let ye=0;ye<z.count;ye++){let Zt=[z.getX(ye),z.getY(ye),z.getZ(ye)];Pe.setXY(ye,Zt[Ce],Zt[pt[0]]+Zt[pt[1]])}return oe&&ke.applyMatrix4(new Be().makeRotationFromEuler(new zn(...oe))),ke.translate(j,gt,_t),c(u(ke),ie,h(),De)},_=(j,gt,_t,Yt=!0)=>{let zt=bt(gt[0]-j[0],gt[1]-j[1],gt[2]-j[2]),Qt=zt.length(),ie=new qn().setFromUnitVectors(bt(0,1,0),zt.clone().normalize()),oe=bt((j[0]+gt[0])/2,(j[1]+gt[1])/2,(j[2]+gt[2])/2),De=h(),ke=new Wr(_t*(.95+h()*.08),_t*(.97+h()*.08),Qt,11,3,!0),z=ke.attributes.uv,Pe=ke.attributes.position;for(let he=0;he<z.count;he++){z.setXY(he,Pe.getY(he),z.getX(he)*We*_t);let Ce=1+(Ln(Pe.getX(he)*9+De*9,Pe.getY(he)*3,Pe.getZ(he)*9,2)-.37)*.16;Pe.setX(he,Pe.getX(he)*Ce),Pe.setZ(he,Pe.getZ(he)*Ce)}if(ke.computeVertexNormals(),c(u(ke.applyQuaternion(ie).translate(oe.x,oe.y,oe.z)),0,De),Yt)for(let he of[-1,1]){let Ce=new Vr(_t*.97,11).rotateX(he>0?-Math.PI/2:Math.PI/2).translate(0,he*Qt/2,0),pt=Ce.attributes.uv;for(let ye=0;ye<pt.count;ye++)pt.setXY(ye,(pt.getX(ye)-.5)*2*_t,(pt.getY(ye)-.5)*2*_t);c(u(Ce.applyQuaternion(ie).translate(oe.x,oe.y,oe.z)),1,De)}},E=(j,gt,_t,Yt,zt=1,Qt=.8,ie=1)=>c(u(t(f,h,{c:bt(j,gt,_t),s:[Yt*zt,Yt*Qt,Yt*ie],cuts:4,rough:.1,tilt:.5})),3);g(0,-.1,0,Qe*2-.02,.3,Te*2-.02,3);for(let[j,gt]of[[11,_t=>[Ae(-Qe,Qe,_t),Te]],[8,_t=>[-Qe,Ae(-Te,Te,_t)]],[8,_t=>[Qe,Ae(-Te,Te,_t)]]])for(let _t=0;_t<2;_t++)for(let Yt=0;Yt<j;Yt++){let[zt,Qt]=gt((Yt+.25+_t*.4)/j);E(zt+(h()-.5)*.02,.005-_t*.085,Qt+(h()-.5)*.02,.062+h()*.018,1.12)}let w=.054,C=5,T=(In-.06)/C,x=j=>.085+j*T;for(let j=0;j<C;j++){let gt=x(j),_t=[];gt<Rn.h+.02&&_t.push([Rn.x0-.02,Rn.x1+.02]),gt>An.y0-.03&&gt<An.y1+.03&&_t.push([An.x0-.02,An.x1+.02]),_t.sort((Qt,ie)=>Qt[0]-ie[0]);let Yt=-Qe-.085;for(let[Qt,ie]of[..._t,[Qe+.085,9]])Qt-Yt>.02&&_([Yt,gt,Te],[Qt,gt,Te],w),Yt=ie;_([-Qe-.08,gt,-Te],[Qe+.08,gt,-Te],w);let zt=gt+T/2;for(let Qt of[-1,1])j<C&&_([Qt*Qe,zt,-Te-.08],[Qt*Qe,zt,Te+.085],w)}for(let j=0;j<4;j++){let gt=In+.045+j*.098,_t=Te*(1-(gt-In+.01)/tu);if(_t>.06)for(let Yt of[-1,1])_([Yt*Qe,gt,-_t],[Yt*Qe,gt,_t],w)}g(0,In/2+.04,0,Qe*2-.05,In,Te*2-.34,7).name="inner";let M=Te+xd,I=tu/Te*M,R=In+tu+.055,O=Math.hypot(M,I),F=Math.atan2(I,M),U=Qe+xd,V=(j,gt,_t,Yt)=>{let zt=_t*gt*M,Qt=R-gt*I,ie=_t*Math.sin(F),oe=Math.cos(F);return[j*U,Qt+oe*Yt,zt+ie*Yt]};for(let j of[-1,1]){g(0,R-I/2-.012,j*M/2,U*2-.02,.026,O,5,[j*F,0,0]);let gt=[],_t=[],Yt=[],zt=44,Qt=16;for(let ie=0;ie<=Qt;ie++)for(let oe=0;oe<=zt;oe++){let De=oe/zt*2-1,ke=ie/Qt,z=Math.min((1-Math.abs(De))*U,(1-ke)*O),Pe=Math.min(1,z/.045)**.5,he=V(De*(1+.012*Math.sin(ke*17+j)),ke*(1+.018*Math.sin(De*21+j*2)+.012*Math.sin(De*47)),j,-.006+Pe*(.062+(Ln(De*5+3,ke*3+j,2,3)-.44)*.12));if(gt.push(...he),_t.push(De,ke),oe<zt&&ie<Qt){let Ce=ie*(zt+1)+oe,pt=Ce+1,ye=Ce+zt+1,Zt=ye+1;j>0?Yt.push(Ce,ye,pt,pt,ye,Zt):Yt.push(Ce,pt,ye,pt,Zt,ye)}}c(u(i(gt,_t,Yt)),2)}for(let j of[-1,1])for(let gt of[-1,1])g(j*(U-.012),R-I/2-.045,gt*M/2,.03,.052,O,5,[gt*F,0,0]);g(0,R-I-.032,M-.008,U*2-.03,.04,.026,5);for(let j of[-.56,.56])_([j,.02,Te+.135],[j,In-.075,Te+.135],.022);for(let[j,gt,_t,Yt]of Array.from({length:96},()=>[(h()*2-1)*.93,.03+h()*.92,h(),h()])){let zt=Vn(...V(j,gt,1,.045)),Qt=Yt<.74?r.clover:Yt<.86?r.herb:r.fern;s.add(zt.x,zt.y-.02,zt.z,(h()-.5)*.4,1,.35,h()*We,(Qt===r.clover?.085:.13)*(.8+_t*.6),a(Qt===r.clover?l:o,.3+h()*.55),{aOff:d,aN:[0,1,.4],aRnd:h(),aReg:7,aCell:Qt})}g(.34,In+.4,-.17,.13,.62,.13,3);for(let j=0;j<7;j++)for(let gt=0;gt<5;gt++){let _t=gt/5*We+j*.7;E(.34+Math.cos(_t)*.066,In+.13+j*.088,-.17+Math.sin(_t)*.066,.052+h()*.012)}g(.34,In+.735,-.17,.2,.03,.2,3);let $=(An.x0+An.x1)/2,K=(An.y0+An.y1)/2,q=An.x1-An.x0,st=An.y1-An.y0,Y=(j,gt,_t,Yt,zt,Qt,ie=0)=>{let oe=i([-Yt/2,-zt/2,0,Yt/2,-zt/2,0,-Yt/2,zt/2,0,Yt/2,zt/2,0],[0,0,1,0,0,1,1,1],[0,1,3,0,3,2]);return ie&&oe.rotateY(-Math.PI/2),oe.translate(j,gt,_t),c(u(oe),Qt,.5)};Y($,K,Te+.012,q,st,4);for(let j of[-1,1])g($+j*q/2,K,Te+.03,.036,st+.07,.07),g($,K+j*st/2,Te+.03,q+.07,.036,.07);g($,K,Te+.03,.017,st,.03),g($,K+.01,Te+.03,q,.017,.03),g($,An.y0-.045,Te+.085,q+.1,.055,.085,6);for(let j=0;j<17;j++){let gt=Vn(Ae(An.x0-.01,An.x1+.01,(j+h()*.6)/17),An.y0-.025,Te+.085+(h()-.5)*.05);s.add(gt.x,gt.y,gt.z,(h()-.5)*.5,1,.35,h()*We,.085+h()*.04,a(o,.4+h()*.5),{aOff:d,aN:[0,.8,.6],aRnd:h(),aReg:7,aCell:j%3?r.herb:r.clover})}Y(-Qe-.06,In*.62,.02,.24,.21,4,1);for(let j of[-1,1])g(-Qe-.062,In*.62,.02+j*.13,.05,.27,.032),g(-Qe-.062,In*.62+j*.118,.02,.05,.032,.29);g(-Qe-.066,In*.62,.02,.022,.21,.014);let ot=Rn.x1-Rn.x0,At=(Rn.x0+Rn.x1)/2;g(At,Rn.h/2+.03,Te-.01,ot,Rn.h-.02,.03,6,null,1);for(let j of[.13,.38])g(At,j,Te+.008,ot-.03,.03,.014,5,null,1);c(u(new _s(.014,8,6).translate(Rn.x1-.045,.25,Te+.022)),5,.3,1);for(let j of[Rn.x0-.012,Rn.x1+.012])g(j,Rn.h/2+.03,Te+.03,.034,Rn.h+.02,.07);g(At,Rn.h+.045,Te+.03,ot+.09,.04,.075);for(let[j,gt,_t]of[[Te+.1,0,.4],[Te+.21,-.055,.5]])c(u(t(m,h,{c:bt(At,gt-.02,j),s:[_t/2,.045,.1],cuts:5,rough:.06,tilt:0})),3);g(.055,.475,Te+.085,.012,.012,.09,6),g(.055,.425,Te+.12,.034,.048,.034,9),g(.055,.455,Te+.12,.048,.01,.048,6),g(.055,.397,Te+.12,.044,.01,.044,6);for(let j=0;j<3;j++)for(let gt=0;gt<4-j;gt++)_([-Qe-.1-h()*.02,.02+j*.062,.3-(gt+j*.5)*.068],[-Qe-.27-h()*.03,.02+j*.062,.3-(gt+j*.5)*.068],.033);{let j=new Ki(_r.map(([_t,Yt])=>bt(_t,0,Yt))),gt=10;for(let _t=0;_t<gt;_t++){let Yt=j.getPointAt(.03+_t/(gt-1)*.9),zt=j.getTangentAt(.03+_t/(gt-1)*.9),Qt=_t%2?.04:-.04,ie=Yt.x+zt.z*Qt,oe=Yt.z-zt.x*Qt,De=.03;n(bt(ie,Ge(ie,oe)+.012,oe),Ae(.15,.112,_t/(gt-1))*(.92+h()*.2),(Ge(ie-De,oe)-Ge(ie+De,oe))/(2*De),(Ge(ie,oe-De)-Ge(ie,oe+De))/(2*De)+.1)}}for(let j=0;j<74;j++){let gt=h(),_t=gt<.55?Ae(-.86,.06,h()):gt<.78?-Qe-.14-h()*.25:Qe+.02+h()*.3,Yt=gt<.55?Te+.14+h()*.16:Ae(-.2,Te+.2,h()),zt=Vn(_t,0,Yt),Qt=h();s.add(zt.x,Ge(zt.x,zt.z)-.02,zt.z,(h()-.5)*.4,1,.2,h()*We,Qt<.5?.14+h()*.06:.18+h()*.07,a(o,.3+h()*.6),{aOff:d,aN:[0,1,.3],aRnd:h(),aReg:7,aCell:Qt<.5?r.clover:r.herb})}let Gt=gr(p);de.uLampP.value.copy(Vn(-.05,.16,Te+.34));let Ee=(j,gt)=>{let _t=[],Yt=[];for(let Qt=0;Qt<j;Qt++)_t.push(...gt(Qt)),Yt.push(h(),h(),h());let zt=new Ve;return zt.setAttribute("position",new pe(_t,3)),zt.setAttribute("s",new pe(Yt,3)),zt},Q={...de,uPx:{value:1}},Rt={transparent:!0,depthWrite:!1,blending:ii,blendSrc:si,blendDst:$n,uniforms:Q},kt=Vn(.34,In+.77,-.17),ue=new wi(2,1,12,40).translate(0,.5,0),Ct=new Ze(ue,new Ye({...Rt,side:un,uniforms:{...Q,uCh:{value:kt}},vertexShader:`uniform vec3 uCh;uniform float uTime;varying vec2 u;
    vec2 mid(float y){float t=uTime*.22;return vec2(-2.05*pow(y,1.35)+sin(y*5.-t*3.)*.03*y,.17*(1.-pow(1.-y,4.5))+.05*y+sin(y*5.-t*2.1)*.028*y);}
    void main(){float y=position.y;u=vec2(position.x,y);vec2 m=mid(y),d=normalize(mid(y+.01)-mid(max(y-.01,0.))),n=vec2(d.y,-d.x);vec3 p=uCh+vec3(m+n*position.x*mix(.04,.20,pow(y,.7)),0.);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,fragmentShader:Rs+`varying vec2 u;uniform float uTime,uDay,uRain,uGold,uLamp;
    void main(){float y=u.y,a=0.;for(int i=0;i<3;i++){float k=float(i),c=(k-1.)*.34*smoothstep(.05,.7,y)+(vn(vec3(y*3.6-uTime*.34,k*7.,uTime*.07))-.5)*.5*y,x=u.x-c,w=mix(.42,.30+.05*k,y);a+=exp(-x*x/(w*w))*(.35+.9*vn(vec3(u.x*2.4+k*3.,y*8.-uTime*.5,k*5.+uTime*.05)))*(k==1.?.55:.34);}
      a*=smoothstep(1.,.35,abs(u.x))*smoothstep(0.,.10,y)*pow(smoothstep(1.,.10,y),1.2)*(1.-.35*uRain);a=1.-exp(-a*mix(.75,1.5,uDay));vec3 col=mix(vec3(.24,.30,.34),mix(vec3(.90,.93,.90),vec3(1.,.86,.70),uGold),uDay);col+=vec3(1.,.48,.16)*uLamp*exp(-y*16.)*mix(.35,.08,uDay);gl_FragColor=vec4(col*a,a);}`})),se=Vn(...V(-1,1,1,0)),ze=Vn(...V(1,1,1,0)),ne=new Ji(Ee(30,j=>{let gt=(j+h()*.95)/30;return[Ae(se.x,ze.x,gt),Ae(se.y,ze.y,gt)-.01,Ae(se.z,ze.z,gt)+.015]}),new Ye({...Rt,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uRain;varying float a;varying float h;void main(){float c=uTime*(.55+.35*s.x)+s.y*9.,f=fract(c);float hang=step(f,.62);float t=max(0.,f-.62)/.38;vec3 p=position;p.y-=t*t*.82;h=hang;a=uRain*(hang>.5?smoothstep(0.,.5,f):1.-smoothstep(.75,1.,t));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(2.2+1.7*s.z);if(uRain<.02)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying float a,h;uniform float uDay,uLamp;void main(){vec2 q=gl_PointCoord-.5;q.x*=mix(2.6,1.,h);float k=a*smoothstep(.5,.05,length(q));k*=.78;gl_FragColor=vec4((mix(vec3(.55,.68,.76),vec3(.96,1.02,1.02),uDay)+vec3(1.,.55,.2)*uLamp*mix(.7,.15,uDay))*k,k*.7);}"}));for(let j of[Ct,ne])j.frustumCulled=!1,j.renderOrder=4;let Re=Vn(0,R,0).y,Ue=[[-U,R-I,M],[U,R-I,M],[-U,R,0],[U,R,0],[-Qe,-.04,Te],[Qe,-.04,Te],[-U,R-I,-M]].map(j=>Vn(...j));return{g:Gt,extras:[Ct,ne],U:Q,house:Ue,door:Vn(.28,.27,Te),win:Vn($,K,Te),roofTop:Re}}var os=qr,Sd=i=>[.11*Math.sin(i*1.25+.5)-.05,.06*Math.sin(i*1.05)],Px=i=>`vec3(${i.map(t=>t.toFixed(4)).join()})`,Ix="vec3 C(float r,float g,float b){return pow(vec3(r,g,b)/255.,vec3(2.2));}",lu=[0,2.75,0],Pd=`uniform float uTime,uOpen,uRain,uHome,uSweep,uSweepY;uniform float uK[13],uV[13];
uniform float uTree[6];
// 元素下标：12 到 16 是精细画着的往年的树，17 是远处的剪影；各棵分开亮
int RG(float r){return int(min(r,12.)+.5);}
float KV(float r){return r<11.5?uV[int(r+.5)]:uV[12]*uTree[int(r-11.5)];}
float A(int i){return uOpen*(.4+.6*uK[i]);}
vec3 crown(vec3 p){vec3 d=p-${Px(lu)};return d*vec3(1.,.72,1.)*smoothstep(2.0,3.3,p.y+length(p.xz)*.35)*.10*A(4);}
vec3 rootv(vec3 p){return vec3(p.x*.018,-.03,.07)*smoothstep(-.3,-1.3,p.y)*A(8);}
mat3 rotv(vec3 a,float t){float c=cos(t),s=sin(t),k=1.-c;return mat3(c+a.x*a.x*k,a.y*a.x*k+a.z*s,a.z*a.x*k-a.y*s,a.x*a.y*k-a.z*s,c+a.y*a.y*k,a.z*a.y*k+a.x*s,a.x*a.z*k+a.y*s,a.y*a.z*k-a.x*s,c+a.z*a.z*k);}`,bd="transpose(mat3(instanceMatrix))",wd="dot(instanceMatrix[0].xyz,instanceMatrix[0].xyz)",Id={wood:"float mn=step(uv.x,.5);transformed+=crown(position)*mn+rootv(position)*mn;float lw=smoothstep(-.35,.05,position.y-.0*position.x)*step(position.z,1.2);vK=mix(uV[8],mix(uV[5],uV[6]*(1.-smoothstep(1.9,2.5,position.y))+uV[5]*smoothstep(1.9,2.5,position.y),mn),lw);if(uv.x>11.5)vK=KV(uv.x);",rock:`vL=(instanceMatrix*vec4(position,1.)).xyz;int rg=int(aReg+.5);float am=A(rg);float bob=sin(uTime*.5+aRnd*40.)*.5+.5;mat3 rm=rotv(normalize(vec3(sin(aRnd*50.),cos(aRnd*31.),.6)),(am*(.12+aRnd*.4)+bob*.04*am)*step(.001,dot(aOff,aOff)));transformed=rm*position+${bd}*(aOff*am*(.94+.06*bob))/${wd};vNw=mat3(instanceMatrix)*normal;vKind=aKind;vK=uV[rg];`,card:`vec3 ip=instanceMatrix[3].xyz;vL=ip;int rg=RG(aReg);float am=A(rg);float gu=sin(uTime*.7+ip.x*1.3+ip.y*.8)*.5+sin(uTime*1.7+ip.z*3.+aRnd*20.)*.35+uSweep*exp(-pow((ip.y-uSweepY)*.9,2.))*1.5*sin(uSweepY*2.4+ip.x*1.6+aRnd*2.);vec3 lo=(rg==4?crown(ip):vec3(0.))+aOff*am*(.11+.26*pow(aRnd,7.))+vec3(.014,.004,.008)*gu*smoothstep(.4,4.5,ip.y);lo.y-=pow(aRnd,7.)*.12*am*step(.001,dot(aOff,aOff));
    transformed.z+=position.y*position.y*gu*.10;transformed.y-=position.y*uRain*(.05+.07*pow(.5+.5*sin(uTime*(5.+aRnd*6.)+aRnd*90.),6.));transformed+=${bd}*lo/${wd};vK=KV(aReg);vCell=vec3((vec2(mod(aCell,4.),1.-floor(aCell/4.))+uv)*vec2(.25,.5),aRnd);`,blade:"vec3 ip=instanceMatrix[3].xyz;vL=ip;transformed.x+=position.y*position.y*.16*sin(uTime*.9+ip.x*2.+ip.z*1.5);vK=uV[7];",land:"vNw=normal;vD2=uv;vK=mix(uV[7],uV[9],smoothstep(.1,.5,uv.x));",still:"vK=uV[3];",cap:"vK=uV[7];",house:as.move},Dd={wood:"",rock:"attribute vec3 aOff;attribute float aReg,aRnd,aKind;varying vec3 vNw;varying float vKind;",card:"attribute vec3 aOff,aN;attribute float aRnd,aReg,aCell;varying vec3 vCell;",blade:"",land:"varying vec3 vNw;varying vec2 vD2;",still:"",cap:"",house:as.attr},Dx={rock:"varying vec3 vNw;varying float vKind;",card:"varying vec3 vCell;uniform sampler2D tL;",land:"varying vec3 vNw;varying vec2 vD2;",house:as.vary};function ls(i,t,e,{head:n="",color:s="",rough:r="",normal:a="",emis:o="",uniforms:l={}}={}){let d=e==="wood",h=`varying vec3 vL;varying vec2 vQ;varying float vK;${d?"attribute vec4 aD;varying vec4 vD;":""}${Pd}${Dd[e]}
`,p=`#include <begin_vertex>
vL=position;vQ=uv;${d?"vD=aD;":""}
${Id[e]}`;return i.onBeforeCompile=f=>{Object.assign(f.uniforms,de,l),f.vertexShader=h+f.vertexShader.replace("#include <begin_vertex>",p),e==="card"&&(f.vertexShader=f.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(mix(normal*sign(dot(mat3(instanceMatrix)*normal,aN)+.0001),normalize(transpose(mat3(instanceMatrix))*aN),.66));")),f.fragmentShader=`${d?"varying vec4 vD;":""}varying vec3 vL;varying vec2 vQ;varying float vK;uniform float uTime,uDay,uOpen,uWave,uWaveA,uRain,uLamp,uHome,uSweep,uSweepY,uJade;uniform float uK[13],uV[13];uniform vec3 uKeyV,uLampP;${Dx[e]||""}
${Rs}${Ix}
${n}
`+f.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
${s}diffuseColor.rgb*=1.-.13*uRain;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
${r}roughnessFactor*=1.-.34*uRain;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
${a}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
float wv=uWaveA*exp(-pow((vL.y-uWave)*1.9,2.));totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.86,.56)*uSweep*exp(-pow((vL.y-uSweepY)*1.15,2.))*mix(.55,.42,uDay);
${o}{vec3 lq=vL-uLampP;totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.54,.20)*uLamp*exp(-dot(lq*vec3(1.,1.5,1.),lq)*2.0)*mix(.85,.30,uDay);}`).replace("#include <opaque_fragment>",`outgoingLight*=mix(vec3(mix(.74,.97,uDay)),vec3(1.17,1.11,1.01),vK);outgoingLight=min(outgoingLight,vec3(6.));
#include <opaque_fragment>`)},i.defines={...i.defines||{},USE_UV:""},i.customProgramCacheKey=()=>t,i}var iu=(i,t)=>{let e=new ys({side:un});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,de,{tL:t}),n.vertexShader=`varying vec3 vL;varying vec2 vQ;varying float vK;${Pd}${Dd[i]}
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
${Id[i].replace(/vNw=[^;]+;/,"")}`),i==="card"&&(n.fragmentShader=`varying vec3 vCell;uniform sampler2D tL;
`+n.fragmentShader.replace("void main() {",`void main() {
if(texture2D(tL,vCell.xy).r<.45)discard;`))},e.defines={USE_UV:""},e.customProgramCacheKey=()=>"sh"+i,e},Lx="float bk0=fbm(vL*vec3(4.5,1.6,4.5)+2.);float th=clamp(length(vD.xyz)*4.,.0,1.);vec3 bp=vD.xyz*mix(31.,16.,th)+vD.w*vec3(2.1,2.9,1.7)*mix(1.5,1.,th)+bk0*vec3(3.,1.2,-3.);float bk=abs(vn(bp)*2.-1.)*.62+abs(vn(bp*vec3(2.1,1.7,2.1)+4.)*2.-1.)*.38;float ridge=smoothstep(.04,.52,bk);float fine=vn(vD.xyz*64.+vD.w*vec3(9.,15.,11.));float jn=smoothstep(1.5,3.,length(fwidth(vD))/(length(fwidth(vL))+1e-6));ridge=mix(ridge,smoothstep(.25,.7,fbm(vL*vec3(11.,6.,11.))),jn);fine=mix(fine,.5,jn);float hgt=ridge*.78+fine*.22;float bf=1.-.8*smoothstep(.5,1.5,length(fwidth(bp)));hgt=mix(.58,hgt,bf);",Td=`float veinV(vec3 p,float d){float a=abs(fbm(p*vec3(.55,1.3,.55)+5.)-.47+.022*(vn(p*6.)-.5));return (smoothstep(.0055,.0008,a)+.22*smoothstep(.030,.0,a))*smoothstep(1.3,2.1,d)*smoothstep(.34,.60,vn(p*.7+1.));}
vec3 earth(vec3 p,float d0,float rocky,out float h,out float wet){float w=(fbm(p*vec3(.7,.6,.7)+2.)-.47)*1.0+(vn(p*5.)-.5)*.10;float y=-d0+w;
  vec3 c=C(74.,60.,47.);float e;e=smoothstep(-.16,-.34,y);c=mix(c,C(110.,86.,66.),e);e=smoothstep(-.80,-1.0,y);c=mix(c,C(150.,122.,94.),e);e=smoothstep(-1.5,-1.64,y);c=mix(c,C(178.,158.,130.),e);e=smoothstep(-2.3,-2.46,y);c=mix(c,C(140.,138.,126.),e);
  float b=fract(y*3.6),id=h13(vec3(floor(y*3.6),3.,8.)),deep=smoothstep(-1.1,-1.6,y);c*=mix(1.,.82+.36*id,deep);c=mix(c,C(168.,134.,104.),deep*step(.8,id)*.6);float seam=smoothstep(0.,.14,b)*(1.-smoothstep(.90,1.,b));c*=mix(1.,mix(.72,1.,seam),deep*.7);
  float g=fbm(p*6.),g2=vn(p*30.);float peb=smoothstep(.70,.78,vn(p*11.+4.))*(1.-deep);c=mix(c,C(176.,150.,118.)*(.7+.5*g2),peb*.22);c*=.60+.56*g+.32*g2;wet=smoothstep(-.1,-.5,y)*(1.-smoothstep(-.9,-1.3,y));h=g*.6+g2*.25*(1.-rocky*.5)*(1.-smoothstep(.3,.9,length(fwidth(p*30.))))+seam*.3*deep+peb*.15;return c;}`,Sl="vec3 mossC(vec3 p){return mix(C(66.,86.,40.),C(150.,166.,80.),fbm(p*5.)*.85+vn(p*26.)*.32);}",Fx="float tl=pow(clamp(dot(normalize(vViewPosition),-uKeyV)*.5+.62,0.,1.),2.)*.55+max(dot(normal,uKeyV),0.)*.28;",Ed="vec3 hue(float i){return i<.5?vec3(.92,.56,.20):i<1.5?mix(vec3(.50,.36,.76),vec3(.95,.58,.20),uJade):i<2.5?mix(vec3(.26,.62,.60),vec3(.16,.72,.70),uJade):mix(vec3(.84,.50,.50),vec3(.30,.66,.52),uJade);}";function Nx(i,t,e){let n="vec3(.34,.78,.58)*ve*(.6+.4*sin(uTime*.9-vL.x*1.7+vL.y*2.3))*(mix(.55,.20,uDay)+vK*.20+wv*1.1+uJade*.75)",s=ls(new os({roughness:.9}),"wood","wood",{head:Sl,color:`${Lx}float sp=vQ.x;vec3 wc=mix(C(70.,53.,41.),C(180.,154.,124.),smoothstep(.12,.95,hgt));wc=mix(wc,C(198.,180.,154.),.34*smoothstep(.5,.8,bk0));
    wc=mix(wc,mix(C(88.,66.,50.),C(190.,160.,126.),hgt),smoothstep(-.1,-.8,vL.y)*.85);
    if(sp>.5&&sp<1.5){float ln=smoothstep(.62,.74,vn(vec3(vD.xz*9.,vD.w*13.)))*smoothstep(.35,.6,vn(vec3(vD.w*3.,vD.xz*3.)));wc=mix(mix(C(206.,200.,184.),C(238.,233.,218.),fine),C(70.,64.,56.),ln*.85);hgt=.6-ln*.3;}
    if(sp>1.5&&sp<11.5)wc*=vec3(.66,.60,.58);
    float ms=smoothstep(.48,.66,fbm(vL*2.6+4.)+.18*smoothstep(1.5,.0,abs(vL.y-.2)))*smoothstep(-.9,-.1,vL.y)*(1.-smoothstep(1.9,3.0,vL.y))*step(sp,1.5)*(1.-.7*step(.5,sp));wc=mix(wc,mossC(vL),ms*.72*(.45+.55*ridge));diffuseColor.rgb=wc*mix(.8,1.,uDay);`,normal:"normal=bumpN(normal,-vViewPosition,hgt,.042*bf);",emis:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.72,.42)*vK*.10+vec3(.62,.86,.42)*wv*.30*(1.-ridge*.6);float rk=uV[8]*smoothstep(-.15,-.5,vL.y);totalEmissiveRadiance+=vec3(1.,.66,.28)*rk*(.05+.30*pow(.5+.5*sin(vD.w*3.2-uTime*1.5),6.))*(.35+.65*ridge);"}),r=ls(new os({roughness:.95}),"land","land",{uniforms:{uGem:t,uPath:e},head:Td+Sl+`uniform vec3 uGem[4];uniform vec2 uPath[9];float sg(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}${Ed}`,color:`float eh,wet;float dp=max(vD2.x,0.);vec3 ec=earth(vL,dp,0.,eh,wet);float ve=veinV(vL,dp);ec=mix(ec,C(132.,178.,150.),ve*.7);
    float gm=smoothstep(.25,.62,normalize(vNw).y)*smoothstep(.30,.03,dp+(vn(vL*6.)-.5)*.3);float bare=smoothstep(.60,.72,fbm(vL*1.3+9.));vec3 gc=mix(mossC(vL)*.86,C(150.,126.,92.)*(.7+.5*eh),bare*.55);gc=mix(gc,C(132.,156.,84.)*(.75+.4*vn(vL*3.)),smoothstep(-2.,-9.,vL.z)*.7);float pd=9.;for(int i=0;i<8;i++)pd=min(pd,sg(vL.xz,uPath[i],uPath[i+1]));pd+=(vn(vL*9.)-.5)*.10;gc=mix(gc,mix(C(158.,128.,92.),C(222.,196.,152.),eh)*(.84+.3*vn(vL*22.)),smoothstep(.24,.10,pd)*.95);ec=mix(ec,gc,gm);ve*=1.-gm;vec3 gl=vec3(0.);float gd=9.;for(int i=0;i<4;i++){float q=distance(vL,uGem[i]);gd=min(gd,q);gl+=hue(float(i))*exp(-q*q*9.);}ec*=mix(.13,1.,smoothstep(.20,.50,gd+.20*(eh-.4)));diffuseColor.rgb=ec;`,rough:"roughnessFactor=mix(mix(.95,.68,wet),.28,ve);",normal:"normal=bumpN(normal,-vViewPosition,eh,.085*(1.-gm*.7));",emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.74,.46)*vK*.09+${n}+vec3(.45,.72,.5)*wv*.10+gl*(.5+eh)*(mix(.16,.07,uDay)+uJade*.45+uV[11]*.20+.02*sin(uTime*1.1));`}),a=ls(new os({roughness:.88}),"rock","rock",{head:Td+Sl,color:`float eh,wet;float dp=vKind>.5&&vKind<1.5?1.15:max(-(vL.y)-.1,0.);vec3 ec=earth(vL,dp,1.,eh,wet);float ve=0.;float rg1=fbm(vL*7.),rg2=vn(vL*31.);if(vKind>1.5){ec=mix(C(146.,142.,128.),C(200.,192.,172.),rg1)*(.60+.48*rg2);ve=veinV(vL,dp);}if(vKind>2.5)ec=mix(C(74.,57.,45.),C(178.,152.,122.),smoothstep(.2,.75,rg1+.3*(vn(vL*vec3(38.,7.,38.))-.5)))*(.66+.44*rg2);
    float ms=vKind>1.5&&vKind<2.5?smoothstep(.10,.75,normalize(vNw).y+(fbm(vL*4.)-.45)*1.4)*smoothstep(1.3,.1,dp):0.;if(abs(vKind-1.6)<.05){ms*=smoothstep(.46,.62,fbm(vL*8.+2.))*.7;ec*=1.42;}ec=mix(ec,mossC(vL),ms*.92);diffuseColor.rgb=ec;`,normal:"normal=bumpN(normal,-vViewPosition,mix(eh,rg1*.8,ms),.05);",emis:`totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.76,.46)*vK*.10+${n}*.8+vec3(.45,.72,.5)*wv*.10;`}),o=ls(new os({roughness:.16,flatShading:!0,envMapIntensity:1.5}),"gem","rock",{head:Ed,color:"vec3 hc=hue(vKind);float up=vQ.y,mk=fbm(vL*9.);diffuseColor.rgb=mix(mix(vec3(.50,.46,.42),hc*.55,.45),hc*.72+.10,smoothstep(.05,.75,up+(mk-.45)*.5))*(.72+.5*mk);",rough:"roughnessFactor=mix(.62,.12,smoothstep(.1,.6,vQ.y))+.10*mk;",emis:"float nv=abs(dot(normal,normalize(vViewPosition)));totalEmissiveRadiance+=hc*((.03+.34*pow(1.-nv,2.2)+.16*smoothstep(.35,1.,vQ.y)*(.3+1.2*mk))*(mix(1.3,.75,uDay)+uJade*1.3+uV[11]*.9+.14*sin(uTime*1.1+vKind*1.7)));"}),l=ls(new os({roughness:.58,side:un,alphaToCoverage:!0}),"card","card",{uniforms:{tL:i},color:"vec4 tx=texture2D(tL,vCell.xy);float aw=fwidth(tx.r);diffuseColor.a=clamp((tx.r-.42)/max(aw,.02)+.5,0.,1.);if(diffuseColor.a<.02)discard;float sd=tx.g/max(tx.r,.2),pt=smoothstep(.35,.8,tx.b/max(tx.r,.2)),ey=smoothstep(.15,.4,tx.b/max(tx.r,.2))*(1.-pt);vec3 pc=vCell.z<.55?vec3(1.,.96,.88):(vCell.z<.8?vec3(1.,.80,.42):vec3(.86,.76,.95));diffuseColor.rgb=mix(mix(diffuseColor.rgb*(.34+.92*sd),pc*sd*.95,pt),vec3(.95,.60,.16),ey);",normal:"normal=normalize(vNormal);",emis:`${Fx}totalEmissiveRadiance+=diffuseColor.rgb*mix(vec3(1.15,1.1,.5),vec3(.12),pt)*tl*mix(.14,.42,uDay)*(1.+.35*vK)+vec3(.75,1.,.5)*wv*.16*sd;`}),d=ls(new os({roughness:.7,side:un}),"blade","blade",{color:"diffuseColor.rgb*=.46+.80*vQ.y;",normal:"normal=normalize(mix(normal,(viewMatrix*vec4(0.,1.,0.,0.)).xyz,.7));",emis:"totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.1,.5)*.13*vQ.y*uDay+vec3(.6,.9,.5)*wv*.25*vQ.y;"}),h=(f,m,c)=>v=>ls(new os({roughness:.5,side:un,vertexColors:!0}),f,f==="cap"?"cap":"still",{head:m,emis:c,uniforms:v});return{house:ls(new os({roughness:.86,side:un}),"house","house",{head:Sl+"uniform float uDoorF;",color:as.color,rough:as.rough,normal:as.normal,emis:as.emis,uniforms:{uHinge:{value:yd},uDoorF:de.uDoor}}),wood:s,land:r,rock:a,gem:o,card:l,blade:d,petal:h("petal","uniform float uGl;","float fr=pow(1.-abs(dot(normal,normalize(vViewPosition))),1.4);float vein=smoothstep(.16,.0,abs(fract(vQ.x*6.)-.5))*.25;if(vQ.y>-.5)totalEmissiveRadiance+=mix(vec3(1.,.62,.34),vec3(1.,.86,.66),vQ.y)*(.16+.34*fr+vein*.3+uGl*.42)*mix(1.25,.42,uDay);"),cap:h("cap","","totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.8,.5)*.12;")({})}}var Mr=(i,t=0)=>{let e=i.attributes.position.count,n=new Float32Array(e*2);if(t)for(let s=0;s<e;s++)n[s*2]=t;return i.setAttribute("uv",new dn(n,2)),i};function bl(i){let t=new Xr(1,i).deleteAttribute("uv").deleteAttribute("normal"),e=t.attributes.position,n=new Map,s=[],r=[];for(let a=0;a<e.count;a++){let o=[e.getX(a),e.getY(a),e.getZ(a)].map(l=>Math.round(l*1e4)).join();n.has(o)||(n.set(o,s.length/3),s.push(e.getX(a),e.getY(a),e.getZ(a))),r.push(n.get(o))}return{q:s,ix:r}}function yr(i,t,{c:e,s:n,cuts:s=0,rough:r=.28,tilt:a=.3}){let o=Array.from({length:s},()=>{let m=t()*We,c=t()*2-1,v=Math.sqrt(1-c*c);return[v*Math.cos(m),c,v*Math.sin(m),.52+t()*.3]}),l=t()*50,d=[],h=new zn((t()-.5)*a,t()*We,(t()-.5)*a),p=bt(0,0,0);for(let m=0;m<i.q.length;m+=3){let c=i.q[m],v=i.q[m+1],u=i.q[m+2],g=1;for(let _ of o){let E=c*_[0]+v*_[1]+u*_[2];E>.01&&(g=Ds(g,_[3]/E,.06))}g*=1+(Ln(c*1.6+l,v*1.6,u*1.6,4)-.47)*r*3+(s?0:(fs(c*7+l,v*7,u*7)-.5)*r*.6),p.set(c*g*n[0],v*g*n[1],u*g*n[2]).applyEuler(h),d.push(p.x+e.x,p.y+e.y,p.z+e.z)}let f=new Ve;return f.setAttribute("position",new pe(d,3)),f.setIndex(i.ix.slice()),f.computeVertexNormals(),Mr(f)}var Gi=i=>new Se(i),li=(...i)=>i.map(Gi),Ux=new Se,Jn=(i,t)=>{let e=Je(t,0,.9999)*(i.length-1),n=e|0;return Ux.copy(i[n]).lerp(i[n+1],e-n)},cs=(i,t,e,n)=>{let s=new Ve;return s.setAttribute("position",new pe(i,3)),s.setAttribute("uv",new pe(t,2)),s.setIndex(e.length>65535*3||i.length>196605?new dn(e instanceof Uint32Array?e:new Uint32Array(e),1):Array.from(e)),n?s.setAttribute("normal",new pe(n,3)):s.computeVertexNormals(),s},su=()=>cs([-.5,0,0,.5,0,0,-.5,1,0,.5,1,0],[0,0,1,0,0,1,1,1],[0,1,3,0,3,2]),ru=i=>{for(let t of i)for(let e of Object.keys(t.attributes))["position","normal","uv","aD"].includes(e)||t.deleteAttribute(e);return gr(i)},au=i=>{let t=new Ve;for(let e of["position","normal","uv"])t.setAttribute(e,i.attributes[e]);return t.setIndex(i.index)},Ad=()=>cs([-.5,0,.1,0,0,0,.5,0,.1,-.5,1,.02,0,1,-.08,.5,1,.02],[0,0,.5,0,1,0,0,1,.5,1,1,1],[0,1,4,0,4,3,1,2,5,1,5,4]),Rd=()=>{let i=[],t=[],e=[];for(let n=0;n<=5;n++){let s=n/5,r=1.25-s*1.75,a=s*.86-.16*s*s,o=.62*s-.98*(s-.5)**2+.245;if(i.push(-.34,o*.72,a,.34,o*.72,a),t.push(.02,s,.98,s),n<5){let l=n*2;e.push(l,l+1,l+3,l,l+3,l+2)}}return cs(i,t,e)},Cd=i=>{let t=[],e=[],n=[];for(let s=0;s<7;s++){let r=s/7*We+i(),a=.65+i()*.5,o=.18+i()*.42,l=.05,d=Math.cos(r),h=Math.sin(r),p=d*.07,f=h*.07,m=t.length/3;for(let c of[0,.5])for(let v of[-1,1])t.push(p+d*o*c*c-h*v*l*(1-c*.35),a*c,f+h*o*c*c+d*v*l*(1-c*.35)),e.push(v*.5+.5,c*a);t.push(p+d*o,a*(1-o*.3),f+h*o),e.push(.5,a),n.push(m,m+1,m+3,m,m+3,m+2,m+2,m+3,m+4)}return cs(t,e,n)},en=class i{constructor(t,e,n=1){this.keep=n,this.swell=n<1?n**-.38:1,this.cap=t,this.n=this.seen=0,this.m=new Float32Array(t*16),this.c=new Float32Array(t*3),this.x={};for(let[s,r]of Object.entries(e))this.x[s]=[new Float32Array(t*r),r]}add(t,e,n,s,r,a,o,l,d,h){if(this.seen++,!this.always&&(e<i.lo||e>i.hi)||this.keep<1&&!h.hold&&this.seen*.618034%1>=this.keep||i.gap?.(t,e,n,l)||this.n>=this.cap)return;l*=this.swell;let p=this.n++,f=1/(Math.hypot(s,r,a)||1);s*=f,r*=f,a*=f;let m=Math.abs(r)>.95?1:0,c=m?0:1,v=c*a,u=-m*a,g=m*r-c*s,_=1/Math.hypot(v,u,g);v*=_,u*=_,g*=_;let E=u*a-g*r,w=g*s-v*a,C=v*r-u*s,T=Math.cos(o),x=Math.sin(o),M=v*T+E*x,I=u*T+w*x,R=g*T+C*x;this.m.set([M*l,I*l,R*l,0,s*l,r*l,a*l,0,(I*a-R*r)*l,(R*s-M*a)*l,(M*r-I*s)*l,0,t,e,n,1],p*16),this.c[p*3]=d.r,this.c[p*3+1]=d.g,this.c[p*3+2]=d.b;for(let O in this.x){let[F,U]=this.x[O];h[O]!==void 0&&(U>1?F.set(h[O],p*U):F[p]=h[O])}}mesh(t,e,n){let s=this.n,r=new zr(t,e,0);r.count=s,r.instanceMatrix=new Si(this.m.subarray(0,s*16),16),r.instanceColor=new Si(this.c.subarray(0,s*3),3);for(let a in this.x){let[o,l]=this.x[a];t.setAttribute(a,new Si(o.subarray(0,s*l),l))}return r.receiveShadow=!0,r.castShadow=!!n,n&&(r.customDepthMaterial=n),r.frustumCulled=!1,r}};function Bx(i){let t=[],e=Gi("#e27f62"),n=Gi("#ffe9d2"),s=Gi("#7f9d4c"),r=Gi("#b9c77c"),a=(l,d,h,p,f,m,c,v,u,g)=>{let w=[],C=[],T=[],x=[],M=d/l*We;for(let R=0;R<=8;R++)for(let O=0;O<=4;O++){let F=R/8,U=O/4*2-1,V=Math.sin(Math.PI*Math.min(1,F*.93+.05)**.78),$=f*Math.sqrt(Math.max(0,1-F**5))*(.62+.38*Math.sin(Math.PI*Math.min(1,F*1.1))),K=M+U*$+F*c,q=p*V*(1+.05*U)+m*F*F,st=v.clone().lerp(u,F**.8);if(w.push(Math.cos(K)*q,F*h,Math.sin(K)*q),C.push(O/4,g?F:-1),T.push(st.r,st.g,st.b),R<8&&O<4){let Y=R*5+O;x.push(Y,Y+1,Y+4+1,Y+1,Y+4+2,Y+4+1)}}let I=cs(w,C,x);I.setAttribute("color",new pe(T,3)),t.push(I)};for(let l=0;l<3;l++)a(3,l,.95,.19,1.25,0,.7,e,n,1);for(let l=0;l<4;l++)a(4,l+.5,.98,.26,.86,.09,.3,e,n,1);for(let l=0;l<5;l++)a(5,l,.8,.29,.66,.24,.15,e,n,1);for(let l=0;l<5;l++)a(5,l+.5,.36,.27,.34,.12,.1,s,r,0);let o={value:0};return{me:new Ze(gr(t),i.petal({uGl:o})),uGl:o}}var ou=5,Ox={cloud:{lo:2,hi:99,far:!0},trunk:{lo:-.7,hi:99,far:!0},rain:{lo:-1.4,hi:99,far:!0},window:{lo:-1.1,hi:99,far:!0},gem:{lo:-99,hi:99,far:!1}},zx={decor:-1485509779,right:-2100760839,deep:1886580927,broad:552029296,firs:788257231,far:-532851310,grass:-267977158,stones:-1757902890,buried:2111290221,pebbles:838213169};function*Ld(i,{cabin:t=!1,plan:e,lite:n=!1,shot:s}={}){let r=Ox[s]??{lo:-99,hi:99,far:!0};en.gap=null,en.lo=r.lo,en.hi=r.hi;let a=md(e),{crown:o,leaf:l,trunk:d}=a.main,h=null,p={value:Array.from({length:9},(y,P)=>new Vt(P,99))},f=new vn,m={value:dd(i)},c=[[-3.35,1.75],[-1.12,2.02],[1.72,1.98],[3.6,1.3]].map(([y,P])=>bt(y,Fn(y)-P,xr(y,P)-.02)),v=Nx(m,{value:c.map((y,P)=>P<a.gems?y:bt(0,-99,0))},t?_d:p),u=du(21),g=[performance.now()],_=()=>g.push(performance.now()),E=y=>u.seek(zx[y]),w={wood:iu("wood",m),rock:iu("rock",m),card:iu("card",m)},C=new vn,T=(y,P,L,D=f)=>{let J=new Ze(y,P);return J.receiveShadow=!0,J.castShadow=!!L,L&&(J.customDepthMaterial=L),J.frustumCulled=!1,D.add(J),J},x={aOff:3,aN:3,aRnd:1,aReg:1,aCell:1},M=[0,0,0],I=new en(44e3,x,n?.48:1),R=new en(20500,x,n?.45:1),O=new en(900,x),F=[];R.always=!0;let U=(y,P,L,D,J,tt=1)=>F.push(Mr(ha(y,y.map((Et,ft)=>Ae(P,L,ft/(y.length-1))),D,{seed:tt%6,cap:!1}),J));{let y=yield*n?Qc(150,30,42):Qc(),P=cs(y.pos,y.uv,y.ix);T(P,v.land,null,C)}_();let V=[[-1.6,3.05,.3,.86],[1.7,3.2,.15,.9],[-.95,3.95,-.1,.94],[.85,4.15,.05,.92],[-.1,4.75,-.1,.78],[-.35,3.35,1,.7],[.3,3.3,-1,.9],[2.65,2.78,-.05,.62],[-2.7,2.72,.05,.62],[1,2.9,.95,.56],[-1.15,2.72,-.85,.66],[1.15,3,-.85,.68],[-2.15,3.65,-.2,.56],[2.1,3.95,-.15,.52],[.45,3.4,1.05,.5],[-3.25,2.42,.1,.36],[3.25,2.5,0,.34]].map(([y,P,L,D])=>[y*o,2.3+(P-2.3)*o,L*o,D*o]),$=([y,P,L])=>[y*o,2.3+(P-2.3)*o,L*o],K=y=>bt(Sd(y)[0],y,Sd(y)[1]),q=Array.from({length:27},(y,P)=>K(-.5+P*.1)),st=q.length-1,Y=(y,P,L,D=.78)=>{let J=u()*We,tt=u()*2-1,Et=Math.sqrt(1-tt*tt),ft=Ae(P,L,Math.cbrt(u()))*y[3],Ot=Et*Math.cos(J),xt=Et*Math.sin(J);return[y[0]+Ot*ft,y[1]+tt*ft*D,y[2]+xt*ft,Ot,tt,xt]},ot=[];for(let y of V)for(let P=0;P<62*y[3]*y[3]+14;P++){let L=Y(y,0,1);ot.push(bt(L[0],L[1],L[2]))}let At=(y,...P)=>[y,Gn([q[y],...P.map(L=>bt(...$(L)))],12).slice(1)];yield;let Gt=yield*vl({seeds:[q.map(y=>y.clone())],limbs:[At(st-1,[-.35,2.4,.08],[-.9,2.62,.22],[-1.55,2.7,.25],[-2.3,2.6,.1]),At(st,[.38,2.5,.05],[.95,2.68,.12],[1.6,2.8,.1],[2.3,2.7,0]),At(st,[-.14,2.7,-.12],[-.45,3.2,-.15],[-.7,3.7,-.15]),At(st,[.2,2.75,0],[.45,3.3,.02],[.62,3.9,.05]),At(st-2,[0,2.3,.3],[-.15,2.65,.7],[-.25,3,.95]),At(st-1,[.15,2.45,-.35],[.28,2.9,-.8])],attract:ot,step:.1,infl:.66,kill:.15,iters:70,jitter:.2,seed:5}),Ee=_l(Gt,{tip:.008,base:.3,smooth:3});_();let Q=(y,P,L=.03)=>bt(y,Fn(y)-P,xr(y,P)+L),Rt=(y,...P)=>Gn([...y,...P.map(([L,D,J])=>Q(L,D,J))],26),kt=(y,P,L=.06)=>[K(.3),bt(y,L,P)],ue=[Rt(kt(-.34,.36,.1),[-.85,.3],[-1.3,.85],[-1,1.4],[-1.55,2.1],[-1.3,2.9]),Rt(kt(-.17,.46),[-.42,.35],[-.78,.95],[-.42,1.6],[-.85,2.3],[-.5,3.2]),Rt(kt(.05,.5),[.06,.35],[-.12,.95],[.28,1.65],[0,2.4],[.35,3.3]),Rt(kt(.25,.42),[.55,.3],[.42,.9],[.98,1.5],[.7,2.2],[1.1,3]),Rt(kt(.38,.3,.1),[1,.25],[1.55,.7],[1.42,1.25],[2.15,1.75],[2,2.5]),Rt(kt(.46,.14,.1),[1.35,.1],[2.3,.42],[3.1,.8],[3.9,.95],[4.9,1.4]),Rt(kt(-.46,.14,.1),[-1.35,.1],[-2.3,.4],[-3.1,.75],[-4,.85],[-5,1.3]),Gn([K(.3),bt(-.5,.06,-.4),bt(-.95,-.2,-.85),bt(-1.3,-.8,-1)],10),Gn([K(.3),bt(.5,.05,-.4),bt(.9,-.2,-.85),bt(1.2,-.9,-1)],10)],Ct=(y,...P)=>Gn([bt(y,Ge(y,ln(y)-.6)+.1,ln(y)-.7),Q(y,.02,-.02),...P.map(([L,D])=>Q(L,D))],24),se=[Ct(-4.3,[-4,.45],[-3.2,1.15],[-2.4,1.5],[-1.9,2.3],[-2.2,3.1]),Ct(-5.9,[-5.6,.6],[-4.7,1.3],[-4.2,2.2],[-3.3,2.8]),Ct(3.5,[3.3,.5],[2.6,1.2],[2.9,1.9],[1.8,2.7]),Ct(5.6,[5.2,.5],[4.3,1.3],[3.7,2.1],[2.9,2.6]),Ct(-2.6,[-2.9,.6],[-2.5,1.2],[-3.1,2],[-2.7,2.9])],ze=[];for(;ze.length<1150;){let y=(u()+u()-1)*6.6,P=.25+3.3*u()**1.15;ze.push(Q(y,P,(u()-.35)*.14)),ze.length%200===0&&(yield)}yield;let ne=_l(yield*vl({seeds:ue,attract:ze,step:.1,infl:.62,kill:.17,iters:46,bias:bt(0,-.1,0),jitter:.3,seed:9}),{tip:.0105,base:.175,thin:.6,smooth:3});yield;let Re=_l(yield*vl({seeds:se,attract:ze.slice(0,760).map(y=>y.clone().add(bt(.05,-.04,.02))),step:.11,infl:.5,kill:.18,iters:34,bias:bt(0,-.12,0),jitter:.34,seed:19}),{tip:.0095,base:.1,thin:.5,smooth:3});_();let Ue=[-2,-1.9,-1.2],j=[2,3.5,2.5],gt=new gl(Ue,j,.052),_t=.046,Yt=[],zt=y=>y.x>Ue[0]+.2&&y.x<j[0]-.2&&y.y>Ue[1]+.2&&y.y<j[1]-.2&&y.z>Ue[2]+.2&&y.z<j[2]-.2,Qt=(y,P)=>{let L=y.r.findIndex((J,tt)=>J<_t||!zt(y.pts[tt]));L<0&&(L=y.r.length),L>=2&&gt.limb(y.pts.slice(0,L+1),y.r.slice(0,L+1),P(y.r[0]));let D=Math.max(0,L-2);L<y.pts.length&&y.pts.length-D>1&&Yt.push(Mr(ha(y.pts.slice(D),y.r.slice(D).map(J=>J*.985),y.r[D]>.05?7:y.r[D]>.018?5:3,{seed:Yt.length*.37%6,cap:!1})))};gt.limb(q,q.map(({y})=>(.33+.26*Math.exp(-Math.max(0,y+.1)*2.5)+.05*an(1.5,2.1,y))*Ae(.35,1,an(-.5,.05,y))*d),.1),yield;let ie=0;for(let y of Ee.list){if(y.pts[0].y<0){let P=y.pts.findIndex(L=>L.y>2.05);y.pts=y.pts.slice(P),y.r=y.r.slice(P)}Qt(y,P=>.05+P*.9),++ie%4===0&&(yield)}for(let y of[ne,Re])for(let P of y.list)P.pts=P.pts.map((L,D)=>{let J=Fn(L.x)-L.y;return L.z>.3&&J>.12?bt(L.x,L.y,Math.max(L.z,xr(L.x,J)+P.r[D]*.45)):L});for(let y of ne.list)Qt(y,P=>.04+P*1.1),++ie%4===0&&(yield);for(let y of Re.list)Qt({pts:y.pts,r:y.r},()=>.05),++ie%8===0&&(yield);gt.box([-.8,-.6,-.8],[.8,2.3,.8],(y,P,L,D)=>D<.3?D+(Ln(y*4.5,P*1.1,L*4.5,3)-.44)*.14:D),yield;{let y=Mr(yield*gt.mesh()),P=y.attributes.position,L=new Float32Array(P.count*4);for(let D=0;D<P.count;D++)L.set(gt.local(P.getX(D),P.getY(D),P.getZ(D)),D*4);y.setAttribute("aD",new dn(L,4)),T(y,v.wood,w.wood),F.push(...Yt)}_();let oe=li("#3f6a38","#527f43","#6c9550","#8dac5e","#b9c474"),De=bt(...lu),ke={BL:V,mid:[0,2.9,0],cy:lu[1],pal:oe,reg:4},z=(y,P,L,D,J)=>{let[tt,Et,ft,Ot,xt,It]=P,[Ut,ee,me]=y.mid,Wt=0;for(let He of y.BL){let cn=tt-He[0],Dn=(Et-He[1])/.78,yn=ft-He[2],ds=1-Math.sqrt(cn*cn+Dn*Dn+yn*yn)/He[3];ds>Wt&&(Wt=ds)}let ht=u(),Bt=Math.hypot(L[0]-Ut,L[1]-ee,L[2]-me)||1,ce=1/Math.hypot(tt-Ut,Et-y.cy,ft-me),Me=Jn(y.pal,.46+xt*.26-Ot*.14+It*.08+(fs(tt*1.4,Et*1.4,ft*1.4)-.5)*.6+(u()-.5)*.3);Me.multiplyScalar(Ae(1,.42,Je(Wt*1.7))),I.add(tt,Et,ft,Ot*.7+(u()-.5)*1.7,xt*.7+(u()-.75)*1.5,It*.7+(u()-.5)*1.7,u()*We,D*(.75+u()*.55),Me,{aOff:[(L[0]-Ut)/Bt+Ot*.7,(L[1]-ee)/Bt+xt*.6,(L[2]-me)/Bt+It*.7],aN:[Ot*.8+(tt-Ut)*ce*.45,xt*.8+(Et-y.cy)*ce*.45,It*.8+(ft-me)*ce*.45],aRnd:ht,aReg:y.reg,aCell:J})},Pe=y=>V.reduce((P,L)=>Math.hypot(y.x-P[0],y.y-P[1],y.z-P[2])/P[3]<Math.hypot(y.x-L[0],y.y-L[1],y.z-L[2])/L[3]?P:L),he=(y,P)=>{let L=y.x-P[0],D=(y.y-P[1])/.78,J=y.z-P[2],tt=1/(Math.hypot(L,D,J)||1);return[L*tt,D*tt,J*tt]},Ce=0;for(let y of Gt)if(y.r<.018&&y.p.y>2.1){++Ce%200===0&&(yield);let P=Pe(y.p),L=y.kids.length?1:5;for(let D=0;D<L;D++){let J=L>1?.26:.16;z(ke,[y.p.x+(u()-.5)*J,y.p.y+(u()-.5)*J,y.p.z+(u()-.5)*J,...he(y.p,P)],P,D%2?.125:.25,D%2?Ke.leaf:Ke.sprig)}}for(let y of V)for(let P=0;P<1500*y[3]*y[3]*l;P++){P%300===0&&(yield);let L=Y(y,.7,1.1);if(Ln(L[0]*2.6,L[1]*2.6,L[2]*2.6,3)>.4){let D=u()<.42;z(ke,L,y,D?.13:.25,D?Ke.leaf:Ke.sprig)}}let pt=I.n,ye=[[-2.75,3.12,.62],[-1.75,4.12,.65],[1.5,4.42,.62],[2.72,3.25,.58]].map(y=>{let[P,L,D]=$(y),J=D;for(let Ot=0;Ot<pt;Ot++){let xt=I.m[Ot*16+12]-P,It=I.m[Ot*16+13]-L;xt*xt+It*It<.06&&(J=Math.max(J,I.m[Ot*16+14]))}let tt=bt(P,L,J+.07),Et=Math.hypot(P,L-2.9,D),ft=[P/Et,(L-2.9)/Et,D/Et];for(let Ot=0;Ot<7;Ot++){let xt=Ot/7*We,It=Ot<3?.35:.95;I.add(tt.x,tt.y,tt.z,Math.cos(xt)*It,.95,Math.sin(xt)*It+.35,u()*We,Ot<3?.19:.24,Gi(Ot<3?"#e2ecaa":"#b6d46c"),{aOff:ft,aN:[0,.5,.8],aRnd:.4,aReg:4,aCell:Ke.leaf,hold:!0})}return tt});_(),E("decor"),t&&(en.gap=vd);let Zt={broad:li("#3c6340","#50794a","#6f9657","#98b06a"),birch:li("#5b7f45","#7c9c50","#a3b45c","#cdc773"),fir:li("#2f5546","#3f6a50","#5a8260","#86a271"),shrub:li("#44693a","#5f8745","#86a353","#b0b868"),far:li("#54785a","#6c8f66","#8fa971","#b9bd7c")},fe=(y,P,L,D,J,tt,Et,ft=.8,Ot=.5,xt=.5)=>{for(let It=0;It<L;It++){let[Ut,ee,me,Wt,ht,Bt]=Y(P,xt,1.08,ft),ce=Jn(tt,.44+ht*.34-Wt*.16+(fs(Ut*1.1,ee*1.1,me*1.1)-.5)*.5+(u()-.5)*.3);y.add(Ut,ee,me,Wt*.8+u()-.5,ht*.6+u()-.5-Ot,Bt*.8+u()-.5,u()*We,D*(.7+u()*.6),ce,{aOff:y===R?M:[Wt*.5,ht*.35,Bt*.5],aN:[Wt,ht+.25,Bt],aRnd:u(),aReg:Et,aCell:J})}};function A(y,P,L,D=I,J=1){let tt=Ge(y,P)-.15,Et=(u()-.5)*.5,ft=L*.024+.03,Ot=Gn([bt(y,tt,P),bt(y+Et*.3,tt+L*.3,P),bt(y+Et,tt+L*.62,P)],8);U(Ot,ft*1.25,ft*.6,7,2,L);let xt=9;for(let It=0;It<xt;It++){let Ut=It*2.4+u(),ee=.42+It/xt*.55,me=L*.24*Math.sin(Math.PI*(ee*.8+.1))**.7,Wt=[y+Et+Math.cos(Ut)*me,tt+L*(ee+u()*.06),P+Math.sin(Ut)*me,L*(.17-Math.abs(ee-.62)*.1)],ht=Ot[Math.min(8,4+(It/2|0))];U(Gn([ht,bt((ht.x+Wt[0])/2,(ht.y+Wt[1])/2+.04,(ht.z+Wt[2])/2),bt(Wt[0],Wt[1],Wt[2])],4),ft*.4,.012,4,2,It),fe(D,Wt,620*Wt[3]*Wt[3]*J+16,.36,Ke.sprig,Zt.broad,5)}}function S(y,P,L,D=0,J=1){let tt=Ge(y,P)-.15,Et=L*.013+.02,ft=xt=>bt(y+D*xt*xt,tt+L*xt,P+Math.sin(xt*4)*.05),Ot=Array.from({length:13},(xt,It)=>ft(It/12));U(Ot,Et*1.3,Et*.2,7,1,L);for(let xt=0;xt<15;xt++){let It=.36+xt/15*.62,Ut=xt*2.4+u(),ee=L*.17*(1.12-It)**.6*(.7+u()*.5),me=ft(It-.06),Wt=bt(me.x+Math.cos(Ut)*ee,me.y+L*.05+ee*.3,me.z+Math.sin(Ut)*ee);U(Gn([me,me.clone().lerp(Wt,.5).add(bt(0,.07,0)),Wt],4),Et*.3,.007,4,1,xt),fe(I,[Wt.x,Wt.y-.07,Wt.z,.13+ee*.42],56*J,.3,Ke.round,Zt.birch,5,1.05,1,.2)}}function W(y,P,L,D=I,J=1){let tt=Ge(y,P)-.15,Et=L*.014+.02;U([bt(y,tt,P),bt(y,tt+L*.5,P),bt(y,tt+L,P)],Et*1.2,.01,6,2,L);let ft=Math.max(13,Math.round(L*4.6*J));for(let Ot=0;Ot<ft;Ot++){let xt=Ot/ft,It=L*.22*(1-xt)**.9+.09,Ut=Math.max(4,Math.round((5+It*7)*J)),ee=tt+L*(.13+.86*xt);for(let me=0;me<Ut;me++){let Wt=me/Ut*We+Ot*1.3+u()*.4,ht=Math.cos(Wt),Bt=Math.sin(Wt),ce=It*(.8+u()*.35);for(let Me=0;Me<(ce>.5?2:1);Me++){let He=Me*.45,cn=Jn(Zt.fir,.2+xt*.4+Me*.1+He*.3-ht*.14+u()*.24);D.add(y+ht*ce*He,ee-ce*He*.25,P+Bt*ce*He,ht,-.28+xt*.55,Bt,Math.PI/2+(u()-.5)*.5,ce*(Me?.8:1),cn,{aOff:D===R?M:[ht*.4,.08,Bt*.4],aN:[ht*.8,.7,Bt*.8],aRnd:u(),aReg:5,aCell:Ke.needle})}}}}let dt=[[-.55,-.16,.22,.52],[.56,-.1,.18,.54],[.02,.42,0,.56],[-.34,.2,.4,.46],[.36,.16,.38,.46],[0,-.12,-.4,.55],[-.86,-.34,0,.33],[.87,-.3,0,.33],[.04,-.2,.55,.42]],rt=[li("#3b683c","#548546","#7ba150","#a5b95d","#d0cc78"),li("#31634a","#457c52","#659a5c","#90b168","#c0c97c"),li("#47683f","#647f48","#8b9a56","#b2ad62","#d6c27a")];function*St(y){u.seek(Math.imul((y.year|0)+7,2654435761));let P=Ge(y.x,y.z)-.1,L=(u()-.5)*.3*y.r,D=y.x+L,J=y.h*.34,tt=P+y.h*.66,Et=12+y.i%ou,ft=.03*y.h+.035,Ot=P+y.h*.46,xt=dt.map(([ht,Bt,ce,Me])=>[D+(ht+(u()-.5)*.14)*y.r,tt+(Bt+(u()-.5)*.12)*J,y.z+ce*y.r*.8,Me*(.92+u()*.16)*Math.min(y.r,J*1.25)]),It=Gn([bt(y.x,P,y.z),bt(y.x+L*.1,P+(Ot-P)*.5,y.z),bt(D-L*.3,Ot,y.z),bt(D,tt+J*.2,y.z)],14);F.push(Mr(ha(It,It.map((ht,Bt)=>ft*(1-.66*(Bt/14))*(1+.9*Math.exp(-(ht.y-P)*7))),9,{seed:y.i+1,cap:!1}),Et)),xt.forEach((ht,Bt)=>{let ce=It[6+Bt%5],Me=bt(ht[0],ht[1],ht[2]);U(Gn([ce,ce.clone().lerp(Me,.55).add(bt(0,-.05*y.r,0)),Me],6),ft*.42,.011,5,Et,Bt)}),yield;let Ut={BL:xt,mid:[D,tt,y.z],cy:tt-J*.1,pal:rt[y.i%3],reg:Et},ee=I.n,me=Ae(.7,1,Je((y.r-.6)/.9));for(let ht of xt)for(let Bt=0;Bt<880*ht[3]*ht[3]*y.leaf/(me*me)+14;Bt++){Bt%300===0&&(yield);let ce=Y(ht,.6,1.08);if(Ln(ce[0]*2.9,ce[1]*2.9,ce[2]*2.9,3)<.36)continue;let Me=u()<.3;z(Ut,ce,ht,(Me?.15:.28)*me,Me?Ke.leaf:Ke.sprig)}let Wt=[[-.5,-.3,.35],[.52,-.02,-.3],[-.06,.46,.1]];return{...y,cx:D,cy:tt,vr:J,BL:xt,range:[ee,I.n],size:.2*Ae(.72,1,Je((y.r-.6)/.9)),fruits:Wt.slice(0,y.fruits).map(([ht,Bt,ce])=>[D+ht*y.r,tt+Bt*J,y.z+.3*y.r,ce])}}let Dt=li("#234638","#31563d","#456a45","#5d7d4e");function it(y,P){u.seek(Math.imul((y|0)+7,2654435761));let[L,D]=[R,F],J=Math.min(1,P/12),tt=7+1*J,Et=1.5+.5*J,ft=new vn;R=new en(400,x),R.always=!0,F=[],U([bt(0,0,0),bt(.05,tt*.6,0)],.13,.07,5,12+ou,y);for(let[Ot,xt,It]of[[0,.82,.62],[-.55,.64,.58],[.55,.66,.58],[0,.56,.66]])fe(R,[Ot*Et,tt*xt,(u()-.5)*.3,Et*It],92,Et*.46,Ke.round,Dt,12+ou,.86,.3,.5);return ft.add(R.mesh(su(),v.card),new Ze(ru(F),v.wood)),ft.children[1].frustumCulled=!1,ft.visible=!1,[R,F]=[L,D],{g:ft,top:bt(0,tt*.78,Et)}}let{filler:nt}=a;nt.left&&(S(-3.75,-1.7,5.3,-.35),S(-4.5,-2.5,5.9,.3),yield),E("right"),nt.right&&S(3.75,-2.3,3.9,.3),E("deep"),S(-2.55,-3.1,4.6,.2,.8),yield,nt.left&&A(-5.9,-3.4,5.9),yield,E("broad"),nt.right&&A(2.6,-4.1,4.5),E("firs"),A(-1.2,-6,5.2,I,.8),yield,W(-3.1,-5.2,6.6),W(-7,-5.6,7.4),yield,W(4.9,-5.4,4.8),W(1.2,-7,5.6),W(nt.left?-5:-6.45,-.5,1.5),W(nt.right?3:3.95,-1.4,1.25),yield;for(let[y,P,L]of[[-2.15,-.9,.42],[-2.9,-.4,.36],[1.95,-1.1,.4],[4.4,-1.1,.44],[5.5,-.5,.36],[-5.9,.2,.42],[-6.6,-1,.6],[-1.3,-1.8,.4],[.9,-2.2,.5],[6.6,-1.6,.5],[7.9,-.9,.44],[-3.9,.25,.26],[3.5,0,.25]]){let D=Ge(y,P);for(let J=0;J<4;J++){let tt=J*1.7+u(),Et=L*.62;fe(I,[y+Math.cos(tt)*Et,D+L*(.42+u()*.35),P+Math.sin(tt)*Et*.7,L*(.62+u()*.25)],70+190*L*L,.2,J%2?Ke.sprig:Ke.round,Zt.shrub,7,.85,.1)}}_(),yield;function wt(y,P,L,D){if(y>1||u()<.45)for(let tt=0;tt<9;tt++)for(let Et=0;Et<5;Et++){let ft=tt/9,Ot=Et/5*We+tt,xt=L*.22*(1-ft)+.12,It=Jn(Zt.fir,.25+ft*.4-Math.cos(Ot)*.15+u()*.3);R.add(y,D+L*(.1+.88*ft),P,Math.cos(Ot),-.3+ft*.6,Math.sin(Ot),Math.PI/2+u()-.5,xt*1.15,It,{aN:[Math.cos(Ot),.7,Math.sin(Ot)],aRnd:u(),aReg:5,aCell:Ke.needle})}else for(let J=0;J<5;J++){let tt=J*2.4+u(),Et=L*.17;fe(R,[y+Math.cos(tt)*Et,D+L*(.45+J*.1),P+Math.sin(tt)*Et,L*.2],16,L*.2,Ke.round,Zt.far,5,.8,.3,.3)}}E("far");for(let y=0;r.far&&y<400&&R.seen<18800;y++){y%24===0&&(yield);let P=-7.5-18*(y/400)**.9,L=9-P*.42,D=(u()*2-1)*L+1.2;if(D>1&&P>-11)continue;let J=(2.6+u()*2.6)*(D>2?1.05:1),tt=Ge(D,P)-.3;wt(D,P,J,tt)}_();let Xt=[];a.past.length&&Xt.push(yield*St(a.past[0]));let N=a.past.length>2?[a.main,...a.past].map((y,P)=>({y:P,...it(y.year,y.count)})):[];_(),yield,E("grass");let et=li("#56773a","#6f8e48","#8ea45a","#bcbd78"),ut=new en(3600,{},n?.45:1),vt=y=>{let P=ln(y),L=u();return P+.02-6.5*L**2.1},Pt=(y,P)=>Ln(y*1.1,4,P*1.1,3),Tt=ut;for(let y=0;y<9e3&&Tt.seen<3600;y++){y%400===0&&(yield);let P=1+(u()+u()-1)*10,L=vt(P),D=ln(P),J=Pt(P,L);if(J<.3||Math.hypot(P,L)<.5)continue;let tt=an(.28,0,D-L),Et=(J-.3)*1.5;Tt.add(P,Ge(P,L)-.02-.09*tt,L,(u()-.5)*.5,1-tt*.45,(u()-.5)*.5+tt*.95,u()*We,(.13+u()*.15)*(.7+Et),Jn(et,u()*.7+Et*.5-.05),{})}let Kt=(y,P,L,D,J,tt,Et=null)=>{for(let ft=0;ft<J;ft++){let Ot=u()*Math.PI,xt=Ge(y,P);I.add(y,xt-.02,P,(u()-.5)*.3,1,(u()-.5)*.3+.1,Ot,L,Et||Jn(et,.35+u()*.5),{aOff:M,aN:[0,1,.3],aRnd:u(),aReg:tt,aCell:D})}},lt=(y,P,L,D=9,J=Ge(y,P),tt=0)=>{let Et=u();for(let ft=0;ft<D;ft++){let Ot=ft/D*We+u()*.5,xt=Jn(et,.15+u()*.55);O.add(y,J,P,(u()-.5)*.25,1,tt+(u()-.5)*.25,Ot,L*(.75+u()*.4),xt,{aOff:M,aN:[0,1,.25],aRnd:Et,aReg:7,aCell:Ke.fern})}};for(let[y,P,L]of[[-.95,.35,.62],[.98,.2,.58],[-1.75,.55,.7],[1.75,.45,.62],[-2.5,.1,.72],[2.25,.95,.55],[-3.3,.7,.66],[3.35,.75,.62],[-.5,-.9,.7],[.8,-.95,.66],[-4.5,.6,.72],[4.6,.2,.7],[-5.5,.9,.7],[5.9,.6,.66],[-1.6,-.6,.66],[2.7,-.6,.7],[-3.5,-1,.8],[7,.4,.7],[1.45,-.4,.5],[-6.6,.4,.8]])lt(y,Math.min(P,ln(y)-.12),L);for(let y=0;y<18;y++){let P=(u()*2-1)*6.4,L=.06+u()*.5,D=Q(P,L);lt(D.x,D.z,.15+u()*.14,4,D.y,.35)}let ge={daisy:[1.15,.42],fern:[-1.75,.55],cap:[-3.15,.85],clover:[3.45,.5]},Jt=y=>{let[P,L]=ge[y];return[P,Math.min(L,ln(P)-.12)]};{let[y,P]=Jt("daisy");for(let L=0;L<19;L++){let D=u()*We,J=Math.sqrt(u())*.5;Kt(y+Math.cos(D)*J,Math.min(P+Math.sin(D)*J*.5,ln(y)-.05),.27+u()*.12,Ke.herb,1,7)}}{let[y,P]=Jt("fern");lt(y-.3,P-.05,.72,11),lt(y+.35,P+.05,.6,9)}{let[y,P]=Jt("clover");for(let L=0;L<46;L++){let D=u()*We,J=Math.sqrt(u())*.5;Kt(y+Math.cos(D)*J,Math.min(P+Math.sin(D)*J*.5,ln(y)-.03),.22+u()*.12,Ke.clover,1,7,Jn(oe,.45+u()*.5))}}for(let y=0;y<300;y++){let P=1+(u()+u()-1)*8.6,L=ln(P)-.08-3.4*u()**1.6;Math.hypot(P,L)<.6||fs(P*1.5,7,L*1.5)<.42||Kt(P,L,.24+u()*.14,Ke.herb,1,7)}for(let y=0;y<420;y++){let P=(u()+u()-1)*8,L=ln(P)-2.6*u()**1.5;Math.hypot(P,L)>.45&&Kt(P,L,.14+u()*.1,Ke.clover,1,7,Jn(oe,.2+u()*.5))}yield,E("stones");let Ft=bl(n?3:4),be=bl(n?1:2),je=bl(1),$e={aOff:3,aRnd:1,aReg:1,aKind:1},ci=bt(0,0,0),ui=Gi("#fff"),Ci=[0,1,2,3].map(y=>yr(Ft,u,{c:ci,s:[1,.56+y*.06,.86],cuts:8,rough:.06,tilt:.3})),Pi=[0,1,2].map(()=>yr(be,u,{c:ci,s:[1,.78,.9],cuts:6,rough:.12,tilt:1})),hi=[0,1].map(()=>yr(je,u,{c:ci,s:[1,.72,.88],cuts:4,rough:.1,tilt:1})),Nn=[0,1].map(()=>yr(be,u,{c:ci,s:[.42,1.5,.09],cuts:5,rough:.16,tilt:0})),di=Ci.map(()=>new en(60,$e)),fi=Pi.map(()=>new en(90,$e)),hs=hi.map(()=>new en(420,$e)),X=Nn.map(()=>new en(40,$e)),at=[],ct=[],Lt=(y,P,L)=>at.some(D=>Math.hypot(D[0]-y,D[1]-P)<(L+D[2])*.8)?!1:(at.push([y,P,L]),!0),re=y=>y[u()*y.length|0],yt=(y,P,L,D,J,tt,Et=0)=>re(y).add(P.x,P.y,P.z,Et+(u()-.5)*.3,1,(u()-.5)*.3,u()*We,L,ui,{aOff:D,aRnd:u(),aReg:J,aKind:tt});for(let[y,P,L]of[[2.55,.55,.56],[4.3,.95,.3],[1.95,.95,.22],[-2.75,.75,.44],[-2.2,1.15,.22],[-5.1,.2,.62],[5.3,.1,.5],[5.9,.75,.3],[-3.3,-1.3,.5],[6.9,.2,.46],[1.35,.78,.13],[-1.2,.85,.15],[2.2,-1.5,.4],[2.95,.1,.34],[-6.3,.9,.5]]){let D=Math.min(P,ln(y)-L*.35);ct.push([y,Ge(y,D)+L*.3,D,L]),yt(di,bt(y,Ge(y,D)+L*.16,D),L,[.02,.05,.05],10,2)}{let y=(()=>{let D=[],J=[],tt=(It,Ut)=>Array.from({length:6},(ee,me)=>{let Wt=me/6*We,ht=Ut*(1+.16*Math.sin(me*2.3));return[Math.cos(Wt)*ht,It+.03*Math.sin(me*1.7),Math.sin(Wt)*ht]}),Et=tt(-.25,.2),ft=tt(.7,.185),Ot=[.035,1,.02];ft.forEach((It,Ut)=>It[1]+=.07*Math.sin(Ut*1.9+1));for(let It=0;It<6;It++){let Ut=(It+1)%6;for(let ee of[Et[It],ft[It],ft[Ut],Et[It],ft[Ut],Et[Ut],ft[It],Ot,ft[Ut]])D.push(...ee),J.push(0,Math.max(0,ee[1]))}let xt=new Ve;return xt.setAttribute("position",new pe(D,3)),xt.setAttribute("uv",new pe(J,2)),xt.computeVertexNormals(),xt})(),P=new en(60,$e);c.slice(0,a.gems).forEach((D,J)=>{let tt=9+J%3,Et=[.36,.33,.37,.31][J];for(let ft=0;ft<tt;ft++){let Ot=ft?ft*.618%1*2-1:.06,xt=Ot*1.15+(u()-.5)*.25,It=Et*(ft?1.05-.62*(ft/tt):1.25)*(.88+u()*.25);P.add(D.x+Ot*.15+(u()-.5)*.04,D.y-.17+u()*.05-Math.abs(Ot)*.01,D.z+.05-.12*(ft/tt)+u()*.05,Math.sin(xt),Math.cos(xt),.1+u()*.5,u()*We,It,ui,{aOff:[Math.sin(xt)*.05,.06,.07],aRnd:u()*.3,aReg:11,aKind:J})}at.push([D.x,D.y,.34]);for(let ft=0;ft<11;ft++){let Ot=ft/11*We+u()*.3,xt=Math.max(0,-Math.sin(Ot)),It=.34+u()*.07-xt*.09,Ut=.07+u()*.07+xt*.05,ee=D.x+Math.cos(Ot)*It,me=Fn(D.x+Math.cos(Ot)*It)-(D.y+Math.sin(Ot)*It*.86),Wt=Q(ee,me,.01+xt*.08);yt(fi,Wt,Ut,[Math.cos(Ot)*.22,Math.sin(Ot)*.2,.1],11,2)}});let L=P.mesh(y,v.gem,w.rock);f.add(L)}yield,E("buried");let qt=[ne,Re].flatMap(y=>y.list.flatMap(P=>P.pts.map((L,D)=>[L.x,L.y,L.z,P.r[D]]))).filter(y=>y[3]>.035&&y[2]>.2),ae=(y,P)=>{let L=y.z;for(let D of qt)Math.hypot(D[0]-y.x,D[1]-y.y)<D[3]+P*.8&&(L=Math.min(L,D[2]-P*.62));return y.z=Math.max(L,y.z-P*.6),y};for(let[y,P,L]of[[2.72,.92,.33],[-2.55,1.25,.34],[1.04,1.18,.26],[-4.3,1.5,.36],[4.75,1,.34]]){let D=ae(Q(y,P,-L*.2),L);at.push([y,D.y,L]),ct.push([y,D.y,D.z,L]),yt(di,D,L,[.03,.02,.14],10,2)}for(let y=0;y<900&&at.length<92;y++){let P=(u()*2-1)*8.4,L=.7+u()**.8*3.7,D=Ae(.1,.46,u()**1.7)*an(.3,2.4,L)+.05,J=ae(Q(P,L,-D*.25),D);y%60===0&&(yield),Lt(P,J.y,D)&&(yt(D>.2?di:fi,J,D,[(u()-.5)*.14,(u()-.6)*.12,.1+u()*.14],10,2),ct.push([J.x,J.y,J.z,D]))}for(let y=0;y<1500&&fi.reduce((P,L)=>P+L.seen,0)<190;y++){let P=(u()*2-1)*7.4,L=.18+u()*1.5,D=.035+u()**2*.1,J=Q(P,L,0);Lt(P,J.y,D*1.2)&&yt(fi,J,D,[(u()-.5)*.24,(u()-.55)*.2,.08+u()*.2],9,1)}yield,E("pebbles");for(let y=0;y<760;y++){y%200===0&&(yield);let P=(u()*2-1)*8,L=u()<.22,D=.15+u()*3.6,J=.014+u()**2*.04;if(L){let tt=ln(P)-u()*2;yt(hs,bt(P,Ge(P,tt),tt),J*1.2,M,10,2)}else yt(hs,Q(P,D,0),J,[(u()-.5)*.3,(u()-.5)*.24,u()*.24],u()<.5?9:10,u()<.5?1:2)}for(let y=0;y<34;y++){let P=.25+u()*1.75,L=(u()-.5)*2.5,D=K(P),J=Math.sin(L),tt=Math.cos(L),Et=.9;for(let xt=0;xt<24;xt++){let It=gt.at(D.x+J*Et,P,D.z+tt*Et);if(It<.004)break;Et-=Math.min(It,.05)*.85}let ft=gt.grad(D.x+J*Et,P,D.z+tt*Et),Ot=.06+u()*.07;re(X).add(D.x+J*Et,P,D.z+tt*Et,.06*(u()-.5),1,0,Math.atan2(ft.x,ft.z),Ot,ui,{aOff:[ft.x*.12,ft.y*.1+.02,ft.z*.12],aRnd:u(),aReg:6,aKind:3})}if(yield,t){en.gap=null;let y=pi(5),P=[0,1].map(()=>yr(be,y,{c:ci,s:[1,.17,.72],cuts:7,rough:.05,tilt:0})),L=P.map(()=>new en(20,$e));h=Md({geo:cs,lump:yr,ico:bl,near:I,CELL:Ke,ramp:Jn,GC:et,LC:oe,O3:M,rockAt:(D,J,tt,Et)=>L[y()*2|0].add(D.x,D.y,D.z,tt,1,Et,(y()-.5)*.7,J,ui,{aOff:M,aRnd:0,aReg:7,aKind:1.6})}),P.forEach((D,J)=>f.add(L[J].mesh(D,v.rock,w.rock))),T(h.g,v.house,new ys({side:un})),h.extras.forEach(D=>f.add(D))}Ci.forEach((y,P)=>f.add(di[P].mesh(y,v.rock,w.rock))),Pi.forEach((y,P)=>f.add(fi[P].mesh(y,v.rock,w.rock))),hi.forEach((y,P)=>f.add(hs[P].mesh(y,v.rock))),Nn.forEach((y,P)=>f.add(X[P].mesh(y,v.rock,w.rock))),yield;{let y=[],P=(L,D,J,tt,Et)=>{let ft=new ir([[0,.5],[.16,.48],[.32,.38],[.42,.22],[.4,.17],[.1,.2]].map(xt=>new Vt(xt[0],xt[1]+.45)),10),Ot=new ir([[.1,0],[.075,.3],[.085,.66]].map(xt=>new Vt(...xt)),7);for(let[xt,It]of[[ft,Gi(Et)],[Ot,Gi("#f3e6cc")]]){let Ut=xt.attributes.position.count,ee=new Float32Array(Ut*3),me=xt.attributes.position;for(let Wt=0;Wt<Ut;Wt++){let ht=It===void 0?1:.72+.4*Je(me.getY(Wt));ee.set([It.r*ht,It.g*ht,It.b*ht],Wt*3)}xt.setAttribute("color",new dn(ee,3)),xt.rotateZ((u()-.5)*.4).scale(tt,tt,tt).translate(L,D,J),y.push(xt)}};for(let[L,D,J,tt]of[[-.62,.5,4,"#d98a4e"],[1.55,.62,5,"#e3a25c"],[2.15,.6,4,"#c9764a"],[-3.15,.95,9,"#dd8a48"]])for(let Et=0;Et<J;Et++){let ft=L+(u()-.5)*(J>6?.62:.3),Ot=Math.min(D+(u()-.5)*.24,ln(ft)-.05);P(ft,Ge(ft,Ot)-.015,Ot,(J>6?.15:.085)+u()*.1,tt)}T(gr(y),v.cap)}f.add(I.mesh(Ad(),v.card,w.card),O.mesh(Rd(),v.card,w.card),Tt.mesh(Cd(u),v.blade)),C.add(R.mesh(su(),v.card)),_();let jt=[],sn=y=>a.main.fruits+a.past.slice(0,y).reduce((P,L)=>P+L.fruits,0),rn=(y,[P,L,D,J],tt,[Et,ft],Ot,xt,It=f)=>{let Ut=I.m,ee=D,me=xt?.22:.16;for(let yn=Et;yn<ft;yn++)Math.hypot(Ut[yn*16+12]-P,Ut[yn*16+13]-L)<me&&(ee=Math.max(ee,Ut[yn*16+14]));let Wt=bt(P,L,ee+.08),ht=new vn,Bt=new vn,ce=tt.clone().lerp(Wt,.5);ce.y+=.09;let Me=Gn([tt,ce,Wt],8);F.push(Mr(ha(Me,Array.from({length:9},(yn,ds)=>(.013-ds*4e-4)*(xt?1:.8)),5,{cap:!1})));let{me:He,uGl:cn}=Bx(v);He.castShadow=!0,Bt.add(He),ht.add(Bt),ht.position.copy(Wt),ht.rotation.z=J,It.add(ht);let Dn=new Mn;Dn.position.y=Ot*.6,Bt.add(Dn),jt[y]={g:ht,bend:Bt,anchor:Dn,me:He,uGl:cn,base:Wt,size:Ot,own:xt,hover:0,want:0,ph:y*2.1}},b=Gt.filter(y=>!y.kids.length);for(let[y,[P,L,D,J]]of[[-1.35,2.72,1.05,.4],[.5,3.72,1,-.15],[1.62,2.72,.75,-.45],[-.75,4.3,.75,.25]].slice(0,a.main.fruits).entries()){let tt=bt(...$([P,L,D]));rn(y,[tt.x,tt.y,tt.z,J],b.reduce((Et,ft)=>Et.p.distanceTo(tt)<ft.p.distanceTo(tt)?Et:ft).p,[0,pt],.27,!0)}yield;let k=(y,P)=>y.fruits.forEach((L,D)=>rn(sn(y.i)+D,L,y.BL.map(J=>bt(J[0],J[1],J[2])).reduce((J,tt)=>J.distanceTo(bt(L[0],L[1],L[2]))<tt.distanceTo(bt(L[0],L[1],L[2]))?J:tt),y.range,y.size,!1,P));for(let y of Xt)k(y,f),yield;yield,T(ru(F),v.wood,w.wood),_();let Z=bt(0,0,0);function B(y,P){let L=de.uOpen.value*(.4+.6*de.uK.value[1]);for(let D of jt){if(!D)continue;D.hover+=(D.want-D.hover)*(1-Math.exp(-P*6));let J=D.base;Z.copy(J).sub(De),Z.y*=.72,D.own&&D.g.position.copy(J).addScaledVector(Z,an(2,3.3,J.y+Math.hypot(J.x,J.z)*.35)*.1*L),D.bend.rotation.z=Math.sin(y*.8+D.ph)*.05+Math.sin(y*3.4+D.ph)*.2*D.hover,D.bend.rotation.x=Math.sin(y*.63+D.ph)*.04+Math.cos(y*2.9)*.1*D.hover,D.me.scale.setScalar(D.size*(1+D.hover*.14)),D.uGl.value=.25+.15*Math.sin(y*1.2+D.ph)+D.hover*1.1}}let H=y=>bt(y.cx,y.cy+.02,y.z+y.r*.9),mt=y=>({i:y.i,x:y.x,cx:y.cx,cy:y.cy,z:y.z,rx:y.r*1.12,ry:y.vr*1.05}),$t=[];for(let y of[ne,Re])for(let P of y.list)P.pts.forEach((L,D)=>{L.z>.3&&Fn(L.x)-L.y>.1&&$t.push([L.x,L.y,L.z,Math.max(.05,P.r[D])])});let Mt=[];for(let y of Ee.list)y.pts.forEach((P,L)=>{y.r[L]>.035&&P.y>2.15&&Mt.push([P.x,P.y,P.z,y.r[L]+.04])});let Nt=y=>{let[P,L]=Jt(y);return bt(P,Ge(P,L)+.26,L)},le={get fruit(){return Array.from(jt,y=>y?.anchor)},leaf:ye.map(y=>bt(y.x,y.y+.13,y.z+.05)),gem:c.slice(0,a.gems).map(y=>bt(y.x,y.y+.03,y.z+.25)),flower:["daisy","fern","cap","clover"].map(Nt),stone:[bt(2.72,ct.find(y=>y[0]===2.72)[1],ct.find(y=>y[0]===2.72)[2]+.3)],root:[Q(-1.28,.85,.16)],soil:[Q(-3.55,.72,.06)],trunk:[bt(K(1.15).x+.02,1.15,.42)],branch:[bt(...$([-.66,2.5,.32]))],tree:Xt.map(H)},xe={stones:ct,roots:$t,limbs:Mt,BL:V,mates:[...nt.left?[[-3.9,3.7,-1.7,.95,1.9],[-4.5,4.1,-2.5,1,2.1],[-5.9,4.1,-3.4,1.7,2.3]]:[],...nt.right?[[3.9,2.1,-2.3,.85,1.5],[2.6,2.6,-4.1,1.3,1.6]]:[],[-3.1,4,-5.2,1,3],[4.9,1.5,-5.4,.9,2.2]],kin:Xt.map(mt)};function*Ne(y){let P=a.past[y],L=P?P.x:a.edge,D=new vn,J=new vn,tt=[],Et=[I,R,O,F,Tt],ft={big:Ci.map(()=>new en(10,$e)),mid:Pi.map(()=>new en(24,$e)),sml:hi.map(()=>new en(70,$e))},Ot=(It,Ut,ee)=>{let me=T(It,Ut,ee,D);return tt.push(It),me};[I,R,O,F,Tt]=[new en(15e3,x,n?.48:1),new en(7e3,x,n?.45:1),new en(90,x),[],new en(900,{},n?.45:1)],R.always=!0;let xt=null;try{let It=yield*n?jc(y,6.4,34,30,42):jc(y,6.4),Ut=cs(It.pos,It.uv,It.all);Ut.setIndex(It.ix),T(Ut,v.land,null,J),tt.push(Ut),P&&(xt=yield*St(P),k(xt,D)),yield,u.seek(Math.imul(y+31,2654435761)),S(L-2.1-u()*.8,-3.4-u()*.8,4.5+u()*.9,(u()-.5)*.5,.75),yield,A(L+(P?2.5:.4)+u()*.6,-5.1-u(),4.7+u()*.8,I,.5),yield,W(L-.4-u(),-6-u()*1.2,6+u()),W(L+2.9+u()*.5,-3.2-u()*.8,P?2.2:4.6),P||W(L-2.9,-5.2,6.6),yield;for(let ht=0;ht<6;ht++){let Bt=L+(ht/5-.5)*6.4*.9+(u()-.5)*.6,ce=-.3-u()*1.2,Me=.28+u()*.24;if(!(P&&Math.abs(Bt-P.x)<.6))for(let He=0;He<3;He++){let cn=He*2.1+u();fe(I,[Bt+Math.cos(cn)*Me*.6,Ge(Bt,ce)+Me*(.42+u()*.35),ce+Math.sin(cn)*Me*.45,Me*(.62+u()*.25)],60+170*Me*Me,.2,He%2?Ke.sprig:Ke.round,Zt.shrub,7,.85,.1)}}yield;let ee=(ht=1.15)=>L+(u()-.5)*6.4*ht;for(let ht=0;ht<1500&&Tt.seen<760;ht++){let Bt=ee(),ce=vt(Bt),Me=Pt(Bt,ce);if(Me<.3)continue;let He=an(.28,0,ln(Bt)-ce),cn=(Me-.3)*1.5;Tt.add(Bt,Ge(Bt,ce)-.02-.09*He,ce,(u()-.5)*.5,1-He*.45,(u()-.5)*.5+He*.95,u()*We,(.13+u()*.15)*(.7+cn),Jn(et,u()*.7+cn*.5-.05),{})}for(let ht=0;ht<7;ht++){let Bt=ee(1);lt(Bt,ln(Bt)-.15-u()*1.1,.5+u()*.24,8)}for(let ht=0;ht<90;ht++){let Bt=ee(),ce=ln(Bt)-.06-2.8*u()**1.6;ht%3?Kt(Bt,ce,.14+u()*.12,Ke.clover,1,7,Jn(oe,.2+u()*.5)):Kt(Bt,ce,.24+u()*.14,Ke.herb,1,7)}yield;let me=[],Wt=(ht,Bt,ce)=>me.some(Me=>Math.hypot(Me[0]-ht,Me[1]-Bt)<(ce+Me[2])*.8)?!1:(me.push([ht,Bt,ce]),!0);for(let ht=0;ht<4;ht++){let Bt=ee(.95),ce=.2+u()*.36,Me=Math.min(.9-u()*1.6,ln(Bt)-ce*.35);yt(ft.big,bt(Bt,Ge(Bt,Me)+ce*.16,Me),ce,M,10,2)}for(let ht=0;ht<90&&me.length<24;ht++){let Bt=ee(1),ce=.7+u()**.8*3.7,Me=Ae(.1,.44,u()**1.7)*an(.3,2.4,ce)+.05,He=Q(Bt,ce,-Me*.25);Wt(Bt,He.y,Me)&&yt(Me>.2?ft.big:ft.mid,He,Me,M,10,2)}for(let ht=0;ht<130;ht++){let Bt=ee(1);yt(ft.sml,Q(Bt,.15+u()*3.6,0),.014+u()**2*.045,M,u()<.5?9:10,u()<.5?1:2)}yield;for(let ht=0;ht<7;ht++){let Bt=L+((ht+.5)/7-.5)*6.4*.9+(u()-.5)*.4,ce=(ht%3?.032:.066)*(.85+u()*.4),Me=u()<.5?-1:1,He=1.4+u()*1.7,cn=Ct(Bt,...[.28,.55,.8,1].map((Dn,yn)=>[Bt+Me*(yn+1)*(.16+u()*.2),He*Dn]));U(cn,ce,.01,ce>.05?7:5,0,ht);for(let Dn=0;Dn<3;Dn++){let yn=cn[7+Dn*5],ds=Fn(yn.x)-yn.y,uu=Dn%2?Me:-Me;U(Gn([yn,Q(yn.x+uu*(.2+u()*.2),ds+.22,.02),Q(yn.x+uu*(.4+u()*.45),ds+.5+u()*.5,0)],9),ce*.42,.006,4,0,Dn+ht)}}yield;for(let ht=0;ht<112;ht++){ht%20===0&&(yield);let Bt=-7.5-18*(ht/112)**.9,ce=-7.8-Bt*-.42-6.4*(y-1+u())+(u()<.3?u()*(-Bt-7.5)*.3:0),Me=2.6+u()*2.6;wt(ce,Bt,Me,Ge(ce,Bt)-.3)}yield,Ot(ru(F),v.wood,w.wood);for(let[ht,Bt,ce,Me]of[[I,Ad(),v.card,w.card],[R,su(),v.card,null],[O,Rd(),v.card,w.card],[Tt,Cd(u),v.blade,null],...Ci.map((He,cn)=>[ft.big[cn],au(He),v.rock,w.rock]),...Pi.map((He,cn)=>[ft.mid[cn],au(He),v.rock,w.rock]),...hi.map((He,cn)=>[ft.sml[cn],au(He),v.rock,null])])(ht===R?J:D).add(ht.mesh(Bt,ce,Me)),tt.push(Bt)}finally{[I,R,O,F,Tt]=Et}return{j:y,x:L,g:D,land:J,spot:xt&&H(xt),body:xt&&mt(xt),dispose(){for(let It of[D,J])It.removeFromParent(),It.traverse(Ut=>Ut.isInstancedMesh&&Ut.dispose());for(let It of tt)It.dispose();xt&&xt.fruits.forEach((It,Ut)=>{let ee=sn(xt.i)+Ut;jt[ee]?.me.geometry.dispose(),jt[ee]?.me.material.dispose(),delete jt[ee]})}}}function te(y,P){for(let L of N){let D=gd(a,L.y,y);L.g.visible=D.show>.01,L.g.visible&&(L.g.position.set(D.x,Ge(D.x,D.z)-.3-(1-D.show)*1.2,D.z),L.g.scale.setScalar(.72+.28*D.show)),L.show=D.show}f.visible=P>-9.2}let Ie=new vn;Ie.add(f,C,...N.map(y=>y.g)),te(0,9);let nn=[...f.children,...C.children].map(y=>{let P=y.geometry;return P&&!y.isPoints?[y.material.customProgramCacheKey(),(P.index?P.index.count:P.attributes.position.count)/3*(y.isInstancedMesh?y.count:1),y.castShadow]:0}).filter(Boolean).reduce((y,[P,L,D])=>(y[P]=(y[P]||0)+L,D&&(y.shadow=(y.shadow||0)+L),y),{});return{group:Ie,reach:Ne,stroll:te,shades:N,hut:h,buds:jt,spots:le,hit:xe,forest:a,atlas:m.value,tick:B,count:{main:pt,near:I.n,far:R.n,fronds:O.n,grass:ut.n,tris:nn,ms:g.slice(1).map((y,P)=>Math.round(y-g[P]))}}}var Sr=[-9,3.3,-8],br=[10,7.4,1.8],kx=[[-6.2,5.9,-6.4,1.5],[-4.9,6.3,-6.8,1.3],[-7.4,5.6,-6,1.2],[-2.6,6.5,-6.6,1.1],[2.9,6,-6.2,1.5],[4.3,6.35,-6.6,1.35],[1.7,5.7,-5.6,1],[6.9,5.7,-6.8,1.4],[8.2,5.9,-6.6,1.1],[5.6,5.4,-6.2,1],[-4.5,4.85,.5,.8],[-3.6,5,.55,.95],[-2.6,4.9,.6,.95],[-1.7,4.78,.7,.75],[1.9,4.72,.7,.75],[2.8,4.85,.6,.9],[3.7,4.7,.55,.75],[.4,5.75,-1.6,1],[-.8,5.6,-1.8,1],[1.5,5.6,-1.8,.9]],Hx=[[[-5.9,5.55,-3.2,.95],[-5,5.65,-3.2,.8]],[[3.6,5.7,-3,.9],[4.5,5.75,-3,.75]]],Fd=i=>[[-4.15,4.95,.55],[-2.35,4.95,.6],[1.9,6,-5.6],[-5.5,5.6,-3.2],[3.75,5.72,-3]].slice(0,i).map(([t,e,n])=>new G(t,e,n));function*Gx(i){let s=new Uint8Array(119808),r=0;for(let o=0;o<48;o++){yield;let l=Ae(Sr[2],br[2],o/47);for(let d=0;d<26;d++)for(let h=0;h<96;h++){let p=Ae(Sr[0],br[0],h/95),f=Ae(Sr[1],br[1],d/25),m=2;for(let c of i){let v=(f-c[1])/(f>c[1]?.72:.4),u=(p-c[0])*.86,g=l-c[2];m=Ds(m,Math.sqrt(u*u+v*v+g*g)/c[3],.35)}s[r++]=255*Je(1.25-m)}}let a=new $i(s,96,26,48);return a.format=lr,a.minFilter=a.magFilter=pn,a.unpackAlignment=1,a.needsUpdate=!0,a}function*Nd(i,t,{steps:e=40,count:n=3}={}){let s=Sr.map((l,d)=>(l+br[d])/2),r=new bi(...Sr.map((l,d)=>br[d]-l)).translate(...s),a=new Ye({uniforms:{...de,tN:{value:yield*ld()},tC:{value:yield*Gx([...kx,...Hx.slice(0,n-3).flat()])},tDepth:{value:null},uSun:{value:i},uSunP:{value:t},uInv:{value:new Be},uCam:{value:new G},uIVP:{value:new Be},uRes:{value:new Vt}},side:mn,transparent:!0,depthTest:!1,depthWrite:!1,blending:ii,blendSrc:si,blendDst:$n,premultipliedAlpha:!0,vertexShader:"varying vec3 vP;void main(){vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`precision highp sampler3D;varying vec3 vP;uniform sampler3D tN,tC;uniform sampler2D tDepth;uniform vec3 uSun,uSunP,uCam;uniform mat4 uInv,uIVP;uniform vec2 uRes;uniform float uTime,uDay,uOpen,uCloud,uRain,uMist;uniform float uK[13],uV[13];
    const vec3 LO=vec3(${Sr.map(l=>l.toFixed(2))}),HI=vec3(${br.map(l=>l.toFixed(2))});float am;
    float dens(vec3 p,bool fine){p.xz/=1.+am*.05;p.y-=am*.12;p.x+=sin(uTime*.05)*.06;vec3 u=(p-LO)/(HI-LO);float c=texture(tC,u).r*1.0;if(c<.04)return 0.;vec3 q=p*vec3(.46,.58,.46)+vec3(uTime*.005,0.,uTime*.002);float n=texture(tN,q).r*.72+texture(tN,q*2.3+.3).r*.28;float d=c*1.55+n*2.3-2.12+uCloud*.42*smoothstep(.02,.3,c);if(fine&&d>0.)d-=texture(tN,q*5.1+uTime*.004).g*.34*(1.-clamp(d*1.5,0.,1.));return clamp(d*3.6,0.,1.);}
    void main(){am=uOpen*(.4+.6*uK[1]);vec3 ro=uCam,rd=normalize(vP-uCam),ia=1./rd,a=(LO-ro)*ia,b=(HI-ro)*ia,mn=min(a,b),mx=max(a,b);float t0=max(mn.x,max(mn.y,mn.z)),t1=min(mx.x,min(mx.y,mx.z));
      vec2 uv=gl_FragCoord.xy/uRes;float z=texture2D(tDepth,uv).r;vec4 w=uIVP*vec4(uv*2.-1.,z*2.-1.,1.);vec3 lp=(uInv*vec4(w.xyz/w.w,1.)).xyz;t1=min(t1,dot(lp-ro,rd));if(t1<=t0)discard;
      float N=${e.toFixed(1)},dt=(t1-t0)/N,j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),T=1.;vec3 L=vec3(0.);
      for(float i=0.;i<N;i++){if(T<.02)break;vec3 p=ro+rd*(t0+(i+j)*dt);float d=dens(p,true);if(d>.004){
        float sh=dens(p+uSun*.12,false)+dens(p+uSun*.28,false)*1.3+dens(p+uSun*.52,false)*1.5;float e=exp(-sh*.85);float ds=distance(p,uSunP);float gl=1./(1.+ds*ds*.55);float up=clamp((p.y-4.9)*.7,0.,1.);
        vec3 day=mix(vec3(.70,.77,.84),vec3(1.09,1.02,.94),e)*mix(.86,1.,up)+vec3(1.,.72,.42)*gl*(.30+.45*e);vec3 ngt=mix(vec3(.030,.045,.062),vec3(.17,.205,.25),e)+vec3(.30,.30,.28)*gl*.35*(.3+e);
        vec3 c=mix(ngt,day,uDay);c*=.97+.10*min(uV[1],1.)+.10*max(uV[1]-uK[1],0.)+.16*uV[2]*smoothstep(1.2,2.4,p.x);c=mix(c,vec3(dot(c,vec3(.3,.5,.2)))*vec3(.80,.86,.90),uRain*.55);float al=1.-exp(-d*dt*5.2);L+=T*al*c;T*=1.-al;}}
      float al=1.-T;gl_FragColor=vec4(L,al)*.95*uMist;}`}),o=new Ze(r,a);return o.layers.set(1),o.frustumCulled=!1,o}var fa={sun:[-.7,2.25,8.9],cloud:[-.2,2.25,8.9],rain:[0,1.9,8.9],fruit:[.1,2.35,7.8],leaf:[.1,2.5,7.9],branch:[-.5,2.3,7.8],trunk:[-.2,1.5,7.6],flower:[.3,.95,7.4],root:[0,.35,7.8],soil:[-.3,.3,7.9],stone:[.5,.3,7.5],gem:[.1,0,7.1],door:[-1.75,.42,1.5]},Ud=new Set(["sun","cloud","rain"]),pa=[0,1.66,10],Bd=[-.95,1.72,10.7],Ps=bt(-1.65,6.4,-9),us=bt(-6.4,8.6,5.2),Is={night:"#b9d2ea",day:"#ffe3b8",gold:"#ffbf85",dawn:"#ffd2b4"};for(let i in Is)Is[i]=new Se(Is[i]);function Vx(i){let t=new tr;return t.add(new Ze(new _s(20,48,32),new Ye({side:mn,uniforms:{d:{value:i},k:{value:us.clone().normalize()}},vertexShader:"varying vec3 p;void main(){p=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 p;uniform float d;uniform vec3 k;void main(){vec3 n=normalize(p);float t=n.y;vec3 a=mix(vec3(.50,.40,.27),vec3(1.0,.93,.80),smoothstep(-.5,.08,t));a=mix(a,vec3(.60,.80,.96),smoothstep(.05,.8,t));float s=max(dot(n,k),0.);a+=vec3(1.,.80,.52)*(pow(s,6.)*1.3+pow(s,60.)*9.);vec3 b=mix(vec3(.020,.030,.030),vec3(.075,.11,.15),smoothstep(-.4,.8,t))+vec3(.5,.62,.75)*(pow(s,8.)*.25+pow(s,90.)*4.);gl_FragColor=vec4(mix(b,a,d),1.);}"}))),t}var Wx="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",cu={full:{msaa:4,shadow:2048,ao:14,rays:36,blur:16,cloud:40,dust:420,rain:2400,glow:1},lite:{msaa:2,shadow:1024,ao:6,rays:16,blur:6,cloud:18,dust:160,rain:900,glow:.5}};async function Xx(i,{mode:t="home",plan:e,view:n,cabin:s=t==="home"||n==="rain",tier:r="full",still:a=!1,calm:o=a,leaves:l,onLost:d,signal:h}={}){let p=cu[r]??cu.full,f=p===cu.lite,m=()=>!h?.aborted&&!c.lost,c={open:1,openT:1,active:"fruit",wx:"sun",hover:null,home:0,near:0,breeze:-1,ex:1,sky:0,invite:0,enter:0,day:1,dayT:1,yaw:0,yawT:0,pitch:0,pitchT:0,px:0,py:0,t:0,water:99,focus:null,W:1,H:1,dpr:1,drag:0,spin:0,lit:null,litT:null,year:0,pan:null,walk:0,item:0,hoverItem:null,lost:!1,gone:!1},v=new hl({canvas:i,antialias:!1,powerPreference:"high-performance",alpha:!1,preserveDrawingBuffer:a});v.shadowMap.enabled=!0,v.shadowMap.type=bs,v.toneMapping=Yn,v.info.autoReset=!0;let u=X=>{X.preventDefault(),!c.lost&&(c.lost=!0,d?.())};i.addEventListener("webglcontextlost",u);let g=new tr,_=new vn,E=new Cn(20,1,8,80);g.add(_);let w=new ur(v),C=[null,null],T=X=>C[X]??=w.fromScene(Vx(X),.015).texture,x=new Ze(new wi(2,2),new Ye({depthWrite:!1,depthTest:!1,uniforms:{...de,uC:{value:new Vt(.41,.5)},uAsp:{value:1.6},uSn:{value:new Vt(.2,.9)},uZm:{value:bt(0,0,1)}},vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,1.,1.);}",fragmentShader:`varying vec2 vUv;uniform float uDay,uAsp,uTime,uCloud,uRain,uGold,uDawn;uniform vec2 uC,uSn;uniform vec3 uZm;${Rs}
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
    gl_FragColor=vec4(mix(n,d*1.06,uDay),1.);}`}));x.frustumCulled=!1,x.renderOrder=-10,g.add(x);let M=new Ss("#eef6f5",2.6);M.castShadow=!0,M.shadow.mapSize.set(p.shadow,p.shadow),M.shadow.bias=-6e-4,M.shadow.normalBias=.018,M.shadow.radius=2.5,g.add(M,M.target);let I=new Ss("#dff0e4",1.3),R=new Ss("#ffc98f",.7),O=new Zr("#b9d4d8","#1a2422",.35);g.add(I,I.target,R,R.target,O);let F=await xl(Ld(l,{cabin:s,plan:e,lite:f,shot:t==="window"?"window":n}),{alive:m});if(!F)return i.removeEventListener("webglcontextlost",u),v.dispose(),null;_.add(F.group);let U={};for(let X of Tl)U[X]={name:X,k:X==="fruit"?1:0,h:0};let V=us.clone().normalize(),$=async()=>{let X=await xl(Nd(V,Ps,{steps:p.cloud,count:F.forest.clouds}),{alive:m});if(!(!X||c.gone)){if(!a&&v.getContext().getExtension("KHR_parallel_shader_compile")){v.setRenderTarget(Re);let at=v.compileAsync(X,E,g);if(v.setRenderTarget(null),await at,c.gone)return}X.material.uniforms.uRes.value.copy(_t.u.uR.value),K=X,_.add(X)}},K=null,q=0,st=new Ze(new wi(10,10),new Ye({transparent:!0,depthWrite:!1,blending:ii,blendSrc:si,blendDst:$n,uniforms:de,vertexShader:"varying vec2 u;void main(){u=uv*7.-3.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uDay,uTime,uCloud,uRain,uGold,uDisc;uniform float uK[13],uV[13];void main(){float r=length(u);float c=smoothstep(.52,.36,r),e=1.-smoothstep(1.6,3.4,r);float h=(exp(-r*1.9)*.75+exp(-r*.9)*.14)*e*(.94+.06*sin(uTime*.4)+uK[0]*.12+max(uV[0]-uK[0],0.)*.22);vec3 day=mix(vec3(1.05,.93,.70),vec3(1.75,1.6,1.22),c);day=mix(day,mix(vec3(1.25,.80,.36),vec3(3.2,2.3,1.25),c),uGold);vec3 n=mix(vec3(.30,.38,.46),vec3(1.05,1.08,1.02),c);c*=(1.-.9*uRain)*uDisc;h*=.4+.6*uDisc;h*=1.-.35*uCloud-.35*uRain;float a=max(c,h);gl_FragColor=vec4(mix(n*max(c,h*.45),day*a,uDay),mix(c,a,uDay));}"}));g.add(st);let Y=pi(5),ot=(X,at)=>{let ct=[],Lt=[];for(let yt=0;yt<X;yt++)ct.push(...at()),Lt.push(Y(),Y(),Y());let re=new Ve;return re.setAttribute("position",new pe(ct,3)),re.setAttribute("s",new pe(Lt,3)),re},At={...de,uPx:{value:1},uTop:{value:8}},Gt=new Ji(ot(p.dust,()=>[(Y()*2-1)*7.5+.8,Y(),2.2-Y()*6]),new Ye({transparent:!0,depthWrite:!1,blending:ii,blendSrc:si,blendDst:$n,uniforms:At,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uTop,uWalk;varying float a;varying vec3 c;void main(){vec3 p=position;p.x=mod(p.x-uWalk+6.7,15.)-6.7+uWalk;float fl=step(.90,s.z);p.y=mix(p.y*uTop-.6,fract(p.y-uTime*(.004+.005*s.x))*6.4-.4,fl)+sin(uTime*.2+s.x*40.)*.12;p.x+=sin(uTime*.13+s.y*30.)*mix(.15,.5,fl)+fl*mod(uTime*.05+s.x*3.,3.);a=(.25+.75*pow(.5+.5*sin(uTime*(.3+s.z*.5)+s.x*50.),2.));c=mix(vec3(.5,.95,.82),vec3(1.,.72,.42),step(.72,s.y));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(1.5+2.4*s.z*s.z+fl*(3.+4.*s.y));a*=mix(1.,.8,fl);c=mix(c,vec3(1.,.97,.88),fl);}",fragmentShader:"varying float a;varying vec3 c;uniform float uDay;void main(){float d=length(gl_PointCoord-.5);float k=a*smoothstep(.5,.0,d)*.85;gl_FragColor=vec4(mix(c*k,max(c,vec3(1.1,.92,.62))*k,uDay),k*uDay*.8);}"}));Gt.frustumCulled=!1,_.add(Gt);let Ee={...de,uPx:{value:1}},Q=new Ji(ot(p.rain,()=>[(Y()*2-1)*8.5+.8,Y(),Y()<.45?1+Y()*2.4:1-Y()*7]),new Ye({transparent:!0,depthWrite:!1,blending:ii,blendSrc:si,blendDst:$n,uniforms:Ee,vertexShader:"attribute vec3 s;uniform float uTime,uPx,uRain,uWalk;varying float a;void main(){float t=fract(position.y-uTime*(1.05+s.x*.35));vec3 p=vec3(mod(position.x-uWalk+7.7,17.)-7.7+uWalk-t*.55,t*10.5-3.6,position.z);float gy=.45*smoothstep(.5,-7.,p.x)-2.5*smoothstep(1.3,8.2,p.x);a=uRain*(.45+.55*s.y)*smoothstep(gy-.1,gy+.4,p.y)*step(s.z,uRain+.02);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_PointSize=uPx*(20.+16.*s.y)*(p.z*.035+1.);if(uRain<.01)gl_Position=vec4(2.,2.,2.,1.);}",fragmentShader:"varying float a;uniform float uDay;void main(){vec2 q=gl_PointCoord-.5;q.x+=q.y*.075;float w=a*smoothstep(.042,.0,abs(q.x))*smoothstep(.5,.0,abs(q.y));w*=mix(.55,.95,uDay);gl_FragColor=vec4(mix(vec3(.46,.58,.66),vec3(.93,.98,1.),uDay)*w,w*.9);}"}));Q.frustumCulled=!1,Q.renderOrder=5,_.add(Q);let Rt=(X,at,ct={})=>{let Lt=[],re=[],yt=[],qt=[];X.forEach(([sn,rn],b)=>{sn.forEach(Z=>Lt.push(...Z)),re.push(0,0,1,0,0,1,1,1);for(let Z=0;Z<4;Z++)yt.push(...rn);let k=b*4;qt.push(k,k+1,k+3,k,k+3,k+2)});let ae=new Ve;ae.setAttribute("position",new pe(Lt,3)),ae.setAttribute("uv",new pe(re,2)),ae.setAttribute("k",new pe(yt,3)),ae.setIndex(qt);let jt=new Ze(ae,new Ye({transparent:!0,depthWrite:!1,side:un,blending:ii,blendSrc:si,blendDst:$n,uniforms:de,vertexShader:"attribute vec3 k;uniform float uSX,uWalk;varying vec2 u;varying vec3 q,w;void main(){u=uv;q=k;w=position;vec3 p=position;p.x+=uWalk;if(k.z==0.)p.x+=uSX*(1.15-uv.y*1.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying vec3 q,w;uniform float uTime,uDay,uOpen,uCloud,uRain,uGold,uDawn,uWalk;uniform float uK[13];${Rs}${at}`}));return jt.frustumCulled=!1,Object.assign(jt,ct),_.add(jt),jt},kt=[[-2.2,.9,.34],[-3.6,1.3,.42],[-5.2,1.7,.5],[-7.2,2.1,.62],[-10,2.6,.72],[-14,3.4,.8],[-19,4.4,.86]].reverse().map(([X,at,ct],Lt)=>{let re=12-X*.5,yt=-1.6+X*.02,qt=-re*1.9,ae=re*2,jt=sn=>yt-.9*(sn+re)/(2.2*re);return[[[qt,jt(qt),X],[ae,jt(ae),X],[qt,jt(qt)+at*2.3,X],[ae,jt(ae)+at*2.3,X]],[Lt*3.7,ct,at]]});Rt(kt,"void main(){float n=fbm(vec3((w.x+uWalk)*.34+q.x+uTime*.02,w.y*.9,q.x));float a=smoothstep(0.,.35,u.y)*smoothstep(1.,.38,u.y+(n-.45)*.5)*smoothstep(.22,.66,n+.16)*q.y*(1.+.35*uRain);vec3 c=mix(vec3(.055,.082,.095),mix(vec3(1.,.93,.77),vec3(.90,.96,.90),smoothstep(-5.,5.,w.x)),uDay);c=mix(c,vec3(1.04,.80,.56),uGold*uDay*.8);c=mix(c,vec3(1.,.90,.83),uDawn*uDay*.7);a*=mix(.5,.74,uDay)*(1.+.22*uDawn);gl_FragColor=vec4(c*a,a);}",{renderOrder:2});let ue=[[-3.3,.5,.9,-1.4],[-2.1,.34,.75,-.9],[-1,.62,1,-1.9],[.5,.4,.8,-1],[1.7,.7,.95,-1.2],[3.1,.5,.7,-2.4],[-4.5,.6,.8,-2.2]].map(([X,at,ct,Lt],re)=>{let yt=[Ps.x+.9+re*.1,7.2],qt=[.2-7.2,-(X+1.5-yt[0])],ae=Math.hypot(...qt),jt=[qt[0]/ae,qt[1]/ae];return[[[yt[0]-jt[0]*at*.3,yt[1]-jt[1]*at*.3,Lt],[yt[0]+jt[0]*at*.3,yt[1]+jt[1]*at*.3,Lt],[X+1.5-jt[0]*at,-.5-jt[1]*at,Lt],[X+1.5+jt[0]*at,-.5+jt[1]*at,Lt]],[re*2.3,ct,0]]});Rt(ue,"void main(){float x=abs(u.x-.5)*2.;float a=pow(max(1.-x*x,0.),1.6)*smoothstep(.02,.30,u.y)*smoothstep(1.,.62,u.y)*q.y*(.72+.28*sin(uTime*.23+q.x));a*=.65+.7*vn(vec3(u.x*5.+q.x,u.y*1.4-uTime*.03,q.x));a*=mix(.06,.34,uDay)*(1.+.5*uK[0])*(1.-.6*uCloud)*(1.-uRain);gl_FragColor=vec4(mix(vec3(.5,.62,.7),mix(vec3(1.5,1.22,.74),vec3(1.6,.96,.42),uGold),uDay)*a*(1.+.35*uGold),a*.55);}",{renderOrder:3});let Ct=Sn,se=new fn(4,4,{type:Ct,samples:p.msaa});se.depthTexture=new ni(4,4,Hn);let ze=(X={})=>new fn(4,4,{type:Ct,depthBuffer:!1,...X}),ne=ze({type:_n}),Re=ze(),Ue=ze(),j=new mr(new Vt(4,4),.5,.62,1),gt=(X,at)=>{let ct=new Ye({uniforms:X,vertexShader:Wx,fragmentShader:at,depthTest:!1,depthWrite:!1});return{u:X,q:new pr(ct)}},_t=gt({tD:{value:se.depthTexture},uP:{value:new qe},uI:{value:new Be},uR:{value:new Vt}},`varying vec2 vUv;uniform sampler2D tD;uniform mat4 uI;uniform vec2 uR;uniform vec4 uP;
    vec3 P(vec2 u){float z=texture2D(tD,u).r;vec4 v=uI*vec4(vec3(u,z)*2.-1.,1.);return v.xyz/v.w;}
    void main(){float z0=texture2D(tD,vUv).r;if(z0>=.99999){gl_FragColor=vec4(1.);return;}vec3 p=P(vUv);vec2 e=1./uR;vec3 a=P(vUv+vec2(e.x,0.))-p,b=p-P(vUv-vec2(e.x,0.)),c=P(vUv+vec2(0.,e.y))-p,d=p-P(vUv-vec2(0.,e.y));vec3 n=normalize(cross(abs(a.z)<abs(b.z)?a:b,abs(c.z)<abs(d.z)?c:d));
    float rad=.30,px=rad*uP.x/-p.z;float j=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))),o=0.;
    for(int i=0;i<${p.ao};i++){float k=(float(i)+.5)/${p.ao}.,an=(float(i)*2.399963+j*6.2831853);vec2 u=vUv+vec2(cos(an),sin(an))*sqrt(k)*px*vec2(uP.y,1.);vec3 v=P(u)-p;float l=length(v);o+=max(dot(n,v)/max(l,.001)-.12,0.)*smoothstep(rad*1.5,rad*.25,l);}
    gl_FragColor=vec4(vec3(clamp(1.-o/${p.ao}.*2.1,0.,1.)),1.);}`),Yt=ze(),zt=gt({tD:{value:se.depthTexture},uS:{value:new Vt},uAs:{value:1}},`varying vec2 vUv;uniform sampler2D tD;uniform vec2 uS;uniform float uAs;void main(){vec2 d=(uS-vUv)/${p.rays}.,u=vUv+d*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));float s=0.,w=1.;for(int i=0;i<${p.rays};i++){vec2 q=(u-uS)*vec2(uAs,1.);s+=step(.99999,texture2D(tD,u).r)*w*exp(-dot(q,q)*9.);w*=${(.985**(36/p.rays)).toFixed(4)};u+=d;}gl_FragColor=vec4(vec3(s/${p.rays}.),1.);}`),Qt=gt({tR:{value:Yt.texture},tA:{value:se.texture},tO:{value:ne.texture},tC:{value:Re.texture},tD:{value:se.depthTexture},uZ:{value:new qe},uR:{value:new Vt},uDay:de.uDay,uSn:x.material.uniforms.uSn,uCloud:de.uCloud,uRain:de.uRain,uGold:de.uGold,uDawn:de.uDawn},"varying vec2 vUv;uniform vec2 uSn;uniform sampler2D tA,tO,tC,tD,tR;uniform vec4 uZ;uniform vec2 uR;uniform float uDay,uCloud,uRain,uGold,uDawn;void main(){vec3 a=texture2D(tA,vUv).rgb;a=min(a,vec3(24.));float o=0.;for(int x=-1;x<=2;x++)for(int y=-1;y<=2;y++)o+=texture2D(tO,vUv+(vec2(float(x),float(y))-.5)/uR).r;o/=16.;float l=max(a.r,max(a.g,a.b));a*=mix(mix(vec3(.10,.13,.14),vec3(.40,.29,.21),uDay)*1.4,vec3(1.),mix(o,1.,smoothstep(.6,1.6,l)));float zd=texture2D(tD,vUv).r;if(zd<.99999){float z=uZ.x*uZ.y/(uZ.y-zd*(uZ.y-uZ.x));float sr=length((vUv-uSn)*vec2(uR.x/uR.y,1.)),f=1.-exp(-max(z-uZ.z-.9,0.)*mix(.085,.072,uDay));vec3 hz=mix(vec3(.80,.90,.80),vec3(1.10,.97,.68),exp(-sr*sr*2.1));hz=mix(hz,mix(vec3(.90,.70,.56),vec3(1.20,.80,.42),exp(-sr*sr*2.1)),uGold*.85);hz=mix(hz,vec3(.98,.88,.82),uDawn*.7);hz=mix(hz,vec3(.80,.86,.84),clamp(uCloud*.3+uRain*.5,0.,1.));a=mix(a,mix(vec3(.018,.032,.038),hz,uDay),f*.9);}float rr=0.;for(int x=0;x<2;x++)for(int y=0;y<2;y++)rr+=texture2D(tR,vUv+(vec2(float(x),float(y))-.5)*3./uR).r;a+=mix(vec3(.10,.13,.17),vec3(1.,.80,.46),uDay)*rr*.25*mix(.5,.30,uDay)*(1.-.35*uCloud-.5*uRain)*(zd<.99999?1.:.0);vec4 c=vec4(0.);for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 o2=vec2(float(x),float(y));c+=texture2D(tC,vUv+o2*1.5/uR)*(x==0?2.:1.)*(y==0?2.:1.);}c*=.0625;gl_FragColor=vec4(a*(1.-c.a)+c.rgb,1.);}"),ie=gt({tB:{value:Ue.texture},uE:{value:1.25},uG:{value:bt(1,1,1)},uDay:de.uDay,uT:de.uTime,tD:{value:se.depthTexture},uZ:Qt.u.uZ,uR:{value:new Vt}},`varying vec2 vUv;uniform sampler2D tB,tD;uniform vec4 uZ;uniform vec2 uR;
    float coc(vec2 u){float d=texture2D(tD,u).r;if(d>=.99999)return 0.;float z=uZ.x*uZ.y/(uZ.y-d*(uZ.y-uZ.x));return clamp(max((z-uZ.z-1.4)*.0042,(uZ.z-2.7-z)*.030)*uZ.w,0.,uZ.w*.085);}uniform float uE,uDay,uT;uniform vec3 uG;
    vec3 aces(vec3 v){const mat3 a=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777),b=mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602);v=a*v;v=(v*(v+.0245786)-.000090537)/(v*(.983729*v+.4329510)+.238081);return clamp(b*v,0.,1.);}
    vec3 neu(vec3 c){float p=max(c.r,max(c.g,c.b));if(p<.82)return c;float d=.18,np=1.-d*d/(p+d-.82);c*=np/p;float g=1.-1./(.15*(p-np)+1.);return mix(c,vec3(np),g);}
    void main(){float k=coc(vUv);vec3 c=texture2D(tB,vUv).rgb;if(k>.35){float w=1.;float j=6.2831853*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));for(int i=0;i<${p.blur};i++){float a=float(i)*2.399963+j,r=sqrt((float(i)+.5)/${p.blur}.)*k;vec2 u=vUv+vec2(cos(a),sin(a))*r/uR;float s=step(.3,coc(u));c+=texture2D(tB,u).rgb*s;w+=s;}c/=w;}c*=uE*uG;c=mix(aces(c*1.35),neu(c),uDay);float y=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(y),c,mix(1.06,1.12,uDay));c=mix(c,c*c*(3.-2.*c),.16*(1.+uDay*.9));c=mix(c*12.92,1.055*pow(max(c,vec3(1e-5)),vec3(1./2.4))-.055,step(.0031308,c));float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));gl_FragColor=vec4(c+(g-.5)/255.*1.5,1.);}`),oe={open:1,openV:0},De=pa;function ke(X,at,ct){c.W=X,c.H=at,c.dpr=ct,v.setPixelRatio(ct),v.setSize(X,at,!1);let Lt=Math.round(X*ct),re=Math.round(at*ct),yt=Lt>>1,qt=re>>1;se.setSize(Lt,re),Ue.setSize(Lt,re),ne.setSize(yt,qt),Re.setSize(yt,qt),Yt.setSize(yt,qt),zt.u.uAs.value=X/at,j.setSize(Math.max(4,Lt*p.glow),Math.max(4,re*p.glow)),_t.u.uR.value.set(yt,qt),Qt.u.uR.value.set(yt,qt),ie.u.uR.value.set(Lt,re),F.hut&&(F.hut.U.uPx.value=ct*Je(at/900,.45,1.3)*10/(c.hh||10)),At.uPx.value=Ee.uPx.value=ct*Je(at/900,.7,1.3),x.material.uniforms.uAsp.value=X/at,K?.material.uniforms.uRes.value.set(yt,qt),E.aspect=X/at;let ae=De;De=X/at<1.3&&he?Bd:pa,A.x===ae[0]&&A.y===ae[1]&&([A.x,A.y,A.h]=De)}let z={cx:.5,cy:.5,scale:1},{forest:Pe}=F,he=Pe.past.length,Ce=X=>{let at=X-Pe.main.fruits;return at<0?0:Pe.past.findIndex(ct=>(at-=ct.fruits)<0)+1},pt=(X,at=0)=>X==="tree"?Math.min(at+1,he):X==="fruit"?Ce(at):Ud.has(X)?c.year:0,ye=X=>X>0?[ss(Pe,X)+.3,X>1?2.2:1.95,De===Bd?8.6:7.9]:De,Zt=X=>{let at=Cs(Pe,X),ct=ye(at),Lt=ye(Je(X<ct[0]?at+1:at-1,0,he)),re=ct[0]===Lt[0]?0:Je((X-ct[0])/(Lt[0]-ct[0]));return[X,Ae(ct[1],Lt[1],re),Ae(ct[2],Lt[2],re)]},fe=()=>{if(c.pan!==null)return Zt(c.pan);let X=c.focus;if(!X)return ye(c.year);if(X==="door")return fa.door;let at=pt(X,c.item);if(!at)return fa[X];let ct=ye(at);return Ud.has(X)?[ct[0],ct[1]+.35,ct[2]+.5]:X==="fruit"?[ct[0],ct[1]+.15,ct[2]-.4]:ct},A={x:pa[0],y:pa[1],h:pa[2],v:0},S=new Map,W=t==="home"&&he?he:0,dt=X=>{let at=[];for(let ct=Math.max(1,X-2-da);ct<=Math.min(W,X-1+da);ct++)at.push(ct);return at.sort((ct,Lt)=>Math.abs(ct-X+1)-Math.abs(Lt-X+1))},rt=null,St=()=>{if(rt||c.gone||c.lost||!W)return rt;let X=c.pan===null?pt(c.focus??"",c.item)||c.year:Cs(Pe,c.pan),at=Cs(Pe,A.x),ct=[...new Set([...dt(X),...dt(at)])].filter(Lt=>!S.has(Lt));for(let[Lt,re]of S)Math.min(...[X,at].map(yt=>Lt<yt-1?yt-2-Lt:Lt-yt+1))>da+1&&(re.dispose(),S.delete(Lt));return ct.length?(rt=xl(F.reach(ct[0]),{alive:()=>m()&&!c.gone}).then(Lt=>{if(rt=null,!!Lt)return S.set(ct[0],Lt),_.add(Lt.g,Lt.land),c.onGrow?.(),St()}).catch(Lt=>{rt=null,c.broken=!0,console.info(`这段坡地没有长出来：${Lt.message}`)}),rt):null},Dt=()=>{if(c.broken||!W)return he?ss(Pe,1):0;let X=-99,at=Math.max(1,Cs(Pe,A.x)-1);for(let ct=at;ct<=W;ct++)if(!S.has(ct)){X=ss(Pe,ct)+.3;break}return X};function it(){let X=c.pitch,at=0,ct,Lt,re;t!=="home"?(at=z.tx||0,ct=z.ty,Lt=z.hh,re=(t==="post"?.1:.045)+X):(at=A.x,ct=A.y,Lt=A.h/z.scale,re=.072+X),c.hh=Lt;let yt=Lt/2/Math.tan(E.fov*Math.PI/360);c.dist=yt-(t==="post"?.8:0),E.near=Math.max(.5,yt-9),E.far=yt+44,E.position.set(at,ct+Math.sin(re)*yt,Math.cos(re)*yt),E.lookAt(at,ct,0),E.setViewOffset(c.W,c.H,(.5-z.cx)*c.W,(.5-z.cy)*c.H,c.W,c.H),E.updateMatrixWorld(),st.position.copy(Pt()),st.quaternion.copy(E.quaternion);let qt=t==="post"?.55:Lt/10*.35+.65;x.material.uniforms.uC.value.set(z.cx,1-z.cy),x.material.uniforms.uZm.value.set(at*.02-c.yaw*.35,.665*(1-qt)+c.sky,qt);{let rn=Kt(Pt());x.material.uniforms.uSn.value.set(rn.x/c.W,1-rn.y/c.H)}let ae=t!=="home"?[z.tx||0,z.ty,t==="post"?3.4:5.2]:[.4+c.walk,1.2,7.6];M.position.set(us.x+ae[0],us.y+ae[1],us.z),M.target.position.set(ae[0],ae[1],0);let jt=M.shadow.camera,sn=ae[2];jt.right!==sn&&(jt.left=jt.bottom=-sn,jt.right=jt.top=sn,jt.near=1,jt.far=26,jt.updateProjectionMatrix()),de.uKeyV.value.copy(us).normalize().transformDirection(E.matrixWorldInverse),I.position.set(c.walk-5,ct+4,-9),I.target.position.set(c.walk,ct,0),R.position.set(c.walk+6,ct+.2,6),R.target.position.set(c.walk,ct-1,0)}function nt(X){if(c.gone)return;X=Math.min(X,.05),c.t+=X,c.dt=X,de.uTime.value=c.t,c.water+=X;let at=ct=>1-Math.exp(-X*ct);{let Lt=oe.open-c.openT,re=-3.6*3.6*Lt-2*3.6*.92*oe.openV;oe.openV+=re*X,oe.open+=oe.openV*X,Math.abs(Lt)<1e-4&&Math.abs(oe.openV)<1e-4&&(oe.open=c.openT,oe.openV=0)}if(c.day+=(c.dayT-c.day)*at(4),Math.abs(c.dayT-c.day)<.002&&(c.day=c.dayT),c.lit){let ct=c.lit,Lt=c.litT,re=at(2.2),yt=(qt,ae)=>Math.abs(ae-qt)<.002?ae:qt+(ae-qt)*re;for(let qt of["gold","dawn","disc"])ct[qt]=yt(ct[qt],Lt[qt]);ct.sun=ct.sun.map((qt,ae)=>yt(qt,Lt.sun[ae])),ct.key=ct.key.map((qt,ae)=>yt(qt,Lt.key[ae]))}if(c.spin*=Math.exp(-X*2.4),c.drag||(c.yawT+=c.spin*X),c.yawT=Je(c.yawT,-.34,.34),c.pitchT=Je(c.pitchT,-.05,.16),c.yaw+=(c.yawT+c.px*.07-c.yaw)*at(5),c.pitch+=(c.pitchT-c.py*.022-c.pitch)*at(5),t==="home"){let ct=fe(),Lt=at(c.enter?3.4:1.9),re=Math.max(ct[0],Dt()),yt=c.pan!==null?16:c.enter?3.4:2.9,qt=Math.max(1,Math.ceil(X*60));for(let rn=0;rn<qt;rn++){let b=X/qt;A.v+=(yt*yt*(re-A.x)-2*yt*A.v)*b,c.pan===null&&(A.v=Je(A.v,-17,17)),A.x+=A.v*b}Math.abs(re-A.x)<1e-4&&Math.abs(A.v)<1e-4&&([A.x,A.v]=[re,0]),A.y+=(ct[1]-A.y)*Lt,A.h+=(ct[2]*(c.focus?1:1+.03*(1-Je(oe.open)))-A.h)*Lt,c.walk=Math.min(0,A.x+2.2),de.uWalk.value=c.walk;let ae=A.h/z.scale*(c.W/c.H),[jt,sn]=[A.x-ae*z.cx*1.2,A.x+ae*(1-z.cx)*1.2];F.stroll(A.x,sn);for(let rn of S.values())rn.g.visible=rn.x+2.9>jt&&rn.x-2.9<sn,rn.land.visible=rn.x>A.x-Math.max(6.4*2.6,ae*1.25)&&rn.x<A.x+Math.max(6.4*3.8,ae*1.8);K&&(K.position.x=Tt()),St()}{let ct=_.rotation.y=c.yaw+Math.sin(c.t*.1)*(t==="post"?.05:.025);_.position.set(c.walk-c.walk*Math.cos(ct),0,c.walk*Math.sin(ct))}{if(c.breeze>=0){let yt=c.breezeAt??(performance.now()-c.breeze0)/1e3;c.breeze=yt>2.3?-1:yt}let Lt=Math.max(c.breeze,0),re=c.breeze>=0?an(0,.18,Lt)*(1-an(1.5,2.1,Lt)):0;de.uSweep.value=re,de.uSweepY.value=Ae(6.6,-2.9,Je(Lt/1.55))}c.ex+=((z.ex??1)-c.ex)*at(2.6),c.sky+=((z.sky??0)-c.sky)*at(2.6),de.uJade.value+=((z.jade??0)-de.uJade.value)*at(2.6),Xt(at)}let wt=X=>c.breeze<0?0:Math.exp(-(((c.breeze-El[X]-.16)/.2)**2));function Xt(X){let at=Je(oe.open,0,1.1);de.uDay.value=c.day,de.uOpen.value=at;let ct=0,Lt=0;if(c.lit){let yt=c.lit,qt=1-.33*de.uCloud.value-.35*de.uRain.value;ct=yt.gold*qt,Lt=yt.dawn*qt,de.uDisc.value=yt.disc,Ps.x=yt.sun[0],Ps.y=yt.sun[1],de.uSX.value=Ps.x+1.65,us.fromArray(yt.key),V.copy(us).normalize()}de.uGold.value=ct,de.uDawn.value=Lt;{let yt=c.day,qt=de.uJade.value;ie.u.uG.value.set((1+yt*(.05*ct+.03*Lt))*(1-.42*qt),1-yt*(.045*ct+.025*Lt),(1-yt*(.15*ct+.06*Lt))*(1+.16*qt))}g.environment=T(c.day>.5?1:0),g.environmentIntensity=Ae(.9,.62,c.day),O.intensity=Ae(.3,.62,c.day),M.intensity=Ae(1.5,3.3,c.day),M.color.copy(Is.night).lerp(Is.day,c.day).lerp(Is.gold,ct*c.day).lerp(Is.dawn,Lt*c.day*.8),M.intensity*=1+.12*ct*c.day,I.intensity=Ae(.9,1.7,c.day),R.intensity=Ae(.25,.85,c.day),ie.u.uE.value=Ae(1.25,1,c.day)*c.ex,j.strength=Ae(.3,.2,c.day),j.threshold=Ae(.9,1.15,c.day);{let yt=de.uCloud,qt=de.uRain,ae=X(1.5);yt.value+=((c.wx==="sun"?0:1)-yt.value)*ae,qt.value+=((c.wx==="rain"?1:0)-qt.value)*ae,M.intensity*=1-.24*yt.value-.36*qt.value,I.intensity*=1-.3*yt.value-.3*qt.value,O.intensity*=1+.35*yt.value+.2*qt.value}wl.forEach((yt,qt)=>{let ae=U[yt];ae.k+=(Math.max(yt===c.active?1:0,yt===c.hover?.6:0)-ae.k)*X(3.2),ae.h+=((yt===c.hover?1:0)-ae.h)*X(12),de.uK.value[qt]=ae.k,de.uV.value[qt]=ae.k+ae.h*.95+wt(yt)*1.1});{let yt=de.uTree.value,qt=[0,0,0,0,0,0],ae=Cs(Pe,A.x);for(let jt=0;jt<he;jt++)(c.active==="tree"&&c.item===jt||c.hover==="tree"&&(c.hoverItem===null||c.hoverItem===jt)||c.breeze>=0)&&(qt[Math.abs(jt+1-ae)<=da?jt%5:5]=1);for(let jt=0;jt<6;jt++)yt[jt]+=(qt[jt]-yt[jt])*X(8)}{let yt=de.uHome,qt=de.uDoor,ae=de.uLamp,jt=X(4.5);yt.value+=((c.home||c.enter?1:0)-yt.value)*jt,qt.value+=((c.enter?1:c.home?.36:.1*c.near)-qt.value)*X(c.enter?3.4:4.5);let sn=F.hut?Math.max(Ae(1,.36,an(.2,.8,c.day)),ct*.72,.5*de.uCloud.value,.62*de.uRain.value)*(1+.2*Math.sin(c.t*1.25)):0;ae.value+=(sn+yt.value*.85+c.near*.28+wt("hut")*.7+(c.invite?.34*(.5-.5*Math.cos(c.t*1.5)):0)+(c.day<.5?.04*Math.sin(c.t*2.3)*Math.sin(c.t*.7):0)-ae.value)*jt}let re=(c.water-1.1)/4.6;de.uWaveA.value=re>0&&re<1?Math.min(1,re*8,(1-re)*6):0,de.uWave.value=Ae(6.6,-4,Je(re)),F.tick(c.t,c.dt),At.uTop.value=6.6,Q.visible=de.uRain.value>.01}let N=0;v.shadowMap.autoUpdate=!1;function et(){if(!(c.lost||c.gone)){if(c.later&&++q>2){let X=c.later;c.later=null,setTimeout(X,30)}if(K&&(de.uMist.value=a?1:Math.min(1,de.uMist.value+(c.dt||.016)*1.2)),v.shadowMap.needsUpdate=a||N++%2===0,it(),g.updateMatrixWorld(),v.setRenderTarget(se),v.clear(),v.render(g,E),_t.u.uI.value.copy(E.projectionMatrixInverse),_t.u.uP.value.set(1/(2*Math.tan(E.fov*Math.PI/360)),c.H/c.W,0,0),v.setRenderTarget(ne),_t.q.render(v),v.setRenderTarget(Re),v.setClearColor(0,0),v.clear(),K){let X=K,at=X.material.uniforms;at.tDepth.value=se.depthTexture,at.uInv.value.copy(X.matrixWorld).invert(),at.uCam.value.copy(E.position).applyMatrix4(at.uInv.value),at.uIVP.value.multiplyMatrices(E.matrixWorld,E.projectionMatrixInverse),E.layers.set(1);let ct=g.environment;v.autoClear=!1,v.render(g,E),v.autoClear=!0,g.environment=ct,E.layers.set(0)}{let X=Kt(Pt());zt.u.uS.value.set(X.x/c.W,1-X.y/c.H),v.setRenderTarget(Yt),zt.q.render(v)}Qt.u.uZ.value.set(E.near,E.far,c.dist,c.H*c.dpr/c.hh),v.setRenderTarget(Ue),Qt.q.render(v),j.render(v,null,Ue,0,!1),v.setRenderTarget(null),ie.q.render(v)}}let ut=bt(0,0,0),vt=bt(0,0,0),Pt=()=>vt.copy(Ps).setX(Ps.x+c.walk),Tt=()=>c.walk-Math.max(-1.6,c.walk*.08),Kt=X=>(ut.copy(X).project(E),{x:(ut.x*.5+.5)*c.W,y:(-ut.y*.5+.5)*c.H}),lt=bt(0,0,0),ge=X=>X.isVector3?Kt(lt.copy(X).applyMatrix4(_.matrixWorld)):Kt(X.getWorldPosition(lt)),Jt=bt(3.05,4.9,.6),Ft=Fd(F.forest.clouds),be=bt(0,0,0),je=(X,at)=>ge(be.copy(X).setX(X.x+at)),$e=(X,at=0)=>{if(X==="sun")return at?null:Kt(Pt());if(X==="rain")return at?null:je(Jt,c.walk);if(X==="cloud")return Ft[at]?je(Ft[at],Tt()):null;if(X==="tree"){let Lt=(at?S.get(at)?.spot:F.spots.tree[0])??null,re=F.shades[at+1];return re&&re.show>.6?ge(be.copy(re.top).add(re.g.position)):Lt&&ge(Lt)}let ct=F.spots[X]?.[at];return ct?ge(ct):null};function ci(X,at){let ct=c.H/c.hh,Lt=(B,H)=>{let mt=ge(B);return Math.hypot(mt.x-X,mt.y-at)<H},re=bt(0,0,0),yt=(B,H)=>{let mt=Kt(re.set(B[0],B[1],B[2]).applyMatrix4(_.matrixWorld));return Math.hypot(mt.x-X,mt.y-at)<H*ct};for(let B of["fruit","leaf","gem"])for(let[H,mt]of F.spots[B].entries())if(mt&&Lt(mt,Math.max(18,(B==="gem"?.3:.2)*ct)))return{el:B,i:H};for(let B=0;B<4;B++)if(Lt(F.spots.flower[B],20))return{el:"flower",i:B};let qt=(B,H)=>B&&Math.hypot(B.x-X,B.y-at)<H;for(let B=0;B<Ft.length;B++)if(qt($e("cloud",B),26))return{el:"cloud",i:B};if(qt($e("rain"),24))return{el:"rain"};if(qt($e("sun"),.62*ct))return{el:"sun"};let ae=B=>{let H=bt(X/c.W*2-1,1-at/c.H*2,.5).unproject(E).sub(E.position),mt=(B-E.position.z)/H.z;return _.worldToLocal(H.multiplyScalar(mt).add(E.position))},jt=ae(1.3),sn=ae(.3),rn=()=>{for(let B of[...F.hit.kin,...[...S.values()].map(H=>H.body).filter(Boolean)]){let H=ae(B.z);if(Math.hypot((H.x-B.cx)/B.rx,(H.y-B.cy)/B.ry)<1||Math.abs(H.x-B.x)<.14&&H.y<B.cy&&H.y>Fn(H.x)-.1)return{el:"tree",i:B.i}}for(let B=0;B<he;B++)if(F.shades[B+1]?.show>.6&&qt($e("tree",B),30))return{el:"tree",i:B};return null};if(jt.x<-8.6)return rn()??(jt.y<3.4?null:k(.95));if(jt.y<Fn(jt.x)-.06)return F.hit.stones.some(B=>yt(B,B[3]*.85))?{el:"stone"}:F.hit.roots.some(B=>yt(B,B[3]*1.2))?{el:"root"}:{el:"soil"};if(F.hit.stones.some(B=>yt(B,B[3]*.7)))return{el:"stone"};if(Math.abs(sn.x)<.42&&sn.y<2.25)return{el:sn.y<.05?"root":"trunk"};if(jt.y<Fn(jt.x)+.62){let B=0,H=9;return F.spots.flower.forEach((mt,$t)=>{let Mt=Math.abs(mt.x-jt.x);Mt<H&&(H=Mt,B=$t)}),{el:"flower",i:B}}if(F.hit.limbs.some(B=>yt(B,B[3])))return{el:"branch"};if(F.hit.BL.some(B=>Math.hypot(sn.x-B[0],(sn.y-B[1])/.8)<B[3]*1.08))return{el:"leaf"};let b=rn();if(b)return b;function k(B){let H=-1,mt=B*ct;return Ft.forEach(($t,Mt)=>{let Nt=$e("cloud",Mt),le=Math.hypot(Nt.x-X,(Nt.y-at)*1.9);le<mt&&(mt=le,H=Mt)}),H<0?null:{el:"cloud",i:H}}let Z=k(.95);if(Z)return Z;for(let[B,H,mt,$t,Mt]of F.hit.mates){let Nt=ae(mt);if(Math.hypot((Nt.x-B)/$t,(Nt.y-H)/Mt)<1||Math.abs(Nt.x-B)<.2&&Nt.y<H)return{el:"branch"}}return at>c.H*.3?null:c.wx==="rain"?{el:"rain"}:k(99)}let ui=X=>{let at=X.map(ge),ct=at.map(qt=>qt.x),Lt=at.map(qt=>qt.y),re=Math.min(...ct),yt=Math.min(...Lt);return{x:re,y:yt,w:Math.max(...ct)-re,h:Math.max(...Lt)-yt}},Ci=F.hut&&{house:()=>ui(F.hut.house),look(X){let at=fa[X];X==="door"&&([at[0],at[1]]=[F.hut.door.x,F.hut.door.y+.06]),[A.x,A.y,A.h]=at}};Ci&&(fa.door[0]=F.hut.door.x,fa.door[1]=F.hut.door.y+.06);let Pi=async()=>{if(a||!v.getContext().getExtension("KHR_parallel_shader_compile"))return;it(),g.updateMatrixWorld(),v.setRenderTarget(se);let X=v.compileAsync(g,E);v.setRenderTarget(null),await X},hi=!1,Nn=()=>{if(!hi){if(hi=!0,o)return $();c.later=$}};t!=="post"&&await Nn();let di=(X=240)=>{for(let at=0;at<X;at++)nt(1/30)},fi=(X,at)=>{c.litT=X,c.dayT=X.day,(at||!c.lit)&&(c.lit={...X,sun:[...X.sun],key:[...X.key]},c.day=X.day)};return{warm:Pi,dispose:()=>{if(!c.gone){c.gone=!0,i.removeEventListener("webglcontextlost",u);for(let X of S.values())X.dispose();S.clear(),g.traverse(X=>{X.geometry?.dispose();for(let at of[X.material,X.customDepthMaterial].flat())if(at){for(let ct of Object.values(at.uniforms??{}))ct.value?.isTexture&&ct.value.dispose();at.dispose()}X.dispose?.()}),F.atlas.dispose();for(let X of[se,ne,Ue,Re,Yt,j,w,...C])X?.dispose();for(let X of[_t,zt,Qt,ie])X.q.material.dispose(),X.q.dispose();v.dispose(),c.lost||v.forceContextLoss()}},forest:F.forest,mode:t,light:fi,clouds:Nn,breeze(){c.breeze=0,c.breeze0=performance.now()},S:c,L:U,sp:oe,cam:E,view:z,size:ke,step:nt,render:et,project:Kt,pick:ci,settle:di,renderer:v,rig:_,scene:g,shared:de,buds:F.buds,count:F.count,spot:$e,cur:A,hut:Ci,async idle(){for(St();rt;)await rt},get reach(){return c.hh/c.H},bounds:[ss(Pe,he)+.3,0],yearAt:X=>Cs(Pe,X),yearOf:pt,front:X=>ye(X)[0],grown:()=>[...S].map(([X,at])=>[X,at.g.visible]),wave(){c.water=0},world:X=>Kt(X.getWorldPosition(bt(0,0,0)))}}export{El as BREEZE,Tl as ORDER,wl as SLOT,hu as VIEWS,Xx as createStage,Ex as leaves};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
