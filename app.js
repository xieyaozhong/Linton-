var ap=Object.defineProperty;var op=(i,t,e)=>t in i?ap(i,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[t]=e;var ls=(i,t,e)=>op(i,typeof t!="symbol"?t+"":t,e);var du=0,Zl=1,fu=2;var xr=1,pu=2,Ds=3,pn=0,Ke=1,Be=2,Qi=0,Ns=1,Rn=2,Jl=3,Kl=4,ja=5;var ts=100,mu=101,gu=102,xu=103,_u=104,vu=200,Qa=201,yu=202,Mu=203,jl=204,_r=205,Su=206,bu=207,wu=208,Eu=209,Tu=210,Au=211,Ru=212,Cu=213,Iu=214,Ma=0,Sa=1,ba=2,bs=3,wa=4,Ea=5,Ta=6,Aa=7,Ql=0,Pu=1,Lu=2,Xn=0,tc=1,ec=2,nc=3,ic=4,sc=5,vr=6,rc=7;var ac=300,ci=301,Di=302,yr=303,Mr=304,Ei=1e3,Bn=1001,Ra=1002,_e=1003,to=1004;var oc=1005;var Fe=1006,Du=1007;var Cn=1008;var rn=1009,lc=1010,cc=1011,Us=1012,eo=1013,In=1014,mn=1015,Pn=1016,no=1017,io=1018,es=1020,hc=35902,uc=35899,dc=1021,fc=1022,Ln=1023,kn=1026,qn=1027,pc=1028,so=1029,Ni=1030,ro=1031;var ao=1033,Sr=33776,br=33777,wr=33778,Er=33779,oo=35840,lo=35841,co=35842,ho=35843,uo=36196,fo=37492,po=37496,mo=37488,go=37489,Tr=37490,xo=37491,_o=37808,vo=37809,yo=37810,Mo=37811,So=37812,bo=37813,wo=37814,Eo=37815,To=37816,Ao=37817,Ro=37818,Co=37819,Io=37820,Po=37821,Lo=36492,Do=36494,No=36495,Uo=36283,Fo=36284,Ar=36285,Oo=36286;var Qs=2300,Ca=2301,va=2302,Vl=2303,Hl=2400,Gl=2401,Wl=2402;var Nu=3200;var mc=0,Uu=1,an="",Ie="srgb",Vn="srgb-linear",tr="linear",ie="srgb";var ya=7680;var Fu=519,Ou=512,Bu=513,zu=514,gc=515,ku=516,Vu=517,xc=518,_c=519,vc=35044;var yc="300 es",fn=2e3,er=2001;function lp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var cp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(cp.Float16Array=Float16Array);function hp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hu(){let i=nr("canvas");return i.style.display="block",i}var Oh={},ws=null;function ir(...i){let t="THREE."+i.shift();ws?ws("log",t,...i):console.log(t,...i)}function Gu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ft(...i){i=Gu(i);let t="THREE."+i.shift();if(ws)ws("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Lt(...i){i=Gu(i);let t="THREE."+i.shift();if(ws)ws("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in Oh||(Oh[t]=!0,Ft(...i))}function Wu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xu={[Ma]:Ma,[ba]:Ta,[wa]:wa,[bs]:Ea,[Sa]:Sa,[Ta]:ba,[Aa]:Aa,[Ea]:bs},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ve=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _l=Math.PI/180,Ia=180/Math.PI;function ns(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ve[i&255]+Ve[i>>8&255]+Ve[i>>16&255]+Ve[i>>24&255]+"-"+Ve[t&255]+Ve[t>>8&255]+"-"+Ve[t>>16&15|64]+Ve[t>>24&255]+"-"+Ve[e&63|128]+Ve[e>>8&255]+"-"+Ve[e>>16&255]+Ve[e>>24&255]+Ve[n&255]+Ve[n>>8&255]+Ve[n>>16&255]+Ve[n>>24&255]).toLowerCase()}function Zt(i,t,e){return Math.max(t,Math.min(e,i))}function up(i,t){return(i%t+t)%t}function vl(i,t,e){return(1-e)*i+e*t}function Bo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zo(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=zo(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ec=class Ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ec.prototype.isVector2=!0;var Vt=Ec,Je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3],u=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(d!==_||l!==u||c!==f||h!==g){let p=l*u+c*f+h*g+d*_;p<0&&(u=-u,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),A=Math.sin(M);m=Math.sin(m*M)/A,o=Math.sin(o*M)/A,l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+g*o,d=d*m+_*o;let M=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=M,c*=M,h*=M,d*=M}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=r[a],u=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*d+l*f-c*u,t[e+1]=l*g+h*u+c*d-o*f,t[e+2]=c*g+h*f+o*u-l*d,t[e+3]=h*g-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),d=o(r/2),u=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Zt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Bh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Bh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*h,this.y=n+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yl.copy(this).projectOnVector(t),this.sub(yl)}reflect(t){return this.sub(yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var O=Tc,yl=new O,Bh=new Je,Ac=class Ac{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],f=n[5],g=n[8],_=s[0],p=s[3],m=s[6],M=s[1],A=s[4],w=s[7],R=s[2],b=s[5],x=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*p+o*A+l*b,r[6]=a*m+o*w+l*x,r[1]=c*_+h*M+d*R,r[4]=c*p+h*A+d*b,r[7]=c*m+h*w+d*x,r[2]=u*_+f*M+g*R,r[5]=u*p+f*A+g*b,r[8]=u*m+f*w+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,g=e*d+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=d*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var zt=Ac,Ml=new zt,zh=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kh=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dp(){let i={enabled:!0,workingColorSpace:Vn,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ie&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ie&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===an?tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Vn]:{primaries:t,whitePoint:n,transfer:tr,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ie},outputColorSpaceConfig:{drawingBufferColorSpace:Ie}},[Ie]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:zh,fromXYZ:kh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ie}}}),i}var Kt=dp();function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ss(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{cs===void 0&&(cs=nr("canvas")),cs.width=t.width,cs.height=t.height;let s=cs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=cs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return Ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},fp=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sl(s[a].image)):r.push(Sl(s[a]))}else r=Sl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Sl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ft("Texture: Unable to serialize Texture."),{})}var pp=0,bl=new O,Oe=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Fe,a=Cn,o=Ln,l=rn,c=i.DEFAULT_ANISOTROPY,h=an){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=ns(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(bl).x}get height(){return this.source.getSize(bl).y}get depth(){return this.source.getSize(bl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ft(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ac)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ei:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Ra:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ei:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Ra:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Oe.DEFAULT_IMAGE=null;Oe.DEFAULT_MAPPING=ac;Oe.DEFAULT_ANISOTROPY=1;var Rc=class Rc{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Zt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,w=(f+1)/2,R=(m+1)/2,b=(h+u)/4,x=(d+_)/4,S=(g+p)/4;return A>w&&A>R?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=b/n,r=x/n):w>R?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=b/s,r=S/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=x/r,s=S/r),this.set(n,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(d-_)/M,this.z=(u-h)/M,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Zt(this.x,t.x,e.x),this.y=Zt(this.y,t.y,e.y),this.z=Zt(this.z,t.z,e.z),this.w=Zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Zt(this.x,t,e),this.y=Zt(this.y,t,e),this.z=Zt(this.z,t,e),this.w=Zt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rc.prototype.isVector4=!0;var se=Rc,La=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Oe({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends La{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},sr=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Da=class extends Oe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ka=class Ka{constructor(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p)}set(t,e,n,s,r,a,o,l,c,h,d,u,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=u,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),a=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,g=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,g=o*h,_=o*d;e[0]=l*h,e[4]=g*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=g*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+g,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mp,t,gp)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Mi.crossVectors(n,tn),Mi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Mi.crossVectors(n,tn)),Mi.normalize(),qr.crossVectors(tn,Mi),s[0]=Mi.x,s[4]=qr.x,s[8]=tn.x,s[1]=Mi.y,s[5]=qr.y,s[9]=tn.y,s[2]=Mi.z,s[6]=qr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],f=n[13],g=n[2],_=n[6],p=n[10],m=n[14],M=n[3],A=n[7],w=n[11],R=n[15],b=s[0],x=s[4],S=s[8],P=s[12],C=s[1],F=s[5],B=s[9],L=s[13],E=s[2],N=s[6],H=s[10],z=s[14],Y=s[3],X=s[7],J=s[11],dt=s[15];return r[0]=a*b+o*C+l*E+c*Y,r[4]=a*x+o*F+l*N+c*X,r[8]=a*S+o*B+l*H+c*J,r[12]=a*P+o*L+l*z+c*dt,r[1]=h*b+d*C+u*E+f*Y,r[5]=h*x+d*F+u*N+f*X,r[9]=h*S+d*B+u*H+f*J,r[13]=h*P+d*L+u*z+f*dt,r[2]=g*b+_*C+p*E+m*Y,r[6]=g*x+_*F+p*N+m*X,r[10]=g*S+_*B+p*H+m*J,r[14]=g*P+_*L+p*z+m*dt,r[3]=M*b+A*C+w*E+R*Y,r[7]=M*x+A*F+w*N+R*X,r[11]=M*S+A*B+w*H+R*J,r[15]=M*P+A*L+w*z+R*dt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],M=l*f-c*u,A=o*f-c*d,w=o*u-l*d,R=a*f-c*h,b=a*u-l*h,x=a*d-o*h;return e*(_*M-p*A+m*w)-n*(g*M-p*R+m*b)+s*(g*A-_*R+m*x)-r*(g*w-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=e*o-n*a,A=e*l-s*a,w=e*c-r*a,R=n*l-s*o,b=n*c-r*o,x=s*c-r*l,S=h*_-d*g,P=h*p-u*g,C=h*m-f*g,F=d*p-u*_,B=d*m-f*_,L=u*m-f*p,E=M*L-A*B+w*F+R*C-b*P+x*S;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let N=1/E;return t[0]=(o*L-l*B+c*F)*N,t[1]=(s*B-n*L-r*F)*N,t[2]=(_*x-p*b+m*R)*N,t[3]=(u*b-d*x-f*R)*N,t[4]=(l*C-a*L-c*P)*N,t[5]=(e*L-s*C+r*P)*N,t[6]=(p*w-g*x-m*A)*N,t[7]=(h*x-u*w+f*A)*N,t[8]=(a*B-o*C+c*S)*N,t[9]=(n*C-e*B-r*S)*N,t[10]=(g*b-_*w+m*M)*N,t[11]=(d*w-h*b-f*M)*N,t[12]=(o*P-a*F-l*S)*N,t[13]=(e*F-n*P+s*S)*N,t[14]=(_*A-g*R-p*M)*N,t[15]=(h*R-d*A+u*M)*N,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,g=r*d,_=a*h,p=a*d,m=o*d,M=l*c,A=l*h,w=l*d,R=n.x,b=n.y,x=n.z;return s[0]=(1-(_+m))*R,s[1]=(f+w)*R,s[2]=(g-A)*R,s[3]=0,s[4]=(f-w)*b,s[5]=(1-(u+m))*b,s[6]=(p+M)*b,s[7]=0,s[8]=(g+A)*x,s[9]=(p-M)*x,s[10]=(1-(u+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);let c=1/a,h=1/o,d=1/l;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===fn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===er)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=fn,l=!1){let c=this.elements,h=2/(e-t),d=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===fn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===er)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ka.prototype.isMatrix4=!0;var ge=Ka,hs=new O,Mn=new ge,mp=new O(0,0,0),gp=new O(1,1,1),Mi=new O,qr=new O,tn=new O,Vh=new ge,Hh=new Je,Tn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Zt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Zt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Zt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hh.setFromEuler(this),this.setFromQuaternion(Hh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Tn.DEFAULT_ORDER="XYZ";var Ts=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xp=0,Gh=new O,us=new Je,ti=new ge,Yr=new O,Zs=new O,_p=new O,vp=new Je,Wh=new O(1,0,0),Xh=new O(0,1,0),qh=new O(0,0,1),Yh={type:"added"},yp={type:"removed"},ds={type:"childadded",child:null},wl={type:"childremoved",child:null},El=!0,Tl=!0,An=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Tn,n=new Je,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=El,this.matrixWorldAutoUpdate=Tl,this.matrixWorldNeedsUpdate=!1,this.layers=new Ts,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.multiply(us),this}rotateOnWorldAxis(t,e){return us.setFromAxisAngle(t,e),this.quaternion.premultiply(us),this}rotateX(t){return this.rotateOnAxis(Wh,t)}rotateY(t){return this.rotateOnAxis(Xh,t)}rotateZ(t){return this.rotateOnAxis(qh,t)}translateOnAxis(t,e){return Gh.copy(t).applyQuaternion(this.quaternion),this.position.add(Gh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wh,t)}translateY(t){return this.translateOnAxis(Xh,t)}translateZ(t){return this.translateOnAxis(qh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Yr.copy(t):Yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(Zs,Yr,this.up):ti.lookAt(Yr,Zs,this.up),this.quaternion.setFromRotationMatrix(ti),s&&(ti.extractRotation(s.matrixWorld),us.setFromRotationMatrix(ti),this.quaternion.premultiply(us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Lt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Yh),ds.child=t,this.dispatchEvent(ds),ds.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yp),wl.child=t,this.dispatchEvent(wl),wl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ti.multiply(t.parent.matrixWorld)),t.applyMatrix4(ti),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Yh),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,t,_p),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Zs,vp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),El=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Tl=t}};An.DEFAULT_UP=new O(0,1,0);var ce=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,n),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$u={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sn={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Al(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Yt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ie){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Kt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Kt.workingColorSpace){if(t=up(t,1),e=Zt(e,0,1),n=Zt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Al(a,r,t+1/3),this.g=Al(a,r,t),this.b=Al(a,r,t-1/3)}return Kt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ie){function n(r){r!==void 0&&parseFloat(r)<1&&Ft("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ft("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ft("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ie){let n=$u[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ft("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ie){return Kt.workingToColorSpace(He.copy(this),t),Math.round(Zt(He.r*255,0,255))*65536+Math.round(Zt(He.g*255,0,255))*256+Math.round(Zt(He.b*255,0,255))}getHexString(t=Ie){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.workingToColorSpace(He.copy(this),e);let n=He.r,s=He.g,r=He.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.workingToColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ie){Kt.workingToColorSpace(He.copy(this),t);let e=He.r,n=He.g,s=He.b;return t!==Ie?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Sn),this.setHSL(Sn.h+t,Sn.s+e,Sn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Sn),t.getHSL(Xi),Sn.s===0&&(Sn.h=Xi.h),Xi.s===0&&(Xi.h=Sn.h);let n=vl(Sn.h,Xi.h,e),s=vl(Sn.s,Xi.s,e),r=vl(Sn.l,Xi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},He=new Yt;Yt.NAMES=$u;var rr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Tn,this.environmentIntensity=1,this.environmentRotation=new Tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},bn=new O,ei=new O,Rl=new O,ni=new O,fs=new O,ps=new O,$h=new O,Cl=new O,Il=new O,Pl=new O,Ll=new se,Dl=new se,Nl=new se,ar=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),ei.subVectors(n,e),Rl.subVectors(t,e);let a=bn.dot(bn),o=bn.dot(ei),l=bn.dot(Rl),c=ei.dot(ei),h=ei.dot(Rl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ni)===null?!1:ni.x>=0&&ni.y>=0&&ni.x+ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ni.x),l.addScaledVector(a,ni.y),l.addScaledVector(o,ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ll.setScalar(0),Dl.setScalar(0),Nl.setScalar(0),Ll.fromBufferAttribute(t,e),Dl.fromBufferAttribute(t,n),Nl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ll,r.x),a.addScaledVector(Dl,r.y),a.addScaledVector(Nl,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),ei.subVectors(t,e),bn.cross(ei).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),bn.cross(ei).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),Cl.subVectors(t,n);let l=fs.dot(Cl),c=ps.dot(Cl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,s);let h=fs.dot(Il),d=ps.dot(Il);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(fs,a);Pl.subVectors(t,r);let f=fs.dot(Pl),g=ps.dot(Pl);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ps,o);let p=h*g-f*d;if(p<=0&&d-h>=0&&f-g>=0)return $h.subVectors(r,s),o=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector($h,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ti=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,wn):wn.fromBufferAttribute(r,a),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$r.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$r.copy(n.boundingBox)),$r.applyMatrix4(t.matrixWorld),this.union($r)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Js),Zr.subVectors(this.max,Js),ms.subVectors(t.a,Js),gs.subVectors(t.b,Js),xs.subVectors(t.c,Js),!Ul(Sp,ms,gs,xs,Zr)))return!1;Si.subVectors(gs,ms),bi.subVectors(xs,gs),qi.subVectors(ms,xs);let e=[0,-Si.z,Si.y,0,-bi.z,bi.y,0,-qi.z,qi.y,Si.z,0,-Si.x,bi.z,0,-bi.x,qi.z,0,-qi.x,-Si.y,Si.x,0,-bi.y,bi.x,0,-qi.y,qi.x,0];return Ul(e,ms,gs,xs,Zr)?(Jr.crossVectors(Si,bi),e=[Jr.x,Jr.y,Jr.z],Ul(e,ms,gs,xs,Zr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ii=[new O,new O,new O,new O,new O,new O,new O,new O],wn=new O,$r=new Ti,ms=new O,gs=new O,xs=new O,Si=new O,bi=new O,qi=new O,Js=new O,Zr=new O,Jr=new O,Yi=new O,Sp=[1,0,0,0,1,0,0,0,1];function Ul(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Yi.fromArray(i,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),c=e.dot(Yi),h=n.dot(Yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var we=new O,Kr=new Vt,bp=0,xe=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=vc,this.updateRanges=[],this.gpuType=mn,this.version=0,this._normalizationScale=t!==void 0?zo(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.array)}};var or=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var lr=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ye=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},wp=new Ti,Ks=new O,Fl=new O,Gn=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);let e=Ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(Fl)),this.expandByPoint(Ks.copy(t.center).sub(Fl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ep=0,dn=new ge,Ol=new An,_s=new O,en=new Ti,js=new Ti,Fn=new O,jr=new O,Qr=new O,Ee=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(lp(t)?lr:or)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return Ol.lookAt(t),Ol.updateMatrix(),this.applyMatrix4(Ol.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(jr.addVectors(this.boundingBox.min,en.min),Qr.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(jr),this.boundingBox.expandByPoint(Qr)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];js.setFromBufferAttribute(o),this.morphTargetsRelative?(jr.addVectors(en.min,js.min),Qr.addVectors(en.max,js.max),en.expandByPoint(jr),en.expandByPoint(Qr)):(en.expandByPoint(js.min),en.expandByPoint(js.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fn.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(t,c),Fn.add(_s)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new O,l[P]=new O;let h=new O,d=new O,u=new O,f=new Vt,g=new Vt,_=new Vt,p=new O,m=new O;function M(P,C,F){c[P]=c[C]=c[F]=1,h.fromBufferAttribute(n,P),d.fromBufferAttribute(n,C),u.fromBufferAttribute(n,F),f.fromBufferAttribute(r,P),g.fromBufferAttribute(r,C),_.fromBufferAttribute(r,F),d.sub(h),u.sub(h),g.sub(f),_.sub(f);let B=1/(g.x*_.y-_.x*g.y);isFinite(B)&&(p.copy(d).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(B),m.copy(u).multiplyScalar(g.x).addScaledVector(d,-_.x).multiplyScalar(B),o[P].add(p),o[C].add(p),o[F].add(p),l[P].add(m),l[C].add(m),l[F].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let P=0,C=A.length;P<C;++P){let F=A[P],B=F.start,L=F.count;for(let E=B,N=Math.min(t.count,B+L);E<N;E+=3)M(t.getX(E+0),t.getX(E+1),t.getX(E+2))}let w=new O,R=new O,b=new O,x=new O;function S(P){b.fromBufferAttribute(s,P),x.copy(b);let C=o[P];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),R.crossVectors(x,C);let B=R.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,B)}for(let P=0,C=n.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,d=new O;if(t)for(let u=0,f=t.count;u<f;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)u[g++]=c[f++]}return new xe(u,h,d)}if(this.index===null)return Ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=vc,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Zh(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ns()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $e=new O,Wn=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?zo(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){ir("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){ir("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qu(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yu(t,this.data.array)}},Bl=new O,Tp=new O,Ap=new zt,En=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Bl.subVectors(n,e).cross(Tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Bl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ap.getNormalMatrix(t),s=this.coplanarPoint(Bl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rp=0,Ai=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rp++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Ns,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jl,this.blendDst=_r,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ft(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ft(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new En().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Vt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var si=new O,zl=new O,ta=new O,ea=new O,Rs=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){zl.copy(t).add(e).multiplyScalar(.5),ta.copy(e).sub(t).normalize(),ea.copy(this.origin).sub(zl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ta),o=ea.dot(this.direction),l=-ea.dot(ta),c=ea.lengthSq(),h=Math.abs(1-a*a),d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=r*h,d>=0)if(u>=-g)if(u<=g){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(zl).addScaledVector(ta,u),f}intersectSphere(t,e){if(t.radius<0)return null;si.subVectors(t.center,this.origin);let n=si.dot(this.direction),s=si.dot(si)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,u=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=n.x-a.x,M=n.y-a.y,A=n.z-a.z,w=Math.abs(l),R=Math.abs(c),b=Math.abs(h),x,S,P,C,F,B,L,E,N,H,z,Y;if(w>=R&&w>=b?(P=l,B=d,N=g,Y=m,l>=0?(x=c,S=h,C=u,F=f,L=_,E=p,H=M,z=A):(x=h,S=c,C=f,F=u,L=p,E=_,H=A,z=M)):R>=b?(P=c,B=u,N=_,Y=M,c>=0?(x=h,S=l,C=f,F=d,L=p,E=g,H=A,z=m):(x=l,S=h,C=d,F=f,L=g,E=p,H=m,z=A)):(P=h,B=f,N=p,Y=A,h>=0?(x=l,S=c,C=d,F=u,L=g,E=_,H=m,z=M):(x=c,S=l,C=u,F=d,L=_,E=g,H=M,z=m)),P===0)return null;let X=x/P,J=S/P,dt=1/P,yt=C-X*B,Wt=F-J*B,K=L-X*N,ft=E-J*N,Mt=H-X*Y,Ct=z-J*Y,pt=Mt*ft-Ct*K,Bt=yt*Ct-Wt*Mt,$=K*Wt-ft*yt;if(s){if(pt<0||Bt<0||$<0)return null}else if((pt<0||Bt<0||$<0)&&(pt>0||Bt>0||$>0))return null;let it=pt+Bt+$;if(it===0)return null;let St=dt*(pt*B+Bt*N+$*Y);return(it>0?St<0:St>0)?null:this.at(St/it,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ri=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Tn,this.combine=Ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Jh=new ge,$i=new Rs,na=new Gn,Kh=new O,ia=new O,sa=new O,ra=new O,jh=new O,Qh=new O,tu=new O,aa=new Vt,oa=new Vt,la=new Vt,kl=new se,ca=new se,eu=new O,ha=new O,jt=class extends An{constructor(t=new Ee,e=new Ri){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){ca.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(kl.fromBufferAttribute(a[c],e),o?ca.addScaledVector(kl,d):ca.addScaledVector(kl.sub(n),d))}n.add(ca)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(na.containsPoint($i.origin)===!1&&($i.intersectSphere(na,Kh)===null||$i.origin.distanceToSquared(Kh)>(t.far-t.near)**2))&&(Jh.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Jh),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,R=A;w<R;w+=3){let b=o.getX(w),x=o.getX(w+1),S=o.getX(w+2);s=ua(this,m,t,n,c,h,d,b,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=o.getX(p),A=o.getX(p+1),w=o.getX(p+2);s=ua(this,a,t,n,c,h,d,M,A,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let w=M,R=A;w<R;w+=3){let b=w,x=w+1,S=w+2;s=ua(this,m,t,n,c,h,d,b,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let M=p,A=p+1,w=p+2;s=ua(this,a,t,n,c,h,d,M,A,w),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Cp(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===pn,o),l===null)return null;ha.copy(o),ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ha);return c<e.near||c>e.far?null:{distance:c,point:ha.clone(),object:i}}function ua(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ia),i.getVertexAttribute("position",l,sa),i.getVertexAttribute("position",c,ra);let h=Cp(i,t,e,n,ia,sa,ra,eu);if(h){let d=new O;ar.getBarycoord(eu,ia,sa,ra,d),s&&(i.getVertexAttribute("uv",o,aa),i.getVertexAttribute("uv",l,oa),i.getVertexAttribute("uv",c,la),h.uv=new Vt().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),r&&(i.getVertexAttribute("uv1",o,aa),i.getVertexAttribute("uv1",l,oa),i.getVertexAttribute("uv1",c,la),h.uv1=new Vt().addScaledVector(aa,d.x).addScaledVector(oa,d.y).addScaledVector(la,d.z)),a&&(i.getVertexAttribute("normal",o,jh),i.getVertexAttribute("normal",l,Qh),i.getVertexAttribute("normal",c,tu),h.normal=new O().addScaledVector(jh,d.x).addScaledVector(Qh,d.y).addScaledVector(tu,d.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new O,materialIndex:0};ar.getNormal(ia,sa,ra,u.normal),h.face=u,h.barycoord=d}return h}var Cs=class extends Oe{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,h=_e,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ji=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new Gn,Ip=new Vt(.5,.5),da=new O,Ki=class{constructor(t=new En,e=new En,n=new En,s=new En,r=new En,a=new En){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],A=r[13],w=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,m-g,R-M).normalize(),s[1].setComponents(c+a,f+h,m+g,R+M).normalize(),s[2].setComponents(c+o,f+d,m+_,R+A).normalize(),s[3].setComponents(c-o,f-d,m-_,R-A).normalize(),n)s[4].setComponents(l,u,p,w).normalize(),s[5].setComponents(c-l,f-u,m-p,R-w).normalize();else if(s[4].setComponents(c-l,f-u,m-p,R-w).normalize(),e===fn)s[5].setComponents(c+l,f+u,m+p,R+w).normalize();else if(e===er)s[5].setComponents(l,u,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=Ip.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(da.x=s.normal.x>0?t.max.x:t.min.x,da.y=s.normal.y>0?t.max.y:t.min.y,da.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(da)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},nu=new ge,Na=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];nu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ki),n[s].setFromProjectionMatrix(nu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ua=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},iu=new ge,Xl=new Rs,fa=new Gn,pa=new O,Is=class extends An{constructor(t=new Ee,e=new Ua){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fa.copy(n.boundingSphere),fa.applyMatrix4(s),fa.radius+=r,t.ray.intersectsSphere(fa)===!1)return;iu.copy(s).invert(),Xl.copy(t.ray).applyMatrix4(iu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,_=f;g<_;g++){let p=c.getX(g);pa.fromBufferAttribute(d,p),su(pa,p,l,s,t,e,this)}}else{let u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,_=f;g<_;g++)pa.fromBufferAttribute(d,g),su(pa,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function su(i,t,e,n,s,r,a){let o=Xl.distanceSqToPoint(i);if(o<e){let l=new O;Xl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var cr=class extends Oe{constructor(t=[],e=ci,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ji=class extends Oe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Oe{constructor(t,e,n=In,s,r,a,o=_e,l=_e,c,h=kn,d=1){if(h!==kn&&h!==qn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:d};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},hr=class extends oi{constructor(t,e=In,n=ci,s,r,a=_e,o=_e,l,c=kn){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ur=class extends Oe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},li=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(h,3)),this.setAttribute("uv",new ye(d,2));function g(_,p,m,M,A,w,R,b,x,S,P){let C=w/x,F=R/S,B=w/2,L=R/2,E=b/2,N=x+1,H=S+1,z=0,Y=0,X=new O;for(let J=0;J<H;J++){let dt=J*F-L;for(let yt=0;yt<N;yt++){let Wt=yt*C-B;X[_]=Wt*M,X[p]=dt*A,X[m]=E,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[m]=b>0?1:-1,h.push(X.x,X.y,X.z),d.push(yt/x),d.push(1-J/S),z+=1}}for(let J=0;J<S;J++)for(let dt=0;dt<x;dt++){let yt=u+dt+N*J,Wt=u+dt+N*(J+1),K=u+(dt+1)+N*(J+1),ft=u+(dt+1)+N*J;l.push(yt,Wt,ft),l.push(Wt,K,ft),Y+=6}o.addGroup(f,Y,P),f+=Y,u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var dr=class i extends Ee{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new O,h=new Vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ye(a,3)),this.setAttribute("normal",new ye(o,3)),this.setAttribute("uv",new ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ci=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],u=[],f=[],g=0,_=[],p=n/2,m=0;M(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new ye(d,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(f,2));function M(){let w=new O,R=new O,b=0,x=(e-t)/n;for(let S=0;S<=r;S++){let P=[],C=S/r,F=C*(e-t)+t;for(let B=0;B<=s;B++){let L=B/s,E=L*l+o,N=Math.sin(E),H=Math.cos(E);R.x=F*N,R.y=-C*n+p,R.z=F*H,d.push(R.x,R.y,R.z),w.set(N,x,H).normalize(),u.push(w.x,w.y,w.z),f.push(L,1-C),P.push(g++)}_.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let C=_[P][S],F=_[P+1][S],B=_[P+1][S+1],L=_[P][S+1];(t>0||P!==0)&&(h.push(C,F,L),b+=3),(e>0||P!==r-1)&&(h.push(F,B,L),b+=3)}c.addGroup(m,b,0),m+=b}function A(w){let R=g,b=new Vt,x=new O,S=0,P=w===!0?t:e,C=w===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*C,0),u.push(0,C,0),f.push(.5,.5),g++;let F=g;for(let B=0;B<=s;B++){let E=B/s*l+o,N=Math.cos(E),H=Math.sin(E);x.x=P*H,x.y=p*C,x.z=P*N,d.push(x.x,x.y,x.z),u.push(0,C,0),b.x=N*.5+.5,b.y=H*.5*C+.5,f.push(b.x,b.y),g++}for(let B=0;B<s;B++){let L=R+B,E=F+B;w===!0?h.push(E,E+1,L):h.push(E+1,E,L),S+=3}c.addGroup(m,S,w===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ge=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let M=m*u-a;for(let A=0;A<c;A++){let w=A*d-r;g.push(w,-M,0),_.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let A=M+c*m,w=M+c*(m+1),R=M+1+c*(m+1),b=M+1+c*m;f.push(A,w,b),f.push(w,R,b)}this.setIndex(f),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function is(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ru(s))s.isRenderTargetTexture?(Ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ru(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function We(i){let t={};for(let e=0;e<i.length;e++){let n=is(i[e]);for(let s in n)t[s]=n[s]}return t}function ru(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Pp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var Zu={clone:is,merge:We},Lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,de=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Lp,this.fragmentShader=Dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=Pp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new se().fromArray(s.value);break;case"m3":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fa=class extends de{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Oa=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ma(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},za=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hl,endingEnd:Hl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gl:r=t,o=2*e-n;break;case Wl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gl:a=t,l=2*n-e;break;case Wl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,M=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,A=(-1-f)*p+(1.5+f)*_+.5*g,w=f*p-f*_;for(let R=0;R!==o;++R)r[R]=m*a[h+R]+M*a[c+R]+A*a[l+R]+w*a[d+R];return r}},ka=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Va=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ha=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let g=(n-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*u+g*2,M=d[m],A=d[m+1],w=t*u+g*2,R=h[w],b=h[w+1],x=Up(n,e,M,R,s);r[g]=Ju(x,_,A,b,p)}return r}};function Ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Np(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Up(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Np(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var sn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ma(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ha(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qs:e=this.InterpolantFactoryMethodDiscrete;break;case Ca:e=this.InterpolantFactoryMethodLinear;break;case va:e=this.InterpolantFactoryMethodSmooth;break;case Vl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ft("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qs;case this.InterpolantFactoryMethodLinear:return Ca;case this.InterpolantFactoryMethodSmooth:return va;case this.InterpolantFactoryMethodBezier:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ma(this.settings)&&(au(this.settings.inTangents,t),au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ma(this.settings)&&(ou(this.settings.inTangents,t),ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Lt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Lt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Lt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Lt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&hp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Lt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,u=d-n,f=d+n;for(let g=0;g!==n;++g){let _=e[d+g];if(_!==e[u+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ma(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Ca;var Pi=class extends sn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Qs;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Ga.prototype.ValueTypeName="color";var Wa=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};Wa.prototype.ValueTypeName="number";var Xa=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Je.slerpFlat(r,0,a,c-o,a,c,l);return r}},fr=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xa(this.times,this.values,this.getValueSize(),t)}};fr.prototype.ValueTypeName="quaternion";fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends sn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Qs;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends sn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="vector";var Ya=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ku=new Ya,$a=class{constructor(t){this.manager=t!==void 0?t:Ku,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$a.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=new O,xa=new Je,On=new O,pr=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ga,xa,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,On.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ga,xa,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ga,xa,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},wi=new O,lu=new Vt,cu=new Vt,Ze=class extends pr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ia*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_l*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ia*2*Math.atan(Math.tan(_l*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,lu,cu),e.subVectors(cu,lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_l*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Za=class extends pr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ps=class extends Ee{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ys=-90,Ms=1,Ls=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ze(ys,Ms,t,e);s.layers=this.layers,this.add(s);let r=new Ze(ys,Ms,t,e);r.layers=this.layers,this.add(r);let a=new Ze(ys,Ms,t,e);a.layers=this.layers,this.add(a);let o=new Ze(ys,Ms,t,e);o.layers=this.layers,this.add(o);let l=new Ze(ys,Ms,t,e);l.layers=this.layers,this.add(l);let c=new Ze(ys,Ms,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ja=class extends Ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sc="\\[\\]\\.:\\/",Fp=new RegExp("["+Sc+"]","g"),bc="[^"+Sc+"]",Op="[^"+Sc.replace("\\.","")+"]",Bp=/((?:WC+[\/:])*)/.source.replace("WC",bc),zp=/(WCOD+)?/.source.replace("WCOD",Op),kp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Vp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Hp=new RegExp("^"+Bp+zp+kp+Vp+"$"),Gp=["material","materials","bones","map"],_a=["__proto__","constructor","prototype"],ql=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Fp,"")}static parseTrackName(t){let e=Hp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Gp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(_a.includes(n)||_a.includes(e.objectIndex)||_a.includes(s)||_a.includes(r)){Lt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Lt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Lt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Lt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Lt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Lt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Lt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Lt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Lt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Lt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=ql;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T1=new Float32Array(1);var hu=new ge,mr=class{constructor(t,e,n=0,s=1/0){this.ray=new Rs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ts,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Lt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(t,e=!0,n=[]){return Yl(t,this,n,e),n.sort(uu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yl(t[s],this,n,e);return n.sort(uu),n}};function uu(i,t){return i.distance-t.distance}function Yl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yl(r[a],t,e,!0)}}var gr=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Cc=class Cc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Cc.prototype.isMatrix2=!0;var $l=Cc;function wc(i,t,e,n){let s=Wp(n);switch(e){case dc:return i*t;case pc:return i*t/s.components*s.byteLength;case so:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case ro:return i*t*2/s.components*s.byteLength;case fc:return i*t*3/s.components*s.byteLength;case Ln:return i*t*4/s.components*s.byteLength;case ao:return i*t*4/s.components*s.byteLength;case Sr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:case ho:return Math.max(i,16)*Math.max(t,8)/4;case oo:case co:return Math.max(i,8)*Math.max(t,8)/2;case uo:case fo:case mo:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case Tr:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case So:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Eo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case To:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Io:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lo:case Do:case No:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uo:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ar:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Wp(i){switch(i){case rn:case lc:return{byteLength:1,components:1};case Us:case cc:case Pn:return{byteLength:2,components:1};case no:case io:return{byteLength:2,components:4};case In:case eo:case mn:return{byteLength:4,components:1};case hc:case uc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function vd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qp(i){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,d),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let d=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,d);else{u.sort(s);let f=0;for(let g=1;g<u.length;g++){let _=u[f],p=u[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,u[f]=p)}u.length=f+1;for(let g=0,_=u.length;g<_;g++){let p=u[g];i.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Yp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$p=`#ifdef USE_ALPHAHASH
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
#endif`,Zp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Jp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Kp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qp=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,f0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,S0="gl_FragColor = linearToOutputTexel( gl_FragColor );",b0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,w0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,I0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,L0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,D0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,O0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B0=`#ifdef USE_ANISOTROPY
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
#endif`,z0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G0=`PhysicalMaterial material;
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
#endif`,W0=`uniform sampler2D dfgLUT;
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
}`,X0=`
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,J0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,K0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,em=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nm=`#if defined( USE_POINTS_UV )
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
#endif`,im=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,am=`#if defined( USE_MORPHCOLORS )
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
#endif`,om=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lm=`#ifdef USE_MORPHTARGETS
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
#endif`,cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,um=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mm=`#ifdef USE_NORMALMAP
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
#endif`,gm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_m=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,vm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ym=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Em=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Am=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Im=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pm=`float getShadowMask() {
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
}`,Lm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Dm=`#ifdef USE_SKINNING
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
#endif`,Nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Um=`#ifdef USE_SKINNING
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
#endif`,Fm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,km=`#ifdef USE_TRANSMISSION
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
#endif`,Vm=`#ifdef USE_TRANSMISSION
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
#endif`,Hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ym=`uniform sampler2D t2D;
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zm=`uniform float backgroundBlurriness;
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
}`,Jm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jm=`#include <common>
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
}`,Qm=`#if DEPTH_PACKING == 3200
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
}`,t2=`#define DISTANCE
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
}`,e2=`#define DISTANCE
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
}`,n2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s2=`uniform float scale;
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
}`,r2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,o2=`uniform vec3 diffuse;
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
}`,l2=`#define LAMBERT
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
}`,c2=`#define LAMBERT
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
}`,h2=`#define MATCAP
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
}`,u2=`#define MATCAP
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
}`,d2=`#define NORMAL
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
}`,f2=`#define NORMAL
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
}`,p2=`#define PHONG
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
}`,m2=`#define PHONG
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
}`,g2=`#define STANDARD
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
}`,x2=`#define STANDARD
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
}`,_2=`#define TOON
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
}`,v2=`#define TOON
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
}`,y2=`uniform float size;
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
}`,M2=`uniform vec3 diffuse;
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
}`,S2=`#include <common>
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
}`,b2=`uniform vec3 color;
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
}`,w2=`uniform float rotation;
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
}`,E2=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Yp,alphahash_pars_fragment:$p,alphamap_fragment:Zp,alphamap_pars_fragment:Jp,alphatest_fragment:Kp,alphatest_pars_fragment:jp,aomap_fragment:Qp,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:v0,emissivemap_fragment:y0,emissivemap_pars_fragment:M0,colorspace_fragment:S0,colorspace_pars_fragment:b0,envmap_fragment:w0,envmap_common_pars_fragment:E0,envmap_pars_fragment:T0,envmap_pars_vertex:A0,envmap_physical_pars_fragment:B0,envmap_vertex:R0,fog_vertex:C0,fog_pars_vertex:I0,fog_fragment:P0,fog_pars_fragment:L0,gradientmap_pars_fragment:D0,lightmap_pars_fragment:N0,lights_lambert_fragment:U0,lights_lambert_pars_fragment:F0,lights_pars_begin:O0,lights_toon_fragment:z0,lights_toon_pars_fragment:k0,lights_phong_fragment:V0,lights_phong_pars_fragment:H0,lights_physical_fragment:G0,lights_physical_pars_fragment:W0,lights_fragment_begin:X0,lights_fragment_maps:q0,lights_fragment_end:Y0,lightprobes_pars_fragment:$0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:J0,logdepthbuf_pars_vertex:K0,logdepthbuf_vertex:j0,map_fragment:Q0,map_pars_fragment:tm,map_particle_fragment:em,map_particle_pars_fragment:nm,metalnessmap_fragment:im,metalnessmap_pars_fragment:sm,morphinstance_vertex:rm,morphcolor_vertex:am,morphnormal_vertex:om,morphtarget_pars_vertex:lm,morphtarget_vertex:cm,normal_fragment_begin:hm,normal_fragment_maps:um,normal_pars_fragment:dm,normal_pars_vertex:fm,normal_vertex:pm,normalmap_pars_fragment:mm,clearcoat_normal_fragment_begin:gm,clearcoat_normal_fragment_maps:xm,clearcoat_pars_fragment:_m,iridescence_pars_fragment:vm,opaque_fragment:ym,packing:Mm,premultiplied_alpha_fragment:Sm,project_vertex:bm,dithering_fragment:wm,dithering_pars_fragment:Em,roughnessmap_fragment:Tm,roughnessmap_pars_fragment:Am,shadowmap_pars_fragment:Rm,shadowmap_pars_vertex:Cm,shadowmap_vertex:Im,shadowmask_pars_fragment:Pm,skinbase_vertex:Lm,skinning_pars_vertex:Dm,skinning_vertex:Nm,skinnormal_vertex:Um,specularmap_fragment:Fm,specularmap_pars_fragment:Om,tonemapping_fragment:Bm,tonemapping_pars_fragment:zm,transmission_fragment:km,transmission_pars_fragment:Vm,uv_pars_fragment:Hm,uv_pars_vertex:Gm,uv_vertex:Wm,worldpos_vertex:Xm,background_vert:qm,background_frag:Ym,backgroundCube_vert:$m,backgroundCube_frag:Zm,cube_vert:Jm,cube_frag:Km,depth_vert:jm,depth_frag:Qm,distance_vert:t2,distance_frag:e2,equirect_vert:n2,equirect_frag:i2,linedashed_vert:s2,linedashed_frag:r2,meshbasic_vert:a2,meshbasic_frag:o2,meshlambert_vert:l2,meshlambert_frag:c2,meshmatcap_vert:h2,meshmatcap_frag:u2,meshnormal_vert:d2,meshnormal_frag:f2,meshphong_vert:p2,meshphong_frag:m2,meshphysical_vert:g2,meshphysical_frag:x2,meshtoon_vert:_2,meshtoon_frag:v2,points_vert:y2,points_frag:M2,shadow_vert:S2,shadow_frag:b2,sprite_vert:w2,sprite_frag:E2},Ir=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new cr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new li(5,5,5),r=new de({name:"CubemapFromEquirect",uniforms:is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Qi});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Fe),new Ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ho=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ls(1,10,null),this._boxMesh=new jt(new li(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===ci||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Go(i,t,e){return new Ir(i,{minFilter:Cn,generateMipmaps:t,type:Pn,colorSpace:Vn,depthBuffer:e})}function Os(i,t,e){return new de({name:i,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:Ke,blending:Qi,depthTest:!1,depthWrite:!1})}function ju(i){return Os(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qu(i){return Os(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T2=256,td=256,A2=512,Lc=class{constructor(t){this._cubeMapGenerator=new Ho(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Bo(6/r),16),T2),o=Math.min(2*a,td),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Go(a,!1,!1),n.texture.minFilter=Fe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=R2());let u=this._blurMaterial.uniforms;return u.envMap.value=d.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(d.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ci||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bo(s),td),A2);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Go(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function R2(){return Os("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},$n={basic:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:We([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:We([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:We([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:We([xt.points,xt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:We([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:We([xt.common,xt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:We([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:We([xt.sprite,xt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:We([xt.common,xt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:We([xt.lights,xt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};$n.physical={uniforms:We([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var ko={r:0,b:0,g:0},C2=new ge,yd=new zt;yd.set(-1,0,0,0,1,0,0,0,1);function I2(i,t,e,n,s,r){let a=new Yt(0),o=s===!0?0:1,l,c,h=null,d=0,u=null,f=new WeakMap,g=null;function _(R){let b=R.isScene===!0?R.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ci||x===Di||x===yr||x===Mr)&&R.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(R):b=t.get(b)}return b}function p(R){let b=R.background,x=f.get(R);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(R,x));let S=R.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;g===null&&(g=new Lc(i)),x.renderTarget=g.fromTexture(b,S,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function m(R){let b=!1,x=_(R);x===null?A(a,o):x&&x.isColor&&(A(x,1),b=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(R,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new jt(new li(1,1,1),new de({name:"BackgroundCubeMaterial",uniforms:is($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C2.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(yd),c.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,(h!==x||d!==x.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new jt(new Ge(2,2),new de({name:"BackgroundMaterial",uniforms:is($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(x.colorSpace)!==ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function A(R,b){R.getRGB(ko,Mc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(R,b=1){a.set(R),o=b,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,A(a,o)},render:m,addToRenderList:M,dispose:w}}function P2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(F,B,L,E,N){let H=!1,z=d(F,E,L,B);r!==z&&(r=z,c(r.object)),H=f(F,E,L,N),H&&g(F,E,L,N),N!==null&&t.update(N,i.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,w(F,B,L,E),N!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(N).buffer))}function l(){return i.createVertexArray()}function c(F){return i.bindVertexArray(F)}function h(F){return i.deleteVertexArray(F)}function d(F,B,L,E){let N=E.wireframe===!0,H=n[B.id];H===void 0&&(H={},n[B.id]=H);let z=F.isInstancedMesh===!0?F.id:0,Y=H[z];Y===void 0&&(Y={},H[z]=Y);let X=Y[L.id];X===void 0&&(X={},Y[L.id]=X);let J=X[N];return J===void 0&&(J=u(l()),X[N]=J),J}function u(F){let B=[],L=[],E=[];for(let N=0;N<e;N++)B[N]=0,L[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:L,attributeDivisors:E,object:F,attributes:{},index:null}}function f(F,B,L,E){let N=r.attributes,H=B.attributes,z=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let dt=N[X],yt=H[X];if(yt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(yt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(yt=F.instanceColor)),dt===void 0||dt.attribute!==yt||yt&&dt.data!==yt.data)return!0;z++}return r.attributesNum!==z||r.index!==E}function g(F,B,L,E){let N={},H=B.attributes,z=0,Y=L.getAttributes();for(let X in Y)if(Y[X].location>=0){let dt=H[X];dt===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(dt=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(dt=F.instanceColor));let yt={};yt.attribute=dt,dt&&dt.data&&(yt.data=dt.data),N[X]=yt,z++}r.attributes=N,r.attributesNum=z,r.index=E}function _(){let F=r.newAttributes;for(let B=0,L=F.length;B<L;B++)F[B]=0}function p(F){m(F,0)}function m(F,B){let L=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;L[F]=1,E[F]===0&&(i.enableVertexAttribArray(F),E[F]=1),N[F]!==B&&(i.vertexAttribDivisor(F,B),N[F]=B)}function M(){let F=r.newAttributes,B=r.enabledAttributes;for(let L=0,E=B.length;L<E;L++)B[L]!==F[L]&&(i.disableVertexAttribArray(L),B[L]=0)}function A(F,B,L,E,N,H,z){z===!0?i.vertexAttribIPointer(F,B,L,N,H):i.vertexAttribPointer(F,B,L,E,N,H)}function w(F,B,L,E){_();let N=E.attributes,H=L.getAttributes(),z=B.defaultAttributeValues;for(let Y in H){let X=H[Y];if(X.location>=0){let J=N[Y];if(J===void 0&&(Y==="instanceMatrix"&&F.instanceMatrix&&(J=F.instanceMatrix),Y==="instanceColor"&&F.instanceColor&&(J=F.instanceColor)),J!==void 0){let dt=J.normalized,yt=J.itemSize,Wt=t.get(J);if(Wt===void 0)continue;let K=Wt.buffer,ft=Wt.type,Mt=Wt.bytesPerElement,Ct=ft===i.INT||ft===i.UNSIGNED_INT||J.gpuType===eo;if(J.isInterleavedBufferAttribute){let pt=J.data,Bt=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,$=J.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let it=0;it<X.locationSize;it++)m(X.location+it,pt.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let it=0;it<X.locationSize;it++)p(X.location+it);i.bindBuffer(i.ARRAY_BUFFER,K);for(let it=0;it<X.locationSize;it++)A(X.location+it,yt/X.locationSize,ft,dt,Bt*Mt,($+yt/X.locationSize*it)*Mt,Ct)}else{if(J.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)m(X.location+pt,J.meshPerAttribute);F.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let pt=0;pt<X.locationSize;pt++)p(X.location+pt);i.bindBuffer(i.ARRAY_BUFFER,K);for(let pt=0;pt<X.locationSize;pt++)A(X.location+pt,yt/X.locationSize,ft,dt,yt*Mt,yt/X.locationSize*pt*Mt,Ct)}}else if(z!==void 0){let dt=z[Y];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(X.location,dt);break;case 3:i.vertexAttrib3fv(X.location,dt);break;case 4:i.vertexAttrib4fv(X.location,dt);break;default:i.vertexAttrib1fv(X.location,dt)}}}}M()}function R(){P();for(let F in n){let B=n[F];for(let L in B){let E=B[L];for(let N in E){let H=E[N];for(let z in H)h(H[z].object),delete H[z];delete E[N]}}delete n[F]}}function b(F){if(n[F.id]===void 0)return;let B=n[F.id];for(let L in B){let E=B[L];for(let N in E){let H=E[N];for(let z in H)h(H[z].object),delete H[z];delete E[N]}}delete n[F.id]}function x(F){for(let B in n){let L=n[B];for(let E in L){let N=L[E];if(N[F.id]===void 0)continue;let H=N[F.id];for(let z in H)h(H[z].object),delete H[z];delete N[F.id]}}}function S(F){for(let B in n){let L=n[B],E=F.isInstancedMesh===!0?F.id:0,N=L[E];if(N!==void 0){for(let H in N){let z=N[H];for(let Y in z)h(z[Y].object),delete z[Y];delete N[H]}delete L[E],Object.keys(L).length===0&&delete n[B]}}}function P(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function L2(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function D2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ln&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let S=x===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==rn&&x!==mn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Ft("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:A,maxFragmentUniforms:w,maxSamples:R,samples:b}}function N2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new En,o=new zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||n!==0||s;return s=u,n=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let g=d.clippingPlanes,_=d.clipIntersection,p=d.clipShadows,m=i.get(d);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,A=M*4,w=m.clippingState||null;l.value=w,w=h(g,u,A,f);for(let R=0;R!==A;++R)w[R]=e[R];m.clippingState=w,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,f,g){let _=d!==null?d.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,w=f;A!==_;++A,w+=4)a.copy(d[A]).applyMatrix4(M,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ed=256,U2=3,F2=20,Md=256,Sd=16,O2=3,B2=new O,z2=new Yt,Wo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ho(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=B2}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(z2));let p=new Ls(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,Bo(t))}_fromTexture(t,e){t.mapping===ci||t.mapping===Di?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Go(t,!1,!1),n=Math.log2(t)-U2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Go(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=k2(),this._integrationMaterial=V2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-O2)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Md*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=H2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function k2(){return Os("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Md}u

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
	`)}function V2(){return Os("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sd}},`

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
	`)}function H2(){return Os("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F2}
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
	`)}function G2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===yr||f===Mr)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new Ir(g.height);return _.fromEquirectangularTexture(i,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,g=f===yr||f===Mr,_=f===ci||f===Di;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new Wo(i)),p=g?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Wo(i)),p=g?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===yr?u.mapping=ci:f===Mr&&(u.mapping=Di),u}function l(u){let f=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&f++;return f===g}function c(u){let f=u.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function W2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function X2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],i.ARRAY_BUFFER)}function d(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=_!==null?_.count:p.count-1,A=p.count>=65535?lr:or,w=new A(Math.ceil(M/3)*6,1),R=w.array;if(_!==null){let x=_.array;m=_.version;for(let S=0,P=0;S<M;S+=3){let C=x[S+0],F=x[S+1],B=x[S+2];R[P++]=C,R[P++]=F,R[P++]=F,R[P++]=B,R[P++]=B,R[P++]=C}}else{m=p.version;for(let x=0,S=0;x<M;x+=3){let P=x+0,C=x+1,F=x+2;R[S++]=P,R[S++]=C,R[S++]=C,R[S++]=F,R[S++]=F,R[S++]=P}}w.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,w)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&d(g)}else d(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function q2(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){i.drawElements(n,u,r,d*a),e.update(u,n,1)}function c(d,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,d*a,f),e.update(u,n,f))}function h(d,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,f);let _=0;for(let p=0;p<f;p++)_+=u[p];e.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Y2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Lt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $2(i,t,e){let n=new WeakMap,s=new se;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==d){let P=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],A=0;f===!0&&(A=1),g===!0&&(A=2),_===!0&&(A=3);let w=o.attributes.position.count*A,R=1;w>t.maxTextureSize&&(R=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*R*4*d),x=new sr(b,w,R,d);x.type=mn,x.needsUpdate=!0;let S=A*4;for(let C=0;C<d;C++){let F=p[C],B=m[C],L=M[C],E=w*R*4*C;for(let N=0;N<F.count;N++){let H=N*S;f===!0&&(s.fromBufferAttribute(F,N),b[E+H+0]=s.x,b[E+H+1]=s.y,b[E+H+2]=s.z,b[E+H+3]=0),g===!0&&(s.fromBufferAttribute(B,N),b[E+H+4]=s.x,b[E+H+5]=s.y,b[E+H+6]=s.z,b[E+H+7]=0),_===!0&&(s.fromBufferAttribute(L,N),b[E+H+8]=s.x,b[E+H+9]=s.y,b[E+H+10]=s.z,b[E+H+11]=L.itemSize===4?s.w:1)}}u={count:d,texture:x,size:new Vt(w,R)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Z2(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,d=c.geometry,u=t.get(c,d);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var J2={[tc]:"LINEAR_TONE_MAPPING",[ec]:"REINHARD_TONE_MAPPING",[nc]:"CINEON_TONE_MAPPING",[ic]:"ACES_FILMIC_TONE_MAPPING",[vr]:"AGX_TONE_MAPPING",[rc]:"NEUTRAL_TONE_MAPPING",[sc]:"CUSTOM_TONE_MAPPING"};function K2(i,t,e,n,s,r){let a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ee;h.setAttribute("position",new ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ye([0,2,0,0,2,0],2));let d=new Fa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new jt(h,d),f=new Za(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,M=null,A=[],w=!1,R=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let S=0;S<A.length;S++){let P=A[S];P.setSize&&P.setSize(b,x)}},this.setEffects=function(b){A=b,w=A.length>0&&A[0].isRenderPass===!0;let x=a.width,S=a.height;A.length>0&&o===null&&(o=new nn(x,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(x,S,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&A.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new oi(x,S),r===!0&&(c.format=qn,c.type=es)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<A.length;C++){let F=A[C];F.setSize&&F.setSize(x,S),P&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Xn&&A.length===0)return!1;if(M=x,x!==null){let S=x.width,P=x.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return w===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Xn,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),S=(x-R)/1e3;R=x;let P=a,C=o;for(let F=0;F<A.length;F++){let B=A[F];B.enabled!==!1&&(B.render(b,C,P,S),B.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,d.defines={},Kt.getTransfer(g)===ie&&(d.defines.SRGB_TRANSFER="");let F=J2[_];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(M),b.render(u,f),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var bd=new Oe,wd=new oi(1,1),Ed=new hr(1),Td=new sr,Ad=new Da,Rd=new cr,nd=[],id=[],sd=new Float32Array(16),rd=new Float32Array(9),ad=new Float32Array(4);function Bs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=nd[s];if(r===void 0&&(r=new Float32Array(s),nd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function qo(i,t){let e=id[t];e===void 0&&(e=new Int32Array(t),id[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Le(e,t)}}function t3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Le(e,t)}}function e3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Le(e,t)}}function n3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;ad.set(n),i.uniformMatrix2fv(this.addr,!1,ad),Le(e,n)}}function i3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;rd.set(n),i.uniformMatrix3fv(this.addr,!1,rd),Le(e,n)}}function s3(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;sd.set(n),i.uniformMatrix4fv(this.addr,!1,sd),Le(e,n)}}function r3(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function a3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Le(e,t)}}function o3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Le(e,t)}}function l3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Le(e,t)}}function c3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Le(e,t)}}function u3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Le(e,t)}}function d3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Le(e,t)}}function Yo(i){return i.version===0&&(i.compareFunction=_c,i.needsUpdate=!0),i}function f3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yo(wd):r=bd,e.setTexture2D(t||r,s)}function p3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ad,s)}function m3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yo(Ed):r=Rd,e.setTextureCube(t||r,s)}function g3(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function x3(i){switch(i){case 5126:return j2;case 35664:return Q2;case 35665:return t3;case 35666:return e3;case 35674:return n3;case 35675:return i3;case 35676:return s3;case 5124:case 35670:return r3;case 35667:case 35671:return a3;case 35668:case 35672:return o3;case 35669:case 35673:return l3;case 5125:return c3;case 36294:return h3;case 36295:return u3;case 36296:return d3;case 35678:case 36198:case 36298:case 36306:case 35682:return f3;case 35679:case 36299:case 36307:return p3;case 35680:case 36300:case 36308:case 36293:return m3;case 36289:case 36303:case 36311:case 36292:return g3}}function _3(i,t){i.uniform1fv(this.addr,t)}function v3(i,t){let e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function y3(i,t){let e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function M3(i,t){let e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function S3(i,t){let e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b3(i,t){let e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function w3(i,t){let e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E3(i,t){i.uniform1iv(this.addr,t)}function T3(i,t){i.uniform2iv(this.addr,t)}function A3(i,t){i.uniform3iv(this.addr,t)}function R3(i,t){i.uniform4iv(this.addr,t)}function C3(i,t){i.uniform1uiv(this.addr,t)}function I3(i,t){i.uniform2uiv(this.addr,t)}function P3(i,t){i.uniform3uiv(this.addr,t)}function L3(i,t){i.uniform4uiv(this.addr,t)}function D3(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Yo(wd):a=bd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N3(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ad,r[a])}function U3(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Yo(Ed):a=Rd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function F3(i,t,e){let n=this.cache,s=t.length,r=qo(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function O3(i){switch(i){case 5126:return _3;case 35664:return v3;case 35665:return y3;case 35666:return M3;case 35674:return S3;case 35675:return b3;case 35676:return w3;case 5124:case 35670:return E3;case 35667:case 35671:return T3;case 35668:case 35672:return A3;case 35669:case 35673:return R3;case 5125:return C3;case 36294:return I3;case 36295:return P3;case 36296:return L3;case 35678:case 36198:case 36298:case 36306:case 35682:return D3;case 35679:case 36299:case 36307:return N3;case 35680:case 36300:case 36308:case 36293:return U3;case 36289:case 36303:case 36311:case 36292:return F3}}var Dc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=x3(e.type)}},Nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=O3(e.type)}},Uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Ic=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function B3(i,t,e){let n=i.name,s=n.length;for(Ic.lastIndex=0;;){let r=Ic.exec(n),a=Ic.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){od(e,c===void 0?new Dc(o,i,t):new Nc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new Uc(o),od(e,d)),e=d}}}var Fs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);B3(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ld(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var z3=37297,k3=0;function V3(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var cd=new zt;function H3(i){Kt._getMatrix(cd,Kt.workingColorSpace,i);let t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(i)){case tr:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return Ft("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+V3(i.getShaderSource(t),o)}else return r}function G3(i,t){let e=H3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var W3={[tc]:"Linear",[ec]:"Reinhard",[nc]:"Cineon",[ic]:"ACESFilmic",[vr]:"AgX",[rc]:"Neutral",[sc]:"Custom"};function X3(i,t){let e=W3[t];return e===void 0?(Ft("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Vo=new O;function q3(){Kt.getLuminanceCoefficients(Vo);let i=Vo.x.toFixed(4),t=Vo.y.toFixed(4),e=Vo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function $3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Cr(i){return i!==""}function ud(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var J3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(J3,K3)}function K3(i,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fc(e)}var j3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fd(i){return i.replace(j3,Q3)}function Q3(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function pd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tg={[xr]:"SHADOWMAP_TYPE_PCF",[Ds]:"SHADOWMAP_TYPE_VSM"};function eg(i){return tg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ng={[Di]:"ENVMAP_MODE_REFRACTION"};function ig(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ng[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sg={[Ql]:"ENVMAP_BLENDING_MULTIPLY",[Pu]:"ENVMAP_BLENDING_MIX",[Lu]:"ENVMAP_BLENDING_ADD"};function rg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sg[i.combine]||"ENVMAP_BLENDING_NONE"}function ag(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=eg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=ig(e),d=rg(e),u=Y3(e),f=$3(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Cr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(_=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[pd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Xn?"#define TONE_MAPPING":"",e.toneMapping!==Xn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Xn?X3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,G3("linearToOutputTexel",e.outputColorSpace),q3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Fc(a),a=ud(a,e),a=dd(a,e),o=Fc(o),o=ud(o,e),o=dd(o,e),a=fd(a),o=fd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+_+a,A=m+p+o,w=ld(s,s.VERTEX_SHADER,M),R=ld(s,s.FRAGMENT_SHADER,A);s.attachShader(g,w),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(C){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g)||"",B=s.getShaderInfoLog(w)||"",L=s.getShaderInfoLog(R)||"",E=F.trim(),N=B.trim(),H=L.trim(),z=!0,Y=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,R);else{let X=hd(s,w,"vertex"),J=hd(s,R,"fragment");Lt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+E+`
`+X+`
`+J)}else E!==""?Ft("WebGLProgram: Program Info Log:",E):(N===""||H==="")&&(Y=!1);Y&&(C.diagnostics={runnable:z,programLog:E,vertexShader:{log:N,prefix:_},fragmentShader:{log:H,prefix:p}})}s.deleteShader(w),s.deleteShader(R),x=new Fs(s,g),S=Z3(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(g,z3)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k3++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=R,this}var og=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Bc(t),e.set(t,n)),n}},Bc=class{constructor(t){this.id=og++,this.code=t,this.usedTimes=0}};function lg(i){return i===Ni||i===Tr||i===Ar}function cg(i,t,e,n,s,r){let a=new Ts,o=new Oc,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,S,P,C,F,B){let L=C.fog,E=F.geometry,N=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,H=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,z=t.get(x.envMap||N,H),Y=u[x.type],X=n.precision;x.precision!==null&&(X=n.getMaxPrecision(x.precision),X!==x.precision&&Ft("WebGLProgram.getParameters:",x.precision,"not supported, using",X,"instead."));let J=E.morphAttributes.position||E.morphAttributes.normal||E.morphAttributes.color,dt=J!==void 0?J.length:0,yt=0;E.morphAttributes.position!==void 0&&(yt=1),E.morphAttributes.normal!==void 0&&(yt=2),E.morphAttributes.color!==void 0&&(yt=3);let Wt,K,ft,Mt;if(Y){let gt=$n[Y];Wt=gt.vertexShader,K=gt.fragmentShader}else{Wt=x.vertexShader,K=x.fragmentShader;let gt=o.getVertexShaderStage(x),Xt=o.getFragmentShaderStage(x);o.update(x,gt,Xt),ft=gt.id,Mt=Xt.id}let Ct=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),Bt=F.isInstancedMesh===!0,$=F.isBatchedMesh===!0,it=!!x.map,St=!!x.matcap,vt=!!z,Pt=vt&&z.isPMREMTexture===!0,ne=!!x.aoMap,re=!!x.lightMap,Ne=!!x.bumpMap&&x.wireframe===!1,ae=!!x.normalMap,_n=!!x.displacementMap,Ue=!!x.emissiveMap,Qe=!!x.metalnessMap,cn=!!x.roughnessMap,hn=x.anisotropy>0,U=x.clearcoat>0,un=x.diffuseRoughness>0,pe=x.dispersion>0,me=x.retroreflectivity>0,ot=x.iridescence>0,Re=x.sheen>0,Dt=x.transmission>0,kt=hn&&!!x.anisotropyMap,T=U&&!!x.clearcoatMap,v=U&&!!x.clearcoatNormalMap,k=U&&!!x.clearcoatRoughnessMap,tt=un&&!!x.diffuseRoughnessMap,Q=ot&&!!x.iridescenceMap,rt=ot&&!!x.iridescenceThicknessMap,lt=Re&&!!x.sheenColorMap,Z=Re&&!!x.sheenRoughnessMap,j=!!x.specularMap,at=!!x.specularColorMap,bt=!!x.specularIntensityMap,I=Dt&&!!x.transmissionMap,q=Dt&&!!x.thicknessMap,et=!!x.gradientMap,st=!!x.alphaMap,ut=x.alphaTest>0,mt=!!x.alphaHash,Nt=!!x.extensions,nt=Xn;x.toneMapped&&(Ct===null||Ct.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Gt=Pt?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,At={shaderID:Y,shaderType:x.type,shaderName:x.name,vertexShader:Wt,fragmentShader:K,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:Mt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:X,batching:$,batchingColor:$&&F._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&F.instanceColor!==null,instancingMorph:Bt&&F.morphTexture!==null,outputColorSpace:Ct===null?i.outputColorSpace:Ct.isXRRenderTarget===!0?Ct.texture.colorSpace:Kt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:it,matcap:St,envMap:vt,envMapMode:vt&&z.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Gt.length-1:null,envMapSize:Pt?Gt[0].width:null,aoMap:ne,lightMap:re,bumpMap:Ne,normalMap:ae,displacementMap:_n,emissiveMap:Ue,normalMapObjectSpace:ae&&x.normalMapType===Uu,normalMapTangentSpace:ae&&x.normalMapType===mc,packedNormalMap:ae&&x.normalMapType===mc&&lg(x.normalMap.format),metalnessMap:Qe,roughnessMap:cn,anisotropy:hn,anisotropyMap:kt,clearcoat:U,clearcoatMap:T,clearcoatNormalMap:v,clearcoatRoughnessMap:k,diffuseRoughness:un,diffuseRoughnessMap:tt,dispersion:pe,retroreflection:me,iridescence:ot,iridescenceMap:Q,iridescenceThicknessMap:rt,sheen:Re,sheenColorMap:lt,sheenRoughnessMap:Z,specularMap:j,specularColorMap:at,specularIntensityMap:bt,transmission:Dt,transmissionMap:I,thicknessMap:q,gradientMap:et,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:st,alphaTest:ut,alphaHash:mt,combine:x.combine,mapUv:it&&f(x.map.channel),aoMapUv:ne&&f(x.aoMap.channel),lightMapUv:re&&f(x.lightMap.channel),bumpMapUv:Ne&&f(x.bumpMap.channel),normalMapUv:ae&&f(x.normalMap.channel),displacementMapUv:_n&&f(x.displacementMap.channel),emissiveMapUv:Ue&&f(x.emissiveMap.channel),metalnessMapUv:Qe&&f(x.metalnessMap.channel),roughnessMapUv:cn&&f(x.roughnessMap.channel),anisotropyMapUv:kt&&f(x.anisotropyMap.channel),clearcoatMapUv:T&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:lt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&f(x.sheenRoughnessMap.channel),specularMapUv:j&&f(x.specularMap.channel),specularColorMapUv:at&&f(x.specularColorMap.channel),specularIntensityMapUv:bt&&f(x.specularIntensityMap.channel),transmissionMapUv:I&&f(x.transmissionMap.channel),thicknessMapUv:q&&f(x.thicknessMap.channel),alphaMapUv:st&&f(x.alphaMap.channel),vertexTangents:!!E.attributes.tangent&&(ae||hn),vertexNormals:!!E.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!E.attributes.color&&E.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!E.attributes.uv&&(it||st),fog:!!L,useFog:x.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||E.attributes.normal===void 0&&ae===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:E.attributes.position!==void 0,morphTargets:E.morphAttributes.position!==void 0,morphNormals:E.morphAttributes.normal!==void 0,morphColors:E.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:yt,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(gt=>gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:it&&x.map.isVideoTexture===!0&&Kt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:Ue&&x.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Be,flipSided:x.side===Ke,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Nt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&x.extensions.multiDraw===!0||$)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function _(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),m(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function m(x,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function M(x){let S=u[x.type],P;if(S){let C=$n[S];P=Zu.clone(C.uniforms)}else P=x.uniforms;return P}function A(x,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new ag(i,S,x,s),c.push(P),h.set(S,P)),P}function w(x){if(--x.usedTimes===0){let S=c.indexOf(x);c[S]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function R(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:A,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:b}}function hg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ug(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function md(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function gd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,_,p,m){let M=i[t];return M===void 0?(M={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},i[t]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=p,M.group=m),t++,M}function l(u,f,g,_,p,m,M){M.reversedDepth===!0&&(p=-p);let A=o(u,f,g,_,p,m);g.transmission>0?n.push(A):g.transparent===!0?s.push(A):e.push(A)}function c(u,f,g,_,p,m){let M=o(u,f,g,_,p,m);g.transmission>0?n.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function h(u,f){e.length>1&&e.sort(u||ug),n.length>1&&n.sort(f||md),s.length>1&&s.sort(f||md)}function d(){for(let u=t,f=i.length;u<f;u++){let g=i[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function dg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new gd,i.set(n,[a])):s>=r.length?(a=new gd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new O,color:new Yt};break;case"SpotLight":e={position:new O,direction:new O,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mg=0;function gg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function xg(i){let t=new fg,e=pg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new ge,a=new ge;function o(c){let h=0,d=0,u=0,f=0,g=0,_=0,p=0,m=0,M=0,A=0,w=0,R=0,b=0,x=0,S=0,P=0;c.sort(gg);for(let F=0,B=c.length;F<B;F++){let L=c[F],E=L.color,N=L.intensity,H=L.distance,z=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ni?z=L.shadow.map.texture:z=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=E.r*N,d+=E.g*N,u+=E.b*N;else if(L.isSunLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[g]=J,n.sunShadowMap[g]=z;let dt=X.getViewportCount();for(let yt=0;yt<dt;yt++)n.sunShadowMatrix[_+yt]=X.getMatrix(yt),n.sunShadowCascade[_+yt]=X._cascadeData[yt];_+=dt,g++}n.sun[f]=Y,f++}else if(L.isDirectionalLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=L.shadow.matrix,R++}n.directional[p]=Y,p++}else if(L.isSpotLight){let Y=t.get(L);Y.position.setFromMatrixPosition(L.matrixWorld),Y.color.copy(E).multiplyScalar(N),Y.distance=H,Y.coneCos=Math.cos(L.angle),Y.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Y.decay=L.decay,n.spot[M]=Y;let X=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,X.updateMatrices(L),L.castShadow&&P++),n.spotLightMatrix[M]=X.matrix,L.castShadow){let J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,n.spotShadow[M]=J,n.spotShadowMap[M]=z,x++}M++}else if(L.isRectAreaLight){let Y=t.get(L);Y.color.copy(E).multiplyScalar(N),Y.halfWidth.set(L.width*.5,0,0),Y.halfHeight.set(0,L.height*.5,0),n.rectArea[A]=Y,A++}else if(L.isPointLight){let Y=t.get(L);if(Y.color.copy(L.color).multiplyScalar(L.intensity),Y.distance=L.distance,Y.decay=L.decay,L.castShadow){let X=L.shadow,J=e.get(L);J.shadowIntensity=X.intensity,J.shadowBias=X.bias,J.shadowNormalBias=X.normalBias,J.shadowRadius=X.radius,J.shadowMapSize=X.mapSize,J.shadowCameraNear=X.camera.near,J.shadowCameraFar=X.camera.far,n.pointShadow[m]=J,n.pointShadowMap[m]=z,n.pointShadowMatrix[m]=L.shadow.matrix,b++}n.point[m]=Y,m++}else if(L.isHemisphereLight){let Y=t.get(L);Y.skyColor.copy(L.color).multiplyScalar(N),Y.groundColor.copy(L.groundColor).multiplyScalar(N),n.hemi[w]=Y,w++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;let C=n.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==A||C.hemiLength!==w||C.numSunShadows!==g||C.numDirectionalShadows!==R||C.numPointShadows!==b||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=f,n.directional.length=p,n.spot.length=M,n.rectArea.length=A,n.point.length=m,n.hemi.length=w,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=M,C.rectAreaLength=A,C.hemiLength=w,C.numSunShadows=g,C.numDirectionalShadows=R,C.numPointShadows=b,C.numSpotShadows=x,C.numSpotMaps=S,n.version=mg++)}function l(c,h){let d=0,u=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let M=0,A=c.length;M<A;M++){let w=c[M];if(w.isSunLight){let R=n.sun[d];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(w.isSpotLight){let R=n.spot[g];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(w.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(w.width*.5,0,0),R.halfHeight.set(0,w.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(w.isPointLight){let R=n.point[f];R.position.setFromMatrixPosition(w.matrixWorld),R.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let R=n.hemi[p];R.direction.setFromMatrixPosition(w.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function xd(i){let t=new xg(i),e=[],n=[],s=[];function r(d){h.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function _g(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xd(i),t.set(s,[o])):r>=a.length?(o=new xd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`,Mg=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],Sg=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],_d=new ge,Rr=new O,Pc=new O;function bg(i,t,e){let n=new Ki,s=new Vt,r=new Vt,a=new se,o=new Oa,l=new Ba,c={},h=e.maxTextureSize,d={[pn]:Ke,[Ke]:pn,[Be]:Be},u=new de({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:vg,fragmentShader:yg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new jt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let m=this.type;this.render=function(b,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===pu&&(Ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let P=i.getRenderTarget(),C=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qi),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let L=m!==this.type;L&&x.traverse(function(E){E.material&&(Array.isArray(E.material)?E.material.forEach(N=>N.needsUpdate=!0):E.material.needsUpdate=!0)});for(let E=0,N=b.length;E<N;E++){let H=b[E],z=H.shadow;if(z===void 0){Ft("WebGLShadowMap:",H,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let Y=z.getFrameExtents();s.multiply(Y),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Y.x),s.x=r.x*Y.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Y.y),s.y=r.y*Y.y,z.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=X,z.map===null||L===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Ds){if(H.isPointLight){Ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new nn(s.x,s.y,{format:Ni,type:Pn,minFilter:Fe,magFilter:Fe,generateMipmaps:!1}),z.map.texture.name=H.name+".shadowMap",z.map.depthTexture=new oi(s.x,s.y,mn),z.map.depthTexture.name=H.name+".shadowMapDepth",z.map.depthTexture.format=kn,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e}else H.isPointLight?(z.map=new Ir(s.x),z.map.depthTexture=new hr(s.x,In)):(z.map=new nn(s.x,s.y),z.map.depthTexture=new oi(s.x,s.y,In)),z.map.depthTexture.name=H.name+".shadowMap",z.map.depthTexture.format=kn,this.type===xr?(z.map.depthTexture.compareFunction=X?xc:gc,z.map.depthTexture.minFilter=Fe,z.map.depthTexture.magFilter=Fe):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=_e,z.map.depthTexture.magFilter=_e);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==s.x||z.map.height!==s.y)&&z.map.setSize(s.x,s.y);let J=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();H.isPointLight!==!0&&z.updateMatrices(H,S);let dt=(z.camera.layers.mask&4294967294)!==0?z.camera.layers:S.layers;for(let yt=0;yt<J;yt++){let Wt=z.getCamera(yt);if(H.isPointLight){let K=z.camera,ft=z.matrix,Mt=H.distance||K.far;Mt!==K.far&&(K.far=Mt,K.updateProjectionMatrix()),Rr.setFromMatrixPosition(H.matrixWorld),K.position.copy(Rr),Pc.copy(K.position),Pc.add(Mg[yt]),K.up.copy(Sg[yt]),K.lookAt(Pc),K.updateMatrixWorld(),ft.makeTranslation(-Rr.x,-Rr.y,-Rr.z),_d.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),z._frustum.setFromProjectionMatrix(_d,K.coordinateSystem,K.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,yt),i.clear();else{yt===0&&(i.setRenderTarget(z.map),i.clear());let K=z.getViewport(yt);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),B.viewport(a)}n=z.getFrustum(yt),w(x,S,Wt,H,dt,this.type)}z.isPointLightShadow!==!0&&this.type===Ds&&M(z,S),z.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(P,C,F)};function M(b,x){let S=t.update(_);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(s.x,s.y,{format:Ni,type:Pn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,S,u,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,S,f,_,null)}function A(b,x,S,P){let C=null,F=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(F!==void 0)C=F;else if(C=S.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=C.uuid,L=x.uuid,E=c[B];E===void 0&&(E={},c[B]=E);let N=E[L];N===void 0&&(N=C.clone(),E[L]=N,x.addEventListener("dispose",R)),C=N}if(C.visible=x.visible,C.wireframe=x.wireframe,P===Ds?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let B=i.properties.get(C);B.light=S}return C}function w(b,x,S,P,C,F){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&F===Ds)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let E=t.update(b),N=b.material;if(Array.isArray(N)){let H=E.groups;for(let z=0,Y=H.length;z<Y;z++){let X=H[z],J=N[X.materialIndex];if(J&&J.visible){let dt=A(b,J,P,F);b.onBeforeShadow(i,b,x,S,E,dt,X),i.renderBufferDirect(S,null,E,dt,b,X),b.onAfterShadow(i,b,x,S,E,dt,X)}}}else if(N.visible){let H=A(b,N,P,F);b.onBeforeShadow(i,b,x,S,E,H,null),i.renderBufferDirect(S,null,E,H,b,null),b.onAfterShadow(i,b,x,S,E,H,null)}}let L=b.children;for(let E=0,N=L.length;E<N;E++)w(L[E],x,S,P,C,F)}function R(b){b.target.removeEventListener("dispose",R);for(let S in c){let P=c[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function wg(i,t){function e(){let I=!1,q=new se,et=null,st=new se(0,0,0,0);return{setMask:function(ut){et!==ut&&!I&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){I=ut},setClear:function(ut,mt,Nt,nt,Gt){Gt===!0&&(ut*=nt,mt*=nt,Nt*=nt),q.set(ut,mt,Nt,nt),st.equals(q)===!1&&(i.clearColor(ut,mt,Nt,nt),st.copy(q))},reset:function(){I=!1,et=null,st.set(-1,0,0,0)}}}function n(){let I=!1,q=!1,et=null,st=null,ut=null;return{setReversed:function(mt){if(q!==mt){let Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=mt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(mt){mt?pt(i.DEPTH_TEST):Bt(i.DEPTH_TEST)},setMask:function(mt){et!==mt&&!I&&(i.depthMask(mt),et=mt)},setFunc:function(mt){if(q&&(mt=Xu[mt]),st!==mt){switch(mt){case Ma:i.depthFunc(i.NEVER);break;case Sa:i.depthFunc(i.ALWAYS);break;case ba:i.depthFunc(i.LESS);break;case bs:i.depthFunc(i.LEQUAL);break;case wa:i.depthFunc(i.EQUAL);break;case Ea:i.depthFunc(i.GEQUAL);break;case Ta:i.depthFunc(i.GREATER);break;case Aa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=mt}},setLocked:function(mt){I=mt},setClear:function(mt){ut!==mt&&(ut=mt,q&&(mt=1-mt),i.clearDepth(mt))},reset:function(){I=!1,et=null,st=null,ut=null,q=!1}}}function s(){let I=!1,q=null,et=null,st=null,ut=null,mt=null,Nt=null,nt=null,Gt=null;return{setTest:function(At){I||(At?pt(i.STENCIL_TEST):Bt(i.STENCIL_TEST))},setMask:function(At){q!==At&&!I&&(i.stencilMask(At),q=At)},setFunc:function(At,gt,Xt){(et!==At||st!==gt||ut!==Xt)&&(i.stencilFunc(At,gt,Xt),et=At,st=gt,ut=Xt)},setOp:function(At,gt,Xt){(mt!==At||Nt!==gt||nt!==Xt)&&(i.stencilOp(At,gt,Xt),mt=At,Nt=gt,nt=Xt)},setLocked:function(At){I=At},setClear:function(At){Gt!==At&&(i.clearStencil(At),Gt=At)},reset:function(){I=!1,q=null,et=null,st=null,ut=null,mt=null,Nt=null,nt=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},d={},u={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,A=null,w=null,R=null,b=null,x=null,S=new Yt(0,0,0),P=0,C=!1,F=null,B=null,L=null,E=null,N=null,H=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Y=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(X)[1]),z=Y>=1):X.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),z=Y>=2);let J=null,dt={},yt=i.getParameter(i.SCISSOR_BOX),Wt=i.getParameter(i.VIEWPORT),K=new se().fromArray(yt),ft=new se().fromArray(Wt);function Mt(I,q,et,st){let ut=new Uint8Array(4),mt=i.createTexture();i.bindTexture(I,mt),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return mt}let Ct={};Ct[i.TEXTURE_2D]=Mt(i.TEXTURE_2D,i.TEXTURE_2D,1),Ct[i.TEXTURE_CUBE_MAP]=Mt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[i.TEXTURE_2D_ARRAY]=Mt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ct[i.TEXTURE_3D]=Mt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(bs),ae(!1),_n(Zl),pt(i.CULL_FACE),re(Qi);function pt(I){h[I]!==!0&&(i.enable(I),h[I]=!0)}function Bt(I){h[I]!==!1&&(i.disable(I),h[I]=!1)}function $(I,q){return I===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===q&&u[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),u[i.DRAW_FRAMEBUFFER]=q,u[i.READ_FRAMEBUFFER]=q,!0):u[I]===q?!1:(i.bindFramebuffer(I,q),u[I]=q,!0)}function it(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),u[I]||null}function St(I,q){let et=g,st=!1;if(I){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let ut=I.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Nt=ut.length;mt<Nt;mt++)et[mt]=i.COLOR_ATTACHMENT0+mt;et.length=ut.length,st=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,st=!0);st&&i.drawBuffers(et)}function vt(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Pt={[ts]:i.FUNC_ADD,[mu]:i.FUNC_SUBTRACT,[gu]:i.FUNC_REVERSE_SUBTRACT};Pt[xu]=i.MIN,Pt[_u]=i.MAX;let ne={[vu]:i.ZERO,[Qa]:i.ONE,[yu]:i.SRC_COLOR,[jl]:i.SRC_ALPHA,[Tu]:i.SRC_ALPHA_SATURATE,[wu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[Mu]:i.ONE_MINUS_SRC_COLOR,[_r]:i.ONE_MINUS_SRC_ALPHA,[Eu]:i.ONE_MINUS_DST_COLOR,[bu]:i.ONE_MINUS_DST_ALPHA,[Au]:i.CONSTANT_COLOR,[Ru]:i.ONE_MINUS_CONSTANT_COLOR,[Cu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function re(I,q,et,st,ut,mt,Nt,nt,Gt,At){if(I===Qi){p===!0&&(Bt(i.BLEND),p=!1);return}if(p===!1&&(pt(i.BLEND),p=!0),I!==ja){if(I!==m||At!==C){if((M!==ts||R!==ts)&&(i.blendEquation(i.FUNC_ADD),M=ts,R=ts),At)switch(I){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFunc(i.ONE,i.ONE);break;case Jl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Kl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Lt("WebGLState: Invalid blending: ",I);break}else switch(I){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Jl:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Kl:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",I);break}A=null,w=null,b=null,x=null,S.set(0,0,0),P=0,m=I,C=At}return}ut=ut||q,mt=mt||et,Nt=Nt||st,(q!==M||ut!==R)&&(i.blendEquationSeparate(Pt[q],Pt[ut]),M=q,R=ut),(et!==A||st!==w||mt!==b||Nt!==x)&&(i.blendFuncSeparate(ne[et],ne[st],ne[mt],ne[Nt]),A=et,w=st,b=mt,x=Nt),(nt.equals(S)===!1||Gt!==P)&&(i.blendColor(nt.r,nt.g,nt.b,Gt),S.copy(nt),P=Gt),m=I,C=!1}function Ne(I,q){I.side===Be?Bt(i.CULL_FACE):pt(i.CULL_FACE);let et=I.side===Ke;q&&(et=!et),ae(et),I.blending===Ns&&I.transparent===!1?re(Qi):re(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);let st=I.stencilWrite;o.setTest(st),st&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Qe(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):Bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ae(I){F!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),F=I)}function _n(I){I!==du?(pt(i.CULL_FACE),I!==B&&(I===Zl?i.cullFace(i.BACK):I===fu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Bt(i.CULL_FACE),B=I}function Ue(I){I!==L&&(z&&i.lineWidth(I),L=I)}function Qe(I,q,et){I?(pt(i.POLYGON_OFFSET_FILL),(E!==q||N!==et)&&(E=q,N=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Bt(i.POLYGON_OFFSET_FILL)}function cn(I){I?pt(i.SCISSOR_TEST):Bt(i.SCISSOR_TEST)}function hn(I){I===void 0&&(I=i.TEXTURE0+H-1),J!==I&&(i.activeTexture(I),J=I)}function U(I,q,et){et===void 0&&(J===null?et=i.TEXTURE0+H-1:et=J);let st=dt[et];st===void 0&&(st={type:void 0,texture:void 0},dt[et]=st),(st.type!==I||st.texture!==q)&&(J!==et&&(i.activeTexture(et),J=et),i.bindTexture(I,q||Ct[I]),st.type=I,st.texture=q)}function un(){let I=dt[J];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function pe(){try{i.compressedTexImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function ot(){try{i.texSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Re(){try{i.texSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Dt(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function T(){try{i.texStorage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function v(){try{i.texStorage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function k(){try{i.texImage2D(...arguments)}catch(I){Lt("WebGLState:",I)}}function tt(){try{i.texImage3D(...arguments)}catch(I){Lt("WebGLState:",I)}}function Q(I){return d[I]!==void 0?d[I]:i.getParameter(I)}function rt(I,q){d[I]!==q&&(i.pixelStorei(I,q),d[I]=q)}function lt(I){K.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function Z(I){ft.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ft.copy(I))}function j(I,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let st=et.get(I);st===void 0&&(st=i.getUniformBlockIndex(q,I.name),i.uniformBlockBinding(q,st,st),et.set(I,st))}function at(I,q,et){let ut=c.get(q).get(I);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,dt={},u={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,M=null,A=null,w=null,R=null,b=null,x=null,S=new Yt(0,0,0),P=0,C=!1,F=null,B=null,L=null,E=null,N=null,K.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:Bt,bindFramebuffer:$,getBoundFramebuffer:it,drawBuffers:St,useProgram:vt,setBlending:re,setMaterial:Ne,setFlipSided:ae,setCullFace:_n,setLineWidth:Ue,setPolygonOffset:Qe,setScissorTest:cn,activeTexture:hn,bindTexture:U,unbindTexture:un,compressedTexImage2D:pe,compressedTexImage3D:me,texImage2D:k,texImage3D:tt,pixelStorei:rt,getParameter:Q,updateUBOMapping:j,uniformBlockBinding:at,texStorage2D:T,texStorage3D:v,texSubImage2D:ot,texSubImage3D:Re,compressedTexSubImage2D:Dt,compressedTexSubImage3D:kt,scissor:lt,viewport:Z,reset:bt}}function Eg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap,d=new Set,u,f=new WeakMap,g=new Set,_=new FinalizationRegistry(T=>g.delete(T)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,v){return p?new OffscreenCanvas(T,v):nr("canvas")}function M(T,v,k){let tt=1,Q=kt(T);if((Q.width>k||Q.height>k)&&(tt=k/Math.max(Q.width,Q.height)),tt<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let rt=Math.floor(tt*Q.width),lt=Math.floor(tt*Q.height);u===void 0&&(u=m(rt,lt));let Z=v?m(rt,lt):u;return Z.width=rt,Z.height=lt,Z.getContext("2d").drawImage(T,0,0,rt,lt),Ft("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+rt+"x"+lt+")."),Z}else return"data"in T&&Ft("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function A(T){return T.type===mn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:T.generateMipmaps}function w(T){i.generateMipmap(T)}function R(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(T,v,k,tt,Q,rt=!1){if(T!==null){if(i[T]!==void 0)return i[T];Ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt;tt&&(lt=t.get("EXT_texture_norm16"),lt||Ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=v;if(v===i.RED&&(k===i.FLOAT&&(Z=i.R32F),k===i.HALF_FLOAT&&(Z=i.R16F),k===i.UNSIGNED_BYTE&&(Z=i.R8),k===i.UNSIGNED_SHORT&&lt&&(Z=lt.R16_EXT),k===i.SHORT&&lt&&(Z=lt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.R8UI),k===i.UNSIGNED_SHORT&&(Z=i.R16UI),k===i.UNSIGNED_INT&&(Z=i.R32UI),k===i.BYTE&&(Z=i.R8I),k===i.SHORT&&(Z=i.R16I),k===i.INT&&(Z=i.R32I)),v===i.RG&&(k===i.FLOAT&&(Z=i.RG32F),k===i.HALF_FLOAT&&(Z=i.RG16F),k===i.UNSIGNED_BYTE&&(Z=i.RG8),k===i.UNSIGNED_SHORT&&lt&&(Z=lt.RG16_EXT),k===i.SHORT&&lt&&(Z=lt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RG8UI),k===i.UNSIGNED_SHORT&&(Z=i.RG16UI),k===i.UNSIGNED_INT&&(Z=i.RG32UI),k===i.BYTE&&(Z=i.RG8I),k===i.SHORT&&(Z=i.RG16I),k===i.INT&&(Z=i.RG32I)),v===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),k===i.UNSIGNED_INT&&(Z=i.RGB32UI),k===i.BYTE&&(Z=i.RGB8I),k===i.SHORT&&(Z=i.RGB16I),k===i.INT&&(Z=i.RGB32I)),v===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),k===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),k===i.UNSIGNED_INT&&(Z=i.RGBA32UI),k===i.BYTE&&(Z=i.RGBA8I),k===i.SHORT&&(Z=i.RGBA16I),k===i.INT&&(Z=i.RGBA32I)),v===i.RGB&&(k===i.UNSIGNED_SHORT&&lt&&(Z=lt.RGB16_EXT),k===i.SHORT&&lt&&(Z=lt.RGB16_SNORM_EXT),k===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&(Z=i.R11F_G11F_B10F)),v===i.RGBA){let j=rt?tr:Kt.getTransfer(Q);k===i.FLOAT&&(Z=i.RGBA32F),k===i.HALF_FLOAT&&(Z=i.RGBA16F),k===i.UNSIGNED_BYTE&&(Z=j===ie?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT&&lt&&(Z=lt.RGBA16_EXT),k===i.SHORT&&lt&&(Z=lt.RGBA16_SNORM_EXT),k===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(T,v){let k;return T?v===null||v===In||v===es?k=i.DEPTH24_STENCIL8:v===mn?k=i.DEPTH32F_STENCIL8:v===Us&&(k=i.DEPTH24_STENCIL8,Ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===In||v===es?k=i.DEPTH_COMPONENT24:v===mn?k=i.DEPTH_COMPONENT32F:v===Us&&(k=i.DEPTH_COMPONENT16),k}function S(T,v){return A(T)===!0||T.isFramebufferTexture&&T.minFilter!==_e&&T.minFilter!==Fe?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function P(T){let v=new WeakRef(T);n.get(T).__ref=v,g.add(v),_.register(T,v,v)}function C(T){let v=n.get(T).__ref;v!==void 0&&(g.delete(v),_.unregister(v))}function F(T){L(T.target)}function B(T){E(T.target)}function L(T){T.removeEventListener("dispose",F),C(T),H(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&d.delete(T)}function E(T){T.removeEventListener("dispose",B),C(T),Y(T)}function N(){for(let T of g){let v=T.deref();v!==void 0&&(v.isRenderTarget===!0?E(v):L(v))}g.clear(),d.clear()}function H(T){let v=n.get(T);if(v.__webglInit===void 0)return;let k=T.source,tt=f.get(k);if(tt){let Q=tt[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&z(T),Object.keys(tt).length===0&&f.delete(k)}n.remove(T)}function z(T){let v=n.get(T);i.deleteTexture(v.__webglTexture);let k=T.source,tt=f.get(k);delete tt[v.__cacheKey],a.memory.textures--}function Y(T){let v=n.get(T);v.__depthDisposeCallback&&v.__depthDisposeCallback();let k=T.depthTexture;if(k&&k.renderTarget===T&&L(k),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let rt=0;rt<v.__webglFramebuffer[Q].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[Q][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=T.textures;for(let Q=0,rt=tt.length;Q<rt;Q++){let lt=n.get(tt[Q]);lt.__webglTexture&&(i.deleteTexture(lt.__webglTexture),a.memory.textures--),n.remove(tt[Q])}n.remove(T)}let X=0;function J(){X=0}function dt(){return X}function yt(T){X=T}function Wt(){let T=X;return T>=s.maxTextures&&Ft("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,T}function K(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.mipmapsAutoUpdate),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.colorSpace),v.join()}function ft(T,v){let k=n.get(T);if(T.isVideoTexture&&Re(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let tt=T.image;if(tt===null)Ft("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ft("WebGLRenderer: Texture marked for update but image is incomplete");else{re(k,T,v);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+v)}function Mt(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){re(k,T,v);return}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+v)}function Ct(T,v){let k=n.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){re(k,T,v);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+v)}function pt(T,v){let k=n.get(T);if(T.version>0&&k.__version!==T.version){Ne(k,T,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+v)}let Bt={[Ei]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Ra]:i.MIRRORED_REPEAT},$={[_e]:i.NEAREST,[to]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[Fe]:i.LINEAR,[Du]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},it={[Ou]:i.NEVER,[_c]:i.ALWAYS,[Bu]:i.LESS,[gc]:i.LEQUAL,[zu]:i.EQUAL,[xc]:i.GEQUAL,[ku]:i.GREATER,[Vu]:i.NOTEQUAL};function St(T,v){let k=v.magFilter,tt=v.minFilter;if(v.type===mn&&v.format!==kn&&v.format!==qn&&t.has("OES_texture_float_linear")===!1&&((k!==_e||tt!==_e&&tt!==to)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=_e,tt=tt!==_e&&tt!==Fe&&v.mipmaps.length>0?to:_e),i.texParameteri(T,i.TEXTURE_WRAP_S,Bt[v.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Bt[v.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,Bt[v.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,$[k]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,$[tt]),v.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,it[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===_e||v.minFilter!==oc&&v.minFilter!==Cn||v.type===mn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let Q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,Q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function vt(T,v){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",F),P(v));let tt=v.source,Q=f.get(tt);Q===void 0&&(Q={},f.set(tt,Q));let rt=K(v);if(rt!==T.__cacheKey){Q[rt]===void 0&&(Q[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,k=!0),Q[rt].usedTimes++;let lt=Q[T.__cacheKey];lt!==void 0&&(Q[T.__cacheKey].usedTimes--,lt.usedTimes===0&&z(v)),T.__cacheKey=rt,T.__webglTexture=Q[rt].texture}return k}function Pt(T,v,k){return Math.floor(Math.floor(T/k)/v)}function ne(T,v,k,tt){let rt=T.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,k,tt,v.data);else{rt.sort((bt,I)=>bt.start-I.start);let lt=0;for(let bt=1;bt<rt.length;bt++){let I=rt[lt],q=rt[bt],et=I.start+I.count,st=Pt(q.start,v.width,4),ut=Pt(I.start,v.width,4);q.start<=et+1&&st===ut&&Pt(q.start+q.count-1,v.width,4)===st?I.count=Math.max(I.count,q.start+q.count-I.start):(++lt,rt[lt]=q)}rt.length=lt+1;let Z=e.getParameter(i.UNPACK_ROW_LENGTH),j=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let bt=0,I=rt.length;bt<I;bt++){let q=rt[bt],et=Math.floor(q.start/4),st=Math.ceil(q.count/4),ut=et%v.width,mt=Math.floor(et/v.width),Nt=st,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ut,mt,Nt,nt,k,tt,v.data)}T.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,j),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function re(T,v,k){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let Q=vt(T,v),rt=v.source;e.bindTexture(tt,T.__webglTexture,i.TEXTURE0+k);let lt=n.get(rt);if(rt.version!==lt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+k),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=Kt.getPrimaries(Kt.workingColorSpace),Gt=v.colorSpace===an?null:Kt.getPrimaries(v.colorSpace),At=v.colorSpace===an||nt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let j=M(v.image,!1,s.maxTextureSize);j=Dt(v,j);let at=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),I=b(v.internalFormat,at,bt,v.normalized,v.colorSpace,v.isVideoTexture);St(tt,v);let q,et=v.mipmaps,st=v.isVideoTexture!==!0,ut=lt.__version===void 0||Q===!0,mt=rt.dataReady,Nt=S(v,j);if(v.isDepthTexture)I=x(v.format===qn,v.type),ut&&(st?e.texStorage2D(i.TEXTURE_2D,1,I,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,at,bt,null));else if(v.isDataTexture)if(et.length>0){st&&ut&&e.texStorage2D(i.TEXTURE_2D,Nt,I,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,bt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,at,bt,q.data);v.generateMipmaps=!1}else st?(ut&&e.texStorage2D(i.TEXTURE_2D,Nt,I,j.width,j.height),mt&&ne(v,j,at,bt)):e.texImage2D(i.TEXTURE_2D,0,I,j.width,j.height,0,at,bt,j.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){st&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,et[0].width,et[0].height,j.depth);for(let nt=0,Gt=et.length;nt<Gt;nt++)if(q=et[nt],v.format!==Ln)if(at!==null)if(st){if(mt)if(v.layerUpdates.size>0){let At=wc(q.width,q.height,v.format,v.type);for(let gt of v.layerUpdates){let Xt=q.data.subarray(gt*At/q.data.BYTES_PER_ELEMENT,(gt+1)*At/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,gt,q.width,q.height,1,at,Xt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,j.depth,at,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,j.depth,0,q.data,0,0);else Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,j.depth,at,bt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,I,q.width,q.height,j.depth,0,at,bt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{st&&ut&&e.texStorage2D(i.TEXTURE_2D,Nt,I,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],v.format!==Ln?at!==null?st?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,q.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,bt,q.data):e.texImage2D(i.TEXTURE_2D,nt,I,q.width,q.height,0,at,bt,q.data)}else if(v.isDataArrayTexture)if(st){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,I,j.width,j.height,j.depth),mt)if(v.layerUpdates.size>0){let nt=wc(j.width,j.height,v.format,v.type);for(let Gt of v.layerUpdates){let At=j.data.subarray(Gt*nt/j.data.BYTES_PER_ELEMENT,(Gt+1)*nt/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,j.width,j.height,1,at,bt,At)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,at,bt,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,I,j.width,j.height,j.depth,0,at,bt,j.data);else if(v.isData3DTexture)st?(ut&&e.texStorage3D(i.TEXTURE_3D,Nt,I,j.width,j.height,j.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,at,bt,j.data)):e.texImage3D(i.TEXTURE_3D,0,I,j.width,j.height,j.depth,0,at,bt,j.data);else if(v.isFramebufferTexture){if(ut)if(st)e.texStorage2D(i.TEXTURE_2D,Nt,I,j.width,j.height);else{let nt=j.width,Gt=j.height;for(let At=0;At<Nt;At++)e.texImage2D(i.TEXTURE_2D,At,I,nt,Gt,0,at,bt,null),nt>>=1,Gt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),j.hasAttribute("drawable")||j.setAttribute("drawable",""),j.parentNode!==nt){nt.appendChild(j),d.add(v),nt.onpaint=Xt=>{let be=Xt.changedElements;for(let vn of d)be.includes(vn.image)&&(vn.needsUpdate=!0)},nt.requestPaint();return}let Gt;try{Gt=nt.getElementImageDefaultSize(j)}catch(Xt){if(Xt.name!=="InvalidStateError")throw Xt;nt.requestPaint();return}let At=Math.ceil(Gt.width),gt=Math.ceil(Gt.height);if(At===0||gt===0)return;(ut||T.__width!==At||T.__height!==gt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,gt,0,i.RGBA,i.UNSIGNED_BYTE,null),T.__width=At,T.__height=gt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,j,{width:At,height:gt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(st&&ut){let nt=kt(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,I,nt.width,nt.height)}for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],st?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,bt,q):e.texImage2D(i.TEXTURE_2D,nt,I,at,bt,q);v.generateMipmaps=!1}else if(st){if(ut){let nt=kt(j);e.texStorage2D(i.TEXTURE_2D,Nt,I,nt.width,nt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,bt,j)}else e.texImage2D(i.TEXTURE_2D,0,I,at,bt,j);A(v)&&v.mipmapsAutoUpdate===!0&&w(tt),lt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function Ne(T,v,k){if(v.image.length!==6)return;let tt=vt(T,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+k);let rt=n.get(Q);if(Q.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+k);let lt=Kt.getPrimaries(Kt.workingColorSpace),Z=v.colorSpace===an?null:Kt.getPrimaries(v.colorSpace),j=v.colorSpace===an||lt===Z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,bt=v.image[0]&&v.image[0].isDataTexture,I=[];for(let gt=0;gt<6;gt++)!at&&!bt?I[gt]=M(v.image[gt],!0,s.maxCubemapSize):I[gt]=bt?v.image[gt].image:v.image[gt],I[gt]=Dt(v,I[gt]);let q=I[0],et=r.convert(v.format,v.colorSpace),st=r.convert(v.type),ut=b(v.internalFormat,et,st,v.normalized,v.colorSpace),mt=v.isVideoTexture!==!0,Nt=rt.__version===void 0||tt===!0,nt=Q.dataReady,Gt=S(v,q);St(i.TEXTURE_CUBE_MAP,v);let At;if(v.isDepthTexture){if(ut=x(v.format===qn,v.type),Nt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let gt=0;gt<6;gt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,q.width,q.height,0,et,st,null)}else if(at){mt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,q.width,q.height);for(let gt=0;gt<6;gt++){At=I[gt].mipmaps;for(let Xt=0;Xt<At.length;Xt++){let be=At[Xt];v.format!==Ln?et!==null?mt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,be.width,be.height,et,be.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,ut,be.width,be.height,0,be.data):Ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,0,0,be.width,be.height,et,st,be.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt,ut,be.width,be.height,0,et,st,be.data)}}}else{if(At=v.mipmaps,mt&&Nt){At.length>0&&Gt++;let gt=kt(I[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,ut,gt.width,gt.height)}for(let gt=0;gt<6;gt++)if(bt){mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,I[gt].width,I[gt].height,et,st,I[gt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,I[gt].width,I[gt].height,0,et,st,I[gt].data);for(let Xt=0;Xt<At.length;Xt++){let vn=At[Xt].image[gt].image;mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,vn.width,vn.height,et,st,vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,ut,vn.width,vn.height,0,et,st,vn.data)}}else{mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,st,I[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,ut,et,st,I[gt]);for(let Xt=0;Xt<At.length;Xt++){let be=At[Xt];mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,0,0,et,st,be.image[gt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+gt,Xt+1,ut,et,st,be.image[gt])}}}A(v)&&v.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),rt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function ae(T,v,k,tt,Q,rt){let lt=r.convert(k.format,k.colorSpace),Z=r.convert(k.type),j=b(k.internalFormat,lt,Z,k.normalized,k.colorSpace),at=n.get(v),bt=n.get(k);if(bt.__renderTarget=v,!at.__hasExternalTextures){let I=Math.max(1,v.width>>rt),q=Math.max(1,v.height>>rt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,rt,j,I,q,v.depth,0,lt,Z,null):e.texImage2D(Q,rt,j,I,q,0,lt,Z,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,Q,bt.__webglTexture,0,me(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,Q,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function _n(T,v,k){if(i.bindRenderbuffer(i.RENDERBUFFER,T),v.depthBuffer){let tt=v.depthTexture,Q=tt&&tt.isDepthTexture?tt.type:null,rt=x(v.stencilBuffer,Q),lt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ot(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(v),rt,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,T)}else{let tt=v.textures;for(let Q=0;Q<tt.length;Q++){let rt=tt[Q],lt=r.convert(rt.format,rt.colorSpace),Z=r.convert(rt.type),j=b(rt.internalFormat,lt,Z,rt.normalized,rt.colorSpace);ot(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me(v),j,v.width,v.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,me(v),j,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,j,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ue(T,v,k){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let rt=tt?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),tt?pt(v.depthTexture,0):ft(v.depthTexture,0);let lt=Q.__webglTexture,Z=me(v),j=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+k:i.TEXTURE_2D,at=v.depthTexture.format===qn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===kn)ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,j,lt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,j,lt,0);else if(v.depthTexture.format===qn)ot(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,j,lt,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,at,j,lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qe(T){let v=n.get(T),k=T.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==T.depthTexture){let tt=T.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",Q)};tt.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=tt}if(T.depthTexture&&!v.__autoAllocateDepthBuffer)if(k)for(let tt=0;tt<6;tt++)Ue(v.__webglFramebuffer[tt],T,tt);else T.texture.mipmaps.length>0?Ue(v.__webglFramebuffer[0],T,0):Ue(v.__webglFramebuffer,T,0);else if(k){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),_n(v.__webglDepthbuffer[tt],T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}}else if(T.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),_n(v.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(T,v,k){let tt=n.get(T);v!==void 0&&ae(tt.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Qe(T)}function hn(T){let v=T.texture,k=n.get(T),tt=n.get(v);T.addEventListener("dispose",B),P(T);let Q=T.textures,rt=T.isWebGLCubeRenderTarget===!0,lt=Q.length>1;if(lt||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,a.memory.textures++),rt){k.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0){k.__webglFramebuffer[Z]=[];for(let j=0;j<v.mipmaps.length;j++)k.__webglFramebuffer[Z][j]=i.createFramebuffer()}else k.__webglFramebuffer[Z]=i.createFramebuffer()}else{if(v.mipmaps.length>0){k.__webglFramebuffer=[];for(let Z=0;Z<v.mipmaps.length;Z++)k.__webglFramebuffer[Z]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(lt)for(let Z=0,j=Q.length;Z<j;Z++){let at=n.get(Q[Z]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ot(T)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let Z=0;Z<Q.length;Z++){let j=Q[Z];k.__webglColorRenderbuffer[Z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[Z]);let at=r.convert(j.format,j.colorSpace),bt=r.convert(j.type),I=b(j.internalFormat,at,bt,j.normalized,j.colorSpace,T.isXRRenderTarget===!0),q=me(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,I,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Z,i.RENDERBUFFER,k.__webglColorRenderbuffer[Z])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),_n(k.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),St(i.TEXTURE_CUBE_MAP,v);for(let Z=0;Z<6;Z++)if(v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ae(k.__webglFramebuffer[Z][j],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,j);else ae(k.__webglFramebuffer[Z],T,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);A(v)?w(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(lt){for(let Z=0,j=Q.length;Z<j;Z++){let at=Q[Z],bt=n.get(at),I=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(I=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(I,bt.__webglTexture),St(I,at),ae(k.__webglFramebuffer,T,at,i.COLOR_ATTACHMENT0+Z,I,0),A(at)&&w(I)}e.unbindTexture()}else{let Z=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(Z=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Z,tt.__webglTexture),St(Z,v),v.mipmaps.length>0)for(let j=0;j<v.mipmaps.length;j++)ae(k.__webglFramebuffer[j],T,v,i.COLOR_ATTACHMENT0,Z,j);else ae(k.__webglFramebuffer,T,v,i.COLOR_ATTACHMENT0,Z,0);A(v)?w(Z):v.mipmaps.length>0&&i.texParameteri(Z,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}T.depthBuffer&&Qe(T)}function U(T){let v=T.textures;for(let k=0,tt=v.length;k<tt;k++){let Q=v[k];if(A(Q)&&Q.mipmapsAutoUpdate===!0){let rt=R(T),lt=n.get(Q).__webglTexture;e.bindTexture(rt,lt),w(rt),e.unbindTexture()}}}let un=[];function pe(T){if(T.samples>0){if(ot(T)===!1){let v=T.textures,k=T.width,tt=T.height,Q=i.COLOR_BUFFER_BIT,rt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=n.get(T),Z=v.length>1;if(Z)for(let at=0;at<v.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,lt.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let at=0;at<v.length;at++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),Z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(v[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,k,tt,0,0,k,tt,Q,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+at),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&un.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Z)for(let at=0;at<v.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let bt=n.get(v[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,lt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let v=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function me(T){return Math.min(s.maxSamples,T.samples)}function ot(T){let v=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(T){let v=a.render.frame;h.get(T)!==v&&(h.set(T,v),T.update())}function Dt(T,v){let k=T.colorSpace,tt=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Vn&&k!==an&&(Kt.getTransfer(k)===ie?(tt!==Ln||Q!==rn)&&Ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",k)),v}function kt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=Wt,this.resetTextureUnits=J,this.getTextureUnits=dt,this.setTextureUnits=yt,this.setTexture2D=ft,this.setTexture2DArray=Mt,this.setTexture3D=Ct,this.setTextureCube=pt,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=pe,this.setupDepthRenderbuffer=Qe,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=ot,this.dispose=N}function Tg(i,t){function e(n,s=an){let r,a=Kt.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===no)return i.UNSIGNED_SHORT_4_4_4_4;if(n===io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lc)return i.BYTE;if(n===cc)return i.SHORT;if(n===Us)return i.UNSIGNED_SHORT;if(n===eo)return i.INT;if(n===In)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===dc)return i.ALPHA;if(n===fc)return i.RGB;if(n===Ln)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===qn)return i.DEPTH_STENCIL;if(n===pc)return i.RED;if(n===so)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===ro)return i.RG_INTEGER;if(n===ao)return i.RGBA_INTEGER;if(n===Sr||n===br||n===wr||n===Er)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Sr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Sr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===oo||n===lo||n===co||n===ho)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===oo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ho)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uo||n===fo||n===po||n===mo||n===go||n===Tr||n===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uo||n===fo)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mo)return r.COMPRESSED_R11_EAC;if(n===go)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Tr)return r.COMPRESSED_RG11_EAC;if(n===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===vo||n===yo||n===Mo||n===So||n===bo||n===wo||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Io||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===So)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Eo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===To)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ao)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ro)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lo||n===Do||n===No)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lo)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uo||n===Fo||n===Ar||n===Oo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ar)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ag=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new de({vertexShader:Ag,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ge(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new zc,m={},M=e.getContextAttributes(),A=null,w=null,R=[],b=[],x=new Vt,S=null,P=null,C=new Ze;C.viewport=new se;let F=new Ze;F.viewport=new se;let B=[C,F],L=new Ja,E=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ft=R[K];return ft===void 0&&(ft=new As,R[K]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(K){let ft=R[K];return ft===void 0&&(ft=new As,R[K]=ft),ft.getGripSpace()},this.getHand=function(K){let ft=R[K];return ft===void 0&&(ft=new As,R[K]=ft),ft.getHandSpace()};function H(K){let ft=b.indexOf(K.inputSource);if(ft===-1)return;let Mt=R[ft];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function z(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<R.length;K++){let ft=b[K];ft!==null&&(b[K]=null,R[K].disconnect(ft))}E=null,N=null,p.reset();for(let K in m)delete m[K];if(t.setRenderTarget(A),f=null,u=null,d=null,s=null,w=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),P!==null){let K=P.camera;K.fov=P.fov,K.zoom=P.zoom,K.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,n.isPresenting===!0&&Ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Y),M.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Ct=null,pt=null;M.depth&&(pt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?qn:kn,Ct=M.stencil?es:In);let Bt={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(Bt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new nn(u.textureWidth,u.textureHeight,{format:Ln,type:rn,depthTexture:new oi(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new nn(f.framebufferWidth,f.framebufferHeight,{format:Ln,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Y(K){for(let ft=0;ft<K.removed.length;ft++){let Mt=K.removed[ft],Ct=b.indexOf(Mt);Ct>=0&&(b[Ct]=null,R[Ct].disconnect(Mt))}for(let ft=0;ft<K.added.length;ft++){let Mt=K.added[ft],Ct=b.indexOf(Mt);if(Ct===-1){for(let Bt=0;Bt<R.length;Bt++)if(Bt>=b.length){b.push(Mt),Ct=Bt;break}else if(b[Bt]===null){b[Bt]=Mt,Ct=Bt;break}if(Ct===-1)break}let pt=R[Ct];pt&&pt.connect(Mt)}}function X(K,ft){ft===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ft.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ft=K.near,Mt=K.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(Mt=p.depthFar)),L.near=F.near=C.near=ft,L.far=F.far=C.far=Mt,(E!==L.near||N!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),E=L.near,N=L.far),L.layers.mask=K.layers.mask|6,C.layers.mask=L.layers.mask&-5,F.layers.mask=L.layers.mask&-3;let Ct=K.parent,pt=L.cameras;X(L,Ct);for(let Bt=0;Bt<pt.length;Bt++)X(pt[Bt],Ct);L.projectionMatrix.copy(C.projectionMatrix),L.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&K.isPerspectiveCamera&&(P={camera:K,fov:K.fov,zoom:K.zoom}),J(K,L,Ct)};function J(K,ft,Mt){Mt===null?K.matrix.copy(ft.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(ft.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ft.projectionMatrix),K.projectionMatrixInverse.copy(ft.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ia*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(K){return m[K]};let dt=null;function yt(K,ft){if(h=ft.getViewerPose(c||a),g=ft,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Ct=!1;Mt.length!==L.cameras.length&&(L.cameras.length=0,Ct=!0);for(let it=0;it<Mt.length;it++){let St=Mt[it],vt=null;if(f!==null)vt=f.getViewport(St);else{let ne=d.getViewSubImage(u,St);vt=ne.viewport,it===0&&(t.setRenderTargetTextures(w,ne.colorTexture,ne.depthStencilTexture),t.setRenderTarget(w))}let Pt=B[it];Pt===void 0&&(Pt=new Ze,Pt.layers.enable(it),Pt.viewport=new se,B[it]=Pt),Pt.matrix.fromArray(St.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(St.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(vt.x,vt.y,vt.width,vt.height),it===0&&(L.matrix.copy(Pt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Ct===!0&&L.cameras.push(Pt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let it=d.getDepthInformation(Mt[0]);it&&it.isValid&&it.texture&&p.init(it,s.renderState)}if(pt&&pt.includes("camera-access")&&_){t.state.unbindTexture(),d=n.getBinding();for(let it=0;it<Mt.length;it++){let St=Mt[it].camera;if(St){let vt=m[St];vt||(vt=new ur,m[St]=vt);let Pt=d.getCameraImage(St);vt.sourceTexture=Pt}}}}for(let Mt=0;Mt<R.length;Mt++){let Ct=b[Mt],pt=R[Mt];Ct!==null&&pt!==void 0&&pt.update(Ct,ft,c||a)}dt&&dt(K,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),g=null}let Wt=new vd;Wt.setAnimationLoop(yt),this.setAnimationLoop=function(K){dt=K},this.dispose=function(){}}},Cg=new ge,Cd=new zt;Cd.set(-1,0,0,0,1,0,0,0,1);function Ig(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Mc(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,A,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),A=M.envMap,w=M.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Cg.makeRotationFromEuler(w)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Cd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=A*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,t,e,n){let s={},r={};function a(M,A){let w=A.program;n.uniformBlockBinding(M,w,s[M.id])}function o(M,A){let w=s[M.id];w===void 0&&(g(M),w=l(M),s[M.id]=w,M.addEventListener("dispose",p));let R=A.program;n.updateUBOMapping(M,R);let b=t.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){let A=i.createBuffer(),w=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,w,R),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(M){let A=s[M.id],w=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let b=0,x=w.length;b<x;b++){let S=w[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],b,P,R);else h(S,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,A,w,R){if(u(M,A,w,R)===!0){let b=M.__offset,x=M.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let C=x[P],F=_(C,!0);d(C,M.__data,S),S+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function d(M,A,w){typeof M=="number"||typeof M=="boolean"?A[w]=M:M.isMatrix3?(A[w]=M.elements[0],A[w+1]=M.elements[1],A[w+2]=M.elements[2],A[w+3]=0,A[w+4]=M.elements[3],A[w+5]=M.elements[4],A[w+6]=M.elements[5],A[w+7]=0,A[w+8]=M.elements[6],A[w+9]=M.elements[7],A[w+10]=M.elements[8],A[w+11]=0):ArrayBuffer.isView(M)?A.set(M.subarray(0,A.length-w),w):M.toArray(A,w)}function u(M,A,w,R){let b=M.value,x=A+"_"+w;if(Array.isArray(b)){R[x]===void 0&&(R[x]=[]);let S=R[x],P=!1;for(let C=0;C<b.length;C++)f(b[C],S,C)===!0&&(P=!0);return P}return f(b,R,x)}function f(M,A,w){if(A[w]===void 0)return typeof M=="number"||typeof M=="boolean"?A[w]=M:ArrayBuffer.isView(M)?A[w]=M.slice():A[w]=M.clone(),!0;{let R=A[w];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return A[w]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let A=M.uniforms,w=0,R=16;for(let x=0,S=A.length;x<S;x++){let P=Array.isArray(A[x])?A[x]:[A[x]];for(let C=0,F=P.length;C<F;C++){let B=P[C],L=Array.isArray(B.value)?B.value:[B.value],E=Array.isArray(A[x])||Array.isArray(B.value),N=w;for(let z=0,Y=L.length;z<Y;z++){let X=L[z],J=_(X,E),dt=w%R,yt=dt%J.boundary,Wt=dt+yt;w+=yt,Wt!==0&&R-Wt<J.storage&&(w+=R-Wt),z===0&&(N=w),w+=J.storage}let H=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new H((w-N)/Float32Array.BYTES_PER_ELEMENT),B.__offset=N}}let b=w%R;return b>0&&(w+=R-b),M.__size=w,M.__cache={},this}function _(M,A){let w={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(w.boundary=4,w.storage=4):M.isVector2?(w.boundary=8,w.storage=8):M.isVector3||M.isColor?(w.boundary=16,w.storage=12):M.isVector4?(w.boundary=16,w.storage=16):M.isMatrix3?(w.boundary=16,w.storage=48):M.isMatrix4?(w.boundary=16,w.storage=64):M.isTexture?Ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(w.boundary=16,w.storage=M.byteLength):Ft("WebGLRenderer: Unsupported uniform value type.",M),A===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(M){let A=M.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Lg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Yn=null;function Dg(){return Yn===null&&(Yn=new Cs(Lg,16,16,Ni,Pn),Yn.name="DFG_LUT",Yn.minFilter=Fe,Yn.magFilter=Fe,Yn.wrapS=Bn,Yn.wrapT=Bn,Yn.generateMipmaps=!1,Yn.needsUpdate=!0),Yn}var Xo=class{constructor(t={}){let{canvas:e=Hu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=rn}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=f,p=new Set([ao,ro,so]),m=new Set([rn,In,Us,es,no,io]),M=new Uint32Array(4),A=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,b=null,x=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Xn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,F=!1,B=null,L=null,E=null,N=null;this._outputColorSpace=Ie;let H=0,z=0,Y=null,X=-1,J=null,dt=new se,yt=new se,Wt=null,K=new Yt(0),ft=0,Mt=e.width,Ct=e.height,pt=1,Bt=null,$=null,it=new se(0,0,Mt,Ct),St=new se(0,0,Mt,Ct),vt=!1,Pt=new Ki,ne=new Na,re=!1,Ne=!1,ae=new ge,_n=new O,Ue=new se,Qe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return Y===null?pt:1}let U=n;function un(y,D){return e.getContext(y,D)}let pe,me,ot,Re,Dt,kt,T,v,k,tt,Q,rt,lt,Z,j,at,bt,I,q,et,st,ut,mt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){let D="webgl2";if(U=un(D,y),U===null)throw un(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(y){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Lt("WebGLRenderer: "+y.message),y}function Nt(){pe=new W2(U),pe.init(),st=new Tg(U,pe),me=new D2(U,pe,t,st),ot=new wg(U,pe),me.reversedDepthBuffer&&u&&ot.buffers.depth.setReversed(!0),L=U.createFramebuffer(),E=U.createFramebuffer(),N=U.createFramebuffer(),Re=new Y2(U),Dt=new hg,kt=new Eg(U,pe,ot,Dt,me,st,Re),T=new G2(C),v=new qp(U),ut=new P2(U,v),k=new X2(U,v,Re,ut),tt=new Z2(U,k,v,ut,Re),I=new $2(U,me,kt),j=new N2(Dt),Q=new cg(C,T,pe,me,ut,j),rt=new Ig(C,Dt),lt=new dg,Z=new _g(pe),bt=new I2(C,T,ot,tt,g,l),at=new bg(C,tt,me),mt=new Pg(U,Re,me,ot),q=new L2(U,pe,Re),et=new q2(U,pe,Re),Re.programs=Q.programs,C.capabilities=me,C.extensions=pe,C.properties=Dt,C.renderLists=lt,C.shadowMap=at,C.state=ot,C.info=Re}_!==rn&&(P=new K2(_,e.width,e.height,o,s,r));let nt=new kc(C,U);this.xr=nt,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let y=pe.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=pe.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(Mt,Ct,!1))},this.getSize=function(y){return y.set(Mt,Ct)},this.setSize=function(y,D,W=!0){if(nt.isPresenting){Ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Mt=y,Ct=D,e.width=Math.floor(y*pt),e.height=Math.floor(D*pt),W===!0&&(e.style.width=y+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.getDrawingBufferSize=function(y){return y.set(Mt*pt,Ct*pt).floor()},this.setDrawingBufferSize=function(y,D,W){Mt=y,Ct=D,pt=W,e.width=Math.floor(y*W),e.height=Math.floor(D*W),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,y,D)},this.setEffects=function(y){if(_===rn){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let D=0;D<y.length;D++)if(y[D].isOutputPass===!0){Ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(dt)},this.getViewport=function(y){return y.copy(it)},this.setViewport=function(y,D,W,V){y.isVector4?it.set(y.x,y.y,y.z,y.w):it.set(y,D,W,V),ot.viewport(dt.copy(it).multiplyScalar(hn()).round())},this.getScissor=function(y){return y.copy(St)},this.setScissor=function(y,D,W,V){y.isVector4?St.set(y.x,y.y,y.z,y.w):St.set(y,D,W,V),ot.scissor(yt.copy(St).multiplyScalar(hn()).round())},this.getScissorTest=function(){return vt},this.setScissorTest=function(y){ot.setScissorTest(vt=y)},this.setOpaqueSort=function(y){Bt=y},this.setTransparentSort=function(y){$=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,D=!0,W=!0){let V=0;if(y){let G=!1;if(Y!==null){let ct=Y.texture.format;G=p.has(ct)}if(G){let ct=Y.texture.type,wt=m.has(ct),ht=bt.getClearColor(),_t=bt.getClearAlpha(),It=ht.r,Ut=ht.g,Jt=ht.b;wt?(M[0]=It,M[1]=Ut,M[2]=Jt,M[3]=_t,U.clearBufferuiv(U.COLOR,0,M)):(A[0]=It,A[1]=Ut,A[2]=Jt,A[3]=_t,U.clearBufferiv(U.COLOR,0,A))}else V|=U.COLOR_BUFFER_BIT}D&&(V|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(V|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&U.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),B=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),P!==null&&P.dispose(),bt.dispose(),lt.dispose(),Z.dispose(),kt.dispose(),Dt.dispose(),T.dispose(),tt.dispose(),k.dispose(),ut.dispose(),mt.dispose(),Q.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Ah),nt.removeEventListener("sessionend",Rh),Hi.stop()};function Gt(y){y.preventDefault(),ir("WebGLRenderer: Context Lost."),F=!0}function At(){ir("WebGLRenderer: Context Restored."),F=!1;let y=Re.autoReset,D=at.enabled,W=at.autoUpdate,V=at.needsUpdate,G=at.type;Nt(),Re.autoReset=y,at.enabled=D,at.autoUpdate=W,at.needsUpdate=V,at.type=G}function gt(y){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Xt(y){let D=y.target;D.removeEventListener("dispose",Xt),be(D)}function be(y){vn(y),Dt.remove(y)}function vn(y){let D=Dt.get(y).programs;D!==void 0&&(D.forEach(function(W){Q.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&Q.releaseShaderCache(y))}this.renderBufferDirect=function(y,D,W,V,G,ct){D===null&&(D=Qe);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ht=ip(y,D,W,V,G);ot.setMaterial(V,wt);let _t=W.index,It=1;if(V.wireframe===!0){if(_t=k.getWireframeAttribute(W),_t===void 0)return;It=2}let Ut=W.drawRange,Jt=W.attributes.position,Tt=Ut.start*It,$t=(Ut.start+Ut.count)*It;ct!==null&&(Tt=Math.max(Tt,ct.start*It),$t=Math.min($t,(ct.start+ct.count)*It)),_t!==null?(Tt=Math.max(Tt,0),$t=Math.min($t,_t.count)):Jt!=null&&(Tt=Math.max(Tt,0),$t=Math.min($t,Jt.count));let ve=$t-Tt;if(ve<0||ve===1/0)return;ut.setup(G,V,ht,W,_t);let le,oe=q;if(_t!==null&&(le=v.get(_t),oe=et,oe.setIndex(le)),G.isMesh)V.wireframe===!0?(ot.setLineWidth(V.wireframeLinewidth*hn()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(G.isLine){let ze=V.linewidth;ze===void 0&&(ze=1),ot.setLineWidth(ze*hn()),G.isLineSegments?oe.setMode(U.LINES):G.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else G.isPoints?oe.setMode(U.POINTS):G.isSprite&&oe.setMode(U.TRIANGLES);if(G.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))oe.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let ze=G._multiDrawStarts,Et=G._multiDrawCounts,Ye=G._multiDrawCount,ee=_t?v.get(_t).bytesPerElement:1,Gi=Dt.get(V).currentProgram.getUniforms();for(let ke=0;ke<Ye;ke++)Gi.setValue(U,"_gl_DrawID",ke),oe.render(ze[ke]/ee,Et[ke])}else if(G.isInstancedMesh)oe.renderInstances(Tt,ve,G.count);else if(W.isInstancedBufferGeometry){let ze=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,ze);oe.renderInstances(Tt,ve,Et)}else oe.render(Tt,ve)};function Th(y,D,W,V){B!==null&&y.isNodeMaterial&&B.setObject(V,y),re===!0&&j.setState(y,W,!1),y.transparent===!0&&y.side===Be&&y.forceSinglePass===!1?(y.side=Ke,y.needsUpdate=!0,$s(y,D,V),y.side=pn,y.needsUpdate=!0,$s(y,D,V),y.side=Be):$s(y,D,V)}this.compile=function(y,D,W=null){W===null&&(W=y),B!==null&&B.renderStart(y,D,W),b=Z.get(W),b.init(D),S.push(b),W.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(D.layers)&&(b.pushLight(G),G.castShadow&&b.pushShadow(G))}),b.setupLights(),B!==null&&B.updateLights(b.state.lightsArray),Ne=this.localClippingEnabled,re=j.init(this.clippingPlanes,Ne),re===!0&&j.setGlobalState(this.clippingPlanes,D),B!==null&&at.render(b.state.shadowsArray,W,D);let V=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ct=G.material;if(ct)if(Array.isArray(ct))for(let wt=0;wt<ct.length;wt++){let ht=ct[wt];Th(ht,W,D,G),V.add(ht)}else Th(ct,W,D,G),V.add(ct)}),b=S.pop(),B!==null&&B.renderEnd(),V},this.compileAsync=function(y,D,W=null){let V=this.compile(y,D,W);return new Promise(G=>{function ct(){if(V.forEach(function(wt){let _t=Dt.get(wt).currentProgram;(_t===void 0||_t.isReady())&&V.delete(wt)}),V.size===0){G(y);return}setTimeout(ct,10)}pe.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let gl=null;function ep(y){gl&&gl(y)}function Ah(){Hi.stop()}function Rh(){Hi.start()}let Hi=new vd;Hi.setAnimationLoop(ep),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(y){gl=y,nt.setAnimationLoop(y),y===null?Hi.stop():Hi.start()},nt.addEventListener("sessionstart",Ah),nt.addEventListener("sessionend",Rh),this.render=function(y,D){if(D!==void 0&&D.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;B!==null&&B.renderStart(y,D);let W=nt.enabled===!0&&nt.isPresenting===!0,V=P!==null&&(Y===null||W)&&P.begin(C,Y);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(D),D=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(C,y,D,Y),b=Z.get(y,S.length),b.init(D),b.state.textureUnits=kt.getTextureUnits(),S.push(b),ae.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ne.setFromArrayCamera(D):Pt.setFromProjectionMatrix(ae,fn,D.reversedDepth),Ne=this.localClippingEnabled,re=j.init(this.clippingPlanes,Ne),R=lt.get(y,x.length),R.init(),x.push(R),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=C.xr.getDepthSensingMesh();wt!==null&&xl(wt,D,-1/0,C.sortObjects)}xl(y,D,0,C.sortObjects),R.finish(),B!==null&&B.updateLights(b.state.lightsArray),C.sortObjects===!0&&R.sort(Bt,$),cn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,cn&&bt.addToRenderList(R,y),this.info.autoReset===!0&&this.info.reset(),re===!0&&j.beginShadows();let G=b.state.shadowsArray;if(at.render(G,y,D),re===!0&&j.endShadows(),(V&&P.hasRenderPass())===!1){let wt=R.opaque,ht=R.transmissive;if(b.setupLights(),D.isArrayCamera){let _t=D.cameras;if(ht.length>0)for(let It=0,Ut=_t.length;It<Ut;It++){let Jt=_t[It];Ih(wt,ht,y,Jt)}cn&&bt.render(y);for(let It=0,Ut=_t.length;It<Ut;It++){let Jt=_t[It];Ch(R,y,Jt,Jt.viewport)}}else ht.length>0&&Ih(wt,ht,y,D),cn&&bt.render(y),Ch(R,y,D)}Y!==null&&z===0&&(kt.updateMultisampleRenderTarget(Y),kt.updateRenderTargetMipmap(Y)),V&&P.end(C),y.isScene===!0&&y.onAfterRender(C,y,D),ut.resetDefaultState(),X=-1,J=null,S.pop(),S.length>0?(b=S[S.length-1],kt.setTextureUnits(b.state.textureUnits),re===!0&&j.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?R=x[x.length-1]:R=null,B!==null&&B.renderEnd()};function xl(y,D,W,V){if(y.visible===!1)return;if(y.layers.test(D.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(D);else if(y.isLight)b.pushLight(y),y.castShadow&&b.pushShadow(y);else if(y.isSprite){let wt=D.isArrayCamera?ne:Pt;if(!y.frustumCulled||y.intersectsFrustum(wt)){V&&Ue.setFromMatrixPosition(y.matrixWorld).applyMatrix4(ae);let ht=tt.update(y),_t=y.material;_t.visible&&R.push(y,ht,_t,W,Ue.z,null,D)}}else if(y.isMesh||y.isLine||y.isPoints){let wt=D.isArrayCamera?ne:Pt;if(!y.frustumCulled||y.intersectsFrustum(wt)){let ht=tt.update(y),_t=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Ue.copy(y.boundingSphere.center)):(ht.boundingSphere===null&&ht.computeBoundingSphere(),Ue.copy(ht.boundingSphere.center)),Ue.applyMatrix4(y.matrixWorld).applyMatrix4(ae)),Array.isArray(_t)){let It=ht.groups;for(let Ut=0,Jt=It.length;Ut<Jt;Ut++){let Tt=It[Ut],$t=_t[Tt.materialIndex];$t&&$t.visible&&R.push(y,ht,$t,W,Ue.z,Tt,D)}}else _t.visible&&R.push(y,ht,_t,W,Ue.z,null,D)}}}let ct=y.children;for(let wt=0,ht=ct.length;wt<ht;wt++)xl(ct[wt],D,W,V)}function Ch(y,D,W,V){let{opaque:G,transmissive:ct,transparent:wt}=y;b.setupLightsView(W),re===!0&&j.setGlobalState(C.clippingPlanes,W),V&&ot.viewport(dt.copy(V)),G.length>0&&Wr(G,D,W),ct.length>0&&Wr(ct,D,W),wt.length>0&&Wr(wt,D,W),ot.buffers.depth.setTest(!0),ot.buffers.depth.setMask(!0),ot.buffers.color.setMask(!0),ot.setPolygonOffset(!1)}function Ih(y,D,W,V){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[V.id]===void 0){let Tt=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[V.id]=new nn(1,1,{generateMipmaps:!0,type:Tt?Pn:rn,minFilter:Cn,samples:Math.max(4,me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Kt.workingColorSpace})}let ct=b.state.transmissionRenderTarget[V.id],wt=V.viewport||dt;ct.setSize(wt.z*C.transmissionResolutionScale,wt.w*C.transmissionResolutionScale);let ht=C.getRenderTarget(),_t=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ct),C.getClearColor(K),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),cn&&bt.render(W);let Ut=C.toneMapping;C.toneMapping=Xn;let Jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),b.setupLightsView(V),re===!0&&j.setGlobalState(C.clippingPlanes,V),Wr(y,W,V),kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct),pe.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let $t=0,ve=D.length;$t<ve;$t++){let le=D[$t],{object:oe,geometry:ze,material:Et,group:Ye}=le;if(Et.side===Be&&oe.layers.test(V.layers)){let ee=Et.side;Et.side=Ke,Et.needsUpdate=!0,Ph(oe,W,V,ze,Et,Ye),Et.side=ee,Et.needsUpdate=!0,Tt=!0}}Tt===!0&&(kt.updateMultisampleRenderTarget(ct),kt.updateRenderTargetMipmap(ct))}C.setRenderTarget(ht,_t,It),C.setClearColor(K,ft),Jt!==void 0&&(V.viewport=Jt),C.toneMapping=Ut}function Wr(y,D,W){let V=D.isScene===!0?D.overrideMaterial:null;for(let G=0,ct=y.length;G<ct;G++){let wt=y[G],{object:ht,geometry:_t,group:It}=wt,Ut=wt.material;Ut.allowOverride===!0&&V!==null&&(Ut=V),ht.layers.test(W.layers)&&Ph(ht,D,W,_t,Ut,It)}}function Ph(y,D,W,V,G,ct){B!==null&&G.isNodeMaterial&&B.setObject(y,G),y.onBeforeRender(C,D,W,V,G,ct),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(C,D,W,V,y,ct),G.transparent===!0&&G.side===Be&&G.forceSinglePass===!1?(G.side=Ke,G.needsUpdate=!0,C.renderBufferDirect(W,D,V,G,y,ct),G.side=pn,G.needsUpdate=!0,C.renderBufferDirect(W,D,V,G,y,ct),G.side=Be):C.renderBufferDirect(W,D,V,G,y,ct),y.onAfterRender(C,D,W,V,G,ct)}function Lh(y){let D=0;for(let W of y)W.texture!==null&&D++;return D}function $s(y,D,W){D.isScene!==!0&&(D=Qe);let V=Dt.get(y),G=b.state.lights,ct=b.state.shadowsArray,wt=G.state.version,ht=Q.getParameters(y,G.state,ct,D,W,b.state.lightProbeGridArray),_t=Q.getProgramCacheKey(ht),It=V.programs;V.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let Ut=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;V.envMap=T.get(y.envMap||V.environment,Ut),V.envMapRotation=V.environment!==null&&y.envMap===null?D.environmentRotation:y.envMapRotation,It===void 0&&(y.addEventListener("dispose",Xt),It=new Map,V.programs=It,V.programVariants=new Map);let Jt=It.get(_t);if(Jt!==void 0){if(V.currentProgram===Jt&&V.lightsStateVersion===wt)return Nh(y,ht),Jt}else ht.uniforms=Q.getUniforms(y),B!==null&&y.isNodeMaterial&&B.build(y,W,ht),y.onBeforeCompile(ht,C),Jt=Q.acquireProgram(ht,_t),It.set(_t,Jt),V.uniforms=ht.uniforms;let Tt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=j.uniform),Nh(y,ht),V.needsLights=rp(y),V.lightsStateVersion=wt,V.needsLights&&(Tt.ambientLightColor.value=G.state.ambient,Tt.sunLights.value=G.state.sun,Tt.sunLightShadows.value=G.state.sunShadow,Tt.directionalLights.value=G.state.directional,Tt.directionalLightShadows.value=G.state.directionalShadow,Tt.spotLights.value=G.state.spot,Tt.spotLightShadows.value=G.state.spotShadow,Tt.rectAreaLights.value=G.state.rectArea,Tt.ltc_1.value=G.state.rectAreaLTC1,Tt.ltc_2.value=G.state.rectAreaLTC2,Tt.pointLights.value=G.state.point,Tt.pointLightShadows.value=G.state.pointShadow,Tt.hemisphereLights.value=G.state.hemi,Tt.sunShadowMatrix.value=G.state.sunShadowMatrix,Tt.sunShadowCascade.value=G.state.sunShadowCascade,Tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Tt.spotLightMatrix.value=G.state.spotLightMatrix,Tt.spotLightMap.value=G.state.spotLightMap,Tt.pointShadowMatrix.value=G.state.pointShadowMatrix),V.numLightProbeGrids=Lh(b.state.lightProbeGridArray),V.currentProgram=Jt,V.uniformsList=null,Jt}function np(y,D,W,V,G){let ct=Dt.get(y),wt=ct.currentProgram.id+","+V+","+G,ht=ct.programVariants.get(wt);return ht===void 0?(ht=$s(y,D,W),ct.programVariants.set(wt,ht)):(ct.currentProgram=ht,ct.uniformsList=null,ct.outputColorSpace=V,ct.toneMapping=G),ht}function Dh(y){if(y.uniformsList===null){let D=y.currentProgram.getUniforms();y.uniformsList=Fs.seqWithValue(D.seq,y.uniforms)}return y.uniformsList}function Nh(y,D){let W=Dt.get(y);W.outputColorSpace=D.outputColorSpace,W.batching=D.batching,W.batchingColor=D.batchingColor,W.instancing=D.instancing,W.instancingColor=D.instancingColor,W.instancingMorph=D.instancingMorph,W.skinning=D.skinning,W.morphTargets=D.morphTargets,W.morphNormals=D.morphNormals,W.morphColors=D.morphColors,W.morphTargetsCount=D.morphTargetsCount,W.numClippingPlanes=D.numClippingPlanes,W.numIntersection=D.numClipIntersection,W.vertexAlphas=D.vertexAlphas,W.vertexTangents=D.vertexTangents,W.toneMapping=D.toneMapping}function ip(y,D,W,V,G){D.isScene!==!0&&(D=Qe),kt.resetTextureUnits();let ct=D.fog,wt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,ht=Y===null?C.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Kt.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,It=T.get(V.envMap||wt,_t),Ut=V.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Tt=!!W.morphAttributes.position,$t=!!W.morphAttributes.normal,ve=!!W.morphAttributes.color,le=Xn;V.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(le=C.toneMapping);let oe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ze=oe!==void 0?oe.length:0,Et=Dt.get(V),Ye=b.state.lights;if(re===!0&&(Ne===!0||y!==J)){let he=y===J&&V.id===X;j.setState(V,y,he)}let ee=!1,Gi=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ye.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==It||V.fog===!0&&Et.fog!==ct||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==j.numPlanes||Et.numIntersection!==j.numIntersection)||Et.vertexAlphas!==Ut||Et.vertexTangents!==Jt||Et.morphTargets!==Tt||Et.morphNormals!==$t||Et.morphColors!==ve||Et.morphTargetsCount!==ze||Et.numLightProbeGrids!==Lh(b.state.lightProbeGridArray)?ee=!0:(Et.outputColorSpace!==ht||Et.toneMapping!==le)&&(Gi=!0):(ee=!0,Et.__version=V.version);let ke=Et.currentProgram;(ee===!0||Gi===!0)&&(ke=Gi===!0?np(V,D,G,ht,le):$s(V,D,G),B&&V.isNodeMaterial&&B.onUpdateProgram(V,ke,Et));let Xr=!1,yi=!1,Wi=!1,Qt=ke.getUniforms(),De=Et.uniforms;if(ot.useProgram(ke.program)&&(Xr=!0,yi=!0,Wi=!0),V.id!==X&&(X=V.id,yi=!0),Xr||J!==y){ot.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Qt.setValue(U,"projectionMatrix",y.projectionMatrix),Qt.setValue(U,"viewMatrix",y.matrixWorldInverse);let Ce=Qt.map.cameraPosition;Ce!==void 0&&Ce.setValue(U,_n.setFromMatrixPosition(y.matrixWorld)),me.logarithmicDepthBuffer&&Qt.setValue(U,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Qt.setValue(U,"isOrthographic",y.isOrthographicCamera===!0),J!==y&&(J=y,yi=!0,Wi=!0)}if(Et.needsLights&&(Ye.state.sunShadowMap.length>0&&Qt.setValue(U,"sunShadowMap",Ye.state.sunShadowMap,kt),Ye.state.directionalShadowMap.length>0&&Qt.setValue(U,"directionalShadowMap",Ye.state.directionalShadowMap,kt),Ye.state.spotShadowMap.length>0&&Qt.setValue(U,"spotShadowMap",Ye.state.spotShadowMap,kt),Ye.state.pointShadowMap.length>0&&Qt.setValue(U,"pointShadowMap",Ye.state.pointShadowMap,kt)),G.isSkinnedMesh){Qt.setOptional(U,G,"bindMatrix"),Qt.setOptional(U,G,"bindMatrixInverse");let he=G.skeleton;he&&(he.boneTexture===null&&he.computeBoneTexture(),Qt.setValue(U,"boneTexture",he.boneTexture,kt))}G.isBatchedMesh&&(Qt.setOptional(U,G,"batchingTexture"),Qt.setValue(U,"batchingTexture",G._matricesTexture,kt),Qt.setOptional(U,G,"batchingIdTexture"),Qt.setValue(U,"batchingIdTexture",G._indirectTexture,kt),Qt.setOptional(U,G,"batchingColorTexture"),G._colorsTexture!==null&&Qt.setValue(U,"batchingColorTexture",G._colorsTexture,kt));let yn=W.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&I.update(G,W,ke),(yi||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,Qt.setValue(U,"receiveShadow",G.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(De.envMapIntensity.value=D.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Dg()),yi){if(Qt.setValue(U,"toneMappingExposure",C.toneMappingExposure),Et.needsLights&&sp(De,Wi),ct&&V.fog===!0&&rt.refreshFogUniforms(De,ct),rt.refreshMaterialUniforms(De,V,pt,Ct,b.state.transmissionRenderTarget[y.id]),Et.needsLights&&Et.numLightProbeGrids>0){let he=w,Ce=0;for(let Un of b.state.lightProbeGridArray)Un.texture!==null&&(he.textures[Ce]=Un.texture,he.min[Ce]=Un.boundingBox.min,he.max[Ce]=Un.boundingBox.max,he.resolution[Ce]=Un.resolution,he.intensity[Ce]=Un.intensity,Ce++);for(let Un in he)he[Un].length=Ce;De.probesSH.value=he.textures,De.probesMin.value=he.min,De.probesMax.value=he.max,De.probesResolution.value=he.resolution,De.probesIntensity.value=he.intensity}Fs.upload(U,Dh(Et),De,kt)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Fs.upload(U,Dh(Et),De,kt),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Qt.setValue(U,"center",G.center),Qt.setValue(U,"modelViewMatrix",G.modelViewMatrix),Qt.setValue(U,"normalMatrix",G.normalMatrix),Qt.setValue(U,"modelMatrix",G.matrixWorld),V.uniformsGroups!==void 0){let he=V.uniformsGroups;for(let Ce=0,Un=he.length;Ce<Un;Ce++){let Fh=he[Ce];mt.update(Fh,ke),mt.bind(Fh,ke)}}return ke}function sp(y,D){y.ambientLightColor.needsUpdate=D,y.sunLights.needsUpdate=D,y.sunLightShadows.needsUpdate=D,y.directionalLights.needsUpdate=D,y.directionalLightShadows.needsUpdate=D,y.pointLights.needsUpdate=D,y.pointLightShadows.needsUpdate=D,y.spotLights.needsUpdate=D,y.spotLightShadows.needsUpdate=D,y.rectAreaLights.needsUpdate=D,y.hemisphereLights.needsUpdate=D}function rp(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return H},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(y,D,W){let V=Dt.get(y);V.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Dt.get(y.texture).__webglTexture=D,Dt.get(y.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:W,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,D){let W=Dt.get(y);W.__webglFramebuffer=D,W.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(y,D=0,W=0){Y=y,H=D,z=W;let V=null,G=!1,ct=!1;if(y){let ht=Dt.get(y);if(ht.__useDefaultFramebuffer!==void 0){ot.bindFramebuffer(U.FRAMEBUFFER,ht.__webglFramebuffer),dt.copy(y.viewport),yt.copy(y.scissor),Wt=y.scissorTest,ot.viewport(dt),ot.scissor(yt),ot.setScissorTest(Wt),X=-1;return}else if(ht.__webglFramebuffer===void 0)kt.setupRenderTarget(y);else if(ht.__hasExternalTextures)kt.rebindTextures(y,Dt.get(y.texture).__webglTexture,Dt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ut=y.depthTexture;if(ht.__boundDepthTexture!==Ut){if(Ut!==null&&Dt.has(Ut)&&(y.width!==Ut.image.width||y.height!==Ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(y)}}let _t=y.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);let It=Dt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(It[D])?V=It[D][W]:V=It[D],G=!0):y.samples>0&&kt.useMultisampledRTT(y)===!1?V=Dt.get(y).__webglMultisampledFramebuffer:Array.isArray(It)?V=It[W]:V=It,dt.copy(y.viewport),yt.copy(y.scissor),Wt=y.scissorTest}else dt.copy(it).multiplyScalar(pt).round(),yt.copy(St).multiplyScalar(pt).round(),Wt=vt;if(W!==0&&(V=L),ot.bindFramebuffer(U.FRAMEBUFFER,V)&&ot.drawBuffers(y,V),ot.viewport(dt),ot.scissor(yt),ot.setScissorTest(Wt),G){let ht=Dt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+D,ht.__webglTexture,W)}else if(ct){let ht=D;for(let _t=0;_t<y.textures.length;_t++){let It=Dt.get(y.textures[_t]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+_t,It.__webglTexture,W,ht)}}else if(y!==null&&W!==0){let ht=Dt.get(y.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ht.__webglTexture,W)}X=-1};function Uh(y){let D=Dt.get(y);return(D.__readFormat!==y.format||D.__readType!==y.type)&&(D.__readFormat=y.format,D.__readType=y.type,D.__formatReadable=me.textureFormatReadable(y.format),D.__typeReadable=me.textureTypeReadable(y.type)),D}this.readRenderTargetPixels=function(y,D,W,V,G,ct,wt,ht=0){if(!(y&&y.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt]),Array.isArray(_t)&&(_t=_t[0]),_t){let It=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);try{let Ut=y.textures[ht],Jt=Ut.format,Tt=Ut.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let $t=Uh(Ut);if($t.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($t.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=y.width-V&&W>=0&&W<=y.height-G&&U.readPixels(D,W,V,G,st.convert(Jt),st.convert(Tt),ct)}finally{ot.bindFramebuffer(U.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(y,D,W,V,G,ct,wt,ht=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Dt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(_t=_t[wt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(D>=0&&D<=y.width-V&&W>=0&&W<=y.height-G){let It=ot.getBoundFramebuffer(U.READ_FRAMEBUFFER);ot.bindFramebuffer(U.READ_FRAMEBUFFER,_t);let Ut=y.textures[ht],Jt=Ut.format,Tt=Ut.type;y.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ht);let $t=Uh(Ut);if($t.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($t.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(D,W,V,G,st.convert(Jt),st.convert(Tt),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),ot.bindFramebuffer(U.READ_FRAMEBUFFER,It);let le=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Wu(U,le,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ve),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ve),U.deleteSync(le),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,D=null,W=0){let V=Math.pow(2,-W),G=Math.floor(y.image.width*V),ct=Math.floor(y.image.height*V),wt=D!==null?D.x:0,ht=D!==null?D.y:0;kt.setTexture2D(y,0),ot.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,wt,ht,G,ct),ot.unbindTexture()},this.copyTextureToTexture=function(y,D,W=null,V=null,G=0,ct=0){let wt,ht,_t,It,Ut,Jt,Tt,$t,ve,le=y.isCompressedTexture?y.mipmaps[ct]:y.image;if(W!==null)wt=W.max.x-W.min.x,ht=W.max.y-W.min.y,_t=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,Ut=W.min.y,Jt=W.isBox3?W.min.z:0;else{let Qt=Math.pow(2,-G);wt=Math.floor(y.width*Qt),ht=Math.floor(y.height*Qt),y.isDataArrayTexture?_t=le.depth:y.isData3DTexture?_t=Math.floor(le.depth*Qt):_t=1,It=0,Ut=0,Jt=0}V!==null?(Tt=V.x,$t=V.y,ve=V.z):(Tt=0,$t=0,ve=0);let oe=st.convert(D.format),ze=st.convert(D.type),Et;D.isData3DTexture?(kt.setTexture3D(D,0),Et=U.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(kt.setTexture2DArray(D,0),Et=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(D,0),Et=U.TEXTURE_2D),ot.activeTexture(U.TEXTURE0),ot.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,D.flipY),ot.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ot.pixelStorei(U.UNPACK_ALIGNMENT,D.unpackAlignment);let Ye=ot.getParameter(U.UNPACK_ROW_LENGTH),ee=ot.getParameter(U.UNPACK_IMAGE_HEIGHT),Gi=ot.getParameter(U.UNPACK_SKIP_PIXELS),ke=ot.getParameter(U.UNPACK_SKIP_ROWS),Xr=ot.getParameter(U.UNPACK_SKIP_IMAGES);ot.pixelStorei(U.UNPACK_ROW_LENGTH,le.width),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,le.height),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,It),ot.pixelStorei(U.UNPACK_SKIP_ROWS,Ut),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Jt);let yi=y.isDataArrayTexture||y.isData3DTexture,Wi=D.isDataArrayTexture||D.isData3DTexture;if(y.isDepthTexture){let Qt=Dt.get(y),De=Dt.get(D),yn=Dt.get(Qt.__renderTarget),he=Dt.get(De.__renderTarget);ot.bindFramebuffer(U.READ_FRAMEBUFFER,yn.__webglFramebuffer),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let Ce=0;Ce<_t;Ce++)yi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(y).__webglTexture,G,Jt+Ce),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Dt.get(D).__webglTexture,ct,ve+Ce)),U.blitFramebuffer(It,Ut,It+wt,Ut+ht,Tt,$t,Tt+wt,$t+ht,U.DEPTH_BUFFER_BIT,U.NEAREST);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Dt.has(y)){let Qt=Dt.get(y),De=Dt.get(D);ot.bindFramebuffer(U.READ_FRAMEBUFFER,E),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,N);for(let yn=0;yn<_t;yn++)yi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Qt.__webglTexture,G,Jt+yn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Qt.__webglTexture,G),Wi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,De.__webglTexture,ct,ve+yn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,De.__webglTexture,ct),G!==0?U.blitFramebuffer(It,Ut,It+wt,Ut+ht,Tt,$t,Tt+wt,$t+ht,U.COLOR_BUFFER_BIT,U.NEAREST):Wi?U.copyTexSubImage3D(Et,ct,Tt,$t,ve+yn,It,Ut,wt,ht):U.copyTexSubImage2D(Et,ct,Tt,$t,It,Ut,wt,ht);ot.bindFramebuffer(U.READ_FRAMEBUFFER,null),ot.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Wi?y.isDataTexture||y.isData3DTexture?U.texSubImage3D(Et,ct,Tt,$t,ve,wt,ht,_t,oe,ze,le.data):D.isCompressedArrayTexture?U.compressedTexSubImage3D(Et,ct,Tt,$t,ve,le.width,le.height,_t,oe,le.data):U.texSubImage3D(Et,ct,Tt,$t,ve,wt,ht,_t,oe,ze,le):y.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,ct,Tt,$t,wt,ht,oe,ze,le.data):y.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,ct,Tt,$t,le.width,le.height,oe,le.data):U.texSubImage2D(U.TEXTURE_2D,ct,Tt,$t,wt,ht,oe,ze,le);ot.pixelStorei(U.UNPACK_ROW_LENGTH,Ye),ot.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),ot.pixelStorei(U.UNPACK_SKIP_PIXELS,Gi),ot.pixelStorei(U.UNPACK_SKIP_ROWS,ke),ot.pixelStorei(U.UNPACK_SKIP_IMAGES,Xr),ct===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&U.generateMipmap(Et),ot.unbindTexture()},this.initRenderTarget=function(y){Dt.get(y).__webglFramebuffer===void 0&&kt.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?kt.setTextureCube(y,0):y.isData3DTexture?kt.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?kt.setTexture2DArray(y,0):kt.setTexture2D(y,0),ot.unbindTexture()},this.resetState=function(){H=0,z=0,Y=null,ot.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var Id=`
uniform vec4 uUvR;
#ifdef LM
attribute vec2 lmuv; varying vec2 vLm;
#endif
#ifdef VL
attribute vec3 v0; attribute vec3 v1; attribute vec3 v2; varying vec3 vA; varying vec3 vB; varying vec3 vC;
#endif
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
void main(){
  vUv = uUvR.xy + uv * uUvR.zw;
#ifdef LM
  vLm = lmuv;
#endif
#ifdef VL
  vA = v0; vB = v1; vC = v2;
#endif
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}`,Zn=`
uniform float uT;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
`,Pd=`
uniform vec3 uTint; uniform float uCandle, uFire, uBase, uOut, uRough, uF0, uMetal, uPaper, uExpo;
uniform vec3 uK; uniform vec4 uFl[8]; uniform sampler2D uEnv; uniform float uEnvMix;
#ifdef TILE
uniform sampler2D map;
#endif
#ifdef LM
uniform sampler2D lm0, lm1, lm2; varying vec2 vLm;
#endif
#ifdef VL
varying vec3 vA; varying vec3 vB; varying vec3 vC;
#endif
#ifdef SCROLL
uniform sampler2D sign;
#endif
#ifdef SIGN
uniform sampler2D sign; uniform vec3 uInk; uniform vec2 uTexel; uniform float uGild;
#endif
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
${Zn}
const vec3 WARM = vec3(1.0, 0.56, 0.23);
vec3 dec(vec3 e, float k){ e *= e; return k * e / max(vec3(1.0) - e, vec3(0.004)); }
vec3 envAt(vec3 r, float lod){ vec2 p = vec2(atan(r.x, -r.z) * 0.15915494 + 0.5, 0.5 + asin(clamp(r.y, -1.0, 1.0)) * 0.31830989); return dec(textureLod(uEnv, p, lod).rgb, 1.0); }
void main(){
  vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vW);
  vec3 L = vec3(0.0);
#ifdef LM
  L = dec(texture2D(lm0, vLm).rgb, uK.x);
  #ifdef OUTSIDE
  L *= uOut;
  #else
  L *= uBase;
  L += dec(texture2D(lm1, vLm).rgb, uK.y) * uCandle + dec(texture2D(lm2, vLm).rgb, uK.z) * uFire;
  #endif
#endif
#ifdef VL
  L = dec(vA, uK.x);
  #ifdef OUTSIDE
  L *= uOut;
  #else
  L *= uBase;
  L += dec(vB, uK.y) * uCandle + dec(vC, uK.z) * uFire;
  #endif
#endif
  vec3 alb = uTint;
#ifdef TILE
  alb *= texture2D(map, vUv).rgb;
#endif
#ifdef SCROLL
  { float sx = step(0.0, vW.x); vec2 q = vec2((vW.x - mix(-2.3, 2.3, sx)) / 0.50 + 0.5, (vW.y - 1.275) / 1.55);
    alb = mix(alb, vec3(0.020, 0.016, 0.014), texture2D(sign, vec2((clamp(q.x, 0.0, 1.0) + sx) * 0.5, q.y)).r * 0.90 * step(abs(vN.x), 0.5)); }
#endif
  float metal = uMetal, rough = uRough;
#ifdef SIGN
  vec4 s = texture2D(sign, vUv);
  #ifdef PHOTO
  alb = s.rgb;
  #ifdef PRINT
  float hue = max(s.r, max(s.g, s.b)) - min(s.r, min(s.g, s.b));
  L = mix(L, dot(L, vec3(0.2126, 0.7152, 0.0722)) * vec3(1.18, 1.10, 0.98), 0.86 * (1.0 - smoothstep(0.015, 0.07, hue)));
  #endif
  #else
  float m = s.r;
  alb = mix(alb, uInk, m * (uGild > 0.5 ? 1.0 : 0.93));
  if(uGild > 0.5){
    vec2 g = vec2(texture2D(sign, vUv + vec2(uTexel.x, 0.0)).g - texture2D(sign, vUv - vec2(uTexel.x, 0.0)).g,
                  texture2D(sign, vUv + vec2(0.0, uTexel.y)).g - texture2D(sign, vUv - vec2(0.0, uTexel.y)).g);
    N = normalize(N - vec3(g.x, g.y, 0.0) * 1.5);
    rough = mix(rough, 0.34, m);
  #ifdef OUTSIDE
    L *= 1.0 + m * (0.9 + 1.6 * clamp(-g.y, -0.5, 0.9));                       // gilding under the two lanterns
  #else
    metal = m * 0.80; L *= 1.0 + 1.1 * clamp(-g.y, -0.55, 0.9) * m;
  #endif
  }
  #endif
#endif
  vec3 c = alb * L * (1.0 - metal * 0.88);
#ifdef GLOSS
  vec3 f0 = mix(vec3(uF0), alb, metal);
  float nv = max(dot(N, V), 0.0), fr = pow(1.0 - nv, 5.0);
  vec3 F = f0 + (max(vec3(1.0 - rough), f0) - f0) * fr;
  vec3 R = reflect(-V, N);
  float lit = clamp(dot(L, vec3(0.6)) * 9.0, 0.15, 1.0);
  c += envAt(R, rough * 6.5) * F * uEnvMix * (0.08 + 0.92 * min(uCandle, 1.0)) * mix(lit, 1.0, metal * 0.6);
  float a = rough * rough, a2 = a * a, nv1 = max(nv, 0.05);
  for(int i = 0; i < 6; i++){
    vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.003); l *= inversesqrt(d2);
    vec3 H = normalize(l + V); float nh = max(dot(N, H), 0.0), nl = max(dot(N, l), 0.0), vh = max(dot(V, H), 0.0);
    float q = nh * nh * (a2 - 1.0) + 1.0, D = a2 / (3.1416 * q * q), G = 0.5 / max(mix(2.0 * nl * nv1, nl + nv1, a), 0.02);
    c += WARM * (f0 + (1.0 - f0) * pow(1.0 - vh, 5.0)) * (uFl[i].w / (12.566 * d2) * nl * min(D * G, 40.0)) * mix(lit, 1.0, metal);
  }
#endif
#ifdef PAPERGLOW
  float sd = step(1.6, abs(vW.x)); vec2 gp = mix(vec2(vW.x * 0.50, (vW.y - 1.18) * 0.62), vec2((abs(vW.x) - 2.25) * 0.75, (vW.y - 1.55) * 0.85), sd);
  c += alb * vec3(1.0, 0.47, 0.155) * uPaper * (0.035 + mix(0.30, 0.42, sd) * exp(-dot(gp, gp) * 2.3)) * (0.92 + 0.08 * sin(uT * 2.1) * sin(uT * 3.3 + 1.0));
#endif
#ifdef LANTERN
  float f = pow(max(dot(N, V), 0.0), 0.55), vv = vUv.y;
  vec3 ink = texture2D(sign, vUv).rgb;
  c = ink * alb * vec3(1.0, 0.68, 0.38) * uPaper * 0.72 * mix(0.26, 1.0, f) * (0.62 + 0.55 * sin(3.1416 * clamp(vv * 0.92 + 0.02, 0.0, 1.0)));
#endif
#ifdef WAX
  c += alb * vec3(1.0, 0.50, 0.17) * uCandle * 0.55 * smoothstep(-0.13, 0.0, vUv.y);
#endif
#ifdef EMBER
  float e = fbm(vW.xz * 34.0 + uT * 0.05), g = smoothstep(0.42, 0.72, e + 0.10 * sin(uT * 1.7 + e * 20.0));
  c = alb * L * 0.35 + vec3(1.0, 0.17, 0.02) * g * (0.05 + 0.55 * min(uFire, 1.2));
#endif
  c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0) * uExpo;
  c += (hash(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) * 0.0016;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;var Xe=(i,t,e)=>new O(i,e,-t),Ht={uT:{value:0},uBase:{value:2.3},uOut:{value:1.22},uCandle:{value:0},uFire:{value:0},uPaper:{value:0},uExpo:{value:1},uK:{value:new O(.1,.22,.14)},uFl:{value:Array.from({length:8},()=>new se(0,1,0,0))},uEnv:{value:null},uEnvMix:{value:0}},Ld={wood_dark:"wood_dark",wood_door:"wood_door",wood_table:"wood_table",floor:"floor",greybrick:"greybrick",plaster:"plaster",cloth:"cloth",paper:"paper",stone:"stone",tile:"stone",carve_skirt:"carve_skirt",carve_band:"carve_band",carve_band_dark:"carve_band_dark",carve_meander:"carve_meander",altarcloth:"altarcloth",winpaper:"paper",lantern:"paper",scroll:"paper",txt_couplet_r:"paper",txt_couplet_l:"paper",txt_notice:"paper"},te=(i,t,e)=>new Yt().setRGB(i,t,e,Vn),Ng={bronze:[te(.44,.245,.09),.32,.04,1],gold:[te(.8,.55,.22),.32,.04,1],iron:[te(.06,.055,.052),.55,.04,.5],porcelain:[te(.78,.78,.74),.16,.045,0],cobalt:[te(.1,.17,.36),.18,.045,0],wax:[te(.86,.8,.66),.45,.035,0],petal:[te(.86,.85,.78)],petalin:[te(.8,.74,.42)],leaf:[te(.09,.15,.06),.5,.03,0],stem:[te(.13,.2,.08)],orange:[te(.62,.15,.003),.46,.02,0],apple:[te(.3,.01,.005),.26,.03,0],ash:[te(.36,.33,.3)],straw:[te(.45,.33,.17)],indigo:[te(.05,.075,.13)],incense:[te(.4,.07,.05)],cord:[te(.16,.05,.04)],ember:[te(.1,.05,.03)],joss:[te(.6,.48,.26)],wood_table:[te(1,1,1),.36,.04,0],wood_dark:[te(1,1,1),.52,.03,0],carve_band_dark:[te(1,1,1),.45,.03,0],carve_meander:[te(1,1,1),.4,.04,0],tile:[te(.42,.42,.44)],txt_plaque_out:[te(.03,.022,.019),.42,.04,0],txt_plaque_in:[te(.03,.022,.019),.38,.04,0],txt_tablet:[te(.075,.022,.014),.36,.04,0],winpaper:[te(.52,.44,.31)],scroll:[te(.8,.76,.68)]},Ug=new Set(["cloth","petal","leaf","altarcloth","petalin"]),$o=new Set(["facade","side","eave","yard","leafL","leafR","lbL","lbR","fbars","facade_paper","leafL_paper","leafR_paper","notice"]),Fg=te(.86,.6,.25),Dd=te(.018,.013,.011),Og=()=>{let i=new Cs(new Uint8Array([0,0,0,255]),1,1);return i.needsUpdate=!0,i},Ui=Og();async function Vc(i){let t=new Uint8Array(i);return t[0]!==31||t[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var Zo=class{constructor(t,e){this.base=t,this.root=new ce,this.out=new ce,this.hall=new ce,this.leafL=new ce,this.leafR=new ce,this.root.add(this.out,this.hall,this.leafL,this.leafR),this.root.rotation.x=-Math.PI/2,this.tex={},this.mats={},this.signs={},this.aniso=e,this.pend=[]}image(t,{srgb:e=!1,repeat:n=!1,mip:s=!0}={}){let r=new Oe;r.colorSpace=e?Ie:an,n&&(r.wrapS=r.wrapT=Ei),r.generateMipmaps=s,r.minFilter=s?Cn:Fe,r.anisotropy=s?this.aniso:1;let a=new Image;return a.decoding="async",a.src=this.base+t,this.pend.push((a.decode?a.decode():new Promise((o,l)=>{a.onload=o,a.onerror=l})).then(()=>{r.image=a,r.needsUpdate=!0})),r}tile(t){return this.tex[t]||=this.image(`tex_${t}.webp`,{srgb:!0,repeat:!0})}light(t,e){let n=`lm_${t}_${e}`;return this.tex[n]||=this.image(`${n}.webp`,{mip:!1})}material(t,e,n){let s=t+"|"+(n||($o.has(e)?"vo":e==="lanterns"?"la":"vi"));if(this.mats[s])return this.mats[s];let r=Ng[t]||[te(1,1,1)],a={},o={...Ht,uUvR:{value:new se(0,0,1,1)},uTint:{value:r[0]},uRough:{value:r[1]??1},uF0:{value:r[2]??0},uMetal:{value:r[3]??0}};if($o.has(e)&&(a.OUTSIDE=1),Ld[t]&&(a.TILE=1,o.map={value:this.tile(Ld[t])}),n?(a.LM=1,o.lm0={value:this.light(n,"base")},o.lm1={value:n==="out"?Ui:this.light(n,"candle")},o.lm2={value:n==="out"?Ui:this.light(n,"fire")}):e!=="lanterns"&&(a.VL=1),r[1]!==void 0&&!($o.has(e)&&!t.startsWith("txt")&&t!=="bronze"&&t!=="gold")&&(a.GLOSS=1),t.startsWith("txt_")){a.SIGN=1,o.sign={value:Ui},o.uTexel={value:new Vt(1/512,1/512)};let c=t.includes("plaque")||t.includes("tablet");o.uGild={value:c?1:0},o.uInk={value:c?Fg:Dd},t==="txt_portrait"&&(a.PHOTO=a.PRINT=1),this.signs[t.slice(4)]=o}t==="scroll"&&(a.SCROLL=1,o.sign={value:Ui},o.uTexel={value:new Vt},this.signs.scrolls=o),t==="winpaper"&&(a.PAPERGLOW=1),t==="lantern"&&(a.LANTERN=1,a.SIGN=1,a.PHOTO=1,o.sign={value:Ui},o.uTexel={value:new Vt},o.uGild={value:0},o.uInk={value:Dd},this.signs.lantern=o),t==="wax"&&(a.WAX=1),t==="ember"&&(a.EMBER=1);let l=new de({vertexShader:Id,fragmentShader:Pd,uniforms:o,defines:a,side:Ug.has(t)?Be:pn});return l.name=s,this.mats[s]=l}async load(){let t=await Vc(await(await fetch(this.base+"hall.bin")).arrayBuffer()),e=new DataView(t),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n;this.meta=s.meta,Ht.uK.value.set(s.K.base,s.K.candle,s.K.fire);let a=1/s.S;for(let o of s.parts){let l=new Ee,c=(g,_,p,m,M)=>new Wn(new ai(new g(t,r+_,o.n*p),p),m,0,M);if(l.setAttribute("position",c(Int16Array,o.pos,4,3,!1)),l.setAttribute("normal",c(Int8Array,o.nor,4,3,!0)),l.setAttribute("uv",new xe(new Uint16Array(t,r+o.uvo,o.n*2),2,!0)),o.lm&&l.setAttribute("lmuv",new xe(new Uint16Array(t,r+o.lmo,o.n*2),2,!0)),o.vl)for(let g=0;g<3;g++)l.setAttribute("v"+g,c(Uint8Array,o.vl[g]??o.vl[0],4,3,!0));l.setIndex(new xe(new(o.i32?Uint32Array:Uint16Array)(t,r+o.ix,o.i),1));let h=this.material(o.m,o.o,o.lm),d=new jt(l,h),u=new se(...o.uv);d.scale.setScalar(a),d.name=o.o+":"+o.m,d.onBeforeRender=()=>{h.uniforms.uUvR.value.copy(u),h.uniformsNeedUpdate=!0},l.boundingSphere=null;let f=/^(leafL|lbL)/.test(o.o)?this.leafL:/^(leafR|lbR)/.test(o.o)?this.leafR:$o.has(o.o)?this.out:this.hall;if(o.o==="lanterns"){this.split(d,l,h,u,a);continue}f.add(d),o.o==="notice"&&(this.notice=d)}return this.leafL.position.set(-s.meta.hinge,0,0),this.leafR.position.set(s.meta.hinge,0,0),s.meta.flames.forEach(([o,l,c],h)=>{let d=Xe(o,l,c+.018);Ht.uFl.value[h].set(d.x,d.y,d.z,0)}),this}split(t,e,n,s,r){let a=e.index.array,o=e.attributes.position,l=[],c=[];for(let h=0;h<a.length;h+=3)(o.getY(a[h])<0?l:c).push(a[h],a[h+1],a[h+2]);for(let[h,d]of[[l,this.out],[c,this.hall]]){let u=e.clone();u.setIndex(h);let f=new jt(u,n);f.scale.setScalar(r),f.name="lantern",f.onBeforeRender=t.onBeforeRender,d.add(f)}}textures(){return Promise.all(this.pend)}sign(t,e,n,s){let r=this.signs[t];if(!r||!e)return;let a=r.sign.value;r.sign.value=e,n&&r.uTexel.value.set(1.6/n,1.6/s),a&&a!==Ui&&a.dispose()}};var Dn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,Hc=(i=1,t=1,e=0,n=1,s=1)=>{let r=new Ge(i,t,n,s);return r.translate(0,t/2+e,0),r},Gc="uniform vec4 uFl[8];",Qo={value:1};function Nd(i,t){let e=new Ps,n=Hc(2,1);e.index=n.index,e.attributes.position=n.attributes.position,e.instanceCount=i.flames.length,e.setAttribute("aI",new Ji(new Float32Array(i.flames.map((o,l)=>l)),1)),e.setAttribute("aS",new Ji(new Float32Array(i.flames.map(o=>o[3]>.9?1:.66)),1));let s=o=>new de({uniforms:{uFl:Ht.uFl,uT:Ht.uT,uP:{value:t},uDim:Qo},transparent:!0,depthWrite:!1,depthTest:!o,blending:Rn,vertexShader:`${Gc} attribute float aI, aS; varying vec2 p; varying float on, sd; uniform float uP, uT;
    void main(){ vec4 f = uFl[int(aI + 0.5)]; on = clamp(f.w / (uP * aS), 0.0, 1.4); sd = aI * 7.31; p = position.xy; vec3 c = f.xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x));
    ${o?"vec3 u = normalize(cross(d, r)); vec3 w = c + normalize(d) * 0.05 + (r * position.x + u * (position.y * 2.0 - 1.0)) * 0.36 * aS * (0.6 + 0.4 * on);":"float grow = smoothstep(0.0, 0.5, on); vec3 w = c + vec3(0.0, -0.017 * aS, 0.0) + r * position.x * 0.021 * aS * (0.5 + 0.5 * grow) + vec3(0.0, position.y * 0.074 * aS * (0.25 + 0.75 * grow) * (0.94 + 0.10 * sin(uT * 9.0 + sd) * sin(uT * 5.3 + sd * 2.0)), 0.0);"}
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); if(on < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:o?`varying vec2 p; varying float on, sd; uniform float uDim; void main(){ float r = length(vec2(p.x, p.y * 2.0 - 1.0)); float a = exp(-r * r * 7.0) * 0.050 + exp(-r * r * 60.0) * 0.16; a *= smoothstep(1.0, 0.55, r); gl_FragColor = vec4(vec3(1.0, 0.50, 0.18) * a * on * uDim, 1.0);${Dn}}`:`varying vec2 p; varying float on, sd; ${Zn} void main(){ float y = p.y; float sway = (vnoise(vec2(uT * 1.6 + sd, y * 1.4 - uT * 2.0)) - 0.5) * 0.75 + 0.12 * sin(uT * 2.3 + sd); float x = p.x - sway * y * y;
      float w = 0.62 * pow(clamp(y * 1.9 + 0.05, 0.0, 1.0), 0.55) * pow(clamp(1.0 - y, 0.0, 1.0), 0.72); float d = abs(x) / max(w, 0.001);
      float a = smoothstep(1.0, 0.45, d) * smoothstep(0.0, 0.05, y); float core = smoothstep(0.85, 0.0, d) * smoothstep(0.02, 0.32, y);
      vec3 c = mix(vec3(1.0, 0.30, 0.045), vec3(1.0, 0.80, 0.42), core) * (0.9 + 3.6 * core); c = mix(c, vec3(0.10, 0.20, 0.85), smoothstep(0.24, 0.03, y) * 0.75 * smoothstep(0.1, 0.8, d));
      c *= 1.0 - 0.55 * smoothstep(0.30, 0.10, y) * smoothstep(0.5, 0.0, d); gl_FragColor = vec4(c * a * min(on * 1.6, 1.15), 1.0);${Dn}}`}),r=new jt(e,s(!1)),a=new jt(e,s(!0));return r.frustumCulled=a.frustumCulled=!1,r.renderOrder=6,a.renderOrder=7,[r,a]}function Ud(i,t,e,n){let s=new jt(new Ge(2,2),new de({uniforms:{uC:{value:new Yt().setRGB(...e,Vn)},uA:{value:n}},transparent:!0,depthWrite:!1,depthTest:!1,blending:Rn,vertexShader:`varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy * ${t.toFixed(3)}; gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 p; uniform vec3 uC; uniform float uA; void main(){ float r = length(p); gl_FragColor = vec4(uC * uA * exp(-r * r * 4.2) * smoothstep(1.0, 0.5, r), 1.0);${Dn}}`}));return s.position.copy(i),s.frustumCulled=!1,s.renderOrder=8,s}function Wc(i,t,e=3,n=1){let s=new jt(Hc(i,t),new de({uniforms:{uT:Ht.uT,uA:{value:0},uH:{value:t},uW:{value:i},uSd:{value:Math.random()*50},uStir:{value:0},uD:{value:n}},transparent:!0,depthWrite:!1,blending:ja,blendSrc:Qa,blendDst:_r,vertexShader:"varying vec2 q; uniform float uH, uW; void main(){ q = position.xy; vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:`varying vec2 q; uniform float uA, uH, uSd, uStir, uD, uW; ${Zn}
    float ribbon(float x, float y, float s){ float k = y / uH, t = uT * 0.42; float lam = smoothstep(0.10, 0.60, k);
      float cx = 0.155 * uH * k * lam * (sin(k * 9.0 - t * 3.1 + s) + 0.55 * sin(k * 17.0 - t * 5.2 + s * 2.3)) + 0.22 * uH * k * (vnoise(vec2(k * 2.6 - t * 0.9, s * 3.7 + uSd)) - 0.5) + uStir * 0.05 * uH * sin(k * 24.0 - uT * 9.0) * k;
      float wd = uH * (0.0014 + 0.026 * pow(k, 1.25) * (0.55 + 0.9 * vnoise(vec2(k * 4.0 - t * 1.6, s + uSd)))); float d = (x - cx) / wd; float a = exp(-d * d) * (0.45 + 0.75 * exp(-(abs(d) - 0.9) * (abs(d) - 0.9) * 5.0) * lam);
      return a * smoothstep(1.0, 0.30, k) * smoothstep(0.0, 0.015, k) * (0.45 + 0.75 * vnoise(vec2(k * 6.0 - t * 2.6, s * 5.0 + uSd))) / (1.0 + k * 5.5); }
    void main(){ float a = 0.0; ${Array.from({length:e},(r,a)=>`a += ribbon(q.x - ${((a-(e-1)/2)*.011).toFixed(4)}, q.y, uSd + ${(a*2.1).toFixed(2)});`).join("")}
      a = clamp(a * uA * uD * 1.05, 0.0, 0.85) * smoothstep(0.5, 0.36, abs(q.x) / uW); vec3 c = mix(vec3(0.62, 0.42, 0.25), vec3(0.20, 0.19, 0.20), smoothstep(0.0, 0.6, q.y / uH)) * a * 0.62; gl_FragColor = vec4(c, a * 0.55);${Dn}}`}));return s.frustumCulled=!1,s.renderOrder=9,s}function Fd(i){let t=new ce;t.position.copy(i);for(let e=0;e<3;e++){let n=new jt(Hc(.56,.8),new de({uniforms:{uT:Ht.uT,uFire:Ht.uFire,uS:{value:e*11.3},uO:{value:new O((e-1)*.055,-.03,e%2*.05)}},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"varying vec2 q; uniform vec3 uO; uniform float uFire; void main(){ q = vec2(position.x / 0.28, position.y / 0.80); vec3 c = (modelMatrix * vec4(uO, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * (0.62 + 0.4 * min(uFire, 1.2)) + vec3(0.0, position.y * (0.28 + 0.75 * min(uFire, 1.3)), 0.0), 1.0); }",fragmentShader:`varying vec2 q; uniform float uFire, uS; ${Zn} void main(){ vec2 p = vec2(q.x * 1.25, q.y); float t = uT * 1.25; float n = fbm(vec2(p.x * 2.1 + uS, p.y * 2.3 - t * 1.75)); float n2 = fbm(vec2(p.x * 4.4 - uS, p.y * 4.0 - t * 2.9));
        p.x += (n - 0.47) * 1.0 * p.y; float w = (1.0 - p.y) * 0.86 + 0.06; float body = 1.0 - abs(p.x) / max(w, 0.02); float v = body * 0.95 + (n * 0.8 + n2 * 0.45 - 0.72) * (0.55 + p.y * 1.3) - p.y * 0.42; v *= smoothstep(0.0, 0.10, q.y + 0.03);
        float a = smoothstep(0.08, 0.62, v); vec3 c = mix(vec3(0.62, 0.055, 0.006), vec3(1.0, 0.30, 0.035), smoothstep(0.08, 0.55, v)); c = mix(c, vec3(1.0, 0.62, 0.20), smoothstep(0.55, 1.15, v)); float holes = 0.55 + 0.75 * smoothstep(0.28, 0.62, fbm(vec2(p.x * 5.0 + uS * 1.7, p.y * 3.0 - t * 2.2))); c *= holes * (0.62 + 0.38 * smoothstep(0.0, 0.28, p.y)); gl_FragColor = vec4(c * a * 0.78 * clamp(uFire * 1.5, 0.0, 1.2), 1.0);${Dn}}`}));n.frustumCulled=!1,n.renderOrder=10,t.add(n)}return t}var Jo=class{constructor(t=420){let e=new Ee;this.n=t,this.k=0,this.a=new Float32Array(t*3),this.v=new Float32Array(t*4),this.b=new Float32Array(t*2).fill(-99),e.setAttribute("position",new xe(this.a,3)),e.setAttribute("aV",new xe(this.v,4)),e.setAttribute("aB",new xe(this.b,2)),this.g=e,this.mesh=new Is(e,new de({uniforms:{uT:Ht.uT,uPx:{value:800}},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"attribute vec4 aV; attribute vec2 aB; uniform float uT, uPx; varying float k; void main(){ float t = uT - aB.x; k = t / aB.y; vec3 p = position + aV.xyz * t * (1.0 - 0.28 * k); p.x += sin(t * 3.1 + aV.w * 9.0) * 0.045 * t; p.z += cos(t * 2.6 + aV.w * 5.0) * 0.035 * t; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = uPx * 0.0052 * (0.5 + aV.w) * (1.0 - 0.5 * k) / -m.z; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }",fragmentShader:`varying float k; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, r); vec3 c = mix(vec3(1.0, 0.72, 0.30), vec3(0.9, 0.12, 0.015), smoothstep(0.0, 0.65, k)); gl_FragColor = vec4(c * a * a * 3.0 * (1.0 - k), 1.0);${Dn}}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}add(t,e,n,s){let r=this.k=(this.k+1)%this.n,a=()=>Math.random()-.5;this.a.set([t.x+a()*e,t.y+a()*e*.4,t.z+a()*e],r*3),this.v.set([a()*.16,n*(.55+Math.random()*.9),a()*.16,Math.random()],r*4),this.b.set([Ht.uT.value,s*(.6+Math.random()*.8)],r*2);for(let o of["position","aV","aB"])this.g.attributes[o].needsUpdate=!0}};function Od(i=70){let t=new Ee,e=new Float32Array(i*3),n=new Float32Array(i);for(let r=0;r<i;r++)e.set([(Math.random()-.5)*2.6,.7+Math.random()*2,-(2+Math.random()*3.2)],r*3),n[r]=Math.random();t.setAttribute("position",new xe(e,3)),t.setAttribute("aS",new xe(n,1));let s=new Is(t,new de({uniforms:{uT:Ht.uT,uCandle:Ht.uCandle,uPx:{value:800}},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"attribute float aS; uniform float uT, uPx; varying float a; void main(){ vec3 p = position; float t = uT * 0.05; p.x += sin(t * 2.0 + aS * 40.0) * 0.16; p.y += sin(t * 1.3 + aS * 70.0) * 0.20; p.z += cos(t * 1.7 + aS * 23.0) * 0.16; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = max(1.2, uPx * 0.0030 * (0.5 + aS) / -m.z); a = (0.35 + 0.65 * sin(uT * 0.7 + aS * 90.0)) * smoothstep(0.7, 1.7, -m.z); }",fragmentShader:`varying float a; uniform float uCandle; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.66, 0.36) * smoothstep(1.0, 0.1, r) * max(a, 0.0) * 0.075 * uCandle, 1.0);${Dn}}`}));return s.frustumCulled=!1,s.renderOrder=5,s}var tl={value:new O};function hi(i,{emissive:t=0,map:e=null,side:n=pn,gloss:s=0,ao:r=!1,amb:a=1}={}){let o={};return e&&(o.MAP=1),r&&(o.AO=1),new de({defines:o,side:n,uniforms:{uFl:Ht.uFl,uFire:Ht.uFire,uExpo:Ht.uExpo,uFP:tl,uC:{value:new Yt().setRGB(...i,Vn)},uE:{value:t},uG:{value:s},uAmb:{value:a},map:{value:e}},vertexShader:`varying vec3 vW, vN; varying vec2 vUv;
    #ifdef AO
    attribute float aO; varying float vO;
    #endif
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; vUv = uv;
    #ifdef AO
    vO = aO;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${Gc} uniform vec3 uC, uFP; uniform float uE, uFire, uExpo, uG, uAmb; varying vec3 vW, vN; varying vec2 vUv;
    #ifdef MAP
    uniform sampler2D map;
    #endif
    #ifdef AO
    varying float vO;
    #endif
    void main(){ vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 V = normalize(cameraPosition - vW), L = vec3(0.010, 0.0085, 0.008) * uAmb, S = vec3(0.0); const vec3 W = vec3(1.0, 0.56, 0.23);
      for(int i = 0; i < 6; i++){ vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.006); l /= sqrt(d2); L += W * uFl[i].w / (39.5 * d2) * (max(dot(N, l) * 0.75 + 0.25, 0.0)); if(uG > 0.0) S += W * uFl[i].w / d2 * pow(max(dot(N, normalize(l + V)), 0.0), 60.0) * uG; }
      vec3 l = uFP - vW; float d2 = max(dot(l, l), 0.02); L += vec3(1.0, 0.42, 0.13) * uFire * 9.0 / (39.5 * d2) * max(dot(N, l / sqrt(d2)) * 0.7 + 0.3, 0.0);
      vec3 a = uC;
      #ifdef MAP
      a *= texture2D(map, vUv).rgb;
      #endif
      #ifdef AO
      L *= vO;
      #endif
      vec3 c = a * L + S + uC * uE; c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0); gl_FragColor = vec4(c * uExpo, 1.0);${Dn}}`})}var Bg=.3,Lr=.085,Ko=class{constructor(t,e=t.length){this.g=new ce,this.sticks=[],this.rod=new Ci(.00155,.00155,1,7),this.rod.translate(0,.5,0),this.core=new Ci(9e-4,9e-4,1,6),this.core.translate(0,.5,0),this.mRod=hi([.34,.21,.1],{amb:2}),this.mCore=hi([.42,.05,.04],{amb:2}),this.offs=t;for(let[n,s,r,a]of t){let o=new ce,l=new jt(this.core,this.mCore),c=new jt(this.rod,this.mRod),h=this.tip();l.scale.y=Lr+.004,c.position.y=Lr,o.add(l,c,h),o.position.set(n,0,s),o.rotation.set(a,0,r),o.userData={b:c,t:h,a:l},this.g.add(o),this.sticks.push(o)}this.smoke=Wc(.72,1.45,e,e>1?1:1.5),this.g.add(this.smoke),this.set(1,0)}tip(){return zg()}set(t,e){let n=Math.max(0,t)*(Bg-Lr);for(let r of this.sticks){let{b:a,t:o}=r.userData;a.visible=n>.002,a.scale.y=Math.max(n,.001),o.position.y=Lr+n,o.material.uniforms.uA.value=e}let s=this.sticks[this.sticks.length-1>>1];this.smoke.position.set(s.position.x,0,s.position.z).add(new O(0,Lr+n,0).applyEuler(s.rotation)),this.glow=e,this.left=t}};function zg(){let i=new jt(new Ge(2,2),new de({uniforms:{uA:{value:0},uT:Ht.uT,uS:{value:Math.random()*9}},transparent:!0,depthWrite:!1,blending:Rn,vertexShader:"varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xyz += normalize(-c.xyz) * 0.004; c.xy += position.xy * 0.0085; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 p; uniform float uA, uT, uS; void main(){ float r = length(p); float a = exp(-r * r * 26.0) * 4.2 + exp(-r * r * 4.0) * 0.32 * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(vec3(1.0, 0.19, 0.03) * a * uA * (0.82 + 0.18 * sin(uT * 1.9 + uS)), 1.0);${Dn}}`}));return i.renderOrder=8,i.frustumCulled=!1,i}function Bd(i=1){let t=i*9301+49297,e=()=>(t=(t*9301+49297)%233280)/233280,n=[],s=[],r=[],a=[],o=[[19,1,1.42],[17,.88,1.12],[15,.74,.84],[12,.58,.55],[8,.42,.28]],l=.05,c=(f,g,_,p)=>{let m=n.length/3;for(let M=0;M<=_;M++)for(let A=0;A<=g;A++)n.push(...f(A/g,M/_)),s.push(p(A/g,M/_));for(let M=0;M<_;M++)for(let A=0;A<g;A++){let w=m+M*(g+1)+A;r.push(w,w+1,w+g+2,w,w+g+2,w+g+1)}};o.forEach(([f,g,_],p)=>{for(let m=0;m<f;m++){let M=2*Math.PI*(m+.5*p+.25*e())/f,A=Math.cos(M),w=Math.sin(M),R=_+(e()-.5)*.18,b=l*g*(.92+e()*.14),x=l*.125*(1.05-.1*p);c((S,P)=>{let C=R-.62*P*P,F=b*P*Math.sin(C)+.02*l,B=b*P*Math.cos(C)*.92+.04*l*p,L=(S-.5)*2*x*Math.pow(Math.sin(Math.PI*Math.min(1,.1+.82*P)),.7),E=.9*x*(2*S-1)**2;return[A*F-w*L,B+E,w*F+A*L]},2,3,(S,P)=>.28+.72*P)}});let h=r.length;((f,g)=>{let _=n.length/3,p=5;f.forEach((m,M)=>{let A=f[Math.min(M+1,f.length-1)],w=f[Math.max(M-1,0)],R=new O(A[0]-w[0],A[1]-w[1],A[2]-w[2]).normalize(),b=new O(0,0,1).cross(R).normalize(),x=R.clone().cross(b);for(let S=0;S<p;S++){let P=S/p*2*Math.PI;n.push(m[0]+(b.x*Math.cos(P)+x.x*Math.sin(P))*g,m[1]+(b.y*Math.cos(P)+x.y*Math.sin(P))*g,m[2]+(b.z*Math.cos(P)+x.z*Math.sin(P))*g),s.push(.8)}});for(let m=0;m<f.length-1;m++)for(let M=0;M<p;M++){let A=_+m*p+M,w=_+m*p+(M+1)%p;r.push(A,A+p,w,w,A+p,w+p)}})([[0,0,0],[.002,-.05,.002],[.007,-.11,0],[.004,-.19,-.004]],.0026);for(let[f,g,_]of[[-.075,1,.062],[-.115,-1,.056]])c((p,m)=>{let M=(p-.5)*_*.5*Math.pow(Math.sin(Math.PI*Math.pow(m,.8)),.8)*(1+.22*Math.sin(m*22));return[.004+g*_*m*.8,f+_*m*.55-.02*m*m+M*.8,M*.75+.012*m]},2,6,()=>.85);let u=new Ee;return u.setAttribute("position",new ye(n,3)),u.setAttribute("aO",new ye(s,1)),u.setAttribute("uv",new ye(new Float32Array(s.length*2),2)),u.setIndex(r),u.computeVertexNormals(),u.addGroup(0,h,0),u.addGroup(h,r.length-h,1),u}function el(i,t,e,n){let s={uFl:Ht.uFl,uFire:Ht.uFire,uT:Ht.uT,uExpo:Ht.uExpo,uFP:tl,map:{value:null},uB:{value:-.2},uS:{value:Math.random()*40},uLift:{value:0},uBend:{value:0},uAsp:{value:t/i}},r=new jt(new Ge(i,t,e,n),new de({uniforms:s,side:Be,vertexShader:`uniform float uB, uS, uLift, uBend, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${Zn}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      vec3 shape(vec2 p, vec3 q){ float f = field(p) - uB; float c = exp(-max(f, 0.0) * 9.0) * step(-0.05, uB); q.z += c * 0.055 * (0.6 + 0.8 * vnoise(p * 7.0 + uS)) + uBend * (p.y - 0.5) * (p.y - 0.5) * 0.5 + 0.006 * sin(p.y * 7.0 + uT * 1.3 + uS) + uLift * 0.03 * sin(p.x * 5.0 + uT * 3.0); q.y += c * 0.020; return q; }
      void main(){ vUv = uv; vec3 p = shape(uv, position); float e = 0.02; vec3 a = shape(uv + vec2(e, 0.0), position + vec3(e * ${i.toFixed(4)}, 0.0, 0.0)) - p, b = shape(uv + vec2(0.0, e), position + vec3(0.0, e * ${t.toFixed(4)}, 0.0)) - p; vN = mat3(modelMatrix) * cross(a, b); vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz; vF = 0.0; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform sampler2D map; ${Gc} uniform vec3 uFP; uniform float uB, uS, uFire, uExpo, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${Zn}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      void main(){ float f = field(vUv) - uB + (fbm(vUv * vec2(26.0, 26.0 * uAsp) + uS) - 0.47) * 0.045; if(f < 0.0) discard; vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 L = vec3(0.105, 0.080, 0.055); const vec3 W = vec3(1.0, 0.56, 0.23);
        for(int i = 0; i < 6; i++){ vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.01); l /= sqrt(d2); L += W * uFl[i].w / (39.5 * d2) * (0.35 + 0.65 * max(dot(N, l), 0.0)); }
        vec3 l = uFP + vec3(0.0, 0.22, 0.0) - vW; float d2 = max(dot(l, l), 0.05); L += vec3(1.0, 0.50, 0.20) * min(uFire * 9.0 / (39.5 * d2) * (0.45 + 0.55 * abs(dot(N, l / sqrt(d2)))), 0.34);
        float on = step(-0.12, uB); vec3 a = texture2D(map, vUv).rgb; float ch = smoothstep(0.16, 0.02, f) * on; a = mix(a, a * vec3(0.42, 0.25, 0.13), smoothstep(0.26, 0.10, f) * on); a = mix(a, vec3(0.012, 0.009, 0.008), ch);
        vec3 c = a * L; float e = smoothstep(0.030, 0.0, f) * on; c += vec3(1.0, 0.30, 0.05) * e * (2.2 + 1.6 * vnoise(vUv * 60.0 + uT * 3.0)) + vec3(1.0, 0.16, 0.02) * smoothstep(0.09, 0.0, f) * on * 0.30; gl_FragColor = vec4(c * uExpo, 1.0);${Dn}}`}));return r.frustumCulled=!1,r.userData.u=s,r}var zd=(()=>{let i=n=>n-Math.floor(n),t=(n,s)=>{let r=i(n*123.34),a=i(s*456.21),o=r*(r+45.32)+a*(a+45.32);return r+=o,a+=o,i(r*a)},e=(n,s)=>{let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a;o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(h,d,u)=>h+(d-h)*u;return c(c(t(r,a),t(r+1,a),o),c(t(r,a+1),t(r+1,a+1),o),l)};return(n,s,r,a)=>{let o=n*3+r,l=s*3*a+r,c=.5,h=0;for(let d=0;d<4;d++)h+=c*e(o,l),o=o*2.03+17.1,l=l*2.03+17.1,c*=.5;return s*.92+(h-.47)*.3-Math.abs(n-.5)*.1}})(),jo=class{constructor(t=180){let e=new Ps,n=new Ge(1,1);e.index=n.index,e.attributes.position=n.attributes.position,e.attributes.uv=n.attributes.uv,this.n=t,this.k=0,e.instanceCount=t,this.o=new Float32Array(t*3),this.r=new Float32Array(t*4),this.b=new Float32Array(t*2).fill(-99);for(let[s,r,a]of[["aO",this.o,3],["aR",this.r,4],["aB",this.b,2]])e.setAttribute(s,new Ji(r,a));this.g=e,this.u={uT:Ht.uT,map:{value:null},uSz:{value:.02}},this.mesh=new jt(e,new de({uniforms:this.u,transparent:!0,depthWrite:!1,blending:Rn,vertexShader:`attribute vec3 aO; attribute vec4 aR; attribute vec2 aB; uniform float uT, uSz; varying vec2 q; varying float k; void main(){ float t = uT - aB.x; k = t / 5.2; float s = aB.y; vec3 p = aO; float e = 1.0 - exp(-t * 0.9); p.y += 0.10 * t + 0.045 * t * t; p.x += sin(t * 1.15 + s * 20.0) * 0.11 * e + (s - 0.5) * 0.22 * e * t * 0.35; p.z += cos(t * 0.9 + s * 31.0) * 0.08 * e;
        float r = sin(t * 0.8 + s * 12.0) * 0.45 * e; vec2 c = position.xy * uSz * (1.0 + 0.55 * k); c = mat2(cos(r), sin(r), -sin(r), cos(r)) * c; vec4 m = viewMatrix * vec4(p, 1.0); m.xy += c; gl_Position = projectionMatrix * m; q = aR.xy + uv * aR.zw; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 q; varying float k; ${Zn} void main(){ float a = texture2D(map, q).r; float d = fbm(q * 90.0); a *= smoothstep(k * 1.25 - 0.35, k * 1.25 - 0.10, d + 0.12); vec3 c = mix(vec3(1.0, 0.66, 0.26), vec3(1.0, 0.20, 0.03), smoothstep(0.05, 0.75, k)); gl_FragColor = vec4(c * a * 1.9 * smoothstep(0.0, 0.05, k) * (1.0 - k * 0.7), 1.0);${Dn}}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}add(t,e){let n=this.k=(this.k+1)%this.n;this.o.set([t.x,t.y,t.z],n*3),this.r.set(e,n*4),this.b.set([Ht.uT.value,Math.random()],n*2);for(let s of["aO","aR","aB"])this.g.attributes[s].needsUpdate=!0}};var di={w:434,h:594},ui=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),kd=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},Fi=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Vd=i=>[i.naturalWidth||i.width,i.naturalHeight||i.height];function ss(i,t,e=di.w,n=di.h){let[s,r]=Vd(i),a=ui(t?.z||1,1,6),o=Math.max(e/s,n/r)*a,l=e/o,c=n/o,h=ui((t?.x??.5)*s-l/2,0,s-l),d=ui(t?.y==null?(r-c)*.3:t.y*r-c/2,0,r-c);return{x:h,y:d,w:l,h:c,r:o,W:s,H:r}}var Hd=async i=>i&&"mono"in i?Xc(await(await fetch(i.src)).blob()):i;async function Xc(i){let t=URL.createObjectURL(i);try{let e=await Fi(t),[n,s]=Vd(e),r=Math.min(1,1600/Math.max(n,s)),a=Math.max(1,Math.round(n*r)),o=Math.max(1,Math.round(s*r)),[l,c]=kd(a,o);c.imageSmoothingQuality="high",c.fillStyle="#fff",c.fillRect(0,0,a,o),c.drawImage(e,0,0,a,o);let h=c.getImageData(0,0,a,o),d=h.data,u=a*o,f=new Uint8Array(u),g=new Uint32Array(256);for(let S=0,P=0;P<u;S+=4,P++){let C=d[S]*.34+d[S+1]*.56+d[S+2]*.1|0;f[P]=C,g[C]++}let _=0,p=255,m=0,M=u*.004;for(;_<254&&m+g[_]<M;)m+=g[_++];for(m=0;p>_+1&&m+g[p]<M;)m+=g[p--];let A=Math.max(p-_,118);_=ui((p+_)/2-A/2,0,255-A);let w=0,R=0;for(let S=Math.floor(o*.12);S<o*.64;S+=3)for(let P=Math.floor(a*.26);P<a*.74;P+=3)w+=ui((f[S*a+P]-_)/A),R++;let b=ui(Math.log(.52)/Math.log(ui(w/Math.max(R,1),.06,.94)),.7,1.3),x=new Uint8Array(256);for(let S=0;S<256;S++){let P=ui((S-_)/A)**b;P+=(P*P*(3-2*P)-P)*.32,x[S]=Math.round(9+P*239)}for(let S=0,P=0;P<u;S+=4,P++)d[S]=d[S+1]=d[S+2]=x[f[P]];return c.putImageData(h,0,0),{src:l.toDataURL("image/jpeg",.87),z:1}}finally{URL.revokeObjectURL(t)}}function Gd(i,t,e,n,s,r,a){let o=ss(t,e);i.imageSmoothingQuality="high",i.drawImage(t,o.x,o.y,o.w,o.h,n,s,r,a);let l=i.getImageData(n,s,r,a),c=l.data;for(let h=0,d=0;h<a;h++)for(let u=0;u<r;u++,d+=4){let f=((u/r-.5)*2)**2+((h/a-.46)*1.9)**2,g=(c[d]*.34+c[d+1]*.56+c[d+2]*.1)*(1-.3*ui((f-.55)/1.4));c[d]=c[d+1]=c[d+2]=g}i.putImageData(l,n,s)}async function Wd(i,t=324,e=443){let n=await Fi(i.src),[s,r]=kd(t,e),a=ss(n,i);r.imageSmoothingQuality="high",r.drawImage(n,a.x,a.y,a.w,a.h,0,0,t,e);let o=r.getImageData(0,0,t,e),l=o.data;for(let c=0;c<l.length;c+=4)l[c]=l[c+1]=l[c+2]=l[c]*.34+l[c+1]*.56+l[c+2]*.1;r.putImageData(o,0,0);for(let c of[.72,.55,.38]){let h=s.toDataURL("image/webp",c);if(h.startsWith("data:image/webp")||(h=s.toDataURL("image/jpeg",c)),h.length<42e3)return h}return s.toDataURL("image/jpeg",.25)}var il="linton.v1",Xd=[{id:"fu",name:"\u7236\u89AA",plaque:"\u5FB7\u6FA4\u9577\u5B58",couplet:1,notice:"\u56B4\u5236"},{id:"mu",name:"\u6BCD\u89AA",plaque:"\u6C38\u61F7\u6148\u6069",couplet:2,notice:"\u6148\u5236"},{id:"zufu",name:"\u7956\u7236",plaque:"\u5178\u7BC4\u9577\u5B58",couplet:4,notice:""},{id:"zumu",name:"\u7956\u6BCD",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:4,notice:""},{id:"waigong",name:"\u5916\u516C",plaque:"\u5178\u7BC4\u9577\u5B58",couplet:4,notice:""},{id:"waipo",name:"\u5916\u5A46",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:4,notice:""},{id:"zuxian",name:"\u6B77\u4EE3\u7956\u5148",plaque:"\u614E\u7D42\u8FFD\u9060",couplet:3,notice:""},{id:"you",name:"\u89AA\u53CB",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:5,notice:""},{id:"mao",name:"\u6BDB\u5B69",plaque:"\u9577\u76F8\u61B6",couplet:6,notice:""}],qc=["\u97F3\u5BB9\u5B9B\u5728","\u6C38\u61F7\u6148\u6069","\u5FB7\u6FA4\u9577\u5B58","\u5178\u7BC4\u9577\u5B58","\u614E\u7D42\u8FFD\u9060","\u9577\u76F8\u61B6"],sl=[["\u5B88\u5B5D\u4E0D\u77E5\u7D05\u65E5\u843D","\u601D\u89AA\u5E38\u671B\u767D\u96F2\u98DB"],["\u693F\u5F71\u5DF2\u96A8\u96F2\u6C23\u6563","\u9D51\u8072\u7336\u5E36\u6708\u5149\u5BD2"],["\u6148\u7AF9\u7576\u98A8\u7A7A\u6709\u5F71","\u665A\u8431\u7D93\u96E8\u4E0D\u7559\u82B3"],["\u7956\u5FB7\u6D41\u82B3\u601D\u6728\u672C","\u5B97\u529F\u6D69\u5927\u60F3\u6C34\u6E90"],["\u4E00\u751F\u5109\u6A38\u7559\u5178\u7BC4","\u534A\u4E16\u52E4\u52DE\u50B3\u5609\u98A8"],["\u6843\u82B1\u6D41\u6C34\u6773\u7136\u53BB","\u6717\u6708\u6E05\u98A8\u4F55\u8655\u904A"],["\u4F86\u6642\u6B61\u559C\u6EFF\u5EAD\u9662","\u53BB\u5F8C\u76F8\u601D\u5165\u5922\u9B42"]],Yc=["","\u56B4\u5236","\u6148\u5236","\u55AA\u4E2D"],qd=["\u7236\u516E\u751F\u6211\u6BCD\u516E\u97A0\u6211","\u62CA\u6211\u755C\u6211\u9577\u6211\u80B2\u6211","\u9867\u6211\u5FA9\u6211\u51FA\u5165\u8179\u6211","\u6B32\u5831\u4E4B\u5FB7\u660A\u5929\u7F54\u6975"],Oi=i=>String(i).match(/[\x21-\x7e\u00c0-\u024f]+|[^\s]/gu)||[],$c=i=>Oi(i).length%5===2;function fi(i){let t=[""];for(let[n,s]of i){let r=Array.isArray(n)?n:[n];t=t.flatMap(a=>[...r.map(o=>a+o),...s?[a]:[]])}let e=n=>Oi(n).length;return t.sort((n,s)=>e(s)-e(n)),t.find($c)||t.find(n=>e(n)%5===1)||t[0]}var Vg=["\u6B50\u967D","\u53F8\u99AC","\u4E0A\u5B98","\u8AF8\u845B","\u53F8\u5F92","\u6771\u65B9","\u7687\u752B","\u5C09\u9072","\u516C\u5B6B","\u6155\u5BB9","\u4EE4\u72D0","\u9577\u5B6B","\u5B87\u6587","\u937E\u96E2","\u7AEF\u6728","\u590F\u4FAF","\u8303\u59DC","\u5F35\u7C21","\u5F35\u5ED6"];function Yd(i,t){let e=String(i).trim(),n=[...e];if(!e||t==="mao"||/[\x21-\x7e\u00b7\u2022\u2027\u30fb\uff0e]/.test(e))return["",e];let s=n.slice(0,2).join("");return n.length>2&&Vg.includes(s)?[s,n.slice(2).join("")]:Jd.includes(n[0])||t==="zuxian"||n.length===3&&!"\u963F\u5C0F\u8001\u5927".includes(n[0])?[n[0],n.slice(1).join("")]:["",e]}function Zc(i,t,e){let n=t.trim(),s=e.trim(),r=[["\u4E4B",1],["\u9748\u4F4D"]];if(i==="zuxian")return n?fi([["\u5802\u4E0A",1],[n],["\u59D3",1],["\u6B77\u4EE3\u7956\u8003\u59A3"],["\u4E4B",1],["\u795E\u4F4D"]]):"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D";if(!n&&!s)return"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D";let a=l=>fi(n?[[l],[n],["\u516C"],["\u8AF1",1],[s],[["\u5E9C\u541B","\u8001\u5927\u4EBA"],1],...r]:[[l],[s],["\u5E9C\u541B",1],...r]),o=l=>{let c=[...s];return n?c.length===3&&Jd.includes(c[0])?fi([[l],[n],["\u5ABD"],[c[0]],["\u6C0F"],["\u8AF1",1],[c.slice(1).join("")],[["\u5B7A\u4EBA","\u8001\u5B7A\u4EBA"],1],...r]):fi([[l],[n],["\u5ABD"],["\u8AF1",1],[s],[["\u5B7A\u4EBA","\u8001\u5B7A\u4EBA"],1],...r]):fi([[l],[s],["\u5B7A\u4EBA",1],...r])};switch(i){case"fu":return a("\u986F\u8003");case"mu":return o("\u986F\u59A3");case"zufu":return a("\u986F\u7956\u8003");case"zumu":return o("\u986F\u7956\u59A3");case"waigong":return a("\u5916\u7956\u8003");case"waipo":return o("\u5916\u7956\u59A3");case"mao":return fi([["\u6BDB\u5B69",1],...Oi(s||n).length===1&&[...s||n].length===1?[["\u5C0F",1]]:[],[s||n],...r]);case"you":return fi([["\u6545\u53CB",1],[n+s],["\u541B",1],...r]);default:return fi([[n+s],["\u541B",1],...r])}}function Jc(i,t,e){let n=t.trim(),s=e.trim();return i==="zuxian"&&n?n+"\u6C0F\u5B97\u7960":n?n+"\u5E9C\u9748\u5802":s&&[...s].length<=3?(i==="mao"&&[...s].length===1?"\u5C0F":"")+s+"\u9748\u5802":"\u8CFD\u535A\u9748\u5802"}var pi={rel:"",xing:"",ming:"",tablet:"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D",born:"",died:"",gate:"\u8CFD\u535A\u9748\u5802",plaque:"\u97F3\u5BB9\u5B9B\u5728",up:"\u5B88\u5B5D\u4E0D\u77E5\u7D05\u65E5\u843D",down:"\u601D\u89AA\u5E38\u671B\u767D\u96F2\u98DB",notice:"",lantern:"\u5960"},nl="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",Hg=i=>i===10?"\u521D\u5341":i===20?"\u4E8C\u5341":i===30?"\u4E09\u5341":"\u521D\u5341\u5EFF"[Math.floor(i/10)]+"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[i%10-1];function $d(i=new Date){let t="";try{let e=Object.fromEntries(new Intl.DateTimeFormat("zh-TW-u-ca-chinese",{year:"numeric",month:"long",day:"numeric"}).formatToParts(i).map(a=>[a.type,a.value])),n=parseInt(String(e.day).replace(/\D/g,""),10),s=String(e.month||""),r=e.yearName||"";r&&n&&s&&(t=`${r}\u5E74${s}${Hg(n)}`)}catch{}return t}var Zd=(i=new Date)=>"\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5"[Math.floor((i.getHours()+1)%24/2)]+"\u6642";function mi(i){if(i<10)return nl[i]==="\u3007"?"\u96F6":nl[i];let t=Math.floor(i/10),e=i%10;return(t>1?nl[t]:"")+"\u5341"+(e?nl[e]:"")}var Jd="\u9673\u6797\u9EC3\u5F35\u674E\u738B\u5433\u5289\u8521\u694A\u8A31\u912D\u8B1D\u6D2A\u90ED\u90B1\u66FE\u5ED6\u8CF4\u5F90\u5468\u8449\u8607\u838A\u5442\u6C5F\u4F55\u856D\u7F85\u9AD8\u6F58\u7C21\u6731\u937E\u5F6D\u6E38\u8A79\u80E1\u65BD\u6C88\u4F59\u76E7\u6881\u8D99\u984F\u67EF\u7FC1\u9B4F\u5B6B\u6234\u65B9\u5B8B\u8303\u9127\u675C\u5085\u4FAF\u859B\u66F9\u6EAB\u4E01\u99AC\u8523\u5510\u85CD\u77F3\u5353\u9023\u59DA\u99AE\u5EB7\u53E4\u8463\u7530\u6E6F\u59DC\u6C6A\u767D\u9112\u5C24\u5DEB\u9ECE\u6D82\u9F94\u56B4\u97D3\u8881\u7AE5\u91D1\u9322\u962E\u9678\u502A\u590F\u67F3\u90B5\u7A0B\u4EFB\u5B54\u53F2\u6BB5\u8CC0\u79E6\u6BDB\u90DD\u9867\u9F90\u5C39\u5E38\u6B66\u4E8E\u55AC\u842C\u96F7\u621A\u5305\u7518\u7D00\u4E18\u51CC\u6C60\u66F2\u6842\u95BB\u6B50\u9418\u8F9B\u7BA1\u795D\u5DE6\u76DB\u6BB7\u7562\u845B\u88F4\u970D\u9114\u891A\u885B\u6A0A\u8076\u7126\u5CB3\u9F4A\u55AE\u8212\u623F\u99F1\u9EA5\u85FA\u5189\u8AC7\u7C98\u5857\u620E\u4FDE\u8ECA";var Qd="'Yuji Core','Yuji More'",tf="'WenKai'",my=`${Qd},${tf},'Kaiti TC','BiauKai',serif`,Dr=null;function ef(i){Dr=i}var Gg=i=>{let t=i.codePointAt(0);if(t<11904||!Dr)return!0;let e=0,n=Dr.length-1;for(;e<=n;){let s=e+n>>1;if(t<Dr[s][0])n=s-1;else if(t>Dr[s][1])e=s+1;else return!0}return!1};function on(i){return[...i].every(Gg)?{fam:Qd+",serif",fat:0}:{fam:tf+",'Kaiti TC','BiauKai',serif",fat:.035}}async function Bi(i){if(!document.fonts||!i)return;let t=on(i),e=[...new Set(i)].join("");try{await Promise.race([Promise.all(t.fam.split(",").filter(n=>n.startsWith("'")).slice(0,2).map(n=>document.fonts.load(`40px ${n}`,e))),new Promise(n=>setTimeout(n,6e3))])}catch{}}function je(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Jn(i,t,e,n,s,r){i.font=`${s}px ${r.fam}`;let a=i.measureText(t),o=(a.actualBoundingBoxRight-a.actualBoundingBoxLeft)/2,l=(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2,c=Math.max(-s*.06,Math.min(s*.06,o)),h=l;i.fillText(t,e-(o-c*.35),n+h),r.fat&&(i.lineWidth=s*r.fat,i.lineJoin="round",i.strokeText(t,e-(o-c*.35),n+h))}function Kn(i,t=!1){let e=new ji(i);return e.colorSpace=t?Ie:an,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=Cn,e}function rl(i,t){let{width:e,height:n}=i,[s,r]=je(e,n);if(!t)return Kn(i);r.fillStyle="#000",r.fillRect(0,0,e,n),r.globalCompositeOperation="lighter";let a=(u,f)=>{let[g,_]=je(e,n);return _.drawImage(u,0,0),_.globalCompositeOperation="multiply",_.fillStyle=f,_.fillRect(0,0,e,n),g};r.drawImage(a(i,"#f00"),0,0);let[o,l]=je(e,n),c=.5,[h,d]=je(e*c,n*c);d.drawImage(i,0,0,e*c,n*c),l.imageSmoothingQuality="high",l.fillStyle="#000",l.fillRect(0,0,e,n),l.globalAlpha=1/5,l.globalCompositeOperation="lighter";for(let[u,f]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])l.drawImage(h,u,f,e,n);return r.drawImage(a(o,"#0f0"),0,0),Kn(s)}function Nr(i,t){let[e,n]=je(i,t);return n.fillStyle="#000",n.fillRect(0,0,i,t),n.fillStyle=n.strokeStyle="#fff",n.textAlign="left",n.textBaseline="alphabetic",[e,n]}async function jc(i,t=1024,e=296){await Bi(i);let[n,s]=Nr(t,e),r=on(i),a=[...i].reverse(),o=a.length,l=Math.min(e*.8,t*.9/o*.96),c=t*.93/o;return a.forEach((h,d)=>Jn(s,h,t/2+(d-(o-1)/2)*c,e/2,l,r)),rl(n,!0)}async function Qc(i,t=208,e=1152){await Bi(i);let[n,s]=Nr(t,e),r=on(i),a=[...i],o=Math.max(a.length,5),l=e*.19,c=(e*.975-l)/o,h=Math.min(t*.8,c*.97);return a.forEach((d,u)=>Jn(s,d,t/2,l+c*(u+.5),h,r)),rl(n,!1)}async function nf({text:i,born:t,died:e},n=288,s=752){await Bi(i+(t||"")+(e||""));let[r,a]=Nr(n,s),o=on(i),l=[...i],c=t||e,h=Math.max(l.length,7),d=s*.035,u=(s-d*2)/h,f=Math.min(n*(c?.4:.5),u*1);/[\x21-\x7e]/.test(i)?Kc(a,i,n/2,d,s-d*2,n*(c?.4:.46),o):l.forEach((_,p)=>Jn(a,_,n/2,d+u*(p+(h-l.length)/2+.5),f,o));let g=(_,p)=>{if(!_)return;let m=[..._],M=on(_),A=Math.min(n*.125,s*.86/m.length),w=s*.07;m.forEach((R,b)=>Jn(a,R,p,w+A*(b+.5),A*.92,M))};return g(t&&"\u751F\u65BC"+t,n*.865),g(e&&"\u6B7F\u65BC"+e,n*.135),rl(r,!0)}async function sf(i,t=160,e=448){if(!i)return null;await Bi(i);let[n,s]=Nr(t,e),r=on(i),a=[...i];return a.forEach((o,l)=>Jn(s,o,t/2,e*(.5+(l-(a.length-1)/2)*.36),t*.8,r)),rl(n,!1)}async function rf(i,t=1024,e=512){await Bi(i);let[n,s]=je(t,e);s.fillStyle="#fff",s.fillRect(0,0,t,e),s.strokeStyle="rgba(120,84,46,.34)",s.lineWidth=2.4;for(let o=1;o<17;o++)s.beginPath(),s.moveTo(0,e*o/17),s.lineTo(t,e*o/17),s.stroke();s.fillStyle="rgba(150,110,60,.10)";for(let o=0;o<12;o++)s.fillRect(t*o/12,0,t/24,e);s.fillStyle=s.strokeStyle="#1a120d";let r=[...i].slice(0,2),a=on(i);return r.forEach((o,l)=>Jn(s,o,t*.25,e*(.5+(l-(r.length-1)/2)*.42),r.length>1?e*.4:e*.58,a)),Kn(n,!0)}async function af({img:i,photo:t,word:e},n,s=488,r=648){let[a,o]=je(s,r),l=(s-di.w)/2,c=(r-di.h)/2;return n?o.drawImage(n,0,0,s,r):(o.fillStyle="#e9dfc8",o.fillRect(0,0,s,r)),i?(Gd(o,i,t,l,c,di.w,di.h),o.strokeStyle="rgba(40,28,18,.55)",o.lineWidth=1.5,o.strokeRect(l,c,di.w,di.h)):(await Bi(e),o.fillStyle=o.strokeStyle="#1d1612",Jn(o,e,s/2,r/2,s*.74,on(e))),Kn(a,!0)}function Kc(i,t,e,n,s,r,a,o=1){let l=Oi(t),c=1.1,h=_=>/[\x21-\x7e\u00c0-\u024f]/.test(_[0])?(i.font=`100px ${a.fam}`,i.measureText(_).width/100*.8+.3):c,d=l.map(h),u=d.reduce((_,p)=>_+p,0)||1,f=Math.min(r,s*o/u),g=n+(s-u*f)/2;return l.forEach((_,p)=>{d[p]===c&&!/[\x21-\x7e]/.test(_)?Jn(i,_,e,g+d[p]*f/2,f,a):(i.save(),i.translate(e,g+d[p]*f/2),i.rotate(Math.PI/2),i.font=`${f*.8}px ${a.fam}`,i.textAlign="center",i.textBaseline="middle",i.fillText(_,0,0),i.restore()),g+=d[p]*f}),f}var Kd=1240;async function th(i,t,e){await Bi(i.join(""));let n=.135,s=Math.round(n*Kd),r=i.length===1,a=i.map(on),o=Math.max(...i.map(p=>Oi(p).length)),l=e??Math.min(.62,Math.max(.3,.055+o*.117)),c=Math.round(l*Kd),[h,d]=je(s,c),[u,f]=je(s,c);if(t){d.drawImage(t,0,0,s,c*(t.height?s/c*1.6:1));for(let p=0;p<c;p+=s)d.drawImage(t,0,p,s,s)}else d.fillStyle="#4a2a18",d.fillRect(0,0,s,c);d.fillStyle="rgba(16,8,5,.80)",d.fillRect(9,9,s-18,c-18),d.strokeStyle="#a9803f",d.lineWidth=2,d.strokeRect(12,12,s-24,c-24),d.strokeStyle="rgba(0,0,0,.55)",d.lineWidth=2,d.strokeRect(8,8,s-16,c-16),f.fillStyle=f.strokeStyle="#fff",f.textAlign="left",f.textBaseline="alphabetic",r?Kc(f,i[0],s/2,22,c-44,s*.72,a[0]):i.forEach((p,m)=>Kc(f,p,s*(m?.29:.71),24,c-48,s*.3,a[m],1));let g=p=>{let[m,M]=je(s,c);return M.drawImage(u,0,0),M.globalCompositeOperation="source-in",M.fillStyle=p,M.fillRect(0,0,s,c),m};d.drawImage(g("rgba(0,0,0,.75)"),1.4,2.2),d.drawImage(g("#fff0c4"),-.8,-1.2);let _=d.createLinearGradient(0,0,0,c);return _.addColorStop(0,"#edc983"),_.addColorStop(.5,"#d9ab5c"),_.addColorStop(1,"#e8c27a"),d.drawImage(g(_),0,0),{map:Kn(h,!0),w:n,h:l}}function eh(){let[i,t]=je(64,128),e=9;for(let n=0;n<e;n++){t.fillStyle=`rgba(0,0,0,${.13})`;let s=2+n*2;t.fillRect(s,s,64-s*2,128-s*2)}return Kn(i,!0)}var jd="\u3002\uFF0C\u3001\uFF01\uFF1F\uFF1B\uFF1A\u300D\u300F\uFF09";async function of(i,t=768,e=1088){let n="'WenKai','Kaiti TC','BiauKai',serif",s=i.replace(/\r/g,"").trim();if(document.fonts)try{await Promise.race([document.fonts.load("40px 'WenKai'",[...new Set(s)].join("")),new Promise(b=>setTimeout(b,5e3))])}catch{}let[r,a]=je(t,e),[o,l]=je(t,e);a.fillStyle="#efe6cf",a.fillRect(0,0,t,e),l.clearRect(0,0,t,e);let c=t*.075,h=e*.07,d=s.split(`
`),u=8,f=0;for(;u<=24;u++){let b=(t-c*2)/u;if(f=Math.floor((e-h*2)/(b*.8)),d.reduce((x,S)=>{let P=1,C=0;for(let F of S)C>=f&&!(jd.includes(F)&&C===f)&&(C=0,P++),C++;return x+P},0)<=u)break}let g=(t-c*2)/u,_=(e-h*2)/f,p=Math.min(g*.72,_*.96);a.strokeStyle="rgba(58,84,112,.55)",a.lineWidth=1.5;for(let b=0;b<=u;b++)a.beginPath(),a.moveTo(c+g*b,h),a.lineTo(c+g*b,e-h),a.stroke();a.lineWidth=3.5,a.strokeRect(c-7,h-7,t-c*2+14,e-h*2+14),a.lineWidth=1.2,a.strokeRect(c,h,t-c*2,e-h*2);let m=[],M="\uFF0C\u3002\u3001\uFF1B\uFF1A\uFF01\uFF1F\u2026\u300D\u300F\uFF09,.!?",A=jd,w=0,R=0;for(let b of[a,l])b.font=`${p}px ${n}`,b.textAlign="center",b.textBaseline="middle";a.fillStyle="#221a14",l.fillStyle="#fff";t:for(let b of d){for(let x of b){if(R>=f&&!(A.includes(x)&&R===f)&&(R=0,w++),w>=u)break t;let S=t-c-g*(w+.5),P=h+_*(R+.5),C=M.includes(x),F=C?S+p*.34:S,B=C?P-p*.3:P;x.trim()&&(a.fillText(x,F,B),l.fillText(x,F,B),C||m.push({u:S/t,v:1-P/e,s:p})),R++}if(w++,R=0,w>=u)break}return{map:Kn(r,!0),glyphs:Kn(o),at:m,size:p/t,sizeV:p/e}}async function lf(i,t=320,e=992){await Bi(i.join("")+"\u8A69\u5C0F\u96C5\u84FC\u83AA");let[n,s]=Nr(t*2,e),r=7,a=()=>(r=r*16807%2147483647)/2147483647,o=(u,f,g,_,p,m)=>{let M=A=>u-f*(.55*Math.sin(A*p+m)+.3*Math.sin(A*p*2.3+m*2)+.16*Math.sin(A*p*5.1+m*3))-f*.9*Math.exp(-(((A-t*(.3+.4*Math.sin(m)))/(t*.17))**2));for(let A=0;A<t;A++){let w=M(A)+(a()-.5)*2.4,R=s.createLinearGradient(0,w,0,w+_);R.addColorStop(0,`rgba(255,255,255,${g})`),R.addColorStop(.12,`rgba(255,255,255,${g*.55})`),R.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=R,s.fillRect(A,w,1.2,_)}s.strokeStyle=`rgba(255,255,255,${g*.42})`;for(let A=0;A<90;A++){let w=a()*t,R=M(w)+4+a()*_*.5,b=8+a()*26,x=(M(w+4)-M(w-4))*-.5;s.lineWidth=.6+a()*1.3,s.beginPath(),s.moveTo(w,R),s.quadraticCurveTo(w+x*.6,R+b*.5,w+x+(a()-.5)*6,R+b),s.stroke()}};s.save(),s.beginPath(),s.rect(0,0,t,e),s.clip();let l=s.createRadialGradient(t*.68,e*.15,26,t*.68,e*.15,92);l.addColorStop(0,"rgba(255,255,255,.26)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(0,0,t,e*.32),s.fillStyle="#000",s.beginPath(),s.arc(t*.68,e*.15,26,0,7),s.fill(),o(e*.42,70,.2,130,.017,1.1),o(e*.52,84,.34,150,.021,2.6),o(e*.63,74,.52,150,.019,4.4),o(e*.745,38,.8,90,.026,5.7);for(let[u,f,g]of[[52,e*.735,1],[84,e*.752,.74],[268,e*.765,.62]]){s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=3.4*g,s.beginPath(),s.moveTo(u,f+22),s.quadraticCurveTo(u+7*g,f-22*g,u+2*g,f-58*g),s.stroke();for(let _=0;_<6;_++){let p=f-(8+_*10.5)*g,m=u+(_%2?1:-1)*(15-_*1.7)*g;for(let M=0;M<22;M++)s.fillStyle=`rgba(255,255,255,${.35+a()*.5})`,s.beginPath(),s.ellipse(m+(a()-.5)*30*g,p+(a()-.5)*8*g,2.6*g,1.1*g,0,0,7),s.fill()}}for(let u=0;u<26;u++){s.strokeStyle=`rgba(255,255,255,${.07+a()*.12})`,s.lineWidth=1.1;let f=e*.84+a()*e*.12,g=a()*t;s.beginPath(),s.moveTo(g,f),s.quadraticCurveTo(g+22,f-2.5,g+34+a()*60,f),s.stroke()}s.fillStyle="rgba(255,255,255,.96)",s.beginPath(),s.moveTo(150,e*.878),s.quadraticCurveTo(190,e*.897,236,e*.874),s.quadraticCurveTo(192,e*.886,150,e*.878),s.fill(),s.beginPath(),s.arc(187,e*.862,3.6,0,7),s.fill(),s.beginPath(),s.moveTo(180,e*.884),s.quadraticCurveTo(183,e*.866,187,e*.866),s.quadraticCurveTo(193,e*.868,195,e*.884),s.fill(),s.strokeStyle="#fff",s.lineWidth=1.2,s.beginPath(),s.moveTo(203,e*.852),s.lineTo(178,e*.905),s.stroke(),s.restore(),s.fillStyle=s.strokeStyle="#fff";let c=on(i.join("")),h=t*.205,d=e*.86/8;return i.forEach((u,f)=>[...u].forEach((g,_)=>Jn(s,g,t*2-t*.145-h*f,e*.055+d*(_+.5),Math.min(h*.98,d*.72),c))),[..."\u8A69\u5C0F\u96C5\u84FC\u83AA"].forEach((u,f)=>Jn(s,u,t+t*.115,e*.6+30*f,25,on("\u8A69\u5C0F\u96C5\u84FC\u83AA"))),Kn(n)}function cf(){let[e,n]=je(256,340);n.fillStyle="#c9ae72",n.fillRect(0,0,256,340);for(let r=0;r<1500;r++)n.fillStyle=`rgba(${90+Math.random()*60},${64+Math.random()*40},30,${Math.random()*.22})`,n.fillRect(Math.random()*256,Math.random()*340,1+Math.random()*14,1);let s=n.createLinearGradient(60,90,200,250);s.addColorStop(0,"#d9d8d2"),s.addColorStop(.45,"#a9a8a2"),s.addColorStop(.6,"#e4e3dd"),s.addColorStop(1,"#b4b2ab"),n.fillStyle=s,n.fillRect(256*.2,340*.26,256*.6,340*.48),n.strokeStyle="rgba(70,58,40,.35)";for(let r=0;r<9;r++)n.beginPath(),n.moveTo(256*.2+Math.random()*256*.6,340*.26),n.lineTo(256*.2+Math.random()*256*.6,340*.74),n.stroke();return Kn(e,!0)}var Me=(i=1,t=0)=>t+Math.random()*(i-t),al=class{constructor(){this.on=!0,this.ctx=null}start(t){if(this.ctx){this.ctx.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e&&!t)return;let n=this.ctx=t||new e;this.out=n.createGain(),this.out.gain.value=this.on?.9:0;let s=n.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=8,s.attack.value=.004,s.release.value=.25,this.out.connect(s).connect(n.destination),this.dry=n.createGain(),this.dry.connect(this.out),this.wet=n.createGain(),this.wet.gain.value=.55;let r=n.createConvolver();r.buffer=this.room(2.9),this.wet.connect(r).connect(this.out),this.noise=this.buf(2.5,a=>{for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1}),n.resume?.()}set(t){this.on=t,this.ctx&&(this.ctx.resume?.(),this.out.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.12))}buf(t,e,n=1){let s=this.ctx,r=s.createBuffer(n,Math.ceil(t*s.sampleRate),s.sampleRate);for(let a=0;a<n;a++)e(r.getChannelData(a),s.sampleRate,a);return r}room(t){return this.buf(t,(e,n)=>{let s=0;for(let r=0;r<e.length;r++){let a=r/n,o=.55*Math.exp(-a*1.1)+.06;s+=(Math.random()*2-1-s)*o,e[r]=s*Math.exp(-a*2.5)*Math.min(1,a/.012)*.9}},2)}send(t,e=.5,n=1){let s=this.ctx.createGain(),r=this.ctx.createGain();s.gain.value=n,r.gain.value=e,t.connect(s).connect(this.dry),t.connect(r).connect(this.wet)}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}partials(t,e,n,s,r=this.ctx.currentTime){let a=this.ctx,o=a.createGain();o.gain.value=n,this.send(o,s);for(let[l,c,h,d=0]of e)for(let u of d?[-.5,.5]:[0]){let f=a.createOscillator(),g=a.createGain();f.frequency.value=t*l+u*d,this.env(g,r,.004,c*(d?.55:1),h),f.connect(g).connect(o),f.start(r),f.stop(r+h+.1)}}hiss(t,e,n,s,r,a,o=.2,l=.02,c=s){let h=this.ctx,d=h.createBufferSource(),u=h.createBiquadFilter(),f=h.createGain();d.buffer=this.noise,d.loop=!0,u.type=n,u.frequency.setValueAtTime(s,t),u.frequency.linearRampToValueAtTime(c,t+e),u.Q.value=r,this.env(f,t,l,a,e),d.connect(u).connect(f),this.send(f,o),d.start(t,Me(2)),d.stop(t+l+e+.05)}bowl(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.partials(293.7,[[1,.5,8.5,.9],[2.76,.3,5.6,1.5],[5.12,.13,3,2.1],[8.05,.05,1.5],[11.4,.02,.7]],.42*t,.7),this.hiss(e,.05,"bandpass",2300,1.2,.1*t,.3,.001)}fish(t=1,e=1){if(!this.ctx)return;let n=this.ctx,s=n.currentTime;for(let[r,a,o]of[[565*e,.55,.11],[905*e,.24,.07],[1490*e,.09,.035]]){let l=n.createOscillator(),c=n.createGain();l.frequency.setValueAtTime(r*1.1,s),l.frequency.exponentialRampToValueAtTime(r,s+.035),this.env(c,s,.0015,a*t*1.15,o),l.connect(c),this.send(c,.35),l.start(s),l.stop(s+.3)}this.hiss(s,.018,"bandpass",2600,.8,.2*t,.2,.001)}knock(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[0,.34])this.partials(1870,[[1,.16,.28],[1.51,.11,.2],[2.27,.07,.13],[3.4,.03,.08]],.2,.45,t+e),this.partials(118,[[1,.8,.12],[2.3,.3,.06]],.32,.4,t+e),this.hiss(t+e,.03,"bandpass",1300,.7,.16,.3,.001)}door(t=2.8){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=this.buf(t,(o,l)=>{let c=0,h=Me(9);for(let d=0;d<o.length;d++){let u=d/o.length,f=.5+.5*Math.sin(h+u*7+1.4*Math.sin(u*11+h)),g=34+92*f*(1-u*.55)+14*Math.sin(u*60);c+=g/l,c>=1&&(c-=1,o[d]+=(.5+.5*Math.random())*Math.sin(Math.PI*Math.min(1,u*1.06))**.7*(.25+.75*f))}}),r=e.createBufferSource();r.buffer=s;let a=e.createGain();a.gain.value=.85;for(let[o,l,c]of[[310,9,1],[640,12,.8],[1080,14,.42],[1890,12,.16]]){let h=e.createBiquadFilter(),d=e.createGain();h.type="bandpass",h.frequency.value=o,h.Q.value=l,d.gain.value=c*2.4,r.connect(h).connect(d).connect(a)}this.send(a,.5),r.start(n),this.hiss(n,t,"lowpass",260,.4,.05,.4,.4),this.partials(64,[[1,.9,.35],[1.9,.4,.2]],.42,.5,n+t*.92)}ignite(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.hiss(e,.42,"bandpass",900,.7,.15*t,.35,.05,420),this.hiss(e,.12,"highpass",3800,.5,.03*t,.2,.01)}plant(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<7;e++)this.hiss(t+e*.016+Me(.01),.03,"bandpass",Me(5200,2600),1.4,.075,.15,.003)}rustle(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;for(let n=0;n<9;n++)this.hiss(e+Me(.42),Me(.09,.03),"bandpass",Me(6200,2200),.9,Me(.075,.025)*t,.2,.008)}pour(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;for(let n=0;n<26;n++){let s=e+.05+n*.036+Me(.02),r=t.createOscillator(),a=t.createGain(),o=Me(980,480)*(1+n*.018);r.frequency.setValueAtTime(o,s),r.frequency.exponentialRampToValueAtTime(o*Me(1.7,1.25),s+.05),this.env(a,s,.004,Me(.085,.028),Me(.07,.03)),r.connect(a),this.send(a,.25),r.start(s),r.stop(s+.12)}this.hiss(e,1,"bandpass",1500,.8,.014,.2,.08)}fireOn(){if(!this.ctx||this.fireBus)return;let t=this.ctx,e=this.fireBus=t.createGain();e.gain.value=0,this.send(e,.25);let n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,n.loop=!0,s.type="lowpass",s.frequency.value=300,r.gain.value=.26,n.connect(s).connect(r).connect(e),n.start()}fireLevel(t){if(this.fireBus&&(this.fireBus.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.15),Math.random()<t*.16)){let e=this.ctx.currentTime;this.hiss(e,Me(.028,.006),"bandpass",Me(4200,900),Me(3,.8),Me(.16,.03)*Math.min(1,t),.3,.001)}}night(){if(!this.ctx||this.nightBus)return;let t=this.ctx,e=t.currentTime,n=this.nightBus=t.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(1,e+3),this.send(n,.3);let s=t.createBufferSource(),r=t.createBiquadFilter(),a=t.createGain(),o=t.createOscillator(),l=t.createGain();s.buffer=this.noise,s.loop=!0,r.type="bandpass",r.frequency.value=240,r.Q.value=.5,a.gain.value=.03,o.frequency.value=.07,l.gain.value=.018,o.connect(l).connect(a.gain),s.connect(r).connect(a).connect(n),s.start(),o.start();for(let[c,h,d,u]of[[4180,31,1.9,-.6],[4620,27,2.7,.7]]){let f=this.buf(d*2,(m,M)=>{for(let A=0;A<m.length;A++){let w=A/M%d;m[A]=w<.42?Math.sin(2*Math.PI*c*(A/M))*Math.max(0,Math.sin(2*Math.PI*h*w))**2*Math.sin(Math.PI*w/.42):0}}),g=t.createBufferSource(),_=t.createGain();g.buffer=f,g.loop=!0,_.gain.value=.0055;let p=g.connect(_);if(t.createStereoPanner){let m=t.createStereoPanner();m.pan.value=u,p=p.connect(m)}p.connect(n),g.start()}}inside(){this.nightBus&&this.nightBus.gain.setTargetAtTime(.38,this.ctx.currentTime,1.5)}string(t,e,n=.9965,s=.3){return this.buf(e,(r,a)=>{let o=a/t,l=Math.floor(o-.5),c=o-.5-l,h=(1-c)/(1+c),d=new Float32Array(l),u=0,f=0,g=.14;for(let w=0;w<l;w++){let R=w/l,b=R<g?R/g:(1-R)/(1-g);u+=(Math.random()*2-1-u)*s,d[w]=b+u*.55,f+=d[w]}f/=l;for(let w=0;w<l;w++)d[w]-=f;let _=0,p=0,m=0,M=0;for(let w=0;w<r.length;w++){let R=d[_],b=(R+p)*.5*n;p=R;let x=h*b+m-h*M;m=b,M=x,d[_]=x,_=(_+1)%l,r[w]=R*Math.min(1,w/40)*Math.min(1,(r.length-w)/(a*.4))}let A=0;for(let w of r)A=Math.max(A,Math.abs(w));for(let w=0;w<r.length;w++)r[w]/=A||1})}pluck(t,e,n=1,{slide:s=0,vib:r=0,harm:a=!1}={}){let o=this.ctx;if(a){this.partials(t,[[1,.42,3.4],[2,.16,2],[3,.05,1]],.24*n,.9,e);return}this.cache||={};let l=Math.round(t*10),c=this.cache[l]||=this.string(t,6.5,t<100?.9985:.9972),h=o.createBufferSource(),d=o.createGain(),u=o.createBiquadFilter();if(h.buffer=c,u.type="lowpass",u.frequency.setValueAtTime(3e3,e),u.frequency.exponentialRampToValueAtTime(800,e+2.4),d.gain.value=(t<120?.17:.13)*n,s){let f=2**(s/12);h.playbackRate.setValueAtTime(1,e),h.playbackRate.setValueAtTime(1,e+.42),h.playbackRate.linearRampToValueAtTime(f,e+.78)}if(r){let f=o.createOscillator(),g=o.createGain();f.frequency.value=4.6,g.gain.setValueAtTime(0,e),g.gain.linearRampToValueAtTime(.0075,e+.5),g.gain.linearRampToValueAtTime(0,e+2.4),f.connect(g).connect(h.playbackRate),f.start(e),f.stop(e+2.6)}h.connect(u).connect(d),this.send(d,.75),h.start(e),h.stop(e+6.4)}music(t=!0){if(clearTimeout(this.mt),!t||!this.ctx)return;let e=[65.41,73.42,87.31,98,110,130.81,146.83,174.61,196,220,261.63,293.66,349.23,392,440],n=[[[1,2],[6,1,"v"],[8,1.5],[6,2.5,"d"]],[[4,1.5],[9,1],[8,.5],[6,1,"v"],[4,3]],[[0,2],[7,1],[8,1,"u"],[9,2,"v"],[6,2.5]],[[11,1,"h"],[13,1,"h"],[14,1,"h"],[11,2.5,"h"]],[[3,1.5],[8,1,"v"],[9,.75],[8,.75],[6,1,"d"],[1,3]],[[6,1.5,"u"],[8,1.5,"v"],[4,1],[1,3.5]],[[13,1,"h"],[11,1,"h"],[9,1.5,"h"],[1,3]]],s=-1,r=()=>{let a;do a=Math.floor(Me(n.length));while(a===s);s=a;let o=this.ctx.currentTime+.15,l=Me(1.02,.88);for(let[c,h,d]of n[a])this.pluck(e[c],o+Me(.03),Me(1,.74),{slide:d==="u"?2:d==="d"?-2:0,vib:d==="v",harm:d==="h"}),o+=h*l;this.mt=setTimeout(r,(o-this.ctx.currentTime+Me(4.5,1.6))*1e3)};r()}};var Xg=i=>{try{return JSON.parse(localStorage.getItem(il+"."+i)||"null")}catch{return null}},qg=(i,t)=>{try{return t==null?localStorage.removeItem(il+"."+i):localStorage.setItem(il+"."+i,JSON.stringify(t)),!0}catch{return!1}},rs=i=>{let t="";for(let e=0;e<i.length;e+=8192)t+=String.fromCharCode(...i.subarray(e,e+8192));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},ol=i=>Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),hf=async(i,t)=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new t("deflate-raw"))).arrayBuffer()),Ur=[["rel","r"],["xing","x"],["ming","m"],["tablet","t"],["born","b"],["died","d"],["gate","g"],["plaque","p"],["up","u"],["down","w"],["notice","n"],["lantern","l"]],Yg=(i,t)=>[...String(i??"")].slice(0,t).join(""),$g={rel:12,xing:4,ming:12,tablet:22,born:20,died:20,gate:6,plaque:6,up:14,down:14,notice:3,lantern:2},jn=i=>{let t={...pi};for(let[e]of Ur)typeof i?.[e]=="string"&&(t[e]=Yg(i[e].replace(/[\u0000-\u001f<>]/g,""),$g[e]));return/^[\w-]{16,43}$/.test(i?.room||"")&&(t.room=i.room),/^[0-9a-f]{16}$/.test(i?.own||"")&&(t.own=i.own),t},zs=i=>Ur.some(([t])=>i[t]!==pi[t])?JSON.stringify(Ur.map(([t])=>i[t])):"",nh=i=>{let t={};for(let[e,n]of Ur)i[e]!==pi[e]&&(t[n]=i[e]);return t},ih=i=>{let t={...pi};for(let[e,n]of Ur)typeof i?.[n]=="string"&&(t[e]=i[n]);return t},sh=i=>{let t=typeof i=="string"&&/^(jpeg|webp|png),([A-Za-z0-9+/=]{16,90000})$/.exec(i);return t?{src:`data:image/${t[1]};base64,${t[2]}`,x:.5,y:.5,z:1}:null};async function uf(i){let t=nh(i);i.room&&(t.k=i.room),i.own&&(t.o=i.own);let e=new TextEncoder().encode(JSON.stringify(t));try{return"a"+rs(await hf(e,CompressionStream))}catch{return"b"+rs(e)}}async function df(i){try{let t=ol(i.slice(1)),e=i[0]==="a"?await hf(t,DecompressionStream):t,n=JSON.parse(new TextDecoder().decode(e)),s=ih(n);return s.room=n.k,s.own=n.o,{hall:jn(s),photo:sh(n.i)}}catch{return null}}var Ot={get:Xg,put:qg};var fe=(i,t=document)=>t.querySelector(i),ff=(i,t=document)=>[...t.querySelectorAll(i)],Zg=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="text"?n.textContent=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r!=null&&n.setAttribute(s,r);return n.append(...e),n};function pf(i){let t=fe("#letter"),e=fe("#words"),n=fe("#send"),s=()=>{n.disabled=!e.value.trim()};e.addEventListener("input",s),s(),n.addEventListener("click",()=>{let $=e.value.trim();$&&(i.sound.start(),i.close(),e.value="",s(),i.burn($))});for(let $ of ff("[data-close]"))$.addEventListener("click",()=>i.close());let r=fe("#arrange"),a=$=>fe(`[name="${$}"]`,r),o={},l=($,it,St=260)=>{clearTimeout(o[$]),o[$]=setTimeout(it,St)},c=()=>{i.guest||Ot.put("hall",i.hall)},h=(...$)=>{c();for(let it of $)l(it,()=>i.dress(it).then(()=>i.words()))},d=($,it,St,vt)=>{$.replaceChildren(...it.map((Pt,ne)=>Zg("button",{type:"button",class:"chip","data-v":String(Pt?.id??ne),text:St(Pt),onclick:()=>vt(Pt,ne)})))},u=($,it)=>{for(let St of ff(".chip",$))St.setAttribute("aria-pressed",String(St.dataset.v===String(it)))},f=fe("#rel"),g=fe("#plaques"),_=fe("#couplets"),p=fe("#notices"),m=a("who"),M=$=>{fe("#picnote").textContent=$},A="\u9078\u597D\u7684\u7167\u7247\u6703\u81EA\u52D5\u8F49\u6210\u9ED1\u767D\u7167\uFF0C\u5B58\u5728\u9019\u652F\u88DD\u7F6E\u88E1\u3002\u8ACB\u89AA\u53CB\u4F86\u6642\uFF0C\u518D\u9078\u8981\u4E0D\u8981\u8B93\u4ED6\u5011\u770B\u5230\u3002",w="\u5DF2\u8F49\u6210\u9ED1\u767D\u7167\u3002\u62D6\u66F3\u7167\u7247\u5C0D\u6E96\u81C9\uFF0C\u6ED1\u687F\u53EF\u4EE5\u653E\u5927\u3002",R=()=>{let $=Oi(i.hall.tablet).length;fe("#count").textContent=`\u4F9D\u7FD2\u4FD7\uFF0C\u724C\u4F4D\u5B57\u6578\u8981\u843D\u5728\u300C\u8001\u300D\u5B57\uFF08\u4E03\u3001\u5341\u4E8C\u3001\u5341\u4E03\uFF09\u3002\u73FE\u5728${mi($)}\u5B57${$c(i.hall.tablet)?"\uFF0C\u525B\u597D\u3002":"\u3002"}`},b=()=>{let $=i.hall,it=!!i.photo;for(let St of["tablet","born","died","gate","plaque","up","down"])document.activeElement!==a(St)&&(a(St).value=$[St]);document.activeElement!==m&&(m.value=$.xing+$.ming),u(f,$.rel),u(g,qc.indexOf($.plaque)),u(_,sl.findIndex(St=>St[0]===$.up&&St[1]===$.down)),u(p,Yc.indexOf($.notice)),R(),fe("#guest").hidden=!i.guest,fe("#nopic").hidden=!it,fe("#pic").textContent=it?"\u63DB\u4E00\u5F35\u7167\u7247":"\u9078\u4E00\u5F35\u7167\u7247",fe("#zoom").hidden=!it,a("zoom").value=String(i.photo?.z||1),fe("#shot").classList.toggle("has",it)},x=($,it=i.hall.rel,St=!1)=>{let vt=i.hall,Pt=St||vt.tablet===Zc(vt.rel,vt.xing,vt.ming),ne=St||vt.gate===Jc(vt.rel,vt.xing,vt.ming);vt.rel=it;let[re,Ne]=Yd($,it),ae=jn({...vt,xing:re,ming:Ne});vt.xing=ae.xing,vt.ming=ae.ming,Pt&&(vt.tablet=jn({...vt,tablet:Zc(it,vt.xing,vt.ming)}).tablet),ne&&(vt.gate=jn({...vt,gate:Jc(it,vt.xing,vt.ming)}).gate),vt.lantern=it==="zuxian"&&vt.xing?vt.xing:"\u5960"},S=()=>{x(m.value),b(),h("name","tablet","plaque","lantern")};m.addEventListener("input",$=>{$.isComposing||S()}),m.addEventListener("compositionend",S),m.addEventListener("keydown",$=>{$.key==="Enter"&&!$.isComposing&&m.blur()}),d(f,Xd,$=>$.name,$=>{let it=i.hall;x(it.xing+it.ming,$.id,!0),it.plaque=$.plaque,[it.up,it.down]=sl[$.couplet],it.notice=$.notice,b(),h("name","tablet","plaque","couplet","notice","lantern")}),d(g,qc,$=>$,$=>{i.hall.plaque=$,b(),h("plaque")}),d(_,sl,$=>$[0]+"\u3000"+$[1],$=>{[i.hall.up,i.hall.down]=$,b(),h("couplet")}),d(p,Yc,$=>$||"\u4E0D\u8CBC",$=>{i.hall.notice=$,b(),h("notice")});let P={tablet:["tablet"],born:["tablet","name"],died:["tablet","name"],gate:["plaque"],plaque:["plaque"],up:["couplet"],down:["couplet"]},C=($,it)=>{i.hall[$]=jn({...i.hall,[$]:a($).value})[$],b(),h(...it)};for(let[$,it]of Object.entries(P))a($).addEventListener("input",St=>{St.isComposing||C($,it)}),a($).addEventListener("compositionend",()=>C($,it));let F=fe("#file"),B=fe("#shot"),L=B.getContext("2d"),E=null,N=null,H=()=>{!i.guest&&!Ot.put("photo",i.photo)&&M("\u7167\u7247\u653E\u4E0A\u53BB\u4E86\uFF0C\u4F46\u9019\u652F\u88DD\u7F6E\u7684\u7A7A\u9593\u4E0D\u5920\uFF0C\u4E0B\u6B21\u6253\u958B\u4E0D\u6703\u7559\u8457\u3002")},z=async()=>{let $=i.photo?.src;if($!==N){N=$;try{E=$?await Fi($):null}catch{E=null}if($!==i.photo?.src)return}let it=B.width,St=B.height;if(L.imageSmoothingQuality="high",!E){L.fillStyle="#e4d8bc",L.fillRect(0,0,it,St),L.fillStyle="rgba(60,44,30,.20)",L.beginPath(),L.ellipse(it/2,St*.4,it*.185,St*.165,0,0,7),L.fill(),L.beginPath(),L.ellipse(it/2,St*.99,it*.4,St*.36,0,Math.PI,0),L.fill();return}let vt=ss(E,i.photo);L.drawImage(E,vt.x,vt.y,vt.w,vt.h,0,0,it,St)},Y=()=>{z(),l("photo",()=>i.dress("photo"),70),l("keep",H,400)},X=($,it,St)=>{let vt=i.photo;if(!vt||!E)return;let Pt=ss(E,vt);vt.x=(Pt.x+Pt.w/2)/E.width,vt.y=(Pt.y+Pt.h/2)/E.height,St&&(vt.z=Math.min(5,Math.max(1,St))),vt.x-=$/E.width,vt.y-=it/E.height;let ne=ss(E,vt);vt.x=(ne.x+ne.w/2)/E.width,vt.y=(ne.y+ne.h/2)/E.height,a("zoom").value=String(vt.z||1),Y()};fe("#pic").addEventListener("click",()=>F.click()),F.addEventListener("change",async()=>{let $=F.files[0];if(F.value="",!!$){M("\u6B63\u5728\u8F49\u6210\u9ED1\u767D\u7167\u3002"),r.setAttribute("aria-busy","true");try{i.photo=await Xc($),H(),b(),await z(),await i.dress("photo"),i.words(),M(w),pt=!0}catch{M("\u9019\u5F35\u7167\u7247\u6253\u4E0D\u958B\uFF0C\u8ACB\u63DB\u6210 JPG \u6216 PNG \u518D\u8A66\u3002")}finally{r.removeAttribute("aria-busy")}}}),fe("#nopic").addEventListener("click",()=>{i.photo=null,i.guest||Ot.put("photo",null),b(),M(A),z(),h("photo")}),a("zoom").addEventListener("input",()=>X(0,0,Number(a("zoom").value)));let J=new Map,dt=0,yt=()=>ss(E,i.photo).w/B.getBoundingClientRect().width;B.addEventListener("pointerdown",$=>{B.setPointerCapture($.pointerId),J.set($.pointerId,$),dt=0}),B.addEventListener("pointermove",$=>{let it=J.get($.pointerId);if(!it||!i.photo||!E)return;let St=$.clientX-it.clientX,vt=$.clientY-it.clientY;if(J.set($.pointerId,$),J.size>1){let[Pt,ne]=[...J.values()],re=Math.hypot(Pt.clientX-ne.clientX,Pt.clientY-ne.clientY),Ne=yt();X(St/J.size*Ne,vt/J.size*Ne,dt?(i.photo.z||1)*(re/dt):0),dt=re}else{let Pt=yt();X(St*Pt,vt*Pt)}});let Wt=$=>{J.delete($.pointerId),dt=0};B.addEventListener("click",()=>{i.photo||F.click()}),B.addEventListener("pointerup",Wt),B.addEventListener("pointercancel",Wt),B.addEventListener("wheel",$=>{i.photo&&($.preventDefault(),X(0,0,(i.photo.z||1)*Math.exp(-$.deltaY*.0015)))},{passive:!1}),B.addEventListener("keydown",$=>{let it={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[$.key];if(!i.photo){($.key==="Enter"||$.key===" ")&&($.preventDefault(),F.click());return}if(it&&E){$.preventDefault();let St=yt()*8;X(it[0]*St,it[1]*St)}});let K=fe("#reset"),ft=fe("#resetnote"),Mt=0,Ct=()=>{clearTimeout(Mt),Mt=0,K.textContent="\u6062\u5FA9\u539F\u6A23",ft.textContent=""};K.addEventListener("click",()=>{if(i.guest)i.hall={...i.given.hall,room:i.hall.room,own:i.hall.own},i.photo=i.given.photo;else{if(!Mt&&(zs(i.hall)||i.photo)){K.textContent="\u78BA\u5B9A\u6062\u5FA9\u539F\u6A23",ft.textContent=Ot.get("shared")?"\u9019\u652F\u88DD\u7F6E\u6703\u63DB\u56DE\u7A7A\u7684\u9748\u5802\u3002\u89AA\u53CB\u770B\u5230\u7684\u4E0D\u8B8A\uFF0C\u6253\u958B\u4F60\u50B3\u7D66\u4ED6\u5011\u7684\u9023\u7D50\u5C31\u80FD\u56DE\u4F86\u3002":"\u540D\u5B57\u3001\u7167\u7247\u548C\u984C\u5B57\u90FD\u6703\u6E05\u6389\u3002",Mt=setTimeout(Ct,8e3),ft.scrollIntoView({block:"nearest"});return}Ct(),i.hall={...pi},i.photo=null,i.part(),Ot.put("photo",null)}c(),b(),M(A),z(),h("plaque","couplet","tablet","lantern","notice","photo","name")}),fe("#mine").addEventListener("click",()=>{for(let $ of["incense","flowers","tea"])Ot.put($,i.got($));i.claimed(),i.guest=!1,i.at="",Ot.put("hall",i.hall),Ot.put("photo",i.photo),history.replaceState(null,"",location.pathname+location.search),Ot.put("shared",!!i.hall.room),b(),M("\u5DF2\u5B58\u6210\u4F60\u7684\u9748\u5802\uFF0C\u4E4B\u5F8C\u6253\u958B\u7DB2\u7AD9\u5C31\u662F\u9019\u4E00\u5EA7\u3002")});let pt=!1,Bt="";i.arrange=$=>{i.busy||i.state!=="hall"||(M(i.photo?w:A),b(),z(),Bt=i.name,pt=!1,fe(".scroll",r).scrollTop=0,i.open("arrange"),i.aim($))},fe("#open-arrange").addEventListener("click",()=>{i.sound.start(),i.arrange("face")});for(let $ of["focusin","pointerdown"])r.addEventListener($,it=>{let St=it.target.closest?.("fieldset");St&&i.aim(St.id==="portrait"?"face":"lay")});i.onclose=$=>{$==="arrange"&&(Ct(),i.relaid()),!($!=="arrange"||!(pt||i.name&&i.name!==Bt))&&(i.stir=.7,i.sound.bowl(.6))}}var mf=[[12288,12290],[12293,12293],[12295,12295],[12300,12301],[12353,12435],[12445,12446],[12449,12534],[12542,12542],[19968,19969],[19971,19971],[19975,19979],[19981,19982],[19984,19985],[19988,19990],[19992,19993],[19998,19998],[20006,20006],[20013,20013],[20017,20018],[20024,20025],[20027,20028],[20034,20035],[20037,20037],[20043,20043],[20045,20047],[20054,20054],[20056,20057],[20061,20063],[20083,20083],[20094,20094],[20098,20098],[20102,20102],[20104,20104],[20107,20108],[20110,20110],[20113,20114],[20116,20117],[20121,20121],[20123,20123],[20126,20127],[20129,20130],[20132,20134],[20136,20136],[20139,20142],[20147,20147],[20150,20150],[20154,20154],[20160,20162],[20164,20164],[20166,20167],[20170,20171],[20173,20173],[20180,20185],[20189,20191],[20193,20193],[20195,20197],[20208,20208],[20210,20210],[20214,20215],[20219,20219],[20224,20225],[20233,20234],[20237,20241],[20253,20253],[20271,20272],[20276,20276],[20278,20278],[20280,20280],[20282,20282],[20284,20285],[20291,20291],[20294,20295],[20301,20305],[20307,20307],[20309,20311],[20313,20318],[20329,20329],[20335,20336],[20339,20339],[20341,20342],[20347,20348],[20351,20351],[20355,20355],[20358,20358],[20360,20360],[20363,20363],[20365,20365],[20367,20367],[20369,20370],[20372,20372],[20374,20374],[20376,20376],[20378,20379],[20381,20381],[20398,20399],[20405,20406],[20415,20415],[20418,20420],[20425,20426],[20429,20430],[20432,20433],[20436,20436],[20439,20440],[20442,20443],[20445,20445],[20447,20449],[20462,20463],[20465,20465],[20467,20467],[20469,20470],[20472,20472],[20474,20474],[20478,20478],[20485,20486],[20489,20489],[20491,20491],[20493,20493],[20495,20495],[20497,20498],[20500,20500],[20502,20502],[20505,20506],[20510,20511],[20513,20515],[20517,20518],[20520,20525],[20544,20544],[20547,20547],[20550,20553],[20559,20559],[20565,20565],[20570,20570],[20572,20572],[20581,20581],[20592,20592],[20594,20594],[20596,20598],[20605,20605],[20608,20608],[20613,20613],[20621,20621],[20625,20625],[20628,20628],[20632,20634],[20652,20653],[20658,20661],[20663,20663],[20670,20670],[20674,20674],[20677,20677],[20681,20682],[20687,20687],[20689,20689],[20693,20694],[20698,20698],[20707,20707],[20709,20709],[20711,20711],[20717,20718],[20725,20725],[20729,20729],[20731,20731],[20736,20736],[20738,20738],[20740,20740],[20745,20745],[20754,20754],[20756,20757],[20760,20760],[20762,20762],[20767,20767],[20769,20769],[20778,20778],[20786,20786],[20791,20791],[20794,20796],[20799,20801],[20803,20809],[20811,20813],[20818,20818],[20820,20820],[20826,20826],[20828,20828],[20834,20834],[20837,20837],[20840,20841],[20843,20846],[20849,20849],[20853,20856],[20860,20860],[20864,20864],[20873,20874],[20877,20877],[20879,20879],[20881,20883],[20885,20885],[20887,20887],[20896,20896],[20898,20898],[20900,20901],[20906,20906],[20908,20908],[20912,20913],[20918,20919],[20925,20926],[20932,20934],[20939,20941],[20956,20957],[20960,20961],[20976,20977],[20981,20982],[20984,20986],[20989,20989],[20992,20992],[20995,20995],[20998,21e3],[21002,21002],[21006,21006],[21009,21009],[21015,21015],[21021,21021],[21028,21029],[21033,21034],[21038,21038],[21040,21040],[21043,21043],[21046,21048],[21050,21051],[21059,21060],[21063,21063],[21066,21069],[21076,21076],[21078,21078],[21083,21083],[21085,21086],[21097,21098],[21103,21103],[21106,21106],[21108,21109],[21117,21117],[21119,21119],[21123,21123],[21127,21129],[21133,21133],[21137,21137],[21147,21147],[21151,21152],[21155,21155],[21158,21158],[21161,21165],[21180,21180],[21182,21182],[21184,21185],[21187,21187],[21191,21191],[21193,21193],[21197,21197],[21202,21202],[21205,21205],[21207,21209],[21211,21211],[21213,21215],[21218,21220],[21222,21222],[21235,21235],[21237,21237],[21240,21240],[21242,21242],[21246,21247],[21253,21254],[21256,21256],[21261,21261],[21263,21264],[21269,21271],[21273,21274],[21277,21277],[21280,21281],[21283,21283],[21290,21290],[21295,21295],[21297,21297],[21305,21305],[21311,21313],[21315,21315],[21317,21317],[21319,21322],[21325,21325],[21329,21332],[21335,21335],[21338,21338],[21340,21340],[21342,21342],[21344,21344],[21350,21350],[21358,21363],[21365,21365],[21367,21368],[21371,21371],[21375,21375],[21378,21378],[21380,21380],[21398,21398],[21400,21400],[21402,21402],[21407,21407],[21413,21413],[21421,21421],[21426,21426],[21435,21435],[21443,21443],[21448,21451],[21453,21453],[21460,21460],[21462,21463],[21467,21467],[21471,21471],[21473,21477],[21480,21491],[21496,21496],[21505,21505],[21507,21508],[21512,21521],[21531,21531],[21533,21536],[21542,21542],[21545,21545],[21547,21550],[21558,21558],[21560,21561],[21563,21566],[21568,21568],[21570,21570],[21574,21574],[21576,21576],[21578,21578],[21582,21582],[21608,21608],[21616,21617],[21619,21619],[21621,21623],[21627,21629],[21632,21632],[21636,21636],[21638,21638],[21643,21644],[21646,21646],[21648,21648],[21650,21650],[21666,21666],[21669,21669],[21672,21673],[21675,21676],[21679,21679],[21683,21683],[21688,21688],[21692,21694],[21696,21698],[21700,21700],[21703,21705],[21729,21730],[21733,21734],[21736,21737],[21741,21742],[21746,21746],[21754,21754],[21757,21757],[21759,21759],[21764,21764],[21766,21767],[21775,21776],[21780,21780],[21806,21807],[21809,21809],[21811,21811],[21816,21817],[21822,21822],[21824,21824],[21828,21830],[21839,21839],[21846,21847],[21852,21852],[21854,21854],[21859,21859],[21883,21884],[21886,21886],[21888,21888],[21891,21892],[21895,21895],[21897,21899],[21912,21914],[21916,21917],[21919,21919],[21927,21928],[21930,21932],[21934,21934],[21956,21957],[21959,21959],[21972,21972],[21978,21978],[21980,21980],[21983,21983],[21987,21988],[22007,22007],[22009,22009],[22013,22014],[22022,22022],[22025,22025],[22036,22036],[22038,22039],[22043,22043],[22057,22057],[22063,22063],[22066,22066],[22068,22068],[22070,22070],[22072,22072],[22082,22082],[22092,22092],[22094,22094],[22099,22099],[22116,22116],[22120,22120],[22122,22124],[22132,22132],[22136,22136],[22144,22144],[22150,22151],[22159,22159],[22169,22169],[22181,22181],[22190,22190],[22196,22196],[22198,22198],[22204,22204],[22208,22211],[22216,22216],[22218,22218],[22225,22225],[22227,22227],[22231,22231],[22234,22235],[22238,22238],[22240,22240],[22254,22254],[22256,22256],[22265,22266],[22271,22271],[22275,22276],[22280,22281],[22283,22283],[22285,22285],[22290,22291],[22294,22294],[22296,22296],[22300,22300],[22303,22303],[22312,22312],[22317,22317],[22320,22320],[22331,22331],[22336,22336],[22343,22343],[22346,22346],[22350,22353],[22369,22369],[22372,22372],[22374,22374],[22377,22378],[22402,22402],[22411,22411],[22419,22419],[22432,22432],[22434,22436],[22467,22467],[22470,22471],[22475,22475],[22478,22478],[22482,22482],[22484,22484],[22492,22492],[22495,22496],[22499,22499],[22516,22516],[22519,22519],[22521,22522],[22524,22524],[22528,22528],[22530,22530],[22533,22534],[22538,22539],[22553,22553],[22557,22557],[22561,22561],[22564,22564],[22570,22570],[22575,22577],[22580,22581],[22589,22589],[22602,22603],[22609,22610],[22612,22612],[22615,22618],[22622,22622],[22626,22626],[22635,22635],[22645,22645],[22649,22649],[22654,22654],[22659,22659],[22661,22661],[22675,22675],[22684,22684],[22686,22687],[22696,22696],[22699,22699],[22702,22702],[22707,22707],[22714,22714],[22718,22718],[22721,22721],[22725,22725],[22727,22727],[22737,22737],[22739,22739],[22741,22741],[22744,22745],[22750,22751],[22756,22756],[22763,22764],[22767,22767],[22777,22778],[22780,22781],[22799,22799],[22805,22806],[22809,22810],[22812,22812],[22818,22818],[22821,22821],[22823,22823],[22825,22830],[22833,22833],[22839,22840],[22846,22846],[22852,22852],[22855,22857],[22862,22865],[22867,22869],[22871,22872],[22874,22874],[22880,22880],[22882,22882],[22887,22887],[22889,22890],[22894,22894],[22899,22900],[22904,22904],[22909,22909],[22913,22916],[22922,22922],[22925,22925],[22931,22931],[22934,22934],[22937,22937],[22941,22941],[22947,22949],[22952,22952],[22962,22962],[22969,22971],[22974,22974],[22982,22982],[22987,22987],[22992,22993],[22995,22996],[23002,23002],[23004,23004],[23013,23014],[23016,23016],[23018,23018],[23030,23030],[23035,23035],[23039,23039],[23041,23041],[23043,23043],[23049,23049],[23057,23057],[23064,23064],[23068,23068],[23071,23072],[23077,23077],[23081,23081],[23093,23094],[23100,23100],[23104,23105],[23110,23110],[23113,23113],[23130,23130],[23138,23138],[23142,23142],[23146,23146],[23148,23148],[23167,23167],[23186,23186],[23194,23195],[23228,23230],[23233,23234],[23241,23241],[23243,23244],[23254,23255],[23265,23265],[23267,23267],[23270,23270],[23273,23273],[23291,23291],[23305,23305],[23307,23308],[23318,23318],[23338,23338],[23340,23340],[23344,23344],[23346,23346],[23358,23358],[23360,23360],[23363,23363],[23365,23365],[23376,23377],[23380,23384],[23386,23389],[23391,23391],[23395,23397],[23401,23401],[23403,23403],[23408,23409],[23411,23411],[23413,23413],[23416,23416],[23418,23418],[23427,23427],[23429,23429],[23431,23433],[23435,23436],[23439,23439],[23445,23445],[23447,23452],[23458,23462],[23470,23470],[23472,23472],[23475,23478],[23480,23481],[23487,23488],[23490,23490],[23492,23495],[23500,23500],[23504,23504],[23506,23508],[23512,23512],[23518,23519],[23521,23522],[23524,23529],[23531,23532],[23534,23534],[23536,23536],[23541,23542],[23544,23544],[23546,23546],[23553,23553],[23556,23556],[23559,23563],[23565,23567],[23569,23569],[23574,23574],[23578,23578],[23586,23586],[23588,23588],[23592,23592],[23601,23601],[23608,23612],[23614,23617],[23621,23622],[23624,23624],[23627,23627],[23629,23633],[23637,23637],[23648,23648],[23650,23650],[23652,23653],[23660,23660],[23662,23663],[23665,23665],[23673,23673],[23692,23692],[23696,23697],[23700,23700],[23713,23713],[23718,23718],[23720,23721],[23723,23724],[23729,23729],[23731,23731],[23734,23736],[23751,23751],[23769,23769],[23784,23784],[23786,23786],[23789,23789],[23792,23792],[23798,23798],[23803,23803],[23805,23805],[23815,23815],[23819,23819],[23822,23822],[23825,23825],[23828,23828],[23830,23831],[23833,23835],[23839,23839],[23842,23842],[23847,23847],[23849,23849],[23874,23874],[23883,23884],[23886,23886],[23888,23888],[23890,23890],[23913,23913],[23916,23916],[23919,23919],[23938,23938],[23940,23940],[23943,23943],[23965,23965],[23970,23970],[23980,23980],[23982,23982],[23991,23992],[23994,23994],[23996,23997],[24009,24009],[24013,24013],[24018,24018],[24022,24022],[24029,24030],[24033,24034],[24037,24040],[24043,24043],[24046,24046],[24049,24052],[24055,24055],[24061,24062],[24066,24067],[24070,24070],[24076,24076],[24081,24081],[24086,24086],[24089,24091],[24093,24093],[24101,24101],[24107,24107],[24109,24109],[24115,24115],[24118,24120],[24125,24125],[24128,24128],[24131,24133],[24140,24140],[24142,24142],[24148,24149],[24151,24151],[24159,24159],[24161,24163],[24178,24182],[24184,24185],[24187,24190],[24196,24196],[24199,24199],[24202,24202],[24207,24207],[24213,24215],[24218,24218],[24220,24220],[24224,24224],[24230,24231],[24235,24235],[24237,24237],[24245,24248],[24257,24258],[24264,24266],[24275,24275],[24278,24278],[24282,24283],[24285,24285],[24287,24291],[24296,24297],[24300,24300],[24305,24305],[24307,24307],[24310,24311],[24314,24314],[24318,24319],[24321,24321],[24324,24324],[24330,24331],[24335,24335],[24339,24341],[24343,24344],[24347,24347],[24351,24351],[24358,24359],[24361,24361],[24365,24365],[24369,24369],[24373,24373],[24375,24376],[24380,24380],[24392,24392],[24394,24394],[24396,24396],[24398,24398],[24406,24407],[24409,24409],[24413,24413],[24418,24418],[24423,24423],[24425,24429],[24432,24433],[24435,24435],[24439,24439],[24441,24441],[24444,24444],[24447,24450],[24453,24453],[24455,24456],[24458,24460],[24464,24466],[24471,24473],[24478,24478],[24480,24481],[24488,24490],[24493,24494],[24501,24501],[24503,24503],[24505,24505],[24508,24509],[24515,24515],[24517,24517],[24524,24525],[24534,24537],[24541,24542],[24544,24544],[24548,24548],[24555,24555],[24561,24561],[24565,24565],[24568,24568],[24571,24571],[24573,24573],[24575,24575],[24590,24592],[24594,24594],[24597,24598],[24601,24601],[24603,24605],[24608,24609],[24613,24619],[24623,24623],[24641,24643],[24646,24646],[24653,24653],[24656,24656],[24661,24661],[24665,24666],[24669,24669],[24671,24671],[24674,24677],[24680,24685],[24687,24688],[24705,24705],[24707,24709],[24713,24714],[24716,24717],[24722,24722],[24724,24724],[24726,24727],[24730,24731],[24735,24736],[24739,24739],[24754,24754],[24756,24758],[24760,24760],[24764,24765],[24773,24775],[24785,24785],[24787,24787],[24789,24789],[24792,24792],[24794,24794],[24796,24796],[24799,24801],[24816,24820],[24822,24823],[24825,24827],[24832,24833],[24835,24835],[24838,24838],[24840,24841],[24845,24847],[24853,24853],[24858,24859],[24863,24863],[24871,24872],[24876,24876],[24884,24884],[24887,24887],[24894,24895],[24900,24900],[24903,24904],[24906,24910],[24915,24915],[24917,24917],[24920,24920],[24922,24922],[24925,24925],[24927,24927],[24930,24931],[24933,24933],[24935,24936],[24939,24939],[24942,24942],[24944,24945],[24947,24951],[24958,24958],[24962,24962],[24970,24970],[24974,24974],[24976,24977],[24980,24980],[24982,24982],[24986,24986],[24996,24996],[24999,24999],[25001,25001],[25003,25004],[25006,25006],[25010,25010],[25014,25014],[25018,25018],[25022,25022],[25027,25027],[25030,25037],[25059,25059],[25062,25062],[25074,25074],[25078,25080],[25082,25082],[25084,25088],[25096,25098],[25100,25102],[25104,25106],[25108,25108],[25110,25110],[25114,25115],[25119,25119],[25121,25121],[25130,25130],[25134,25134],[25136,25136],[25138,25140],[25151,25153],[25159,25161],[25163,25163],[25165,25166],[25171,25171],[25176,25176],[25179,25179],[25182,25182],[25184,25184],[25187,25187],[25198,25198],[25201,25201],[25206,25206],[25209,25209],[25212,25212],[25214,25216],[25219,25220],[25225,25226],[25233,25240],[25259,25260],[25265,25265],[25269,25269],[25273,25273],[25275,25277],[25282,25282],[25286,25290],[25292,25293],[25295,25300],[25303,25305],[25307,25308],[25324,25327],[25329,25329],[25331,25331],[25333,25335],[25342,25343],[25345,25346],[25351,25353],[25356,25356],[25361,25361],[25384,25384],[25387,25387],[25391,25391],[25402,25402],[25405,25406],[25417,25417],[25420,25421],[25423,25424],[25429,25429],[25431,25431],[25447,25449],[25451,25451],[25454,25454],[25458,25458],[25462,25463],[25466,25467],[25472,25472],[25475,25475],[25480,25481],[25484,25484],[25486,25487],[25490,25490],[25494,25494],[25496,25496],[25499,25499],[25503,25507],[25509,25509],[25511,25516],[25534,25534],[25536,25536],[25539,25540],[25542,25542],[25545,25545],[25551,25552],[25554,25554],[25558,25558],[25562,25563],[25569,25569],[25571,25571],[25577,25577],[25581,25582],[25588,25590],[25606,25606],[25613,25613],[25615,25615],[25619,25620],[25622,25623],[25628,25628],[25638,25638],[25640,25640],[25644,25645],[25652,25652],[25654,25654],[25662,25662],[25678,25678],[25681,25681],[25688,25688],[25696,25696],[25703,25703],[25705,25705],[25711,25711],[25718,25718],[25720,25720],[25722,25722],[25736,25736],[25746,25747],[25749,25749],[25754,25754],[25757,25758],[25764,25765],[25769,25769],[25771,25771],[25773,25774],[25776,25776],[25778,25778],[25787,25788],[25793,25794],[25797,25797],[25799,25799],[25802,25802],[25805,25806],[25810,25810],[25812,25812],[25816,25816],[25818,25818],[25824,25824],[25826,25827],[25830,25830],[25836,25836],[25839,25839],[25841,25842],[25844,25844],[25850,25850],[25853,25854],[25856,25856],[25880,25880],[25884,25885],[25890,25892],[25898,25900],[25903,25903],[25910,25913],[25915,25915],[25918,25919],[25925,25925],[25928,25928],[25935,25935],[25937,25937],[25941,25945],[25949,25950],[25954,25955],[25958,25958],[25964,25964],[25970,25970],[25972,25973],[25975,25976],[25986,25987],[25991,25991],[25996,25996],[26e3,26001],[26007,26007],[26009,26009],[26011,26012],[26015,26015],[26017,26017],[26020,26021],[26023,26023],[26027,26028],[26031,26032],[26039,26039],[26041,26041],[26044,26045],[26049,26049],[26051,26054],[26059,26060],[26063,26063],[26066,26066],[26071,26071],[26075,26075],[26081,26082],[26085,26086],[26088,26089],[26092,26093],[26097,26097],[26106,26107],[26112,26112],[26114,26115],[26118,26119],[26121,26122],[26124,26124],[26126,26127],[26131,26133],[26140,26140],[26143,26144],[26148,26149],[26151,26152],[26157,26159],[26161,26161],[26164,26166],[26177,26179],[26185,26185],[26191,26191],[26194,26194],[26201,26202],[26205,26207],[26210,26210],[26212,26214],[26216,26216],[26222,26224],[26228,26228],[26230,26230],[26234,26234],[26244,26244],[26247,26249],[26257,26257],[26262,26265],[26269,26269],[26272,26272],[26274,26274],[26283,26283],[26286,26286],[26290,26290],[26292,26292],[26296,26297],[26302,26302],[26308,26308],[26310,26311],[26313,26313],[26326,26326],[26329,26330],[26332,26333],[26336,26336],[26342,26342],[26345,26345],[26352,26352],[26354,26356],[26359,26361],[26364,26364],[26366,26368],[26371,26371],[26376,26377],[26379,26379],[26381,26381],[26383,26383],[26388,26389],[26391,26391],[26395,26395],[26397,26397],[26399,26399],[26406,26408],[26410,26414],[26417,26417],[26420,26420],[26424,26424],[26426,26426],[26429,26429],[26431,26431],[26438,26438],[26441,26441],[26446,26449],[26451,26451],[26454,26454],[26457,26457],[26460,26460],[26462,26464],[26474,26474],[26477,26477],[26479,26483],[26485,26485],[26487,26487],[26492,26492],[26494,26495],[26501,26501],[26503,26503],[26505,26505],[26507,26508],[26512,26512],[26517,26517],[26519,26519],[26522,26522],[26524,26525],[26543,26543],[26547,26548],[26550,26553],[26555,26555],[26560,26561],[26564,26564],[26566,26566],[26570,26570],[26574,26577],[26579,26580],[26584,26584],[26586,26586],[26589,26590],[26594,26594],[26596,26596],[26599,26599],[26601,26601],[26604,26604],[26606,26607],[26609,26609],[26611,26613],[26618,26618],[26623,26623],[26643,26643],[26646,26647],[26657,26657],[26665,26667],[26674,26674],[26676,26676],[26680,26681],[26684,26685],[26688,26692],[26694,26694],[26696,26696],[26701,26702],[26704,26705],[26707,26708],[26740,26740],[26742,26743],[26750,26751],[26753,26753],[26755,26755],[26757,26757],[26767,26767],[26771,26772],[26775,26775],[26779,26779],[26781,26781],[26783,26784],[26786,26786],[26791,26792],[26797,26797],[26799,26801],[26803,26803],[26805,26805],[26820,26820],[26822,26822],[26824,26825],[26827,26827],[26829,26829],[26834,26834],[26836,26837],[26839,26840],[26842,26842],[26847,26849],[26851,26851],[26855,26855],[26862,26863],[26866,26866],[26873,26874],[26884,26885],[26888,26888],[26891,26895],[26898,26898],[26917,26917],[26922,26922],[26928,26928],[26932,26932],[26937,26937],[26941,26941],[26943,26943],[26954,26954],[26963,26964],[26969,26970],[26972,26974],[26976,26976],[26978,26978],[26984,26984],[26986,26987],[26989,26991],[26996,26997],[26999,27001],[27010,27010],[27022,27022],[27025,27025],[27028,27029],[27035,27036],[27040,27040],[27047,27047],[27054,27054],[27057,27057],[27060,27060],[27067,27067],[27070,27071],[27073,27073],[27075,27075],[27082,27086],[27088,27088],[27091,27091],[27097,27097],[27106,27106],[27111,27112],[27115,27115],[27117,27117],[27122,27122],[27131,27131],[27133,27133],[27135,27135],[27138,27138],[27141,27141],[27146,27146],[27155,27156],[27159,27159],[27161,27161],[27163,27163],[27166,27167],[27169,27169],[27171,27171],[27189,27189],[27192,27194],[27197,27197],[27204,27204],[27206,27208],[27211,27211],[27224,27225],[27231,27231],[27233,27234],[27238,27238],[27243,27243],[27262,27264],[27268,27268],[27277,27278],[27280,27280],[27287,27287],[27292,27292],[27296,27296],[27298,27299],[27308,27308],[27310,27310],[27315,27315],[27320,27320],[27323,27323],[27330,27331],[27345,27345],[27347,27347],[27354,27355],[27358,27359],[27368,27368],[27370,27370],[27386,27387],[27396,27396],[27402,27402],[27410,27410],[27414,27414],[27424,27425],[27427,27427],[27442,27442],[27447,27450],[27453,27454],[27459,27459],[27463,27463],[27465,27465],[27468,27468],[27470,27470],[27472,27472],[27476,27476],[27481,27481],[27483,27483],[27487,27487],[27489,27494],[27498,27498],[27511,27513],[27515,27515],[27519,27520],[27523,27524],[27526,27526],[27529,27530],[27533,27533],[27541,27542],[27544,27544],[27550,27550],[27556,27556],[27562,27563],[27567,27567],[27570,27571],[27573,27573],[27575,27575],[27578,27578],[27580,27580],[27583,27584],[27589,27590],[27595,27595],[27597,27597],[27599,27599],[27602,27604],[27606,27606],[27608,27608],[27611,27611],[27627,27628],[27631,27631],[27635,27635],[27656,27656],[27663,27663],[27665,27665],[27667,27668],[27675,27675],[27683,27684],[27700,27700],[27704,27704],[27710,27714],[27726,27726],[27728,27728],[27733,27733],[27735,27735],[27740,27744],[27752,27752],[27754,27754],[27759,27760],[27762,27763],[27770,27770],[27773,27774],[27777,27779],[27782,27782],[27784,27784],[27788,27789],[27792,27792],[27794,27795],[27798,27798],[27801,27803],[27819,27819],[27822,27822],[27825,27825],[27827,27827],[27832,27839],[27841,27841],[27844,27845],[27849,27850],[27852,27852],[27859,27859],[27861,27861],[27863,27863],[27865,27867],[27869,27869],[27873,27875],[27877,27877],[27880,27880],[27887,27889],[27891,27891],[27908,27908],[27915,27916],[27922,27922],[27927,27927],[27929,27929],[27931,27931],[27934,27935],[27941,27941],[27945,27947],[27954,27955],[27957,27958],[27960,27960],[27963,27963],[27965,27966],[27969,27969],[27993,27994],[28003,28004],[28006,28006],[28009,28010],[28012,28012],[28014,28015],[28020,28020],[28023,28025],[28037,28037],[28039,28041],[28044,28044],[28046,28046],[28051,28051],[28053,28053],[28076,28076],[28079,28079],[28082,28082],[28085,28085],[28088,28088],[28092,28092],[28096,28096],[28101,28103],[28107,28108],[28111,28111],[28113,28114],[28117,28117],[28120,28122],[28126,28126],[28129,28129],[28132,28132],[28134,28134],[28136,28136],[28138,28140],[28142,28142],[28145,28147],[28149,28149],[28151,28151],[28153,28156],[28165,28165],[28185,28187],[28189,28189],[28191,28193],[28195,28199],[28203,28207],[28212,28212],[28216,28218],[28220,28220],[28222,28222],[28227,28227],[28234,28234],[28237,28238],[28246,28246],[28248,28248],[28251,28252],[28255,28255],[28263,28263],[28267,28267],[28270,28271],[28274,28274],[28303,28304],[28310,28310],[28312,28312],[28316,28317],[28319,28319],[28322,28322],[28325,28325],[28330,28331],[28335,28335],[28338,28338],[28342,28343],[28346,28346],[28349,28349],[28351,28351],[28354,28354],[28356,28357],[28361,28361],[28363,28364],[28369,28369],[28371,28373],[28396,28396],[28399,28399],[28402,28402],[28404,28404],[28407,28408],[28414,28415],[28417,28418],[28422,28422],[28425,28425],[28431,28431],[28435,28437],[28448,28448],[28450,28451],[28459,28460],[28465,28466],[28472,28472],[28478,28479],[28481,28481],[28497,28497],[28500,28500],[28504,28504],[28507,28507],[28511,28511],[28516,28516],[28518,28518],[28525,28528],[28536,28536],[28538,28538],[28540,28540],[28544,28544],[28546,28546],[28548,28548],[28550,28550],[28552,28552],[28558,28558],[28567,28567],[28577,28577],[28579,28580],[28586,28586],[28593,28593],[28595,28595],[28601,28601],[28608,28611],[28614,28614],[28628,28629],[28632,28632],[28635,28635],[28639,28641],[28644,28644],[28651,28652],[28654,28655],[28657,28657],[28666,28666],[28670,28670],[28673,28673],[28677,28679],[28681,28681],[28683,28683],[28687,28687],[28689,28689],[28693,28693],[28696,28696],[28698,28699],[28701,28701],[28703,28703],[28710,28712],[28720,28720],[28722,28722],[28734,28734],[28748,28748],[28753,28753],[28760,28760],[28771,28771],[28779,28779],[28784,28784],[28792,28792],[28796,28797],[28805,28805],[28810,28810],[28814,28814],[28818,28818],[28825,28825],[28843,28847],[28851,28851],[28856,28856],[28858,28858],[28872,28872],[28875,28875],[28879,28879],[28889,28889],[28893,28893],[28921,28921],[28925,28925],[28932,28932],[28937,28937],[28953,28954],[28956,28956],[28961,28961],[28966,28966],[28976,28976],[28982,28982],[28998,28999],[29001,29001],[29004,29004],[29006,29006],[29014,29014],[29017,29017],[29020,29020],[29026,29026],[29028,29031],[29033,29033],[29036,29036],[29038,29038],[29053,29053],[29060,29060],[29066,29066],[29071,29071],[29076,29076],[29081,29081],[29087,29087],[29096,29096],[29100,29100],[29105,29105],[29113,29113],[29118,29118],[29121,29121],[29123,29123],[29128,29129],[29134,29134],[29136,29136],[29138,29138],[29140,29141],[29151,29152],[29157,29159],[29164,29166],[29177,29177],[29179,29180],[29182,29183],[29190,29190],[29197,29197],[29200,29200],[29211,29211],[29224,29224],[29226,29226],[29228,29229],[29232,29232],[29237,29238],[29242,29243],[29245,29247],[29254,29256],[29259,29260],[29266,29266],[29272,29273],[29275,29275],[29277,29277],[29279,29279],[29281,29282],[29287,29287],[29289,29289],[29298,29298],[29300,29300],[29305,29305],[29309,29310],[29312,29313],[29330,29330],[29334,29334],[29346,29346],[29351,29351],[29356,29356],[29359,29359],[29376,29376],[29378,29380],[29382,29382],[29390,29390],[29392,29392],[29394,29394],[29399,29399],[29401,29401],[29408,29409],[29417,29417],[29431,29433],[29436,29437],[29450,29450],[29462,29463],[29467,29469],[29477,29477],[29481,29481],[29492,29492],[29494,29495],[29502,29503],[29508,29509],[29518,29518],[29527,29527],[29544,29544],[29546,29546],[29552,29552],[29554,29554],[29557,29557],[29559,29560],[29562,29563],[29572,29572],[29575,29575],[29577,29577],[29579,29579],[29590,29590],[29609,29609],[29618,29619],[29627,29627],[29632,29632],[29634,29634],[29640,29640],[29642,29642],[29645,29645],[29650,29650],[29654,29654],[29662,29662],[29664,29664],[29667,29667],[29669,29669],[29674,29674],[29677,29678],[29685,29685],[29688,29688],[29694,29694],[29699,29699],[29701,29703],[29705,29705],[29730,29730],[29733,29734],[29737,29738],[29742,29742],[29746,29750],[29754,29754],[29759,29759],[29761,29761],[29781,29781],[29785,29788],[29790,29791],[29794,29796],[29801,29802],[29807,29808],[29811,29811],[29822,29822],[29827,29827],[29833,29833],[29835,29835],[29854,29855],[29863,29863],[29872,29872],[29885,29885],[29898,29898],[29903,29903],[29908,29908],[29916,29916],[29920,29920],[29922,29923],[29926,29926],[29934,29934],[29942,29943],[29955,29956],[29964,29965],[29969,29969],[29971,29971],[29973,29973],[29976,29976],[29978,29978],[29980,29980],[29983,29983],[29989,29990],[29992,29992],[29995,29996],[29999,30003],[30007,30008],[30010,30010],[30027,30028],[30031,30031],[30036,30036],[30041,30045],[30050,30050],[30052,30054],[30058,30059],[30063,30064],[30070,30072],[30079,30079],[30086,30087],[30090,30091],[30095,30095],[30097,30097],[30100,30100],[30106,30106],[30109,30109],[30115,30115],[30117,30117],[30123,30123],[30130,30131],[30133,30133],[30136,30137],[30140,30142],[30146,30146],[30149,30149],[30151,30151],[30154,30154],[30157,30157],[30162,30162],[30164,30165],[30168,30169],[30171,30171],[30174,30174],[30178,30179],[30192,30192],[30194,30196],[30202,30202],[30204,30204],[30206,30207],[30209,30209],[30217,30217],[30219,30219],[30221,30221],[30239,30242],[30244,30244],[30246,30247],[30256,30256],[30260,30260],[30274,30274],[30278,30280],[30284,30284],[30290,30290],[30294,30294],[30296,30296],[30300,30300],[30305,30306],[30313,30314],[30316,30316],[30320,30320],[30322,30322],[30328,30328],[30331,30334],[30338,30338],[30340,30340],[30342,30344],[30347,30347],[30350,30350],[30355,30355],[30358,30358],[30361,30364],[30366,30366],[30374,30374],[30382,30382],[30384,30384],[30388,30388],[30392,30392],[30394,30394],[30399,30399],[30402,30403],[30406,30406],[30408,30408],[30410,30410],[30413,30413],[30418,30418],[30427,30428],[30430,30431],[30433,30433],[30435,30437],[30439,30439],[30442,30442],[30446,30446],[30450,30450],[30452,30452],[30456,30456],[30459,30459],[30462,30462],[30465,30465],[30468,30468],[30471,30473],[30475,30475],[30491,30491],[30495,30496],[30501,30501],[30505,30505],[30519,30520],[30522,30522],[30524,30524],[30534,30535],[30554,30555],[30561,30563],[30565,30566],[30568,30568],[30571,30571],[30585,30585],[30590,30591],[30603,30603],[30606,30606],[30609,30609],[30622,30622],[30624,30624],[30629,30629],[30636,30637],[30640,30640],[30643,30643],[30646,30646],[30651,30653],[30655,30655],[30663,30663],[30669,30669],[30679,30679],[30682,30684],[30690,30691],[30693,30693],[30695,30695],[30697,30697],[30701,30703],[30707,30707],[30716,30716],[30722,30722],[30732,30732],[30738,30738],[30740,30740],[30752,30753],[30757,30759],[30770,30770],[30772,30772],[30789,30789],[30798,30798],[30813,30813],[30820,30820],[30827,30828],[30831,30831],[30844,30844],[30854,30855],[30860,30860],[30862,30862],[30865,30865],[30867,30867],[30869,30869],[30871,30871],[30874,30874],[30883,30883],[30887,30887],[30889,30890],[30906,30906],[30908,30908],[30910,30910],[30913,30913],[30917,30917],[30922,30923],[30928,30929],[30932,30932],[30938,30938],[30951,30952],[30956,30956],[30959,30959],[30964,30964],[30973,30973],[30977,30977],[30990,30990],[30993,30994],[31001,31001],[31014,31014],[31018,31020],[31034,31034],[31038,31038],[31040,31041],[31047,31049],[31056,31056],[31059,31059],[31061,31063],[31066,31066],[31069,31072],[31077,31077],[31080,31080],[31085,31085],[31098,31098],[31103,31103],[31105,31105],[31114,31114],[31117,31119],[31124,31124],[31131,31131],[31142,31143],[31146,31146],[31150,31150],[31152,31153],[31155,31155],[31161,31162],[31165,31169],[31177,31177],[31179,31179],[31185,31186],[31189,31189],[31192,31192],[31199,31199],[31203,31204],[31206,31207],[31209,31209],[31212,31212],[31227,31227],[31232,31232],[31240,31240],[31243,31243],[31245,31245],[31252,31252],[31255,31258],[31260,31260],[31263,31264],[31278,31278],[31281,31281],[31287,31287],[31291,31293],[31295,31296],[31302,31302],[31309,31310],[31319,31319],[31329,31330],[31337,31337],[31339,31339],[31344,31344],[31348,31348],[31350,31350],[31353,31354],[31359,31359],[31361,31361],[31364,31364],[31368,31368],[31378,31378],[31381,31384],[31391,31391],[31401,31402],[31406,31407],[31414,31414],[31418,31418],[31423,31423],[31428,31429],[31431,31431],[31434,31435],[31441,31441],[31449,31449],[31455,31456],[31459,31459],[31461,31462],[31467,31467],[31469,31469],[31471,31471],[31478,31478],[31481,31482],[31487,31487],[31492,31492],[31494,31494],[31496,31496],[31498,31498],[31503,31503],[31505,31505],[31512,31513],[31515,31515],[31518,31518],[31520,31520],[31525,31526],[31528,31528],[31532,31532],[31539,31539],[31541,31541],[31557,31558],[31560,31561],[31563,31565],[31567,31570],[31572,31572],[31574,31574],[31589,31589],[31591,31591],[31598,31598],[31600,31601],[31604,31605],[31623,31623],[31627,31627],[31629,31629],[31631,31631],[31636,31637],[31639,31641],[31644,31645],[31649,31649],[31661,31661],[31665,31665],[31668,31668],[31672,31672],[31680,31681],[31684,31684],[31686,31687],[31689,31689],[31691,31692],[31709,31709],[31712,31712],[31716,31718],[31721,31721],[31731,31731],[31735,31735],[31744,31744],[31751,31751],[31757,31757],[31761,31761],[31774,31775],[31777,31777],[31779,31779],[31783,31783],[31786,31787],[31799,31800],[31805,31808],[31811,31811],[31820,31821],[31824,31824],[31828,31828],[31839,31840],[31844,31845],[31852,31852],[31859,31859],[31861,31861],[31873,31873],[31881,31881],[31885,31885],[31890,31890],[31893,31893],[31895,31896],[31903,31903],[31905,31906],[31909,31909],[31912,31912],[31921,31923],[31929,31929],[31933,31934],[31941,31941],[31946,31946],[31954,31954],[31958,31958],[31964,31964],[31966,31968],[31970,31970],[31975,31975],[31983,31983],[31986,31986],[31988,31988],[31990,31990],[31992,31992],[31995,31995],[31998,31998],[32e3,32e3],[32002,32002],[32004,32006],[32010,32011],[32013,32013],[32016,32016],[32020,32021],[32023,32028],[32032,32034],[32043,32044],[32046,32048],[32050,32051],[32053,32053],[32057,32058],[32063,32063],[32066,32070],[32078,32080],[32086,32086],[32091,32092],[32094,32094],[32097,32099],[32102,32102],[32104,32104],[32110,32110],[32113,32115],[32121,32121],[32125,32125],[32143,32143],[32147,32147],[32156,32156],[32159,32160],[32162,32163],[32172,32178],[32180,32181],[32183,32184],[32186,32187],[32189,32191],[32199,32199],[32202,32203],[32210,32210],[32216,32216],[32218,32218],[32221,32222],[32224,32225],[32227,32227],[32232,32233],[32236,32236],[32239,32239],[32242,32242],[32244,32244],[32251,32251],[32265,32267],[32274,32274],[32283,32283],[32286,32287],[32289,32291],[32299,32299],[32302,32302],[32305,32306],[32309,32309],[32311,32311],[32313,32315],[32317,32318],[32321,32321],[32323,32323],[32326,32326],[32338,32338],[32340,32342],[32345,32346],[32350,32350],[32353,32353],[32361,32363],[32365,32365],[32368,32368],[32377,32377],[32379,32381],[32386,32386],[32392,32392],[32394,32394],[32396,32396],[32399,32399],[32403,32404],[32406,32406],[32411,32412],[32566,32566],[32568,32568],[32570,32570],[32581,32581],[32588,32589],[32592,32593],[32596,32597],[32600,32600],[32607,32608],[32615,32619],[32622,32622],[32624,32624],[32626,32626],[32629,32629],[32631,32631],[32633,32633],[32643,32643],[32645,32648],[32650,32650],[32652,32652],[32654,32654],[32660,32660],[32666,32666],[32669,32670],[32673,32673],[32676,32676],[32680,32681],[32687,32687],[32690,32690],[32694,32694],[32696,32697],[32701,32701],[32705,32705],[32709,32709],[32714,32714],[32716,32716],[32722,32722],[32724,32725],[32736,32737],[32742,32742],[32745,32745],[32747,32747],[32752,32752],[32755,32755],[32761,32761],[32763,32764],[32768,32769],[32771,32774],[32779,32780],[32784,32784],[32786,32786],[32789,32789],[32791,32793],[32796,32796],[32801,32801],[32808,32808],[32819,32819],[32822,32822],[32829,32829],[32831,32831],[32838,32838],[32842,32842],[32850,32850],[32854,32854],[32856,32856],[32858,32858],[32862,32862],[32879,32880],[32882,32883],[32886,32887],[32889,32889],[32893,32895],[32900,32903],[32905,32905],[32907,32908],[32915,32915],[32918,32918],[32920,32920],[32922,32923],[32925,32925],[32929,32930],[32933,32933],[32937,32938],[32941,32941],[32943,32943],[32945,32946],[32948,32948],[32954,32954],[32963,32964],[32972,32972],[32974,32974],[32982,32982],[32985,32987],[32989,32990],[32993,32993],[32996,32997],[33007,33007],[33009,33009],[33012,33012],[33016,33016],[33020,33021],[33026,33026],[33029,33030],[33032,33032],[33034,33034],[33051,33051],[33059,33059],[33065,33065],[33071,33071],[33081,33081],[33086,33086],[33094,33094],[33099,33099],[33102,33102],[33104,33105],[33107,33109],[33125,33126],[33131,33131],[33134,33134],[33136,33137],[33140,33140],[33144,33146],[33151,33152],[33154,33155],[33160,33160],[33162,33162],[33167,33167],[33173,33173],[33178,33178],[33180,33181],[33184,33184],[33187,33187],[33192,33193],[33200,33200],[33203,33203],[33205,33205],[33210,33210],[33213,33216],[33218,33218],[33222,33222],[33225,33225],[33229,33229],[33233,33233],[33240,33242],[33247,33248],[33251,33251],[33253,33253],[33255,33256],[33258,33258],[33261,33261],[33267,33268],[33274,33276],[33278,33278],[33281,33282],[33285,33285],[33287,33290],[33292,33293],[33296,33296],[33298,33298],[33302,33302],[33307,33308],[33310,33311],[33322,33324],[33331,33331],[33333,33337],[33344,33344],[33351,33351],[33368,33370],[33375,33375],[33380,33380],[33382,33382],[33384,33384],[33387,33387],[33390,33391],[33393,33394],[33399,33400],[33406,33406],[33419,33419],[33421,33421],[33426,33426],[33433,33433],[33437,33437],[33439,33439],[33445,33445],[33451,33453],[33455,33455],[33457,33457],[33459,33459],[33464,33465],[33467,33467],[33469,33469],[33489,33492],[33495,33495],[33497,33497],[33499,33500],[33502,33503],[33505,33505],[33507,33507],[33509,33511],[33515,33515],[33521,33521],[33523,33524],[33529,33531],[33537,33542],[33545,33545],[33558,33559],[33564,33564],[33576,33576],[33579,33579],[33583,33583],[33585,33586],[33588,33590],[33592,33593],[33600,33600],[33605,33605],[33609,33610],[33615,33616],[33618,33618],[33651,33651],[33653,33653],[33655,33655],[33659,33660],[33663,33663],[33671,33671],[33673,33674],[33678,33678],[33683,33683],[33686,33686],[33690,33690],[33694,33694],[33696,33696],[33698,33698],[33704,33704],[33706,33707],[33725,33725],[33729,33729],[33733,33733],[33735,33735],[33738,33738],[33740,33740],[33742,33742],[33750,33750],[33752,33752],[33756,33756],[33759,33760],[33769,33769],[33771,33771],[33775,33778],[33780,33780],[33782,33782],[33787,33787],[33789,33789],[33795,33796],[33799,33799],[33802,33806],[33811,33811],[33833,33833],[33836,33836],[33841,33841],[33845,33845],[33848,33848],[33852,33853],[33862,33862],[33865,33865],[33870,33870],[33879,33879],[33883,33883],[33889,33889],[33891,33891],[33894,33894],[33897,33897],[33899,33903],[33909,33909],[33911,33911],[33913,33914],[33922,33922],[33936,33936],[33940,33940],[33945,33945],[33948,33948],[33951,33951],[33953,33953],[33970,33970],[33972,33972],[33976,33977],[33979,33980],[33983,33983],[33985,33985],[33988,33988],[33990,33990],[33993,33995],[33997,33997],[34e3,34001],[34006,34006],[34028,34028],[34030,34030],[34036,34036],[34044,34044],[34047,34048],[34054,34054],[34065,34065],[34067,34069],[34071,34072],[34074,34074],[34079,34079],[34081,34081],[34083,34083],[34086,34086],[34092,34093],[34109,34110],[34112,34113],[34115,34115],[34120,34122],[34126,34126],[34131,34131],[34133,34133],[34135,34137],[34147,34147],[34152,34155],[34157,34157],[34167,34167],[34174,34174],[34176,34176],[34180,34180],[34183,34184],[34186,34186],[34192,34193],[34196,34196],[34201,34201],[34203,34204],[34212,34212],[34214,34214],[34216,34218],[34223,34224],[34233,34234],[34249,34249],[34253,34253],[34255,34256],[34261,34261],[34268,34269],[34276,34277],[34281,34282],[34295,34295],[34297,34299],[34302,34302],[34310,34311],[34314,34315],[34327,34327],[34330,34330],[34338,34338],[34349,34349],[34367,34367],[34381,34382],[34384,34384],[34388,34389],[34395,34396],[34398,34399],[34407,34407],[34411,34411],[34417,34417],[34425,34425],[34427,34427],[34442,34444],[34451,34451],[34453,34453],[34467,34468],[34473,34474],[34479,34480],[34486,34486],[34500,34500],[34502,34503],[34505,34505],[34507,34507],[34516,34516],[34521,34521],[34523,34523],[34526,34527],[34532,34532],[34537,34537],[34540,34541],[34552,34553],[34555,34555],[34558,34558],[34560,34560],[34562,34563],[34566,34566],[34568,34570],[34573,34573],[34577,34578],[34584,34584],[34586,34586],[34588,34588],[34597,34597],[34601,34601],[34612,34612],[34615,34615],[34619,34619],[34623,34623],[34636,34636],[34638,34638],[34643,34643],[34645,34645],[34647,34647],[34649,34649],[34655,34656],[34659,34659],[34662,34662],[34664,34664],[34666,34666],[34670,34670],[34676,34676],[34678,34678],[34680,34680],[34690,34690],[34701,34701],[34719,34719],[34722,34722],[34731,34731],[34735,34735],[34739,34739],[34746,34747],[34749,34749],[34752,34752],[34756,34756],[34758,34758],[34763,34763],[34770,34770],[34784,34784],[34796,34796],[34799,34799],[34802,34802],[34806,34807],[34809,34809],[34811,34811],[34814,34814],[34821,34821],[34829,34829],[34833,34833],[34837,34838],[34847,34847],[34849,34851],[34865,34865],[34870,34870],[34873,34873],[34875,34875],[34880,34880],[34884,34884],[34892,34893],[34898,34899],[34903,34903],[34905,34905],[34907,34907],[34909,34909],[34913,34915],[34920,34920],[34923,34923],[34928,34928],[34930,34930],[34933,34933],[34935,34935],[34941,34943],[34945,34946],[34952,34952],[34955,34955],[34957,34957],[34962,34962],[34966,34967],[34969,34969],[34974,34974],[34978,34978],[34980,34980],[34987,34987],[34993,34993],[34999,34999],[35009,35010],[35028,35029],[35032,35033],[35036,35037],[35039,35039],[35041,35041],[35048,35048],[35058,35060],[35064,35065],[35068,35070],[35074,35074],[35079,35079],[35082,35082],[35084,35084],[35088,35088],[35090,35091],[35102,35102],[35109,35109],[35114,35115],[35126,35126],[35128,35128],[35131,35131],[35137,35137],[35140,35140],[35148,35148],[35158,35158],[35166,35168],[35172,35172],[35174,35174],[35178,35178],[35181,35181],[35183,35183],[35186,35186],[35188,35188],[35198,35199],[35201,35201],[35203,35203],[35206,35206],[35208,35208],[35211,35211],[35215,35215],[35219,35219],[35222,35224],[35233,35233],[35238,35238],[35242,35242],[35244,35244],[35247,35247],[35250,35250],[35258,35258],[35261,35261],[35263,35264],[35282,35282],[35290,35290],[35292,35293],[35299,35299],[35302,35302],[35316,35316],[35320,35320],[35328,35328],[35330,35331],[35336,35336],[35338,35338],[35340,35340],[35342,35342],[35344,35344],[35346,35347],[35350,35352],[35355,35355],[35357,35357],[35359,35359],[35363,35363],[35365,35365],[35370,35370],[35373,35373],[35377,35377],[35380,35380],[35382,35382],[35386,35388],[35393,35393],[35398,35398],[35400,35400],[35408,35410],[35412,35413],[35419,35419],[35422,35422],[35424,35424],[35426,35427],[35430,35430],[35433,35433],[35435,35438],[35440,35443],[35449,35449],[35452,35452],[35458,35458],[35460,35461],[35463,35463],[35468,35469],[35473,35473],[35475,35475],[35477,35477],[35480,35480],[35482,35482],[35486,35486],[35488,35489],[35491,35496],[35504,35504],[35506,35506],[35513,35513],[35516,35516],[35518,35519],[35522,35522],[35524,35524],[35527,35527],[35531,35531],[35533,35533],[35535,35535],[35538,35538],[35542,35542],[35547,35548],[35550,35554],[35556,35556],[35558,35559],[35563,35563],[35565,35566],[35569,35569],[35571,35571],[35574,35576],[35578,35578],[35582,35582],[35584,35586],[35588,35588],[35591,35591],[35598,35598],[35600,35600],[35604,35604],[35606,35607],[35609,35611],[35613,35613],[35616,35616],[35622,35622],[35624,35624],[35627,35628],[35635,35635],[35641,35641],[35646,35646],[35649,35649],[35657,35657],[35662,35663],[35667,35667],[35670,35670],[35672,35672],[35674,35674],[35676,35676],[35679,35679],[35686,35686],[35691,35692],[35695,35696],[35700,35700],[35703,35703],[35709,35709],[35711,35712],[35722,35722],[35724,35724],[35726,35726],[35730,35731],[35734,35734],[35737,35738],[35895,35895],[35903,35903],[35905,35905],[35910,35910],[35912,35912],[35914,35914],[35916,35916],[35918,35918],[35920,35920],[35925,35925],[35930,35930],[35937,35938],[35946,35948],[35960,35962],[35970,35970],[35973,35973],[35977,35978],[35980,35981],[35988,35988],[35992,35992],[35997,35998],[36e3,36002],[36007,36012],[36015,36016],[36018,36020],[36022,36024],[36027,36029],[36031,36036],[36039,36040],[36042,36042],[36049,36049],[36051,36051],[36058,36058],[36060,36060],[36062,36062],[36064,36064],[36066,36068],[36070,36070],[36074,36074],[36077,36077],[36080,36080],[36084,36084],[36090,36093],[36100,36101],[36103,36104],[36106,36106],[36109,36109],[36111,36112],[36115,36116],[36118,36118],[36196,36196],[36198,36199],[36203,36203],[36205,36205],[36208,36208],[36211,36212],[36214,36215],[36225,36225],[36229,36229],[36234,36234],[36249,36249],[36259,36259],[36264,36264],[36275,36275],[36282,36282],[36286,36286],[36290,36290],[36299,36300],[36303,36303],[36310,36310],[36314,36315],[36317,36317],[36319,36319],[36321,36321],[36323,36323],[36328,36328],[36330,36331],[36335,36335],[36339,36339],[36348,36348],[36351,36351],[36361,36362],[36367,36368],[36381,36383],[36400,36400],[36404,36405],[36418,36418],[36420,36420],[36423,36426],[36428,36428],[36432,36432],[36437,36437],[36441,36441],[36447,36448],[36451,36452],[36466,36466],[36468,36468],[36470,36470],[36476,36476],[36481,36481],[36484,36485],[36487,36487],[36490,36491],[36493,36493],[36497,36497],[36499,36500],[36513,36513],[36522,36524],[36544,36544],[36554,36557],[36559,36559],[36562,36562],[36571,36571],[36575,36575],[36587,36587],[36600,36600],[36603,36604],[36606,36606],[36611,36611],[36613,36613],[36617,36618],[36626,36629],[36635,36637],[36639,36639],[36646,36646],[36649,36650],[36655,36655],[36659,36659],[36664,36665],[36667,36667],[36670,36671],[36674,36674],[36676,36678],[36681,36681],[36685,36686],[36695,36695],[36703,36703],[36705,36708],[36763,36764],[36767,36767],[36771,36771],[36776,36776],[36781,36786],[36799,36799],[36802,36802],[36804,36805],[36814,36814],[36817,36817],[36820,36820],[36834,36834],[36837,36838],[36842,36843],[36845,36845],[36848,36848],[36852,36852],[36855,36856],[36858,36858],[36861,36861],[36864,36865],[36867,36867],[36869,36870],[36875,36875],[36877,36877],[36879,36881],[36884,36887],[36889,36890],[36893,36899],[36910,36910],[36913,36914],[36917,36918],[36920,36920],[36924,36924],[36926,36926],[36929,36930],[36935,36935],[36937,36939],[36941,36949],[36952,36953],[36956,36956],[36958,36958],[36960,36960],[36963,36963],[36967,36969],[36973,36975],[36978,36978],[36981,36984],[36986,36986],[36988,36989],[36991,36996],[36999,36999],[37002,37002],[37007,37007],[37009,37009],[37027,37027],[37030,37030],[37034,37034],[37039,37039],[37041,37041],[37045,37045],[37048,37048],[37057,37057],[37066,37066],[37070,37070],[37083,37083],[37089,37090],[37092,37092],[37096,37096],[37101,37101],[37109,37109],[37117,37117],[37122,37122],[37138,37138],[37145,37145],[37159,37159],[37165,37165],[37168,37168],[37170,37170],[37193,37198],[37202,37202],[37206,37206],[37208,37208],[37218,37219],[37221,37221],[37225,37226],[37228,37228],[37234,37235],[37237,37237],[37239,37240],[37250,37250],[37255,37255],[37257,37257],[37259,37259],[37261,37261],[37264,37264],[37266,37266],[37276,37276],[37282,37282],[37290,37292],[37295,37295],[37297,37297],[37300,37301],[37306,37306],[37312,37313],[37318,37319],[37321,37321],[37323,37329],[37335,37336],[37338,37338],[37340,37341],[37347,37348],[37350,37351],[37357,37358],[37365,37365],[37375,37375],[37382,37382],[37386,37386],[37389,37389],[37392,37393],[37396,37397],[37406,37406],[37428,37428],[37431,37431],[37433,37434],[37439,37440],[37445,37445],[37448,37449],[37451,37451],[37454,37454],[37456,37457],[37463,37463],[37466,37467],[37470,37470],[37476,37476],[37478,37479],[37496,37496],[37502,37502],[37504,37504],[37507,37507],[37509,37509],[37512,37512],[37521,37521],[37523,37523],[37525,37526],[37528,37528],[37530,37532],[37543,37543],[37559,37559],[37583,37584],[37586,37587],[37589,37589],[37591,37591],[37593,37593],[37600,37600],[37604,37604],[37607,37607],[37609,37610],[37624,37628],[37631,37631],[37634,37634],[37636,37636],[37638,37638],[37647,37648],[37656,37658],[37661,37662],[37664,37667],[37669,37670],[37672,37672],[37675,37675],[37678,37679],[37685,37685],[37706,37707],[37709,37709],[37716,37716],[37718,37719],[37723,37724],[37728,37728],[37740,37740],[37744,37744],[37749,37749],[37756,37756],[37758,37758],[37772,37772],[37780,37780],[37782,37783],[37786,37786],[37796,37796],[37799,37799],[37804,37804],[37806,37806],[37808,37808],[37827,37827],[37832,37832],[37840,37841],[37846,37848],[37853,37854],[37857,37857],[37860,37860],[37864,37864],[37880,37880],[37891,37891],[37895,37895],[37904,37904],[37907,37908],[37912,37913],[37931,37931],[37937,37937],[37941,37942],[37944,37944],[37946,37946],[37956,37957],[37960,37960],[37969,37970],[37982,37982],[37984,37984],[37986,37986],[37994,37994],[38e3,38e3],[38005,38005],[38007,38007],[38012,38015],[38017,38017],[38263,38263],[38272,38272],[38274,38275],[38281,38281],[38283,38283],[38287,38287],[38289,38292],[38296,38296],[38307,38309],[38312,38312],[38317,38317],[38329,38329],[38331,38332],[38334,38334],[38339,38339],[38343,38343],[38346,38346],[38348,38349],[38356,38358],[38364,38364],[38369,38370],[38373,38373],[38428,38428],[38433,38433],[38440,38440],[38442,38442],[38446,38447],[38450,38450],[38459,38459],[38463,38464],[38466,38466],[38468,38468],[38475,38477],[38479,38480],[38491,38495],[38498,38500],[38506,38506],[38508,38508],[38512,38512],[38514,38515],[38517,38520],[38525,38525],[38533,38534],[38536,38536],[38538,38539],[38541,38542],[38548,38549],[38551,38553],[38555,38556],[38567,38568],[38570,38570],[38576,38577],[38580,38580],[38584,38585],[38587,38588],[38592,38593],[38596,38599],[38601,38601],[38603,38606],[38613,38614],[38617,38617],[38619,38620],[38626,38627],[38632,38632],[38634,38634],[38640,38640],[38642,38642],[38646,38647],[38649,38649],[38651,38651],[38656,38656],[38660,38660],[38662,38664],[38669,38671],[38673,38673],[38675,38675],[38678,38678],[38681,38681],[38684,38684],[38686,38686],[38692,38692],[38695,38695],[38698,38698],[38704,38704],[38706,38706],[38712,38713],[38717,38718],[38722,38724],[38726,38726],[38728,38729],[38738,38738],[38742,38742],[38748,38748],[38750,38750],[38752,38754],[38758,38758],[38760,38761],[38772,38772],[38778,38778],[38780,38780],[38785,38785],[38788,38789],[38795,38795],[38797,38797],[38799,38799],[38808,38808],[38812,38812],[38816,38816],[38819,38819],[38822,38822],[38824,38824],[38827,38827],[38829,38829],[38835,38835],[38851,38851],[38854,38854],[38859,38859],[38867,38867],[38876,38876],[38893,38893],[38899,38899],[38902,38902],[38907,38907],[38911,38911],[38913,38915],[38917,38918],[38920,38920],[38924,38924],[38927,38931],[38935,38936],[38945,38945],[38948,38948],[38957,38957],[38960,38960],[38967,38968],[38971,38971],[38982,38982],[38988,38991],[38999,39e3],[39003,39003],[39006,39006],[39013,39013],[39015,39015],[39019,39019],[39023,39025],[39027,39028],[39080,39080],[39087,39087],[39089,39089],[39094,39094],[39108,39108],[39110,39110],[39131,39131],[39135,39135],[39138,39138],[39145,39145],[39147,39147],[39149,39149],[39151,39151],[39154,39154],[39156,39156],[39164,39166],[39171,39171],[39173,39173],[39177,39178],[39180,39180],[39184,39184],[39186,39188],[39192,39192],[39198,39198],[39201,39201],[39204,39204],[39207,39208],[39212,39212],[39214,39214],[39229,39230],[39237,39237],[39241,39241],[39243,39244],[39248,39250],[39253,39253],[39255,39255],[39318,39321],[39326,39326],[39333,39333],[39336,39336],[39340,39342],[39347,39348],[39361,39361],[39376,39378],[39381,39381],[39384,39384],[39387,39387],[39389,39389],[39391,39391],[39394,39394],[39405,39406],[39409,39409],[39416,39416],[39419,39419],[39423,39423],[39425,39425],[39429,39429],[39438,39439],[39449,39449],[39467,39467],[39472,39472],[39479,39479],[39486,39486],[39488,39488],[39490,39491],[39493,39493],[39501,39502],[39506,39506],[39509,39509],[39511,39511],[39514,39515],[39519,39519],[39522,39522],[39524,39525],[39529,39531],[39592,39592],[39597,39597],[39600,39600],[39608,39608],[39612,39612],[39616,39616],[39631,39631],[39633,39633],[39635,39636],[39640,39640],[39644,39644],[39647,39647],[39651,39651],[39654,39654],[39659,39659],[39661,39663],[39665,39665],[39671,39671],[39675,39675],[39686,39686],[39704,39704],[39706,39706],[39711,39711],[39714,39715],[39717,39717],[39719,39721],[39726,39727],[39729,39730],[39739,39740],[39745,39749],[39757,39759],[39761,39761],[39764,39764],[39768,39768],[39770,39770],[39791,39791],[39796,39797],[39825,39827],[39840,39840],[39848,39848],[39850,39851],[39853,39854],[39865,39865],[39872,39872],[39878,39878],[39881,39882],[39892,39892],[39894,39894],[39899,39899],[39905,39906],[39908,39908],[39912,39912],[39920,39920],[39942,39942],[39944,39945],[39949,39949],[39954,39956],[39969,39969],[39972,39973],[39981,39981],[39986,39986],[39993,39993],[39995,39995],[39998,39998],[40006,40006],[40008,40008],[40018,40018],[40023,40023],[40032,40032],[40039,40039],[40056,40056],[40165,40165],[40167,40167],[40169,40169],[40179,40180],[40182,40182],[40195,40195],[40198,40201],[40210,40210],[40213,40213],[40219,40219],[40223,40223],[40227,40227],[40230,40230],[40232,40232],[40251,40251],[40254,40255],[40257,40257],[40273,40273],[40281,40281],[40284,40285],[40288,40289],[40299,40300],[40303,40304],[40306,40306],[40327,40327],[40329,40329],[40346,40346],[40356,40356],[40361,40361],[40367,40367],[40370,40370],[40372,40372],[40376,40376],[40378,40379],[40385,40386],[40399,40399],[40403,40403],[40407,40407],[40409,40409],[40422,40422],[40429,40429],[40431,40431],[40434,40434],[40440,40442],[40445,40445],[40473,40475],[40478,40478],[40565,40565],[40569,40569],[40572,40573],[40575,40575],[40584,40584],[40587,40588],[40593,40595],[40599,40599],[40605,40605],[40607,40607],[40613,40613],[40617,40617],[40621,40621],[40628,40629],[40635,40636],[40638,40638],[40643,40643],[40652,40657],[40660,40660],[40664,40664],[40667,40670],[40672,40672],[40677,40677],[40680,40680],[40687,40687],[40692,40692],[40694,40695],[40697,40697],[40699,40701],[40711,40711],[40718,40718],[40723,40723],[40725,40725],[40736,40736],[40748,40748],[40763,40763],[40766,40766],[40778,40779],[40782,40783],[40786,40786],[40788,40788],[40799,40801],[40803,40803],[40806,40807],[40810,40810],[40812,40812],[40818,40818],[40822,40823],[40845,40845],[40853,40853],[40860,40860],[40864,40864],[65292,65292],[65294,65294],[65306,65307]];var hh=Object.freeze,zi=0xfffffffffffffffffffffffffffffffffffffffffffffffffffffffefffffc2fn,Or=0xfffffffffffffffffffffffffffffffebaaedce6af48a03bbfd25e8cd0364141n,Ef=0x79be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798n,Tf=0x483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8n,Jg=hh({p:zi,n:Or,h:1n,a:0n,b:7n,Gx:Ef,Gy:Tf}),Nn=32,gf=i=>i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&i.BYTES_PER_ELEMENT===1,ln=(i,t,e="")=>{if(gf(i)&&(t===void 0||i.length===t))return i;let n=gf(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,a=(e?`"${e}" `:"")+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(a):new TypeError(a)},xf=(i,t)=>{if(typeof i!="boolean")throw new TypeError(`"${t}" expected boolean, got type=${typeof i}`);return i},Kg=i=>Uint8Array.from(i),oh=(i,t,e)=>Kg(ln(i,e,t)),Af=(i,t)=>i.toString(16).padStart(t,"0"),jg=Array.from({length:256},(i,t)=>Af(t,2)),Rf=i=>{let t=[],e="";for(let n of ln(i))t.push(jg[n]),t.length===4096&&(e+=t.join(""),t.length=0);return e+t.join("")},Cf=i=>{let t="hex invalid";if(typeof i!="string")throw new TypeError(t);if(i.length%2||!/^[\da-f]*$/i.test(i))throw new RangeError(t);let e=new Uint8Array(i.length/2);for(let n=0,s=0;n<e.length;n++,s+=2){let r=i.charCodeAt(s),a=i.charCodeAt(s+1);e[n]=((r&15)+(r>>6)*9)*16+(a&15)+(a>>6)*9}return e},_f=()=>{let i=globalThis?.crypto?.subtle;if(i)return i;throw new Error("crypto.subtle must be defined, consider polyfill")},Vs=(...i)=>{let t=0;for(let s of i)t+=ln(s).length;let e=new Uint8Array(t),n=0;for(let s of i)e.set(s,n),n+=s.length;return e},uh=(i=Nn)=>{if(typeof i!="number")throw new TypeError('"len" expected number, got '+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError('"len" expected non-negative safe integer, got '+i);let t=globalThis?.crypto;if(typeof t?.getRandomValues!="function")throw new Error("crypto.getRandomValues must be defined, consider polyfill");return t.getRandomValues(new Uint8Array(i))},Qg=BigInt,Br=(i,t,e,n="bad number: out of range")=>{if(typeof i!="bigint")throw new TypeError("bad number: expected bigint, got "+typeof i);if(t<=i&&i<e)return i;throw new RangeError(n)},Rt=(i,t=zi)=>(i%=t)>=0n?i:t+i,cl=i=>Rt(i,Or),t1=(i,t)=>{if(i===0n)throw new Error("invert: expected non-zero number");if(t<=1n)throw new Error("invert: expected modulus > 1, got "+t);let e=Rt(i,t),n=t,s=0n,r=1n;for(;e!==0n;){let o=n/e,l=n-e*o,c=s-r*o;n=e,e=l,s=r,r=c}if(n!==1n)throw new Error("invert: does not exist");return Rt(s,t)},If=i=>{let t=s1[i];if(typeof t!="function")throw new Error("hashes."+i+" not set");return t},vf=(i,t,e)=>ln(If(i)(t,e),Nn,"digest"),yf=async(i,t,e)=>ln(await If(i)(t,e),Nn,"digest");var rh=i=>{if(i instanceof ki)return i;throw new TypeError("Point expected")},ah="bad point: not on curve",Pf=i=>Rt(Rt(i*i)*i+7n),Mf=i=>Br(i,0n,zi),Fr=i=>Br(i,1n,zi),Lf=i=>Br(i,1n,Or),hl=i=>!(i&1n),e1=i=>Uint8Array.of(hl(i)?2:3),Df=i=>{let t=Pf(Fr(i)),e=1n;for(let n=t,s=(zi+1n)/4n;s>0n;s>>=1n)s&1n&&(e=e*n%zi),n=n*n%zi;if(Rt(e*e)!==t)throw new Error("sqrt invalid");return new ki(i,hl(e)?e:Rt(-e),1n)},gi=class gi{constructor(t,e,n){ls(this,"X");ls(this,"Y");ls(this,"Z");this.X=Mf(t),this.Y=Fr(e),this.Z=Mf(n),hh(this)}static CURVE(){return Jg}static fromAffine(t){let{x:e,y:n}=t;return e===0n&&n===0n?ks:new gi(e,n,1n)}static fromBytes(t){ln(t);let e=t.length,n=t[0],s=ll(t,1,33);try{if(e===33&&(n===2||n===3)){let r=Df(s);return n===3?r.negate():r}if(e===65&&n===4)return new gi(s,ll(t,33,65),1n).assertValidity()}catch{throw new Error(ah)}throw new Error(ah)}static fromHex(t){return gi.fromBytes(Cf(t))}get x(){return this.toAffine().x}get y(){return this.toAffine().y}equals(t){let{X:e,Y:n,Z:s}=this,{X:r,Y:a,Z:o}=rh(t);return Rt(e*o)===Rt(r*s)&&Rt(n*o)===Rt(a*s)}is0(){return this.Z===0n}negate(){return new gi(this.X,Rt(-this.Y),this.Z)}double(){return this.add(this)}add(t){let{X:e,Y:n,Z:s}=this,{X:r,Y:a,Z:o}=rh(t),l=0n,c=7n,h=0n,d=0n,u=0n,f=Rt(c*3n),g=Rt(e*r),_=Rt(n*a),p=Rt(s*o),m=Rt(e+n),M=Rt(r+a);m=Rt(m*M),M=Rt(g+_),m=Rt(m-M),M=Rt(e+s);let A=Rt(r+o);return M=Rt(M*A),A=Rt(g+p),M=Rt(M-A),A=Rt(n+s),h=Rt(a+o),A=Rt(A*h),h=Rt(_+p),A=Rt(A-h),u=Rt(l*M),h=Rt(f*p),u=Rt(h+u),h=Rt(_-u),u=Rt(_+u),d=Rt(h*u),_=Rt(g+g),_=Rt(_+g),p=Rt(l*p),M=Rt(f*M),_=Rt(_+p),p=Rt(g-p),p=Rt(l*p),M=Rt(M+p),g=Rt(_*M),d=Rt(d+g),g=Rt(A*M),h=Rt(m*h),h=Rt(h-g),g=Rt(m*_),u=Rt(A*u),u=Rt(u+g),new gi(h,d,u)}subtract(t){return this.add(rh(t).negate())}multiply(t,e=!0){if(xf(e,"safe"),!e&&t===0n)return ks;if(Lf(t),t===1n)return this;if(this.equals(Hs))return d1(t).p;let n=ks,s=ks,r=this;for(let a=0;e?a<256:t>0n;a++)t&1n?n=n.add(r):e&&(s=s.add(r)),r=r.double(),t>>=1n;return n}multiplyUnsafe(t){return this.multiply(t,!1)}toAffine(){let{X:t,Y:e,Z:n}=this;if(n===0n)return{x:0n,y:0n};if(n===1n)return{x:t,y:e};let s=t1(n,zi);if(Rt(n*s)!==1n)throw new Error("inverse invalid");return{x:Rt(t*s),y:Rt(e*s)}}assertValidity(){if(this.is0())throw new RangeError("bad point: ZERO");let{x:t,y:e}=this.toAffine();if(Fr(t),Fr(e),Rt(e*e)!==Pf(t))throw new RangeError(ah);return this}toBytes(t=!0){xf(t,"isCompressed");let{x:e,y:n}=this.assertValidity().toAffine(),s=xi(e);return t?Vs(e1(n),s):Vs(Uint8Array.of(4),s,xi(n))}toHex(t){return Rf(this.toBytes(t))}};ls(gi,"BASE"),ls(gi,"ZERO");var ki=gi,Hs=new ki(Ef,Tf,1n),ks=new ki(0n,1n,0n);ki.BASE=Hs;ki.ZERO=ks;var n1=(i,t,e)=>Hs.multiply(t,!1).add(i.multiply(e,!1)).assertValidity(),as=i=>Qg("0x"+(Rf(i)||"0")),ll=(i,t,e)=>as(i.subarray(t,e)),xi=i=>Cf(Af(Br(i,0n,2n**256n),Nn*2)),i1=i=>{let t=as(ln(i,Nn,"secret key"));return Br(t,1n,Or,"invalid secret key: outside of range")};var Sf="SHA-256",s1={hmacSha256Async:async(i,t)=>{ln(i,void 0,"key");let e=_f(),n=oh(t,"message");try{let s={name:"HMAC",hash:Sf,length:i.length*8},r=await e.importKey("raw",i,s,!1,["sign"]);return new Uint8Array(await e.sign("HMAC",r,n))}finally{n.fill(0)}},hmacSha256:void 0,sha256Async:async i=>new Uint8Array(await _f().digest(Sf,ln(i,void 0,"message"))),sha256:void 0};var r1=i=>{if(i=i===void 0?uh(48):i,ln(i),i.length<48||i.length>1024)throw new RangeError("expected 48-1024b");let t=Rt(as(i),Or-1n);return xi(t+1n)},a1=i=>t=>{let e=r1(t);return{secretKey:e,publicKey:i(e)}};var Nf=i=>Uint8Array.from("BIP0340/"+i,t=>t.charCodeAt(0)),lh=(i,...t)=>{let e=vf("sha256",Nf(i));return vf("sha256",Vs(e,e,...t))},ch=(i,...t)=>yf("sha256Async",Nf(i)).then(e=>yf("sha256Async",Vs(e,e,...t))),dh=i=>{let t=i1(i),e=Hs.multiply(t),{x:n,y:s}=e.assertValidity().toAffine(),r=hl(s)?t:cl(-t),a=xi(n);return{d:r,px:a}},fh=i=>cl(as(i)),Uf=(...i)=>fh(lh("challenge",...i)),Ff=async(...i)=>fh(await ch("challenge",...i)),Of=i=>dh(i).px,o1=a1(Of),Bf=(i,t,e)=>{let n=oh(i,"message"),{px:s,d:r}=dh(t);return{m:n,px:s,d:r,a:oh(e,"auxRand",Nn)}},zf=i=>{let t=fh(i);if(t===0n)throw new Error("sign failed: k is zero");let{px:e,d:n}=dh(xi(t));return{rx:e,k:n}},kf=(i,t,e,n)=>Vs(t,xi(cl(i+e*n))),Vf="invalid signature produced",l1=(i,t,e=uh(Nn))=>{let{m:n,px:s,d:r,a}=Bf(i,t,e),o=xi(r^as(lh("aux",a))),{rx:l,k:c}=zf(lh("nonce",o,s,n)),h=kf(c,l,Uf(l,s,n),r);if(!Gf(h,n,s))throw new Error(Vf);return h},c1=async(i,t,e=uh(Nn))=>{let{m:n,px:s,d:r,a}=Bf(i,t,e),o=xi(r^as(await ch("aux",a))),{rx:l,k:c}=zf(await ch("nonce",o,s,n)),h=kf(c,l,await Ff(l,s,n),r);if(!await Wf(h,n,s))throw new Error(Vf);return h},h1=(i,t)=>i instanceof Promise?i.then(t):t(i),Hf=(i,t,e,n)=>{let s=ln(i,64,"signature"),r=ln(t,void 0,"message"),a=ln(e,Nn,"publicKey"),o,l,c,h;try{let d=as(a);o=Df(d),l=Fr(ll(s,0,Nn)),c=Lf(ll(s,Nn,64)),h=Vs(xi(l),a,r)}catch{return!1}return h1(n(h),d=>{try{let{x:u,y:f}=n1(o,c,cl(-d)).toAffine();return!(!hl(f)||u!==l)}catch{return!1}})},Gf=(i,t,e)=>Hf(i,t,e,Uf),Wf=async(i,t,e)=>Hf(i,t,e,Ff),zr=hh({keygen:o1,getPublicKey:Of,sign:l1,verify:Gf,signAsync:c1,verifyAsync:Wf}),u1=()=>{let i=[],t=Hs,e=t;for(let n=0;n<33;n++){e=t,i.push(e);for(let s=1;s<128;s++)e=e.add(t),i.push(e);t=e.double()}return i},bf,wf=(i,t)=>{let e=t.negate();return i?e:t},d1=i=>{let t=bf||(bf=u1()),e=ks,n=Hs;for(let s=0;s<33;s++){let r=Number(i&255n);i>>=8n,r>128&&(r-=256,i+=1n);let a=s*128,o=a+Math.abs(r)-1,l=s%2!==0,c=r<0;r===0?n=n.add(wf(l,t[a])):e=e.add(wf(c,t[o]))}if(i!==0n)throw new Error("invalid wnaf");return{p:e,f:n}};var f1=["wss://nos.lol","wss://relay.primal.net","wss://relay.snort.social","wss://offchain.pub","wss://nostr.mom","wss://relay.nostr.net"],gn=30078,Gs=23478,p1=30,m1=80,Xf=400*86400,dl=new TextEncoder,g1=new TextDecoder,os=i=>Array.from(i,t=>t.toString(16).padStart(2,"0")).join("");var Xs=async i=>new Uint8Array(await crypto.subtle.digest("SHA-256",dl.encode(i))),mh=i=>crypto.getRandomValues(new Uint8Array(i)),ph=(i,t)=>(Array.isArray(i.tags)?i.tags:[]).find(e=>e[0]===t)?.[1],Te=()=>Math.floor(Date.now()/1e3),qf=()=>rs(mh(16)),pl=()=>!!(window.WebSocket&&window.crypto?.subtle),gh=(i,t)=>Xs("linton/me/"+i+"/"+t),Yf=async({room:i,own:t})=>{let e=Ot.get("me")?.k;return!!(e&&i&&t&&pl())&&os(zr.getPublicKey(await gh(e,i))).startsWith(t)},_i=["ji","zan","chang","lao","tong"],kr=12,vh=(i,t)=>[...String(i??"").replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,"").trim()].slice(0,t).join(""),x1=i=>vh(i,kr),xh=(i,t)=>(Array.isArray(i)?i:[]).filter(e=>Number.isFinite(e)&&e>17e8&&e<Te()+600).map(Math.floor).slice(-t),Ws=i=>xh([i],1)[0]||0,ul=i=>({n:vh(i.n,kr),f:_i.includes(i.f)?i.f:_i[0],s:Ws(i.s),l:Ws(i.l),i:xh(i.i,3),w:xh(i.w,14),t:Ws(i.t),p:Array.isArray(i.p)&&Ws(i.p[0])?[Ws(i.p[0]),Math.min(999,Math.max(1,i.p[1]|0))]:null,x:(Array.isArray(i.x)?i.x:[]).filter(t=>/^[0-9a-f]{64}$/.test(t)).slice(0,60)}),_h=class{constructor(t,e){this.url=t,this.kin=e,this.pause=1,this.open()}open(){if(this.dead)return;let t;this.has=new Map,this.wallAt=0,this.caught=this.tuned=!1;try{t=this.ws=new WebSocket(this.url)}catch{return this.again()}let e=setTimeout(()=>t.readyState===0&&t.close(),12e3);t.onopen=()=>{if(this.dead)return t.close();clearTimeout(e),this.up=!0,this.since=Te();let n=this.kin.topic;this.send(["REQ","p",{kinds:[gn],"#d":[n],limit:200}]),this.send(["REQ","h",{kinds:[gn],"#d":[this.kin.wall],limit:3}]),this.send(["REQ","n",{kinds:[Gs],"#t":[n],since:Te()-90}]),this.kin.greet(this)},t.onmessage=n=>{if(this.ws!==t)return;let s;try{s=JSON.parse(n.data)}catch{return}s[0]==="EVENT"?this.kin.take(s[2],this):s[0]==="EOSE"&&s[1]==="p"?(this.caught=!0,this.kin.caught(this)):s[0]==="EOSE"&&s[1]==="h"?this.kin.rehang(this):s[0]==="EOSE"&&s[1]==="n"&&(this.tuned=!0)},t.onerror=()=>t.close(),t.onclose=()=>{clearTimeout(e),this.ws===t&&(this.up&&Te()-this.since>30&&(this.pause=1),this.up=!1,this.kin.changed(),this.again())}}again(){this.dead||(clearTimeout(this.timer),this.timer=setTimeout(()=>this.open(),this.pause*1e3*(.7+Math.random()*.6)),this.pause=Math.min(60,this.pause*2))}fresh(){let t=this.ws;this.ws=null,this.up=!1,this.pause=1,clearTimeout(this.timer);try{t?.close()}catch{}this.open()}send(t){this.up&&this.ws.readyState===1&&this.ws.send(typeof t=="string"?t:JSON.stringify(t))}end(){this.dead=!0,clearTimeout(this.timer);try{this.ws?.close()}catch{}}},fl=class{constructor(t){this.on=t,this.lines=[],this.here=new Map,this.book=new Map,this.seen=new Set,this.byes=new Map,this.me=Ot.get("me")||{},this.me.k||(this.me.k=rs(mh(32)),this.me.n="",Ot.put("me",this.me)),_i.includes(this.me.f)||(this.me.f=_i[ol(this.me.k)[0]%3]),this.mine=null,this.last=0,addEventListener("pagehide",()=>this.away()),document.addEventListener("visibilitychange",()=>{document.hidden?(this.hid=Te(),this.away()):this.back()}),addEventListener("online",()=>this.lines.forEach(e=>e.up||e.fresh()))}get live(){return this.lines.some(t=>t.up)}get relays(){let t=new URLSearchParams(location.search).get("relay");return t&&/^ws:\/\/(127\.0\.0\.1|localhost)(:\d+)?\/?$/.test(t.split(",")[0])?t.split(","):f1}async join(t,e="",n={}){if(this.room===t)return this.own=e||this.own,this;this.leave();let s=this.turn=(this.turn||0)+1;this.room=t,this.own=e;let[r,a,o,l]=await Promise.all([Xs("linton/room/"+t),Xs("linton/key/"+t),gh(this.me.k,t),Xs("linton/hall/"+t)]),c=await crypto.subtle.importKey("raw",a,"AES-GCM",!1,["encrypt","decrypt"]);if(s!==this.turn)return this;this.topic=os(r).slice(0,40),this.wall=os(l).slice(0,40),this.key=c,this.sk=o,this.id=os(zr.getPublicKey(o)),this.mine=ul({...n,n:this.me.n,f:this.me.f,...this.own&&this.id.startsWith(this.own)?{x:Ot.get("hidden")}:{}}),this.ready=!1;for(let h of[Ot.get("hung."+this.topic.slice(0,8)),...Ot.get("book."+this.topic.slice(0,8))||[]])h&&await this.take(h,null);return s!==this.turn?this:(this.lines=this.relays.map(h=>new _h(h,this)),this.beat=setInterval(()=>{this.inside&&!document.hidden&&this.hi(),this.sweep()},p1*1e3),this.brush=setInterval(()=>this.sweep(),9e3),this)}async ident(t){return os(zr.getPublicKey(await gh(this.me.k,t)))}leave(){if(this.room){this.away(),this.lines.forEach(t=>t.end()),this.lines=[],clearInterval(this.beat),clearInterval(this.brush),clearTimeout(this.rt),this.rt=0;for(let t of this.here.values())clearTimeout(t.bye),this.on.go(t,!0);this.here.clear(),this.book.clear(),this.seen.clear(),this.byes.clear(),this.own="",this.room=this.id=this.raw=this.bye=this.slate=null,this.inside=this.ready=!1,this.changed()}}get host(){return!!(this.room&&this.own&&this.id?.startsWith(this.own))}get hidden(){for(let[t,e]of this.book)if(this.own&&t.startsWith(this.own))return e.o.x;return this.host?this.mine.x:[]}async seal(t,e,n){let s=mh(12),r=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:s,additionalData:dl.encode(this.id+t+n)},this.key,dl.encode(JSON.stringify(e)))),a=new Uint8Array(12+r.length);return a.set(s),a.set(r,12),rs(a)}async unseal(t){let e=ol(t.content);return JSON.parse(g1.decode(await crypto.subtle.decrypt({name:"AES-GCM",iv:e.subarray(0,12),additionalData:dl.encode(t.pubkey+t.kind+(ph(t,"d")||""))},this.key,e.subarray(12))))}async slip(t,e,n=t===gn?this.topic:""){let s=t===gn?this.last=Math.max(Te(),this.last+1):Math.max(Te(),(this.left||0)+1),r={pubkey:this.id,created_at:s,kind:t,tags:t===gn?[["d",n],["expiration",String(s+Xf)]]:[["t",this.topic]],content:await this.seal(t,e,n)},a=await Xs(JSON.stringify([0,r.pubkey,r.created_at,r.kind,r.tags,r.content]));return r.id=os(a),r.sig=os(await zr.signAsync(a,this.sk)),this.seen.add(r.id),r}post(t){let e=JSON.stringify(["EVENT",t]);for(let n of this.lines)n.send(e)}async hi(t,e){let n=this.room;if(!n)return;let s={k:"hi",n:this.me.n,f:this.me.f,j:this.since};t&&(s.a=1);let r=await this.slip(Gs,s),a=await this.slip(Gs,{k:"bye"});if(!(this.room!==n||document.hidden)){if(this.bye=a,e)return e.send(["EVENT",r]);this.post(r),this.said=Date.now()}}async greet(t){if(this.changed(),this.inside)return this.hi(1,t);t.send(["EVENT",await this.slip(Gs,{k:"ask"})])}enter(){!this.room||this.inside||(this.inside=!0,this.since=Te(),this.hi(1),this.write({s:this.mine.s||Te(),l:Te()}))}away(){this.inside&&this.bye&&(this.post(this.bye),this.left=this.bye.created_at)}back(){if(!this.room)return;let t=Te()-(this.hid||Te())>20;for(let e of this.lines)(t||!e.up)&&e.fresh();this.inside&&!t&&this.hi(1),this.sweep()}bowl(){!this.inside||Date.now()-(this.rang||0)<2500||(this.rang=Date.now(),this.slip(Gs,{k:"bowl"}).then(t=>this.post(t)))}name(t,e){this.me.n=x1(t),_i.includes(e)&&(this.me.f=e),Ot.put("me",this.me),this.room&&(clearTimeout(this.nt),this.nt=setTimeout(()=>{this.inside&&(this.hi(),this.write({}))},700),Object.assign(this.mine,{n:this.me.n,f:this.me.f}))}sweep(){let t=Date.now();for(let e of[...this.here.values()])t-e.t>m1*1e3&&this.out(e)}out(t){clearTimeout(t.bye),this.here.get(t.id)===t&&(this.here.delete(t.id),this.on.go(t))}async write(t){if(!this.room)return;let e=this.room;if(this.mine=ul({...this.mine,n:this.me.n,f:this.me.f,...t}),clearTimeout(this.wt),await new Promise(s=>this.wt=setTimeout(s,120)),this.room!==e)return;let n=await this.slip(gn,this.mine);this.room===e&&(this.raw=n,this.post(n),this.book.set(this.id,{e:n,o:this.mine}),this.shelve(),this.on.pages())}hide(t){this.mine.x=[...new Set([...this.mine.x,t])],Ot.put("hidden",this.mine.x);let e=this.here.get(t);return e&&this.out(e),this.write({x:this.mine.x})}async take(t,e){if(!t||typeof t.pubkey!="string"||typeof t.content!="string"||t.content.length>(t.kind===gn&&ph(t,"d")===this.wall?9e4:6e3)||t.kind!==gn&&t.kind!==Gs)return;if(t.kind===gn&&ph(t,"d")===this.wall)return this.hung(t,e);if(t.kind===gn&&e&&e.has.set(t.pubkey,Math.max(t.created_at,e.has.get(t.pubkey)||0)),this.seen.has(t.id))return;this.seen.add(t.id),this.seen.size>3e3&&(this.seen=new Set([...this.seen].slice(-1200)));let n=this.room,s=!!e?.caught,r=!!e&&(e.tuned||t.created_at>=e.since),a;try{a=await this.unseal(t)}catch{return}if(!(this.room!==n||!a)){if(t.kind===gn)return this.page(t,a,s);r||this.seen.delete(t.id),Math.abs(Te()-t.created_at)<900&&this.note(t.pubkey,a,t.created_at,r)}}note(t,e,n,s){if(t===this.id||this.hidden.includes(t))return;let r=this.here.get(t),a=Date.now();if(e.k==="bye"){this.byes.set(t,Math.max(n,this.byes.get(t)||0)),r&&!r.bye&&n>=r.at&&(r.bye=setTimeout(()=>this.out(r),6e3));return}if(!s)return;if(e.k==="ask")return this.reply();if(e.k==="bowl"){r&&this.on.bowl(r);return}if(e.k!=="hi"||n<=(this.byes.get(t)||0)||n<r?.at)return;let o=vh(e.n,kr),l=_i.includes(e.f)?e.f:_i[0];if(r){if(clearTimeout(r.bye),r.bye=0,r.t=a,r.at=n,r.n!==o||r.f!==l){let c={...r};r.n=o,r.f=l,this.on.was(r,c)}}else{let c={id:t,n:o,f:l,j:Ws(e.j)||Te(),t:a,at:n};this.here.set(t,c),this.on.come(c,!this.inside||Te()-this.since<4)}e.a&&this.reply()}reply(){this.inside&&!document.hidden&&(this.rt||=setTimeout(()=>{this.rt=0,this.inside&&this.hi()},Math.max(0,(this.said||0)+1500-Date.now())+60+Math.random()*700))}page(t,e,n){let s=this.book.get(t.pubkey);if(s&&s.e.created_at>=t.created_at)return;let r=ul(e),a=t.pubkey===this.id;if(this.book.set(t.pubkey,{e:t,o:r}),a){if(this.last=Math.max(this.last,t.created_at),!this.raw||this.raw.created_at<t.created_at){this.raw=t;let o=this.mine;this.mine=ul({...r,n:this.me.n||r.n,f:this.me.f,s:Math.min(r.s||9e9,o.s||9e9),i:[...new Set([...r.i,...o.i])].sort(),w:[...new Set([...r.w,...o.w])].sort(),t:Math.max(r.t,o.t),x:r.x.length?r.x:o.x})}}else if(this.own&&t.pubkey.startsWith(this.own))for(let o of r.x){let l=this.here.get(o);l&&this.out(l)}if(!a&&n&&this.inside&&!this.hidden.includes(t.pubkey)){let o={id:t.pubkey,n:r.n,f:r.f},l=s?.o,c=Te()-600;r.i.some(h=>h>c&&!l?.i.includes(h))&&this.on.act(o,"incense"),r.w.some(h=>h>c&&!l?.w.includes(h))&&this.on.act(o,"flower"),r.t>c&&r.t!==l?.t&&this.on.act(o,"tea"),r.p&&r.p[0]>c&&r.p[0]!==l?.p?.[0]&&this.on.act(o,"paper",r.p[1])}this.shelve(),clearTimeout(this.pt),this.pt=setTimeout(()=>this.on.pages(),60)}caught(t){if(this.ready=!0,this.on.pages(),t.fed>4)return;t.fed=(t.fed||0)+1;let e=Te()-Xf+86400;[...this.book.values()].filter(s=>s.e.created_at>e&&(t.has.get(s.e.pubkey)||0)<s.e.created_at).slice(-24).forEach((s,r)=>setTimeout(()=>t.send(["EVENT",s.e]),400+r*120))}shelve(){clearTimeout(this.st);let t="book."+this.topic.slice(0,8);this.st=setTimeout(()=>{this.room&&Ot.put(t,[...this.book.values()].map(e=>e.e).sort((e,n)=>e.created_at-n.created_at).slice(-80))},900)}async hang(t){if(!this.host)return;let e=this.room,n=await this.slip(gn,t,this.wall);this.room===e&&(this.slate=n,Ot.put("hung."+this.topic.slice(0,8),n),this.post(n))}async hung(t,e){if(!this.own||!t.pubkey.startsWith(this.own)||(e&&(e.wallAt=Math.max(e.wallAt,t.created_at)),this.slate&&this.slate.created_at>=t.created_at))return;let n=this.room,s;try{s=await this.unseal(t)}catch{return}this.room!==n||!s||this.slate&&this.slate.created_at>=t.created_at||(this.slate=t,this.last=this.host?Math.max(this.last,t.created_at):this.last,Ot.put("hung."+this.topic.slice(0,8),t),this.on.hall(s))}rehang(t){this.slate&&t.wallAt<this.slate.created_at&&t.send(["EVENT",this.slate])}pages(){let t=this.hidden;return[...this.book].filter(([e])=>!t.includes(e)).map(([e,n])=>({id:e,...n.o,me:e===this.id})).sort((e,n)=>n.l-e.l)}changed(){this.on.line()}},yh=async i=>rs((await Xs("linton/old/"+i)).slice(0,16));var Se=(i,t=document)=>t.querySelector(i),Mh=(i,t=document)=>[...t.querySelectorAll(i)],qs=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="text"?n.textContent=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r!=null&&n.setAttribute(s,r);return n.append(...e),n},_1={ji:"\u76E4\u9AEE",zan:"\u675F\u9AEE",chang:"\u9577\u9AEE",lao:"\u767D\u9AEE",tong:"\u5B69\u5B50"},Jf=i=>i===2?"\u5169":mi(i),v1=i=>/[嬤婆奶爺]|阿公|外公|祖/.test(i)?"lao":/丈|父/.test(i)?"zan":/寶|孫|弟弟|妹妹|小朋友/.test(i)?"tong":/[姑姨嬸妗嫂媽母妻]|太太|媳/.test(i)?"ji":/[姊姐妹]|女兒/.test(i)?"chang":/[伯叔舅爸父兄哥弟夫公]|兒子|先生|女婿/.test(i)?"zan":"",Vi=i=>i.n||"\u4E00\u4F4D\u89AA\u53CB",$f=i=>i.length<4?i.map(Vi).join("\u3001"):`${i.slice(0,2).map(Vi).join("\u3001")}\u7B49${Jf(i.length)}\u4F4D`,Vr=i=>new Date(i*1e3).toLocaleTimeString("zh-TW",{hour:"2-digit",minute:"2-digit",hour12:!1}),y1=i=>{let t=new Date(i*1e3),e=new Date;e.setHours(0,0,0,0);let n=Math.ceil((e-t)/864e5);return n<=0?`\u4ECA\u5929 ${Vr(i)}`:n===1?`\u6628\u5929 ${Vr(i)}`:n===2?`\u524D\u5929 ${Vr(i)}`:`${t.getFullYear()===e.getFullYear()?"":`${t.getFullYear()}\u5E74`}${t.getMonth()+1}\u6708${t.getDate()}\u65E5`},Zf=(i,t)=>[i.i.some(e=>e>=t)&&"\u4E0A\u9999",i.w.some(e=>e>=t)&&"\u737B\u82B1",i.t>=t&&"\u5949\u8336",i.p?.[0]>=t&&"\u5316\u7D19"].filter(Boolean).join("\u3001");function Kf(i){let t=Se("#kin"),e=Se("#sign"),n=Se("#open-kin"),s=[],r=0,a=()=>{if(!r){for(;s.length&&Date.now()-s[0].t>25e3;)s.shift();if(s.length){if(i.state!=="hall"||i.busy||i.sheet||i.where!=="hall"){r=setTimeout(()=>{r=0,a()},700);return}i.say(s.shift().s,3.2),r=setTimeout(()=>{r=0,a()},3700)}}},o=E=>{s.push({s:E,t:Date.now()}),s.length>5&&s.shift(),a()},l=new Map,c=()=>i.state==="hall"||i.state==="entering",h=i.kin=new fl({come(E,N){let H=Date.now()-(l.get(E.id)||0)<18e4;c()?(i.people?.add(E,N||H),!N&&!H&&(o(`${Vi(E)}\u4F86\u4E86\u3002`),i.sound.rustle(.5))):i.ready&&i.people.load().catch(()=>{}),_()},go(E,N){l.set(E.id,Date.now()),i.people?.remove(E.id,N),_()},was(E){i.people?.dressed(E),_()},act(E,N,H){i.offered(!0),i.people?.bow(E.id,N==="incense"?3:1),N==="paper"&&i.flareUp(H),o(`${Vi(E)}${{incense:"\u4E0A\u4E86\u4E00\u70B7\u9999",flower:"\u737B\u4E86\u4E00\u679D\u767D\u83CA",tea:"\u5949\u4E86\u8336",paper:`\u5316\u4E86${mi(Math.min(H,99))}\u5F35\u7D19\u9322`}[N]}\u3002`)},bowl(E){c()&&(i.sound.bowl(.5),i.stir=Math.max(i.stir,.8),i.people?.bow(E.id,1,.35))},pages(){i.ready&&i.offered(),_()},line(){g()},hall(E){if(!i.guest)return;let N=sh(E.i),H=jn({...ih(E.h),room:i.hall.room,own:i.hall.own}),z=zs(H)===zs(i.hall);i.hall=H,(N||i.sent)&&(i.photo=N,i.sent=!!N),i.given={hall:{...H},photo:i.photo},i.ready?i.dress(z?"photo":void 0):i.words()}});i.did=(E,N)=>{if(!h.inside)return;let H=Te(),z=h.mine;h.write({l:H,...{incense:{i:[...z.i,H]},flower:{w:[...z.w,H]},tea:{t:H},paper:{p:[H,N]}}[E]})};let d=()=>({i:(i.got("incense")||[]).map(E=>E.t/1e3),w:(i.got("flowers")||[]).map(E=>E/1e3),t:(i.got("tea")||0)/1e3}),u=()=>h.join(i.hall.room,i.hall.own,d()),f=(E,N)=>{let H=N?h.pages().find(J=>J.id===E.id):E,z=N?E.j-90:E.l-6*3600,Y=H?Zf(H,z):"",X=qs("li",{},qs("i",{class:"look "+(E.f||"ji"),"aria-hidden":"true"}),qs("b",{text:E.me?`${E.n||"\u4F60"}${E.n?"\uFF08\u4F60\uFF09":""}`:Vi(E)}),qs("span",{text:`${N?`${Vr(E.j)} \u9032\u5802`:y1(E.l)}${Y?"\u3000"+Y:""}`}));if(h.host&&!E.me){let J=qs("button",{type:"button",class:"plain",text:"\u79FB\u9664","aria-label":`\u79FB\u9664${Vi(E)}`,onclick:()=>{if(J.dataset.sure)return h.hide(E.id).then(_);J.dataset.sure=1,J.textContent="\u78BA\u5B9A\u79FB\u9664",setTimeout(()=>{delete J.dataset.sure,J.textContent="\u79FB\u9664"},3500)}});X.append(J)}return X},g=()=>{let E=Se("#wire");E&&(E.textContent=h.room?h.live?"\u7A31\u547C\u3001\u4F48\u7F6E\u548C\u796D\u62DC\u7684\u7D00\u9304\u6703\u5148\u52A0\u5BC6\u518D\u50B3\uFF0C\u62FF\u5230\u9023\u7D50\u7684\u4EBA\u624D\u770B\u5F97\u61C2\u3002\u4FE1\u7684\u5167\u5BB9\u4E0D\u6703\u50B3\u51FA\u53BB\u3002":navigator.onLine===!1?"\u73FE\u5728\u6C92\u6709\u7DB2\u8DEF\uFF0C\u9023\u4E0A\u5F8C\u5C31\u6703\u770B\u5230\u89AA\u53CB\u3002":"\u6B63\u5728\u9023\u7DDA\uFF0C\u9023\u4E0A\u5F8C\u5C31\u6703\u770B\u5230\u89AA\u53CB\u3002":"")};function _(){let E=[...h.here.values()].sort((Y,X)=>Y.j-X.j),N=E.length;if(Se("#within").textContent=N&&i.state==="gate"?`${$f(E)}\u5728\u5802\u5167`:"",i.words?.(),n.textContent=N===1&&[...Vi(E[0])].length<5&&E[0].n?`${E[0].n}\u5728\u5802`:N?`${Jf(N)}\u4F4D\u89AA\u53CB\u5728\u5802`:h.room?"\u89AA\u53CB":"\u8ACB\u89AA\u53CB\u4F86",n.classList.toggle("lit",N>0),i.sheet!=="kin")return;let H={id:h.id,me:!0,n:h.me.n,f:h.me.f,j:h.since||Te()},z=h.room?h.pages().filter(Y=>!Y.me&&!h.here.has(Y.id)&&Y.l):[];Se("#present").replaceChildren(...(h.inside?[H,...E]:E).map(Y=>f(Y,!0))),Se("#alone").hidden=N>0,Se("#alone").textContent=h.room?"\u73FE\u5728\u53EA\u6709\u4F60\u3002\u89AA\u53CB\u63A8\u9580\u9032\u4F86\uFF0C\u5C31\u6703\u8DEA\u5728\u4F60\u8EAB\u65C1\u3002":"\u628A\u9023\u7D50\u50B3\u7D66\u89AA\u53CB\u3002\u4ED6\u5011\u63A8\u9580\u9032\u4F86\uFF0C\u5C31\u6703\u8DEA\u5728\u4F60\u8EAB\u65C1\uFF0C\u4E0A\u7684\u9999\u4E5F\u63D2\u5728\u540C\u4E00\u500B\u9999\u7210\u88E1\u3002",Se("#book").hidden=!z.length,Se("#past").replaceChildren(...z.slice(0,60).map(Y=>f(Y,!1))),g()}let p=Mh('[name="me"]'),m=Mh(".looks"),M=()=>{for(let E of p)document.activeElement!==E&&(E.value=h.me.n||"");for(let E of Mh(".looks button"))E.setAttribute("aria-checked",String(E.dataset.f===h.me.f))};for(let E of m)E.replaceChildren(..._i.map(N=>qs("button",{type:"button",role:"radio",class:"look "+N,"data-f":N,"aria-label":_1[N],onclick:()=>{h.me.p=1,h.name(h.me.n,N),M(),_()}})));for(let E of p){E.maxLength=kr;let N=()=>{h.name(E.value,!h.me.p&&v1(E.value)||h.me.f),M(),_()};E.addEventListener("input",H=>{H.isComposing||N()}),E.addEventListener("compositionend",N),E.addEventListener("blur",M)}p.find(E=>t.contains(E)).addEventListener("keydown",E=>{E.key==="Enter"&&!E.isComposing&&E.target.blur()});let A=!1,w=()=>{A=!0,i.close(),i.enter()};i.signFirst=()=>A||!i.guest||!h.room||h.me.n?!1:(M(),i.sound.start(),i.open("sign"),!0),Se("#signed").addEventListener("click",()=>{h.name(p.find(E=>e.contains(E)).value,h.me.f),w()}),Se("#nosign").addEventListener("click",w),p.find(E=>e.contains(E)).addEventListener("keydown",E=>{E.key==="Enter"&&!E.isComposing&&Se("#signed").click()});let R=E=>{Se("#told").textContent=E},b=Se('[name="withpic"]'),x=Se("#share"),S=Se("#copy"),P=null,C=0,F=async()=>{let E=++C,N=i.hall;P=null;let H=N.room,z=N.own;pl()&&!H&&(H=qf()),H&&!z&&!i.guest&&(z=(await h.ident(H)).slice(0,16));let Y=location.origin+location.pathname+"#t="+await uf({...N,room:H,own:z});return E===C&&(P={url:Y,room:H,own:z}),{url:Y,room:H,own:z}},B=async()=>{if(!h.host||i.guest)return;let E={h:nh(i.hall),i:i.photo&&b.checked?(await Wd(i.photo)).replace(/^data:image\/(\w+);base64,/,"$1,"):""},N=JSON.stringify(E),H=5381;for(let z=0;z<N.length;z++)H=(H*33^N.charCodeAt(z))>>>0;Ot.get("sent")===i.hall.room+H&&h.slate||(await h.hang(E),Ot.put("sent",i.hall.room+H))},L=async({room:E,own:N})=>{E&&(Object.assign(i.hall,{room:E,own:N}),i.guest||(Ot.put("hall",i.hall),Ot.put("shared",!0)),await u(),h.own=N||h.own,B(),i.state==="hall"&&h.enter(),_())};navigator.share||(x.hidden=!0,S.className="main"),x.addEventListener("click",()=>{let E=async N=>{L(N);try{await navigator.share({title:document.title,text:i.name?`\u4E00\u8D77\u5230${i.name}\u7684\u9748\u5802\u796D\u62DC`:"\u4E00\u8D77\u4F86\u796D\u62DC",url:N.url})}catch{}};P?E(P):F().then(E)}),S.addEventListener("click",async()=>{let E=P||await F();L(E);try{await navigator.clipboard.writeText(E.url),R("\u9023\u7D50\u5DF2\u8907\u88FD\uFF0C\u8CBC\u7D66\u89AA\u53CB\u5C31\u80FD\u9032\u4F86\u3002")}catch{let N=Se("#url");N.hidden=!1,N.value=E.url,N.focus(),N.select(),R("\u8ACB\u9577\u6309\u4E0A\u9762\u9019\u4E32\u9023\u7D50\u4F86\u8907\u88FD\u3002")}}),b.checked=Ot.get("showpic")===!0,b.addEventListener("change",()=>{Ot.put("showpic",b.checked),B()}),i.relaid=()=>B(),i.together=()=>{i.busy||i.state!=="hall"||(R(""),Se("#url").hidden=!0,b.closest("label").hidden=!i.photo||i.guest||!!h.room&&!h.host,M(),i.open("kin"),Se(".scroll",t).scrollTop=0,i.where!=="hall"&&i.go("hall",1),F(),_())},n.addEventListener("click",()=>{i.sound.start(),i.together()}),Se("#to-kin").addEventListener("click",()=>i.together()),i.meet=async()=>{if(!pl())return;let E=i.hall,N=zs(E);if(i.guest?!E.room&&N&&(E.room=await yh(N)):Ot.get("shared")==null&&(N&&!E.room?(E.room=await yh(N),Ot.put("hall",E),Ot.put("shared",!0)):Ot.put("shared",!!E.room)),!E.room||!i.guest&&!Ot.get("shared"))return _();await u(),!i.guest&&!E.own&&(E.own=h.own=h.id.slice(0,16),Ot.put("hall",E)),B(),_()},i.stepIn=()=>{for(let E of h.here.values())i.people.add(E,!0)},i.arrive=()=>{h.enter(),i.offered(),_(),setTimeout(()=>{let E=[...h.here.values()];E.length&&o(`${$f(E)}\u4E5F\u5728\u5802\u5167\u3002`)},1500)},i.part=()=>{h.leave(),b.checked=!1;for(let E of["showpic","sent"])Ot.put(E,null);Ot.put("shared",!1),_()},i.claimed=()=>{h.host&&i.sent&&(b.checked=!0,Ot.put("showpic",!0))},i.about=E=>{let N=h.here.get(E),H=h.pages().find(Y=>Y.id===E);if(!N)return;let z=H?Zf(H,N.j-90):"";i.say(`${Vi(N)}\uFF0C${Vr(N.j)} \u9032\u5802${z?`\uFF0C\u5DF2${z}`:""}\u3002`,3.6)},_()}var Sh=.106,M1=[[.4,.315,.205],[.46,.37,.25],[.74,.69,.58],[.5,.27,.165],[.03,.023,.019],[.26,.25,.24],[.47,.36,.21],[.11,.045,.02],[.45,.33,.17]],S1=`
attribute float aT; attribute vec3 v0, v1, v2; uniform float uS, uBow, uB, uBase, uCandle, uFire; uniform vec3 uPal[9], uK, uGain; varying vec3 vL, vA, vN, vW, vR; varying float vT, vUp;
vec3 dec(vec3 e, float k){ e *= e; return k * e / max(vec3(1.0) - e, vec3(0.004)); }
void main(){
  vec3 p = position * uS, n = normal; vR = p; vT = aT; vA = uPal[int(aT + 0.5)]; vUp = n.z;
  // the back folds from the hips upwards
  float w = smoothstep(0.15, 0.44, p.z), a = uBow * w, c = cos(a), s = sin(a); vec2 q = vec2(p.y + 0.05, p.z - 0.21); p.y = q.x * c + q.y * s - 0.05; p.z = -q.x * s + q.y * c + 0.21; n.yz = vec2(n.y * c + n.z * s, -n.y * s + n.z * c);
  p.xy *= 1.0 + uB * smoothstep(0.30, 0.46, p.z) * smoothstep(0.66, 0.54, p.z); p.z += uB * 0.22 * w;
  vL = dec(v0, uK.x) * uBase * uGain.x + dec(v1, uK.y) * uCandle * uGain.y * (1.0 - 0.25 * a) + dec(v2, uK.z) * uFire * uGain.z;
  vec4 m = modelMatrix * vec4(p, 1.0); vW = m.xyz; vN = mat3(modelMatrix) * n; gl_Position = projectionMatrix * viewMatrix * m;
}`,b1=`
uniform float uShow, uExpo; uniform vec4 uFl[8]; uniform sampler2D map; uniform vec3 uDye; varying vec3 vL, vA, vN, vW, vR; varying float vT, vUp; ${Zn}
void main(){
  if (uShow < 0.995 && fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) > uShow) discard;
  vec3 N = normalize(vN), V = normalize(cameraPosition - vW), alb = vA, L = vL; float hemp = 1.0 - step(1.5, vT), cloth = 1.0 - step(2.5, vT), hair = step(3.5, vT) * (1.0 - step(5.5, vT)), straw = step(7.5, vT);
  vec2 q = abs(vUp) > 0.72 ? vR.xy : vec2(vR.x + vR.y * 0.45, vR.z);
  if (cloth > 0.5) { vec3 t = texture2D(map, q * 2.38).rgb; t /= vec3(0.807, 0.743, 0.615); alb *= hemp > 0.5 ? t * t : t; }
  if (hemp > 0.5) { float k = smoothstep(1.4, 0.5, fwidth(q.x * 240.0)); alb *= uDye * (1.0 + k * (0.30 * (vnoise(vec2(q.x * 240.0, q.y * 13.0)) - 0.5) + 0.26 * (vnoise(vec2(q.x * 11.0, q.y * 240.0)) - 0.5)) + 0.20 * (vnoise(q * 9.0 + uDye.xy * 40.0) - 0.5)); }
  if (straw > 0.5) { float r = length(vR.xy), th = atan(vR.y, vR.x); alb *= 0.62 + 0.55 * abs(sin(r * 95.0 + th)) * (0.7 + 0.5 * vnoise(vec2(th * 26.0, r * 60.0))); }
  vec3 c = alb * L * 1.22; float lit = clamp(dot(L, vec3(0.6)) * 9.0, 0.10, 1.0);
  if (hair > 0.5 || abs(vT - 3.0) < 0.5) { float sh = hair > 0.5 ? 26.0 : 14.0, k = hair > 0.5 ? 0.020 : 0.004; for (int i = 0; i < 6; i++) { vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.01); vec3 H = normalize(l * inversesqrt(d2) + V); c += vec3(1.0, 0.56, 0.23) * uFl[i].w / d2 * pow(max(dot(N, H), 0.0), sh) * k * lit; } }
  c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0) * uExpo; c += (hash(gl_FragCoord.xy + fract(uT) * 61.0) - 0.5) * 0.0016;
  gl_FragColor = vec4(max(c, 0.0), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,bh=(i,t)=>{let e=2166136261^t;for(let n=0;n<24;n++)e=Math.imul(e^i.charCodeAt(n),16777619);return(e>>>0)%1e3/1e3},ml=class{constructor(t){this.app=t,this.g=new ce,t.inside.add(this.g),this.all=new Map,this.seats=Array(8).fill(null),this.geo={},this.box=document.querySelector("#names")}get count(){return this.all.size}load(){return this.loading||=(async()=>{let t=await Vc(await(await fetch(this.app.w.base+"kin.bin")).arrayBuffer()),e=new DataView(t).getUint32(0,!0);this.h=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,e))),this.buf=t,this.at=4+e;let n=document.createElement("canvas");n.width=n.height=64;let s=n.getContext("2d"),r=s.createRadialGradient(32,32,6,32,32,32);r.addColorStop(0,"rgba(0,0,0,.85)"),r.addColorStop(.55,"rgba(0,0,0,.55)"),r.addColorStop(1,"rgba(0,0,0,0)"),s.fillStyle=r,s.fillRect(0,0,64,64),this.pool=new ji(n);let a=this.body("zan",0),o=new ce;o.add(a,this.shadow()),o.position.set(0,-20,0),this.g.add(o);try{await this.app.r.compileAsync(o,this.app.cam,this.app.scene)}catch{}this.g.remove(o),this.spare=o})().catch(t=>{throw this.loading=null,t})}shape(t,e){let n=t+e;if(this.geo[n])return this.geo[n];let s=this.h.parts.base,r=this.h.parts[t]||this.h.parts.ji,a=s.n+r.n,o=new Int16Array(a*4),l=new Int8Array(a*4),c=[0,1,2].map(()=>new Uint8Array(a*4)),h=new Uint16Array(s.i+r.i);for(let[f,g,_]of[[s,0,0],[r,s.n,s.i]]){o.set(new Int16Array(this.buf,this.at+f.pos,f.n*4),g*4),l.set(new Int8Array(this.buf,this.at+f.nor,f.n*4),g*4),f.l[e].forEach((m,M)=>c[M].set(new Uint8Array(this.buf,this.at+m,f.n*4),g*4));let p=new Uint16Array(this.buf,this.at+f.ix,f.i);for(let m=0;m<f.i;m++)h[_+m]=p[m]+g}let d=new Ee,u=new ai(o,4);return d.setAttribute("position",new Wn(u,3,0,!1)),d.setAttribute("aT",new Wn(u,1,3,!1)),d.setAttribute("normal",new Wn(new ai(l,4),3,0,!0)),c.forEach((f,g)=>d.setAttribute("v"+g,new Wn(new ai(f,4),3,0,!0))),d.setIndex(new xe(h,1)),d.boundingSphere=new Gn(new O(0,.1,.4),.95),this.geo[n]=d}body(t,e){let n=this.h.slots[e],s={uT:Ht.uT,uBase:Ht.uBase,uCandle:Ht.uCandle,uFire:Ht.uFire,uK:Ht.uK,uFl:Ht.uFl,uExpo:Ht.uExpo,map:{value:this.app.w.tile("cloth")},uS:{value:1/this.h.S},uBow:{value:0},uB:{value:0},uShow:{value:0},uPal:{value:this.pal||=M1.map(r=>new O(...r))},uGain:{value:new O(...this.h.gain[e])},uDye:{value:new O(1,1,1)}};return new jt(this.shape(t,n[0]>0?0:1),new de({uniforms:s,vertexShader:S1,fragmentShader:b1}))}shadow(){let t=new jt(this.flat||=new Ge(1,1),new Ri({color:0,map:this.pool,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0}));return t.scale.set(1.02,1.3,1),t.position.set(0,-.1,.004-Sh),t.renderOrder=1,t}async add(t,e){if(this.all.has(t.id))return this.dressed(t);let n=this.seats.indexOf(null);if(n<0)return;let s={id:t.id,n:t.n,f:t.f,seat:n,show:0,phase:bh(t.id,3)*20,gone:!1};this.seats[n]=t.id,this.all.set(t.id,s),this.app.gather(),await this.load(),!s.gone&&(this.make(s),this.tag(s),await this.app.tween(e?.9:1.8,r=>this.veil(s,r)),!e&&!s.gone&&this.bow(t.id,1,.95))}make(t){let[e,n,s]=this.h.slots[t.seat],r=this.body(t.f,t.seat),a=(t.f==="tong"?.76:t.f==="lao"?.95:1)*(.975+.05*bh(t.id,1)),o=new ce,l=bh(t.id,2);o.add(r,this.shadow()),o.position.copy(Xe(e,n,Sh)),o.rotation.set(-Math.PI/2,0,(s+(l-.5)*9)*Math.PI/180),o.scale.set(a,a,a),a<.9&&(o.position.y=Sh*a),r.material.uniforms.uDye.value.set(.9+.2*l,.89+.2*l,.84+.26*l),t.g&&this.drop(t),t.g=o,t.m=r,t.s=a,this.g.add(o),this.veil(t,t.show),o.updateMatrixWorld(!0)}veil(t,e){t.show=e,t.m&&(t.m.material.uniforms.uShow.value=e,t.g.children[1].material.opacity=.8*e,t.e&&(t.e.style.opacity=e))}drop(t){this.g.remove(t.g),t.m.material.dispose(),t.g.children[1].material.dispose(),t.g=t.m=null}dressed(t){let e=this.all.get(t.id);e&&(e.f!==t.f&&(e.f=t.f,e.g&&this.make(e)),e.n!==t.n&&(e.n=t.n,this.tag(e)))}tag(t){t.e||=this.box.appendChild(document.createElement("span")),t.e.textContent=t.n||"\u89AA\u53CB",t.e.style.opacity=t.show,t.w=0}async remove(t,e){let n=this.all.get(t);n&&(n.gone=!0,this.all.delete(t),n.g&&!e&&(await this.fold(n,1,.55),await this.app.tween(1.5,s=>this.veil(n,1-s))),this.seats[n.seat]=null,n.g&&this.drop(n),n.e?.remove(),this.app.gather())}bow(t,e=1,n=.75){let s=this.all.get(t);if(s?.g)return this.fold(s,e,n)}async fold(t,e,n){if(!t.busy){t.busy=!0;for(let s=0;s<e&&t.m;s++)await this.app.tween(n>.9?3:1.9,r=>{t.m&&(t.m.material.uniforms.uBow.value=n*Math.sin(Math.PI*r)**1.35)},r=>r);t.busy=!1}}step(t){for(let e of this.all.values())e.m&&(e.m.material.uniforms.uB.value=.011*Math.sin(t*1.35+e.phase),e.busy||(e.m.material.uniforms.uBow.value=.018+.014*Math.sin(t*.37+e.phase*2)))}pin(t){let e=this.v||=new O,n=innerWidth,s=innerHeight;for(let r of this.all.values()){if(!r.g||!r.e)continue;e.set(0,.05,.985),r.g.localToWorld(e),e.project(t),r.w||=r.e.offsetWidth;let a=(e.x+1)/2*n,o=e.z<1&&a>-20&&a<n+20,l=Math.min(n-r.w/2-6,Math.max(r.w/2+6,a));r.e.style.visibility=o?"":"hidden",o&&(r.e.style.transform=`translate(-50%,-100%) translate(${l.toFixed(1)}px,${((1-e.y)/2*s).toFixed(1)}px)`)}}hit(t){let e=new Gn,n=new O,s=null,r=9;for(let a of this.all.values())if(a.g){for(let[o,l]of[[.8,.14],[.45,.22]])if(e.center.set(0,0,o),a.g.localToWorld(e.center),e.radius=l*a.s,t.intersectSphere(e,n)){let c=n.distanceTo(t.origin);c<r&&(r=c,s=a.id)}}return s}};var Ae=i=>document.querySelector(i),xn=document.body,wh="assets/",Hr=matchMedia("(prefers-reduced-motion: reduce)").matches,Ys=45*6e4,jf=7*864e5,Qf=5,w1=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,vi=i=>i*i*(3-2*i),Gr=i=>1-(1-i)**3,Qn=(i,t,e)=>i+(t-i)*e,qe=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Eh=class{constructor(){this.sound=new al,this.sound.on=Ot.get("mute")!==!0,this.state="gate",this.busy=!1,this.tw=new Set,this.on=new Float32Array(8),this.look={yaw:0,pitch:0,ty:0,tp:0,z:0,tz:0},this.bow=0,this.shift=0,this.tshift=0,this.side=0,this.tside=0,this.t=0,this.stir=0,this.sets=[],this.flowers=[],this.sheets=[],this.laid=new Set,this.family=!1,this.hall=jn(Ot.get("hall")||pi),this.photo=Ot.get("photo"),this.guest=!1,this.at=""}got(t){return Ot.get(t+this.at)}left(t,e){Ot.put(t+this.at,e)}async boot(){ef(mf);let t=/[#&]t=([\w-]+)/.exec(location.hash);if(t){let s=await df(t[1]);if(s?.hall.room&&s.hall.room===this.hall.room&&await Yf(s.hall))history.replaceState(null,"",location.pathname+location.search);else if(s){this.hall=s.hall,this.photo=s.photo,this.given={hall:{...s.hall},photo:s.photo},this.guest=!0;let r=5381;for(let a of s.hall.room||t[1].slice(0,400))r=(r*33^a.charCodeAt(0))>>>0;this.at="."+r.toString(36)}}if(!this.guest&&this.photo&&"mono"in this.photo)try{this.photo=await Hd(this.photo),Ot.put("photo",this.photo)}catch{this.photo=null}this.words(),pf(this),Kf(this),this.bind(),this.meet();let e=Ae("#c"),n;try{n=this.r=new Xo({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{xn.classList.add("flat"),Ae("#hint").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B\u7ACB\u9AD4\u756B\u9762\uFF0C\u63DB\u4E00\u500B\u700F\u89BD\u5668\u8A66\u8A66\u3002";return}n.toneMapping=vr,n.toneMappingExposure=1,n.outputColorSpace=Ie,n.setClearColor(328450,1),Ht.uExpo.value=2.4,this.scene=new rr,this.cam=new Ze(58,1,.05,40),this.pose={p:new O,t:new O,f:58},this.w=new Zo(wh,Math.min(8,n.capabilities.getMaxAnisotropy())),this.scene.add(this.w.root),this.w.hall.visible=!1,this.resize(),addEventListener("resize",()=>this.resize()),this.setPose(this.poses().gate),await this.w.load(),this.props(),Ht.uEnv.value=this.w.image("env.webp",{mip:!0}),Ht.uEnv.value.wrapS=Ei,Ht.uEnvMix.value=1,await Promise.all([this.w.textures(),Fi(wh+"tex_paper.webp").then(s=>this.xuan=s).catch(()=>{}),Fi(wh+"tex_wood_table.webp").then(s=>this.board=s).catch(()=>{})]),this.told=this.hall,await this.dress(),this.restore(),this.offered(),await this.warm(),this.clock=performance.now(),n.setAnimationLoop(s=>this.frame(s)),await new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),xn.classList.add("ready"),this.ready=!0,(this.shotSrc!==this.photo?.src||this.told!==this.hall)&&this.dress(),this.wantIn&&this.enter()}async warm(){let{r:t,w:e}=this,n=el(.1,.1,1,1);n.userData.u.map.value=this.jossTex,n.position.set(0,1,-3),this.inside.add(n);let s=this.makeSet();s.g.position.set(0,1,-3);let r=this.spare=this.hang({map:eh(),w:.1,h:.1},1);this.inside.add(r),await t.compileAsync(this.scene,this.cam);let a=[e.hall,this.inside,this.fires,...this.tea.map(o=>o.d)].map(o=>[o,o.visible]);for(let[o]of a)o.visible=!0;t.setViewport(0,0,32,48);for(let o of["gate","hall","fire"])this.setPose(this.poses()[o]),this.cam.position.copy(this.pose.p),this.cam.lookAt(this.pose.t),this.cam.updateMatrixWorld(),t.render(this.scene,this.cam);t.setViewport(0,0,innerWidth,innerHeight),t.clear();for(let[o,l]of a)o.visible=l;n.visible=!1,this.inside.remove(s.g,r),this.setPose(this.poses().gate)}poses(){let t=innerWidth/innerHeight,e=t<1,n=qe((.62-t)/.16),s=a=>a+(e?n*3:0),r=(...a)=>new O(...a);return{gate:{p:r(0,1.32,e?4.25:4.5),t:r(0,e?1.98:1.94,0),f:e?57:50},hall:{p:r(0,1.5,e?-1:-1.2),t:r(0,e?1.6:1.66,-5.2),f:e?s(61):54},altar:{p:r(0,1.5,e?-2.05:-2.35),t:r(0,1.3,-4.6),f:e?s(56):50},table:{p:r(0,1.46,e?-2.72:-2.85),t:r(0,.93,-3.98),f:e?s(54):46},tablet:{p:r(0,1.42,e?-4.2:-4.12),t:r(0,e?1.42:1.36,-5.06),f:e?s(50):44},photo:{p:r(0,1.92,e?-2.85:-3.55),t:r(0,e?2:innerHeight<560?1.93:2.04,-5.44),f:e?s(46):innerHeight<560?48:42},face:{p:r(0,1.98,e?-2.2:-3.3),t:r(0,2.08,-5.44),f:e?50:44},lay:{p:r(0,1.95,e?.35:-.6),t:r(0,e?2.12:1.95,-5.2),f:e?66:50},fire:{p:r(e?.36:.2,1.34,e?-1.02:-1.1),t:r(e?.74:.6,e?.86:.66,-2.86),f:e?s(56):50}}}pose1(t){let e=this.poses();if(t!=="hall"||!this.family)return e[t];let n=innerWidth<innerHeight,s=(...r)=>new O(...r);return{p:s(0,n?1.7:1.84,n?.16:.05),t:s(0,n?1.4:1,-5.2),f:n?e.hall.f-1:52}}gather(){let t=this.people.count>0;t!==this.family&&(this.family=t,this.sheet==="kin"&&this.tshift&&(this.tshift=t?.5:.36),this.state==="hall"&&this.where==="hall"&&!this.busy&&this.go("hall",3.4))}setPose(t){this.pose.p.copy(t.p),this.pose.t.copy(t.t),this.pose.f=t.f}go(t,e=1.8,n=w1){let s={p:this.pose.p.clone(),t:this.pose.t.clone(),f:this.pose.f},r=this.pose1(t);return this.where=t,xn.classList.toggle("near",t!=="hall"),this.tag(),this.look.ty=this.look.tp=this.look.tz=0,this.tween(Hr?.01:e,a=>{this.pose.p.lerpVectors(s.p,r.p,a),this.pose.t.lerpVectors(s.t,r.t,a),this.pose.f=Qn(s.f,r.f,a)},n,"cam")}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,t*e>16e5?1.5:2.25);this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.px=e*n,(this.where||this.state==="gate")&&this.setPose(this.pose1(this.where||"gate"))}tween(t,e,n=vi,s){if(s)for(let r of[...this.tw])r.tag===s&&(this.tw.delete(r),r.ok());return new Promise(r=>this.tw.add({s:Math.max(t,.001),k:0,fn:e,e:n,tag:s,ok:r}))}wait(t){return this.tween(t,()=>{})}frame(t){if(!this.tw.size&&!this.dragging&&!this.busy&&Math.abs(this.look.ty-this.look.yaw)+Math.abs(this.look.tp-this.look.pitch)+Math.abs(this.look.tz-this.look.z)<.004&&Math.abs(this.shift-this.tshift)+Math.abs(this.side-this.tside)<.002&&t-this.clock<30)return;let n=Math.min(.05,(t-this.clock)/1e3);this.clock=t,this.step(n),this.r.render(this.scene,this.cam)}step(t){this.t+=t,Ht.uT.value=this.t;for(let h of[...this.tw])h.k+=t/h.s,h.fn(h.e(Math.min(1,h.k))),h.k>=1&&(this.tw.delete(h),h.ok());let e=this.w.meta?.flames;if(e){let h=0,d=0;for(let u=0;u<e.length;u++){let f=this.t,g=1+.055*Math.sin(f*7.3+u*2.1)*Math.sin(f*3.1+u)+.045*Math.sin(f*13.7+u*5)*Math.sin(f*1.7+u*3)-.22*this.stir*(.5+.5*Math.sin(f*21+u)),_=e[u][3];Ht.uFl.value[u].w=Qf*_*this.on[u]*g,h+=_*this.on[u]*g,d+=_}Ht.uCandle.value=h/d}this.stir*=Math.exp(-t*1.1),Ht.uFire.value+=((this.fire||0)*(.86+.14*Math.sin(this.t*11)*Math.sin(this.t*6.7))-Ht.uFire.value)*Math.min(1,t*5),this.sound.fireLevel(Ht.uFire.value),this.burning(t),this.papers(t);let n=this.look,s=1-Math.exp(-t*6);n.yaw+=(n.ty-n.yaw)*s,n.pitch+=(n.tp-n.pitch)*s,n.z+=(n.tz-n.z)*s,!this.dragging&&this.state==="hall"&&(n.ty*=Math.exp(-t*.12),n.tp*=Math.exp(-t*.12));let r=this.cam,a=this.pose,o=new O().subVectors(a.p,a.t),l=new gr().setFromVector3(o);l.theta+=n.yaw,l.phi=qe(l.phi+n.pitch,.9,1.95),l.radius*=1-n.z,o.setFromSpherical(l),r.position.copy(a.t).add(o),Hr||(r.position.x+=.01*Math.sin(this.t*.31),r.position.y+=.007*Math.sin(this.t*.43+1)),r.position.y-=this.bow*.16,r.lookAt(a.t.x,a.t.y,a.t.z),r.rotateX(-this.bow*.42),r.fov=a.f;let c=1-Math.exp(-t*5);if(this.shift+=(this.tshift-this.shift)*c,this.side+=(this.tside-this.side)*c,Math.abs(this.shift)+Math.abs(this.side)>.001?r.setViewOffset(innerWidth,innerHeight,this.side*innerWidth,this.shift*innerHeight,innerWidth,innerHeight):r.view&&r.clearViewOffset(),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.sparks){let h=this.px/Math.tan(r.fov*Math.PI/360)*.5;this.sparks.mesh.material.uniforms.uPx.value=h,this.motes.material.uniforms.uPx.value=h}if(this.family){for(let h of this.lamps)if(!h.userData.out){let d=r.position,u=h.position,f=Math.sign(u.x)*1.5,g=u.x-d.x,_=u.z-d.z,p=qe(((f-d.x)*g+(-2.75-d.z)*_)/(g*g+_*_)),m=Math.hypot(d.x+g*p-f,d.z+_*p+2.75);h.material.uniforms.uA.value=h.userData.k*vi(qe((m-.06)/.18))}}this.held&&this.held.follow(),this.pin(),this.people?.count&&(this.people.step(this.t),this.people.pin(r))}props(){let t=this.w.meta,e=t.emp,n=this.scene;this.E=e;let[s,r]=Nd(t,Qf);this.inside=new ce,this.inside.visible=!1,n.add(this.inside),this.inside.add(s,r),this.lamps=t.lamps.map(([c,h,d])=>{let u=Ud(Xe(c,h,d),h<0?.62:.7,[1,.62,.32],h<0?.085:.07);return(h<0?this.scene:this.inside).add(u),u.userData.k=h<0?.085:.07,u.userData.out=h<0,u});let[a,o,l]=e.brazier;tl.value.copy(Xe(a,o,l+.16)),this.br=Xe(a,o,l),this.fires=Fd(this.br),this.fires.visible=!1,this.sparks=new Jo,this.rise=new jo,this.motes=Od(),this.inside.add(this.fires,this.sparks.mesh,this.rise.mesh,this.motes),this.petal=hi([.86,.85,.79],{side:Be,ao:!0,amb:1.6}),this.green=hi([.1,.17,.065],{side:Be,ao:!0,amb:1.6}),this.fgeo=[1,2,3].map(Bd),this.tea=[0,1,2].map(c=>{let[h,d,u]=e["cup"+c],f=new ce;f.position.copy(Xe(h,d,u));let g=new jt(new dr(1,28).rotateX(-Math.PI/2),hi([.4,.145,.01],{gloss:.01,amb:2}));g.visible=!1;let _=Wc(.11,.24,1,.42);return _.position.y=.034,f.add(g,_),this.inside.add(f),{d:g,s:_,level:0}}),this.hits=[["tablet",[0,5.02,1.31],[.26,.2,.52]],["photo",[0,5.42,2.1],[.98,.1,.78]],["incense",[0,4.03,.99],[.34,.3,.36]],["bowl",[.365,3.875,.92],[.2,.2,.18]],["fish",[-.365,3.875,.92],[.2,.22,.18]],["tea",[0,3.75,.88],[.28,.12,.09]],["flower",[-.86,5.05,1.42],[.36,.3,.76]],["flower",[.86,5.05,1.42],[.36,.3,.76]],["paper",[.74,2.86,.2],[.5,.5,.45]]].map(([c,h,d])=>{let u=new jt(new li(d[0],d[2],d[1]));return u.position.copy(Xe(...h)),u.name=c,u.updateMatrixWorld(),u}),this.jossTex=hi&&cf(),this.gateLight(1),this.people=new ml(this)}gateLight(t){Ht.uPaper.value=t;for(let e of this.lamps)e.material.uniforms.uA.value=e.userData.k*t}async dress(t){let e=this.hall,n=this.w,s=!t,r=[],a=(o,l,c,h)=>r.push(l.then(d=>n.sign(o,d,c,h)));(s||t==="plaque")&&(a("plaque_out",jc(e.gate),1024,296),a("plaque_in",jc(e.plaque),1024,296)),(s||t==="couplet")&&(a("couplet_r",Qc(e.up)),a("couplet_l",Qc(e.down))),(s||t==="tablet")&&a("tablet",nf({text:e.tablet,born:e.born,died:e.died}),288,752),(s||t==="lantern")&&a("lantern",rf(e.lantern||"\u5960")),(s||t==="notice")&&(n.notice.visible=!!e.notice,e.notice&&a("notice",sf(e.notice))),(s||t==="photo")&&r.push(this.picture()),(s||t==="name")&&r.push(this.boards()),s&&a("scrolls",lf(qd)),await Promise.all(r),this.words()}async picture(){let t=this.photo?.src;if(t!==this.shotSrc){this.shotSrc=t;try{this.shot=t?await Fi(t):null}catch{this.shot=null}}this.w.sign("portrait",await af({img:this.shot,photo:this.photo,word:"\u5FF5"},this.xuan))}get name(){return(this.hall.xing+this.hall.ming).trim()}async boards(){let t=this.hall,e=this.turn=(this.turn||0)+1,n=this.name,s=[t.born&&"\u751F\u65BC"+t.born,t.died&&"\u6B7F\u65BC"+t.died].filter(Boolean),r=n?await th([n],this.board):null,a=n&&s.length?await th(s,this.board,Math.max(r.h,.46)):null;e===this.turn&&(this.plates&&(this.inside.remove(this.plates),this.plates.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(let l of[].concat(o.material))l.uniforms?.map?.value?.dispose?.(),l.dispose()}}),this.plates=null),r&&(this.plates=new ce,this.plates.add(this.hang(r,1)),a&&this.plates.add(this.hang(a,-1)),this.inside.add(this.plates)))}hang(t,e){this.shade||=eh();let n=new ce,s=hi([.055,.024,.012],{amb:1.5}),r=2.445-t.h/2,a=e*.4195,o=u=>(u.rotation.x=.02,u),l=o(new jt(new li(t.w,t.h,.014),s)),c=o(new jt(new Ge(t.w,t.h),hi([1,1,1],{map:t.map,gloss:.0016,amb:1.6})));l.position.copy(Xe(a,5.556,r)),c.position.copy(Xe(a,5.5487,r));let h=new jt(new Ge(t.w*1.3,t.h*1.1),new Ri({color:0,map:this.shade,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.62}));h.position.copy(Xe(a+e*.01,5.578,r+.012)),h.renderOrder=1;let d=new jt(new Ci(.0016,.0016,.1,5),s);return d.position.copy(Xe(a,5.566,r+t.h/2+.05)),n.add(h,l,c,d),n}words(){let t=this.hall,e=this.name;document.title=e?`${e}\uFF0E${t.gate}`:"\u8CFD\u535A\u9748\u5802";let n=$d(),s=Zd();Ae("#date").textContent=n?`${n}\u3000${s}`:s;let r=Ae("#who"),a=on(e);r.textContent=e,r.style.fontFamily=a.fam,r.style.webkitTextStroke=a.fat?".03em":"",Ae("#gate").setAttribute("aria-label",`\u63A8\u958B\u6728\u9580\uFF0C\u8D70\u9032${e||t.gate}${e?"\u7684\u9748\u5802":""}`),this.tag()}tag(){let t=Ae("#slip"),e=!this.photo&&!this.name,n=this.where==="photo"||this.where==="tablet";this.slip=this.state!=="hall"||this.busy||this.sheet||this.guest?"":n?"low":e&&this.where==="hall"?"frame":"",t.textContent=e?"\u653E\u7167\u7247\u3001\u5BEB\u540D\u5B57":this.photo?this.name?"\u63DB\u7167\u7247\u3001\u6539\u540D\u5B57":"\u5BEB\u4E0A\u540D\u5B57":"\u653E\u4E0A\u7167\u7247",t.className=this.slip,this.slip!=="frame"&&(t.style.transform="")}pin(){if(this.slip!=="frame")return;let t=(this.pinv||=new O).copy(Xe(0,5.4,1.795)).project(this.cam);Ae("#slip").style.transform=`translate(-50%,-50%) translate(${((t.x+1)/2*innerWidth).toFixed(1)}px,${((1-t.y)/2*innerHeight).toFixed(1)}px)`}async enter(){if(this.state!=="gate")return;if(this.sheet)return this.close();if(this.signFirst?.())return;if(!this.ready){this.wantIn=!0,Ae("#hint").textContent="\u6B63\u5728\u9EDE\u71C8",this.sound.start();return}this.state="entering",xn.classList.add("entering"),this.sound.start(),this.sound.night(),this.sound.knock();let t=this.w;t.hall.visible=!0,this.inside.visible=!0,this.stepIn();let e=Hr?.35:1;await this.wait(.75*e),this.sound.door(3*e),this.tween(3.2*e,r=>{t.leafL.rotation.z=1.7*r,t.leafR.rotation.z=-1.7*r},r=>vi(r)*.86+Gr(r)*.14);let n=this.lamps.filter(r=>r.userData.out);this.wait(.9*e).then(()=>{this.sound.inside(),this.go("hall",7,r=>(r<.5?2*r*r:1-(-2*r+2)**2/2)*.85+vi(r)*.15).then(()=>{t.out.visible=!1,t.leafL.visible=t.leafR.visible=!1}),this.tween(3.4*e,r=>n.forEach(a=>a.material.uniforms.uA.value=a.userData.k*(1-r)))}),await this.wait(3.5*e);for(let[r,a]of[[2,.55],[3,.55],[0,.5],[1,.5],[4,.45],[5,0]])this.lightUp(r),await this.wait(a*e);await this.wait(1.4*e),this.state="hall";let s=document.activeElement===Ae("#gate");xn.classList.add("in"),s&&Ae("#rites button").focus({preventScroll:!0}),this.sound.bowl(.55),this.sound.on&&this.wait(5).then(()=>this.sound.music(!0)),this.hail(),this.tag(),this.arrive(),this.family&&this.pose.p.z<0&&this.go("hall",2.6)}lightUp(t){this.sound.ignite(),this.tween(1.1,e=>this.on[t]=qe(e*1.25-.32*Math.sin(e*Math.PI)*(1-e),0,1))}hail(){let t=this.sets.filter(e=>e.left>.02);if(t.length){let e=Math.ceil(Math.max(...t.map(n=>n.left))*Ys/6e4);this.say(`\u4E0A\u4E00\u70B7\u9999\uFF0C\u9084\u5269${mi(e)}\u5206\u9418\u3002`)}else Ot.get("seen")||(Ot.put("seen",1),this.say("\u5DE6\u53F3\u62D6\u66F3\uFF0C\u53EF\u4EE5\u770B\u770B\u56DB\u5468\u3002",5),this.wait(7).then(()=>{!this.busy&&!this.sheet&&this.where==="hall"&&this.say("\u6728\u9B5A\u3001\u724C\u4F4D\u548C\u6848\u4E0A\u7684\u6771\u897F\uFF0C\u90FD\u53EF\u4EE5\u9EDE\u3002",5)}))}hush(){clearTimeout(this.capT),Ae("#cap").classList.remove("show")}say(t,e=4.2){let n=Ae("#cap");clearTimeout(this.capT),n.classList.remove("show"),n.offsetWidth,n.textContent=t,n.classList.add("show"),this.capT=setTimeout(()=>n.classList.remove("show"),e*1e3)}async rite(t){if(!(this.busy||this.state!=="hall")){this.busy=!0,xn.classList.add("rite"),this.tag();try{await t()}finally{this.busy=!1,xn.classList.remove("rite"),this.tag()}}}place(t){let[e,n,s]=this.E.ash,r=[[0,0],[-.048,.01],[.048,.01],[-.026,-.034],[.026,-.034],[-.024,.046],[.024,.046]][t%7];return Xe(e+r[0],n+r[1],s-.012)}makeSet(t=3){let e=new Ko([[-.0125,0,.034,.006],[0,.002,0,.016],[.0125,0,-.034,.006]],t);return this.inside.add(e.g),e}incense(){return this.rite(async()=>{let t=this.makeSet();t.set(1,0);let e=this.cam,n=new O,s=new O(0,-.6,-.66);this.held={follow:()=>{n.copy(s),e.localToWorld(n),t.g.position.copy(n),t.g.quaternion.copy(e.quaternion)}},this.go("altar",1.6),await this.tween(1.3,d=>s.y=Qn(-.6,-.335,d),Gr),this.sound.ignite(1.2),await this.tween(.9,d=>{t.set(1,d),t.smoke.material.uniforms.uA.value=d*.8});for(let d of["\u4E00\u62DC","\u518D\u62DC","\u4E09\u62DC"])this.say(d,1.3),await this.tween(Hr?.4:1.55,u=>this.bow=Math.sin(Math.PI*u)**1.4*(Hr?.25:1),u=>u);this.bow=0;let r=this.nextSlot(),a=this.place(r),o=t.g.position.clone(),l=t.g.quaternion.clone(),c=new Je;this.held=null;let h=Math.max(0,a.y+.1-o.y);await this.tween(1.25,d=>{t.g.position.lerpVectors(o,a,d),t.g.position.y+=Math.sin(Math.PI*Math.min(1,d*1.05))*(.06+h*.5),t.g.quaternion.slerpQuaternions(l,c,Math.min(1,d*1.3))},vi),t.g.position.copy(a),t.g.quaternion.copy(c),this.sound.plant(),this.sets.push({j:t,slot:r,t:Date.now(),left:1}),this.saveIncense(),this.did("incense"),await this.wait(.7),this.sound.bowl(.7),this.stir=.5,this.say("\u9999\u5DF2\u63D2\u4E0A\uFF0C\u7D04\u53EF\u71C3\u56DB\u5341\u4E94\u5206\u9418\u3002"),await this.go("hall",2.2)})}nextSlot(t=[0,1,2,3,4,5,6]){let e=new Set(this.sets.map(s=>s.slot));for(let s of t)if(!e.has(s))return s;let n=this.sets.reduce((s,r)=>s.t<r.t?s:r);return this.inside.remove(n.j.g),this.sets.splice(this.sets.indexOf(n),1),n.slot}saveIncense(){this.left("incense",this.sets.filter(t=>!t.kin).slice(-3).map(({t,slot:e})=>({t,slot:e})))}burning(){if(this.held||!this.sets.length)return;let t=Date.now();for(let e of[...this.sets]){e.left=1-(t-e.t)/Ys;let n=e.left>.01?1:0;e.j.set(Math.max(0,e.left),n);let s=e.j.smoke.material.uniforms;s.uA.value+=(n*.95-s.uA.value)*.03,s.uStir.value=this.stir,e.left<-1&&(this.inside.remove(e.j.g),this.sets.splice(this.sets.indexOf(e),1),this.saveIncense())}}flowerAt(t){let e=t>=8,n=e?t-8:t,s=n%2?1:-1,r=n>>1,a=s*(e?.088+r*.086:.046+r*.086),o=this.fgeo[t%3],l=new jt(o,[this.petal,this.green]),c=new O(s*(.18+.1*r),e?.52:.3,.9).normalize();return l.quaternion.setFromUnitVectors(new O(0,1,0),c),l.rotateY(t*2.4),l.userData.to=Xe(a,e?4.955:4.905,e?1.142:1.108),l}flower(){return this.rite(async()=>{let t=this.flowers.length;if(t>=14){this.say("\u6848\u524D\u5DF2\u6EFF\u662F\u767D\u83CA\u3002"),this.stir=.2;return}this.go("altar",1.7);let e=this.flowerAt(t),n=e.userData.to,s=e.quaternion.clone(),r=new Je().setFromEuler(new Tn(.5,.4,.15));this.inside.add(e),this.sound.rustle(.8);let a=new O;await this.tween(1.9,l=>{a.set(0,-.36,-.62),this.cam.localToWorld(a);let c=vi(qe((l-.18)/.82));e.position.lerpVectors(a,n,c),e.position.y+=Math.sin(Math.PI*c)*.16,e.quaternion.slerpQuaternions(r,s,c),e.scale.setScalar(Qn(.2,1,Math.min(1,l*5)))},l=>l),e.position.copy(n),this.sound.rustle(.5),this.flowers.push(e);let o=(this.got("flowers")||[]).slice(-13);o.push(Date.now()),this.left("flowers",o),this.did("flower"),this.say(t?`\u737B\u4E0A\u7B2C${mi(t+1)}\u679D\u767D\u83CA\u3002`:"\u737B\u4E0A\u4E00\u679D\u767D\u83CA\u3002"),await this.wait(.9),await this.go("hall",2)})}fill(t,e){let n=Qn(.0155,.0256,e);t.d.visible=e>.01,t.d.position.y=Qn(.0125,.0335,e),t.d.scale.setScalar(n),t.level=e}teaRite(){return this.rite(async()=>{await this.go("table",1.7);let t=this.tea[0].level>0;for(let e of this.tea)this.sound.pour(),await this.tween(1.05,n=>this.fill(e,t?1-Math.sin(Math.PI*n)*.8:n)),this.tween(1.6,n=>e.s.material.uniforms.uA.value=n);this.teaT=Date.now(),this.left("tea",this.teaT),this.did("tea"),this.say(t?"\u63DB\u4E0A\u4E86\u71B1\u8336\u3002":"\u71B1\u8336\u5DF2\u659F\u4E0A\u3002"),await this.wait(1.8),await this.go("hall",2)})}bowl(){this.state==="hall"&&(this.sound.start(),this.sound.bowl(1),this.stir=1,this.kin.bowl())}fish(){this.state==="hall"&&(this.sound.start(),this.sound.fish(1,.97+Math.random()*.05),this.stir=Math.max(this.stir,.18))}async toFire(t){this.fires.visible=!0,this.sound.fireOn(),this.fire=.12,await this.go("fire",2.1),this.sound.ignite(1.6),this.fire=t;for(let e=0;e<16;e++)this.sparks.add(this.br,.18,.55,1.6)}async leaveFire(){this.fire=0,await this.go("hall",2.3),this.wait(1.5).then(()=>{this.fire||(this.fires.visible=!1)})}drop(){if(this.sheets.length>9)return;let t=el(.115,.155,6,9),e=t.userData.u;e.map.value=this.jossTex,e.uBend.value=.6;let n=this.cam,s=new O((Math.random()-.5)*.1,-.42,-.75);n.localToWorld(s);let r=this.br.clone().add(new O((Math.random()-.5)*.13,.06,(Math.random()-.5)*.1));this.inside.add(t),this.sound.rustle(.55),this.sheets.push({m:t,u:e,a:s,b:r,t:0,s:Math.random()*6}),this.count=(this.count||0)+1}papers(t){for(let e of[...this.sheets]){e.t+=t;let n=qe(e.t/1.25),s=vi(n);e.m.position.lerpVectors(e.a,e.b,s),e.m.position.y+=Math.sin(Math.PI*n)*.42,e.m.position.x+=Math.sin(e.t*5+e.s)*.05*(1-n),e.m.rotation.set(-.9*s+Math.sin(e.t*6+e.s)*.45*(1-n),Math.sin(e.t*3.3+e.s)*.9*(1-n*.6),e.s*.3+e.t*.6*(1-n));let r=qe((e.t-.95)/1.9);e.u.uB.value=-.2+r*1.45,r>0&&r<.9&&(this.flare=1,Math.random()<.5&&this.sparks.add(e.m.position,.1,.62,1.7)),r>=1&&(this.inside.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose(),this.sheets.splice(this.sheets.indexOf(e),1))}if(this.fire&&!this.letterUp){let e=this.sheets.filter(n=>n.t>1).length;this.fire=Qn(this.fire,.48+Math.min(.75,e*.2),Math.min(1,t*2.2))}}paper(){return this.rite(async()=>{this.count=0,await this.toFire(.5),xn.classList.add("feeding"),this.say("\u9EDE\u4E00\u4E0B\uFF0C\u6DFB\u4E00\u5F35\u3002",5),this.drop(),this.feeding=!0,await new Promise(t=>this.stopFeeding=t),this.feeding=!1,xn.classList.remove("feeding"),await this.wait(.5),this.say(`\u5316\u4E86${mi(this.count)}\u5F35\u3002`),this.count&&this.did("paper",this.count),await this.leaveFire()})}burn(t){return this.rite(async()=>{let e=await of(t),n=.4,s=n*1088/768,r=el(n,s,22,32),a=r.userData.u;a.map.value=e.map,this.letterUp=!0;let o=this.cam,l=new O,c=new Je;this.inside.add(r),r.position.set(0,-9,0),await this.go("hall",.6);let h={y:-1.1};this.held={follow:()=>{l.set(0,h.y,-.92),o.localToWorld(l),r.position.copy(l),r.quaternion.copy(o.quaternion)}},this.sound.rustle(),this.tween(.9,x=>Qo.value=1-.92*x),await this.tween(1.1,x=>h.y=Qn(-1.1,.02,x),Gr),await this.wait(1),await this.toFire(.55),await this.wait(.3),this.held=null;let d=r.position.clone(),u=this.br.clone().add(new O(-.015,s*.5+.02,.05));c.copy(r.quaternion);let f=new Tn(-.2,Math.atan2(this.poses().fire.p.x-this.br.x,this.poses().fire.p.z-this.br.z),.03,"YXZ"),g=new Je().setFromEuler(f);this.sound.rustle(.7),this.tween(2,x=>Qo.value=.08+.92*x),await this.tween(2,x=>{r.position.lerpVectors(d,u,x),r.quaternion.slerpQuaternions(c,g,x)},vi),this.rise.u.map.value=e.glyphs,this.rise.u.uSz.value=e.size*n*1.25;let _=s/n,p=Math.max(1,Math.ceil(e.at.length/170)),m=e.at.filter((x,S)=>S%p===0).map(x=>({...x,f:zd(x.u,x.v,a.uS.value,_)})).sort((x,S)=>x.f-S.f);this.sound.ignite(1.4),this.fire=.95;let M=this.pose.t.clone(),A=this.poses().fire,w=0,R=new O,b=qe(6+m.length*.035,6,10.5);this.tween(b*.55+3,x=>{this.pose.t.y=Qn(M.y,M.y+(innerWidth<innerHeight?.52:.4),x),this.pose.p.y=Qn(A.p.y,A.p.y-.1,x)},vi,"cam"),await this.tween(b,x=>{for(a.uB.value=Qn(-.16,1.16,x),r.position.y=u.y-.3*x;w<m.length&&m[w].f<a.uB.value+.05;){let S=m[w++];R.set((S.u-.5)*n,(S.v-.5)*s,.012),r.localToWorld(R),this.rise.add(R,[S.u-e.size*.62,S.v-e.sizeV*.62,e.size*1.24,e.sizeV*1.24])}Math.random()<.55&&(R.set((Math.random()-.5)*n,(qe(a.uB.value+.02)-.5)*s,0),r.localToWorld(R),this.sparks.add(R,.1,.5,2)),this.fire=.95+.28*Math.sin(Math.PI*x)},x=>x),this.inside.remove(r),r.geometry.dispose(),r.material.dispose(),e.map.dispose(),this.fire=.45,await this.wait(2.4),this.fire=.2,this.say("\u4FE1\u5DF2\u5BC4\u51FA\u3002"),await this.wait(1.4),this.letterUp=!1,await this.leaveFire(),e.glyphs.dispose(),this.rise.u.map.value=Ui,this.sound.bowl(.45)})}restore(){let t=Date.now();for(let{t:s,slot:r}of(this.got("incense")||[]).slice(-3))if(t-s<Ys*2&&s<=t){let a=this.makeSet();a.g.position.copy(this.place(r)),this.sets.push({j:a,slot:r,t:s,left:1-(t-s)/Ys})}let e=(this.got("flowers")||[]).filter(s=>t-s<jf).slice(-14);this.left("flowers",e),e.forEach((s,r)=>{let a=this.flowerAt(r);a.position.copy(a.userData.to),this.inside.add(a),this.flowers.push(a)});let n=this.got("tea");n&&t-n<864e5&&this.tea.forEach(s=>{this.fill(s,1),s.s.material.uniforms.uA.value=qe(1-(t-n)/9e5)})}offered(t){if(!this.kin?.room||!this.E)return;let e=Date.now();for(let n of this.kin.pages()){if(n.me)continue;for(let r of n.i){let a=n.id+"i"+r,o=r*1e3;this.laid.has(a)||e-o>Ys||(this.laid.add(a),this.stand(o,t))}for(let r of n.w){let a=n.id+"w"+r;this.laid.has(a)||e-r*1e3>jf||(this.laid.add(a),this.flowers.length<14&&this.lay(t))}let s=n.t*1e3;s>(this.teaT||0)&&e-s<864e5&&(this.teaT=s,this.tea.forEach((r,a)=>{let o=r.s.material.uniforms.uA;t?this.wait(1.2+a*.4).then(()=>this.tween(1.4,l=>{this.fill(r,l),o.value=l})):(this.fill(r,1),o.value=qe(1-(e-s)/9e5))}))}}async stand(t,e){let n=this.makeSet(1),s=this.nextSlot([3,4,5,6,1,2,0]),r=this.place(s);n.g.position.copy(r),n.set(1,0),this.sets.push({j:n,slot:s,t,left:1-(Date.now()-t)/Ys,kin:!0}),e&&(n.g.visible=!1,await this.wait(2.2),n.g.visible=!0,this.sound.plant(),this.stir=Math.max(this.stir,.3),await this.tween(1,a=>{n.g.position.y=r.y+.1*(1-a),n.g.scale.setScalar(.7+.3*a)},Gr),this.sound.bowl(.28))}async lay(t){let e=this.flowerAt(this.flowers.length),n=e.userData.to;e.position.copy(n),this.flowers.push(e),this.inside.add(e),t&&(e.visible=!1,await this.wait(1.3),e.visible=!0,this.sound.rustle(.4),await this.tween(1.1,s=>{e.position.y=n.y+.12*(1-s),e.scale.setScalar(.5+.5*s)},Gr))}async flareUp(t=1){if(!this.fire){this.fires.visible=!0,this.sound.fireOn(),this.fire=.5;for(let e=0;e<Math.min(24,6+t);e++)this.wait(e*.22).then(()=>{for(let n=0;n<3;n++)this.sparks.add(this.br,.16,.5,1.6)});await this.wait(Math.min(9,4+t*.3)),!(this.where==="fire"||this.busy)&&(this.fire=0,this.wait(1.6).then(()=>{this.fire||(this.fires.visible=!1)}))}}act(t){({incense:()=>this.incense(),flower:()=>this.flower(),tea:()=>this.teaRite(),paper:()=>this.paper(),letter:()=>!this.busy&&this.state==="hall"&&this.open("letter"),bowl:()=>this.bowl(),fish:()=>this.fish(),tablet:()=>this.near("tablet"),photo:()=>this.photo||this.name||this.guest?this.near("photo"):this.edit()})[t]?.()}edit(){this.busy||this.state!=="hall"||(this.sound.start(),this.arrange?.("face"))}near(t){this.busy||this.state!=="hall"||(this.hush(),this.go(this.where===t?"hall":t,1.6))}bind(){let t=Ae("#c");Ae("#gate").addEventListener("click",()=>this.enter());for(let u of document.querySelectorAll("[data-act]"))u.addEventListener("click",()=>{this.sound.start(),this.act(u.dataset.act)});Ae("#slip").addEventListener("click",()=>this.edit()),Ae("#done").addEventListener("click",()=>this.stopFeeding?.());let e=Ae("#mute"),n=()=>{e.setAttribute("aria-pressed",String(!this.sound.on)),e.setAttribute("aria-label",this.sound.on?"\u95DC\u9589\u8072\u97F3":"\u958B\u555F\u8072\u97F3")};n(),e.addEventListener("click",()=>{this.sound.start(),this.sound.set(!this.sound.on),Ot.put("mute",!this.sound.on),this.sound.music(this.sound.on&&this.state==="hall"),n()});let s=new Map,r,a,o,l=0;t.addEventListener("pointerdown",u=>{t.setPointerCapture(u.pointerId),s.set(u.pointerId,u),r=u.clientX,a=u.clientY,o=0,this.dragging=!0}),t.addEventListener("pointermove",u=>{let f=s.get(u.pointerId);if(!f||this.state!=="hall")return;let g=this.look;if(s.size===2){s.set(u.pointerId,u);let[m,M]=[...s.values()],A=Math.hypot(m.clientX-M.clientX,m.clientY-M.clientY);l&&(g.tz=qe(g.tz+(A-l)/innerHeight*1.1,-.12,.42)),l=A,o=99;return}let _=u.clientX-f.clientX,p=u.clientY-f.clientY;if(o=Math.max(o,Math.hypot(u.clientX-r,u.clientY-a)),!this.busy){let m=this.where==="hall"?1:.6;g.ty=qe(g.ty-_/innerHeight*.9,-.42*m,.42*m),g.tp=qe(g.tp-p/innerHeight*.55,-.16,.13)}s.set(u.pointerId,u)});let c=u=>{s.delete(u.pointerId)&&(l=0,this.dragging=s.size>0,u.type==="pointerup"&&o<9&&this.tap(u.clientX,u.clientY))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",u=>{this.state==="hall"&&(u.preventDefault(),this.look.tz=qe(this.look.tz-u.deltaY*6e-4,-.12,.42))},{passive:!1}),document.addEventListener("visibilitychange",()=>{let u=this.sound.ctx;u&&(document.hidden?u.suspend():u.resume()),document.hidden||(this.clock=performance.now(),this.words())}),setInterval(()=>this.words(),6e4);let h=window.visualViewport,d=document.documentElement;if(h){let u=()=>{let f=Math.max(0,innerHeight-h.height-h.offsetTop);d.style.setProperty("--kb",(f>60?f:0)+"px"),d.style.setProperty("--vh",h.height+"px")};u(),h.addEventListener("resize",u),h.addEventListener("scroll",u)}addEventListener("keydown",u=>{u.key==="Escape"&&(this.sheet?this.close():this.feeding?this.stopFeeding():this.where&&this.where!=="hall"&&!this.busy&&this.go("hall",1.4))}),addEventListener("hashchange",()=>location.reload())}tap(t,e){if(this.sheet)return this.close();if(this.feeding)return this.drop();if(this.busy||this.state!=="hall")return;let n=new mr;n.setFromCamera(new Vt(t/innerWidth*2-1,1-e/innerHeight*2),this.cam);let s=n.intersectObjects(this.hits,!1)[0],r=this.people.hit(n.ray);if(this.where!=="hall")return this.go("hall",1.5);if(r)return this.about(r);s&&this.act(s.object.name)}open(t){this.sheet&&this.close(!0),this.sheet=t,xn.classList.add("sheeted");let e=Ae("#"+t);e.hidden=!1,e.offsetWidth,e.classList.add("up");let n=innerWidth>=760;this.tshift=n?0:t==="arrange"?.325:t==="kin"?this.family?.5:.36:.2,this.tside=n?234/innerWidth:0,this.tag()}aim(t){if(this.sheet!=="arrange")return;let e=t==="face"?"face":innerWidth>=760?"hall":"lay";this.where!==e&&this.go(e,1)}close(t){let e=this.sheet;if(!e)return;this.sheet=null;let n=Ae("#"+e);n.classList.remove("up"),setTimeout(()=>{this.sheet!==e&&(n.hidden=!0)},420),t||(xn.classList.remove("sheeted"),this.tshift=this.tside=0,document.activeElement?.blur?.(),this.where!=="hall"&&this.state==="hall"&&this.go("hall",1.2),this.tag(),this.onclose?.(e))}},tp=new Eh;window.linton=tp;tp.boot().catch(i=>{console.error(i),xn.classList.add("flat"),Ae("#hint").textContent="\u756B\u9762\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406\u4E00\u6B21\u3002"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/secp256k1/index.js:
  (*! noble-secp256k1 - MIT License (c) 2019 Paul Miller (paulmillr.com) *)
*/
