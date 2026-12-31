var sh=0,ll=1,rh=2;var qs=1,ah=2,fs=3,hn=0,Xe=1,Ne=2,Fi=0,ps=1,bn=2,cl=3,hl=4,xa=5;var Oi=100,oh=101,lh=102,ch=103,hh=104,uh=200,va=201,dh=202,fh=203,ul=204,Ys=205,ph=206,mh=207,gh=208,_h=209,xh=210,vh=211,yh=212,Mh=213,Sh=214,Gr=0,Vr=1,Hr=2,ns=3,Wr=4,Xr=5,qr=6,Yr=7,dl=0,bh=1,wh=2,On=0,fl=1,pl=2,ml=3,gl=4,_l=5,$s=6,xl=7;var vl=300,Qn=301,mi=302,Zs=303,Js=304,li=1e3,Ln=1001,$r=1002,de=1003,ya=1004;var yl=1005;var Le=1006,Eh=1007;var wn=1008;var tn=1009,Ml=1010,Sl=1011,ms=1012,Ma=1013,En=1014,un=1015,Tn=1016,Sa=1017,ba=1018,Bi=1020,bl=35902,wl=35899,El=1021,Tl=1022,An=1023,Nn=1026,Bn=1027,Al=1028,wa=1029,gi=1030,Ea=1031;var Ta=1033,Ks=33776,Qs=33777,js=33778,tr=33779,Aa=35840,Ra=35841,Ca=35842,Ia=35843,Pa=36196,La=37492,Da=37496,Na=37488,Ua=37489,er=37490,Fa=37491,Oa=37808,Ba=37809,za=37810,ka=37811,Ga=37812,Va=37813,Ha=37814,Wa=37815,Xa=37816,qa=37817,Ya=37818,$a=37819,Za=37820,Ja=37821,Ka=36492,Qa=36494,ja=36495,to=36283,eo=36284,nr=36285,no=36286;var Es=2300,Zr=2301,zr=2302,tl=2303,el=2400,nl=2401,il=2402;var Th=3200;var Rl=0,Ah=1,en="",Ee="srgb",Un="srgb-linear",Ts="linear",te="srgb";var kr=7680;var Rh=519,Ch=512,Ih=513,Ph=514,Cl=515,Lh=516,Dh=517,Il=518,Pl=519,Ll=35044;var Dl="300 es",cn=2e3,As=2001;function md(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var gd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(gd.Float16Array=Float16Array);function _d(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nh(){let i=Rs("canvas");return i.style.display="block",i}var Cc={},is=null;function Cs(...i){let t="THREE."+i.shift();is?is("log",t,...i):console.log(t,...i)}function Uh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ut(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function It(...i){i=Uh(i);let t="THREE."+i.shift();if(is)is("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Dn(...i){let t=i.join(" ");t in Cc||(Cc[t]=!0,Ut(...i))}function Fh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Oh={[Gr]:Gr,[Hr]:qr,[Wr]:Wr,[ns]:Xr,[Vr]:Vr,[qr]:Hr,[Yr]:Yr,[Xr]:ns},Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Po=Math.PI/180,Jr=180/Math.PI;function zi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function Lo(i,t,e){return(1-e)*i+e*t}function io(i){return Math.pow(2,Math.floor(Math.log2(i)))}function so(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Bh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=so(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zh(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=so(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bl=class Bl{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Bl.prototype.isVector2=!0;var Bt=Bl,We=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],d=n[s+3],h=r[a+0],f=r[a+1],_=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==f||u!==_){let g=l*h+c*f+u*_+d*x;g<0&&(h=-h,f=-f,_=-_,x=-x,g=-g);let m=1-o;if(g<.9995){let S=Math.acos(g),T=Math.sin(S);m=Math.sin(m*S)/T,o=Math.sin(o*S)/T,l=l*m+h*o,c=c*m+f*o,u=u*m+_*o,d=d*m+x*o}else{l=l*m+h*o,c=c*m+f*o,u=u*m+_*o,d=d*m+x*o;let S=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=S,c*=S,u*=S,d*=S}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],d=r[a],h=r[a+1],f=r[a+2],_=r[a+3];return t[e]=o*_+u*d+l*f-c*h,t[e+1]=l*_+u*h+c*d-o*f,t[e+2]=c*_+u*f+o*h-l*d,t[e+3]=u*_-o*d-l*h-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),d=o(r/2),h=l(n/2),f=l(s/2),_=l(r/2);switch(a){case"XYZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"YXZ":this._x=h*u*d+c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"ZXY":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d-h*f*_;break;case"ZYX":this._x=h*u*d-c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d+h*f*_;break;case"YZX":this._x=h*u*d+c*f*_,this._y=c*f*d+h*u*_,this._z=c*u*_-h*f*d,this._w=c*u*d-h*f*_;break;case"XZY":this._x=h*u*d-c*f*_,this._y=c*f*d-h*u*_,this._z=c*u*_+h*f*d,this._w=c*u*d+h*f*_;break;default:Ut("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>d){let f=2*Math.sqrt(1+n-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-n-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+d-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},zl=class zl{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ic.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*u,this.y=n+l*u+o*c-r*d,this.z=s+l*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Do.copy(this).projectOnVector(t),this.sub(Do)}reflect(t){return this.sub(Do.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};zl.prototype.isVector3=!0;var U=zl,Do=new U,Ic=new We,kl=class kl{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],d=n[7],h=n[2],f=n[5],_=n[8],x=s[0],g=s[3],m=s[6],S=s[1],T=s[4],b=s[7],A=s[2],w=s[5],p=s[8];return r[0]=a*x+o*S+l*A,r[3]=a*g+o*T+l*w,r[6]=a*m+o*b+l*p,r[1]=c*x+u*S+d*A,r[4]=c*g+u*T+d*w,r[7]=c*m+u*b+d*p,r[2]=h*x+f*S+_*A,r[5]=h*g+f*T+_*w,r[8]=h*m+f*b+_*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=u*a-o*c,h=o*l-u*r,f=c*r-a*l,_=e*d+n*h+s*f;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*c-u*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(u*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=f*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(No.makeScale(t,e)),this}rotate(t){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(No.makeRotation(-t)),this}translate(t,e){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};kl.prototype.isMatrix3=!0;var Ft=kl,No=new Ft,Pc=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function vd(){let i={enabled:!0,workingColorSpace:Un,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===te&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===te&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===en?Ts:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Un]:{primaries:t,whitePoint:n,transfer:Ts,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ee},outputColorSpaceConfig:{drawingBufferColorSpace:Ee}},[Ee]:{primaries:t,whitePoint:n,transfer:te,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ee}}}),i}var $t=vd();function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vi,Kr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vi===void 0&&(Vi=Rs("canvas")),Vi.width=t.width,Vi.height=t.height;let s=Vi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return Ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},yd=0,ss=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=zi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uo(s[a].image)):r.push(Uo(s[a]))}else r=Uo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ut("Texture: Unable to serialize Texture."),{})}var Md=0,Fo=new U,De=class i extends Fn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=Le,a=wn,o=An,l=tn,c=i.DEFAULT_ANISOTROPY,u=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=zi(),this.name="",this.source=new ss(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fo).x}get height(){return this.source.getSize(Fo).y}get depth(){return this.source.getSize(Fo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ut(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==vl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case li:t.x=t.x-Math.floor(t.x);break;case Ln:t.x=t.x<0?0:1;break;case $r:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case li:t.y=t.y-Math.floor(t.y);break;case Ln:t.y=t.y<0?0:1;break;case $r:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=vl;De.DEFAULT_ANISOTROPY=1;var Gl=class Gl{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qt(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],_=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-x)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+x)<.1&&Math.abs(_+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,b=(f+1)/2,A=(m+1)/2,w=(u+h)/4,p=(d+x)/4,M=(_+g)/4;return T>b&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=p/n):b>A?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=w/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=p/r,s=M/r),this.set(n,s,r,e),this}let S=Math.sqrt((g-_)*(g-_)+(d-x)*(d-x)+(h-u)*(h-u));return Math.abs(S)<.001&&(S=1),this.x=(g-_)/S,this.y=(d-x)/S,this.z=(h-u)/S,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gl.prototype.isVector4=!0;var ee=Gl,Qr=class extends Fn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Le,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new De({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Le,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ss(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qe=class extends Qr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Is=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=de,this.minFilter=de,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var jr=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=de,this.minFilter=de,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var _a=class _a{constructor(t,e,n,s,r,a,o,l,c,u,d,h,f,_,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,d,h,f,_,x,g)}set(t,e,n,s,r,a,o,l,c,u,d,h,f,_,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=u,m[10]=d,m[14]=h,m[3]=f,m[7]=_,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _a().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Hi.setFromMatrixColumn(t,0).length(),r=1/Hi.setFromMatrixColumn(t,1).length(),a=1/Hi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,f=a*d,_=o*u,x=o*d;e[0]=l*u,e[4]=-l*d,e[8]=c,e[1]=f+_*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=_+f*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*u,f=l*d,_=c*u,x=c*d;e[0]=h+x*o,e[4]=_*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=f*o-_,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*u,f=l*d,_=c*u,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=_+f*o,e[1]=f+_*o,e[5]=a*u,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*u,f=a*d,_=o*u,x=o*d;e[0]=l*u,e[4]=_*c-f,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=f*c-_,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*u,e[4]=x-h*d,e[8]=_*d+f,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*d+_,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,f=a*c,_=o*l,x=o*c;e[0]=l*u,e[4]=-d,e[8]=c*u,e[1]=h*d+x,e[5]=a*u,e[9]=f*d-_,e[2]=_*d-f,e[6]=o*u,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Sd,t,bd)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),si.crossVectors(n,Je),si.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),si.crossVectors(n,Je)),si.normalize(),dr.crossVectors(Je,si),s[0]=si.x,s[4]=dr.x,s[8]=Je.x,s[1]=si.y,s[5]=dr.y,s[9]=Je.y,s[2]=si.z,s[6]=dr.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],d=n[5],h=n[9],f=n[13],_=n[2],x=n[6],g=n[10],m=n[14],S=n[3],T=n[7],b=n[11],A=n[15],w=s[0],p=s[4],M=s[8],I=s[12],R=s[1],N=s[5],O=s[9],P=s[13],F=s[2],V=s[6],J=s[10],H=s[14],Q=s[3],X=s[7],j=s[11],ot=s[15];return r[0]=a*w+o*R+l*F+c*Q,r[4]=a*p+o*N+l*V+c*X,r[8]=a*M+o*O+l*J+c*j,r[12]=a*I+o*P+l*H+c*ot,r[1]=u*w+d*R+h*F+f*Q,r[5]=u*p+d*N+h*V+f*X,r[9]=u*M+d*O+h*J+f*j,r[13]=u*I+d*P+h*H+f*ot,r[2]=_*w+x*R+g*F+m*Q,r[6]=_*p+x*N+g*V+m*X,r[10]=_*M+x*O+g*J+m*j,r[14]=_*I+x*P+g*H+m*ot,r[3]=S*w+T*R+b*F+A*Q,r[7]=S*p+T*N+b*V+A*X,r[11]=S*M+T*O+b*J+A*j,r[15]=S*I+T*P+b*H+A*ot,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],d=t[6],h=t[10],f=t[14],_=t[3],x=t[7],g=t[11],m=t[15],S=l*f-c*h,T=o*f-c*d,b=o*h-l*d,A=a*f-c*u,w=a*h-l*u,p=a*d-o*u;return e*(x*S-g*T+m*b)-n*(_*S-g*A+m*w)+s*(_*T-x*A+m*p)-r*(_*b-x*w+g*p)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],d=t[9],h=t[10],f=t[11],_=t[12],x=t[13],g=t[14],m=t[15],S=e*o-n*a,T=e*l-s*a,b=e*c-r*a,A=n*l-s*o,w=n*c-r*o,p=s*c-r*l,M=u*x-d*_,I=u*g-h*_,R=u*m-f*_,N=d*g-h*x,O=d*m-f*x,P=h*m-f*g,F=S*P-T*O+b*N+A*R-w*I+p*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return t[0]=(o*P-l*O+c*N)*V,t[1]=(s*O-n*P-r*N)*V,t[2]=(x*p-g*w+m*A)*V,t[3]=(h*w-d*p-f*A)*V,t[4]=(l*R-a*P-c*I)*V,t[5]=(e*P-s*R+r*I)*V,t[6]=(g*b-_*p-m*T)*V,t[7]=(u*p-h*b+f*T)*V,t[8]=(a*O-o*R+c*M)*V,t[9]=(n*R-e*O-r*M)*V,t[10]=(_*w-x*b+m*S)*V,t[11]=(d*b-u*w-f*S)*V,t[12]=(o*I-a*N-l*M)*V,t[13]=(e*N-n*I+s*M)*V,t[14]=(x*T-_*A-g*S)*V,t[15]=(u*A-d*T+h*S)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,d=o+o,h=r*c,f=r*u,_=r*d,x=a*u,g=a*d,m=o*d,S=l*c,T=l*u,b=l*d,A=n.x,w=n.y,p=n.z;return s[0]=(1-(x+m))*A,s[1]=(f+b)*A,s[2]=(_-T)*A,s[3]=0,s[4]=(f-b)*w,s[5]=(1-(h+m))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(_+T)*p,s[9]=(g-S)*p,s[10]=(1-(h+x))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Hi.set(s[0],s[1],s[2]).length(),o=Hi.set(s[4],s[5],s[6]).length(),l=Hi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),gn.copy(this);let c=1/a,u=1/o,d=1/l;return gn.elements[0]*=c,gn.elements[1]*=c,gn.elements[2]*=c,gn.elements[4]*=u,gn.elements[5]*=u,gn.elements[6]*=u,gn.elements[8]*=d,gn.elements[9]*=d,gn.elements[10]*=d,e.setFromRotationMatrix(gn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,u=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),f=(n+s)/(n-s),_,x;if(l)_=r/(a-r),x=a*r/(a-r);else if(o===cn)_=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===As)_=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=cn,l=!1){let c=this.elements,u=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),f=-(n+s)/(n-s),_,x;if(l)_=1/(a-r),x=a/(a-r);else if(o===cn)_=-2/(a-r),x=-(a+r)/(a-r);else if(o===As)_=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=_,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};_a.prototype.isMatrix4=!0;var ue=_a,Hi=new U,gn=new ue,Sd=new U(0,0,0),bd=new U(1,1,1),si=new U,dr=new U,Je=new U,Dc=new ue,Nc=new We,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],d=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var rs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wd=0,Uc=new U,Wi=new We,Wn=new ue,fr=new U,Ms=new U,Ed=new U,Td=new We,Fc=new U(1,0,0),Oc=new U(0,1,0),Bc=new U(0,0,1),zc={type:"added"},Ad={type:"removed"},Xi={type:"childadded",child:null},Oo={type:"childremoved",child:null},Bo=!0,zo=!0,Sn=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Mn,n=new We,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Ft}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Bo,this.matrixWorldAutoUpdate=zo,this.matrixWorldNeedsUpdate=!1,this.layers=new rs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fr.copy(t):fr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ms,fr,this.up):Wn.lookAt(fr,Ms,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ad),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zc),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,t,Ed),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ms,Td,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),f=a(t.animations),_=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),_.length>0&&(n.nodes=_)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Bo=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),zo=t}};Sn.DEFAULT_UP=new U(0,1,0);var ge=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Rd={type:"move"},as=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,_=.005;c.inputState.pinching&&h>f+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=f-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Rd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},Ri={h:0,s:0,l:0};function ko(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ee){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,$t.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=$t.workingColorSpace){return this.r=t,this.g=e,this.b=n,$t.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=$t.workingColorSpace){if(t=xd(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ko(a,r,t+1/3),this.g=ko(a,r,t),this.b=ko(a,r,t-1/3)}return $t.colorSpaceToWorking(this,s),this}setStyle(t,e=Ee){function n(r){r!==void 0&&parseFloat(r)<1&&Ut("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ut("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ut("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ee){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ut("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=es(t.r),this.g=es(t.g),this.b=es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ee){return $t.workingToColorSpace(Be.copy(this),t),Math.round(qt(Be.r*255,0,255))*65536+Math.round(qt(Be.g*255,0,255))*256+Math.round(qt(Be.b*255,0,255))}getHexString(t=Ee){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=$t.workingColorSpace){$t.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=$t.workingColorSpace){return $t.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ee){$t.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ee?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_n),this.setHSL(_n.h+t,_n.s+e,_n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_n),t.getHSL(Ri),_n.s===0&&(_n.h=Ri.h),Ri.s===0&&(Ri.h=_n.h);let n=Lo(_n.h,Ri.h,e),s=Lo(_n.s,Ri.s,e),r=Lo(_n.l,Ri.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Wt;Wt.NAMES=kh;var Ps=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xn=new U,Xn=new U,Go=new U,qn=new U,qi=new U,Yi=new U,kc=new U,Vo=new U,Ho=new U,Wo=new U,Xo=new ee,qo=new ee,Yo=new ee,Ls=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xn.subVectors(t,e),s.cross(xn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xn.subVectors(s,e),Xn.subVectors(n,e),Go.subVectors(t,e);let a=xn.dot(xn),o=xn.dot(Xn),l=xn.dot(Go),c=Xn.dot(Xn),u=Xn.dot(Go),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,f=(c*l-o*u)*h,_=(a*u-o*l)*h;return r.set(1-f-_,_,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Xo.setScalar(0),qo.setScalar(0),Yo.setScalar(0),Xo.fromBufferAttribute(t,e),qo.fromBufferAttribute(t,n),Yo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xo,r.x),a.addScaledVector(qo,r.y),a.addScaledVector(Yo,r.z),a}static isFrontFacing(t,e,n,s){return xn.subVectors(n,e),Xn.subVectors(t,e),xn.cross(Xn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),xn.cross(Xn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),Vo.subVectors(t,n);let l=qi.dot(Vo),c=Yi.dot(Vo);if(l<=0&&c<=0)return e.copy(n);Ho.subVectors(t,s);let u=qi.dot(Ho),d=Yi.dot(Ho);if(u>=0&&d<=u)return e.copy(s);let h=l*d-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(qi,a);Wo.subVectors(t,r);let f=qi.dot(Wo),_=Yi.dot(Wo);if(_>=0&&f<=_)return e.copy(r);let x=f*c-l*_;if(x<=0&&c>=0&&_<=0)return o=c/(c-_),e.copy(n).addScaledVector(Yi,o);let g=u*_-f*d;if(g<=0&&d-u>=0&&f-_>=0)return kc.subVectors(r,s),o=(d-u)/(d-u+(f-_)),e.copy(s).addScaledVector(kc,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ci=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,vn):vn.fromBufferAttribute(r,a),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pr.copy(n.boundingBox)),pr.applyMatrix4(t.matrixWorld),this.union(pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Ss),mr.subVectors(this.max,Ss),$i.subVectors(t.a,Ss),Zi.subVectors(t.b,Ss),Ji.subVectors(t.c,Ss),!$o(Cd,$i,Zi,Ji,mr)))return!1;ri.subVectors(Zi,$i),ai.subVectors(Ji,Zi),Ci.subVectors($i,Ji);let e=[0,-ri.z,ri.y,0,-ai.z,ai.y,0,-Ci.z,Ci.y,ri.z,0,-ri.x,ai.z,0,-ai.x,Ci.z,0,-Ci.x,-ri.y,ri.x,0,-ai.y,ai.x,0,-Ci.y,Ci.x,0];return $o(e,$i,Zi,Ji,mr)?(gr.crossVectors(ri,ai),e=[gr.x,gr.y,gr.z],$o(e,$i,Zi,Ji,mr)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Yn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Yn=[new U,new U,new U,new U,new U,new U,new U,new U],vn=new U,pr=new ci,$i=new U,Zi=new U,Ji=new U,ri=new U,ai=new U,Ci=new U,Ss=new U,mr=new U,gr=new U,Ii=new U,Cd=[1,0,0,0,1,0,0,0,1];function $o(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ii.fromArray(i,r);let o=s.x*Math.abs(Ii.x)+s.y*Math.abs(Ii.y)+s.z*Math.abs(Ii.z),l=t.dot(Ii),c=e.dot(Ii),u=n.dot(Ii);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Me=new U,_r=new Bt,Id=0,_e=class extends Fn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Id++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=un,this.version=0,this._normalizationScale=t!==void 0?so(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zh(t,this.array)}};var Ds=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var xe=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Pd=new ci,bs=new U,Zo=new U,Di=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Pd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;bs.subVectors(t,this.center);let e=bs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(bs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(bs.copy(t.center).add(Zo)),this.expandByPoint(bs.copy(t.center).sub(Zo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ld=0,ln=new ue,Jo=new Sn,Ki=new U,Ke=new ci,ws=new ci,In=new U,xr=new U,vr=new U,Ce=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(md(t)?Ns:Ds)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ft().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ln.makeRotationFromQuaternion(t),this.applyMatrix4(ln),this}rotateX(t){return ln.makeRotationX(t),this.applyMatrix4(ln),this}rotateY(t){return ln.makeRotationY(t),this.applyMatrix4(ln),this}rotateZ(t){return ln.makeRotationZ(t),this.applyMatrix4(ln),this}translate(t,e,n){return ln.makeTranslation(t,e,n),this.applyMatrix4(ln),this}scale(t,e,n){return ln.makeScale(t,e,n),this.applyMatrix4(ln),this}lookAt(t){return Jo.lookAt(t),Jo.updateMatrix(),this.applyMatrix4(Jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ci);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,Ke.min),vr.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(xr),this.boundingBox.expandByPoint(vr)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(xr.addVectors(Ke.min,ws.min),vr.addVectors(Ke.max,ws.max),Ke.expandByPoint(xr),Ke.expandByPoint(vr)):(Ke.expandByPoint(ws.min),Ke.expandByPoint(ws.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)In.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(In));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)In.fromBufferAttribute(o,c),l&&(Ki.fromBufferAttribute(t,c),In.add(Ki)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new _e(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new U,l[I]=new U;let u=new U,d=new U,h=new U,f=new Bt,_=new Bt,x=new Bt,g=new U,m=new U;function S(I,R,N){c[I]=c[R]=c[N]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,N),f.fromBufferAttribute(r,I),_.fromBufferAttribute(r,R),x.fromBufferAttribute(r,N),d.sub(u),h.sub(u),_.sub(f),x.sub(f);let O=1/(_.x*x.y-x.x*_.y);isFinite(O)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-_.y).multiplyScalar(O),m.copy(h).multiplyScalar(_.x).addScaledVector(d,-x.x).multiplyScalar(O),o[I].add(g),o[R].add(g),o[N].add(g),l[I].add(m),l[R].add(m),l[N].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,R=T.length;I<R;++I){let N=T[I],O=N.start,P=N.count;for(let F=O,V=Math.min(t.count,O+P);F<V;F+=3)S(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let b=new U,A=new U,w=new U,p=new U;function M(I){w.fromBufferAttribute(s,I),p.copy(w);let R=o[I];b.copy(R),b.sub(w.multiplyScalar(w.dot(R))).normalize(),b.lengthSq()===0&&(Math.abs(p.x)<.9?b.set(1,0,0):b.set(0,1,0),b.crossVectors(p,b).normalize()),A.crossVectors(p,R);let O=A.dot(l[I])<0?-1:1;a.setXYZW(I,b.x,b.y,b.z,O)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,u=new U,d=new U;if(t)for(let h=0,f=t.count;h<f;h+=3){let _=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(n,_),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(u),l.add(u),c.add(u),n.setXYZ(_,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)In.fromBufferAttribute(t,e),In.normalize(),t.setXYZ(e,In.x,In.y,In.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u),f=0,_=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*u;for(let m=0;m<u;m++)h[_++]=c[f++]}return new _e(h,u,d)}if(this.index===null)return Ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let h=c[u],f=t(h,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){let f=c[d];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Us=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ve=new U,Fs=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?so(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyMatrix4(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.applyNormalMatrix(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ve.fromBufferAttribute(this,e),Ve.transformDirection(t),this.setXYZ(e,Ve.x,Ve.y,Ve.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Cs("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Cs("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Bh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zh(t,this.data.array)}},Ko=new U,Dd=new U,Nd=new Ft,yn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ko.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ko),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Nd.getNormalMatrix(t),s=this.coplanarPoint(Ko).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Ud=0,hi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ud++}),this.uuid=zi(),this.name="",this.type="Material",this.blending=ps,this.side=hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=Ys,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=kr,this.stencilZFail=kr,this.stencilZPass=kr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ut(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ut(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new yn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var $n=new U,Qo=new U,yr=new U,Mr=new U,os=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$n)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$n.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($n.copy(this.origin).addScaledVector(this.direction,e),$n.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Qo.copy(t).add(e).multiplyScalar(.5),yr.copy(e).sub(t).normalize(),Mr.copy(this.origin).sub(Qo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(yr),o=Mr.dot(this.direction),l=-Mr.dot(yr),c=Mr.lengthSq(),u=Math.abs(1-a*a),d,h,f,_;if(u>0)if(d=a*l-o,h=a*o-l,_=r*u,d>=0)if(h>=-_)if(h<=_){let x=1/u;d*=x,h*=x,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-_?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c):h<=_?(d=0,h=Math.min(Math.max(-r,-l),r),f=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Qo).addScaledVector(yr,h),f}intersectSphere(t,e){if(t.radius<0)return null;$n.subVectors(t.center,this.origin);let n=$n.dot(this.direction),s=$n.dot($n)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$n)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,d=t.x-a.x,h=t.y-a.y,f=t.z-a.z,_=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,S=n.y-a.y,T=n.z-a.z,b=Math.abs(l),A=Math.abs(c),w=Math.abs(u),p,M,I,R,N,O,P,F,V,J,H,Q;if(b>=A&&b>=w?(I=l,O=d,V=_,Q=m,l>=0?(p=c,M=u,R=h,N=f,P=x,F=g,J=S,H=T):(p=u,M=c,R=f,N=h,P=g,F=x,J=T,H=S)):A>=w?(I=c,O=h,V=x,Q=S,c>=0?(p=u,M=l,R=f,N=d,P=g,F=_,J=T,H=m):(p=l,M=u,R=d,N=f,P=_,F=g,J=m,H=T)):(I=u,O=f,V=g,Q=T,u>=0?(p=l,M=c,R=d,N=h,P=_,F=x,J=m,H=S):(p=c,M=l,R=h,N=d,P=x,F=_,J=S,H=m)),I===0)return null;let X=p/I,j=M/I,ot=1/I,Mt=R-X*O,zt=N-j*O,Z=P-X*V,ft=F-j*V,St=J-X*Q,Rt=H-j*Q,pt=St*ft-Rt*Z,k=Mt*Rt-zt*St,mt=Z*zt-ft*Mt;if(s){if(pt<0||k<0||mt<0)return null}else if((pt<0||k<0||mt<0)&&(pt>0||k>0||mt>0))return null;let st=pt+k+mt;if(st===0)return null;let xt=ot*(pt*O+k*V+mt*Q);return(st>0?xt<0:xt>0)?null:this.at(xt/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ls=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vc=new ue,Pi=new os,Sr=new Di,Hc=new U,br=new U,wr=new U,Er=new U,Wc=new U,Xc=new U,qc=new U,Tr=new Bt,Ar=new Bt,Rr=new Bt,jo=new ee,Cr=new ee,Yc=new U,Ir=new U,Kt=class extends Sn{constructor(t=new Ce,e=new ls){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Cr.setScalar(0);for(let c=0,u=a.length;c<u;c++){let d=l[c];d!==0&&(jo.fromBufferAttribute(a[c],e),o?Cr.addScaledVector(jo,d):Cr.addScaledVector(jo.sub(n),d))}n.add(Cr)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Sr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Sr,Hc)===null||Pi.origin.distanceToSquared(Hc)>(t.far-t.near)**2))&&(Vc.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Vc),!(n.boundingBox!==null&&Pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){let g=h[_],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let w=o.getX(b),p=o.getX(b+1),M=o.getX(b+2);s=Pr(this,m,t,n,c,u,d,w,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let g=_,m=x;g<m;g+=3){let S=o.getX(g),T=o.getX(g+1),b=o.getX(g+2);s=Pr(this,a,t,n,c,u,d,S,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let _=0,x=h.length;_<x;_++){let g=h[_],m=a[g.materialIndex],S=Math.max(g.start,f.start),T=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let b=S,A=T;b<A;b+=3){let w=b,p=b+1,M=b+2;s=Pr(this,m,t,n,c,u,d,w,p,M),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let g=_,m=x;g<m;g+=3){let S=g,T=g+1,b=g+2;s=Pr(this,a,t,n,c,u,d,S,T,b),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Fd(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===hn,o),l===null)return null;Ir.copy(o),Ir.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ir);return c<e.near||c>e.far?null:{distance:c,point:Ir.clone(),object:i}}function Pr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,br),i.getVertexAttribute("position",l,wr),i.getVertexAttribute("position",c,Er);let u=Fd(i,t,e,n,br,wr,Er,Yc);if(u){let d=new U;Ls.getBarycoord(Yc,br,wr,Er,d),s&&(i.getVertexAttribute("uv",o,Tr),i.getVertexAttribute("uv",l,Ar),i.getVertexAttribute("uv",c,Rr),u.uv=new Bt().addScaledVector(Tr,d.x).addScaledVector(Ar,d.y).addScaledVector(Rr,d.z)),r&&(i.getVertexAttribute("uv1",o,Tr),i.getVertexAttribute("uv1",l,Ar),i.getVertexAttribute("uv1",c,Rr),u.uv1=new Bt().addScaledVector(Tr,d.x).addScaledVector(Ar,d.y).addScaledVector(Rr,d.z)),a&&(i.getVertexAttribute("normal",o,Wc),i.getVertexAttribute("normal",l,Xc),i.getVertexAttribute("normal",c,qc),u.normal=new U().addScaledVector(Wc,d.x).addScaledVector(Xc,d.y).addScaledVector(qc,d.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new U,materialIndex:0};Ls.getNormal(br,wr,Er,h.normal),u.face=h,u.barycoord=d}return u}var cs=class extends De{constructor(t=null,e=1,n=1,s,r,a,o,l,c=de,u=de,d,h){super(null,a,o,l,c,u,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ni=class extends _e{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Li=new Di,Od=new Bt(.5,.5),Lr=new U,Ui=class{constructor(t=new yn,e=new yn,n=new yn,s=new yn,r=new yn,a=new yn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=cn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],_=r[8],x=r[9],g=r[10],m=r[11],S=r[12],T=r[13],b=r[14],A=r[15];if(s[0].setComponents(c-a,f-u,m-_,A-S).normalize(),s[1].setComponents(c+a,f+u,m+_,A+S).normalize(),s[2].setComponents(c+o,f+d,m+x,A+T).normalize(),s[3].setComponents(c-o,f-d,m-x,A-T).normalize(),n)s[4].setComponents(l,h,g,b).normalize(),s[5].setComponents(c-l,f-h,m-g,A-b).normalize();else if(s[4].setComponents(c-l,f-h,m-g,A-b).normalize(),e===cn)s[5].setComponents(c+l,f+h,m+g,A+b).normalize();else if(e===As)s[5].setComponents(l,h,g,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){Li.center.set(0,0,0);let e=Od.distanceTo(t.center);return Li.radius=.7071067811865476+e,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Lr.x=s.normal.x>0?t.max.x:t.min.x,Lr.y=s.normal.y>0?t.max.y:t.min.y,Lr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Lr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$c=new ue,ta=class i{constructor(){this.coordinateSystem=cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$c.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix($c,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ui),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ea=class extends hi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zc=new ue,sl=new os,Dr=new Di,Nr=new U,hs=class extends Sn{constructor(t=new Ce,e=new ea){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Dr.copy(n.boundingSphere),Dr.applyMatrix4(s),Dr.radius+=r,t.ray.intersectsSphere(Dr)===!1)return;Zc.copy(s).invert(),sl.copy(t.ray).applyMatrix4(Zc);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let _=h,x=f;_<x;_++){let g=c.getX(_);Nr.fromBufferAttribute(d,g),Jc(Nr,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let _=h,x=f;_<x;_++)Nr.fromBufferAttribute(d,_),Jc(Nr,_,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Jc(i,t,e,n,s,r,a){let o=sl.distanceSqToPoint(i);if(o<e){let l=new U;sl.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Os=class extends De{constructor(t=[],e=Qn,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bs=class extends De{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends De{constructor(t,e,n=En,s,r,a,o=de,l=de,c,u=Nn,d=1){if(u!==Nn&&u!==Bn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ss(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zs=class extends Jn{constructor(t,e=En,n=Qn,s,r,a=de,o=de,l,c=Nn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ks=class extends De{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Kn=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],d=[],h=0,f=0;_("z","y","x",-1,-1,n,e,t,a,r,0),_("z","y","x",1,-1,n,e,-t,a,r,1),_("x","z","y",1,1,t,n,e,s,a,2),_("x","z","y",1,-1,t,n,-e,s,a,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(d,2));function _(x,g,m,S,T,b,A,w,p,M,I){let R=b/p,N=A/M,O=b/2,P=A/2,F=w/2,V=p+1,J=M+1,H=0,Q=0,X=new U;for(let j=0;j<J;j++){let ot=j*N-P;for(let Mt=0;Mt<V;Mt++){let zt=Mt*R-O;X[x]=zt*S,X[g]=ot*T,X[m]=F,c.push(X.x,X.y,X.z),X[x]=0,X[g]=0,X[m]=w>0?1:-1,u.push(X.x,X.y,X.z),d.push(Mt/p),d.push(1-j/M),H+=1}}for(let j=0;j<M;j++)for(let ot=0;ot<p;ot++){let Mt=h+ot+V*j,zt=h+ot+V*(j+1),Z=h+(ot+1)+V*(j+1),ft=h+(ot+1)+V*j;l.push(Mt,zt,ft),l.push(zt,Z,ft),Q+=6}o.addGroup(f,Q,I),f+=Q,h+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Gs=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,u=new Bt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,h=3;d<=e;d++,h+=3){let f=n+d/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[h]/t+1)/2,u.y=(a[h+1]/t+1)/2,l.push(u.x,u.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(o,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ui=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],d=[],h=[],f=[],_=0,x=[],g=n/2,m=0;S(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(f,2));function S(){let b=new U,A=new U,w=0,p=(e-t)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,N=R*(e-t)+t;for(let O=0;O<=s;O++){let P=O/s,F=P*l+o,V=Math.sin(F),J=Math.cos(F);A.x=N*V,A.y=-R*n+g,A.z=N*J,d.push(A.x,A.y,A.z),b.set(V,p,J).normalize(),h.push(b.x,b.y,b.z),f.push(P,1-R),I.push(_++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=x[I][M],N=x[I+1][M],O=x[I+1][M+1],P=x[I][M+1];(t>0||I!==0)&&(u.push(R,N,P),w+=3),(e>0||I!==r-1)&&(u.push(N,O,P),w+=3)}c.addGroup(m,w,0),m+=w}function T(b){let A=_,w=new Bt,p=new U,M=0,I=b===!0?t:e,R=b===!0?1:-1;for(let O=1;O<=s;O++)d.push(0,g*R,0),h.push(0,R,0),f.push(.5,.5),_++;let N=_;for(let O=0;O<=s;O++){let F=O/s*l+o,V=Math.cos(F),J=Math.sin(F);p.x=I*J,p.y=g*R,p.z=I*V,d.push(p.x,p.y,p.z),h.push(0,R,0),w.x=V*.5+.5,w.y=J*.5*R+.5,f.push(w.x,w.y),_++}for(let O=0;O<s;O++){let P=A+O,F=N+O;b===!0?u.push(F,F+1,P):u.push(F+1,F,P),M+=3}c.addGroup(m,M,b===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var qe=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,d=t/o,h=e/l,f=[],_=[],x=[],g=[];for(let m=0;m<u;m++){let S=m*h-a;for(let T=0;T<c;T++){let b=T*d-r;_.push(b,-S,0),x.push(0,0,1),g.push(T/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let S=0;S<o;S++){let T=S+c*m,b=S+c*(m+1),A=S+1+c*(m+1),w=S+1+c*m;f.push(T,b,w),f.push(b,A,w)}this.setIndex(f),this.setAttribute("position",new xe(_,3)),this.setAttribute("normal",new xe(x,3)),this.setAttribute("uv",new xe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function ki(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kc(s))s.isRenderTargetTexture?(Ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kc(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ze(i){let t={};for(let e=0;e<i.length;e++){let n=ki(i[e]);for(let s in n)t[s]=n[s]}return t}function Kc(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Bd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nl(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:$t.workingColorSpace}var Gh={clone:ki,merge:ze},zd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fe=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zd,this.fragmentShader=kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ki(t.uniforms),this.uniformsGroups=Bd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Wt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ue().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},na=class extends fe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ia=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},sa=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Qi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ur(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var di=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break e}a=e.length;break n}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ra=class extends di{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-n;break;case il:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,l=2*n-e;break;case il:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,f=this._weightNext,_=(n-e)/(s-e),x=_*_,g=x*_,m=-h*g+2*h*x-h*_,S=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*_+1,T=(-1-f)*g+(1.5+f)*x+.5*_,b=f*g-f*x;for(let A=0;A!==o;++A)r[A]=m*a[u+A]+S*a[c+A]+T*a[l+A]+b*a[d+A];return r}},aa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*u;return r}},oa=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},la=class extends di{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,d=this.outTangents;if(!u||!d){let _=(n-e)/(s-e),x=1-_;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*_;return r}let h=o*2,f=t-1;for(let _=0;_!==o;++_){let x=a[c+_],g=a[l+_],m=f*h+_*2,S=d[m],T=d[m+1],b=t*h+_*2,A=u[b],w=u[b+1],p=Vd(n,e,S,A,s);r[_]=Vh(p,x,T,w,g)}return r}};function Vh(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Gd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Vd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Vh(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Gd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qi(e,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Qi(t.times,Array),values:Qi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Ur(t.settings)&&(n.settings={inTangents:Qi(t.settings.inTangents,Array),outTangents:Qi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new aa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new la(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case Zr:e=this.InterpolantFactoryMethodLinear;break;case zr:e=this.InterpolantFactoryMethodSmooth;break;case tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ut("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return Zr;case this.InterpolantFactoryMethodSmooth:return zr;case this.InterpolantFactoryMethodBezier:return tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Ur(this.settings)&&(Qc(this.settings.inTangents,t),Qc(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Ur(this.settings)&&(jc(this.settings.inTangents,t),jc(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(It("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(It("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){It("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){It("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_d(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){It("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===zr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,f=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[h+_]||x!==e[f+_]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let f=0;f!==n;++f)e[h+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ur(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Qc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jc(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=Zr;var fi=class extends je{constructor(t,e,n){super(t,e,n)}};fi.prototype.ValueTypeName="bool";fi.prototype.ValueBufferType=Array;fi.prototype.DefaultInterpolation=Es;fi.prototype.InterpolantFactoryMethodLinear=void 0;fi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};ca.prototype.ValueTypeName="color";var ha=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};ha.prototype.ValueTypeName="number";var ua=class extends di{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)We.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vs=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ua(this.times,this.values,this.getValueSize(),t)}};Vs.prototype.ValueTypeName="quaternion";Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var pi=class extends je{constructor(t,e,n){super(t,e,n)}};pi.prototype.ValueTypeName="string";pi.prototype.ValueBufferType=Array;pi.prototype.DefaultInterpolation=Es;pi.prototype.InterpolantFactoryMethodLinear=void 0;pi.prototype.InterpolantFactoryMethodSmooth=void 0;var da=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};da.prototype.ValueTypeName="vector";var fa=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){let f=c[d],_=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return _}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hh=new fa,pa=class{constructor(t){this.manager=t!==void 0?t:Hh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};pa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fr=new U,Or=new We,Pn=new U,Hs=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Fr,Or,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Pn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Fr,Or,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Fr,Or,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},oi=new U,th=new Bt,eh=new Bt,He=class extends Hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Jr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Po*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Jr*2*Math.atan(Math.tan(Po*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,th,eh),e.subVectors(eh,th)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Po*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var ma=class extends Hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var us=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ji=-90,ts=1,ds=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He(ji,ts,t,e);s.layers=this.layers,this.add(s);let r=new He(ji,ts,t,e);r.layers=this.layers,this.add(r);let a=new He(ji,ts,t,e);a.layers=this.layers,this.add(a);let o=new He(ji,ts,t,e);o.layers=this.layers,this.add(o);let l=new He(ji,ts,t,e);l.layers=this.layers,this.add(l);let c=new He(ji,ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===As)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,h,f),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},ga=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ul="\\[\\]\\.:\\/",Hd=new RegExp("["+Ul+"]","g"),Fl="[^"+Ul+"]",Wd="[^"+Ul.replace("\\.","")+"]",Xd=/((?:WC+[\/:])*)/.source.replace("WC",Fl),qd=/(WCOD+)?/.source.replace("WCOD",Wd),Yd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Fl),$d=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Fl),Zd=new RegExp("^"+Xd+qd+Yd+$d+"$"),Jd=["material","materials","bones","map"],Br=["__proto__","constructor","prototype"],rl=class{constructor(t,e,n){let s=n||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},oe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hd,"")}static parseTrackName(t){let e=Zd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ut("PropertyBinding: No target node found for track: "+this.path+".");return}if(Br.includes(n)||Br.includes(e.objectIndex)||Br.includes(s)||Br.includes(r)){It("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){It("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){It("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){It("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){It("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){It("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){It("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;It("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){It("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){It("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=rl;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l3=new Float32Array(1);var nh=new ue,Ws=class{constructor(t,e,n=0,s=1/0){this.ray=new os(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new rs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):It("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return nh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(nh),this}intersectObject(t,e=!0,n=[]){return al(t,this,n,e),n.sort(ih),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)al(t[s],this,n,e);return n.sort(ih),n}};function ih(i,t){return i.distance-t.distance}function al(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)al(r[a],t,e,!0)}}var Xs=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=qt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(qt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vl=class Vl{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Vl.prototype.isMatrix2=!0;var ol=Vl;function Ol(i,t,e,n){let s=Kd(n);switch(e){case El:return i*t;case Al:return i*t/s.components*s.byteLength;case wa:return i*t/s.components*s.byteLength;case gi:return i*t*2/s.components*s.byteLength;case Ea:return i*t*2/s.components*s.byteLength;case Tl:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case Ta:return i*t*4/s.components*s.byteLength;case Ks:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case js:case tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:case Ia:return Math.max(i,16)*Math.max(t,8)/4;case Aa:case Ca:return Math.max(i,8)*Math.max(t,8)/2;case Pa:case La:case Na:case Ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Da:case er:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ba:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ha:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ka:case Qa:case ja:return Math.ceil(i/4)*Math.ceil(t/4)*16;case to:case eo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case nr:case no:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kd(i){switch(i){case tn:case Ml:return{byteLength:1,components:1};case ms:case Sl:case Tn:return{byteLength:2,components:1};case Sa:case ba:return{byteLength:2,components:4};case En:case Ma:case un:return{byteLength:4,components:1};case bl:case wl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function uu(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jd(i){let t=new WeakMap;function e(l,c){let u=l.array,d=l.usage,h=u.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)_=i.HALF_FLOAT;else if(u instanceof Uint16Array)_=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let d=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,d);else{h.sort(s);let f=0;for(let _=1;_<h.length;_++){let x=h[f],g=h[_];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++f,h[f]=g)}h.length=f+1;for(let _=0,x=h.length;_<x;_++){let g=h[_];i.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=t.get(l);if(u===void 0)t.set(l,e(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var tf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ef=`#ifdef USE_ALPHAHASH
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
#endif`,nf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,af=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,of=`#ifdef USE_AOMAP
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
#endif`,lf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,cf=`#ifdef USE_BATCHING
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
#endif`,hf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,uf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,df=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ff=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,pf=`#ifdef USE_IRIDESCENCE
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
#endif`,mf=`#ifdef USE_BUMPMAP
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
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,_f=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,yf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Mf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Sf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,bf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,wf=`#define PI 3.141592653589793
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
} // validated`,Ef=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Af=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Cf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,If="gl_FragColor = linearToOutputTexel( gl_FragColor );",Pf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Df=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ff=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qf=`#ifdef USE_ANISOTROPY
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
#endif`,Yf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Qf=`uniform sampler2D dfgLUT;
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
}`,jf=`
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
#endif`,tp=`#if defined( RE_IndirectDiffuse )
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
#endif`,ep=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,np=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ip=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ap=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,op=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,cp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hp=`#if defined( USE_POINTS_UV )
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
#endif`,up=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pp=`#if defined( USE_MORPHCOLORS )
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
#endif`,mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gp=`#ifdef USE_MORPHTARGETS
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
#endif`,_p=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bp=`#ifdef USE_NORMALMAP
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
#endif`,wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ap=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ip=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Pp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Np=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Up=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,zp=`float getShadowMask() {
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
}`,kp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hp=`#ifdef USE_SKINNING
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
#endif`,Wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$p=`#ifdef USE_TRANSMISSION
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
#endif`,Zp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e0=`uniform sampler2D t2D;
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
}`,n0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i0=`uniform float backgroundBlurriness;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,a0=`#include <common>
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
}`,o0=`#if DEPTH_PACKING == 3200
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
}`,l0=`#define DISTANCE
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
}`,c0=`#define DISTANCE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`uniform float scale;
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
}`,f0=`uniform vec3 diffuse;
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
}`,p0=`#include <common>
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#define LAMBERT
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
}`,_0=`#define LAMBERT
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
}`,x0=`#define MATCAP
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
}`,v0=`#define MATCAP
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
}`,y0=`#define NORMAL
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
}`,M0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,b0=`#define PHONG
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
}`,w0=`#define STANDARD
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
}`,E0=`#define STANDARD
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
}`,T0=`#define TOON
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
}`,A0=`#define TOON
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
}`,R0=`uniform float size;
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
}`,C0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,P0=`uniform vec3 color;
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
}`,L0=`uniform float rotation;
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
}`,D0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:tf,alphahash_pars_fragment:ef,alphamap_fragment:nf,alphamap_pars_fragment:sf,alphatest_fragment:rf,alphatest_pars_fragment:af,aomap_fragment:of,aomap_pars_fragment:lf,batching_pars_vertex:cf,batching_vertex:hf,begin_vertex:uf,beginnormal_vertex:df,bsdfs:ff,iridescence_fragment:pf,bumpmap_pars_fragment:mf,clipping_planes_fragment:gf,clipping_planes_pars_fragment:_f,clipping_planes_pars_vertex:xf,clipping_planes_vertex:vf,color_fragment:yf,color_pars_fragment:Mf,color_pars_vertex:Sf,color_vertex:bf,common:wf,defaultnormal_vertex:Ef,displacementmap_pars_vertex:Tf,displacementmap_vertex:Af,emissivemap_fragment:Rf,emissivemap_pars_fragment:Cf,colorspace_fragment:If,colorspace_pars_fragment:Pf,envmap_fragment:Lf,envmap_common_pars_fragment:Df,envmap_pars_fragment:Nf,envmap_pars_vertex:Uf,envmap_physical_pars_fragment:qf,envmap_vertex:Ff,fog_vertex:Of,fog_pars_vertex:Bf,fog_fragment:zf,fog_pars_fragment:kf,gradientmap_pars_fragment:Gf,lightmap_pars_fragment:Vf,lights_lambert_fragment:Hf,lights_lambert_pars_fragment:Wf,lights_pars_begin:Xf,lights_toon_fragment:Yf,lights_toon_pars_fragment:$f,lights_phong_fragment:Zf,lights_phong_pars_fragment:Jf,lights_physical_fragment:Kf,lights_physical_pars_fragment:Qf,lights_fragment_begin:jf,lights_fragment_maps:tp,lights_fragment_end:ep,lightprobes_pars_fragment:np,logdepthbuf_fragment:ip,logdepthbuf_pars_fragment:sp,logdepthbuf_pars_vertex:rp,logdepthbuf_vertex:ap,map_fragment:op,map_pars_fragment:lp,map_particle_fragment:cp,map_particle_pars_fragment:hp,metalnessmap_fragment:up,metalnessmap_pars_fragment:dp,morphinstance_vertex:fp,morphcolor_vertex:pp,morphnormal_vertex:mp,morphtarget_pars_vertex:gp,morphtarget_vertex:_p,normal_fragment_begin:xp,normal_fragment_maps:vp,normal_pars_fragment:yp,normal_pars_vertex:Mp,normal_vertex:Sp,normalmap_pars_fragment:bp,clearcoat_normal_fragment_begin:wp,clearcoat_normal_fragment_maps:Ep,clearcoat_pars_fragment:Tp,iridescence_pars_fragment:Ap,opaque_fragment:Rp,packing:Cp,premultiplied_alpha_fragment:Ip,project_vertex:Pp,dithering_fragment:Lp,dithering_pars_fragment:Dp,roughnessmap_fragment:Np,roughnessmap_pars_fragment:Up,shadowmap_pars_fragment:Fp,shadowmap_pars_vertex:Op,shadowmap_vertex:Bp,shadowmask_pars_fragment:zp,skinbase_vertex:kp,skinning_pars_vertex:Gp,skinning_vertex:Vp,skinnormal_vertex:Hp,specularmap_fragment:Wp,specularmap_pars_fragment:Xp,tonemapping_fragment:qp,tonemapping_pars_fragment:Yp,transmission_fragment:$p,transmission_pars_fragment:Zp,uv_pars_fragment:Jp,uv_pars_vertex:Kp,uv_vertex:Qp,worldpos_vertex:jp,background_vert:t0,background_frag:e0,backgroundCube_vert:n0,backgroundCube_frag:i0,cube_vert:s0,cube_frag:r0,depth_vert:a0,depth_frag:o0,distance_vert:l0,distance_frag:c0,equirect_vert:h0,equirect_frag:u0,linedashed_vert:d0,linedashed_frag:f0,meshbasic_vert:p0,meshbasic_frag:m0,meshlambert_vert:g0,meshlambert_frag:_0,meshmatcap_vert:x0,meshmatcap_frag:v0,meshnormal_vert:y0,meshnormal_frag:M0,meshphong_vert:S0,meshphong_frag:b0,meshphysical_vert:w0,meshphysical_frag:E0,meshtoon_vert:T0,meshtoon_frag:A0,points_vert:R0,points_frag:C0,shadow_vert:I0,shadow_frag:P0,sprite_vert:L0,sprite_frag:D0},rr=class extends Qe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kn(5,5,5),r=new fe({name:"CubemapFromEquirect",uniforms:ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Fi});r.uniforms.tEquirect.value=e;let a=new Kt(s,r),o=e.minFilter;return e.minFilter===wn&&(e.minFilter=Le),new ds(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},oo=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ds(1,10,null),this._boxMesh=new Kt(new Kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Qn||t.mapping===mi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function lo(i,t,e){return new rr(i,{minFilter:wn,generateMipmaps:t,type:Tn,colorSpace:Un,depthBuffer:e})}function _s(i,t,e){return new fe({name:i,uniforms:t,vertexShader:Ht.cube_vert,fragmentShader:e,side:Xe,blending:Fi,depthTest:!1,depthWrite:!1})}function Wh(i){return _s(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Xh(i){return _s(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var N0=256,qh=256,U0=512,Xl=class{constructor(t){this._cubeMapGenerator=new oo(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(io(6/r),16),N0),o=Math.min(2*a,qh),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=lo(a,!1,!1),n.texture.minFilter=Le);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=F0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Qn||t.mapping===mi?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(io(s),qh),U0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=lo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function F0(){return _s("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var vt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},kn={basic:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:ze([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:ze([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:ze([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:ze([vt.points,vt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:ze([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:ze([vt.common,vt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:ze([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:ze([vt.sprite,vt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distance:{uniforms:ze([vt.common,vt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distance_vert,fragmentShader:Ht.distance_frag},shadow:{uniforms:ze([vt.lights,vt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};kn.physical={uniforms:ze([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var ro={r:0,b:0,g:0},O0=new ue,du=new Ft;du.set(-1,0,0,0,1,0,0,0,1);function B0(i,t,e,n,s,r){let a=new Wt(0),o=s===!0?0:1,l,c,u=null,d=0,h=null,f=new WeakMap,_=null;function x(A){let w=A.isScene===!0?A.background:null;if(w&&w.isTexture){let p=w.mapping;(p===Qn||p===mi||p===Zs||p===Js)&&A.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(A):w=t.get(w)}return w}function g(A){let w=A.background,p=f.get(A);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},f.set(A,p));let M=A.backgroundBlurriness;if(p.texture!==w||p.version!==w.pmremVersion||p.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;_===null&&(_=new Xl(i)),p.renderTarget=_.fromTexture(w,M,p.renderTarget),p.texture!==w&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),w.addEventListener("dispose",p.onTextureDispose),p.texture=w),p.version=w.pmremVersion,p.blurriness=M}return p.renderTarget.texture}function m(A){let w=!1,p=x(A);p===null?T(a,o):p&&p.isColor&&(T(p,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(A,w){let p=x(w);p&&p.isCubeTexture?(c===void 0&&(c=new Kt(new Kn(1,1,1),new fe({name:"BackgroundCubeMaterial",uniforms:ki(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(O0.makeRotationFromEuler(w.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(du),c.material.toneMapped=$t.getTransfer(p.colorSpace)!==te,(u!==p||d!==p.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(l===void 0&&(l=new Kt(new qe(2,2),new fe({name:"BackgroundMaterial",uniforms:ki(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=p,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=$t.getTransfer(p.colorSpace)!==te,p.matrixAutoUpdate===!0&&p.updateMatrix(),l.material.uniforms.uvTransform.value.copy(p.matrix),(u!==p||d!==p.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=p,d=p.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,w){A.getRGB(ro,Nl(i)),e.buffers.color.setClear(ro.r,ro.g,ro.b,w,r)}function b(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,_!==null&&(_.dispose(),_=null)}return{getClearColor:function(){return a},setClearColor:function(A,w=1){a.set(A),o=w,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:S,dispose:b}}function z0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(N,O,P,F,V){let J=!1,H=d(N,F,P,O);r!==H&&(r=H,c(r.object)),J=f(N,F,P,V),J&&_(N,F,P,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,b(N,O,P,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function u(N){return i.deleteVertexArray(N)}function d(N,O,P,F){let V=F.wireframe===!0,J=n[O.id];J===void 0&&(J={},n[O.id]=J);let H=N.isInstancedMesh===!0?N.id:0,Q=J[H];Q===void 0&&(Q={},J[H]=Q);let X=Q[P.id];X===void 0&&(X={},Q[P.id]=X);let j=X[V];return j===void 0&&(j=h(l()),X[V]=j),j}function h(N){let O=[],P=[],F=[];for(let V=0;V<e;V++)O[V]=0,P[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:P,attributeDivisors:F,object:N,attributes:{},index:null}}function f(N,O,P,F){let V=r.attributes,J=O.attributes,H=0,Q=P.getAttributes();for(let X in Q)if(Q[X].location>=0){let ot=V[X],Mt=J[X];if(Mt===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(Mt=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(Mt=N.instanceColor)),ot===void 0||ot.attribute!==Mt||Mt&&ot.data!==Mt.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function _(N,O,P,F){let V={},J=O.attributes,H=0,Q=P.getAttributes();for(let X in Q)if(Q[X].location>=0){let ot=J[X];ot===void 0&&(X==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),X==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor));let Mt={};Mt.attribute=ot,ot&&ot.data&&(Mt.data=ot.data),V[X]=Mt,H++}r.attributes=V,r.attributesNum=H,r.index=F}function x(){let N=r.newAttributes;for(let O=0,P=N.length;O<P;O++)N[O]=0}function g(N){m(N,0)}function m(N,O){let P=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;P[N]=1,F[N]===0&&(i.enableVertexAttribArray(N),F[N]=1),V[N]!==O&&(i.vertexAttribDivisor(N,O),V[N]=O)}function S(){let N=r.newAttributes,O=r.enabledAttributes;for(let P=0,F=O.length;P<F;P++)O[P]!==N[P]&&(i.disableVertexAttribArray(P),O[P]=0)}function T(N,O,P,F,V,J,H){H===!0?i.vertexAttribIPointer(N,O,P,V,J):i.vertexAttribPointer(N,O,P,F,V,J)}function b(N,O,P,F){x();let V=F.attributes,J=P.getAttributes(),H=O.defaultAttributeValues;for(let Q in J){let X=J[Q];if(X.location>=0){let j=V[Q];if(j===void 0&&(Q==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Q==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let ot=j.normalized,Mt=j.itemSize,zt=t.get(j);if(zt===void 0)continue;let Z=zt.buffer,ft=zt.type,St=zt.bytesPerElement,Rt=ft===i.INT||ft===i.UNSIGNED_INT||j.gpuType===Ma;if(j.isInterleavedBufferAttribute){let pt=j.data,k=pt.isInterleavedBuffer===!0?pt.stride:pt.itemSize,mt=j.offset;if(pt.isInstancedInterleavedBuffer||pt.isInstancedBufferAttribute){for(let st=0;st<X.locationSize;st++)m(X.location+st,pt.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let st=0;st<X.locationSize;st++)g(X.location+st);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let st=0;st<X.locationSize;st++)T(X.location+st,Mt/X.locationSize,ft,ot,k*St,(mt+Mt/X.locationSize*st)*St,Rt)}else{if(j.isInstancedBufferAttribute){for(let pt=0;pt<X.locationSize;pt++)m(X.location+pt,j.meshPerAttribute);N.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let pt=0;pt<X.locationSize;pt++)g(X.location+pt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pt=0;pt<X.locationSize;pt++)T(X.location+pt,Mt/X.locationSize,ft,ot,Mt*St,Mt/X.locationSize*pt*St,Rt)}}else if(H!==void 0){let ot=H[Q];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}S()}function A(){I();for(let N in n){let O=n[N];for(let P in O){let F=O[P];for(let V in F){let J=F[V];for(let H in J)u(J[H].object),delete J[H];delete F[V]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let O=n[N.id];for(let P in O){let F=O[P];for(let V in F){let J=F[V];for(let H in J)u(J[H].object),delete J[H];delete F[V]}}delete n[N.id]}function p(N){for(let O in n){let P=n[O];for(let F in P){let V=P[F];if(V[N.id]===void 0)continue;let J=V[N.id];for(let H in J)u(J[H].object),delete J[H];delete V[N.id]}}}function M(N){for(let O in n){let P=n[O],F=N.isInstancedMesh===!0?N.id:0,V=P[F];if(V!==void 0){for(let J in V){let H=V[J];for(let Q in H)u(H[Q].object),delete H[Q];delete V[J]}delete P[F],Object.keys(P).length===0&&delete n[O]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:p,initAttributes:x,enableAttribute:g,disableUnusedAttributes:S}}function k0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let f=0;f<u;f++)h+=c[f];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function G0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==An&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(p){let M=p===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==tn&&p!==un&&!M&&n.convert(p)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(p){if(p==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Ut("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ut("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:_,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:S,maxVaryings:T,maxFragmentUniforms:b,maxSamples:A,samples:w}}function V0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new yn,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let f=d.length!==0||h||n!==0||s;return s=h,n=d.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,f){let _=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):c();else{let S=r?0:n,T=S*4,b=m.clippingState||null;l.value=b,b=u(_,h,T,f);for(let A=0;A!==T;++A)b[A]=e[A];m.clippingState=b,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,f,_){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,_!==!0||g===null){let m=f+x*4,S=h.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,b=f;T!==x;++T,b+=4)a.copy(d[T]).applyMatrix4(S,o),a.normal.toArray(g,b),g[b+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Yh=256,H0=3,W0=20,fu=256,pu=16,X0=3,q0=new U,Y0=new Wt,co=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new oo(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=q0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,f=l.autoClearDepth,_=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(Y0));let g=new ds(n,s,u);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=f,l.autoClearStencil=_,t.background=x,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Yh,io(t))}_fromTexture(t,e){t.mapping===Qn||t.mapping===mi?this._setSize(t.image.length===0?Yh:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=lo(t,!1,!1),n=Math.log2(t)-H0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=lo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=$0(),this._integrationMaterial=Z0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/pu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-X0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(fu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=J0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function $0(){return _s("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fu}u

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
	`)}function Z0(){return _s("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pu}},`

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
	`)}function J0(){return _s("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${W0}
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
	`)}function K0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,f=!1){return h==null?null:f?a(h):r(h)}function r(h){if(h&&h.isTexture){let f=h.mapping;if(f===Zs||f===Js)if(t.has(h)){let _=t.get(h).texture;return o(_,h.mapping)}else{let _=h.image;if(_&&_.height>0){let x=new rr(_.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let f=h.mapping,_=f===Zs||f===Js,x=f===Qn||f===mi;if(_||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new co(i)),g=_?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let S=h.image;return _&&S&&S.height>0||x&&S&&l(S)?(n===null&&(n=new co(i)),g=_?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",u),g.texture):null}}}return h}function o(h,f){return f===Zs?h.mapping=Qn:f===Js&&(h.mapping=mi),h}function l(h){let f=0,_=6;for(let x=0;x<_;x++)h[x]!==void 0&&f++;return f===_}function c(h){let f=h.target;f.removeEventListener("dispose",c);let _=t.get(f);_!==void 0&&(t.delete(f),_.dispose())}function u(h){let f=h.target;f.removeEventListener("dispose",u);let _=e.get(f);_!==void 0&&(e.delete(f),_.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function Q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function j0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(_=>delete s[_]);function o(_){l(_.target)}function l(_){_.index!==null&&t.remove(_.index);for(let g in _.attributes)t.remove(_.attributes[g]);_.removeEventListener("dispose",o),delete s[_.id],a.unregister(_);let x=r.get(_);x&&(t.remove(x),r.delete(_)),n.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,e.memory.geometries--}function c(_,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function u(_){let x=_.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(_){let x=_.index,g=_.attributes.position,m=0;if(g===void 0)return;let S=x!==null?x.count:g.count-1,T=g.count>=65535?Ns:Ds,b=new T(Math.ceil(S/3)*6,1),A=b.array;if(x!==null){let p=x.array;m=x.version;for(let M=0,I=0;M<S;M+=3){let R=p[M+0],N=p[M+1],O=p[M+2];A[I++]=R,A[I++]=N,A[I++]=N,A[I++]=O,A[I++]=O,A[I++]=R}}else{m=g.version;for(let p=0,M=0;p<S;p+=3){let I=p+0,R=p+1,N=p+2;A[M++]=I,A[M++]=R,A[M++]=R,A[M++]=N,A[M++]=N,A[M++]=I}}b.version=m;let w=r.get(_);w&&t.remove(w),r.set(_,b)}function h(_){let x=r.get(_);if(x){let g=_.index;g!==null&&x.version<g.version&&d(_)}else d(_);return r.get(_)}function f(){for(let _ in s){let x=s[_].deref();x!==void 0&&l(x)}}return{get:c,update:u,getWireframeAttribute:h,dispose:f}}function tm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,f){f!==0&&(i.drawElementsInstanced(n,h,r,d*a,f),e.update(h,n,f))}function u(d,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,f);let x=0;for(let g=0;g<f;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function em(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:It("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function nm(i,t,e){let n=new WeakMap,s=new ee;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){p.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let f=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],T=0;f===!0&&(T=1),_===!0&&(T=2),x===!0&&(T=3);let b=o.attributes.position.count*T,A=1;b>t.maxTextureSize&&(A=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let w=new Float32Array(b*A*4*d),p=new Is(w,b,A,d);p.type=un,p.needsUpdate=!0;let M=T*4;for(let R=0;R<d;R++){let N=g[R],O=m[R],P=S[R],F=b*A*4*R;for(let V=0;V<N.count;V++){let J=V*M;f===!0&&(s.fromBufferAttribute(N,V),w[F+J+0]=s.x,w[F+J+1]=s.y,w[F+J+2]=s.z,w[F+J+3]=0),_===!0&&(s.fromBufferAttribute(O,V),w[F+J+4]=s.x,w[F+J+5]=s.y,w[F+J+6]=s.z,w[F+J+7]=0),x===!0&&(s.fromBufferAttribute(P,V),w[F+J+8]=s.x,w[F+J+9]=s.y,w[F+J+10]=s.z,w[F+J+11]=P.itemSize===4?s.w:1)}}h={count:d,texture:p,size:new Bt(b,A)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];let _=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function im(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==u&&(t.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var sm={[fl]:"LINEAR_TONE_MAPPING",[pl]:"REINHARD_TONE_MAPPING",[ml]:"CINEON_TONE_MAPPING",[gl]:"ACES_FILMIC_TONE_MAPPING",[$s]:"AGX_TONE_MAPPING",[xl]:"NEUTRAL_TONE_MAPPING",[_l]:"CUSTOM_TONE_MAPPING"};function rm(i,t,e,n,s,r){let a=new Qe(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Ce;u.setAttribute("position",new xe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new xe([0,2,0,0,2,0],2));let d=new na({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Kt(u,d),f=new ma(-1,1,1,-1,0,1),_=null,x=null,g=!1,m,S=null,T=[],b=!1,A=performance.now();this.setSize=function(w,p){a.setSize(w,p),o!==null&&o.setSize(w,p),l!==null&&l.setSize(w,p);for(let M=0;M<T.length;M++){let I=T[M];I.setSize&&I.setSize(w,p)}},this.setEffects=function(w){T=w,b=T.length>0&&T[0].isRenderPass===!0;let p=a.width,M=a.height;T.length>0&&o===null&&(o=new Qe(p,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new Qe(p,M,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&T.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new Jn(p,M),r===!0&&(c.format=Bn,c.type=Bi)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<T.length;R++){let N=T[R];N.setSize&&N.setSize(p,M),I&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(w,p){if(g||w.toneMapping===On&&T.length===0)return!1;if(S=p,p!==null){let M=p.width,I=p.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return b===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=On,!0},this.hasRenderPass=function(){return b},this.end=function(w){w.toneMapping=m,g=!0;let p=performance.now(),M=(p-A)/1e3;A=p;let I=a,R=o;for(let N=0;N<T.length;N++){let O=T[N];O.enabled!==!1&&(O.render(w,R,I,M),O.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(_!==w.outputColorSpace||x!==w.toneMapping){_=w.outputColorSpace,x=w.toneMapping,d.defines={},$t.getTransfer(_)===te&&(d.defines.SRGB_TRANSFER="");let N=sm[x];N&&(d.defines[N]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(S),w.render(h,f),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var mu=new De,gu=new Jn(1,1),_u=new zs(1),xu=new Is,vu=new jr,yu=new Os,$h=[],Zh=[],Jh=new Float32Array(16),Kh=new Float32Array(9),Qh=new Float32Array(4);function xs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=$h[s];if(r===void 0&&(r=new Float32Array(s),$h[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Te(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function uo(i,t){let e=Zh[t];e===void 0&&(e=new Int32Array(t),Zh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2fv(this.addr,t),Ae(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Te(e,t))return;i.uniform3fv(this.addr,t),Ae(e,t)}}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4fv(this.addr,t),Ae(e,t)}}function hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Qh.set(n),i.uniformMatrix2fv(this.addr,!1,Qh),Ae(e,n)}}function um(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Kh.set(n),i.uniformMatrix3fv(this.addr,!1,Kh),Ae(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Te(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ae(e,t)}else{if(Te(e,n))return;Jh.set(n),i.uniformMatrix4fv(this.addr,!1,Jh),Ae(e,n)}}function fm(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2iv(this.addr,t),Ae(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3iv(this.addr,t),Ae(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4iv(this.addr,t),Ae(e,t)}}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Te(e,t))return;i.uniform2uiv(this.addr,t),Ae(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Te(e,t))return;i.uniform3uiv(this.addr,t),Ae(e,t)}}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Te(e,t))return;i.uniform4uiv(this.addr,t),Ae(e,t)}}function fo(i){return i.version===0&&(i.compareFunction=Pl,i.needsUpdate=!0),i}function Mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=fo(gu):r=mu,e.setTexture2D(t||r,s)}function Sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||vu,s)}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=fo(_u):r=yu,e.setTextureCube(t||r,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||xu,s)}function Em(i){switch(i){case 5126:return am;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return hm;case 35675:return um;case 35676:return dm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return _m;case 36294:return xm;case 36295:return vm;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return wm}}function Tm(i,t){i.uniform1fv(this.addr,t)}function Am(i,t){let e=xs(t,this.size,2);i.uniform2fv(this.addr,e)}function Rm(i,t){let e=xs(t,this.size,3);i.uniform3fv(this.addr,e)}function Cm(i,t){let e=xs(t,this.size,4);i.uniform4fv(this.addr,e)}function Im(i,t){let e=xs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pm(i,t){let e=xs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lm(i,t){let e=xs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dm(i,t){i.uniform1iv(this.addr,t)}function Nm(i,t){i.uniform2iv(this.addr,t)}function Um(i,t){i.uniform3iv(this.addr,t)}function Fm(i,t){i.uniform4iv(this.addr,t)}function Om(i,t){i.uniform1uiv(this.addr,t)}function Bm(i,t){i.uniform2uiv(this.addr,t)}function zm(i,t){i.uniform3uiv(this.addr,t)}function km(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=fo(gu):a=mu;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||vu,r[a])}function Hm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=fo(_u):a=yu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=uo(e,s);Te(n,r)||(i.uniform1iv(this.addr,r),Ae(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xu,r[a])}function Xm(i){switch(i){case 5126:return Tm;case 35664:return Am;case 35665:return Rm;case 35666:return Cm;case 35674:return Im;case 35675:return Pm;case 35676:return Lm;case 5124:case 35670:return Dm;case 35667:case 35671:return Nm;case 35668:case 35672:return Um;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return Bm;case 36295:return zm;case 36296:return km;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Hm;case 36289:case 36303:case 36311:case 36292:return Wm}}var ql=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}},Yl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xm(e.type)}},$l=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Hl=/(\w+)(\])?(\[|\.)?/g;function jh(i,t){i.seq.push(t),i.map[t.id]=t}function qm(i,t,e){let n=i.name,s=n.length;for(Hl.lastIndex=0;;){let r=Hl.exec(n),a=Hl.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jh(e,c===void 0?new ql(o,i,t):new Yl(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new $l(o),jh(e,d)),e=d}}}var gs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);qm(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function tu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ym=37297,$m=0;function Zm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var eu=new Ft;function Jm(i){$t._getMatrix(eu,$t.workingColorSpace,i);let t=`mat3( ${eu.elements.map(e=>e.toFixed(4))} )`;switch($t.getTransfer(i)){case Ts:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return Ut("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function nu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Zm(i.getShaderSource(t),o)}else return r}function Km(i,t){let e=Jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Qm={[fl]:"Linear",[pl]:"Reinhard",[ml]:"Cineon",[gl]:"ACESFilmic",[$s]:"AgX",[xl]:"Neutral",[_l]:"Custom"};function jm(i,t){let e=Qm[t];return e===void 0?(Ut("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ao=new U;function t2(){$t.getLuminanceCoefficients(ao);let i=ao.x.toFixed(4),t=ao.y.toFixed(4),e=ao.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function n2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function i2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function iu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zl(i){return i.replace(s2,r2)}function r2(i,t){let e=Ht[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zl(e)}var a2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ru(i){return i.replace(a2,o2)}function o2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function au(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var l2={[qs]:"SHADOWMAP_TYPE_PCF",[fs]:"SHADOWMAP_TYPE_VSM"};function c2(i){return l2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var h2={[mi]:"ENVMAP_MODE_REFRACTION"};function u2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":h2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var d2={[dl]:"ENVMAP_BLENDING_MULTIPLY",[bh]:"ENVMAP_BLENDING_MIX",[wh]:"ENVMAP_BLENDING_ADD"};function f2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":d2[i.combine]||"ENVMAP_BLENDING_NONE"}function p2(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=c2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=u2(e),d=f2(e),h=e2(e),f=n2(r),_=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(sr).join(`
`),g.length>0&&(g+=`
`)):(x=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),g=[au(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Ht.tonemapping_pars_fragment:"",e.toneMapping!==On?jm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Km("linearToOutputTexel",e.outputColorSpace),t2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Zl(a),a=iu(a,e),a=su(a,e),o=Zl(o),o=iu(o,e),o=su(o,e),a=ru(a),o=ru(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=m+x+a,T=m+g+o,b=tu(s,s.VERTEX_SHADER,S),A=tu(s,s.FRAGMENT_SHADER,T);s.attachShader(_,b),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(_)||"",O=s.getShaderInfoLog(b)||"",P=s.getShaderInfoLog(A)||"",F=N.trim(),V=O.trim(),J=P.trim(),H=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,b,A);else{let X=nu(s,b,"vertex"),j=nu(s,A,"fragment");It("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+X+`
`+j)}else F!==""?Ut("WebGLProgram: Program Info Log:",F):(V===""||J==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:F,vertexShader:{log:V,prefix:x},fragmentShader:{log:J,prefix:g}})}s.deleteShader(b),s.deleteShader(A),p=new gs(s,_),M=i2(s,_)}let p;this.getUniforms=function(){return p===void 0&&w(this),p};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(_,Ym)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=A,this}var m2=0,Jl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kl(t),e.set(t,n)),n}},Kl=class{constructor(t){this.id=m2++,this.code=t,this.usedTimes=0}};function g2(i){return i===gi||i===er||i===nr}function _2(i,t,e,n,s,r){let a=new rs,o=new Jl,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}function _(p,M,I,R,N,O){let P=R.fog,F=N.geometry,V=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?R.environment:null,J=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||V,J),Q=h[p.type],X=n.precision;p.precision!==null&&(X=n.getMaxPrecision(p.precision),X!==p.precision&&Ut("WebGLProgram.getParameters:",p.precision,"not supported, using",X,"instead."));let j=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,ot=j!==void 0?j.length:0,Mt=0;F.morphAttributes.position!==void 0&&(Mt=1),F.morphAttributes.normal!==void 0&&(Mt=2),F.morphAttributes.color!==void 0&&(Mt=3);let zt,Z,ft,St;if(Q){let _t=kn[Q];zt=_t.vertexShader,Z=_t.fragmentShader}else{zt=p.vertexShader,Z=p.fragmentShader;let _t=o.getVertexShaderStage(p),Vt=o.getFragmentShaderStage(p);o.update(p,_t,Vt),ft=_t.id,St=Vt.id}let Rt=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),k=N.isInstancedMesh===!0,mt=N.isBatchedMesh===!0,st=!!p.map,xt=!!p.matcap,kt=!!H,Pt=kt&&H.isPMREMTexture===!0,pe=!!p.aoMap,ie=!!p.lightMap,ke=!!p.bumpMap&&p.wireframe===!1,le=!!p.normalMap,fn=!!p.displacementMap,Pe=!!p.emissiveMap,Ze=!!p.metalnessMap,rn=!!p.roughnessMap,an=p.anisotropy>0,D=p.clearcoat>0,on=p.diffuseRoughness>0,ce=p.dispersion>0,he=p.retroreflectivity>0,lt=p.iridescence>0,be=p.sheen>0,Lt=p.transmission>0,Ot=an&&!!p.anisotropyMap,E=D&&!!p.clearcoatMap,v=D&&!!p.clearcoatNormalMap,B=D&&!!p.clearcoatRoughnessMap,tt=on&&!!p.diffuseRoughnessMap,K=lt&&!!p.iridescenceMap,rt=lt&&!!p.iridescenceThicknessMap,ct=be&&!!p.sheenColorMap,Y=be&&!!p.sheenRoughnessMap,$=!!p.specularMap,at=!!p.specularColorMap,bt=!!p.specularIntensityMap,C=Lt&&!!p.transmissionMap,q=Lt&&!!p.thicknessMap,et=!!p.gradientMap,it=!!p.alphaMap,dt=p.alphaTest>0,gt=!!p.alphaHash,Dt=!!p.extensions,nt=On;p.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Gt=Pt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,At={shaderID:Q,shaderType:p.type,shaderName:p.name,vertexShader:zt,fragmentShader:Z,defines:p.defines,customVertexShaderID:ft,customFragmentShaderID:St,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:X,batching:mt,batchingColor:mt&&N._colorsTexture!==null,instancing:k,instancingColor:k&&N.instanceColor!==null,instancingMorph:k&&N.morphTexture!==null,outputColorSpace:Rt===null?i.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:$t.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:st,matcap:xt,envMap:kt,envMapMode:kt&&H.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Gt.length-1:null,envMapSize:Pt?Gt[0].width:null,aoMap:pe,lightMap:ie,bumpMap:ke,normalMap:le,displacementMap:fn,emissiveMap:Pe,normalMapObjectSpace:le&&p.normalMapType===Ah,normalMapTangentSpace:le&&p.normalMapType===Rl,packedNormalMap:le&&p.normalMapType===Rl&&g2(p.normalMap.format),metalnessMap:Ze,roughnessMap:rn,anisotropy:an,anisotropyMap:Ot,clearcoat:D,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:on,diffuseRoughnessMap:tt,dispersion:ce,retroreflection:he,iridescence:lt,iridescenceMap:K,iridescenceThicknessMap:rt,sheen:be,sheenColorMap:ct,sheenRoughnessMap:Y,specularMap:$,specularColorMap:at,specularIntensityMap:bt,transmission:Lt,transmissionMap:C,thicknessMap:q,gradientMap:et,opaque:p.transparent===!1&&p.blending===ps&&p.alphaToCoverage===!1,alphaMap:it,alphaTest:dt,alphaHash:gt,combine:p.combine,mapUv:st&&f(p.map.channel),aoMapUv:pe&&f(p.aoMap.channel),lightMapUv:ie&&f(p.lightMap.channel),bumpMapUv:ke&&f(p.bumpMap.channel),normalMapUv:le&&f(p.normalMap.channel),displacementMapUv:fn&&f(p.displacementMap.channel),emissiveMapUv:Pe&&f(p.emissiveMap.channel),metalnessMapUv:Ze&&f(p.metalnessMap.channel),roughnessMapUv:rn&&f(p.roughnessMap.channel),anisotropyMapUv:Ot&&f(p.anisotropyMap.channel),clearcoatMapUv:E&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:K&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:Y&&f(p.sheenRoughnessMap.channel),specularMapUv:$&&f(p.specularMap.channel),specularColorMapUv:at&&f(p.specularColorMap.channel),specularIntensityMapUv:bt&&f(p.specularIntensityMap.channel),transmissionMapUv:C&&f(p.transmissionMap.channel),thicknessMapUv:q&&f(p.thicknessMap.channel),alphaMapUv:it&&f(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(le||an),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!F.attributes.uv&&(st||it),fog:!!P,useFog:p.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&le===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:pt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:ot,morphTextureStride:Mt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(_t=>_t.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:st&&p.map.isVideoTexture===!0&&$t.getTransfer(p.map.colorSpace)===te,decodeVideoTextureEmissive:Pe&&p.emissiveMap.isVideoTexture===!0&&$t.getTransfer(p.emissiveMap.colorSpace)===te,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===Ne,flipSided:p.side===Xe,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Dt&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&p.extensions.multiDraw===!0||mt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return At.vertexUv1s=l.has(1),At.vertexUv2s=l.has(2),At.vertexUv3s=l.has(3),l.clear(),At}function x(p){let M=[];if(p.shaderID?M.push(p.shaderID):(M.push(p.customVertexShaderID),M.push(p.customFragmentShaderID)),p.defines!==void 0)for(let I in p.defines)M.push(I),M.push(p.defines[I]);return p.isRawShaderMaterial===!1&&(g(M,p),m(M,p)),M.push(p.customProgramCacheKey),M.join()}function g(p,M){p.push(M.precision),p.push(M.outputColorSpace),p.push(M.envMapMode),p.push(M.envMapPMREM),p.push(M.envMapMaxLod),p.push(M.envMapSize),p.push(M.mapUv),p.push(M.alphaMapUv),p.push(M.lightMapUv),p.push(M.aoMapUv),p.push(M.bumpMapUv),p.push(M.normalMapUv),p.push(M.displacementMapUv),p.push(M.emissiveMapUv),p.push(M.metalnessMapUv),p.push(M.roughnessMapUv),p.push(M.anisotropyMapUv),p.push(M.clearcoatMapUv),p.push(M.clearcoatNormalMapUv),p.push(M.clearcoatRoughnessMapUv),p.push(M.diffuseRoughnessMapUv),p.push(M.iridescenceMapUv),p.push(M.iridescenceThicknessMapUv),p.push(M.sheenColorMapUv),p.push(M.sheenRoughnessMapUv),p.push(M.specularMapUv),p.push(M.specularColorMapUv),p.push(M.specularIntensityMapUv),p.push(M.transmissionMapUv),p.push(M.thicknessMapUv),p.push(M.combine),p.push(M.fogExp2),p.push(M.sizeAttenuation),p.push(M.morphTargetsCount),p.push(M.numSunLights),p.push(M.numDirLights),p.push(M.numPointLights),p.push(M.numSpotLights),p.push(M.numSpotLightMaps),p.push(M.numHemiLights),p.push(M.numRectAreaLights),p.push(M.numSunLightShadows),p.push(M.numDirLightShadows),p.push(M.numPointLightShadows),p.push(M.numSpotLightShadows),p.push(M.numSpotLightShadowsWithMaps),p.push(M.numLightProbeGrids),p.push(M.shadowMapType),p.push(M.toneMapping),p.push(M.numClippingPlanes),p.push(M.numClipIntersection),p.push(M.depthPacking)}function m(p,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function S(p){let M=h[p.type],I;if(M){let R=kn[M];I=Gh.clone(R.uniforms)}else I=p.uniforms;return I}function T(p,M){let I=u.get(M);return I!==void 0?++I.usedTimes:(I=new p2(i,M,p,s),c.push(I),u.set(M,I)),I}function b(p){if(--p.usedTimes===0){let M=c.indexOf(p);c[M]=c[c.length-1],c.pop(),u.delete(p.cacheKey),p.destroy()}}function A(p){o.remove(p)}function w(){o.dispose()}return{getParameters:_,getProgramCacheKey:x,getUniforms:S,acquireProgram:T,releaseProgram:b,releaseShaderCache:A,programs:c,dispose:w}}function x2(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function v2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ou(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function lu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,_,x,g,m){let S=i[t];return S===void 0?(S={id:h.id,object:h,geometry:f,material:_,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=S):(S.id=h.id,S.object=h,S.geometry=f,S.material=_,S.materialVariant=a(h),S.groupOrder=x,S.renderOrder=h.renderOrder,S.z=g,S.group=m),t++,S}function l(h,f,_,x,g,m,S){S.reversedDepth===!0&&(g=-g);let T=o(h,f,_,x,g,m);_.transmission>0?n.push(T):_.transparent===!0?s.push(T):e.push(T)}function c(h,f,_,x,g,m){let S=o(h,f,_,x,g,m);_.transmission>0?n.unshift(S):_.transparent===!0?s.unshift(S):e.unshift(S)}function u(h,f){e.length>1&&e.sort(h||v2),n.length>1&&n.sort(f||ou),s.length>1&&s.sort(f||ou)}function d(){for(let h=t,f=i.length;h<f;h++){let _=i[h];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:u}}function y2(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new lu,i.set(n,[a])):s>=r.length?(a=new lu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function M2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Wt};break;case"SpotLight":e={position:new U,direction:new U,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function S2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b2=0;function w2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function E2(i){let t=new M2,e=S2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new ue,a=new ue;function o(c){let u=0,d=0,h=0,f=0,_=0,x=0,g=0,m=0,S=0,T=0,b=0,A=0,w=0,p=0,M=0,I=0;c.sort(w2);for(let N=0,O=c.length;N<O;N++){let P=c[N],F=P.color,V=P.intensity,J=P.distance,H=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===gi?H=P.shadow.map.texture:H=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)u+=F.r*V,d+=F.g*V,h+=F.b*V;else if(P.isSunLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=e.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[_]=j,n.sunShadowMap[_]=H;let ot=X.getViewportCount();for(let Mt=0;Mt<ot;Mt++)n.sunShadowMatrix[x+Mt]=X.getMatrix(Mt),n.sunShadowCascade[x+Mt]=X._cascadeData[Mt];x+=ot,_++}n.sun[f]=Q,f++}else if(P.isDirectionalLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let X=P.shadow,j=e.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.directionalShadow[g]=j,n.directionalShadowMap[g]=H,n.directionalShadowMatrix[g]=P.shadow.matrix,A++}n.directional[g]=Q,g++}else if(P.isSpotLight){let Q=t.get(P);Q.position.setFromMatrixPosition(P.matrixWorld),Q.color.copy(F).multiplyScalar(V),Q.distance=J,Q.coneCos=Math.cos(P.angle),Q.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Q.decay=P.decay,n.spot[S]=Q;let X=P.shadow;if(P.map&&(n.spotLightMap[M]=P.map,M++,X.updateMatrices(P),P.castShadow&&I++),n.spotLightMatrix[S]=X.matrix,P.castShadow){let j=e.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,n.spotShadow[S]=j,n.spotShadowMap[S]=H,p++}S++}else if(P.isRectAreaLight){let Q=t.get(P);Q.color.copy(F).multiplyScalar(V),Q.halfWidth.set(P.width*.5,0,0),Q.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=Q,T++}else if(P.isPointLight){let Q=t.get(P);if(Q.color.copy(P.color).multiplyScalar(P.intensity),Q.distance=P.distance,Q.decay=P.decay,P.castShadow){let X=P.shadow,j=e.get(P);j.shadowIntensity=X.intensity,j.shadowBias=X.bias,j.shadowNormalBias=X.normalBias,j.shadowRadius=X.radius,j.shadowMapSize=X.mapSize,j.shadowCameraNear=X.camera.near,j.shadowCameraFar=X.camera.far,n.pointShadow[m]=j,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=P.shadow.matrix,w++}n.point[m]=Q,m++}else if(P.isHemisphereLight){let Q=t.get(P);Q.skyColor.copy(P.color).multiplyScalar(V),Q.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[b]=Q,b++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==f||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==S||R.rectAreaLength!==T||R.hemiLength!==b||R.numSunShadows!==_||R.numDirectionalShadows!==A||R.numPointShadows!==w||R.numSpotShadows!==p||R.numSpotMaps!==M)&&(n.sun.length=f,n.directional.length=g,n.spot.length=S,n.rectArea.length=T,n.point.length=m,n.hemi.length=b,n.sunShadow.length=_,n.sunShadowMap.length=_,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=p,n.spotShadowMap.length=p,n.spotLightMatrix.length=p+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=f,R.directionalLength=g,R.pointLength=m,R.spotLength=S,R.rectAreaLength=T,R.hemiLength=b,R.numSunShadows=_,R.numDirectionalShadows=A,R.numPointShadows=w,R.numSpotShadows=p,R.numSpotMaps=M,n.version=b2++)}function l(c,u){let d=0,h=0,f=0,_=0,x=0,g=0,m=u.matrixWorldInverse;for(let S=0,T=c.length;S<T;S++){let b=c[S];if(b.isSunLight){let A=n.sun[d];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),d++}else if(b.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),h++}else if(b.isSpotLight){let A=n.spot[_];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),_++}else if(b.isRectAreaLight){let A=n.rectArea[x];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(b.width*.5,0,0),A.halfHeight.set(0,b.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(b.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(b.matrixWorld),A.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(b.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function cu(i){let t=new E2(i),e=[],n=[],s=[];function r(d){u.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function T2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new cu(i),t.set(s,[o])):r>=a.length?(o=new cu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var A2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R2=`uniform sampler2D shadow_pass;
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
}`,C2=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],I2=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],hu=new ue,ir=new U,Wl=new U;function P2(i,t,e){let n=new Ui,s=new Bt,r=new Bt,a=new ee,o=new ia,l=new sa,c={},u=e.maxTextureSize,d={[hn]:Xe,[Xe]:hn,[Ne]:Ne},h=new fe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:A2,fragmentShader:R2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;let _=new Ce;_.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Kt(_,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qs;let m=this.type;this.render=function(w,p,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===ah&&(Ut("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=qs);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Fi),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let P=m!==this.type;P&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=w.length;F<V;F++){let J=w[F],H=J.shadow;if(H===void 0){Ut("WebGLShadowMap:",J,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let X=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=X,H.map===null||P===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===fs){if(J.isPointLight){Ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new Qe(s.x,s.y,{format:gi,type:Tn,minFilter:Le,magFilter:Le,generateMipmaps:!1}),H.map.texture.name=J.name+".shadowMap",H.map.depthTexture=new Jn(s.x,s.y,un),H.map.depthTexture.name=J.name+".shadowMapDepth",H.map.depthTexture.format=Nn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=de,H.map.depthTexture.magFilter=de}else J.isPointLight?(H.map=new rr(s.x),H.map.depthTexture=new zs(s.x,En)):(H.map=new Qe(s.x,s.y),H.map.depthTexture=new Jn(s.x,s.y,En)),H.map.depthTexture.name=J.name+".shadowMap",H.map.depthTexture.format=Nn,this.type===qs?(H.map.depthTexture.compareFunction=X?Il:Cl,H.map.depthTexture.minFilter=Le,H.map.depthTexture.magFilter=Le):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=de,H.map.depthTexture.magFilter=de);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let j=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();J.isPointLight!==!0&&H.updateMatrices(J,M);let ot=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:M.layers;for(let Mt=0;Mt<j;Mt++){let zt=H.getCamera(Mt);if(J.isPointLight){let Z=H.camera,ft=H.matrix,St=J.distance||Z.far;St!==Z.far&&(Z.far=St,Z.updateProjectionMatrix()),ir.setFromMatrixPosition(J.matrixWorld),Z.position.copy(ir),Wl.copy(Z.position),Wl.add(C2[Mt]),Z.up.copy(I2[Mt]),Z.lookAt(Wl),Z.updateMatrixWorld(),ft.makeTranslation(-ir.x,-ir.y,-ir.z),hu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(hu,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,Mt),i.clear();else{Mt===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(Mt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}n=H.getFrustum(Mt),b(p,M,zt,J,ot,this.type)}H.isPointLightShadow!==!0&&this.type===fs&&S(H,M),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,N)};function S(w,p){let M=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Qe(s.x,s.y,{format:gi,type:Tn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(p,null,M,h,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(p,null,M,f,x,null)}function T(w,p,M,I){let R=null,N=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let O=R.uuid,P=p.uuid,F=c[O];F===void 0&&(F={},c[O]=F);let V=F[P];V===void 0&&(V=R.clone(),F[P]=V,p.addEventListener("dispose",A)),R=V}if(R.visible=p.visible,R.wireframe=p.wireframe,I===fs?R.side=p.shadowSide!==null?p.shadowSide:p.side:R.side=p.shadowSide!==null?p.shadowSide:d[p.side],R.alphaMap=p.alphaMap,R.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,R.map=p.map,R.clipShadows=p.clipShadows,R.clippingPlanes=p.clippingPlanes,R.clipIntersection=p.clipIntersection,R.displacementMap=p.displacementMap,R.displacementScale=p.displacementScale,R.displacementBias=p.displacementBias,R.wireframeLinewidth=p.wireframeLinewidth,R.linewidth=p.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=M}return R}function b(w,p,M,I,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===fs)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=t.update(w),V=w.material;if(Array.isArray(V)){let J=F.groups;for(let H=0,Q=J.length;H<Q;H++){let X=J[H],j=V[X.materialIndex];if(j&&j.visible){let ot=T(w,j,I,N);w.onBeforeShadow(i,w,p,M,F,ot,X),i.renderBufferDirect(M,null,F,ot,w,X),w.onAfterShadow(i,w,p,M,F,ot,X)}}}else if(V.visible){let J=T(w,V,I,N);w.onBeforeShadow(i,w,p,M,F,J,null),i.renderBufferDirect(M,null,F,J,w,null),w.onAfterShadow(i,w,p,M,F,J,null)}}let P=w.children;for(let F=0,V=P.length;F<V;F++)b(P[F],p,M,I,R,N)}function A(w){w.target.removeEventListener("dispose",A);for(let M in c){let I=c[M],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function L2(i,t){function e(){let C=!1,q=new ee,et=null,it=new ee(0,0,0,0);return{setMask:function(dt){et!==dt&&!C&&(i.colorMask(dt,dt,dt,dt),et=dt)},setLocked:function(dt){C=dt},setClear:function(dt,gt,Dt,nt,Gt){Gt===!0&&(dt*=nt,gt*=nt,Dt*=nt),q.set(dt,gt,Dt,nt),it.equals(q)===!1&&(i.clearColor(dt,gt,Dt,nt),it.copy(q))},reset:function(){C=!1,et=null,it.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,et=null,it=null,dt=null;return{setReversed:function(gt){if(q!==gt){let Dt=t.get("EXT_clip_control");gt?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),q=gt;let nt=dt;dt=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(gt){gt?pt(i.DEPTH_TEST):k(i.DEPTH_TEST)},setMask:function(gt){et!==gt&&!C&&(i.depthMask(gt),et=gt)},setFunc:function(gt){if(q&&(gt=Oh[gt]),it!==gt){switch(gt){case Gr:i.depthFunc(i.NEVER);break;case Vr:i.depthFunc(i.ALWAYS);break;case Hr:i.depthFunc(i.LESS);break;case ns:i.depthFunc(i.LEQUAL);break;case Wr:i.depthFunc(i.EQUAL);break;case Xr:i.depthFunc(i.GEQUAL);break;case qr:i.depthFunc(i.GREATER);break;case Yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=gt}},setLocked:function(gt){C=gt},setClear:function(gt){dt!==gt&&(dt=gt,q&&(gt=1-gt),i.clearDepth(gt))},reset:function(){C=!1,et=null,it=null,dt=null,q=!1}}}function s(){let C=!1,q=null,et=null,it=null,dt=null,gt=null,Dt=null,nt=null,Gt=null;return{setTest:function(At){C||(At?pt(i.STENCIL_TEST):k(i.STENCIL_TEST))},setMask:function(At){q!==At&&!C&&(i.stencilMask(At),q=At)},setFunc:function(At,_t,Vt){(et!==At||it!==_t||dt!==Vt)&&(i.stencilFunc(At,_t,Vt),et=At,it=_t,dt=Vt)},setOp:function(At,_t,Vt){(gt!==At||Dt!==_t||nt!==Vt)&&(i.stencilOp(At,_t,Vt),gt=At,Dt=_t,nt=Vt)},setLocked:function(At){C=At},setClear:function(At){Gt!==At&&(i.clearStencil(At),Gt=At)},reset:function(){C=!1,q=null,et=null,it=null,dt=null,gt=null,Dt=null,nt=null,Gt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},d={},h={},f=new WeakMap,_=[],x=null,g=!1,m=null,S=null,T=null,b=null,A=null,w=null,p=null,M=new Wt(0,0,0),I=0,R=!1,N=null,O=null,P=null,F=null,V=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(X)[1]),H=Q>=1):X.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),H=Q>=2);let j=null,ot={},Mt=i.getParameter(i.SCISSOR_BOX),zt=i.getParameter(i.VIEWPORT),Z=new ee().fromArray(Mt),ft=new ee().fromArray(zt);function St(C,q,et,it){let dt=new Uint8Array(4),gt=i.createTexture();i.bindTexture(C,gt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Dt=0;Dt<et;Dt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(q+Dt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return gt}let Rt={};Rt[i.TEXTURE_2D]=St(i.TEXTURE_2D,i.TEXTURE_2D,1),Rt[i.TEXTURE_CUBE_MAP]=St(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Rt[i.TEXTURE_2D_ARRAY]=St(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Rt[i.TEXTURE_3D]=St(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pt(i.DEPTH_TEST),a.setFunc(ns),le(!1),fn(ll),pt(i.CULL_FACE),ie(Fi);function pt(C){u[C]!==!0&&(i.enable(C),u[C]=!0)}function k(C){u[C]!==!1&&(i.disable(C),u[C]=!1)}function mt(C,q){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===q&&h[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),h[i.DRAW_FRAMEBUFFER]=q,h[i.READ_FRAMEBUFFER]=q,!0):h[C]===q?!1:(i.bindFramebuffer(C,q),h[C]=q,!0)}function st(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function xt(C,q){let et=_,it=!1;if(C){et=f.get(q),et===void 0&&(et=[],f.set(q,et));let dt=C.textures;if(et.length!==dt.length||et[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Dt=dt.length;gt<Dt;gt++)et[gt]=i.COLOR_ATTACHMENT0+gt;et.length=dt.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function kt(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let Pt={[Oi]:i.FUNC_ADD,[oh]:i.FUNC_SUBTRACT,[lh]:i.FUNC_REVERSE_SUBTRACT};Pt[ch]=i.MIN,Pt[hh]=i.MAX;let pe={[uh]:i.ZERO,[va]:i.ONE,[dh]:i.SRC_COLOR,[ul]:i.SRC_ALPHA,[xh]:i.SRC_ALPHA_SATURATE,[gh]:i.DST_COLOR,[ph]:i.DST_ALPHA,[fh]:i.ONE_MINUS_SRC_COLOR,[Ys]:i.ONE_MINUS_SRC_ALPHA,[_h]:i.ONE_MINUS_DST_COLOR,[mh]:i.ONE_MINUS_DST_ALPHA,[vh]:i.CONSTANT_COLOR,[yh]:i.ONE_MINUS_CONSTANT_COLOR,[Mh]:i.CONSTANT_ALPHA,[Sh]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(C,q,et,it,dt,gt,Dt,nt,Gt,At){if(C===Fi){g===!0&&(k(i.BLEND),g=!1);return}if(g===!1&&(pt(i.BLEND),g=!0),C!==xa){if(C!==m||At!==R){if((S!==Oi||A!==Oi)&&(i.blendEquation(i.FUNC_ADD),S=Oi,A=Oi),At)switch(C){case ps:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFunc(i.ONE,i.ONE);break;case cl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",C);break}else switch(C){case ps:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case cl:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case hl:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",C);break}T=null,b=null,w=null,p=null,M.set(0,0,0),I=0,m=C,R=At}return}dt=dt||q,gt=gt||et,Dt=Dt||it,(q!==S||dt!==A)&&(i.blendEquationSeparate(Pt[q],Pt[dt]),S=q,A=dt),(et!==T||it!==b||gt!==w||Dt!==p)&&(i.blendFuncSeparate(pe[et],pe[it],pe[gt],pe[Dt]),T=et,b=it,w=gt,p=Dt),(nt.equals(M)===!1||Gt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,Gt),M.copy(nt),I=Gt),m=C,R=!1}function ke(C,q){C.side===Ne?k(i.CULL_FACE):pt(i.CULL_FACE);let et=C.side===Xe;q&&(et=!et),le(et),C.blending===ps&&C.transparent===!1?ie(Fi):ie(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let it=C.stencilWrite;o.setTest(it),it&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ze(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?pt(i.SAMPLE_ALPHA_TO_COVERAGE):k(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function fn(C){C!==sh?(pt(i.CULL_FACE),C!==O&&(C===ll?i.cullFace(i.BACK):C===rh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):k(i.CULL_FACE),O=C}function Pe(C){C!==P&&(H&&i.lineWidth(C),P=C)}function Ze(C,q,et){C?(pt(i.POLYGON_OFFSET_FILL),(F!==q||V!==et)&&(F=q,V=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):k(i.POLYGON_OFFSET_FILL)}function rn(C){C?pt(i.SCISSOR_TEST):k(i.SCISSOR_TEST)}function an(C){C===void 0&&(C=i.TEXTURE0+J-1),j!==C&&(i.activeTexture(C),j=C)}function D(C,q,et){et===void 0&&(j===null?et=i.TEXTURE0+J-1:et=j);let it=ot[et];it===void 0&&(it={type:void 0,texture:void 0},ot[et]=it),(it.type!==C||it.texture!==q)&&(j!==et&&(i.activeTexture(et),j=et),i.bindTexture(C,q||Rt[C]),it.type=C,it.texture=q)}function on(){let C=ot[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ce(){try{i.compressedTexImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function he(){try{i.compressedTexImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function lt(){try{i.texSubImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function be(){try{i.texSubImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function E(){try{i.texStorage2D(...arguments)}catch(C){It("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){It("WebGLState:",C)}}function B(){try{i.texImage2D(...arguments)}catch(C){It("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){It("WebGLState:",C)}}function K(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function rt(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function ct(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function Y(C){ft.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),ft.copy(C))}function $(C,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(C);it===void 0&&(it=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,it,it),et.set(C,it))}function at(C,q,et){let dt=c.get(q).get(C);l[dt]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,dt,et),l[dt]=et)}function bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},d={},j=null,ot={},h={},l={},f=new WeakMap,_=[],x=null,g=!1,m=null,S=null,T=null,b=null,A=null,w=null,p=null,M=new Wt(0,0,0),I=0,R=!1,N=null,O=null,P=null,F=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pt,disable:k,bindFramebuffer:mt,getBoundFramebuffer:st,drawBuffers:xt,useProgram:kt,setBlending:ie,setMaterial:ke,setFlipSided:le,setCullFace:fn,setLineWidth:Pe,setPolygonOffset:Ze,setScissorTest:rn,activeTexture:an,bindTexture:D,unbindTexture:on,compressedTexImage2D:ce,compressedTexImage3D:he,texImage2D:B,texImage3D:tt,pixelStorei:rt,getParameter:K,updateUBOMapping:$,uniformBlockBinding:at,texStorage2D:E,texStorage3D:v,texSubImage2D:lt,texSubImage3D:be,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ot,scissor:ct,viewport:Y,reset:bt}}function D2(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,u=new WeakMap,d=new Set,h,f=new WeakMap,_=new Set,x=new FinalizationRegistry(E=>_.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,v){return g?new OffscreenCanvas(E,v):Rs("canvas")}function S(E,v,B){let tt=1,K=Ot(E);if((K.width>B||K.height>B)&&(tt=B/Math.max(K.width,K.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let rt=Math.floor(tt*K.width),ct=Math.floor(tt*K.height);h===void 0&&(h=m(rt,ct));let Y=v?m(rt,ct):h;return Y.width=rt,Y.height=ct,Y.getContext("2d").drawImage(E,0,0,rt,ct),Ut("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+rt+"x"+ct+")."),Y}else return"data"in E&&Ut("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),E;return E}function T(E){return E.type===un&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function b(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,v,B,tt,K,rt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||Ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=v;if(v===i.RED&&(B===i.FLOAT&&(Y=i.R32F),B===i.HALF_FLOAT&&(Y=i.R16F),B===i.UNSIGNED_BYTE&&(Y=i.R8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.R16_EXT),B===i.SHORT&&ct&&(Y=ct.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.R8UI),B===i.UNSIGNED_SHORT&&(Y=i.R16UI),B===i.UNSIGNED_INT&&(Y=i.R32UI),B===i.BYTE&&(Y=i.R8I),B===i.SHORT&&(Y=i.R16I),B===i.INT&&(Y=i.R32I)),v===i.RG&&(B===i.FLOAT&&(Y=i.RG32F),B===i.HALF_FLOAT&&(Y=i.RG16F),B===i.UNSIGNED_BYTE&&(Y=i.RG8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RG16_EXT),B===i.SHORT&&ct&&(Y=ct.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RG8UI),B===i.UNSIGNED_SHORT&&(Y=i.RG16UI),B===i.UNSIGNED_INT&&(Y=i.RG32UI),B===i.BYTE&&(Y=i.RG8I),B===i.SHORT&&(Y=i.RG16I),B===i.INT&&(Y=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGB16UI),B===i.UNSIGNED_INT&&(Y=i.RGB32UI),B===i.BYTE&&(Y=i.RGB8I),B===i.SHORT&&(Y=i.RGB16I),B===i.INT&&(Y=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Y=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Y=i.RGBA16UI),B===i.UNSIGNED_INT&&(Y=i.RGBA32UI),B===i.BYTE&&(Y=i.RGBA8I),B===i.SHORT&&(Y=i.RGBA16I),B===i.INT&&(Y=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGB16_EXT),B===i.SHORT&&ct&&(Y=ct.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(Y=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(Y=i.R11F_G11F_B10F)),v===i.RGBA){let $=rt?Ts:$t.getTransfer(K);B===i.FLOAT&&(Y=i.RGBA32F),B===i.HALF_FLOAT&&(Y=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Y=$===te?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&ct&&(Y=ct.RGBA16_EXT),B===i.SHORT&&ct&&(Y=ct.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(Y=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Y=i.RGB5_A1)}return(Y===i.R16F||Y===i.R32F||Y===i.RG16F||Y===i.RG32F||Y===i.RGBA16F||Y===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function p(E,v){let B;return E?v===null||v===En||v===Bi?B=i.DEPTH24_STENCIL8:v===un?B=i.DEPTH32F_STENCIL8:v===ms&&(B=i.DEPTH24_STENCIL8,Ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===En||v===Bi?B=i.DEPTH_COMPONENT24:v===un?B=i.DEPTH_COMPONENT32F:v===ms&&(B=i.DEPTH_COMPONENT16),B}function M(E,v){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==de&&E.minFilter!==Le?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function I(E){let v=new WeakRef(E);n.get(E).__ref=v,_.add(v),x.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(_.delete(v),x.unregister(v))}function N(E){P(E.target)}function O(E){F(E.target)}function P(E){E.removeEventListener("dispose",N),R(E),J(E),E.isVideoTexture&&u.delete(E),E.isHTMLTexture&&d.delete(E)}function F(E){E.removeEventListener("dispose",O),R(E),Q(E)}function V(){for(let E of _){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?F(v):P(v))}_.clear(),d.clear()}function J(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,tt=f.get(B);if(tt){let K=tt[v.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(E),Object.keys(tt).length===0&&f.delete(B)}n.remove(E)}function H(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,tt=f.get(B);delete tt[v.__cacheKey],a.memory.textures--}function Q(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&P(B),E.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(v.__webglFramebuffer[K]))for(let rt=0;rt<v.__webglFramebuffer[K].length;rt++)i.deleteFramebuffer(v.__webglFramebuffer[K][rt]);else i.deleteFramebuffer(v.__webglFramebuffer[K]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[K])}else{if(Array.isArray(v.__webglFramebuffer))for(let K=0;K<v.__webglFramebuffer.length;K++)i.deleteFramebuffer(v.__webglFramebuffer[K]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let K=0;K<v.__webglColorRenderbuffer.length;K++)v.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[K]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let tt=E.textures;for(let K=0,rt=tt.length;K<rt;K++){let ct=n.get(tt[K]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[K])}n.remove(E)}let X=0;function j(){X=0}function ot(){return X}function Mt(E){X=E}function zt(){let E=X;return E>=s.maxTextures&&Ut("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,E}function Z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function ft(E,v){let B=n.get(E);if(E.isVideoTexture&&be(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let tt=E.image;if(tt===null)Ut("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ut("WebGLRenderer: Texture marked for update but image is incomplete");else{ie(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function St(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ie(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Rt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ie(B,E,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function pt(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){ke(B,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let k={[li]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[$r]:i.MIRRORED_REPEAT},mt={[de]:i.NEAREST,[ya]:i.NEAREST_MIPMAP_NEAREST,[yl]:i.NEAREST_MIPMAP_LINEAR,[Le]:i.LINEAR,[Eh]:i.LINEAR_MIPMAP_NEAREST,[wn]:i.LINEAR_MIPMAP_LINEAR},st={[Ch]:i.NEVER,[Pl]:i.ALWAYS,[Ih]:i.LESS,[Cl]:i.LEQUAL,[Ph]:i.EQUAL,[Il]:i.GEQUAL,[Lh]:i.GREATER,[Dh]:i.NOTEQUAL};function xt(E,v){let B=v.magFilter,tt=v.minFilter;if(v.type===un&&v.format!==Nn&&v.format!==Bn&&t.has("OES_texture_float_linear")===!1&&((B!==de||tt!==de&&tt!==ya)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=de,tt=tt!==de&&tt!==Le&&v.mipmaps.length>0?ya:de),i.texParameteri(E,i.TEXTURE_WRAP_S,k[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,k[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,k[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,mt[B]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,mt[tt]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,st[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===de||v.minFilter!==yl&&v.minFilter!==wn||v.type===un&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function kt(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),I(v));let tt=v.source,K=f.get(tt);K===void 0&&(K={},f.set(tt,K));let rt=Z(v);if(rt!==E.__cacheKey){K[rt]===void 0&&(K[rt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),K[rt].usedTimes++;let ct=K[E.__cacheKey];ct!==void 0&&(K[E.__cacheKey].usedTimes--,ct.usedTimes===0&&H(v)),E.__cacheKey=rt,E.__webglTexture=K[rt].texture}return B}function Pt(E,v,B){return Math.floor(Math.floor(E/B)/v)}function pe(E,v,B,tt){let rt=E.updateRanges;if(rt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,tt,v.data);else{rt.sort((bt,C)=>bt.start-C.start);let ct=0;for(let bt=1;bt<rt.length;bt++){let C=rt[ct],q=rt[bt],et=C.start+C.count,it=Pt(q.start,v.width,4),dt=Pt(C.start,v.width,4);q.start<=et+1&&it===dt&&Pt(q.start+q.count-1,v.width,4)===it?C.count=Math.max(C.count,q.start+q.count-C.start):(++ct,rt[ct]=q)}rt.length=ct+1;let Y=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),at=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let bt=0,C=rt.length;bt<C;bt++){let q=rt[bt],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),dt=et%v.width,gt=Math.floor(et/v.width),Dt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt),e.texSubImage2D(i.TEXTURE_2D,0,dt,gt,Dt,nt,B,tt,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Y),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,at)}}function ie(E,v,B){let tt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(tt=i.TEXTURE_3D);let K=kt(E,v),rt=v.source;e.bindTexture(tt,E.__webglTexture,i.TEXTURE0+B);let ct=n.get(rt);if(rt.version!==ct.__version||K===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let nt=$t.getPrimaries($t.workingColorSpace),Gt=v.colorSpace===en?null:$t.getPrimaries(v.colorSpace),At=v.colorSpace===en||nt===Gt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=S(v.image,!1,s.maxTextureSize);$=Lt(v,$);let at=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),C=w(v.internalFormat,at,bt,v.normalized,v.colorSpace,v.isVideoTexture);xt(tt,v);let q,et=v.mipmaps,it=v.isVideoTexture!==!0,dt=ct.__version===void 0||K===!0,gt=rt.dataReady,Dt=M(v,$);if(v.isDepthTexture)C=p(v.format===Bn,v.type),dt&&(it?e.texStorage2D(i.TEXTURE_2D,1,C,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,at,bt,null));else if(v.isDataTexture)if(et.length>0){it&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],it?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,bt,q.data):e.texImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,at,bt,q.data);v.generateMipmaps=!1}else it?(dt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,$.width,$.height),gt&&pe(v,$,at,bt)):e.texImage2D(i.TEXTURE_2D,0,C,$.width,$.height,0,at,bt,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){it&&dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,et[0].width,et[0].height,$.depth);for(let nt=0,Gt=et.length;nt<Gt;nt++)if(q=et[nt],v.format!==An)if(at!==null)if(it){if(gt)if(v.layerUpdates.size>0){let At=Ol(q.width,q.height,v.format,v.type);for(let _t of v.layerUpdates){let Vt=q.data.subarray(_t*At/q.data.BYTES_PER_ELEMENT,(_t+1)*At/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,_t,q.width,q.height,1,at,Vt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,at,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,$.depth,0,q.data,0,0);else Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,$.depth,at,bt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,$.depth,0,at,bt,q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{it&&dt&&e.texStorage2D(i.TEXTURE_2D,Dt,C,et[0].width,et[0].height);for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],v.format!==An?at!==null?it?gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,q.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,at,bt,q.data):e.texImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,at,bt,q.data)}else if(v.isDataArrayTexture)if(it){if(dt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Dt,C,$.width,$.height,$.depth),gt)if(v.layerUpdates.size>0){let nt=Ol($.width,$.height,v.format,v.type);for(let Gt of v.layerUpdates){let At=$.data.subarray(Gt*nt/$.data.BYTES_PER_ELEMENT,(Gt+1)*nt/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Gt,$.width,$.height,1,at,bt,At)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,at,bt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,$.width,$.height,$.depth,0,at,bt,$.data);else if(v.isData3DTexture)it?(dt&&e.texStorage3D(i.TEXTURE_3D,Dt,C,$.width,$.height,$.depth),gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,at,bt,$.data)):e.texImage3D(i.TEXTURE_3D,0,C,$.width,$.height,$.depth,0,at,bt,$.data);else if(v.isFramebufferTexture){if(dt)if(it)e.texStorage2D(i.TEXTURE_2D,Dt,C,$.width,$.height);else{let nt=$.width,Gt=$.height;for(let At=0;At<Dt;At++)e.texImage2D(i.TEXTURE_2D,At,C,nt,Gt,0,at,bt,null),nt>>=1,Gt>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==nt){nt.appendChild($),d.add(v),nt.onpaint=Vt=>{let ye=Vt.changedElements;for(let pn of d)ye.includes(pn.image)&&(pn.needsUpdate=!0)},nt.requestPaint();return}let Gt;try{Gt=nt.getElementImageDefaultSize($)}catch(Vt){if(Vt.name!=="InvalidStateError")throw Vt;nt.requestPaint();return}let At=Math.ceil(Gt.width),_t=Math.ceil(Gt.height);if(At===0||_t===0)return;(dt||E.__width!==At||E.__height!==_t)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,At,_t,0,i.RGBA,i.UNSIGNED_BYTE,null),E.__width=At,E.__height=_t),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:At,height:_t}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&dt){let nt=Ot(et[0]);e.texStorage2D(i.TEXTURE_2D,Dt,C,nt.width,nt.height)}for(let nt=0,Gt=et.length;nt<Gt;nt++)q=et[nt],it?gt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at,bt,q):e.texImage2D(i.TEXTURE_2D,nt,C,at,bt,q);v.generateMipmaps=!1}else if(it){if(dt){let nt=Ot($);e.texStorage2D(i.TEXTURE_2D,Dt,C,nt.width,nt.height)}gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at,bt,$)}else e.texImage2D(i.TEXTURE_2D,0,C,at,bt,$);T(v)&&v.mipmapsAutoUpdate===!0&&b(tt),ct.__version=rt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function ke(E,v,B){if(v.image.length!==6)return;let tt=kt(E,v),K=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let rt=n.get(K);if(K.version!==rt.__version||tt===!0){e.activeTexture(i.TEXTURE0+B);let ct=$t.getPrimaries($t.workingColorSpace),Y=v.colorSpace===en?null:$t.getPrimaries(v.colorSpace),$=v.colorSpace===en||ct===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let at=v.isCompressedTexture||v.image[0].isCompressedTexture,bt=v.image[0]&&v.image[0].isDataTexture,C=[];for(let _t=0;_t<6;_t++)!at&&!bt?C[_t]=S(v.image[_t],!0,s.maxCubemapSize):C[_t]=bt?v.image[_t].image:v.image[_t],C[_t]=Lt(v,C[_t]);let q=C[0],et=r.convert(v.format,v.colorSpace),it=r.convert(v.type),dt=w(v.internalFormat,et,it,v.normalized,v.colorSpace),gt=v.isVideoTexture!==!0,Dt=rt.__version===void 0||tt===!0,nt=K.dataReady,Gt=M(v,q);xt(i.TEXTURE_CUBE_MAP,v);let At;if(v.isDepthTexture){if(dt=p(v.format===Bn,v.type),Dt)if(gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,dt,q.width,q.height);else for(let _t=0;_t<6;_t++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,dt,q.width,q.height,0,et,it,null)}else if(at){gt&&Dt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,q.width,q.height);for(let _t=0;_t<6;_t++){At=C[_t].mipmaps;for(let Vt=0;Vt<At.length;Vt++){let ye=At[Vt];v.format!==An?et!==null?gt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,ye.width,ye.height,et,ye.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,dt,ye.width,ye.height,0,ye.data):Ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,0,0,ye.width,ye.height,et,it,ye.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt,dt,ye.width,ye.height,0,et,it,ye.data)}}}else{if(At=v.mipmaps,gt&&Dt){At.length>0&&Gt++;let _t=Ot(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Gt,dt,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(bt){gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,C[_t].width,C[_t].height,et,it,C[_t].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,dt,C[_t].width,C[_t].height,0,et,it,C[_t].data);for(let Vt=0;Vt<At.length;Vt++){let pn=At[Vt].image[_t].image;gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,pn.width,pn.height,et,it,pn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,dt,pn.width,pn.height,0,et,it,pn.data)}}else{gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,et,it,C[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,dt,et,it,C[_t]);for(let Vt=0;Vt<At.length;Vt++){let ye=At[Vt];gt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,0,0,et,it,ye.image[_t]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Vt+1,dt,et,it,ye.image[_t])}}}T(v)&&v.mipmapsAutoUpdate===!0&&b(i.TEXTURE_CUBE_MAP),rt.__version=K.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function le(E,v,B,tt,K,rt){let ct=r.convert(B.format,B.colorSpace),Y=r.convert(B.type),$=w(B.internalFormat,ct,Y,B.normalized,B.colorSpace),at=n.get(v),bt=n.get(B);if(bt.__renderTarget=v,!at.__hasExternalTextures){let C=Math.max(1,v.width>>rt),q=Math.max(1,v.height>>rt);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,rt,$,C,q,v.depth,0,ct,Y,null):e.texImage2D(K,rt,$,C,q,0,ct,Y,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),lt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,K,bt.__webglTexture,0,he(v)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,K,bt.__webglTexture,rt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fn(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let tt=v.depthTexture,K=tt&&tt.isDepthTexture?tt.type:null,rt=p(v.stencilBuffer,K),ct=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;lt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),rt,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),rt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,rt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,E)}else{let tt=v.textures;for(let K=0;K<tt.length;K++){let rt=tt[K],ct=r.convert(rt.format,rt.colorSpace),Y=r.convert(rt.type),$=w(rt.internalFormat,ct,Y,rt.normalized,rt.colorSpace);lt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),$,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(E,v,B){let tt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(v.depthTexture);K.__renderTarget=v;let rt=tt?v.depthTexture.image[0]:v.depthTexture.image;(!K.__webglTexture||rt.width!==v.width||rt.height!==v.height)&&(rt.width=v.width,rt.height=v.height,v.depthTexture.needsUpdate=!0),tt?pt(v.depthTexture,0):ft(v.depthTexture,0);let ct=K.__webglTexture,Y=he(v),$=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,at=v.depthTexture.format===Bn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===Nn)lt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,ct,0);else if(v.depthTexture.format===Bn)lt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,$,ct,0,Y):i.framebufferTexture2D(i.FRAMEBUFFER,at,$,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ze(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),tt){let K=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,tt.removeEventListener("dispose",K)};tt.addEventListener("dispose",K),v.__depthDisposeCallback=K}v.__boundDepthTexture=tt}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let tt=0;tt<6;tt++)Pe(v.__webglFramebuffer[tt],E,tt);else E.texture.mipmaps.length>0?Pe(v.__webglFramebuffer[0],E,0):Pe(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[tt]),v.__webglDepthbuffer[tt]===void 0)v.__webglDepthbuffer[tt]=i.createRenderbuffer(),fn(v.__webglDepthbuffer[tt],E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),fn(v.__webglDepthbuffer,E,!1);else{let K=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,rt),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,rt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(E,v,B){let tt=n.get(E);v!==void 0&&le(tt.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Ze(E)}function an(E){let v=E.texture,B=n.get(E),tt=n.get(v);E.addEventListener("dispose",O),I(E);let K=E.textures,rt=E.isWebGLCubeRenderTarget===!0,ct=K.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=v.version,a.memory.textures++),rt){B.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0){B.__webglFramebuffer[Y]=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[Y][$]=i.createFramebuffer()}else B.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let Y=0;Y<v.mipmaps.length;Y++)B.__webglFramebuffer[Y]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(ct)for(let Y=0,$=K.length;Y<$;Y++){let at=n.get(K[Y]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&lt(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let Y=0;Y<K.length;Y++){let $=K[Y];B.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[Y]);let at=r.convert($.format,$.colorSpace),bt=r.convert($.type),C=w($.internalFormat,at,bt,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),q=he(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,B.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),fn(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(rt){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,v);for(let Y=0;Y<6;Y++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)le(B.__webglFramebuffer[Y][$],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,$);else le(B.__webglFramebuffer[Y],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);T(v)?b(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let Y=0,$=K.length;Y<$;Y++){let at=K[Y],bt=n.get(at),C=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,bt.__webglTexture),xt(C,at),le(B.__webglFramebuffer,E,at,i.COLOR_ATTACHMENT0+Y,C,0),T(at)&&b(C)}e.unbindTexture()}else{let Y=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Y=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Y,tt.__webglTexture),xt(Y,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)le(B.__webglFramebuffer[$],E,v,i.COLOR_ATTACHMENT0,Y,$);else le(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,Y,0);T(v)?b(Y):v.mipmaps.length>0&&i.texParameteri(Y,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Ze(E)}function D(E){let v=E.textures;for(let B=0,tt=v.length;B<tt;B++){let K=v[B];if(T(K)&&K.mipmapsAutoUpdate===!0){let rt=A(E),ct=n.get(K).__webglTexture;e.bindTexture(rt,ct),b(rt),e.unbindTexture()}}}let on=[];function ce(E){if(E.samples>0){if(lt(E)===!1){let v=E.textures,B=E.width,tt=E.height,K=i.COLOR_BUFFER_BIT,rt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(E),Y=v.length>1;if(Y)for(let at=0;at<v.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let at=0;at<v.length;at++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let bt=n.get(v[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,bt,0)}i.blitFramebuffer(0,0,B,tt,0,0,B,tt,K,i.NEAREST),l===!0&&(on.length=0,on.push(i.COLOR_ATTACHMENT0+at),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&on.push(rt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,on))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let at=0;at<v.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,ct.__webglColorRenderbuffer[at]);let bt=n.get(v[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function he(E){return Math.min(s.maxSamples,E.samples)}function lt(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function be(E){let v=a.render.frame;u.get(E)!==v&&(u.set(E,v),E.update())}function Lt(E,v){let B=E.colorSpace,tt=E.format,K=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Un&&B!==en&&($t.getTransfer(B)===te?(tt!==An||K!==tn)&&Ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",B)),v}function Ot(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=zt,this.resetTextureUnits=j,this.getTextureUnits=ot,this.setTextureUnits=Mt,this.setTexture2D=ft,this.setTexture2DArray=St,this.setTexture3D=Rt,this.setTextureCube=pt,this.rebindTextures=rn,this.setupRenderTarget=an,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=ce,this.setupDepthRenderbuffer=Ze,this.setupFrameBufferTexture=le,this.useMultisampledRTT=lt,this.dispose=V}function N2(i,t){function e(n,s=en){let r,a=$t.getTransfer(s);if(n===tn)return i.UNSIGNED_BYTE;if(n===Sa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ba)return i.UNSIGNED_SHORT_5_5_5_1;if(n===bl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ml)return i.BYTE;if(n===Sl)return i.SHORT;if(n===ms)return i.UNSIGNED_SHORT;if(n===Ma)return i.INT;if(n===En)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===El)return i.ALPHA;if(n===Tl)return i.RGB;if(n===An)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===Bn)return i.DEPTH_STENCIL;if(n===Al)return i.RED;if(n===wa)return i.RED_INTEGER;if(n===gi)return i.RG;if(n===Ea)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Ks||n===Qs||n===js||n===tr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ks)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ks)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===js)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ra||n===Ca||n===Ia)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ia)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===La||n===Da||n===Na||n===Ua||n===er||n===Fa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===La)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Da)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Na)return r.COMPRESSED_R11_EAC;if(n===Ua)return r.COMPRESSED_SIGNED_R11_EAC;if(n===er)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ba||n===za||n===ka||n===Ga||n===Va||n===Ha||n===Wa||n===Xa||n===qa||n===Ya||n===$a||n===Za||n===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ba)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ga)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ha)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ya)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Za)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ja)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Qa||n===ja)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ja)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===to||n===eo||n===nr||n===no)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===to)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===nr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===no)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Bi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U2=`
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

}`,Ql=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fe({vertexShader:U2,fragmentShader:F2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jl=class extends Fn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,_=null,x=typeof XRWebGLBinding<"u",g=new Ql,m={},S=e.getContextAttributes(),T=null,b=null,A=[],w=[],p=new Bt,M=null,I=null,R=new He;R.viewport=new ee;let N=new He;N.viewport=new ee;let O=[R,N],P=new ga,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ft=A[Z];return ft===void 0&&(ft=new as,A[Z]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(Z){let ft=A[Z];return ft===void 0&&(ft=new as,A[Z]=ft),ft.getGripSpace()},this.getHand=function(Z){let ft=A[Z];return ft===void 0&&(ft=new as,A[Z]=ft),ft.getHandSpace()};function J(Z){let ft=w.indexOf(Z.inputSource);if(ft===-1)return;let St=A[ft];St!==void 0&&(St.update(Z.inputSource,Z.frame,c||a),St.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",J),s.removeEventListener("selectstart",J),s.removeEventListener("selectend",J),s.removeEventListener("squeeze",J),s.removeEventListener("squeezestart",J),s.removeEventListener("squeezeend",J),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<A.length;Z++){let ft=w[Z];ft!==null&&(w[Z]=null,A[Z].disconnect(ft))}F=null,V=null,g.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(T),f=null,h=null,d=null,s=null,b=null,zt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(p.width,p.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=t.getRenderTarget(),s.addEventListener("select",J),s.addEventListener("selectstart",J),s.addEventListener("selectend",J),s.addEventListener("squeeze",J),s.addEventListener("squeezestart",J),s.addEventListener("squeezeend",J),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),S.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(p),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Rt=null,pt=null;S.depth&&(pt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,St=S.stencil?Bn:Nn,Rt=S.stencil?Bi:En);let k={colorFormat:e.RGBA8,depthFormat:pt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(k),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new Qe(h.textureWidth,h.textureHeight,{format:An,type:tn,depthTexture:new Jn(h.textureWidth,h.textureHeight,Rt,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let St={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,St),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Qe(f.framebufferWidth,f.framebufferHeight,{format:An,type:tn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),zt.setContext(s),zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(Z){for(let ft=0;ft<Z.removed.length;ft++){let St=Z.removed[ft],Rt=w.indexOf(St);Rt>=0&&(w[Rt]=null,A[Rt].disconnect(St))}for(let ft=0;ft<Z.added.length;ft++){let St=Z.added[ft],Rt=w.indexOf(St);if(Rt===-1){for(let k=0;k<A.length;k++)if(k>=w.length){w.push(St),Rt=k;break}else if(w[k]===null){w[k]=St,Rt=k;break}if(Rt===-1)break}let pt=A[Rt];pt&&pt.connect(St)}}function X(Z,ft){ft===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ft.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ft=Z.near,St=Z.far;g.texture!==null&&(g.depthNear>0&&(ft=g.depthNear),g.depthFar>0&&(St=g.depthFar)),P.near=N.near=R.near=ft,P.far=N.far=R.far=St,(F!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,V=P.far),P.layers.mask=Z.layers.mask|6,R.layers.mask=P.layers.mask&-5,N.layers.mask=P.layers.mask&-3;let Rt=Z.parent,pt=P.cameras;X(P,Rt);for(let k=0;k<pt.length;k++)X(pt[k],Rt);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,P,Rt)};function j(Z,ft,St){St===null?Z.matrix.copy(ft.matrixWorld):(Z.matrix.copy(St.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ft.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ft.projectionMatrix),Z.projectionMatrixInverse.copy(ft.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Jr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(Z){l=Z,h!==null&&(h.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Z){return m[Z]};let ot=null;function Mt(Z,ft){if(u=ft.getViewerPose(c||a),_=ft,u!==null){let St=u.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let Rt=!1;St.length!==P.cameras.length&&(P.cameras.length=0,Rt=!0);for(let st=0;st<St.length;st++){let xt=St[st],kt=null;if(f!==null)kt=f.getViewport(xt);else{let pe=d.getViewSubImage(h,xt);kt=pe.viewport,st===0&&(t.setRenderTargetTextures(b,pe.colorTexture,pe.depthStencilTexture),t.setRenderTarget(b))}let Pt=O[st];Pt===void 0&&(Pt=new He,Pt.layers.enable(st),Pt.viewport=new ee,O[st]=Pt),Pt.matrix.fromArray(xt.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(xt.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(kt.x,kt.y,kt.width,kt.height),st===0&&(P.matrix.copy(Pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Rt===!0&&P.cameras.push(Pt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let st=d.getDepthInformation(St[0]);st&&st.isValid&&st.texture&&g.init(st,s.renderState)}if(pt&&pt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let st=0;st<St.length;st++){let xt=St[st].camera;if(xt){let kt=m[xt];kt||(kt=new ks,m[xt]=kt);let Pt=d.getCameraImage(xt);kt.sourceTexture=Pt}}}}for(let St=0;St<A.length;St++){let Rt=w[St],pt=A[St];Rt!==null&&pt!==void 0&&pt.update(Rt,ft,c||a)}ot&&ot(Z,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),_=null}let zt=new uu;zt.setAnimationLoop(Mt),this.setAnimationLoop=function(Z){ot=Z},this.dispose=function(){}}},O2=new ue,Mu=new Ft;Mu.set(-1,0,0,0,1,0,0,0,1);function B2(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Nl(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,S,T,b){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&f(g,m,b)):m.isMeshMatcapMaterial?(r(g,m),_(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,S,T):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Xe&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Xe&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let S=t.get(m),T=S.envMap,b=S.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(O2.makeRotationFromEuler(b)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Mu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,S,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*S,g.scale.value=T*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,S){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xe&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let S=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function z2(i,t,e,n){let s={},r={};function a(S,T){let b=T.program;n.uniformBlockBinding(S,b,s[S.id])}function o(S,T){let b=s[S.id];b===void 0&&(_(S),b=l(S),s[S.id]=b,S.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(S,A);let w=t.render.frame;r[S.id]!==w&&(c(S),r[S.id]=w)}function l(S){let T=i.createBuffer(),b=S.__size,A=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,b,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(S){let T=s[S.id],b=S.uniforms,A=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,p=b.length;w<p;w++){let M=b[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)u(M[I],w,I,A);else u(M,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(S,T,b,A){if(h(S,T,b,A)===!0){let w=S.__offset,p=S.value;if(Array.isArray(p)){let M=0;for(let I=0;I<p.length;I++){let R=p[I],N=x(R,!0);d(R,S.__data,M),M+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(p,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function d(S,T,b){typeof S=="number"||typeof S=="boolean"?T[b]=S:S.isMatrix3?(T[b]=S.elements[0],T[b+1]=S.elements[1],T[b+2]=S.elements[2],T[b+3]=0,T[b+4]=S.elements[3],T[b+5]=S.elements[4],T[b+6]=S.elements[5],T[b+7]=0,T[b+8]=S.elements[6],T[b+9]=S.elements[7],T[b+10]=S.elements[8],T[b+11]=0):ArrayBuffer.isView(S)?T.set(S.subarray(0,T.length-b),b):S.toArray(T,b)}function h(S,T,b,A){let w=S.value,p=T+"_"+b;if(Array.isArray(w)){A[p]===void 0&&(A[p]=[]);let M=A[p],I=!1;for(let R=0;R<w.length;R++)f(w[R],M,R)===!0&&(I=!0);return I}return f(w,A,p)}function f(S,T,b){if(T[b]===void 0)return typeof S=="number"||typeof S=="boolean"?T[b]=S:ArrayBuffer.isView(S)?T[b]=S.slice():T[b]=S.clone(),!0;{let A=T[b];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return T[b]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(A.equals(S)===!1)return A.copy(S),!0}}return!1}function _(S){let T=S.uniforms,b=0,A=16;for(let p=0,M=T.length;p<M;p++){let I=Array.isArray(T[p])?T[p]:[T[p]];for(let R=0,N=I.length;R<N;R++){let O=I[R],P=Array.isArray(O.value)?O.value:[O.value],F=Array.isArray(T[p])||Array.isArray(O.value),V=b;for(let H=0,Q=P.length;H<Q;H++){let X=P[H],j=x(X,F),ot=b%A,Mt=ot%j.boundary,zt=ot+Mt;b+=Mt,zt!==0&&A-zt<j.storage&&(b+=A-zt),H===0&&(V=b),b+=j.storage}let J=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new J((b-V)/Float32Array.BYTES_PER_ELEMENT),O.__offset=V}}let w=b%A;return w>0&&(b+=A-w),S.__size=b,S.__cache={},this}function x(S,T){let b={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(b.boundary=4,b.storage=4):S.isVector2?(b.boundary=8,b.storage=8):S.isVector3||S.isColor?(b.boundary=16,b.storage=12):S.isVector4?(b.boundary=16,b.storage=16):S.isMatrix3?(b.boundary=16,b.storage=48):S.isMatrix4?(b.boundary=16,b.storage=64):S.isTexture?Ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(b.boundary=16,b.storage=S.byteLength):Ut("WebGLRenderer: Unsupported uniform value type.",S),T===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function g(S){let T=S.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:m}}var k2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zn=null;function G2(){return zn===null&&(zn=new cs(k2,16,16,gi,Tn),zn.name="DFG_LUT",zn.minFilter=Le,zn.magFilter=Le,zn.wrapS=Ln,zn.wrapT=Ln,zn.generateMipmaps=!1,zn.needsUpdate=!0),zn}var ho=class{constructor(t={}){let{canvas:e=Nh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:f=tn}=t;this.isWebGLRenderer=!0;let _;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=n.getContextAttributes().alpha}else _=a;let x=f,g=new Set([Ta,Ea,wa]),m=new Set([tn,En,ms,Bi,Sa,ba]),S=new Uint32Array(4),T=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,w=null,p=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=On,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,O=null,P=null,F=null,V=null;this._outputColorSpace=Ee;let J=0,H=0,Q=null,X=-1,j=null,ot=new ee,Mt=new ee,zt=null,Z=new Wt(0),ft=0,St=e.width,Rt=e.height,pt=1,k=null,mt=null,st=new ee(0,0,St,Rt),xt=new ee(0,0,St,Rt),kt=!1,Pt=new Ui,pe=new ta,ie=!1,ke=!1,le=new ue,fn=new U,Pe=new ee,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rn=!1;function an(){return Q===null?pt:1}let D=n;function on(y,L){return e.getContext(y,L)}let ce,he,lt,be,Lt,Ot,E,v,B,tt,K,rt,ct,Y,$,at,bt,C,q,et,it,dt,gt;try{let y={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",_t,!1),D===null){let L="webgl2";if(D=on(L,y),D===null)throw on(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Dt()}catch(y){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),It("WebGLRenderer: "+y.message),y}function Dt(){ce=new Q0(D),ce.init(),it=new N2(D,ce),he=new G0(D,ce,t,it),lt=new L2(D,ce),he.reversedDepthBuffer&&h&&lt.buffers.depth.setReversed(!0),P=D.createFramebuffer(),F=D.createFramebuffer(),V=D.createFramebuffer(),be=new em(D),Lt=new x2,Ot=new D2(D,ce,lt,Lt,he,it,be),E=new K0(R),v=new jd(D),dt=new z0(D,v),B=new j0(D,v,be,dt),tt=new im(D,B,v,dt,be),C=new nm(D,he,Ot),$=new V0(Lt),K=new _2(R,E,ce,he,dt,$),rt=new B2(R,Lt),ct=new y2,Y=new T2(ce),bt=new B0(R,E,lt,tt,_,l),at=new P2(R,tt,he),gt=new z2(D,be,he,lt),q=new k0(D,ce,be),et=new tm(D,ce,be),be.programs=K.programs,R.capabilities=he,R.extensions=ce,R.properties=Lt,R.renderLists=ct,R.shadowMap=at,R.state=lt,R.info=be}x!==tn&&(I=new rm(x,e.width,e.height,o,s,r));let nt=new jl(R,D);this.xr=nt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let y=ce.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=ce.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return pt},this.setPixelRatio=function(y){y===void 0||y===pt||(pt=y,this.setSize(St,Rt,!1))},this.getSize=function(y){return y.set(St,Rt)},this.setSize=function(y,L,W=!0){if(nt.isPresenting){Ut("WebGLRenderer: Can't change size while VR device is presenting.");return}St=y,Rt=L,e.width=Math.floor(y*pt),e.height=Math.floor(L*pt),W===!0&&(e.style.width=y+"px",e.style.height=L+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.getDrawingBufferSize=function(y){return y.set(St*pt,Rt*pt).floor()},this.setDrawingBufferSize=function(y,L,W){St=y,Rt=L,pt=W,e.width=Math.floor(y*W),e.height=Math.floor(L*W),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,y,L)},this.setEffects=function(y){if(x===tn){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(y){for(let L=0;L<y.length;L++)if(y[L].isOutputPass===!0){Ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(y||[])},this.getCurrentViewport=function(y){return y.copy(ot)},this.getViewport=function(y){return y.copy(st)},this.setViewport=function(y,L,W,z){y.isVector4?st.set(y.x,y.y,y.z,y.w):st.set(y,L,W,z),lt.viewport(ot.copy(st).multiplyScalar(an()).round())},this.getScissor=function(y){return y.copy(xt)},this.setScissor=function(y,L,W,z){y.isVector4?xt.set(y.x,y.y,y.z,y.w):xt.set(y,L,W,z),lt.scissor(Mt.copy(xt).multiplyScalar(an()).round())},this.getScissorTest=function(){return kt},this.setScissorTest=function(y){lt.setScissorTest(kt=y)},this.setOpaqueSort=function(y){k=y},this.setTransparentSort=function(y){mt=y},this.getClearColor=function(y){return y.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(y=!0,L=!0,W=!0){let z=0;if(y){let G=!1;if(Q!==null){let ht=Q.texture.format;G=g.has(ht)}if(G){let ht=Q.texture.type,wt=m.has(ht),ut=bt.getClearColor(),yt=bt.getClearAlpha(),Ct=ut.r,Nt=ut.g,Yt=ut.b;wt?(S[0]=Ct,S[1]=Nt,S[2]=Yt,S[3]=yt,D.clearBufferuiv(D.COLOR,0,S)):(T[0]=Ct,T[1]=Nt,T[2]=Yt,T[3]=yt,D.clearBufferiv(D.COLOR,0,T))}else z|=D.COLOR_BUFFER_BIT}L&&(z|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&D.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(y){y.setRenderer(this),O=y},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),I!==null&&I.dispose(),bt.dispose(),ct.dispose(),Y.dispose(),Ot.dispose(),Lt.dispose(),E.dispose(),tt.dispose(),B.dispose(),dt.dispose(),gt.dispose(),K.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",vc),nt.removeEventListener("sessionend",yc),Ei.stop()};function Gt(y){y.preventDefault(),Cs("WebGLRenderer: Context Lost."),N=!0}function At(){Cs("WebGLRenderer: Context Restored."),N=!1;let y=be.autoReset,L=at.enabled,W=at.autoUpdate,z=at.needsUpdate,G=at.type;Dt(),be.autoReset=y,at.enabled=L,at.autoUpdate=W,at.needsUpdate=z,at.type=G}function _t(y){It("WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function Vt(y){let L=y.target;L.removeEventListener("dispose",Vt),ye(L)}function ye(y){pn(y),Lt.remove(y)}function pn(y){let L=Lt.get(y).programs;L!==void 0&&(L.forEach(function(W){K.releaseProgram(W)}),(y.isShaderMaterial||y.isNodeMaterial)&&K.releaseShaderCache(y))}this.renderBufferDirect=function(y,L,W,z,G,ht){L===null&&(L=Ze);let wt=G.isMesh&&G.matrixWorld.determinantAffine()<0,ut=dd(y,L,W,z,G);lt.setMaterial(z,wt);let yt=W.index,Ct=1;if(z.wireframe===!0){if(yt=B.getWireframeAttribute(W),yt===void 0)return;Ct=2}let Nt=W.drawRange,Yt=W.attributes.position,Tt=Nt.start*Ct,Xt=(Nt.start+Nt.count)*Ct;ht!==null&&(Tt=Math.max(Tt,ht.start*Ct),Xt=Math.min(Xt,(ht.start+ht.count)*Ct)),yt!==null?(Tt=Math.max(Tt,0),Xt=Math.min(Xt,yt.count)):Yt!=null&&(Tt=Math.max(Tt,0),Xt=Math.min(Xt,Yt.count));let me=Xt-Tt;if(me<0||me===1/0)return;dt.setup(G,z,ut,W,yt);let re,se=q;if(yt!==null&&(re=v.get(yt),se=et,se.setIndex(re)),G.isMesh)z.wireframe===!0?(lt.setLineWidth(z.wireframeLinewidth*an()),se.setMode(D.LINES)):se.setMode(D.TRIANGLES);else if(G.isLine){let Ue=z.linewidth;Ue===void 0&&(Ue=1),lt.setLineWidth(Ue*an()),G.isLineSegments?se.setMode(D.LINES):G.isLineLoop?se.setMode(D.LINE_LOOP):se.setMode(D.LINE_STRIP)}else G.isPoints?se.setMode(D.POINTS):G.isSprite&&se.setMode(D.TRIANGLES);if(G.isBatchedMesh)if(ce.get("WEBGL_multi_draw"))se.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ue=G._multiDrawStarts,Et=G._multiDrawCounts,Ge=G._multiDrawCount,jt=yt?v.get(yt).bytesPerElement:1,Ti=Lt.get(z).currentProgram.getUniforms();for(let Fe=0;Fe<Ge;Fe++)Ti.setValue(D,"_gl_DrawID",Fe),se.render(Ue[Fe]/jt,Et[Fe])}else if(G.isInstancedMesh)se.renderInstances(Tt,me,G.count);else if(W.isInstancedBufferGeometry){let Ue=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Et=Math.min(W.instanceCount,Ue);se.renderInstances(Tt,me,Et)}else se.render(Tt,me)};function xc(y,L,W,z){O!==null&&y.isNodeMaterial&&O.setObject(z,y),ie===!0&&$.setState(y,W,!1),y.transparent===!0&&y.side===Ne&&y.forceSinglePass===!1?(y.side=Xe,y.needsUpdate=!0,ys(y,L,z),y.side=hn,y.needsUpdate=!0,ys(y,L,z),y.side=Ne):ys(y,L,z)}this.compile=function(y,L,W=null){W===null&&(W=y),O!==null&&O.renderStart(y,L,W),w=Y.get(W),w.init(L),M.push(w),W.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),y!==W&&y.traverseVisible(function(G){G.isLight&&G.layers.test(L.layers)&&(w.pushLight(G),G.castShadow&&w.pushShadow(G))}),w.setupLights(),O!==null&&O.updateLights(w.state.lightsArray),ke=this.localClippingEnabled,ie=$.init(this.clippingPlanes,ke),ie===!0&&$.setGlobalState(this.clippingPlanes,L),O!==null&&at.render(w.state.shadowsArray,W,L);let z=new Set;return y.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let ht=G.material;if(ht)if(Array.isArray(ht))for(let wt=0;wt<ht.length;wt++){let ut=ht[wt];xc(ut,W,L,G),z.add(ut)}else xc(ht,W,L,G),z.add(ht)}),w=M.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(y,L,W=null){let z=this.compile(y,L,W);return new Promise(G=>{function ht(){if(z.forEach(function(wt){let yt=Lt.get(wt).currentProgram;(yt===void 0||yt.isReady())&&z.delete(wt)}),z.size===0){G(y);return}setTimeout(ht,10)}ce.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let Co=null;function hd(y){Co&&Co(y)}function vc(){Ei.stop()}function yc(){Ei.start()}let Ei=new uu;Ei.setAnimationLoop(hd),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(y){Co=y,nt.setAnimationLoop(y),y===null?Ei.stop():Ei.start()},nt.addEventListener("sessionstart",vc),nt.addEventListener("sessionend",yc),this.render=function(y,L){if(L!==void 0&&L.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;O!==null&&O.renderStart(y,L);let W=nt.enabled===!0&&nt.isPresenting===!0,z=I!==null&&(Q===null||W)&&I.begin(R,Q);if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(L),L=nt.getCamera()),y.isScene===!0&&y.onBeforeRender(R,y,L,Q),w=Y.get(y,M.length),w.init(L),w.state.textureUnits=Ot.getTextureUnits(),M.push(w),le.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?pe.setFromArrayCamera(L):Pt.setFromProjectionMatrix(le,cn,L.reversedDepth),ke=this.localClippingEnabled,ie=$.init(this.clippingPlanes,ke),A=ct.get(y,p.length),A.init(),p.push(A),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&Io(wt,L,-1/0,R.sortObjects)}Io(y,L,0,R.sortObjects),A.finish(),O!==null&&O.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(k,mt),rn=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,rn&&bt.addToRenderList(A,y),this.info.autoReset===!0&&this.info.reset(),ie===!0&&$.beginShadows();let G=w.state.shadowsArray;if(at.render(G,y,L),ie===!0&&$.endShadows(),(z&&I.hasRenderPass())===!1){let wt=A.opaque,ut=A.transmissive;if(w.setupLights(),L.isArrayCamera){let yt=L.cameras;if(ut.length>0)for(let Ct=0,Nt=yt.length;Ct<Nt;Ct++){let Yt=yt[Ct];Sc(wt,ut,y,Yt)}rn&&bt.render(y);for(let Ct=0,Nt=yt.length;Ct<Nt;Ct++){let Yt=yt[Ct];Mc(A,y,Yt,Yt.viewport)}}else ut.length>0&&Sc(wt,ut,y,L),rn&&bt.render(y),Mc(A,y,L)}Q!==null&&H===0&&(Ot.updateMultisampleRenderTarget(Q),Ot.updateRenderTargetMipmap(Q)),z&&I.end(R),y.isScene===!0&&y.onAfterRender(R,y,L),dt.resetDefaultState(),X=-1,j=null,M.pop(),M.length>0?(w=M[M.length-1],Ot.setTextureUnits(w.state.textureUnits),ie===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,p.pop(),p.length>0?A=p[p.length-1]:A=null,O!==null&&O.renderEnd()};function Io(y,L,W,z){if(y.visible===!1)return;if(y.layers.test(L.layers)){if(y.isGroup)W=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(L);else if(y.isLight)w.pushLight(y),y.castShadow&&w.pushShadow(y);else if(y.isSprite){let wt=L.isArrayCamera?pe:Pt;if(!y.frustumCulled||y.intersectsFrustum(wt)){z&&Pe.setFromMatrixPosition(y.matrixWorld).applyMatrix4(le);let ut=tt.update(y),yt=y.material;yt.visible&&A.push(y,ut,yt,W,Pe.z,null,L)}}else if(y.isMesh||y.isLine||y.isPoints){let wt=L.isArrayCamera?pe:Pt;if(!y.frustumCulled||y.intersectsFrustum(wt)){let ut=tt.update(y),yt=y.material;if(z&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pe.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Pe.copy(ut.boundingSphere.center)),Pe.applyMatrix4(y.matrixWorld).applyMatrix4(le)),Array.isArray(yt)){let Ct=ut.groups;for(let Nt=0,Yt=Ct.length;Nt<Yt;Nt++){let Tt=Ct[Nt],Xt=yt[Tt.materialIndex];Xt&&Xt.visible&&A.push(y,ut,Xt,W,Pe.z,Tt,L)}}else yt.visible&&A.push(y,ut,yt,W,Pe.z,null,L)}}}let ht=y.children;for(let wt=0,ut=ht.length;wt<ut;wt++)Io(ht[wt],L,W,z)}function Mc(y,L,W,z){let{opaque:G,transmissive:ht,transparent:wt}=y;w.setupLightsView(W),ie===!0&&$.setGlobalState(R.clippingPlanes,W),z&&lt.viewport(ot.copy(z)),G.length>0&&hr(G,L,W),ht.length>0&&hr(ht,L,W),wt.length>0&&hr(wt,L,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Sc(y,L,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[z.id]===void 0){let Tt=ce.has("EXT_color_buffer_half_float")||ce.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[z.id]=new Qe(1,1,{generateMipmaps:!0,type:Tt?Tn:tn,minFilter:wn,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$t.workingColorSpace})}let ht=w.state.transmissionRenderTarget[z.id],wt=z.viewport||ot;ht.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let ut=R.getRenderTarget(),yt=R.getActiveCubeFace(),Ct=R.getActiveMipmapLevel();R.setRenderTarget(ht),R.getClearColor(Z),ft=R.getClearAlpha(),ft<1&&R.setClearColor(16777215,.5),R.clear(),rn&&bt.render(W);let Nt=R.toneMapping;R.toneMapping=On;let Yt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),w.setupLightsView(z),ie===!0&&$.setGlobalState(R.clippingPlanes,z),hr(y,W,z),Ot.updateMultisampleRenderTarget(ht),Ot.updateRenderTargetMipmap(ht),ce.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let Xt=0,me=L.length;Xt<me;Xt++){let re=L[Xt],{object:se,geometry:Ue,material:Et,group:Ge}=re;if(Et.side===Ne&&se.layers.test(z.layers)){let jt=Et.side;Et.side=Xe,Et.needsUpdate=!0,bc(se,W,z,Ue,Et,Ge),Et.side=jt,Et.needsUpdate=!0,Tt=!0}}Tt===!0&&(Ot.updateMultisampleRenderTarget(ht),Ot.updateRenderTargetMipmap(ht))}R.setRenderTarget(ut,yt,Ct),R.setClearColor(Z,ft),Yt!==void 0&&(z.viewport=Yt),R.toneMapping=Nt}function hr(y,L,W){let z=L.isScene===!0?L.overrideMaterial:null;for(let G=0,ht=y.length;G<ht;G++){let wt=y[G],{object:ut,geometry:yt,group:Ct}=wt,Nt=wt.material;Nt.allowOverride===!0&&z!==null&&(Nt=z),ut.layers.test(W.layers)&&bc(ut,L,W,yt,Nt,Ct)}}function bc(y,L,W,z,G,ht){O!==null&&G.isNodeMaterial&&O.setObject(y,G),y.onBeforeRender(R,L,W,z,G,ht),y.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),G.onBeforeRender(R,L,W,z,y,ht),G.transparent===!0&&G.side===Ne&&G.forceSinglePass===!1?(G.side=Xe,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,y,ht),G.side=hn,G.needsUpdate=!0,R.renderBufferDirect(W,L,z,G,y,ht),G.side=Ne):R.renderBufferDirect(W,L,z,G,y,ht),y.onAfterRender(R,L,W,z,G,ht)}function wc(y){let L=0;for(let W of y)W.texture!==null&&L++;return L}function ys(y,L,W){L.isScene!==!0&&(L=Ze);let z=Lt.get(y),G=w.state.lights,ht=w.state.shadowsArray,wt=G.state.version,ut=K.getParameters(y,G.state,ht,L,W,w.state.lightProbeGridArray),yt=K.getProgramCacheKey(ut),Ct=z.programs;z.environment=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?L.environment:null,z.fog=L.fog;let Nt=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap;z.envMap=E.get(y.envMap||z.environment,Nt),z.envMapRotation=z.environment!==null&&y.envMap===null?L.environmentRotation:y.envMapRotation,Ct===void 0&&(y.addEventListener("dispose",Vt),Ct=new Map,z.programs=Ct,z.programVariants=new Map);let Yt=Ct.get(yt);if(Yt!==void 0){if(z.currentProgram===Yt&&z.lightsStateVersion===wt)return Tc(y,ut),Yt}else ut.uniforms=K.getUniforms(y),O!==null&&y.isNodeMaterial&&O.build(y,W,ut),y.onBeforeCompile(ut,R),Yt=K.acquireProgram(ut,yt),Ct.set(yt,Yt),z.uniforms=ut.uniforms;let Tt=z.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Tt.clippingPlanes=$.uniform),Tc(y,ut),z.needsLights=pd(y),z.lightsStateVersion=wt,z.needsLights&&(Tt.ambientLightColor.value=G.state.ambient,Tt.sunLights.value=G.state.sun,Tt.sunLightShadows.value=G.state.sunShadow,Tt.directionalLights.value=G.state.directional,Tt.directionalLightShadows.value=G.state.directionalShadow,Tt.spotLights.value=G.state.spot,Tt.spotLightShadows.value=G.state.spotShadow,Tt.rectAreaLights.value=G.state.rectArea,Tt.ltc_1.value=G.state.rectAreaLTC1,Tt.ltc_2.value=G.state.rectAreaLTC2,Tt.pointLights.value=G.state.point,Tt.pointLightShadows.value=G.state.pointShadow,Tt.hemisphereLights.value=G.state.hemi,Tt.sunShadowMatrix.value=G.state.sunShadowMatrix,Tt.sunShadowCascade.value=G.state.sunShadowCascade,Tt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Tt.spotLightMatrix.value=G.state.spotLightMatrix,Tt.spotLightMap.value=G.state.spotLightMap,Tt.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=wc(w.state.lightProbeGridArray),z.currentProgram=Yt,z.uniformsList=null,Yt}function ud(y,L,W,z,G){let ht=Lt.get(y),wt=ht.currentProgram.id+","+z+","+G,ut=ht.programVariants.get(wt);return ut===void 0?(ut=ys(y,L,W),ht.programVariants.set(wt,ut)):(ht.currentProgram=ut,ht.uniformsList=null,ht.outputColorSpace=z,ht.toneMapping=G),ut}function Ec(y){if(y.uniformsList===null){let L=y.currentProgram.getUniforms();y.uniformsList=gs.seqWithValue(L.seq,y.uniforms)}return y.uniformsList}function Tc(y,L){let W=Lt.get(y);W.outputColorSpace=L.outputColorSpace,W.batching=L.batching,W.batchingColor=L.batchingColor,W.instancing=L.instancing,W.instancingColor=L.instancingColor,W.instancingMorph=L.instancingMorph,W.skinning=L.skinning,W.morphTargets=L.morphTargets,W.morphNormals=L.morphNormals,W.morphColors=L.morphColors,W.morphTargetsCount=L.morphTargetsCount,W.numClippingPlanes=L.numClippingPlanes,W.numIntersection=L.numClipIntersection,W.vertexAlphas=L.vertexAlphas,W.vertexTangents=L.vertexTangents,W.toneMapping=L.toneMapping}function dd(y,L,W,z,G){L.isScene!==!0&&(L=Ze),Ot.resetTextureUnits();let ht=L.fog,wt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?L.environment:null,ut=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:$t.workingColorSpace,yt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ct=E.get(z.envMap||wt,yt),Nt=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Yt=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Tt=!!W.morphAttributes.position,Xt=!!W.morphAttributes.normal,me=!!W.morphAttributes.color,re=On;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(re=R.toneMapping);let se=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ue=se!==void 0?se.length:0,Et=Lt.get(z),Ge=w.state.lights;if(ie===!0&&(ke===!0||y!==j)){let ae=y===j&&z.id===X;$.setState(z,y,ae)}let jt=!1,Ti=!1;z.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==Ge.state.version||G.isBatchedMesh&&Et.batching===!1||!G.isBatchedMesh&&Et.batching===!0||G.isBatchedMesh&&Et.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&Et.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&Et.instancing===!1||!G.isInstancedMesh&&Et.instancing===!0||G.isSkinnedMesh&&Et.skinning===!1||!G.isSkinnedMesh&&Et.skinning===!0||G.isInstancedMesh&&Et.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Et.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Et.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Et.instancingMorph===!1&&G.morphTexture!==null||Et.envMap!==Ct||z.fog===!0&&Et.fog!==ht||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==$.numPlanes||Et.numIntersection!==$.numIntersection)||Et.vertexAlphas!==Nt||Et.vertexTangents!==Yt||Et.morphTargets!==Tt||Et.morphNormals!==Xt||Et.morphColors!==me||Et.morphTargetsCount!==Ue||Et.numLightProbeGrids!==wc(w.state.lightProbeGridArray)?jt=!0:(Et.outputColorSpace!==ut||Et.toneMapping!==re)&&(Ti=!0):(jt=!0,Et.__version=z.version);let Fe=Et.currentProgram;(jt===!0||Ti===!0)&&(Fe=Ti===!0?ud(z,L,G,ut,re):ys(z,L,G),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Fe,Et));let ur=!1,ii=!1,Ai=!1,Jt=Fe.getUniforms(),Re=Et.uniforms;if(lt.useProgram(Fe.program)&&(ur=!0,ii=!0,Ai=!0),z.id!==X&&(X=z.id,ii=!0),ur||j!==y){lt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),Jt.setValue(D,"projectionMatrix",y.projectionMatrix),Jt.setValue(D,"viewMatrix",y.matrixWorldInverse);let we=Jt.map.cameraPosition;we!==void 0&&we.setValue(D,fn.setFromMatrixPosition(y.matrixWorld)),he.logarithmicDepthBuffer&&Jt.setValue(D,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Jt.setValue(D,"isOrthographic",y.isOrthographicCamera===!0),j!==y&&(j=y,ii=!0,Ai=!0)}if(Et.needsLights&&(Ge.state.sunShadowMap.length>0&&Jt.setValue(D,"sunShadowMap",Ge.state.sunShadowMap,Ot),Ge.state.directionalShadowMap.length>0&&Jt.setValue(D,"directionalShadowMap",Ge.state.directionalShadowMap,Ot),Ge.state.spotShadowMap.length>0&&Jt.setValue(D,"spotShadowMap",Ge.state.spotShadowMap,Ot),Ge.state.pointShadowMap.length>0&&Jt.setValue(D,"pointShadowMap",Ge.state.pointShadowMap,Ot)),G.isSkinnedMesh){Jt.setOptional(D,G,"bindMatrix"),Jt.setOptional(D,G,"bindMatrixInverse");let ae=G.skeleton;ae&&(ae.boneTexture===null&&ae.computeBoneTexture(),Jt.setValue(D,"boneTexture",ae.boneTexture,Ot))}G.isBatchedMesh&&(Jt.setOptional(D,G,"batchingTexture"),Jt.setValue(D,"batchingTexture",G._matricesTexture,Ot),Jt.setOptional(D,G,"batchingIdTexture"),Jt.setValue(D,"batchingIdTexture",G._indirectTexture,Ot),Jt.setOptional(D,G,"batchingColorTexture"),G._colorsTexture!==null&&Jt.setValue(D,"batchingColorTexture",G._colorsTexture,Ot));let mn=W.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&C.update(G,W,Fe),(ii||Et.receiveShadow!==G.receiveShadow)&&(Et.receiveShadow=G.receiveShadow,Jt.setValue(D,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&L.environment!==null&&(Re.envMapIntensity.value=L.environmentIntensity),Re.dfgLUT!==void 0&&(Re.dfgLUT.value=G2()),ii){if(Jt.setValue(D,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&fd(Re,Ai),ht&&z.fog===!0&&rt.refreshFogUniforms(Re,ht),rt.refreshMaterialUniforms(Re,z,pt,Rt,w.state.transmissionRenderTarget[y.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ae=b,we=0;for(let Cn of w.state.lightProbeGridArray)Cn.texture!==null&&(ae.textures[we]=Cn.texture,ae.min[we]=Cn.boundingBox.min,ae.max[we]=Cn.boundingBox.max,ae.resolution[we]=Cn.resolution,ae.intensity[we]=Cn.intensity,we++);for(let Cn in ae)ae[Cn].length=we;Re.probesSH.value=ae.textures,Re.probesMin.value=ae.min,Re.probesMax.value=ae.max,Re.probesResolution.value=ae.resolution,Re.probesIntensity.value=ae.intensity}gs.upload(D,Ec(Et),Re,Ot)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(gs.upload(D,Ec(Et),Re,Ot),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Jt.setValue(D,"center",G.center),Jt.setValue(D,"modelViewMatrix",G.modelViewMatrix),Jt.setValue(D,"normalMatrix",G.normalMatrix),Jt.setValue(D,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let ae=z.uniformsGroups;for(let we=0,Cn=ae.length;we<Cn;we++){let Rc=ae[we];gt.update(Rc,Fe),gt.bind(Rc,Fe)}}return Fe}function fd(y,L){y.ambientLightColor.needsUpdate=L,y.sunLights.needsUpdate=L,y.sunLightShadows.needsUpdate=L,y.directionalLights.needsUpdate=L,y.directionalLightShadows.needsUpdate=L,y.pointLights.needsUpdate=L,y.pointLightShadows.needsUpdate=L,y.spotLights.needsUpdate=L,y.spotLightShadows.needsUpdate=L,y.rectAreaLights.needsUpdate=L,y.hemisphereLights.needsUpdate=L}function pd(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return J},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(y,L,W){let z=Lt.get(y);z.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Lt.get(y.texture).__webglTexture=L,Lt.get(y.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,L){let W=Lt.get(y);W.__webglFramebuffer=L,W.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(y,L=0,W=0){Q=y,J=L,H=W;let z=null,G=!1,ht=!1;if(y){let ut=Lt.get(y);if(ut.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(D.FRAMEBUFFER,ut.__webglFramebuffer),ot.copy(y.viewport),Mt.copy(y.scissor),zt=y.scissorTest,lt.viewport(ot),lt.scissor(Mt),lt.setScissorTest(zt),X=-1;return}else if(ut.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(ut.__hasExternalTextures)Ot.rebindTextures(y,Lt.get(y.texture).__webglTexture,Lt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Nt=y.depthTexture;if(ut.__boundDepthTexture!==Nt){if(Nt!==null&&Lt.has(Nt)&&(y.width!==Nt.image.width||y.height!==Nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let yt=y.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ht=!0);let Ct=Lt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ct[L])?z=Ct[L][W]:z=Ct[L],G=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?z=Lt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ct)?z=Ct[W]:z=Ct,ot.copy(y.viewport),Mt.copy(y.scissor),zt=y.scissorTest}else ot.copy(st).multiplyScalar(pt).round(),Mt.copy(xt).multiplyScalar(pt).round(),zt=kt;if(W!==0&&(z=P),lt.bindFramebuffer(D.FRAMEBUFFER,z)&&lt.drawBuffers(y,z),lt.viewport(ot),lt.scissor(Mt),lt.setScissorTest(zt),G){let ut=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+L,ut.__webglTexture,W)}else if(ht){let ut=L;for(let yt=0;yt<y.textures.length;yt++){let Ct=Lt.get(y.textures[yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+yt,Ct.__webglTexture,W,ut)}}else if(y!==null&&W!==0){let ut=Lt.get(y.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ut.__webglTexture,W)}X=-1};function Ac(y){let L=Lt.get(y);return(L.__readFormat!==y.format||L.__readType!==y.type)&&(L.__readFormat=y.format,L.__readType=y.type,L.__formatReadable=he.textureFormatReadable(y.format),L.__typeReadable=he.textureTypeReadable(y.type)),L}this.readRenderTargetPixels=function(y,L,W,z,G,ht,wt,ut=0){if(!(y&&y.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt){let Ct=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,yt);try{let Nt=y.textures[ut],Yt=Nt.format,Tt=Nt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ut);let Xt=Ac(Nt);if(Xt.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xt.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=y.width-z&&W>=0&&W<=y.height-G&&D.readPixels(L,W,z,G,it.convert(Yt),it.convert(Tt),ht)}finally{lt.bindFramebuffer(D.READ_FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(y,L,W,z,G,ht,wt,ut=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Lt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt]),Array.isArray(yt)&&(yt=yt[0]),yt)if(L>=0&&L<=y.width-z&&W>=0&&W<=y.height-G){let Ct=lt.getBoundFramebuffer(D.READ_FRAMEBUFFER);lt.bindFramebuffer(D.READ_FRAMEBUFFER,yt);let Nt=y.textures[ut],Yt=Nt.format,Tt=Nt.type;y.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+ut);let Xt=Ac(Nt);if(Xt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let me=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,me),D.bufferData(D.PIXEL_PACK_BUFFER,ht.byteLength,D.STREAM_READ),D.readPixels(L,W,z,G,it.convert(Yt),it.convert(Tt),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(D.READ_FRAMEBUFFER,Ct);let re=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Fh(D,re,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,me),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ht),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(me),D.deleteSync(re),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,L=null,W=0){let z=Math.pow(2,-W),G=Math.floor(y.image.width*z),ht=Math.floor(y.image.height*z),wt=L!==null?L.x:0,ut=L!==null?L.y:0;Ot.setTexture2D(y,0),lt.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,wt,ut,G,ht),lt.unbindTexture()},this.copyTextureToTexture=function(y,L,W=null,z=null,G=0,ht=0){let wt,ut,yt,Ct,Nt,Yt,Tt,Xt,me,re=y.isCompressedTexture?y.mipmaps[ht]:y.image;if(W!==null)wt=W.max.x-W.min.x,ut=W.max.y-W.min.y,yt=W.isBox3?W.max.z-W.min.z:1,Ct=W.min.x,Nt=W.min.y,Yt=W.isBox3?W.min.z:0;else{let Jt=Math.pow(2,-G);wt=Math.floor(y.width*Jt),ut=Math.floor(y.height*Jt),y.isDataArrayTexture?yt=re.depth:y.isData3DTexture?yt=Math.floor(re.depth*Jt):yt=1,Ct=0,Nt=0,Yt=0}z!==null?(Tt=z.x,Xt=z.y,me=z.z):(Tt=0,Xt=0,me=0);let se=it.convert(L.format),Ue=it.convert(L.type),Et;L.isData3DTexture?(Ot.setTexture3D(L,0),Et=D.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ot.setTexture2DArray(L,0),Et=D.TEXTURE_2D_ARRAY):(Ot.setTexture2D(L,0),Et=D.TEXTURE_2D),lt.activeTexture(D.TEXTURE0),lt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,L.flipY),lt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),lt.pixelStorei(D.UNPACK_ALIGNMENT,L.unpackAlignment);let Ge=lt.getParameter(D.UNPACK_ROW_LENGTH),jt=lt.getParameter(D.UNPACK_IMAGE_HEIGHT),Ti=lt.getParameter(D.UNPACK_SKIP_PIXELS),Fe=lt.getParameter(D.UNPACK_SKIP_ROWS),ur=lt.getParameter(D.UNPACK_SKIP_IMAGES);lt.pixelStorei(D.UNPACK_ROW_LENGTH,re.width),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,re.height),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Ct),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Nt),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,Yt);let ii=y.isDataArrayTexture||y.isData3DTexture,Ai=L.isDataArrayTexture||L.isData3DTexture;if(y.isDepthTexture){let Jt=Lt.get(y),Re=Lt.get(L),mn=Lt.get(Jt.__renderTarget),ae=Lt.get(Re.__renderTarget);lt.bindFramebuffer(D.READ_FRAMEBUFFER,mn.__webglFramebuffer),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let we=0;we<yt;we++)ii&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(y).__webglTexture,G,Yt+we),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Lt.get(L).__webglTexture,ht,me+we)),D.blitFramebuffer(Ct,Nt,Ct+wt,Nt+ut,Tt,Xt,Tt+wt,Xt+ut,D.DEPTH_BUFFER_BIT,D.NEAREST);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(G!==0||y.isRenderTargetTexture||Lt.has(y)){let Jt=Lt.get(y),Re=Lt.get(L);lt.bindFramebuffer(D.READ_FRAMEBUFFER,F),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,V);for(let mn=0;mn<yt;mn++)ii?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Jt.__webglTexture,G,Yt+mn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Jt.__webglTexture,G),Ai?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.__webglTexture,ht,me+mn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Re.__webglTexture,ht),G!==0?D.blitFramebuffer(Ct,Nt,Ct+wt,Nt+ut,Tt,Xt,Tt+wt,Xt+ut,D.COLOR_BUFFER_BIT,D.NEAREST):Ai?D.copyTexSubImage3D(Et,ht,Tt,Xt,me+mn,Ct,Nt,wt,ut):D.copyTexSubImage2D(Et,ht,Tt,Xt,Ct,Nt,wt,ut);lt.bindFramebuffer(D.READ_FRAMEBUFFER,null),lt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ai?y.isDataTexture||y.isData3DTexture?D.texSubImage3D(Et,ht,Tt,Xt,me,wt,ut,yt,se,Ue,re.data):L.isCompressedArrayTexture?D.compressedTexSubImage3D(Et,ht,Tt,Xt,me,re.width,re.height,yt,se,re.data):D.texSubImage3D(Et,ht,Tt,Xt,me,wt,ut,yt,se,Ue,re):y.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ht,Tt,Xt,wt,ut,se,Ue,re.data):y.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ht,Tt,Xt,re.width,re.height,se,re.data):D.texSubImage2D(D.TEXTURE_2D,ht,Tt,Xt,wt,ut,se,Ue,re);lt.pixelStorei(D.UNPACK_ROW_LENGTH,Ge),lt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt),lt.pixelStorei(D.UNPACK_SKIP_PIXELS,Ti),lt.pixelStorei(D.UNPACK_SKIP_ROWS,Fe),lt.pixelStorei(D.UNPACK_SKIP_IMAGES,ur),ht===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&D.generateMipmap(Et),lt.unbindTexture()},this.initRenderTarget=function(y){Lt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),lt.unbindTexture()},this.resetState=function(){J=0,H=0,Q=null,lt.reset(),dt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=$t._getDrawingBufferColorSpace(t),e.unpackColorSpace=$t._getUnpackColorSpace()}};var Su=`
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
}`,_i=`
uniform float uT;
float hash(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for(int i=0;i<4;i++){ s += a*vnoise(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
`,bu=`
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
${_i}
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
}`;var Ye=(i,t,e)=>new U(i,e,-t),Zt={uT:{value:0},uBase:{value:2.3},uOut:{value:1.22},uCandle:{value:0},uFire:{value:0},uPaper:{value:0},uExpo:{value:1},uK:{value:new U(.1,.22,.14)},uFl:{value:Array.from({length:8},()=>new ee(0,1,0,0))},uEnv:{value:null},uEnvMix:{value:0}},wu={wood_dark:"wood_dark",wood_door:"wood_door",wood_table:"wood_table",floor:"floor",greybrick:"greybrick",plaster:"plaster",cloth:"cloth",paper:"paper",stone:"stone",tile:"stone",carve_skirt:"carve_skirt",carve_band:"carve_band",carve_band_dark:"carve_band_dark",carve_meander:"carve_meander",altarcloth:"altarcloth",winpaper:"paper",lantern:"paper",scroll:"paper",txt_couplet_r:"paper",txt_couplet_l:"paper",txt_notice:"paper"},Qt=(i,t,e)=>new Wt().setRGB(i,t,e,Un),V2={bronze:[Qt(.44,.245,.09),.32,.04,1],gold:[Qt(.8,.55,.22),.32,.04,1],iron:[Qt(.06,.055,.052),.55,.04,.5],porcelain:[Qt(.78,.78,.74),.16,.045,0],cobalt:[Qt(.1,.17,.36),.18,.045,0],wax:[Qt(.86,.8,.66),.45,.035,0],petal:[Qt(.86,.85,.78)],petalin:[Qt(.8,.74,.42)],leaf:[Qt(.09,.15,.06),.5,.03,0],stem:[Qt(.13,.2,.08)],orange:[Qt(.62,.15,.003),.46,.02,0],apple:[Qt(.3,.01,.005),.26,.03,0],ash:[Qt(.36,.33,.3)],straw:[Qt(.45,.33,.17)],indigo:[Qt(.05,.075,.13)],incense:[Qt(.4,.07,.05)],cord:[Qt(.16,.05,.04)],ember:[Qt(.1,.05,.03)],joss:[Qt(.6,.48,.26)],wood_table:[Qt(1,1,1),.36,.04,0],wood_dark:[Qt(1,1,1),.52,.03,0],carve_band_dark:[Qt(1,1,1),.45,.03,0],carve_meander:[Qt(1,1,1),.4,.04,0],tile:[Qt(.42,.42,.44)],txt_plaque_out:[Qt(.03,.022,.019),.42,.04,0],txt_plaque_in:[Qt(.03,.022,.019),.38,.04,0],txt_tablet:[Qt(.075,.022,.014),.36,.04,0],winpaper:[Qt(.52,.44,.31)],scroll:[Qt(.8,.76,.68)]},H2=new Set(["cloth","petal","leaf","altarcloth","petalin"]),mo=new Set(["facade","side","eave","yard","leafL","leafR","lbL","lbR","fbars","facade_paper","leafL_paper","leafR_paper","notice"]),W2=Qt(.86,.6,.25),Eu=Qt(.018,.013,.011),X2=()=>{let i=new cs(new Uint8Array([0,0,0,255]),1,1);return i.needsUpdate=!0,i},xi=X2();async function q2(i){let t=new Uint8Array(i);return t[0]!==31||t[1]!==139?i:new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}var go=class{constructor(t,e){this.base=t,this.root=new ge,this.out=new ge,this.hall=new ge,this.leafL=new ge,this.leafR=new ge,this.root.add(this.out,this.hall,this.leafL,this.leafR),this.root.rotation.x=-Math.PI/2,this.tex={},this.mats={},this.signs={},this.aniso=e,this.pend=[]}image(t,{srgb:e=!1,repeat:n=!1,mip:s=!0}={}){let r=new De;r.colorSpace=e?Ee:en,n&&(r.wrapS=r.wrapT=li),r.generateMipmaps=s,r.minFilter=s?wn:Le,r.anisotropy=s?this.aniso:1;let a=new Image;return a.decoding="async",a.src=this.base+t,this.pend.push((a.decode?a.decode():new Promise((o,l)=>{a.onload=o,a.onerror=l})).then(()=>{r.image=a,r.needsUpdate=!0})),r}tile(t){return this.tex[t]||=this.image(`tex_${t}.webp`,{srgb:!0,repeat:!0})}light(t,e){let n=`lm_${t}_${e}`;return this.tex[n]||=this.image(`${n}.webp`,{mip:!1})}material(t,e,n){let s=t+"|"+(n||(mo.has(e)?"vo":e==="lanterns"?"la":"vi"));if(this.mats[s])return this.mats[s];let r=V2[t]||[Qt(1,1,1)],a={},o={...Zt,uUvR:{value:new ee(0,0,1,1)},uTint:{value:r[0]},uRough:{value:r[1]??1},uF0:{value:r[2]??0},uMetal:{value:r[3]??0}};if(mo.has(e)&&(a.OUTSIDE=1),wu[t]&&(a.TILE=1,o.map={value:this.tile(wu[t])}),n?(a.LM=1,o.lm0={value:this.light(n,"base")},o.lm1={value:n==="out"?xi:this.light(n,"candle")},o.lm2={value:n==="out"?xi:this.light(n,"fire")}):e!=="lanterns"&&(a.VL=1),r[1]!==void 0&&!(mo.has(e)&&!t.startsWith("txt")&&t!=="bronze"&&t!=="gold")&&(a.GLOSS=1),t.startsWith("txt_")){a.SIGN=1,o.sign={value:xi},o.uTexel={value:new Bt(1/512,1/512)};let c=t.includes("plaque")||t.includes("tablet");o.uGild={value:c?1:0},o.uInk={value:c?W2:Eu},t==="txt_portrait"&&(a.PHOTO=a.PRINT=1),this.signs[t.slice(4)]=o}t==="scroll"&&(a.SCROLL=1,o.sign={value:xi},o.uTexel={value:new Bt},this.signs.scrolls=o),t==="winpaper"&&(a.PAPERGLOW=1),t==="lantern"&&(a.LANTERN=1,a.SIGN=1,a.PHOTO=1,o.sign={value:xi},o.uTexel={value:new Bt},o.uGild={value:0},o.uInk={value:Eu},this.signs.lantern=o),t==="wax"&&(a.WAX=1),t==="ember"&&(a.EMBER=1);let l=new fe({vertexShader:Su,fragmentShader:bu,uniforms:o,defines:a,side:H2.has(t)?Ne:hn});return l.name=s,this.mats[s]=l}async load(){let t=await q2(await(await fetch(this.base+"hall.bin")).arrayBuffer()),e=new DataView(t),n=e.getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(t,4,n))),r=4+n;this.meta=s.meta,Zt.uK.value.set(s.K.base,s.K.candle,s.K.fire);let a=1/s.S;for(let o of s.parts){let l=new Ce,c=(_,x,g,m,S)=>new Fs(new Us(new _(t,r+x,o.n*g),g),m,0,S);if(l.setAttribute("position",c(Int16Array,o.pos,4,3,!1)),l.setAttribute("normal",c(Int8Array,o.nor,4,3,!0)),l.setAttribute("uv",new _e(new Uint16Array(t,r+o.uvo,o.n*2),2,!0)),o.lm&&l.setAttribute("lmuv",new _e(new Uint16Array(t,r+o.lmo,o.n*2),2,!0)),o.vl)for(let _=0;_<3;_++)l.setAttribute("v"+_,c(Uint8Array,o.vl[_]??o.vl[0],4,3,!0));l.setIndex(new _e(new(o.i32?Uint32Array:Uint16Array)(t,r+o.ix,o.i),1));let u=this.material(o.m,o.o,o.lm),d=new Kt(l,u),h=new ee(...o.uv);d.scale.setScalar(a),d.name=o.o+":"+o.m,d.onBeforeRender=()=>{u.uniforms.uUvR.value.copy(h),u.uniformsNeedUpdate=!0},l.boundingSphere=null;let f=/^(leafL|lbL)/.test(o.o)?this.leafL:/^(leafR|lbR)/.test(o.o)?this.leafR:mo.has(o.o)?this.out:this.hall;if(o.o==="lanterns"){this.split(d,l,u,h,a);continue}f.add(d),o.o==="notice"&&(this.notice=d)}return this.leafL.position.set(-s.meta.hinge,0,0),this.leafR.position.set(s.meta.hinge,0,0),s.meta.flames.forEach(([o,l,c],u)=>{let d=Ye(o,l,c+.018);Zt.uFl.value[u].set(d.x,d.y,d.z,0)}),this}split(t,e,n,s,r){let a=e.index.array,o=e.attributes.position,l=[],c=[];for(let u=0;u<a.length;u+=3)(o.getY(a[u])<0?l:c).push(a[u],a[u+1],a[u+2]);for(let[u,d]of[[l,this.out],[c,this.hall]]){let h=e.clone();h.setIndex(u);let f=new Kt(h,n);f.scale.setScalar(r),f.name="lantern",f.onBeforeRender=t.onBeforeRender,d.add(f)}}textures(){return Promise.all(this.pend)}sign(t,e,n,s){let r=this.signs[t];if(!r||!e)return;let a=r.sign.value;r.sign.value=e,n&&r.uTexel.value.set(1.6/n,1.6/s),a&&a!==xi&&a.dispose()}};var Rn=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`,tc=(i=1,t=1,e=0,n=1,s=1)=>{let r=new qe(i,t,n,s);return r.translate(0,t/2+e,0),r},ec="uniform vec4 uFl[8];",yo={value:1};function Tu(i,t){let e=new us,n=tc(2,1);e.index=n.index,e.attributes.position=n.attributes.position,e.instanceCount=i.flames.length,e.setAttribute("aI",new Ni(new Float32Array(i.flames.map((o,l)=>l)),1)),e.setAttribute("aS",new Ni(new Float32Array(i.flames.map(o=>o[3]>.9?1:.66)),1));let s=o=>new fe({uniforms:{uFl:Zt.uFl,uT:Zt.uT,uP:{value:t},uDim:yo},transparent:!0,depthWrite:!1,depthTest:!o,blending:bn,vertexShader:`${ec} attribute float aI, aS; varying vec2 p; varying float on, sd; uniform float uP, uT;
    void main(){ vec4 f = uFl[int(aI + 0.5)]; on = clamp(f.w / (uP * aS), 0.0, 1.4); sd = aI * 7.31; p = position.xy; vec3 c = f.xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x));
    ${o?"vec3 u = normalize(cross(d, r)); vec3 w = c + normalize(d) * 0.05 + (r * position.x + u * (position.y * 2.0 - 1.0)) * 0.36 * aS * (0.6 + 0.4 * on);":"float grow = smoothstep(0.0, 0.5, on); vec3 w = c + vec3(0.0, -0.017 * aS, 0.0) + r * position.x * 0.021 * aS * (0.5 + 0.5 * grow) + vec3(0.0, position.y * 0.074 * aS * (0.25 + 0.75 * grow) * (0.94 + 0.10 * sin(uT * 9.0 + sd) * sin(uT * 5.3 + sd * 2.0)), 0.0);"}
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0); if(on < 0.004) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:o?`varying vec2 p; varying float on, sd; uniform float uDim; void main(){ float r = length(vec2(p.x, p.y * 2.0 - 1.0)); float a = exp(-r * r * 7.0) * 0.050 + exp(-r * r * 60.0) * 0.16; a *= smoothstep(1.0, 0.55, r); gl_FragColor = vec4(vec3(1.0, 0.50, 0.18) * a * on * uDim, 1.0);${Rn}}`:`varying vec2 p; varying float on, sd; ${_i} void main(){ float y = p.y; float sway = (vnoise(vec2(uT * 1.6 + sd, y * 1.4 - uT * 2.0)) - 0.5) * 0.75 + 0.12 * sin(uT * 2.3 + sd); float x = p.x - sway * y * y;
      float w = 0.62 * pow(clamp(y * 1.9 + 0.05, 0.0, 1.0), 0.55) * pow(clamp(1.0 - y, 0.0, 1.0), 0.72); float d = abs(x) / max(w, 0.001);
      float a = smoothstep(1.0, 0.45, d) * smoothstep(0.0, 0.05, y); float core = smoothstep(0.85, 0.0, d) * smoothstep(0.02, 0.32, y);
      vec3 c = mix(vec3(1.0, 0.30, 0.045), vec3(1.0, 0.80, 0.42), core) * (0.9 + 3.6 * core); c = mix(c, vec3(0.10, 0.20, 0.85), smoothstep(0.24, 0.03, y) * 0.75 * smoothstep(0.1, 0.8, d));
      c *= 1.0 - 0.55 * smoothstep(0.30, 0.10, y) * smoothstep(0.5, 0.0, d); gl_FragColor = vec4(c * a * min(on * 1.6, 1.15), 1.0);${Rn}}`}),r=new Kt(e,s(!1)),a=new Kt(e,s(!0));return r.frustumCulled=a.frustumCulled=!1,r.renderOrder=6,a.renderOrder=7,[r,a]}function Au(i,t,e,n){let s=new Kt(new qe(2,2),new fe({uniforms:{uC:{value:new Wt().setRGB(...e,Un)},uA:{value:n}},transparent:!0,depthWrite:!1,depthTest:!1,blending:bn,vertexShader:`varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy * ${t.toFixed(3)}; gl_Position = projectionMatrix * c; }`,fragmentShader:`varying vec2 p; uniform vec3 uC; uniform float uA; void main(){ float r = length(p); gl_FragColor = vec4(uC * uA * exp(-r * r * 4.2) * smoothstep(1.0, 0.5, r), 1.0);${Rn}}`}));return s.position.copy(i),s.frustumCulled=!1,s.renderOrder=8,s}function nc(i,t,e=3,n=1){let s=new Kt(tc(i,t),new fe({uniforms:{uT:Zt.uT,uA:{value:0},uH:{value:t},uW:{value:i},uSd:{value:Math.random()*50},uStir:{value:0},uD:{value:n}},transparent:!0,depthWrite:!1,blending:xa,blendSrc:va,blendDst:Ys,vertexShader:"varying vec2 q; uniform float uH, uW; void main(){ q = position.xy; vec3 c = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x + vec3(0.0, position.y, 0.0), 1.0); }",fragmentShader:`varying vec2 q; uniform float uA, uH, uSd, uStir, uD, uW; ${_i}
    float ribbon(float x, float y, float s){ float k = y / uH, t = uT * 0.42; float lam = smoothstep(0.10, 0.60, k);
      float cx = 0.155 * uH * k * lam * (sin(k * 9.0 - t * 3.1 + s) + 0.55 * sin(k * 17.0 - t * 5.2 + s * 2.3)) + 0.22 * uH * k * (vnoise(vec2(k * 2.6 - t * 0.9, s * 3.7 + uSd)) - 0.5) + uStir * 0.05 * uH * sin(k * 24.0 - uT * 9.0) * k;
      float wd = uH * (0.0014 + 0.026 * pow(k, 1.25) * (0.55 + 0.9 * vnoise(vec2(k * 4.0 - t * 1.6, s + uSd)))); float d = (x - cx) / wd; float a = exp(-d * d) * (0.45 + 0.75 * exp(-(abs(d) - 0.9) * (abs(d) - 0.9) * 5.0) * lam);
      return a * smoothstep(1.0, 0.30, k) * smoothstep(0.0, 0.015, k) * (0.45 + 0.75 * vnoise(vec2(k * 6.0 - t * 2.6, s * 5.0 + uSd))) / (1.0 + k * 5.5); }
    void main(){ float a = 0.0; ${Array.from({length:e},(r,a)=>`a += ribbon(q.x - ${((a-(e-1)/2)*.011).toFixed(4)}, q.y, uSd + ${(a*2.1).toFixed(2)});`).join("")}
      a = clamp(a * uA * uD * 1.05, 0.0, 0.85) * smoothstep(0.5, 0.36, abs(q.x) / uW); vec3 c = mix(vec3(0.62, 0.42, 0.25), vec3(0.20, 0.19, 0.20), smoothstep(0.0, 0.6, q.y / uH)) * a * 0.62; gl_FragColor = vec4(c, a * 0.55);${Rn}}`}));return s.frustumCulled=!1,s.renderOrder=9,s}function Ru(i){let t=new ge;t.position.copy(i);for(let e=0;e<3;e++){let n=new Kt(tc(.56,.8),new fe({uniforms:{uT:Zt.uT,uFire:Zt.uFire,uS:{value:e*11.3},uO:{value:new U((e-1)*.055,-.03,e%2*.05)}},transparent:!0,depthWrite:!1,blending:bn,vertexShader:"varying vec2 q; uniform vec3 uO; uniform float uFire; void main(){ q = vec2(position.x / 0.28, position.y / 0.80); vec3 c = (modelMatrix * vec4(uO, 1.0)).xyz, d = cameraPosition - c; vec3 r = normalize(vec3(d.z, 0.0, -d.x)); gl_Position = projectionMatrix * viewMatrix * vec4(c + r * position.x * (0.62 + 0.4 * min(uFire, 1.2)) + vec3(0.0, position.y * (0.28 + 0.75 * min(uFire, 1.3)), 0.0), 1.0); }",fragmentShader:`varying vec2 q; uniform float uFire, uS; ${_i} void main(){ vec2 p = vec2(q.x * 1.25, q.y); float t = uT * 1.25; float n = fbm(vec2(p.x * 2.1 + uS, p.y * 2.3 - t * 1.75)); float n2 = fbm(vec2(p.x * 4.4 - uS, p.y * 4.0 - t * 2.9));
        p.x += (n - 0.47) * 1.0 * p.y; float w = (1.0 - p.y) * 0.86 + 0.06; float body = 1.0 - abs(p.x) / max(w, 0.02); float v = body * 0.95 + (n * 0.8 + n2 * 0.45 - 0.72) * (0.55 + p.y * 1.3) - p.y * 0.42; v *= smoothstep(0.0, 0.10, q.y + 0.03);
        float a = smoothstep(0.08, 0.62, v); vec3 c = mix(vec3(0.62, 0.055, 0.006), vec3(1.0, 0.30, 0.035), smoothstep(0.08, 0.55, v)); c = mix(c, vec3(1.0, 0.62, 0.20), smoothstep(0.55, 1.15, v)); float holes = 0.55 + 0.75 * smoothstep(0.28, 0.62, fbm(vec2(p.x * 5.0 + uS * 1.7, p.y * 3.0 - t * 2.2))); c *= holes * (0.62 + 0.38 * smoothstep(0.0, 0.28, p.y)); gl_FragColor = vec4(c * a * 0.78 * clamp(uFire * 1.5, 0.0, 1.2), 1.0);${Rn}}`}));n.frustumCulled=!1,n.renderOrder=10,t.add(n)}return t}var _o=class{constructor(t=420){let e=new Ce;this.n=t,this.k=0,this.a=new Float32Array(t*3),this.v=new Float32Array(t*4),this.b=new Float32Array(t*2).fill(-99),e.setAttribute("position",new _e(this.a,3)),e.setAttribute("aV",new _e(this.v,4)),e.setAttribute("aB",new _e(this.b,2)),this.g=e,this.mesh=new hs(e,new fe({uniforms:{uT:Zt.uT,uPx:{value:800}},transparent:!0,depthWrite:!1,blending:bn,vertexShader:"attribute vec4 aV; attribute vec2 aB; uniform float uT, uPx; varying float k; void main(){ float t = uT - aB.x; k = t / aB.y; vec3 p = position + aV.xyz * t * (1.0 - 0.28 * k); p.x += sin(t * 3.1 + aV.w * 9.0) * 0.045 * t; p.z += cos(t * 2.6 + aV.w * 5.0) * 0.035 * t; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = uPx * 0.0052 * (0.5 + aV.w) * (1.0 - 0.5 * k) / -m.z; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }",fragmentShader:`varying float k; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; float a = smoothstep(1.0, 0.0, r); vec3 c = mix(vec3(1.0, 0.72, 0.30), vec3(0.9, 0.12, 0.015), smoothstep(0.0, 0.65, k)); gl_FragColor = vec4(c * a * a * 3.0 * (1.0 - k), 1.0);${Rn}}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=11}add(t,e,n,s){let r=this.k=(this.k+1)%this.n,a=()=>Math.random()-.5;this.a.set([t.x+a()*e,t.y+a()*e*.4,t.z+a()*e],r*3),this.v.set([a()*.16,n*(.55+Math.random()*.9),a()*.16,Math.random()],r*4),this.b.set([Zt.uT.value,s*(.6+Math.random()*.8)],r*2);for(let o of["position","aV","aB"])this.g.attributes[o].needsUpdate=!0}};function Cu(i=70){let t=new Ce,e=new Float32Array(i*3),n=new Float32Array(i);for(let r=0;r<i;r++)e.set([(Math.random()-.5)*2.6,.7+Math.random()*2,-(2+Math.random()*3.2)],r*3),n[r]=Math.random();t.setAttribute("position",new _e(e,3)),t.setAttribute("aS",new _e(n,1));let s=new hs(t,new fe({uniforms:{uT:Zt.uT,uCandle:Zt.uCandle,uPx:{value:800}},transparent:!0,depthWrite:!1,blending:bn,vertexShader:"attribute float aS; uniform float uT, uPx; varying float a; void main(){ vec3 p = position; float t = uT * 0.05; p.x += sin(t * 2.0 + aS * 40.0) * 0.16; p.y += sin(t * 1.3 + aS * 70.0) * 0.20; p.z += cos(t * 1.7 + aS * 23.0) * 0.16; vec4 m = viewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * m; gl_PointSize = max(1.2, uPx * 0.0030 * (0.5 + aS) / -m.z); a = (0.35 + 0.65 * sin(uT * 0.7 + aS * 90.0)) * smoothstep(0.7, 1.7, -m.z); }",fragmentShader:`varying float a; uniform float uCandle; void main(){ float r = length(gl_PointCoord - 0.5) * 2.0; gl_FragColor = vec4(vec3(1.0, 0.66, 0.36) * smoothstep(1.0, 0.1, r) * max(a, 0.0) * 0.075 * uCandle, 1.0);${Rn}}`}));return s.frustumCulled=!1,s.renderOrder=5,s}var Mo={value:new U};function jn(i,{emissive:t=0,map:e=null,side:n=hn,gloss:s=0,ao:r=!1,amb:a=1}={}){let o={};return e&&(o.MAP=1),r&&(o.AO=1),new fe({defines:o,side:n,uniforms:{uFl:Zt.uFl,uFire:Zt.uFire,uExpo:Zt.uExpo,uFP:Mo,uC:{value:new Wt().setRGB(...i,Un)},uE:{value:t},uG:{value:s},uAmb:{value:a},map:{value:e}},vertexShader:`varying vec3 vW, vN; varying vec2 vUv;
    #ifdef AO
    attribute float aO; varying float vO;
    #endif
    void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = mat3(modelMatrix) * normal; vUv = uv;
    #ifdef AO
    vO = aO;
    #endif
    gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`${ec} uniform vec3 uC, uFP; uniform float uE, uFire, uExpo, uG, uAmb; varying vec3 vW, vN; varying vec2 vUv;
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
      vec3 c = a * L + S + uC * uE; c = max(mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, 1.20), 0.0); gl_FragColor = vec4(c * uExpo, 1.0);${Rn}}`})}var Y2=.3,ar=.085,xo=class{constructor(t){this.g=new ge,this.sticks=[],this.rod=new ui(.00155,.00155,1,7),this.rod.translate(0,.5,0),this.core=new ui(9e-4,9e-4,1,6),this.core.translate(0,.5,0),this.mRod=jn([.34,.21,.1],{amb:2}),this.mCore=jn([.42,.05,.04],{amb:2}),this.offs=t;for(let[e,n,s,r]of t){let a=new ge,o=new Kt(this.core,this.mCore),l=new Kt(this.rod,this.mRod),c=this.tip();o.scale.y=ar+.004,l.position.y=ar,a.add(o,l,c),a.position.set(e,0,n),a.rotation.set(r,0,s),a.userData={b:l,t:c,a:o},this.g.add(a),this.sticks.push(a)}this.smoke=nc(.72,1.45,t.length,1),this.g.add(this.smoke),this.set(1,0)}tip(){return $2()}set(t,e){let n=Math.max(0,t)*(Y2-ar);for(let r of this.sticks){let{b:a,t:o}=r.userData;a.visible=n>.002,a.scale.y=Math.max(n,.001),o.position.y=ar+n,o.material.uniforms.uA.value=e}let s=this.sticks[this.sticks.length-1>>1];this.smoke.position.set(s.position.x,0,s.position.z).add(new U(0,ar+n,0).applyEuler(s.rotation)),this.glow=e,this.left=t}};function $2(){let i=new Kt(new qe(2,2),new fe({uniforms:{uA:{value:0},uT:Zt.uT,uS:{value:Math.random()*9}},transparent:!0,depthWrite:!1,blending:bn,vertexShader:"varying vec2 p; void main(){ p = position.xy; vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xyz += normalize(-c.xyz) * 0.004; c.xy += position.xy * 0.0085; gl_Position = projectionMatrix * c; }",fragmentShader:`varying vec2 p; uniform float uA, uT, uS; void main(){ float r = length(p); float a = exp(-r * r * 26.0) * 4.2 + exp(-r * r * 4.0) * 0.32 * smoothstep(1.0, 0.6, r); gl_FragColor = vec4(vec3(1.0, 0.19, 0.03) * a * uA * (0.82 + 0.18 * sin(uT * 1.9 + uS)), 1.0);${Rn}}`}));return i.renderOrder=8,i.frustumCulled=!1,i}function Iu(i=1){let t=i*9301+49297,e=()=>(t=(t*9301+49297)%233280)/233280,n=[],s=[],r=[],a=[],o=[[19,1,1.42],[17,.88,1.12],[15,.74,.84],[12,.58,.55],[8,.42,.28]],l=.05,c=(f,_,x,g)=>{let m=n.length/3;for(let S=0;S<=x;S++)for(let T=0;T<=_;T++)n.push(...f(T/_,S/x)),s.push(g(T/_,S/x));for(let S=0;S<x;S++)for(let T=0;T<_;T++){let b=m+S*(_+1)+T;r.push(b,b+1,b+_+2,b,b+_+2,b+_+1)}};o.forEach(([f,_,x],g)=>{for(let m=0;m<f;m++){let S=2*Math.PI*(m+.5*g+.25*e())/f,T=Math.cos(S),b=Math.sin(S),A=x+(e()-.5)*.18,w=l*_*(.92+e()*.14),p=l*.125*(1.05-.1*g);c((M,I)=>{let R=A-.62*I*I,N=w*I*Math.sin(R)+.02*l,O=w*I*Math.cos(R)*.92+.04*l*g,P=(M-.5)*2*p*Math.pow(Math.sin(Math.PI*Math.min(1,.1+.82*I)),.7),F=.9*p*(2*M-1)**2;return[T*N-b*P,O+F,b*N+T*P]},2,3,(M,I)=>.28+.72*I)}});let u=r.length;((f,_)=>{let x=n.length/3,g=5;f.forEach((m,S)=>{let T=f[Math.min(S+1,f.length-1)],b=f[Math.max(S-1,0)],A=new U(T[0]-b[0],T[1]-b[1],T[2]-b[2]).normalize(),w=new U(0,0,1).cross(A).normalize(),p=A.clone().cross(w);for(let M=0;M<g;M++){let I=M/g*2*Math.PI;n.push(m[0]+(w.x*Math.cos(I)+p.x*Math.sin(I))*_,m[1]+(w.y*Math.cos(I)+p.y*Math.sin(I))*_,m[2]+(w.z*Math.cos(I)+p.z*Math.sin(I))*_),s.push(.8)}});for(let m=0;m<f.length-1;m++)for(let S=0;S<g;S++){let T=x+m*g+S,b=x+m*g+(S+1)%g;r.push(T,T+g,b,b,T+g,b+g)}})([[0,0,0],[.002,-.05,.002],[.007,-.11,0],[.004,-.19,-.004]],.0026);for(let[f,_,x]of[[-.075,1,.062],[-.115,-1,.056]])c((g,m)=>{let S=(g-.5)*x*.5*Math.pow(Math.sin(Math.PI*Math.pow(m,.8)),.8)*(1+.22*Math.sin(m*22));return[.004+_*x*m*.8,f+x*m*.55-.02*m*m+S*.8,S*.75+.012*m]},2,6,()=>.85);let h=new Ce;return h.setAttribute("position",new xe(n,3)),h.setAttribute("aO",new xe(s,1)),h.setAttribute("uv",new xe(new Float32Array(s.length*2),2)),h.setIndex(r),h.computeVertexNormals(),h.addGroup(0,u,0),h.addGroup(u,r.length-u,1),h}function So(i,t,e,n){let s={uFl:Zt.uFl,uFire:Zt.uFire,uT:Zt.uT,uExpo:Zt.uExpo,uFP:Mo,map:{value:null},uB:{value:-.2},uS:{value:Math.random()*40},uLift:{value:0},uBend:{value:0},uAsp:{value:t/i}},r=new Kt(new qe(i,t,e,n),new fe({uniforms:s,side:Ne,vertexShader:`uniform float uB, uS, uLift, uBend, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${_i}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      vec3 shape(vec2 p, vec3 q){ float f = field(p) - uB; float c = exp(-max(f, 0.0) * 9.0) * step(-0.05, uB); q.z += c * 0.055 * (0.6 + 0.8 * vnoise(p * 7.0 + uS)) + uBend * (p.y - 0.5) * (p.y - 0.5) * 0.5 + 0.006 * sin(p.y * 7.0 + uT * 1.3 + uS) + uLift * 0.03 * sin(p.x * 5.0 + uT * 3.0); q.y += c * 0.020; return q; }
      void main(){ vUv = uv; vec3 p = shape(uv, position); float e = 0.02; vec3 a = shape(uv + vec2(e, 0.0), position + vec3(e * ${i.toFixed(4)}, 0.0, 0.0)) - p, b = shape(uv + vec2(0.0, e), position + vec3(0.0, e * ${t.toFixed(4)}, 0.0)) - p; vN = mat3(modelMatrix) * cross(a, b); vec4 wp = modelMatrix * vec4(p, 1.0); vW = wp.xyz; vF = 0.0; gl_Position = projectionMatrix * viewMatrix * wp; }`,fragmentShader:`uniform sampler2D map; ${ec} uniform vec3 uFP; uniform float uB, uS, uFire, uExpo, uAsp; varying vec2 vUv; varying vec3 vW, vN; varying float vF; ${_i}
      float field(vec2 p){ return p.y * 0.92 + (fbm(vec2(p.x * 3.0, p.y * 3.0 * uAsp) + uS) - 0.47) * 0.30 + abs(p.x - 0.5) * -0.10; }
      void main(){ float f = field(vUv) - uB + (fbm(vUv * vec2(26.0, 26.0 * uAsp) + uS) - 0.47) * 0.045; if(f < 0.0) discard; vec3 N = normalize(vN); if(!gl_FrontFacing) N = -N; vec3 L = vec3(0.105, 0.080, 0.055); const vec3 W = vec3(1.0, 0.56, 0.23);
        for(int i = 0; i < 6; i++){ vec3 l = uFl[i].xyz - vW; float d2 = max(dot(l, l), 0.01); l /= sqrt(d2); L += W * uFl[i].w / (39.5 * d2) * (0.35 + 0.65 * max(dot(N, l), 0.0)); }
        vec3 l = uFP + vec3(0.0, 0.22, 0.0) - vW; float d2 = max(dot(l, l), 0.05); L += vec3(1.0, 0.50, 0.20) * min(uFire * 9.0 / (39.5 * d2) * (0.45 + 0.55 * abs(dot(N, l / sqrt(d2)))), 0.34);
        float on = step(-0.12, uB); vec3 a = texture2D(map, vUv).rgb; float ch = smoothstep(0.16, 0.02, f) * on; a = mix(a, a * vec3(0.42, 0.25, 0.13), smoothstep(0.26, 0.10, f) * on); a = mix(a, vec3(0.012, 0.009, 0.008), ch);
        vec3 c = a * L; float e = smoothstep(0.030, 0.0, f) * on; c += vec3(1.0, 0.30, 0.05) * e * (2.2 + 1.6 * vnoise(vUv * 60.0 + uT * 3.0)) + vec3(1.0, 0.16, 0.02) * smoothstep(0.09, 0.0, f) * on * 0.30; gl_FragColor = vec4(c * uExpo, 1.0);${Rn}}`}));return r.frustumCulled=!1,r.userData.u=s,r}var Pu=(()=>{let i=n=>n-Math.floor(n),t=(n,s)=>{let r=i(n*123.34),a=i(s*456.21),o=r*(r+45.32)+a*(a+45.32);return r+=o,a+=o,i(r*a)},e=(n,s)=>{let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a;o=o*o*(3-2*o),l=l*l*(3-2*l);let c=(u,d,h)=>u+(d-u)*h;return c(c(t(r,a),t(r+1,a),o),c(t(r,a+1),t(r+1,a+1),o),l)};return(n,s,r,a)=>{let o=n*3+r,l=s*3*a+r,c=.5,u=0;for(let d=0;d<4;d++)u+=c*e(o,l),o=o*2.03+17.1,l=l*2.03+17.1,c*=.5;return s*.92+(u-.47)*.3-Math.abs(n-.5)*.1}})(),vo=class{constructor(t=180){let e=new us,n=new qe(1,1);e.index=n.index,e.attributes.position=n.attributes.position,e.attributes.uv=n.attributes.uv,this.n=t,this.k=0,e.instanceCount=t,this.o=new Float32Array(t*3),this.r=new Float32Array(t*4),this.b=new Float32Array(t*2).fill(-99);for(let[s,r,a]of[["aO",this.o,3],["aR",this.r,4],["aB",this.b,2]])e.setAttribute(s,new Ni(r,a));this.g=e,this.u={uT:Zt.uT,map:{value:null},uSz:{value:.02}},this.mesh=new Kt(e,new fe({uniforms:this.u,transparent:!0,depthWrite:!1,blending:bn,vertexShader:`attribute vec3 aO; attribute vec4 aR; attribute vec2 aB; uniform float uT, uSz; varying vec2 q; varying float k; void main(){ float t = uT - aB.x; k = t / 5.2; float s = aB.y; vec3 p = aO; float e = 1.0 - exp(-t * 0.9); p.y += 0.10 * t + 0.045 * t * t; p.x += sin(t * 1.15 + s * 20.0) * 0.11 * e + (s - 0.5) * 0.22 * e * t * 0.35; p.z += cos(t * 0.9 + s * 31.0) * 0.08 * e;
        float r = sin(t * 0.8 + s * 12.0) * 0.45 * e; vec2 c = position.xy * uSz * (1.0 + 0.55 * k); c = mat2(cos(r), sin(r), -sin(r), cos(r)) * c; vec4 m = viewMatrix * vec4(p, 1.0); m.xy += c; gl_Position = projectionMatrix * m; q = aR.xy + uv * aR.zw; if(k < 0.0 || k > 1.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`,fragmentShader:`uniform sampler2D map; varying vec2 q; varying float k; ${_i} void main(){ float a = texture2D(map, q).r; float d = fbm(q * 90.0); a *= smoothstep(k * 1.25 - 0.35, k * 1.25 - 0.10, d + 0.12); vec3 c = mix(vec3(1.0, 0.66, 0.26), vec3(1.0, 0.20, 0.03), smoothstep(0.05, 0.75, k)); gl_FragColor = vec4(c * a * 1.9 * smoothstep(0.0, 0.05, k) * (1.0 - k * 0.7), 1.0);${Rn}}`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12}add(t,e){let n=this.k=(this.k+1)%this.n;this.o.set([t.x,t.y,t.z],n*3),this.r.set(e,n*4),this.b.set([Zt.uT.value,Math.random()],n*2);for(let s of["aO","aR","aB"])this.g.attributes[s].needsUpdate=!0}};var ei={w:434,h:594},ti=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),Lu=(i,t)=>{let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d",{willReadFrequently:!0})]},vi=i=>new Promise((t,e)=>{let n=new Image;n.onload=()=>t(n),n.onerror=e,n.src=i}),Du=i=>[i.naturalWidth||i.width,i.naturalHeight||i.height];function Gi(i,t,e=ei.w,n=ei.h){let[s,r]=Du(i),a=ti(t?.z||1,1,6),o=Math.max(e/s,n/r)*a,l=e/o,c=n/o,u=ti((t?.x??.5)*s-l/2,0,s-l),d=ti(t?.y==null?(r-c)*.3:t.y*r-c/2,0,r-c);return{x:u,y:d,w:l,h:c,r:o,W:s,H:r}}var Nu=async i=>i&&"mono"in i?ic(await(await fetch(i.src)).blob()):i;async function ic(i){let t=URL.createObjectURL(i);try{let e=await vi(t),[n,s]=Du(e),r=Math.min(1,1600/Math.max(n,s)),a=Math.max(1,Math.round(n*r)),o=Math.max(1,Math.round(s*r)),[l,c]=Lu(a,o);c.imageSmoothingQuality="high",c.fillStyle="#fff",c.fillRect(0,0,a,o),c.drawImage(e,0,0,a,o);let u=c.getImageData(0,0,a,o),d=u.data,h=a*o,f=new Uint8Array(h),_=new Uint32Array(256);for(let M=0,I=0;I<h;M+=4,I++){let R=d[M]*.34+d[M+1]*.56+d[M+2]*.1|0;f[I]=R,_[R]++}let x=0,g=255,m=0,S=h*.004;for(;x<254&&m+_[x]<S;)m+=_[x++];for(m=0;g>x+1&&m+_[g]<S;)m+=_[g--];let T=Math.max(g-x,118);x=ti((g+x)/2-T/2,0,255-T);let b=0,A=0;for(let M=Math.floor(o*.12);M<o*.64;M+=3)for(let I=Math.floor(a*.26);I<a*.74;I+=3)b+=ti((f[M*a+I]-x)/T),A++;let w=ti(Math.log(.52)/Math.log(ti(b/Math.max(A,1),.06,.94)),.7,1.3),p=new Uint8Array(256);for(let M=0;M<256;M++){let I=ti((M-x)/T)**w;I+=(I*I*(3-2*I)-I)*.32,p[M]=Math.round(9+I*239)}for(let M=0,I=0;I<h;M+=4,I++)d[M]=d[M+1]=d[M+2]=p[f[I]];return c.putImageData(u,0,0),{src:l.toDataURL("image/jpeg",.87),z:1}}finally{URL.revokeObjectURL(t)}}function Uu(i,t,e,n,s,r,a){let o=Gi(t,e);i.imageSmoothingQuality="high",i.drawImage(t,o.x,o.y,o.w,o.h,n,s,r,a);let l=i.getImageData(n,s,r,a),c=l.data;for(let u=0,d=0;u<a;u++)for(let h=0;h<r;h++,d+=4){let f=((h/r-.5)*2)**2+((u/a-.46)*1.9)**2,_=(c[d]*.34+c[d+1]*.56+c[d+2]*.1)*(1-.3*ti((f-.55)/1.4));c[d]=c[d+1]=c[d+2]=_}i.putImageData(l,n,s)}async function Fu(i){let t=await vi(i.src),[e,n]=Lu(146,200),s=Gi(t,i);n.imageSmoothingQuality="high",n.drawImage(t,s.x,s.y,s.w,s.h,0,0,146,200);let r=n.getImageData(0,0,146,200),a=r.data;for(let l=0;l<a.length;l+=4)a[l]=a[l+1]=a[l+2]=a[l]*.34+a[l+1]*.56+a[l+2]*.1;n.putImageData(r,0,0);let o=e.toDataURL("image/webp",.5);return o.startsWith("data:image/webp")?o:e.toDataURL("image/jpeg",.5)}var wo="linton.v1",Ou=[{id:"fu",name:"\u7236\u89AA",plaque:"\u5FB7\u6FA4\u9577\u5B58",couplet:1,notice:"\u56B4\u5236"},{id:"mu",name:"\u6BCD\u89AA",plaque:"\u6C38\u61F7\u6148\u6069",couplet:2,notice:"\u6148\u5236"},{id:"zufu",name:"\u7956\u7236",plaque:"\u5178\u7BC4\u9577\u5B58",couplet:4,notice:""},{id:"zumu",name:"\u7956\u6BCD",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:4,notice:""},{id:"waigong",name:"\u5916\u516C",plaque:"\u5178\u7BC4\u9577\u5B58",couplet:4,notice:""},{id:"waipo",name:"\u5916\u5A46",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:4,notice:""},{id:"zuxian",name:"\u6B77\u4EE3\u7956\u5148",plaque:"\u614E\u7D42\u8FFD\u9060",couplet:3,notice:""},{id:"you",name:"\u89AA\u53CB",plaque:"\u97F3\u5BB9\u5B9B\u5728",couplet:5,notice:""},{id:"mao",name:"\u6BDB\u5B69",plaque:"\u9577\u76F8\u61B6",couplet:6,notice:""}],sc=["\u97F3\u5BB9\u5B9B\u5728","\u6C38\u61F7\u6148\u6069","\u5FB7\u6FA4\u9577\u5B58","\u5178\u7BC4\u9577\u5B58","\u614E\u7D42\u8FFD\u9060","\u9577\u76F8\u61B6"],Eo=[["\u5B88\u5B5D\u4E0D\u77E5\u7D05\u65E5\u843D","\u601D\u89AA\u5E38\u671B\u767D\u96F2\u98DB"],["\u693F\u5F71\u5DF2\u96A8\u96F2\u6C23\u6563","\u9D51\u8072\u7336\u5E36\u6708\u5149\u5BD2"],["\u6148\u7AF9\u7576\u98A8\u7A7A\u6709\u5F71","\u665A\u8431\u7D93\u96E8\u4E0D\u7559\u82B3"],["\u7956\u5FB7\u6D41\u82B3\u601D\u6728\u672C","\u5B97\u529F\u6D69\u5927\u60F3\u6C34\u6E90"],["\u4E00\u751F\u5109\u6A38\u7559\u5178\u7BC4","\u534A\u4E16\u52E4\u52DE\u50B3\u5609\u98A8"],["\u6843\u82B1\u6D41\u6C34\u6773\u7136\u53BB","\u6717\u6708\u6E05\u98A8\u4F55\u8655\u904A"],["\u4F86\u6642\u6B61\u559C\u6EFF\u5EAD\u9662","\u53BB\u5F8C\u76F8\u601D\u5165\u5922\u9B42"]],rc=["","\u56B4\u5236","\u6148\u5236","\u55AA\u4E2D"],Bu=["\u7236\u516E\u751F\u6211\u6BCD\u516E\u97A0\u6211","\u62CA\u6211\u755C\u6211\u9577\u6211\u80B2\u6211","\u9867\u6211\u5FA9\u6211\u51FA\u5165\u8179\u6211","\u6B32\u5831\u4E4B\u5FB7\u660A\u5929\u7F54\u6975"],yi=i=>String(i).match(/[\x21-\x7e\u00c0-\u024f]+|[^\s]/gu)||[],ac=i=>yi(i).length%5===2;function ni(i){let t=[""];for(let[n,s]of i){let r=Array.isArray(n)?n:[n];t=t.flatMap(a=>[...r.map(o=>a+o),...s?[a]:[]])}let e=n=>yi(n).length;return t.sort((n,s)=>e(s)-e(n)),t.find(ac)||t.find(n=>e(n)%5===1)||t[0]}var J2=["\u6B50\u967D","\u53F8\u99AC","\u4E0A\u5B98","\u8AF8\u845B","\u53F8\u5F92","\u6771\u65B9","\u7687\u752B","\u5C09\u9072","\u516C\u5B6B","\u6155\u5BB9","\u4EE4\u72D0","\u9577\u5B6B","\u5B87\u6587","\u937E\u96E2","\u7AEF\u6728","\u590F\u4FAF","\u8303\u59DC","\u5F35\u7C21","\u5F35\u5ED6"];function zu(i,t){let e=String(i).trim(),n=[...e];if(!e||t==="mao"||/[\x21-\x7e\u00b7\u2022\u2027\u30fb\uff0e]/.test(e))return["",e];let s=n.slice(0,2).join("");return n.length>2&&J2.includes(s)?[s,n.slice(2).join("")]:Vu.includes(n[0])||t==="zuxian"||n.length===3&&!"\u963F\u5C0F\u8001\u5927".includes(n[0])?[n[0],n.slice(1).join("")]:["",e]}function oc(i,t,e){let n=t.trim(),s=e.trim(),r=[["\u4E4B",1],["\u9748\u4F4D"]];if(i==="zuxian")return n?ni([["\u5802\u4E0A",1],[n],["\u59D3",1],["\u6B77\u4EE3\u7956\u8003\u59A3"],["\u4E4B",1],["\u795E\u4F4D"]]):"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D";if(!n&&!s)return"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D";let a=l=>ni(n?[[l],[n],["\u516C"],["\u8AF1",1],[s],[["\u5E9C\u541B","\u8001\u5927\u4EBA"],1],...r]:[[l],[s],["\u5E9C\u541B",1],...r]),o=l=>{let c=[...s];return n?c.length===3&&Vu.includes(c[0])?ni([[l],[n],["\u5ABD"],[c[0]],["\u6C0F"],["\u8AF1",1],[c.slice(1).join("")],[["\u5B7A\u4EBA","\u8001\u5B7A\u4EBA"],1],...r]):ni([[l],[n],["\u5ABD"],["\u8AF1",1],[s],[["\u5B7A\u4EBA","\u8001\u5B7A\u4EBA"],1],...r]):ni([[l],[s],["\u5B7A\u4EBA",1],...r])};switch(i){case"fu":return a("\u986F\u8003");case"mu":return o("\u986F\u59A3");case"zufu":return a("\u986F\u7956\u8003");case"zumu":return o("\u986F\u7956\u59A3");case"waigong":return a("\u5916\u7956\u8003");case"waipo":return o("\u5916\u7956\u59A3");case"mao":return ni([["\u6BDB\u5B69",1],...yi(s||n).length===1&&[...s||n].length===1?[["\u5C0F",1]]:[],[s||n],...r]);case"you":return ni([["\u6545\u53CB",1],[n+s],["\u541B",1],...r]);default:return ni([[n+s],["\u541B",1],...r])}}function lc(i,t,e){let n=t.trim(),s=e.trim();return i==="zuxian"&&n?n+"\u6C0F\u5B97\u7960":n?n+"\u5E9C\u9748\u5802":s&&[...s].length<=3?(i==="mao"&&[...s].length===1?"\u5C0F":"")+s+"\u9748\u5802":"\u8CFD\u535A\u9748\u5802"}var Mi={rel:"",xing:"",ming:"",tablet:"\u6B77\u4EE3\u5148\u4EBA\u4E4B\u9748\u4F4D",born:"",died:"",gate:"\u8CFD\u535A\u9748\u5802",plaque:"\u97F3\u5BB9\u5B9B\u5728",up:"\u5B88\u5B5D\u4E0D\u77E5\u7D05\u65E5\u843D",down:"\u601D\u89AA\u5E38\u671B\u767D\u96F2\u98DB",notice:"",lantern:"\u5960"},bo="\u3007\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D",K2=i=>i===10?"\u521D\u5341":i===20?"\u4E8C\u5341":i===30?"\u4E09\u5341":"\u521D\u5341\u5EFF"[Math.floor(i/10)]+"\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D"[i%10-1];function ku(i=new Date){let t="";try{let e=Object.fromEntries(new Intl.DateTimeFormat("zh-TW-u-ca-chinese",{year:"numeric",month:"long",day:"numeric"}).formatToParts(i).map(a=>[a.type,a.value])),n=parseInt(String(e.day).replace(/\D/g,""),10),s=String(e.month||""),r=e.yearName||"";r&&n&&s&&(t=`${r}\u5E74${s}${K2(n)}`)}catch{}return t}var Gu=(i=new Date)=>"\u5B50\u4E11\u5BC5\u536F\u8FB0\u5DF3\u5348\u672A\u7533\u9149\u620C\u4EA5"[Math.floor((i.getHours()+1)%24/2)]+"\u6642";function vs(i){if(i<10)return bo[i]==="\u3007"?"\u96F6":bo[i];let t=Math.floor(i/10),e=i%10;return(t>1?bo[t]:"")+"\u5341"+(e?bo[e]:"")}var Vu="\u9673\u6797\u9EC3\u5F35\u674E\u738B\u5433\u5289\u8521\u694A\u8A31\u912D\u8B1D\u6D2A\u90ED\u90B1\u66FE\u5ED6\u8CF4\u5F90\u5468\u8449\u8607\u838A\u5442\u6C5F\u4F55\u856D\u7F85\u9AD8\u6F58\u7C21\u6731\u937E\u5F6D\u6E38\u8A79\u80E1\u65BD\u6C88\u4F59\u76E7\u6881\u8D99\u984F\u67EF\u7FC1\u9B4F\u5B6B\u6234\u65B9\u5B8B\u8303\u9127\u675C\u5085\u4FAF\u859B\u66F9\u6EAB\u4E01\u99AC\u8523\u5510\u85CD\u77F3\u5353\u9023\u59DA\u99AE\u5EB7\u53E4\u8463\u7530\u6E6F\u59DC\u6C6A\u767D\u9112\u5C24\u5DEB\u9ECE\u6D82\u9F94\u56B4\u97D3\u8881\u7AE5\u91D1\u9322\u962E\u9678\u502A\u590F\u67F3\u90B5\u7A0B\u4EFB\u5B54\u53F2\u6BB5\u8CC0\u79E6\u6BDB\u90DD\u9867\u9F90\u5C39\u5E38\u6B66\u4E8E\u55AC\u842C\u96F7\u621A\u5305\u7518\u7D00\u4E18\u51CC\u6C60\u66F2\u6842\u95BB\u6B50\u9418\u8F9B\u7BA1\u795D\u5DE6\u76DB\u6BB7\u7562\u845B\u88F4\u970D\u9114\u891A\u885B\u6A0A\u8076\u7126\u5CB3\u9F4A\u55AE\u8212\u623F\u99F1\u9EA5\u85FA\u5189\u8AC7\u7C98\u5857\u620E\u4FDE\u8ECA";var Xu="'Yuji Core','Yuji More'",qu="'WenKai'",K_=`${Xu},${qu},'Kaiti TC','BiauKai',serif`,or=null;function Yu(i){or=i}var Q2=i=>{let t=i.codePointAt(0);if(t<11904||!or)return!0;let e=0,n=or.length-1;for(;e<=n;){let s=e+n>>1;if(t<or[s][0])n=s-1;else if(t>or[s][1])e=s+1;else return!0}return!1};function nn(i){return[...i].every(Q2)?{fam:Xu+",serif",fat:0}:{fam:qu+",'Kaiti TC','BiauKai',serif",fat:.035}}async function Si(i){if(!document.fonts||!i)return;let t=nn(i),e=[...new Set(i)].join("");try{await Promise.race([Promise.all(t.fam.split(",").filter(n=>n.startsWith("'")).slice(0,2).map(n=>document.fonts.load(`40px ${n}`,e))),new Promise(n=>setTimeout(n,6e3))])}catch{}}function $e(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Gn(i,t,e,n,s,r){i.font=`${s}px ${r.fam}`;let a=i.measureText(t),o=(a.actualBoundingBoxRight-a.actualBoundingBoxLeft)/2,l=(a.actualBoundingBoxAscent-a.actualBoundingBoxDescent)/2,c=Math.max(-s*.06,Math.min(s*.06,o)),u=l;i.fillText(t,e-(o-c*.35),n+u),r.fat&&(i.lineWidth=s*r.fat,i.lineJoin="round",i.strokeText(t,e-(o-c*.35),n+u))}function Vn(i,t=!1){let e=new Bs(i);return e.colorSpace=t?Ee:en,e.anisotropy=8,e.generateMipmaps=!0,e.minFilter=wn,e}function To(i,t){let{width:e,height:n}=i,[s,r]=$e(e,n);if(!t)return Vn(i);r.fillStyle="#000",r.fillRect(0,0,e,n),r.globalCompositeOperation="lighter";let a=(h,f)=>{let[_,x]=$e(e,n);return x.drawImage(h,0,0),x.globalCompositeOperation="multiply",x.fillStyle=f,x.fillRect(0,0,e,n),_};r.drawImage(a(i,"#f00"),0,0);let[o,l]=$e(e,n),c=.5,[u,d]=$e(e*c,n*c);d.drawImage(i,0,0,e*c,n*c),l.imageSmoothingQuality="high",l.fillStyle="#000",l.fillRect(0,0,e,n),l.globalAlpha=1/5,l.globalCompositeOperation="lighter";for(let[h,f]of[[0,0],[1.6,0],[-1.6,0],[0,1.6],[0,-1.6]])l.drawImage(u,h,f,e,n);return r.drawImage(a(o,"#0f0"),0,0),Vn(s)}function lr(i,t){let[e,n]=$e(i,t);return n.fillStyle="#000",n.fillRect(0,0,i,t),n.fillStyle=n.strokeStyle="#fff",n.textAlign="left",n.textBaseline="alphabetic",[e,n]}async function hc(i,t=1024,e=296){await Si(i);let[n,s]=lr(t,e),r=nn(i),a=[...i].reverse(),o=a.length,l=Math.min(e*.8,t*.9/o*.96),c=t*.93/o;return a.forEach((u,d)=>Gn(s,u,t/2+(d-(o-1)/2)*c,e/2,l,r)),To(n,!0)}async function uc(i,t=208,e=1152){await Si(i);let[n,s]=lr(t,e),r=nn(i),a=[...i],o=Math.max(a.length,5),l=e*.19,c=(e*.975-l)/o,u=Math.min(t*.8,c*.97);return a.forEach((d,h)=>Gn(s,d,t/2,l+c*(h+.5),u,r)),To(n,!1)}async function $u({text:i,born:t,died:e},n=288,s=752){await Si(i+(t||"")+(e||""));let[r,a]=lr(n,s),o=nn(i),l=[...i],c=t||e,u=Math.max(l.length,7),d=s*.035,h=(s-d*2)/u,f=Math.min(n*(c?.4:.5),h*1);/[\x21-\x7e]/.test(i)?cc(a,i,n/2,d,s-d*2,n*(c?.4:.46),o):l.forEach((x,g)=>Gn(a,x,n/2,d+h*(g+(u-l.length)/2+.5),f,o));let _=(x,g)=>{if(!x)return;let m=[...x],S=nn(x),T=Math.min(n*.125,s*.86/m.length),b=s*.07;m.forEach((A,w)=>Gn(a,A,g,b+T*(w+.5),T*.92,S))};return _(t&&"\u751F\u65BC"+t,n*.865),_(e&&"\u6B7F\u65BC"+e,n*.135),To(r,!0)}async function Zu(i,t=160,e=448){if(!i)return null;await Si(i);let[n,s]=lr(t,e),r=nn(i),a=[...i];return a.forEach((o,l)=>Gn(s,o,t/2,e*(.5+(l-(a.length-1)/2)*.36),t*.8,r)),To(n,!1)}async function Ju(i,t=1024,e=512){await Si(i);let[n,s]=$e(t,e);s.fillStyle="#fff",s.fillRect(0,0,t,e),s.strokeStyle="rgba(120,84,46,.34)",s.lineWidth=2.4;for(let o=1;o<17;o++)s.beginPath(),s.moveTo(0,e*o/17),s.lineTo(t,e*o/17),s.stroke();s.fillStyle="rgba(150,110,60,.10)";for(let o=0;o<12;o++)s.fillRect(t*o/12,0,t/24,e);s.fillStyle=s.strokeStyle="#1a120d";let r=[...i].slice(0,2),a=nn(i);return r.forEach((o,l)=>Gn(s,o,t*.25,e*(.5+(l-(r.length-1)/2)*.42),r.length>1?e*.4:e*.58,a)),Vn(n,!0)}async function Ku({img:i,photo:t,word:e},n,s=488,r=648){let[a,o]=$e(s,r),l=(s-ei.w)/2,c=(r-ei.h)/2;return n?o.drawImage(n,0,0,s,r):(o.fillStyle="#e9dfc8",o.fillRect(0,0,s,r)),i?(Uu(o,i,t,l,c,ei.w,ei.h),o.strokeStyle="rgba(40,28,18,.55)",o.lineWidth=1.5,o.strokeRect(l,c,ei.w,ei.h)):(await Si(e),o.fillStyle=o.strokeStyle="#1d1612",Gn(o,e,s/2,r/2,s*.74,nn(e))),Vn(a,!0)}function cc(i,t,e,n,s,r,a,o=1){let l=yi(t),c=1.1,u=x=>/[\x21-\x7e\u00c0-\u024f]/.test(x[0])?(i.font=`100px ${a.fam}`,i.measureText(x).width/100*.8+.3):c,d=l.map(u),h=d.reduce((x,g)=>x+g,0)||1,f=Math.min(r,s*o/h),_=n+(s-h*f)/2;return l.forEach((x,g)=>{d[g]===c&&!/[\x21-\x7e]/.test(x)?Gn(i,x,e,_+d[g]*f/2,f,a):(i.save(),i.translate(e,_+d[g]*f/2),i.rotate(Math.PI/2),i.font=`${f*.8}px ${a.fam}`,i.textAlign="center",i.textBaseline="middle",i.fillText(x,0,0),i.restore()),_+=d[g]*f}),f}var Hu=1240;async function dc(i,t,e){await Si(i.join(""));let n=.135,s=Math.round(n*Hu),r=i.length===1,a=i.map(nn),o=Math.max(...i.map(g=>yi(g).length)),l=e??Math.min(.62,Math.max(.3,.055+o*.117)),c=Math.round(l*Hu),[u,d]=$e(s,c),[h,f]=$e(s,c);if(t){d.drawImage(t,0,0,s,c*(t.height?s/c*1.6:1));for(let g=0;g<c;g+=s)d.drawImage(t,0,g,s,s)}else d.fillStyle="#4a2a18",d.fillRect(0,0,s,c);d.fillStyle="rgba(16,8,5,.80)",d.fillRect(9,9,s-18,c-18),d.strokeStyle="#a9803f",d.lineWidth=2,d.strokeRect(12,12,s-24,c-24),d.strokeStyle="rgba(0,0,0,.55)",d.lineWidth=2,d.strokeRect(8,8,s-16,c-16),f.fillStyle=f.strokeStyle="#fff",f.textAlign="left",f.textBaseline="alphabetic",r?cc(f,i[0],s/2,22,c-44,s*.72,a[0]):i.forEach((g,m)=>cc(f,g,s*(m?.29:.71),24,c-48,s*.3,a[m],1));let _=g=>{let[m,S]=$e(s,c);return S.drawImage(h,0,0),S.globalCompositeOperation="source-in",S.fillStyle=g,S.fillRect(0,0,s,c),m};d.drawImage(_("rgba(0,0,0,.75)"),1.4,2.2),d.drawImage(_("#fff0c4"),-.8,-1.2);let x=d.createLinearGradient(0,0,0,c);return x.addColorStop(0,"#edc983"),x.addColorStop(.5,"#d9ab5c"),x.addColorStop(1,"#e8c27a"),d.drawImage(_(x),0,0),{map:Vn(u,!0),w:n,h:l}}function fc(){let[i,t]=$e(64,128),e=9;for(let n=0;n<e;n++){t.fillStyle=`rgba(0,0,0,${.13})`;let s=2+n*2;t.fillRect(s,s,64-s*2,128-s*2)}return Vn(i,!0)}var Wu="\u3002\uFF0C\u3001\uFF01\uFF1F\uFF1B\uFF1A\u300D\u300F\uFF09";async function Qu(i,t=768,e=1088){let n="'WenKai','Kaiti TC','BiauKai',serif",s=i.replace(/\r/g,"").trim();if(document.fonts)try{await Promise.race([document.fonts.load("40px 'WenKai'",[...new Set(s)].join("")),new Promise(w=>setTimeout(w,5e3))])}catch{}let[r,a]=$e(t,e),[o,l]=$e(t,e);a.fillStyle="#efe6cf",a.fillRect(0,0,t,e),l.clearRect(0,0,t,e);let c=t*.075,u=e*.07,d=s.split(`
`),h=8,f=0;for(;h<=24;h++){let w=(t-c*2)/h;if(f=Math.floor((e-u*2)/(w*.8)),d.reduce((p,M)=>{let I=1,R=0;for(let N of M)R>=f&&!(Wu.includes(N)&&R===f)&&(R=0,I++),R++;return p+I},0)<=h)break}let _=(t-c*2)/h,x=(e-u*2)/f,g=Math.min(_*.72,x*.96);a.strokeStyle="rgba(58,84,112,.55)",a.lineWidth=1.5;for(let w=0;w<=h;w++)a.beginPath(),a.moveTo(c+_*w,u),a.lineTo(c+_*w,e-u),a.stroke();a.lineWidth=3.5,a.strokeRect(c-7,u-7,t-c*2+14,e-u*2+14),a.lineWidth=1.2,a.strokeRect(c,u,t-c*2,e-u*2);let m=[],S="\uFF0C\u3002\u3001\uFF1B\uFF1A\uFF01\uFF1F\u2026\u300D\u300F\uFF09,.!?",T=Wu,b=0,A=0;for(let w of[a,l])w.font=`${g}px ${n}`,w.textAlign="center",w.textBaseline="middle";a.fillStyle="#221a14",l.fillStyle="#fff";t:for(let w of d){for(let p of w){if(A>=f&&!(T.includes(p)&&A===f)&&(A=0,b++),b>=h)break t;let M=t-c-_*(b+.5),I=u+x*(A+.5),R=S.includes(p),N=R?M+g*.34:M,O=R?I-g*.3:I;p.trim()&&(a.fillText(p,N,O),l.fillText(p,N,O),R||m.push({u:M/t,v:1-I/e,s:g})),A++}if(b++,A=0,b>=h)break}return{map:Vn(r,!0),glyphs:Vn(o),at:m,size:g/t,sizeV:g/e}}async function ju(i,t=320,e=992){await Si(i.join("")+"\u8A69\u5C0F\u96C5\u84FC\u83AA");let[n,s]=lr(t*2,e),r=7,a=()=>(r=r*16807%2147483647)/2147483647,o=(h,f,_,x,g,m)=>{let S=T=>h-f*(.55*Math.sin(T*g+m)+.3*Math.sin(T*g*2.3+m*2)+.16*Math.sin(T*g*5.1+m*3))-f*.9*Math.exp(-(((T-t*(.3+.4*Math.sin(m)))/(t*.17))**2));for(let T=0;T<t;T++){let b=S(T)+(a()-.5)*2.4,A=s.createLinearGradient(0,b,0,b+x);A.addColorStop(0,`rgba(255,255,255,${_})`),A.addColorStop(.12,`rgba(255,255,255,${_*.55})`),A.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=A,s.fillRect(T,b,1.2,x)}s.strokeStyle=`rgba(255,255,255,${_*.42})`;for(let T=0;T<90;T++){let b=a()*t,A=S(b)+4+a()*x*.5,w=8+a()*26,p=(S(b+4)-S(b-4))*-.5;s.lineWidth=.6+a()*1.3,s.beginPath(),s.moveTo(b,A),s.quadraticCurveTo(b+p*.6,A+w*.5,b+p+(a()-.5)*6,A+w),s.stroke()}};s.save(),s.beginPath(),s.rect(0,0,t,e),s.clip();let l=s.createRadialGradient(t*.68,e*.15,26,t*.68,e*.15,92);l.addColorStop(0,"rgba(255,255,255,.26)"),l.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=l,s.fillRect(0,0,t,e*.32),s.fillStyle="#000",s.beginPath(),s.arc(t*.68,e*.15,26,0,7),s.fill(),o(e*.42,70,.2,130,.017,1.1),o(e*.52,84,.34,150,.021,2.6),o(e*.63,74,.52,150,.019,4.4),o(e*.745,38,.8,90,.026,5.7);for(let[h,f,_]of[[52,e*.735,1],[84,e*.752,.74],[268,e*.765,.62]]){s.strokeStyle="rgba(255,255,255,.95)",s.lineWidth=3.4*_,s.beginPath(),s.moveTo(h,f+22),s.quadraticCurveTo(h+7*_,f-22*_,h+2*_,f-58*_),s.stroke();for(let x=0;x<6;x++){let g=f-(8+x*10.5)*_,m=h+(x%2?1:-1)*(15-x*1.7)*_;for(let S=0;S<22;S++)s.fillStyle=`rgba(255,255,255,${.35+a()*.5})`,s.beginPath(),s.ellipse(m+(a()-.5)*30*_,g+(a()-.5)*8*_,2.6*_,1.1*_,0,0,7),s.fill()}}for(let h=0;h<26;h++){s.strokeStyle=`rgba(255,255,255,${.07+a()*.12})`,s.lineWidth=1.1;let f=e*.84+a()*e*.12,_=a()*t;s.beginPath(),s.moveTo(_,f),s.quadraticCurveTo(_+22,f-2.5,_+34+a()*60,f),s.stroke()}s.fillStyle="rgba(255,255,255,.96)",s.beginPath(),s.moveTo(150,e*.878),s.quadraticCurveTo(190,e*.897,236,e*.874),s.quadraticCurveTo(192,e*.886,150,e*.878),s.fill(),s.beginPath(),s.arc(187,e*.862,3.6,0,7),s.fill(),s.beginPath(),s.moveTo(180,e*.884),s.quadraticCurveTo(183,e*.866,187,e*.866),s.quadraticCurveTo(193,e*.868,195,e*.884),s.fill(),s.strokeStyle="#fff",s.lineWidth=1.2,s.beginPath(),s.moveTo(203,e*.852),s.lineTo(178,e*.905),s.stroke(),s.restore(),s.fillStyle=s.strokeStyle="#fff";let c=nn(i.join("")),u=t*.205,d=e*.86/8;return i.forEach((h,f)=>[...h].forEach((_,x)=>Gn(s,_,t*2-t*.145-u*f,e*.055+d*(x+.5),Math.min(u*.98,d*.72),c))),[..."\u8A69\u5C0F\u96C5\u84FC\u83AA"].forEach((h,f)=>Gn(s,h,t+t*.115,e*.6+30*f,25,nn("\u8A69\u5C0F\u96C5\u84FC\u83AA"))),Vn(n)}function td(){let[e,n]=$e(256,340);n.fillStyle="#c9ae72",n.fillRect(0,0,256,340);for(let r=0;r<1500;r++)n.fillStyle=`rgba(${90+Math.random()*60},${64+Math.random()*40},30,${Math.random()*.22})`,n.fillRect(Math.random()*256,Math.random()*340,1+Math.random()*14,1);let s=n.createLinearGradient(60,90,200,250);s.addColorStop(0,"#d9d8d2"),s.addColorStop(.45,"#a9a8a2"),s.addColorStop(.6,"#e4e3dd"),s.addColorStop(1,"#b4b2ab"),n.fillStyle=s,n.fillRect(256*.2,340*.26,256*.6,340*.48),n.strokeStyle="rgba(70,58,40,.35)";for(let r=0;r<9;r++)n.beginPath(),n.moveTo(256*.2+Math.random()*256*.6,340*.26),n.lineTo(256*.2+Math.random()*256*.6,340*.74),n.stroke();return Vn(e,!0)}var ve=(i=1,t=0)=>t+Math.random()*(i-t),Ao=class{constructor(){this.on=!0,this.ctx=null}start(t){if(this.ctx){this.ctx.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e&&!t)return;let n=this.ctx=t||new e;this.out=n.createGain(),this.out.gain.value=this.on?.9:0;let s=n.createDynamicsCompressor();s.threshold.value=-9,s.ratio.value=8,s.attack.value=.004,s.release.value=.25,this.out.connect(s).connect(n.destination),this.dry=n.createGain(),this.dry.connect(this.out),this.wet=n.createGain(),this.wet.gain.value=.55;let r=n.createConvolver();r.buffer=this.room(2.9),this.wet.connect(r).connect(this.out),this.noise=this.buf(2.5,a=>{for(let o=0;o<a.length;o++)a[o]=Math.random()*2-1}),n.resume?.()}set(t){this.on=t,this.ctx&&(this.ctx.resume?.(),this.out.gain.setTargetAtTime(t?.9:0,this.ctx.currentTime,.12))}buf(t,e,n=1){let s=this.ctx,r=s.createBuffer(n,Math.ceil(t*s.sampleRate),s.sampleRate);for(let a=0;a<n;a++)e(r.getChannelData(a),s.sampleRate,a);return r}room(t){return this.buf(t,(e,n)=>{let s=0;for(let r=0;r<e.length;r++){let a=r/n,o=.55*Math.exp(-a*1.1)+.06;s+=(Math.random()*2-1-s)*o,e[r]=s*Math.exp(-a*2.5)*Math.min(1,a/.012)*.9}},2)}send(t,e=.5,n=1){let s=this.ctx.createGain(),r=this.ctx.createGain();s.gain.value=n,r.gain.value=e,t.connect(s).connect(this.dry),t.connect(r).connect(this.wet)}env(t,e,n,s,r){t.gain.setValueAtTime(1e-4,e),t.gain.linearRampToValueAtTime(s,e+n),t.gain.exponentialRampToValueAtTime(1e-4,e+n+r)}partials(t,e,n,s,r=this.ctx.currentTime){let a=this.ctx,o=a.createGain();o.gain.value=n,this.send(o,s);for(let[l,c,u,d=0]of e)for(let h of d?[-.5,.5]:[0]){let f=a.createOscillator(),_=a.createGain();f.frequency.value=t*l+h*d,this.env(_,r,.004,c*(d?.55:1),u),f.connect(_).connect(o),f.start(r),f.stop(r+u+.1)}}hiss(t,e,n,s,r,a,o=.2,l=.02,c=s){let u=this.ctx,d=u.createBufferSource(),h=u.createBiquadFilter(),f=u.createGain();d.buffer=this.noise,d.loop=!0,h.type=n,h.frequency.setValueAtTime(s,t),h.frequency.linearRampToValueAtTime(c,t+e),h.Q.value=r,this.env(f,t,l,a,e),d.connect(h).connect(f),this.send(f,o),d.start(t,ve(2)),d.stop(t+l+e+.05)}bowl(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.partials(293.7,[[1,.5,8.5,.9],[2.76,.3,5.6,1.5],[5.12,.13,3,2.1],[8.05,.05,1.5],[11.4,.02,.7]],.42*t,.7),this.hiss(e,.05,"bandpass",2300,1.2,.1*t,.3,.001)}fish(t=1,e=1){if(!this.ctx)return;let n=this.ctx,s=n.currentTime;for(let[r,a,o]of[[565*e,.55,.11],[905*e,.24,.07],[1490*e,.09,.035]]){let l=n.createOscillator(),c=n.createGain();l.frequency.setValueAtTime(r*1.1,s),l.frequency.exponentialRampToValueAtTime(r,s+.035),this.env(c,s,.0015,a*t*1.15,o),l.connect(c),this.send(c,.35),l.start(s),l.stop(s+.3)}this.hiss(s,.018,"bandpass",2600,.8,.2*t,.2,.001)}knock(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e of[0,.34])this.partials(1870,[[1,.16,.28],[1.51,.11,.2],[2.27,.07,.13],[3.4,.03,.08]],.2,.45,t+e),this.partials(118,[[1,.8,.12],[2.3,.3,.06]],.32,.4,t+e),this.hiss(t+e,.03,"bandpass",1300,.7,.16,.3,.001)}door(t=2.8){if(!this.ctx)return;let e=this.ctx,n=e.currentTime,s=this.buf(t,(o,l)=>{let c=0,u=ve(9);for(let d=0;d<o.length;d++){let h=d/o.length,f=.5+.5*Math.sin(u+h*7+1.4*Math.sin(h*11+u)),_=34+92*f*(1-h*.55)+14*Math.sin(h*60);c+=_/l,c>=1&&(c-=1,o[d]+=(.5+.5*Math.random())*Math.sin(Math.PI*Math.min(1,h*1.06))**.7*(.25+.75*f))}}),r=e.createBufferSource();r.buffer=s;let a=e.createGain();a.gain.value=.85;for(let[o,l,c]of[[310,9,1],[640,12,.8],[1080,14,.42],[1890,12,.16]]){let u=e.createBiquadFilter(),d=e.createGain();u.type="bandpass",u.frequency.value=o,u.Q.value=l,d.gain.value=c*2.4,r.connect(u).connect(d).connect(a)}this.send(a,.5),r.start(n),this.hiss(n,t,"lowpass",260,.4,.05,.4,.4),this.partials(64,[[1,.9,.35],[1.9,.4,.2]],.42,.5,n+t*.92)}ignite(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;this.hiss(e,.42,"bandpass",900,.7,.15*t,.35,.05,420),this.hiss(e,.12,"highpass",3800,.5,.03*t,.2,.01)}plant(){if(!this.ctx)return;let t=this.ctx.currentTime;for(let e=0;e<7;e++)this.hiss(t+e*.016+ve(.01),.03,"bandpass",ve(5200,2600),1.4,.075,.15,.003)}rustle(t=1){if(!this.ctx)return;let e=this.ctx.currentTime;for(let n=0;n<9;n++)this.hiss(e+ve(.42),ve(.09,.03),"bandpass",ve(6200,2200),.9,ve(.075,.025)*t,.2,.008)}pour(){if(!this.ctx)return;let t=this.ctx,e=t.currentTime;for(let n=0;n<26;n++){let s=e+.05+n*.036+ve(.02),r=t.createOscillator(),a=t.createGain(),o=ve(980,480)*(1+n*.018);r.frequency.setValueAtTime(o,s),r.frequency.exponentialRampToValueAtTime(o*ve(1.7,1.25),s+.05),this.env(a,s,.004,ve(.085,.028),ve(.07,.03)),r.connect(a),this.send(a,.25),r.start(s),r.stop(s+.12)}this.hiss(e,1,"bandpass",1500,.8,.014,.2,.08)}fireOn(){if(!this.ctx||this.fireBus)return;let t=this.ctx,e=this.fireBus=t.createGain();e.gain.value=0,this.send(e,.25);let n=t.createBufferSource(),s=t.createBiquadFilter(),r=t.createGain();n.buffer=this.noise,n.loop=!0,s.type="lowpass",s.frequency.value=300,r.gain.value=.26,n.connect(s).connect(r).connect(e),n.start()}fireLevel(t){if(this.fireBus&&(this.fireBus.gain.setTargetAtTime(t*.8,this.ctx.currentTime,.15),Math.random()<t*.16)){let e=this.ctx.currentTime;this.hiss(e,ve(.028,.006),"bandpass",ve(4200,900),ve(3,.8),ve(.16,.03)*Math.min(1,t),.3,.001)}}night(){if(!this.ctx||this.nightBus)return;let t=this.ctx,e=t.currentTime,n=this.nightBus=t.createGain();n.gain.setValueAtTime(0,e),n.gain.linearRampToValueAtTime(1,e+3),this.send(n,.3);let s=t.createBufferSource(),r=t.createBiquadFilter(),a=t.createGain(),o=t.createOscillator(),l=t.createGain();s.buffer=this.noise,s.loop=!0,r.type="bandpass",r.frequency.value=240,r.Q.value=.5,a.gain.value=.03,o.frequency.value=.07,l.gain.value=.018,o.connect(l).connect(a.gain),s.connect(r).connect(a).connect(n),s.start(),o.start();for(let[c,u,d,h]of[[4180,31,1.9,-.6],[4620,27,2.7,.7]]){let f=this.buf(d*2,(m,S)=>{for(let T=0;T<m.length;T++){let b=T/S%d;m[T]=b<.42?Math.sin(2*Math.PI*c*(T/S))*Math.max(0,Math.sin(2*Math.PI*u*b))**2*Math.sin(Math.PI*b/.42):0}}),_=t.createBufferSource(),x=t.createGain();_.buffer=f,_.loop=!0,x.gain.value=.0055;let g=_.connect(x);if(t.createStereoPanner){let m=t.createStereoPanner();m.pan.value=h,g=g.connect(m)}g.connect(n),_.start()}}inside(){this.nightBus&&this.nightBus.gain.setTargetAtTime(.38,this.ctx.currentTime,1.5)}string(t,e,n=.9965,s=.3){return this.buf(e,(r,a)=>{let o=a/t,l=Math.floor(o-.5),c=o-.5-l,u=(1-c)/(1+c),d=new Float32Array(l),h=0,f=0,_=.14;for(let b=0;b<l;b++){let A=b/l,w=A<_?A/_:(1-A)/(1-_);h+=(Math.random()*2-1-h)*s,d[b]=w+h*.55,f+=d[b]}f/=l;for(let b=0;b<l;b++)d[b]-=f;let x=0,g=0,m=0,S=0;for(let b=0;b<r.length;b++){let A=d[x],w=(A+g)*.5*n;g=A;let p=u*w+m-u*S;m=w,S=p,d[x]=p,x=(x+1)%l,r[b]=A*Math.min(1,b/40)*Math.min(1,(r.length-b)/(a*.4))}let T=0;for(let b of r)T=Math.max(T,Math.abs(b));for(let b=0;b<r.length;b++)r[b]/=T||1})}pluck(t,e,n=1,{slide:s=0,vib:r=0,harm:a=!1}={}){let o=this.ctx;if(a){this.partials(t,[[1,.42,3.4],[2,.16,2],[3,.05,1]],.24*n,.9,e);return}this.cache||={};let l=Math.round(t*10),c=this.cache[l]||=this.string(t,6.5,t<100?.9985:.9972),u=o.createBufferSource(),d=o.createGain(),h=o.createBiquadFilter();if(u.buffer=c,h.type="lowpass",h.frequency.setValueAtTime(3e3,e),h.frequency.exponentialRampToValueAtTime(800,e+2.4),d.gain.value=(t<120?.17:.13)*n,s){let f=2**(s/12);u.playbackRate.setValueAtTime(1,e),u.playbackRate.setValueAtTime(1,e+.42),u.playbackRate.linearRampToValueAtTime(f,e+.78)}if(r){let f=o.createOscillator(),_=o.createGain();f.frequency.value=4.6,_.gain.setValueAtTime(0,e),_.gain.linearRampToValueAtTime(.0075,e+.5),_.gain.linearRampToValueAtTime(0,e+2.4),f.connect(_).connect(u.playbackRate),f.start(e),f.stop(e+2.6)}u.connect(h).connect(d),this.send(d,.75),u.start(e),u.stop(e+6.4)}music(t=!0){if(clearTimeout(this.mt),!t||!this.ctx)return;let e=[65.41,73.42,87.31,98,110,130.81,146.83,174.61,196,220,261.63,293.66,349.23,392,440],n=[[[1,2],[6,1,"v"],[8,1.5],[6,2.5,"d"]],[[4,1.5],[9,1],[8,.5],[6,1,"v"],[4,3]],[[0,2],[7,1],[8,1,"u"],[9,2,"v"],[6,2.5]],[[11,1,"h"],[13,1,"h"],[14,1,"h"],[11,2.5,"h"]],[[3,1.5],[8,1,"v"],[9,.75],[8,.75],[6,1,"d"],[1,3]],[[6,1.5,"u"],[8,1.5,"v"],[4,1],[1,3.5]],[[13,1,"h"],[11,1,"h"],[9,1.5,"h"],[1,3]]],s=-1,r=()=>{let a;do a=Math.floor(ve(n.length));while(a===s);s=a;let o=this.ctx.currentTime+.15,l=ve(1.02,.88);for(let[c,u,d]of n[a])this.pluck(e[c],o+ve(.03),ve(1,.74),{slide:d==="u"?2:d==="d"?-2:0,vib:d==="v",harm:d==="h"}),o+=u*l;this.mt=setTimeout(r,(o-this.ctx.currentTime+ve(4.5,1.6))*1e3)};r()}};var t3=i=>{try{return JSON.parse(localStorage.getItem(wo+"."+i)||"null")}catch{return null}},e3=(i,t)=>{try{return t==null?localStorage.removeItem(wo+"."+i):localStorage.setItem(wo+"."+i,JSON.stringify(t)),!0}catch{return!1}},ed=i=>{let t="";for(let e=0;e<i.length;e+=8192)t+=String.fromCharCode(...i.subarray(e,e+8192));return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},n3=i=>Uint8Array.from(atob(i.replace(/-/g,"+").replace(/_/g,"/")),t=>t.charCodeAt(0)),nd=async(i,t)=>new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new t("deflate-raw"))).arrayBuffer()),pc=[["rel","r"],["xing","x"],["ming","m"],["tablet","t"],["born","b"],["died","d"],["gate","g"],["plaque","p"],["up","u"],["down","w"],["notice","n"],["lantern","l"]],i3=(i,t)=>[...String(i??"")].slice(0,t).join(""),s3={rel:12,xing:4,ming:12,tablet:22,born:20,died:20,gate:6,plaque:6,up:14,down:14,notice:3,lantern:2},bi=i=>{let t={...Mi};for(let[e]of pc)typeof i?.[e]=="string"&&(t[e]=i3(i[e].replace(/[\u0000-\u001f<>]/g,""),s3[e]));return t};async function id(i,t){let e={};for(let[s,r]of pc)i[s]!==Mi[s]&&(e[r]=i[s]);t&&(e.i=t.replace(/^data:image\/(\w+);base64,/,"$1,"));let n=new TextEncoder().encode(JSON.stringify(e));try{return"a"+ed(await nd(n,CompressionStream))}catch{return"b"+ed(n)}}async function sd(i){try{let t=n3(i.slice(1)),e=i[0]==="a"?await nd(t,DecompressionStream):t,n=JSON.parse(new TextDecoder().decode(e)),s={...Mi};for(let[a,o]of pc)typeof n[o]=="string"&&(s[a]=n[o]);let r=typeof n.i=="string"&&/^(jpeg|webp|png),([A-Za-z0-9+/=]{16,60000})$/.exec(n.i);return{hall:bi(s),photo:r?{src:`data:image/${r[1]};base64,${r[2]}`,x:.5,y:.5,z:1}:null}}catch{return null}}var Ie={get:t3,put:e3};var ne=(i,t=document)=>t.querySelector(i),rd=(i,t=document)=>[...t.querySelectorAll(i)],r3=(i,t={},...e)=>{let n=document.createElement(i);for(let[s,r]of Object.entries(t))s==="text"?n.textContent=r:s.startsWith("on")?n.addEventListener(s.slice(2),r):r!=null&&n.setAttribute(s,r);return n.append(...e),n};function ad(i){let t=ne("#letter"),e=ne("#words"),n=ne("#send"),s=()=>{n.disabled=!e.value.trim()};e.addEventListener("input",s),s(),n.addEventListener("click",()=>{let k=e.value.trim();k&&(i.sound.start(),i.close(),e.value="",s(),i.burn(k))});for(let k of rd("[data-close]"))k.addEventListener("click",()=>i.close());let r=ne("#arrange"),a=k=>ne(`[name="${k}"]`,r),o={},l=(k,mt,st=260)=>{clearTimeout(o[k]),o[k]=setTimeout(mt,st)},c=()=>{i.guest||Ie.put("hall",i.hall)},u=(...k)=>{c();for(let mt of k)l(mt,()=>i.dress(mt).then(()=>i.words()))},d=(k,mt,st,xt)=>{k.replaceChildren(...mt.map((kt,Pt)=>r3("button",{type:"button",class:"chip","data-v":String(kt?.id??Pt),text:st(kt),onclick:()=>xt(kt,Pt)})))},h=(k,mt)=>{for(let st of rd(".chip",k))st.setAttribute("aria-pressed",String(st.dataset.v===String(mt)))},f=ne("#rel"),_=ne("#plaques"),x=ne("#couplets"),g=ne("#notices"),m=a("who"),S=k=>{ne("#told").textContent=k},T=k=>{ne("#picnote").textContent=k},b="\u9078\u597D\u7684\u7167\u7247\u6703\u81EA\u52D5\u8F49\u6210\u9ED1\u767D\u7167\uFF0C\u53EA\u7559\u5728\u9019\u652F\u88DD\u7F6E\u88E1\uFF0C\u4E0D\u6703\u4E0A\u50B3\u3002",A="\u5DF2\u8F49\u6210\u9ED1\u767D\u7167\u3002\u62D6\u66F3\u7167\u7247\u5C0D\u6E96\u81C9\uFF0C\u6ED1\u687F\u53EF\u4EE5\u653E\u5927\u3002",w=()=>{let k=yi(i.hall.tablet).length;ne("#count").textContent=`\u4F9D\u7FD2\u4FD7\uFF0C\u724C\u4F4D\u5B57\u6578\u8981\u843D\u5728\u300C\u8001\u300D\u5B57\uFF08\u4E03\u3001\u5341\u4E8C\u3001\u5341\u4E03\uFF09\u3002\u73FE\u5728${vs(k)}\u5B57${ac(i.hall.tablet)?"\uFF0C\u525B\u597D\u3002":"\u3002"}`},p=()=>{let k=i.hall,mt=!!i.photo;for(let st of["tablet","born","died","gate","plaque","up","down"])document.activeElement!==a(st)&&(a(st).value=k[st]);document.activeElement!==m&&(m.value=k.xing+k.ming),h(f,k.rel),h(_,sc.indexOf(k.plaque)),h(x,Eo.findIndex(st=>st[0]===k.up&&st[1]===k.down)),h(g,rc.indexOf(k.notice)),w(),ne("#guest").hidden=!i.guest,ne("#nopic").hidden=!mt,ne("#pic").textContent=mt?"\u63DB\u4E00\u5F35\u7167\u7247":"\u9078\u4E00\u5F35\u7167\u7247",ne("#zoom").hidden=!mt,a("zoom").value=String(i.photo?.z||1),a("withpic").closest("label").hidden=!mt,ne("#shot").classList.toggle("has",mt)},M=(k,mt=i.hall.rel,st=!1)=>{let xt=i.hall,kt=st||xt.tablet===oc(xt.rel,xt.xing,xt.ming),Pt=st||xt.gate===lc(xt.rel,xt.xing,xt.ming);xt.rel=mt;let[pe,ie]=zu(k,mt),ke=bi({...xt,xing:pe,ming:ie});xt.xing=ke.xing,xt.ming=ke.ming,kt&&(xt.tablet=bi({...xt,tablet:oc(mt,xt.xing,xt.ming)}).tablet),Pt&&(xt.gate=bi({...xt,gate:lc(mt,xt.xing,xt.ming)}).gate),xt.lantern=mt==="zuxian"&&xt.xing?xt.xing:"\u5960"},I=()=>{M(m.value),p(),u("name","tablet","plaque","lantern")};m.addEventListener("input",k=>{k.isComposing||I()}),m.addEventListener("compositionend",I),m.addEventListener("keydown",k=>{k.key==="Enter"&&!k.isComposing&&m.blur()}),d(f,Ou,k=>k.name,k=>{let mt=i.hall;M(mt.xing+mt.ming,k.id,!0),mt.plaque=k.plaque,[mt.up,mt.down]=Eo[k.couplet],mt.notice=k.notice,p(),u("name","tablet","plaque","couplet","notice","lantern")}),d(_,sc,k=>k,k=>{i.hall.plaque=k,p(),u("plaque")}),d(x,Eo,k=>k[0]+"\u3000"+k[1],k=>{[i.hall.up,i.hall.down]=k,p(),u("couplet")}),d(g,rc,k=>k||"\u4E0D\u8CBC",k=>{i.hall.notice=k,p(),u("notice")});let R={tablet:["tablet"],born:["tablet","name"],died:["tablet","name"],gate:["plaque"],plaque:["plaque"],up:["couplet"],down:["couplet"]},N=(k,mt)=>{i.hall[k]=bi({...i.hall,[k]:a(k).value})[k],p(),u(...mt)};for(let[k,mt]of Object.entries(R))a(k).addEventListener("input",st=>{st.isComposing||N(k,mt)}),a(k).addEventListener("compositionend",()=>N(k,mt));let O=ne("#file"),P=ne("#shot"),F=P.getContext("2d"),V=null,J=null,H=()=>{!i.guest&&!Ie.put("photo",i.photo)&&T("\u7167\u7247\u653E\u4E0A\u53BB\u4E86\uFF0C\u4F46\u9019\u652F\u88DD\u7F6E\u7684\u7A7A\u9593\u4E0D\u5920\uFF0C\u4E0B\u6B21\u6253\u958B\u4E0D\u6703\u7559\u8457\u3002")},Q=async()=>{let k=i.photo?.src;if(k!==J){J=k;try{V=k?await vi(k):null}catch{V=null}if(k!==i.photo?.src)return}let mt=P.width,st=P.height;if(F.imageSmoothingQuality="high",!V){F.fillStyle="#e4d8bc",F.fillRect(0,0,mt,st),F.fillStyle="rgba(60,44,30,.20)",F.beginPath(),F.ellipse(mt/2,st*.4,mt*.185,st*.165,0,0,7),F.fill(),F.beginPath(),F.ellipse(mt/2,st*.99,mt*.4,st*.36,0,Math.PI,0),F.fill();return}let xt=Gi(V,i.photo);F.drawImage(V,xt.x,xt.y,xt.w,xt.h,0,0,mt,st)},X=()=>{Q(),l("photo",()=>i.dress("photo"),70),l("keep",H,400)},j=(k,mt,st)=>{let xt=i.photo;if(!xt||!V)return;let kt=Gi(V,xt);xt.x=(kt.x+kt.w/2)/V.width,xt.y=(kt.y+kt.h/2)/V.height,st&&(xt.z=Math.min(5,Math.max(1,st))),xt.x-=k/V.width,xt.y-=mt/V.height;let Pt=Gi(V,xt);xt.x=(Pt.x+Pt.w/2)/V.width,xt.y=(Pt.y+Pt.h/2)/V.height,a("zoom").value=String(xt.z||1),X()};ne("#pic").addEventListener("click",()=>O.click()),O.addEventListener("change",async()=>{let k=O.files[0];if(O.value="",!!k){T("\u6B63\u5728\u8F49\u6210\u9ED1\u767D\u7167\u3002"),r.setAttribute("aria-busy","true");try{i.photo=await ic(k),H(),p(),await Q(),await i.dress("photo"),i.words(),T(A),Rt=!0}catch{T("\u9019\u5F35\u7167\u7247\u6253\u4E0D\u958B\uFF0C\u8ACB\u63DB\u6210 JPG \u6216 PNG \u518D\u8A66\u3002")}finally{r.removeAttribute("aria-busy")}}}),ne("#nopic").addEventListener("click",()=>{i.photo=null,i.guest||Ie.put("photo",null),p(),T(b),Q(),u("photo")}),a("zoom").addEventListener("input",()=>j(0,0,Number(a("zoom").value)));let ot=new Map,Mt=0,zt=()=>Gi(V,i.photo).w/P.getBoundingClientRect().width;P.addEventListener("pointerdown",k=>{P.setPointerCapture(k.pointerId),ot.set(k.pointerId,k),Mt=0}),P.addEventListener("pointermove",k=>{let mt=ot.get(k.pointerId);if(!mt||!i.photo||!V)return;let st=k.clientX-mt.clientX,xt=k.clientY-mt.clientY;if(ot.set(k.pointerId,k),ot.size>1){let[kt,Pt]=[...ot.values()],pe=Math.hypot(kt.clientX-Pt.clientX,kt.clientY-Pt.clientY),ie=zt();j(st/ot.size*ie,xt/ot.size*ie,Mt?(i.photo.z||1)*(pe/Mt):0),Mt=pe}else{let kt=zt();j(st*kt,xt*kt)}});let Z=k=>{ot.delete(k.pointerId),Mt=0};P.addEventListener("click",()=>{i.photo||O.click()}),P.addEventListener("pointerup",Z),P.addEventListener("pointercancel",Z),P.addEventListener("wheel",k=>{i.photo&&(k.preventDefault(),j(0,0,(i.photo.z||1)*Math.exp(-k.deltaY*.0015)))},{passive:!1}),P.addEventListener("keydown",k=>{let mt={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k.key];if(!i.photo){(k.key==="Enter"||k.key===" ")&&(k.preventDefault(),O.click());return}if(mt&&V){k.preventDefault();let st=zt()*8;j(mt[0]*st,mt[1]*st)}});let ft=async()=>location.origin+location.pathname+"#t="+await id(i.hall,i.photo&&a("withpic").checked?await Fu(i.photo):null);ne("#copy").addEventListener("click",async()=>{let k=await ft();try{await navigator.clipboard.writeText(k),S(`\u9023\u7D50\u5DF2\u8907\u88FD\uFF0C${k.length>2e3?`\u56E0\u70BA\u9644\u4E86\u7167\u7247\uFF0C\u6709${k.length}\u500B\u5B57\uFF0C`:""}\u8CBC\u7D66\u89AA\u53CB\u5C31\u80FD\u9032\u4F86\u3002`)}catch{let mt=ne("#url");mt.hidden=!1,mt.value=k,mt.focus(),mt.select(),S("\u8ACB\u9577\u6309\u4E0A\u9762\u9019\u4E32\u9023\u7D50\u4F86\u8907\u88FD\u3002")}});let St=ne("#share");navigator.share||(St.hidden=!0),St.addEventListener("click",async()=>{let k=await ft();try{await navigator.share({title:document.title,url:k})}catch{}}),ne("#reset").addEventListener("click",()=>{i.hall={...Mi},i.photo=null,c(),i.guest||Ie.put("photo",null),p(),S(""),T(b),Q(),u("plaque","couplet","tablet","lantern","notice","photo","name")}),ne("#mine").addEventListener("click",()=>{for(let k of["incense","flowers","tea"])Ie.put(k,i.got(k));i.guest=!1,i.at="",Ie.put("hall",i.hall),Ie.put("photo",i.photo),history.replaceState(null,"",location.pathname+location.search),p(),S("\u5DF2\u5B58\u6210\u4F60\u7684\u9748\u5802\uFF0C\u4E4B\u5F8C\u6253\u958B\u7DB2\u7AD9\u5C31\u662F\u9019\u4E00\u5EA7\u3002"),ne("#told").scrollIntoView?.({block:"nearest"})});let Rt=!1,pt="";i.arrange=k=>{i.busy||i.state!=="hall"||(S(""),T(i.photo?A:b),p(),Q(),pt=i.name,Rt=!1,ne(".scroll",r).scrollTop=0,i.open("arrange"),i.aim(k))},ne("#open-arrange").addEventListener("click",()=>{i.sound.start(),i.arrange("face")});for(let k of["focusin","pointerdown"])r.addEventListener(k,mt=>{let st=mt.target.closest?.("fieldset");st&&i.aim(st.id==="portrait"?"face":"lay")});i.onclose=k=>{k!=="arrange"||!(Rt||i.name&&i.name!==pt)||(i.stir=.7,i.sound.bowl(.6))}}var od=[[12288,12290],[12293,12293],[12295,12295],[12300,12301],[12353,12435],[12445,12446],[12449,12534],[12542,12542],[19968,19969],[19971,19971],[19975,19979],[19981,19982],[19984,19985],[19988,19990],[19992,19993],[19998,19998],[20006,20006],[20013,20013],[20017,20018],[20024,20025],[20027,20028],[20034,20035],[20037,20037],[20043,20043],[20045,20047],[20054,20054],[20056,20057],[20061,20063],[20083,20083],[20094,20094],[20098,20098],[20102,20102],[20104,20104],[20107,20108],[20110,20110],[20113,20114],[20116,20117],[20121,20121],[20123,20123],[20126,20127],[20129,20130],[20132,20134],[20136,20136],[20139,20142],[20147,20147],[20150,20150],[20154,20154],[20160,20162],[20164,20164],[20166,20167],[20170,20171],[20173,20173],[20180,20185],[20189,20191],[20193,20193],[20195,20197],[20208,20208],[20210,20210],[20214,20215],[20219,20219],[20224,20225],[20233,20234],[20237,20241],[20253,20253],[20271,20272],[20276,20276],[20278,20278],[20280,20280],[20282,20282],[20284,20285],[20291,20291],[20294,20295],[20301,20305],[20307,20307],[20309,20311],[20313,20318],[20329,20329],[20335,20336],[20339,20339],[20341,20342],[20347,20348],[20351,20351],[20355,20355],[20358,20358],[20360,20360],[20363,20363],[20365,20365],[20367,20367],[20369,20370],[20372,20372],[20374,20374],[20376,20376],[20378,20379],[20381,20381],[20398,20399],[20405,20406],[20415,20415],[20418,20420],[20425,20426],[20429,20430],[20432,20433],[20436,20436],[20439,20440],[20442,20443],[20445,20445],[20447,20449],[20462,20463],[20465,20465],[20467,20467],[20469,20470],[20472,20472],[20474,20474],[20478,20478],[20485,20486],[20489,20489],[20491,20491],[20493,20493],[20495,20495],[20497,20498],[20500,20500],[20502,20502],[20505,20506],[20510,20511],[20513,20515],[20517,20518],[20520,20525],[20544,20544],[20547,20547],[20550,20553],[20559,20559],[20565,20565],[20570,20570],[20572,20572],[20581,20581],[20592,20592],[20594,20594],[20596,20598],[20605,20605],[20608,20608],[20613,20613],[20621,20621],[20625,20625],[20628,20628],[20632,20634],[20652,20653],[20658,20661],[20663,20663],[20670,20670],[20674,20674],[20677,20677],[20681,20682],[20687,20687],[20689,20689],[20693,20694],[20698,20698],[20707,20707],[20709,20709],[20711,20711],[20717,20718],[20725,20725],[20729,20729],[20731,20731],[20736,20736],[20738,20738],[20740,20740],[20745,20745],[20754,20754],[20756,20757],[20760,20760],[20762,20762],[20767,20767],[20769,20769],[20778,20778],[20786,20786],[20791,20791],[20794,20796],[20799,20801],[20803,20809],[20811,20813],[20818,20818],[20820,20820],[20826,20826],[20828,20828],[20834,20834],[20837,20837],[20840,20841],[20843,20846],[20849,20849],[20853,20856],[20860,20860],[20864,20864],[20873,20874],[20877,20877],[20879,20879],[20881,20883],[20885,20885],[20887,20887],[20896,20896],[20898,20898],[20900,20901],[20906,20906],[20908,20908],[20912,20913],[20918,20919],[20925,20926],[20932,20934],[20939,20941],[20956,20957],[20960,20961],[20976,20977],[20981,20982],[20984,20986],[20989,20989],[20992,20992],[20995,20995],[20998,21e3],[21002,21002],[21006,21006],[21009,21009],[21015,21015],[21021,21021],[21028,21029],[21033,21034],[21038,21038],[21040,21040],[21043,21043],[21046,21048],[21050,21051],[21059,21060],[21063,21063],[21066,21069],[21076,21076],[21078,21078],[21083,21083],[21085,21086],[21097,21098],[21103,21103],[21106,21106],[21108,21109],[21117,21117],[21119,21119],[21123,21123],[21127,21129],[21133,21133],[21137,21137],[21147,21147],[21151,21152],[21155,21155],[21158,21158],[21161,21165],[21180,21180],[21182,21182],[21184,21185],[21187,21187],[21191,21191],[21193,21193],[21197,21197],[21202,21202],[21205,21205],[21207,21209],[21211,21211],[21213,21215],[21218,21220],[21222,21222],[21235,21235],[21237,21237],[21240,21240],[21242,21242],[21246,21247],[21253,21254],[21256,21256],[21261,21261],[21263,21264],[21269,21271],[21273,21274],[21277,21277],[21280,21281],[21283,21283],[21290,21290],[21295,21295],[21297,21297],[21305,21305],[21311,21313],[21315,21315],[21317,21317],[21319,21322],[21325,21325],[21329,21332],[21335,21335],[21338,21338],[21340,21340],[21342,21342],[21344,21344],[21350,21350],[21358,21363],[21365,21365],[21367,21368],[21371,21371],[21375,21375],[21378,21378],[21380,21380],[21398,21398],[21400,21400],[21402,21402],[21407,21407],[21413,21413],[21421,21421],[21426,21426],[21435,21435],[21443,21443],[21448,21451],[21453,21453],[21460,21460],[21462,21463],[21467,21467],[21471,21471],[21473,21477],[21480,21491],[21496,21496],[21505,21505],[21507,21508],[21512,21521],[21531,21531],[21533,21536],[21542,21542],[21545,21545],[21547,21550],[21558,21558],[21560,21561],[21563,21566],[21568,21568],[21570,21570],[21574,21574],[21576,21576],[21578,21578],[21582,21582],[21608,21608],[21616,21617],[21619,21619],[21621,21623],[21627,21629],[21632,21632],[21636,21636],[21638,21638],[21643,21644],[21646,21646],[21648,21648],[21650,21650],[21666,21666],[21669,21669],[21672,21673],[21675,21676],[21679,21679],[21683,21683],[21688,21688],[21692,21694],[21696,21698],[21700,21700],[21703,21705],[21729,21730],[21733,21734],[21736,21737],[21741,21742],[21746,21746],[21754,21754],[21757,21757],[21759,21759],[21764,21764],[21766,21767],[21775,21776],[21780,21780],[21806,21807],[21809,21809],[21811,21811],[21816,21817],[21822,21822],[21824,21824],[21828,21830],[21839,21839],[21846,21847],[21852,21852],[21854,21854],[21859,21859],[21883,21884],[21886,21886],[21888,21888],[21891,21892],[21895,21895],[21897,21899],[21912,21914],[21916,21917],[21919,21919],[21927,21928],[21930,21932],[21934,21934],[21956,21957],[21959,21959],[21972,21972],[21978,21978],[21980,21980],[21983,21983],[21987,21988],[22007,22007],[22009,22009],[22013,22014],[22022,22022],[22025,22025],[22036,22036],[22038,22039],[22043,22043],[22057,22057],[22063,22063],[22066,22066],[22068,22068],[22070,22070],[22072,22072],[22082,22082],[22092,22092],[22094,22094],[22099,22099],[22116,22116],[22120,22120],[22122,22124],[22132,22132],[22136,22136],[22144,22144],[22150,22151],[22159,22159],[22169,22169],[22181,22181],[22190,22190],[22196,22196],[22198,22198],[22204,22204],[22208,22211],[22216,22216],[22218,22218],[22225,22225],[22227,22227],[22231,22231],[22234,22235],[22238,22238],[22240,22240],[22254,22254],[22256,22256],[22265,22266],[22271,22271],[22275,22276],[22280,22281],[22283,22283],[22285,22285],[22290,22291],[22294,22294],[22296,22296],[22300,22300],[22303,22303],[22312,22312],[22317,22317],[22320,22320],[22331,22331],[22336,22336],[22343,22343],[22346,22346],[22350,22353],[22369,22369],[22372,22372],[22374,22374],[22377,22378],[22402,22402],[22411,22411],[22419,22419],[22432,22432],[22434,22436],[22467,22467],[22470,22471],[22475,22475],[22478,22478],[22482,22482],[22484,22484],[22492,22492],[22495,22496],[22499,22499],[22516,22516],[22519,22519],[22521,22522],[22524,22524],[22528,22528],[22530,22530],[22533,22534],[22538,22539],[22553,22553],[22557,22557],[22561,22561],[22564,22564],[22570,22570],[22575,22577],[22580,22581],[22589,22589],[22602,22603],[22609,22610],[22612,22612],[22615,22618],[22622,22622],[22626,22626],[22635,22635],[22645,22645],[22649,22649],[22654,22654],[22659,22659],[22661,22661],[22675,22675],[22684,22684],[22686,22687],[22696,22696],[22699,22699],[22702,22702],[22707,22707],[22714,22714],[22718,22718],[22721,22721],[22725,22725],[22727,22727],[22737,22737],[22739,22739],[22741,22741],[22744,22745],[22750,22751],[22756,22756],[22763,22764],[22767,22767],[22777,22778],[22780,22781],[22799,22799],[22805,22806],[22809,22810],[22812,22812],[22818,22818],[22821,22821],[22823,22823],[22825,22830],[22833,22833],[22839,22840],[22846,22846],[22852,22852],[22855,22857],[22862,22865],[22867,22869],[22871,22872],[22874,22874],[22880,22880],[22882,22882],[22887,22887],[22889,22890],[22894,22894],[22899,22900],[22904,22904],[22909,22909],[22913,22916],[22922,22922],[22925,22925],[22931,22931],[22934,22934],[22937,22937],[22941,22941],[22947,22949],[22952,22952],[22962,22962],[22969,22971],[22974,22974],[22982,22982],[22987,22987],[22992,22993],[22995,22996],[23002,23002],[23004,23004],[23013,23014],[23016,23016],[23018,23018],[23030,23030],[23035,23035],[23039,23039],[23041,23041],[23043,23043],[23049,23049],[23057,23057],[23064,23064],[23068,23068],[23071,23072],[23077,23077],[23081,23081],[23093,23094],[23100,23100],[23104,23105],[23110,23110],[23113,23113],[23130,23130],[23138,23138],[23142,23142],[23146,23146],[23148,23148],[23167,23167],[23186,23186],[23194,23195],[23228,23230],[23233,23234],[23241,23241],[23243,23244],[23254,23255],[23265,23265],[23267,23267],[23270,23270],[23273,23273],[23291,23291],[23305,23305],[23307,23308],[23318,23318],[23338,23338],[23340,23340],[23344,23344],[23346,23346],[23358,23358],[23360,23360],[23363,23363],[23365,23365],[23376,23377],[23380,23384],[23386,23389],[23391,23391],[23395,23397],[23401,23401],[23403,23403],[23408,23409],[23411,23411],[23413,23413],[23416,23416],[23418,23418],[23427,23427],[23429,23429],[23431,23433],[23435,23436],[23439,23439],[23445,23445],[23447,23452],[23458,23462],[23470,23470],[23472,23472],[23475,23478],[23480,23481],[23487,23488],[23490,23490],[23492,23495],[23500,23500],[23504,23504],[23506,23508],[23512,23512],[23518,23519],[23521,23522],[23524,23529],[23531,23532],[23534,23534],[23536,23536],[23541,23542],[23544,23544],[23546,23546],[23553,23553],[23556,23556],[23559,23563],[23565,23567],[23569,23569],[23574,23574],[23578,23578],[23586,23586],[23588,23588],[23592,23592],[23601,23601],[23608,23612],[23614,23617],[23621,23622],[23624,23624],[23627,23627],[23629,23633],[23637,23637],[23648,23648],[23650,23650],[23652,23653],[23660,23660],[23662,23663],[23665,23665],[23673,23673],[23692,23692],[23696,23697],[23700,23700],[23713,23713],[23718,23718],[23720,23721],[23723,23724],[23729,23729],[23731,23731],[23734,23736],[23751,23751],[23769,23769],[23784,23784],[23786,23786],[23789,23789],[23792,23792],[23798,23798],[23803,23803],[23805,23805],[23815,23815],[23819,23819],[23822,23822],[23825,23825],[23828,23828],[23830,23831],[23833,23835],[23839,23839],[23842,23842],[23847,23847],[23849,23849],[23874,23874],[23883,23884],[23886,23886],[23888,23888],[23890,23890],[23913,23913],[23916,23916],[23919,23919],[23938,23938],[23940,23940],[23943,23943],[23965,23965],[23970,23970],[23980,23980],[23982,23982],[23991,23992],[23994,23994],[23996,23997],[24009,24009],[24013,24013],[24018,24018],[24022,24022],[24029,24030],[24033,24034],[24037,24040],[24043,24043],[24046,24046],[24049,24052],[24055,24055],[24061,24062],[24066,24067],[24070,24070],[24076,24076],[24081,24081],[24086,24086],[24089,24091],[24093,24093],[24101,24101],[24107,24107],[24109,24109],[24115,24115],[24118,24120],[24125,24125],[24128,24128],[24131,24133],[24140,24140],[24142,24142],[24148,24149],[24151,24151],[24159,24159],[24161,24163],[24178,24182],[24184,24185],[24187,24190],[24196,24196],[24199,24199],[24202,24202],[24207,24207],[24213,24215],[24218,24218],[24220,24220],[24224,24224],[24230,24231],[24235,24235],[24237,24237],[24245,24248],[24257,24258],[24264,24266],[24275,24275],[24278,24278],[24282,24283],[24285,24285],[24287,24291],[24296,24297],[24300,24300],[24305,24305],[24307,24307],[24310,24311],[24314,24314],[24318,24319],[24321,24321],[24324,24324],[24330,24331],[24335,24335],[24339,24341],[24343,24344],[24347,24347],[24351,24351],[24358,24359],[24361,24361],[24365,24365],[24369,24369],[24373,24373],[24375,24376],[24380,24380],[24392,24392],[24394,24394],[24396,24396],[24398,24398],[24406,24407],[24409,24409],[24413,24413],[24418,24418],[24423,24423],[24425,24429],[24432,24433],[24435,24435],[24439,24439],[24441,24441],[24444,24444],[24447,24450],[24453,24453],[24455,24456],[24458,24460],[24464,24466],[24471,24473],[24478,24478],[24480,24481],[24488,24490],[24493,24494],[24501,24501],[24503,24503],[24505,24505],[24508,24509],[24515,24515],[24517,24517],[24524,24525],[24534,24537],[24541,24542],[24544,24544],[24548,24548],[24555,24555],[24561,24561],[24565,24565],[24568,24568],[24571,24571],[24573,24573],[24575,24575],[24590,24592],[24594,24594],[24597,24598],[24601,24601],[24603,24605],[24608,24609],[24613,24619],[24623,24623],[24641,24643],[24646,24646],[24653,24653],[24656,24656],[24661,24661],[24665,24666],[24669,24669],[24671,24671],[24674,24677],[24680,24685],[24687,24688],[24705,24705],[24707,24709],[24713,24714],[24716,24717],[24722,24722],[24724,24724],[24726,24727],[24730,24731],[24735,24736],[24739,24739],[24754,24754],[24756,24758],[24760,24760],[24764,24765],[24773,24775],[24785,24785],[24787,24787],[24789,24789],[24792,24792],[24794,24794],[24796,24796],[24799,24801],[24816,24820],[24822,24823],[24825,24827],[24832,24833],[24835,24835],[24838,24838],[24840,24841],[24845,24847],[24853,24853],[24858,24859],[24863,24863],[24871,24872],[24876,24876],[24884,24884],[24887,24887],[24894,24895],[24900,24900],[24903,24904],[24906,24910],[24915,24915],[24917,24917],[24920,24920],[24922,24922],[24925,24925],[24927,24927],[24930,24931],[24933,24933],[24935,24936],[24939,24939],[24942,24942],[24944,24945],[24947,24951],[24958,24958],[24962,24962],[24970,24970],[24974,24974],[24976,24977],[24980,24980],[24982,24982],[24986,24986],[24996,24996],[24999,24999],[25001,25001],[25003,25004],[25006,25006],[25010,25010],[25014,25014],[25018,25018],[25022,25022],[25027,25027],[25030,25037],[25059,25059],[25062,25062],[25074,25074],[25078,25080],[25082,25082],[25084,25088],[25096,25098],[25100,25102],[25104,25106],[25108,25108],[25110,25110],[25114,25115],[25119,25119],[25121,25121],[25130,25130],[25134,25134],[25136,25136],[25138,25140],[25151,25153],[25159,25161],[25163,25163],[25165,25166],[25171,25171],[25176,25176],[25179,25179],[25182,25182],[25184,25184],[25187,25187],[25198,25198],[25201,25201],[25206,25206],[25209,25209],[25212,25212],[25214,25216],[25219,25220],[25225,25226],[25233,25240],[25259,25260],[25265,25265],[25269,25269],[25273,25273],[25275,25277],[25282,25282],[25286,25290],[25292,25293],[25295,25300],[25303,25305],[25307,25308],[25324,25327],[25329,25329],[25331,25331],[25333,25335],[25342,25343],[25345,25346],[25351,25353],[25356,25356],[25361,25361],[25384,25384],[25387,25387],[25391,25391],[25402,25402],[25405,25406],[25417,25417],[25420,25421],[25423,25424],[25429,25429],[25431,25431],[25447,25449],[25451,25451],[25454,25454],[25458,25458],[25462,25463],[25466,25467],[25472,25472],[25475,25475],[25480,25481],[25484,25484],[25486,25487],[25490,25490],[25494,25494],[25496,25496],[25499,25499],[25503,25507],[25509,25509],[25511,25516],[25534,25534],[25536,25536],[25539,25540],[25542,25542],[25545,25545],[25551,25552],[25554,25554],[25558,25558],[25562,25563],[25569,25569],[25571,25571],[25577,25577],[25581,25582],[25588,25590],[25606,25606],[25613,25613],[25615,25615],[25619,25620],[25622,25623],[25628,25628],[25638,25638],[25640,25640],[25644,25645],[25652,25652],[25654,25654],[25662,25662],[25678,25678],[25681,25681],[25688,25688],[25696,25696],[25703,25703],[25705,25705],[25711,25711],[25718,25718],[25720,25720],[25722,25722],[25736,25736],[25746,25747],[25749,25749],[25754,25754],[25757,25758],[25764,25765],[25769,25769],[25771,25771],[25773,25774],[25776,25776],[25778,25778],[25787,25788],[25793,25794],[25797,25797],[25799,25799],[25802,25802],[25805,25806],[25810,25810],[25812,25812],[25816,25816],[25818,25818],[25824,25824],[25826,25827],[25830,25830],[25836,25836],[25839,25839],[25841,25842],[25844,25844],[25850,25850],[25853,25854],[25856,25856],[25880,25880],[25884,25885],[25890,25892],[25898,25900],[25903,25903],[25910,25913],[25915,25915],[25918,25919],[25925,25925],[25928,25928],[25935,25935],[25937,25937],[25941,25945],[25949,25950],[25954,25955],[25958,25958],[25964,25964],[25970,25970],[25972,25973],[25975,25976],[25986,25987],[25991,25991],[25996,25996],[26e3,26001],[26007,26007],[26009,26009],[26011,26012],[26015,26015],[26017,26017],[26020,26021],[26023,26023],[26027,26028],[26031,26032],[26039,26039],[26041,26041],[26044,26045],[26049,26049],[26051,26054],[26059,26060],[26063,26063],[26066,26066],[26071,26071],[26075,26075],[26081,26082],[26085,26086],[26088,26089],[26092,26093],[26097,26097],[26106,26107],[26112,26112],[26114,26115],[26118,26119],[26121,26122],[26124,26124],[26126,26127],[26131,26133],[26140,26140],[26143,26144],[26148,26149],[26151,26152],[26157,26159],[26161,26161],[26164,26166],[26177,26179],[26185,26185],[26191,26191],[26194,26194],[26201,26202],[26205,26207],[26210,26210],[26212,26214],[26216,26216],[26222,26224],[26228,26228],[26230,26230],[26234,26234],[26244,26244],[26247,26249],[26257,26257],[26262,26265],[26269,26269],[26272,26272],[26274,26274],[26283,26283],[26286,26286],[26290,26290],[26292,26292],[26296,26297],[26302,26302],[26308,26308],[26310,26311],[26313,26313],[26326,26326],[26329,26330],[26332,26333],[26336,26336],[26342,26342],[26345,26345],[26352,26352],[26354,26356],[26359,26361],[26364,26364],[26366,26368],[26371,26371],[26376,26377],[26379,26379],[26381,26381],[26383,26383],[26388,26389],[26391,26391],[26395,26395],[26397,26397],[26399,26399],[26406,26408],[26410,26414],[26417,26417],[26420,26420],[26424,26424],[26426,26426],[26429,26429],[26431,26431],[26438,26438],[26441,26441],[26446,26449],[26451,26451],[26454,26454],[26457,26457],[26460,26460],[26462,26464],[26474,26474],[26477,26477],[26479,26483],[26485,26485],[26487,26487],[26492,26492],[26494,26495],[26501,26501],[26503,26503],[26505,26505],[26507,26508],[26512,26512],[26517,26517],[26519,26519],[26522,26522],[26524,26525],[26543,26543],[26547,26548],[26550,26553],[26555,26555],[26560,26561],[26564,26564],[26566,26566],[26570,26570],[26574,26577],[26579,26580],[26584,26584],[26586,26586],[26589,26590],[26594,26594],[26596,26596],[26599,26599],[26601,26601],[26604,26604],[26606,26607],[26609,26609],[26611,26613],[26618,26618],[26623,26623],[26643,26643],[26646,26647],[26657,26657],[26665,26667],[26674,26674],[26676,26676],[26680,26681],[26684,26685],[26688,26692],[26694,26694],[26696,26696],[26701,26702],[26704,26705],[26707,26708],[26740,26740],[26742,26743],[26750,26751],[26753,26753],[26755,26755],[26757,26757],[26767,26767],[26771,26772],[26775,26775],[26779,26779],[26781,26781],[26783,26784],[26786,26786],[26791,26792],[26797,26797],[26799,26801],[26803,26803],[26805,26805],[26820,26820],[26822,26822],[26824,26825],[26827,26827],[26829,26829],[26834,26834],[26836,26837],[26839,26840],[26842,26842],[26847,26849],[26851,26851],[26855,26855],[26862,26863],[26866,26866],[26873,26874],[26884,26885],[26888,26888],[26891,26895],[26898,26898],[26917,26917],[26922,26922],[26928,26928],[26932,26932],[26937,26937],[26941,26941],[26943,26943],[26954,26954],[26963,26964],[26969,26970],[26972,26974],[26976,26976],[26978,26978],[26984,26984],[26986,26987],[26989,26991],[26996,26997],[26999,27001],[27010,27010],[27022,27022],[27025,27025],[27028,27029],[27035,27036],[27040,27040],[27047,27047],[27054,27054],[27057,27057],[27060,27060],[27067,27067],[27070,27071],[27073,27073],[27075,27075],[27082,27086],[27088,27088],[27091,27091],[27097,27097],[27106,27106],[27111,27112],[27115,27115],[27117,27117],[27122,27122],[27131,27131],[27133,27133],[27135,27135],[27138,27138],[27141,27141],[27146,27146],[27155,27156],[27159,27159],[27161,27161],[27163,27163],[27166,27167],[27169,27169],[27171,27171],[27189,27189],[27192,27194],[27197,27197],[27204,27204],[27206,27208],[27211,27211],[27224,27225],[27231,27231],[27233,27234],[27238,27238],[27243,27243],[27262,27264],[27268,27268],[27277,27278],[27280,27280],[27287,27287],[27292,27292],[27296,27296],[27298,27299],[27308,27308],[27310,27310],[27315,27315],[27320,27320],[27323,27323],[27330,27331],[27345,27345],[27347,27347],[27354,27355],[27358,27359],[27368,27368],[27370,27370],[27386,27387],[27396,27396],[27402,27402],[27410,27410],[27414,27414],[27424,27425],[27427,27427],[27442,27442],[27447,27450],[27453,27454],[27459,27459],[27463,27463],[27465,27465],[27468,27468],[27470,27470],[27472,27472],[27476,27476],[27481,27481],[27483,27483],[27487,27487],[27489,27494],[27498,27498],[27511,27513],[27515,27515],[27519,27520],[27523,27524],[27526,27526],[27529,27530],[27533,27533],[27541,27542],[27544,27544],[27550,27550],[27556,27556],[27562,27563],[27567,27567],[27570,27571],[27573,27573],[27575,27575],[27578,27578],[27580,27580],[27583,27584],[27589,27590],[27595,27595],[27597,27597],[27599,27599],[27602,27604],[27606,27606],[27608,27608],[27611,27611],[27627,27628],[27631,27631],[27635,27635],[27656,27656],[27663,27663],[27665,27665],[27667,27668],[27675,27675],[27683,27684],[27700,27700],[27704,27704],[27710,27714],[27726,27726],[27728,27728],[27733,27733],[27735,27735],[27740,27744],[27752,27752],[27754,27754],[27759,27760],[27762,27763],[27770,27770],[27773,27774],[27777,27779],[27782,27782],[27784,27784],[27788,27789],[27792,27792],[27794,27795],[27798,27798],[27801,27803],[27819,27819],[27822,27822],[27825,27825],[27827,27827],[27832,27839],[27841,27841],[27844,27845],[27849,27850],[27852,27852],[27859,27859],[27861,27861],[27863,27863],[27865,27867],[27869,27869],[27873,27875],[27877,27877],[27880,27880],[27887,27889],[27891,27891],[27908,27908],[27915,27916],[27922,27922],[27927,27927],[27929,27929],[27931,27931],[27934,27935],[27941,27941],[27945,27947],[27954,27955],[27957,27958],[27960,27960],[27963,27963],[27965,27966],[27969,27969],[27993,27994],[28003,28004],[28006,28006],[28009,28010],[28012,28012],[28014,28015],[28020,28020],[28023,28025],[28037,28037],[28039,28041],[28044,28044],[28046,28046],[28051,28051],[28053,28053],[28076,28076],[28079,28079],[28082,28082],[28085,28085],[28088,28088],[28092,28092],[28096,28096],[28101,28103],[28107,28108],[28111,28111],[28113,28114],[28117,28117],[28120,28122],[28126,28126],[28129,28129],[28132,28132],[28134,28134],[28136,28136],[28138,28140],[28142,28142],[28145,28147],[28149,28149],[28151,28151],[28153,28156],[28165,28165],[28185,28187],[28189,28189],[28191,28193],[28195,28199],[28203,28207],[28212,28212],[28216,28218],[28220,28220],[28222,28222],[28227,28227],[28234,28234],[28237,28238],[28246,28246],[28248,28248],[28251,28252],[28255,28255],[28263,28263],[28267,28267],[28270,28271],[28274,28274],[28303,28304],[28310,28310],[28312,28312],[28316,28317],[28319,28319],[28322,28322],[28325,28325],[28330,28331],[28335,28335],[28338,28338],[28342,28343],[28346,28346],[28349,28349],[28351,28351],[28354,28354],[28356,28357],[28361,28361],[28363,28364],[28369,28369],[28371,28373],[28396,28396],[28399,28399],[28402,28402],[28404,28404],[28407,28408],[28414,28415],[28417,28418],[28422,28422],[28425,28425],[28431,28431],[28435,28437],[28448,28448],[28450,28451],[28459,28460],[28465,28466],[28472,28472],[28478,28479],[28481,28481],[28497,28497],[28500,28500],[28504,28504],[28507,28507],[28511,28511],[28516,28516],[28518,28518],[28525,28528],[28536,28536],[28538,28538],[28540,28540],[28544,28544],[28546,28546],[28548,28548],[28550,28550],[28552,28552],[28558,28558],[28567,28567],[28577,28577],[28579,28580],[28586,28586],[28593,28593],[28595,28595],[28601,28601],[28608,28611],[28614,28614],[28628,28629],[28632,28632],[28635,28635],[28639,28641],[28644,28644],[28651,28652],[28654,28655],[28657,28657],[28666,28666],[28670,28670],[28673,28673],[28677,28679],[28681,28681],[28683,28683],[28687,28687],[28689,28689],[28693,28693],[28696,28696],[28698,28699],[28701,28701],[28703,28703],[28710,28712],[28720,28720],[28722,28722],[28734,28734],[28748,28748],[28753,28753],[28760,28760],[28771,28771],[28779,28779],[28784,28784],[28792,28792],[28796,28797],[28805,28805],[28810,28810],[28814,28814],[28818,28818],[28825,28825],[28843,28847],[28851,28851],[28856,28856],[28858,28858],[28872,28872],[28875,28875],[28879,28879],[28889,28889],[28893,28893],[28921,28921],[28925,28925],[28932,28932],[28937,28937],[28953,28954],[28956,28956],[28961,28961],[28966,28966],[28976,28976],[28982,28982],[28998,28999],[29001,29001],[29004,29004],[29006,29006],[29014,29014],[29017,29017],[29020,29020],[29026,29026],[29028,29031],[29033,29033],[29036,29036],[29038,29038],[29053,29053],[29060,29060],[29066,29066],[29071,29071],[29076,29076],[29081,29081],[29087,29087],[29096,29096],[29100,29100],[29105,29105],[29113,29113],[29118,29118],[29121,29121],[29123,29123],[29128,29129],[29134,29134],[29136,29136],[29138,29138],[29140,29141],[29151,29152],[29157,29159],[29164,29166],[29177,29177],[29179,29180],[29182,29183],[29190,29190],[29197,29197],[29200,29200],[29211,29211],[29224,29224],[29226,29226],[29228,29229],[29232,29232],[29237,29238],[29242,29243],[29245,29247],[29254,29256],[29259,29260],[29266,29266],[29272,29273],[29275,29275],[29277,29277],[29279,29279],[29281,29282],[29287,29287],[29289,29289],[29298,29298],[29300,29300],[29305,29305],[29309,29310],[29312,29313],[29330,29330],[29334,29334],[29346,29346],[29351,29351],[29356,29356],[29359,29359],[29376,29376],[29378,29380],[29382,29382],[29390,29390],[29392,29392],[29394,29394],[29399,29399],[29401,29401],[29408,29409],[29417,29417],[29431,29433],[29436,29437],[29450,29450],[29462,29463],[29467,29469],[29477,29477],[29481,29481],[29492,29492],[29494,29495],[29502,29503],[29508,29509],[29518,29518],[29527,29527],[29544,29544],[29546,29546],[29552,29552],[29554,29554],[29557,29557],[29559,29560],[29562,29563],[29572,29572],[29575,29575],[29577,29577],[29579,29579],[29590,29590],[29609,29609],[29618,29619],[29627,29627],[29632,29632],[29634,29634],[29640,29640],[29642,29642],[29645,29645],[29650,29650],[29654,29654],[29662,29662],[29664,29664],[29667,29667],[29669,29669],[29674,29674],[29677,29678],[29685,29685],[29688,29688],[29694,29694],[29699,29699],[29701,29703],[29705,29705],[29730,29730],[29733,29734],[29737,29738],[29742,29742],[29746,29750],[29754,29754],[29759,29759],[29761,29761],[29781,29781],[29785,29788],[29790,29791],[29794,29796],[29801,29802],[29807,29808],[29811,29811],[29822,29822],[29827,29827],[29833,29833],[29835,29835],[29854,29855],[29863,29863],[29872,29872],[29885,29885],[29898,29898],[29903,29903],[29908,29908],[29916,29916],[29920,29920],[29922,29923],[29926,29926],[29934,29934],[29942,29943],[29955,29956],[29964,29965],[29969,29969],[29971,29971],[29973,29973],[29976,29976],[29978,29978],[29980,29980],[29983,29983],[29989,29990],[29992,29992],[29995,29996],[29999,30003],[30007,30008],[30010,30010],[30027,30028],[30031,30031],[30036,30036],[30041,30045],[30050,30050],[30052,30054],[30058,30059],[30063,30064],[30070,30072],[30079,30079],[30086,30087],[30090,30091],[30095,30095],[30097,30097],[30100,30100],[30106,30106],[30109,30109],[30115,30115],[30117,30117],[30123,30123],[30130,30131],[30133,30133],[30136,30137],[30140,30142],[30146,30146],[30149,30149],[30151,30151],[30154,30154],[30157,30157],[30162,30162],[30164,30165],[30168,30169],[30171,30171],[30174,30174],[30178,30179],[30192,30192],[30194,30196],[30202,30202],[30204,30204],[30206,30207],[30209,30209],[30217,30217],[30219,30219],[30221,30221],[30239,30242],[30244,30244],[30246,30247],[30256,30256],[30260,30260],[30274,30274],[30278,30280],[30284,30284],[30290,30290],[30294,30294],[30296,30296],[30300,30300],[30305,30306],[30313,30314],[30316,30316],[30320,30320],[30322,30322],[30328,30328],[30331,30334],[30338,30338],[30340,30340],[30342,30344],[30347,30347],[30350,30350],[30355,30355],[30358,30358],[30361,30364],[30366,30366],[30374,30374],[30382,30382],[30384,30384],[30388,30388],[30392,30392],[30394,30394],[30399,30399],[30402,30403],[30406,30406],[30408,30408],[30410,30410],[30413,30413],[30418,30418],[30427,30428],[30430,30431],[30433,30433],[30435,30437],[30439,30439],[30442,30442],[30446,30446],[30450,30450],[30452,30452],[30456,30456],[30459,30459],[30462,30462],[30465,30465],[30468,30468],[30471,30473],[30475,30475],[30491,30491],[30495,30496],[30501,30501],[30505,30505],[30519,30520],[30522,30522],[30524,30524],[30534,30535],[30554,30555],[30561,30563],[30565,30566],[30568,30568],[30571,30571],[30585,30585],[30590,30591],[30603,30603],[30606,30606],[30609,30609],[30622,30622],[30624,30624],[30629,30629],[30636,30637],[30640,30640],[30643,30643],[30646,30646],[30651,30653],[30655,30655],[30663,30663],[30669,30669],[30679,30679],[30682,30684],[30690,30691],[30693,30693],[30695,30695],[30697,30697],[30701,30703],[30707,30707],[30716,30716],[30722,30722],[30732,30732],[30738,30738],[30740,30740],[30752,30753],[30757,30759],[30770,30770],[30772,30772],[30789,30789],[30798,30798],[30813,30813],[30820,30820],[30827,30828],[30831,30831],[30844,30844],[30854,30855],[30860,30860],[30862,30862],[30865,30865],[30867,30867],[30869,30869],[30871,30871],[30874,30874],[30883,30883],[30887,30887],[30889,30890],[30906,30906],[30908,30908],[30910,30910],[30913,30913],[30917,30917],[30922,30923],[30928,30929],[30932,30932],[30938,30938],[30951,30952],[30956,30956],[30959,30959],[30964,30964],[30973,30973],[30977,30977],[30990,30990],[30993,30994],[31001,31001],[31014,31014],[31018,31020],[31034,31034],[31038,31038],[31040,31041],[31047,31049],[31056,31056],[31059,31059],[31061,31063],[31066,31066],[31069,31072],[31077,31077],[31080,31080],[31085,31085],[31098,31098],[31103,31103],[31105,31105],[31114,31114],[31117,31119],[31124,31124],[31131,31131],[31142,31143],[31146,31146],[31150,31150],[31152,31153],[31155,31155],[31161,31162],[31165,31169],[31177,31177],[31179,31179],[31185,31186],[31189,31189],[31192,31192],[31199,31199],[31203,31204],[31206,31207],[31209,31209],[31212,31212],[31227,31227],[31232,31232],[31240,31240],[31243,31243],[31245,31245],[31252,31252],[31255,31258],[31260,31260],[31263,31264],[31278,31278],[31281,31281],[31287,31287],[31291,31293],[31295,31296],[31302,31302],[31309,31310],[31319,31319],[31329,31330],[31337,31337],[31339,31339],[31344,31344],[31348,31348],[31350,31350],[31353,31354],[31359,31359],[31361,31361],[31364,31364],[31368,31368],[31378,31378],[31381,31384],[31391,31391],[31401,31402],[31406,31407],[31414,31414],[31418,31418],[31423,31423],[31428,31429],[31431,31431],[31434,31435],[31441,31441],[31449,31449],[31455,31456],[31459,31459],[31461,31462],[31467,31467],[31469,31469],[31471,31471],[31478,31478],[31481,31482],[31487,31487],[31492,31492],[31494,31494],[31496,31496],[31498,31498],[31503,31503],[31505,31505],[31512,31513],[31515,31515],[31518,31518],[31520,31520],[31525,31526],[31528,31528],[31532,31532],[31539,31539],[31541,31541],[31557,31558],[31560,31561],[31563,31565],[31567,31570],[31572,31572],[31574,31574],[31589,31589],[31591,31591],[31598,31598],[31600,31601],[31604,31605],[31623,31623],[31627,31627],[31629,31629],[31631,31631],[31636,31637],[31639,31641],[31644,31645],[31649,31649],[31661,31661],[31665,31665],[31668,31668],[31672,31672],[31680,31681],[31684,31684],[31686,31687],[31689,31689],[31691,31692],[31709,31709],[31712,31712],[31716,31718],[31721,31721],[31731,31731],[31735,31735],[31744,31744],[31751,31751],[31757,31757],[31761,31761],[31774,31775],[31777,31777],[31779,31779],[31783,31783],[31786,31787],[31799,31800],[31805,31808],[31811,31811],[31820,31821],[31824,31824],[31828,31828],[31839,31840],[31844,31845],[31852,31852],[31859,31859],[31861,31861],[31873,31873],[31881,31881],[31885,31885],[31890,31890],[31893,31893],[31895,31896],[31903,31903],[31905,31906],[31909,31909],[31912,31912],[31921,31923],[31929,31929],[31933,31934],[31941,31941],[31946,31946],[31954,31954],[31958,31958],[31964,31964],[31966,31968],[31970,31970],[31975,31975],[31983,31983],[31986,31986],[31988,31988],[31990,31990],[31992,31992],[31995,31995],[31998,31998],[32e3,32e3],[32002,32002],[32004,32006],[32010,32011],[32013,32013],[32016,32016],[32020,32021],[32023,32028],[32032,32034],[32043,32044],[32046,32048],[32050,32051],[32053,32053],[32057,32058],[32063,32063],[32066,32070],[32078,32080],[32086,32086],[32091,32092],[32094,32094],[32097,32099],[32102,32102],[32104,32104],[32110,32110],[32113,32115],[32121,32121],[32125,32125],[32143,32143],[32147,32147],[32156,32156],[32159,32160],[32162,32163],[32172,32178],[32180,32181],[32183,32184],[32186,32187],[32189,32191],[32199,32199],[32202,32203],[32210,32210],[32216,32216],[32218,32218],[32221,32222],[32224,32225],[32227,32227],[32232,32233],[32236,32236],[32239,32239],[32242,32242],[32244,32244],[32251,32251],[32265,32267],[32274,32274],[32283,32283],[32286,32287],[32289,32291],[32299,32299],[32302,32302],[32305,32306],[32309,32309],[32311,32311],[32313,32315],[32317,32318],[32321,32321],[32323,32323],[32326,32326],[32338,32338],[32340,32342],[32345,32346],[32350,32350],[32353,32353],[32361,32363],[32365,32365],[32368,32368],[32377,32377],[32379,32381],[32386,32386],[32392,32392],[32394,32394],[32396,32396],[32399,32399],[32403,32404],[32406,32406],[32411,32412],[32566,32566],[32568,32568],[32570,32570],[32581,32581],[32588,32589],[32592,32593],[32596,32597],[32600,32600],[32607,32608],[32615,32619],[32622,32622],[32624,32624],[32626,32626],[32629,32629],[32631,32631],[32633,32633],[32643,32643],[32645,32648],[32650,32650],[32652,32652],[32654,32654],[32660,32660],[32666,32666],[32669,32670],[32673,32673],[32676,32676],[32680,32681],[32687,32687],[32690,32690],[32694,32694],[32696,32697],[32701,32701],[32705,32705],[32709,32709],[32714,32714],[32716,32716],[32722,32722],[32724,32725],[32736,32737],[32742,32742],[32745,32745],[32747,32747],[32752,32752],[32755,32755],[32761,32761],[32763,32764],[32768,32769],[32771,32774],[32779,32780],[32784,32784],[32786,32786],[32789,32789],[32791,32793],[32796,32796],[32801,32801],[32808,32808],[32819,32819],[32822,32822],[32829,32829],[32831,32831],[32838,32838],[32842,32842],[32850,32850],[32854,32854],[32856,32856],[32858,32858],[32862,32862],[32879,32880],[32882,32883],[32886,32887],[32889,32889],[32893,32895],[32900,32903],[32905,32905],[32907,32908],[32915,32915],[32918,32918],[32920,32920],[32922,32923],[32925,32925],[32929,32930],[32933,32933],[32937,32938],[32941,32941],[32943,32943],[32945,32946],[32948,32948],[32954,32954],[32963,32964],[32972,32972],[32974,32974],[32982,32982],[32985,32987],[32989,32990],[32993,32993],[32996,32997],[33007,33007],[33009,33009],[33012,33012],[33016,33016],[33020,33021],[33026,33026],[33029,33030],[33032,33032],[33034,33034],[33051,33051],[33059,33059],[33065,33065],[33071,33071],[33081,33081],[33086,33086],[33094,33094],[33099,33099],[33102,33102],[33104,33105],[33107,33109],[33125,33126],[33131,33131],[33134,33134],[33136,33137],[33140,33140],[33144,33146],[33151,33152],[33154,33155],[33160,33160],[33162,33162],[33167,33167],[33173,33173],[33178,33178],[33180,33181],[33184,33184],[33187,33187],[33192,33193],[33200,33200],[33203,33203],[33205,33205],[33210,33210],[33213,33216],[33218,33218],[33222,33222],[33225,33225],[33229,33229],[33233,33233],[33240,33242],[33247,33248],[33251,33251],[33253,33253],[33255,33256],[33258,33258],[33261,33261],[33267,33268],[33274,33276],[33278,33278],[33281,33282],[33285,33285],[33287,33290],[33292,33293],[33296,33296],[33298,33298],[33302,33302],[33307,33308],[33310,33311],[33322,33324],[33331,33331],[33333,33337],[33344,33344],[33351,33351],[33368,33370],[33375,33375],[33380,33380],[33382,33382],[33384,33384],[33387,33387],[33390,33391],[33393,33394],[33399,33400],[33406,33406],[33419,33419],[33421,33421],[33426,33426],[33433,33433],[33437,33437],[33439,33439],[33445,33445],[33451,33453],[33455,33455],[33457,33457],[33459,33459],[33464,33465],[33467,33467],[33469,33469],[33489,33492],[33495,33495],[33497,33497],[33499,33500],[33502,33503],[33505,33505],[33507,33507],[33509,33511],[33515,33515],[33521,33521],[33523,33524],[33529,33531],[33537,33542],[33545,33545],[33558,33559],[33564,33564],[33576,33576],[33579,33579],[33583,33583],[33585,33586],[33588,33590],[33592,33593],[33600,33600],[33605,33605],[33609,33610],[33615,33616],[33618,33618],[33651,33651],[33653,33653],[33655,33655],[33659,33660],[33663,33663],[33671,33671],[33673,33674],[33678,33678],[33683,33683],[33686,33686],[33690,33690],[33694,33694],[33696,33696],[33698,33698],[33704,33704],[33706,33707],[33725,33725],[33729,33729],[33733,33733],[33735,33735],[33738,33738],[33740,33740],[33742,33742],[33750,33750],[33752,33752],[33756,33756],[33759,33760],[33769,33769],[33771,33771],[33775,33778],[33780,33780],[33782,33782],[33787,33787],[33789,33789],[33795,33796],[33799,33799],[33802,33806],[33811,33811],[33833,33833],[33836,33836],[33841,33841],[33845,33845],[33848,33848],[33852,33853],[33862,33862],[33865,33865],[33870,33870],[33879,33879],[33883,33883],[33889,33889],[33891,33891],[33894,33894],[33897,33897],[33899,33903],[33909,33909],[33911,33911],[33913,33914],[33922,33922],[33936,33936],[33940,33940],[33945,33945],[33948,33948],[33951,33951],[33953,33953],[33970,33970],[33972,33972],[33976,33977],[33979,33980],[33983,33983],[33985,33985],[33988,33988],[33990,33990],[33993,33995],[33997,33997],[34e3,34001],[34006,34006],[34028,34028],[34030,34030],[34036,34036],[34044,34044],[34047,34048],[34054,34054],[34065,34065],[34067,34069],[34071,34072],[34074,34074],[34079,34079],[34081,34081],[34083,34083],[34086,34086],[34092,34093],[34109,34110],[34112,34113],[34115,34115],[34120,34122],[34126,34126],[34131,34131],[34133,34133],[34135,34137],[34147,34147],[34152,34155],[34157,34157],[34167,34167],[34174,34174],[34176,34176],[34180,34180],[34183,34184],[34186,34186],[34192,34193],[34196,34196],[34201,34201],[34203,34204],[34212,34212],[34214,34214],[34216,34218],[34223,34224],[34233,34234],[34249,34249],[34253,34253],[34255,34256],[34261,34261],[34268,34269],[34276,34277],[34281,34282],[34295,34295],[34297,34299],[34302,34302],[34310,34311],[34314,34315],[34327,34327],[34330,34330],[34338,34338],[34349,34349],[34367,34367],[34381,34382],[34384,34384],[34388,34389],[34395,34396],[34398,34399],[34407,34407],[34411,34411],[34417,34417],[34425,34425],[34427,34427],[34442,34444],[34451,34451],[34453,34453],[34467,34468],[34473,34474],[34479,34480],[34486,34486],[34500,34500],[34502,34503],[34505,34505],[34507,34507],[34516,34516],[34521,34521],[34523,34523],[34526,34527],[34532,34532],[34537,34537],[34540,34541],[34552,34553],[34555,34555],[34558,34558],[34560,34560],[34562,34563],[34566,34566],[34568,34570],[34573,34573],[34577,34578],[34584,34584],[34586,34586],[34588,34588],[34597,34597],[34601,34601],[34612,34612],[34615,34615],[34619,34619],[34623,34623],[34636,34636],[34638,34638],[34643,34643],[34645,34645],[34647,34647],[34649,34649],[34655,34656],[34659,34659],[34662,34662],[34664,34664],[34666,34666],[34670,34670],[34676,34676],[34678,34678],[34680,34680],[34690,34690],[34701,34701],[34719,34719],[34722,34722],[34731,34731],[34735,34735],[34739,34739],[34746,34747],[34749,34749],[34752,34752],[34756,34756],[34758,34758],[34763,34763],[34770,34770],[34784,34784],[34796,34796],[34799,34799],[34802,34802],[34806,34807],[34809,34809],[34811,34811],[34814,34814],[34821,34821],[34829,34829],[34833,34833],[34837,34838],[34847,34847],[34849,34851],[34865,34865],[34870,34870],[34873,34873],[34875,34875],[34880,34880],[34884,34884],[34892,34893],[34898,34899],[34903,34903],[34905,34905],[34907,34907],[34909,34909],[34913,34915],[34920,34920],[34923,34923],[34928,34928],[34930,34930],[34933,34933],[34935,34935],[34941,34943],[34945,34946],[34952,34952],[34955,34955],[34957,34957],[34962,34962],[34966,34967],[34969,34969],[34974,34974],[34978,34978],[34980,34980],[34987,34987],[34993,34993],[34999,34999],[35009,35010],[35028,35029],[35032,35033],[35036,35037],[35039,35039],[35041,35041],[35048,35048],[35058,35060],[35064,35065],[35068,35070],[35074,35074],[35079,35079],[35082,35082],[35084,35084],[35088,35088],[35090,35091],[35102,35102],[35109,35109],[35114,35115],[35126,35126],[35128,35128],[35131,35131],[35137,35137],[35140,35140],[35148,35148],[35158,35158],[35166,35168],[35172,35172],[35174,35174],[35178,35178],[35181,35181],[35183,35183],[35186,35186],[35188,35188],[35198,35199],[35201,35201],[35203,35203],[35206,35206],[35208,35208],[35211,35211],[35215,35215],[35219,35219],[35222,35224],[35233,35233],[35238,35238],[35242,35242],[35244,35244],[35247,35247],[35250,35250],[35258,35258],[35261,35261],[35263,35264],[35282,35282],[35290,35290],[35292,35293],[35299,35299],[35302,35302],[35316,35316],[35320,35320],[35328,35328],[35330,35331],[35336,35336],[35338,35338],[35340,35340],[35342,35342],[35344,35344],[35346,35347],[35350,35352],[35355,35355],[35357,35357],[35359,35359],[35363,35363],[35365,35365],[35370,35370],[35373,35373],[35377,35377],[35380,35380],[35382,35382],[35386,35388],[35393,35393],[35398,35398],[35400,35400],[35408,35410],[35412,35413],[35419,35419],[35422,35422],[35424,35424],[35426,35427],[35430,35430],[35433,35433],[35435,35438],[35440,35443],[35449,35449],[35452,35452],[35458,35458],[35460,35461],[35463,35463],[35468,35469],[35473,35473],[35475,35475],[35477,35477],[35480,35480],[35482,35482],[35486,35486],[35488,35489],[35491,35496],[35504,35504],[35506,35506],[35513,35513],[35516,35516],[35518,35519],[35522,35522],[35524,35524],[35527,35527],[35531,35531],[35533,35533],[35535,35535],[35538,35538],[35542,35542],[35547,35548],[35550,35554],[35556,35556],[35558,35559],[35563,35563],[35565,35566],[35569,35569],[35571,35571],[35574,35576],[35578,35578],[35582,35582],[35584,35586],[35588,35588],[35591,35591],[35598,35598],[35600,35600],[35604,35604],[35606,35607],[35609,35611],[35613,35613],[35616,35616],[35622,35622],[35624,35624],[35627,35628],[35635,35635],[35641,35641],[35646,35646],[35649,35649],[35657,35657],[35662,35663],[35667,35667],[35670,35670],[35672,35672],[35674,35674],[35676,35676],[35679,35679],[35686,35686],[35691,35692],[35695,35696],[35700,35700],[35703,35703],[35709,35709],[35711,35712],[35722,35722],[35724,35724],[35726,35726],[35730,35731],[35734,35734],[35737,35738],[35895,35895],[35903,35903],[35905,35905],[35910,35910],[35912,35912],[35914,35914],[35916,35916],[35918,35918],[35920,35920],[35925,35925],[35930,35930],[35937,35938],[35946,35948],[35960,35962],[35970,35970],[35973,35973],[35977,35978],[35980,35981],[35988,35988],[35992,35992],[35997,35998],[36e3,36002],[36007,36012],[36015,36016],[36018,36020],[36022,36024],[36027,36029],[36031,36036],[36039,36040],[36042,36042],[36049,36049],[36051,36051],[36058,36058],[36060,36060],[36062,36062],[36064,36064],[36066,36068],[36070,36070],[36074,36074],[36077,36077],[36080,36080],[36084,36084],[36090,36093],[36100,36101],[36103,36104],[36106,36106],[36109,36109],[36111,36112],[36115,36116],[36118,36118],[36196,36196],[36198,36199],[36203,36203],[36205,36205],[36208,36208],[36211,36212],[36214,36215],[36225,36225],[36229,36229],[36234,36234],[36249,36249],[36259,36259],[36264,36264],[36275,36275],[36282,36282],[36286,36286],[36290,36290],[36299,36300],[36303,36303],[36310,36310],[36314,36315],[36317,36317],[36319,36319],[36321,36321],[36323,36323],[36328,36328],[36330,36331],[36335,36335],[36339,36339],[36348,36348],[36351,36351],[36361,36362],[36367,36368],[36381,36383],[36400,36400],[36404,36405],[36418,36418],[36420,36420],[36423,36426],[36428,36428],[36432,36432],[36437,36437],[36441,36441],[36447,36448],[36451,36452],[36466,36466],[36468,36468],[36470,36470],[36476,36476],[36481,36481],[36484,36485],[36487,36487],[36490,36491],[36493,36493],[36497,36497],[36499,36500],[36513,36513],[36522,36524],[36544,36544],[36554,36557],[36559,36559],[36562,36562],[36571,36571],[36575,36575],[36587,36587],[36600,36600],[36603,36604],[36606,36606],[36611,36611],[36613,36613],[36617,36618],[36626,36629],[36635,36637],[36639,36639],[36646,36646],[36649,36650],[36655,36655],[36659,36659],[36664,36665],[36667,36667],[36670,36671],[36674,36674],[36676,36678],[36681,36681],[36685,36686],[36695,36695],[36703,36703],[36705,36708],[36763,36764],[36767,36767],[36771,36771],[36776,36776],[36781,36786],[36799,36799],[36802,36802],[36804,36805],[36814,36814],[36817,36817],[36820,36820],[36834,36834],[36837,36838],[36842,36843],[36845,36845],[36848,36848],[36852,36852],[36855,36856],[36858,36858],[36861,36861],[36864,36865],[36867,36867],[36869,36870],[36875,36875],[36877,36877],[36879,36881],[36884,36887],[36889,36890],[36893,36899],[36910,36910],[36913,36914],[36917,36918],[36920,36920],[36924,36924],[36926,36926],[36929,36930],[36935,36935],[36937,36939],[36941,36949],[36952,36953],[36956,36956],[36958,36958],[36960,36960],[36963,36963],[36967,36969],[36973,36975],[36978,36978],[36981,36984],[36986,36986],[36988,36989],[36991,36996],[36999,36999],[37002,37002],[37007,37007],[37009,37009],[37027,37027],[37030,37030],[37034,37034],[37039,37039],[37041,37041],[37045,37045],[37048,37048],[37057,37057],[37066,37066],[37070,37070],[37083,37083],[37089,37090],[37092,37092],[37096,37096],[37101,37101],[37109,37109],[37117,37117],[37122,37122],[37138,37138],[37145,37145],[37159,37159],[37165,37165],[37168,37168],[37170,37170],[37193,37198],[37202,37202],[37206,37206],[37208,37208],[37218,37219],[37221,37221],[37225,37226],[37228,37228],[37234,37235],[37237,37237],[37239,37240],[37250,37250],[37255,37255],[37257,37257],[37259,37259],[37261,37261],[37264,37264],[37266,37266],[37276,37276],[37282,37282],[37290,37292],[37295,37295],[37297,37297],[37300,37301],[37306,37306],[37312,37313],[37318,37319],[37321,37321],[37323,37329],[37335,37336],[37338,37338],[37340,37341],[37347,37348],[37350,37351],[37357,37358],[37365,37365],[37375,37375],[37382,37382],[37386,37386],[37389,37389],[37392,37393],[37396,37397],[37406,37406],[37428,37428],[37431,37431],[37433,37434],[37439,37440],[37445,37445],[37448,37449],[37451,37451],[37454,37454],[37456,37457],[37463,37463],[37466,37467],[37470,37470],[37476,37476],[37478,37479],[37496,37496],[37502,37502],[37504,37504],[37507,37507],[37509,37509],[37512,37512],[37521,37521],[37523,37523],[37525,37526],[37528,37528],[37530,37532],[37543,37543],[37559,37559],[37583,37584],[37586,37587],[37589,37589],[37591,37591],[37593,37593],[37600,37600],[37604,37604],[37607,37607],[37609,37610],[37624,37628],[37631,37631],[37634,37634],[37636,37636],[37638,37638],[37647,37648],[37656,37658],[37661,37662],[37664,37667],[37669,37670],[37672,37672],[37675,37675],[37678,37679],[37685,37685],[37706,37707],[37709,37709],[37716,37716],[37718,37719],[37723,37724],[37728,37728],[37740,37740],[37744,37744],[37749,37749],[37756,37756],[37758,37758],[37772,37772],[37780,37780],[37782,37783],[37786,37786],[37796,37796],[37799,37799],[37804,37804],[37806,37806],[37808,37808],[37827,37827],[37832,37832],[37840,37841],[37846,37848],[37853,37854],[37857,37857],[37860,37860],[37864,37864],[37880,37880],[37891,37891],[37895,37895],[37904,37904],[37907,37908],[37912,37913],[37931,37931],[37937,37937],[37941,37942],[37944,37944],[37946,37946],[37956,37957],[37960,37960],[37969,37970],[37982,37982],[37984,37984],[37986,37986],[37994,37994],[38e3,38e3],[38005,38005],[38007,38007],[38012,38015],[38017,38017],[38263,38263],[38272,38272],[38274,38275],[38281,38281],[38283,38283],[38287,38287],[38289,38292],[38296,38296],[38307,38309],[38312,38312],[38317,38317],[38329,38329],[38331,38332],[38334,38334],[38339,38339],[38343,38343],[38346,38346],[38348,38349],[38356,38358],[38364,38364],[38369,38370],[38373,38373],[38428,38428],[38433,38433],[38440,38440],[38442,38442],[38446,38447],[38450,38450],[38459,38459],[38463,38464],[38466,38466],[38468,38468],[38475,38477],[38479,38480],[38491,38495],[38498,38500],[38506,38506],[38508,38508],[38512,38512],[38514,38515],[38517,38520],[38525,38525],[38533,38534],[38536,38536],[38538,38539],[38541,38542],[38548,38549],[38551,38553],[38555,38556],[38567,38568],[38570,38570],[38576,38577],[38580,38580],[38584,38585],[38587,38588],[38592,38593],[38596,38599],[38601,38601],[38603,38606],[38613,38614],[38617,38617],[38619,38620],[38626,38627],[38632,38632],[38634,38634],[38640,38640],[38642,38642],[38646,38647],[38649,38649],[38651,38651],[38656,38656],[38660,38660],[38662,38664],[38669,38671],[38673,38673],[38675,38675],[38678,38678],[38681,38681],[38684,38684],[38686,38686],[38692,38692],[38695,38695],[38698,38698],[38704,38704],[38706,38706],[38712,38713],[38717,38718],[38722,38724],[38726,38726],[38728,38729],[38738,38738],[38742,38742],[38748,38748],[38750,38750],[38752,38754],[38758,38758],[38760,38761],[38772,38772],[38778,38778],[38780,38780],[38785,38785],[38788,38789],[38795,38795],[38797,38797],[38799,38799],[38808,38808],[38812,38812],[38816,38816],[38819,38819],[38822,38822],[38824,38824],[38827,38827],[38829,38829],[38835,38835],[38851,38851],[38854,38854],[38859,38859],[38867,38867],[38876,38876],[38893,38893],[38899,38899],[38902,38902],[38907,38907],[38911,38911],[38913,38915],[38917,38918],[38920,38920],[38924,38924],[38927,38931],[38935,38936],[38945,38945],[38948,38948],[38957,38957],[38960,38960],[38967,38968],[38971,38971],[38982,38982],[38988,38991],[38999,39e3],[39003,39003],[39006,39006],[39013,39013],[39015,39015],[39019,39019],[39023,39025],[39027,39028],[39080,39080],[39087,39087],[39089,39089],[39094,39094],[39108,39108],[39110,39110],[39131,39131],[39135,39135],[39138,39138],[39145,39145],[39147,39147],[39149,39149],[39151,39151],[39154,39154],[39156,39156],[39164,39166],[39171,39171],[39173,39173],[39177,39178],[39180,39180],[39184,39184],[39186,39188],[39192,39192],[39198,39198],[39201,39201],[39204,39204],[39207,39208],[39212,39212],[39214,39214],[39229,39230],[39237,39237],[39241,39241],[39243,39244],[39248,39250],[39253,39253],[39255,39255],[39318,39321],[39326,39326],[39333,39333],[39336,39336],[39340,39342],[39347,39348],[39361,39361],[39376,39378],[39381,39381],[39384,39384],[39387,39387],[39389,39389],[39391,39391],[39394,39394],[39405,39406],[39409,39409],[39416,39416],[39419,39419],[39423,39423],[39425,39425],[39429,39429],[39438,39439],[39449,39449],[39467,39467],[39472,39472],[39479,39479],[39486,39486],[39488,39488],[39490,39491],[39493,39493],[39501,39502],[39506,39506],[39509,39509],[39511,39511],[39514,39515],[39519,39519],[39522,39522],[39524,39525],[39529,39531],[39592,39592],[39597,39597],[39600,39600],[39608,39608],[39612,39612],[39616,39616],[39631,39631],[39633,39633],[39635,39636],[39640,39640],[39644,39644],[39647,39647],[39651,39651],[39654,39654],[39659,39659],[39661,39663],[39665,39665],[39671,39671],[39675,39675],[39686,39686],[39704,39704],[39706,39706],[39711,39711],[39714,39715],[39717,39717],[39719,39721],[39726,39727],[39729,39730],[39739,39740],[39745,39749],[39757,39759],[39761,39761],[39764,39764],[39768,39768],[39770,39770],[39791,39791],[39796,39797],[39825,39827],[39840,39840],[39848,39848],[39850,39851],[39853,39854],[39865,39865],[39872,39872],[39878,39878],[39881,39882],[39892,39892],[39894,39894],[39899,39899],[39905,39906],[39908,39908],[39912,39912],[39920,39920],[39942,39942],[39944,39945],[39949,39949],[39954,39956],[39969,39969],[39972,39973],[39981,39981],[39986,39986],[39993,39993],[39995,39995],[39998,39998],[40006,40006],[40008,40008],[40018,40018],[40023,40023],[40032,40032],[40039,40039],[40056,40056],[40165,40165],[40167,40167],[40169,40169],[40179,40180],[40182,40182],[40195,40195],[40198,40201],[40210,40210],[40213,40213],[40219,40219],[40223,40223],[40227,40227],[40230,40230],[40232,40232],[40251,40251],[40254,40255],[40257,40257],[40273,40273],[40281,40281],[40284,40285],[40288,40289],[40299,40300],[40303,40304],[40306,40306],[40327,40327],[40329,40329],[40346,40346],[40356,40356],[40361,40361],[40367,40367],[40370,40370],[40372,40372],[40376,40376],[40378,40379],[40385,40386],[40399,40399],[40403,40403],[40407,40407],[40409,40409],[40422,40422],[40429,40429],[40431,40431],[40434,40434],[40440,40442],[40445,40445],[40473,40475],[40478,40478],[40565,40565],[40569,40569],[40572,40573],[40575,40575],[40584,40584],[40587,40588],[40593,40595],[40599,40599],[40605,40605],[40607,40607],[40613,40613],[40617,40617],[40621,40621],[40628,40629],[40635,40636],[40638,40638],[40643,40643],[40652,40657],[40660,40660],[40664,40664],[40667,40670],[40672,40672],[40677,40677],[40680,40680],[40687,40687],[40692,40692],[40694,40695],[40697,40697],[40699,40701],[40711,40711],[40718,40718],[40723,40723],[40725,40725],[40736,40736],[40748,40748],[40763,40763],[40766,40766],[40778,40779],[40782,40783],[40786,40786],[40788,40788],[40799,40801],[40803,40803],[40806,40807],[40810,40810],[40812,40812],[40818,40818],[40822,40823],[40845,40845],[40853,40853],[40860,40860],[40864,40864],[65292,65292],[65294,65294],[65306,65307]];var Se=i=>document.querySelector(i),dn=document.body,mc="assets/",cr=matchMedia("(prefers-reduced-motion: reduce)").matches,Ro=45*6e4,a3=7*864e5,ld=5,o3=i=>i<.5?4*i*i*i:1-(-2*i+2)**3/2,wi=i=>i*i*(3-2*i),gc=i=>1-(1-i)**3,Hn=(i,t,e)=>i+(t-i)*e,sn=(i,t=0,e=1)=>Math.min(e,Math.max(t,i)),_c=class{constructor(){this.sound=new Ao,this.sound.on=Ie.get("mute")!==!0,this.state="gate",this.busy=!1,this.tw=new Set,this.on=new Float32Array(8),this.look={yaw:0,pitch:0,ty:0,tp:0,z:0,tz:0},this.bow=0,this.shift=0,this.tshift=0,this.side=0,this.tside=0,this.t=0,this.stir=0,this.sets=[],this.flowers=[],this.sheets=[],this.hall=bi(Ie.get("hall")||Mi),this.photo=Ie.get("photo"),this.guest=!1,this.at=""}got(t){return Ie.get(t+this.at)}left(t,e){Ie.put(t+this.at,e)}async boot(){Yu(od);let t=/[#&]t=([\w-]+)/.exec(location.hash);if(t){let s=await sd(t[1]);if(s){this.hall=s.hall,this.photo=s.photo,this.guest=!0;let r=5381;for(let a of t[1].slice(0,400))r=(r*33^a.charCodeAt(0))>>>0;this.at="."+r.toString(36)}}if(!this.guest&&this.photo&&"mono"in this.photo)try{this.photo=await Nu(this.photo),Ie.put("photo",this.photo)}catch{this.photo=null}this.words(),ad(this),this.bind();let e=Se("#c"),n;try{n=this.r=new ho({canvas:e,antialias:!0,powerPreference:"high-performance"})}catch{dn.classList.add("flat"),Se("#hint").textContent="\u9019\u500B\u700F\u89BD\u5668\u6253\u4E0D\u958B\u7ACB\u9AD4\u756B\u9762\uFF0C\u63DB\u4E00\u500B\u700F\u89BD\u5668\u8A66\u8A66\u3002";return}n.toneMapping=$s,n.toneMappingExposure=1,n.outputColorSpace=Ee,n.setClearColor(328450,1),Zt.uExpo.value=2.4,this.scene=new Ps,this.cam=new He(58,1,.05,40),this.pose={p:new U,t:new U,f:58},this.w=new go(mc,Math.min(8,n.capabilities.getMaxAnisotropy())),this.scene.add(this.w.root),this.w.hall.visible=!1,this.resize(),addEventListener("resize",()=>this.resize()),this.setPose(this.poses().gate),await this.w.load(),this.props(),Zt.uEnv.value=this.w.image("env.webp",{mip:!0}),Zt.uEnv.value.wrapS=li,Zt.uEnvMix.value=1,await Promise.all([this.w.textures(),vi(mc+"tex_paper.webp").then(s=>this.xuan=s).catch(()=>{}),vi(mc+"tex_wood_table.webp").then(s=>this.board=s).catch(()=>{})]),await this.dress(),this.restore(),await this.warm(),this.clock=performance.now(),n.setAnimationLoop(s=>this.frame(s)),await new Promise(s=>requestAnimationFrame(()=>requestAnimationFrame(s))),dn.classList.add("ready"),this.ready=!0,this.wantIn&&this.enter()}async warm(){let{r:t,w:e}=this,n=So(.1,.1,1,1);n.userData.u.map.value=this.jossTex,n.position.set(0,1,-3),this.inside.add(n);let s=this.makeSet();s.g.position.set(0,1,-3);let r=this.spare=this.hang({map:fc(),w:.1,h:.1},1);this.inside.add(r),await t.compileAsync(this.scene,this.cam);let a=[e.hall,this.inside,this.fires,...this.tea.map(o=>o.d)].map(o=>[o,o.visible]);for(let[o]of a)o.visible=!0;t.setViewport(0,0,32,48);for(let o of["gate","hall","fire"])this.setPose(this.poses()[o]),this.cam.position.copy(this.pose.p),this.cam.lookAt(this.pose.t),this.cam.updateMatrixWorld(),t.render(this.scene,this.cam);t.setViewport(0,0,innerWidth,innerHeight),t.clear();for(let[o,l]of a)o.visible=l;n.visible=!1,this.inside.remove(s.g,r),this.setPose(this.poses().gate)}poses(){let t=innerWidth/innerHeight,e=t<1,n=sn((.62-t)/.16),s=a=>a+(e?n*3:0),r=(...a)=>new U(...a);return{gate:{p:r(0,1.32,e?4.25:4.5),t:r(0,e?1.98:1.94,0),f:e?57:50},hall:{p:r(0,1.5,e?-1:-1.2),t:r(0,e?1.6:1.66,-5.2),f:e?s(61):54},altar:{p:r(0,1.5,e?-2.05:-2.35),t:r(0,1.3,-4.6),f:e?s(56):50},table:{p:r(0,1.46,e?-2.72:-2.85),t:r(0,.93,-3.98),f:e?s(54):46},tablet:{p:r(0,1.42,e?-4.2:-4.12),t:r(0,e?1.42:1.36,-5.06),f:e?s(50):44},photo:{p:r(0,1.92,e?-2.85:-3.55),t:r(0,e?2:innerHeight<560?1.93:2.04,-5.44),f:e?s(46):innerHeight<560?48:42},face:{p:r(0,1.98,e?-2.2:-3.3),t:r(0,2.08,-5.44),f:e?50:44},lay:{p:r(0,1.95,e?.35:-.6),t:r(0,e?2.12:1.95,-5.2),f:e?66:50},fire:{p:r(e?.36:.2,1.34,e?-1.02:-1.1),t:r(e?.74:.6,e?.86:.66,-2.86),f:e?s(56):50}}}setPose(t){this.pose.p.copy(t.p),this.pose.t.copy(t.t),this.pose.f=t.f}go(t,e=1.8,n=o3){let s={p:this.pose.p.clone(),t:this.pose.t.clone(),f:this.pose.f},r=this.poses()[t];return this.where=t,dn.classList.toggle("near",t!=="hall"),this.tag(),this.look.ty=this.look.tp=this.look.tz=0,this.tween(cr?.01:e,a=>{this.pose.p.lerpVectors(s.p,r.p,a),this.pose.t.lerpVectors(s.t,r.t,a),this.pose.f=Hn(s.f,r.f,a)},n,"cam")}resize(){let t=innerWidth,e=innerHeight,n=Math.min(devicePixelRatio||1,t*e>16e5?1.5:2.25);this.r.setPixelRatio(n),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.px=e*n,(this.where||this.state==="gate")&&this.setPose(this.poses()[this.where||"gate"])}tween(t,e,n=wi,s){if(s)for(let r of[...this.tw])r.tag===s&&(this.tw.delete(r),r.ok());return new Promise(r=>this.tw.add({s:Math.max(t,.001),k:0,fn:e,e:n,tag:s,ok:r}))}wait(t){return this.tween(t,()=>{})}frame(t){if(!this.tw.size&&!this.dragging&&!this.busy&&Math.abs(this.look.ty-this.look.yaw)+Math.abs(this.look.tp-this.look.pitch)+Math.abs(this.look.tz-this.look.z)<.004&&Math.abs(this.shift-this.tshift)+Math.abs(this.side-this.tside)<.002&&t-this.clock<30)return;let n=Math.min(.05,(t-this.clock)/1e3);this.clock=t,this.step(n),this.r.render(this.scene,this.cam)}step(t){this.t+=t,Zt.uT.value=this.t;for(let u of[...this.tw])u.k+=t/u.s,u.fn(u.e(Math.min(1,u.k))),u.k>=1&&(this.tw.delete(u),u.ok());let e=this.w.meta?.flames;if(e){let u=0,d=0;for(let h=0;h<e.length;h++){let f=this.t,_=1+.055*Math.sin(f*7.3+h*2.1)*Math.sin(f*3.1+h)+.045*Math.sin(f*13.7+h*5)*Math.sin(f*1.7+h*3)-.22*this.stir*(.5+.5*Math.sin(f*21+h)),x=e[h][3];Zt.uFl.value[h].w=ld*x*this.on[h]*_,u+=x*this.on[h]*_,d+=x}Zt.uCandle.value=u/d}this.stir*=Math.exp(-t*1.1),Zt.uFire.value+=((this.fire||0)*(.86+.14*Math.sin(this.t*11)*Math.sin(this.t*6.7))-Zt.uFire.value)*Math.min(1,t*5),this.sound.fireLevel(Zt.uFire.value),this.burning(t),this.papers(t);let n=this.look,s=1-Math.exp(-t*6);n.yaw+=(n.ty-n.yaw)*s,n.pitch+=(n.tp-n.pitch)*s,n.z+=(n.tz-n.z)*s,!this.dragging&&this.state==="hall"&&(n.ty*=Math.exp(-t*.12),n.tp*=Math.exp(-t*.12));let r=this.cam,a=this.pose,o=new U().subVectors(a.p,a.t),l=new Xs().setFromVector3(o);l.theta+=n.yaw,l.phi=sn(l.phi+n.pitch,.9,1.95),l.radius*=1-n.z,o.setFromSpherical(l),r.position.copy(a.t).add(o),cr||(r.position.x+=.01*Math.sin(this.t*.31),r.position.y+=.007*Math.sin(this.t*.43+1)),r.position.y-=this.bow*.16,r.lookAt(a.t.x,a.t.y,a.t.z),r.rotateX(-this.bow*.42),r.fov=a.f;let c=1-Math.exp(-t*5);if(this.shift+=(this.tshift-this.shift)*c,this.side+=(this.tside-this.side)*c,Math.abs(this.shift)+Math.abs(this.side)>.001?r.setViewOffset(innerWidth,innerHeight,this.side*innerWidth,this.shift*innerHeight,innerWidth,innerHeight):r.view&&r.clearViewOffset(),r.updateProjectionMatrix(),r.updateMatrixWorld(),this.sparks){let u=this.px/Math.tan(r.fov*Math.PI/360)*.5;this.sparks.mesh.material.uniforms.uPx.value=u,this.motes.material.uniforms.uPx.value=u}this.held&&this.held.follow(),this.pin()}props(){let t=this.w.meta,e=t.emp,n=this.scene;this.E=e;let[s,r]=Tu(t,ld);this.inside=new ge,this.inside.visible=!1,n.add(this.inside),this.inside.add(s,r),this.lamps=t.lamps.map(([c,u,d])=>{let h=Au(Ye(c,u,d),u<0?.62:.7,[1,.62,.32],u<0?.085:.07);return(u<0?this.scene:this.inside).add(h),h.userData.k=u<0?.085:.07,h.userData.out=u<0,h});let[a,o,l]=e.brazier;Mo.value.copy(Ye(a,o,l+.16)),this.br=Ye(a,o,l),this.fires=Ru(this.br),this.fires.visible=!1,this.sparks=new _o,this.rise=new vo,this.motes=Cu(),this.inside.add(this.fires,this.sparks.mesh,this.rise.mesh,this.motes),this.petal=jn([.86,.85,.79],{side:Ne,ao:!0,amb:1.6}),this.green=jn([.1,.17,.065],{side:Ne,ao:!0,amb:1.6}),this.fgeo=[1,2,3].map(Iu),this.tea=[0,1,2].map(c=>{let[u,d,h]=e["cup"+c],f=new ge;f.position.copy(Ye(u,d,h));let _=new Kt(new Gs(1,28).rotateX(-Math.PI/2),jn([.4,.145,.01],{gloss:.01,amb:2}));_.visible=!1;let x=nc(.11,.24,1,.42);return x.position.y=.034,f.add(_,x),this.inside.add(f),{d:_,s:x,level:0}}),this.hits=[["tablet",[0,5.02,1.31],[.26,.2,.52]],["photo",[0,5.42,2.1],[.98,.1,.78]],["incense",[0,4.03,.99],[.34,.3,.36]],["bowl",[.365,3.875,.92],[.2,.2,.18]],["fish",[-.365,3.875,.92],[.2,.22,.18]],["tea",[0,3.75,.88],[.28,.12,.09]],["flower",[-.86,5.05,1.42],[.36,.3,.76]],["flower",[.86,5.05,1.42],[.36,.3,.76]],["paper",[.74,2.86,.2],[.5,.5,.45]]].map(([c,u,d])=>{let h=new Kt(new Kn(d[0],d[2],d[1]));return h.position.copy(Ye(...u)),h.name=c,h.updateMatrixWorld(),h}),this.jossTex=jn&&td(),this.gateLight(1)}gateLight(t){Zt.uPaper.value=t;for(let e of this.lamps)e.material.uniforms.uA.value=e.userData.k*t}async dress(t){let e=this.hall,n=this.w,s=!t,r=[],a=(o,l,c,u)=>r.push(l.then(d=>n.sign(o,d,c,u)));(s||t==="plaque")&&(a("plaque_out",hc(e.gate),1024,296),a("plaque_in",hc(e.plaque),1024,296)),(s||t==="couplet")&&(a("couplet_r",uc(e.up)),a("couplet_l",uc(e.down))),(s||t==="tablet")&&a("tablet",$u({text:e.tablet,born:e.born,died:e.died}),288,752),(s||t==="lantern")&&a("lantern",Ju(e.lantern||"\u5960")),(s||t==="notice")&&(n.notice.visible=!!e.notice,e.notice&&a("notice",Zu(e.notice))),(s||t==="photo")&&r.push(this.picture()),(s||t==="name")&&r.push(this.boards()),s&&a("scrolls",ju(Bu)),await Promise.all(r),this.words()}async picture(){let t=this.photo?.src;if(t!==this.shotSrc){this.shotSrc=t;try{this.shot=t?await vi(t):null}catch{this.shot=null}}this.w.sign("portrait",await Ku({img:this.shot,photo:this.photo,word:"\u5FF5"},this.xuan))}get name(){return(this.hall.xing+this.hall.ming).trim()}async boards(){let t=this.hall,e=this.turn=(this.turn||0)+1,n=this.name,s=[t.born&&"\u751F\u65BC"+t.born,t.died&&"\u6B7F\u65BC"+t.died].filter(Boolean),r=n?await dc([n],this.board):null,a=n&&s.length?await dc(s,this.board,Math.max(r.h,.46)):null;e===this.turn&&(this.plates&&(this.inside.remove(this.plates),this.plates.traverse(o=>{if(o.isMesh){o.geometry.dispose();for(let l of[].concat(o.material))l.uniforms?.map?.value?.dispose?.(),l.dispose()}}),this.plates=null),r&&(this.plates=new ge,this.plates.add(this.hang(r,1)),a&&this.plates.add(this.hang(a,-1)),this.inside.add(this.plates)))}hang(t,e){this.shade||=fc();let n=new ge,s=jn([.055,.024,.012],{amb:1.5}),r=2.445-t.h/2,a=e*.4195,o=h=>(h.rotation.x=.02,h),l=o(new Kt(new Kn(t.w,t.h,.014),s)),c=o(new Kt(new qe(t.w,t.h),jn([1,1,1],{map:t.map,gloss:.0016,amb:1.6})));l.position.copy(Ye(a,5.556,r)),c.position.copy(Ye(a,5.5487,r));let u=new Kt(new qe(t.w*1.3,t.h*1.1),new ls({color:0,map:this.shade,transparent:!0,depthWrite:!1,toneMapped:!1,opacity:.62}));u.position.copy(Ye(a+e*.01,5.578,r+.012)),u.renderOrder=1;let d=new Kt(new ui(.0016,.0016,.1,5),s);return d.position.copy(Ye(a,5.566,r+t.h/2+.05)),n.add(u,l,c,d),n}words(){let t=this.hall,e=this.name;document.title=e?`${e}\uFF0E${t.gate}`:"\u8CFD\u535A\u9748\u5802";let n=ku(),s=Gu();Se("#date").textContent=n?`${n}\u3000${s}`:s;let r=Se("#who"),a=nn(e);r.textContent=e,r.style.fontFamily=a.fam,r.style.webkitTextStroke=a.fat?".03em":"",Se("#gate").setAttribute("aria-label",`\u63A8\u958B\u6728\u9580\uFF0C\u8D70\u9032${e||t.gate}${e?"\u7684\u9748\u5802":""}`),this.tag()}tag(){let t=Se("#slip"),e=!this.photo&&!this.name,n=this.where==="photo"||this.where==="tablet";this.slip=this.state!=="hall"||this.busy||this.sheet||this.guest?"":n?"low":e&&this.where==="hall"?"frame":"",t.textContent=e?"\u653E\u7167\u7247\u3001\u5BEB\u540D\u5B57":this.photo?this.name?"\u63DB\u7167\u7247\u3001\u6539\u540D\u5B57":"\u5BEB\u4E0A\u540D\u5B57":"\u653E\u4E0A\u7167\u7247",t.className=this.slip,this.slip!=="frame"&&(t.style.transform="")}pin(){if(this.slip!=="frame")return;let t=(this.pinv||=new U).copy(Ye(0,5.4,1.795)).project(this.cam);Se("#slip").style.transform=`translate(-50%,-50%) translate(${((t.x+1)/2*innerWidth).toFixed(1)}px,${((1-t.y)/2*innerHeight).toFixed(1)}px)`}async enter(){if(this.state!=="gate")return;if(!this.ready){this.wantIn=!0,Se("#hint").textContent="\u6B63\u5728\u9EDE\u71C8",this.sound.start();return}this.state="entering",dn.classList.add("entering"),this.sound.start(),this.sound.night(),this.sound.knock();let t=this.w;t.hall.visible=!0,this.inside.visible=!0;let e=cr?.35:1;await this.wait(.75*e),this.sound.door(3*e),this.tween(3.2*e,r=>{t.leafL.rotation.z=1.7*r,t.leafR.rotation.z=-1.7*r},r=>wi(r)*.86+gc(r)*.14);let n=this.lamps.filter(r=>r.userData.out);this.wait(.9*e).then(()=>{this.sound.inside(),this.go("hall",7,r=>(r<.5?2*r*r:1-(-2*r+2)**2/2)*.85+wi(r)*.15).then(()=>{t.out.visible=!1,t.leafL.visible=t.leafR.visible=!1}),this.tween(3.4*e,r=>n.forEach(a=>a.material.uniforms.uA.value=a.userData.k*(1-r)))}),await this.wait(3.5*e);for(let[r,a]of[[2,.55],[3,.55],[0,.5],[1,.5],[4,.45],[5,0]])this.lightUp(r),await this.wait(a*e);await this.wait(1.4*e),this.state="hall";let s=document.activeElement===Se("#gate");dn.classList.add("in"),s&&Se("#rites button").focus({preventScroll:!0}),this.sound.bowl(.55),this.sound.on&&this.wait(5).then(()=>this.sound.music(!0)),this.hail(),this.tag()}lightUp(t){this.sound.ignite(),this.tween(1.1,e=>this.on[t]=sn(e*1.25-.32*Math.sin(e*Math.PI)*(1-e),0,1))}hail(){let t=this.sets.filter(e=>e.left>.02);if(t.length){let e=Math.ceil(Math.max(...t.map(n=>n.left))*Ro/6e4);this.say(`\u4E0A\u4E00\u70B7\u9999\uFF0C\u9084\u5269${vs(e)}\u5206\u9418\u3002`)}else Ie.get("seen")||(Ie.put("seen",1),this.say("\u5DE6\u53F3\u62D6\u66F3\uFF0C\u53EF\u4EE5\u770B\u770B\u56DB\u5468\u3002",5),this.wait(7).then(()=>{!this.busy&&!this.sheet&&this.where==="hall"&&this.say("\u6728\u9B5A\u3001\u724C\u4F4D\u548C\u6848\u4E0A\u7684\u6771\u897F\uFF0C\u90FD\u53EF\u4EE5\u9EDE\u3002",5)}))}hush(){clearTimeout(this.capT),Se("#cap").classList.remove("show")}say(t,e=4.2){let n=Se("#cap");clearTimeout(this.capT),n.classList.remove("show"),n.offsetWidth,n.textContent=t,n.classList.add("show"),this.capT=setTimeout(()=>n.classList.remove("show"),e*1e3)}async rite(t){if(!(this.busy||this.state!=="hall")){this.busy=!0,dn.classList.add("rite"),this.tag();try{await t()}finally{this.busy=!1,dn.classList.remove("rite"),this.tag()}}}place(t){let[e,n,s]=this.E.ash,r=[[0,0],[-.048,.01],[.048,.01]][t%3];return Ye(e+r[0],n+r[1],s-.012)}makeSet(){let t=new xo([[-.0125,0,.034,.006],[0,.002,0,.016],[.0125,0,-.034,.006]]);return this.inside.add(t.g),t}incense(){return this.rite(async()=>{let t=this.makeSet();t.set(1,0);let e=this.cam,n=new U,s=new U(0,-.6,-.66);this.held={follow:()=>{n.copy(s),e.localToWorld(n),t.g.position.copy(n),t.g.quaternion.copy(e.quaternion)}},this.go("altar",1.6),await this.tween(1.3,d=>s.y=Hn(-.6,-.335,d),gc),this.sound.ignite(1.2),await this.tween(.9,d=>{t.set(1,d),t.smoke.material.uniforms.uA.value=d*.8});for(let d of["\u4E00\u62DC","\u518D\u62DC","\u4E09\u62DC"])this.say(d,1.3),await this.tween(cr?.4:1.55,h=>this.bow=Math.sin(Math.PI*h)**1.4*(cr?.25:1),h=>h);this.bow=0;let r=this.nextSlot(),a=this.place(r),o=t.g.position.clone(),l=t.g.quaternion.clone(),c=new We;this.held=null;let u=Math.max(0,a.y+.1-o.y);await this.tween(1.25,d=>{t.g.position.lerpVectors(o,a,d),t.g.position.y+=Math.sin(Math.PI*Math.min(1,d*1.05))*(.06+u*.5),t.g.quaternion.slerpQuaternions(l,c,Math.min(1,d*1.3))},wi),t.g.position.copy(a),t.g.quaternion.copy(c),this.sound.plant(),this.sets.push({j:t,slot:r,t:Date.now(),left:1}),this.saveIncense(),await this.wait(.7),this.sound.bowl(.7),this.stir=.5,this.say("\u9999\u5DF2\u63D2\u4E0A\uFF0C\u7D04\u53EF\u71C3\u56DB\u5341\u4E94\u5206\u9418\u3002"),await this.go("hall",2.2)})}nextSlot(){let t=new Set(this.sets.map(n=>n.slot));for(let n of[0,1,2])if(!t.has(n))return n;let e=this.sets.reduce((n,s)=>n.t<s.t?n:s);return this.inside.remove(e.j.g),this.sets.splice(this.sets.indexOf(e),1),e.slot}saveIncense(){this.left("incense",this.sets.map(({t,slot:e})=>({t,slot:e})))}burning(){if(this.held||!this.sets.length)return;let t=Date.now();for(let e of[...this.sets]){e.left=1-(t-e.t)/Ro;let n=e.left>.01?1:0;e.j.set(Math.max(0,e.left),n);let s=e.j.smoke.material.uniforms;s.uA.value+=(n*.95-s.uA.value)*.03,s.uStir.value=this.stir,e.left<-1&&(this.inside.remove(e.j.g),this.sets.splice(this.sets.indexOf(e),1),this.saveIncense())}}flowerAt(t){let e=t>=8,n=e?t-8:t,s=n%2?1:-1,r=n>>1,a=s*(e?.088+r*.086:.046+r*.086),o=this.fgeo[t%3],l=new Kt(o,[this.petal,this.green]),c=new U(s*(.18+.1*r),e?.52:.3,.9).normalize();return l.quaternion.setFromUnitVectors(new U(0,1,0),c),l.rotateY(t*2.4),l.userData.to=Ye(a,e?4.955:4.905,e?1.142:1.108),l}flower(){return this.rite(async()=>{let t=this.flowers.length;if(t>=14){this.say("\u6848\u524D\u5DF2\u6EFF\u662F\u767D\u83CA\u3002"),this.stir=.2;return}this.go("altar",1.7);let e=this.flowerAt(t),n=e.userData.to,s=e.quaternion.clone(),r=new We().setFromEuler(new Mn(.5,.4,.15));this.inside.add(e),this.sound.rustle(.8);let a=new U;await this.tween(1.9,l=>{a.set(0,-.36,-.62),this.cam.localToWorld(a);let c=wi(sn((l-.18)/.82));e.position.lerpVectors(a,n,c),e.position.y+=Math.sin(Math.PI*c)*.16,e.quaternion.slerpQuaternions(r,s,c),e.scale.setScalar(Hn(.2,1,Math.min(1,l*5)))},l=>l),e.position.copy(n),this.sound.rustle(.5),this.flowers.push(e);let o=(this.got("flowers")||[]).slice(-13);o.push(Date.now()),this.left("flowers",o),this.say(t?`\u737B\u4E0A\u7B2C${vs(t+1)}\u679D\u767D\u83CA\u3002`:"\u737B\u4E0A\u4E00\u679D\u767D\u83CA\u3002"),await this.wait(.9),await this.go("hall",2)})}fill(t,e){let n=Hn(.0155,.0256,e);t.d.visible=e>.01,t.d.position.y=Hn(.0125,.0335,e),t.d.scale.setScalar(n),t.level=e}teaRite(){return this.rite(async()=>{await this.go("table",1.7);let t=this.tea[0].level>0;for(let e of this.tea)this.sound.pour(),await this.tween(1.05,n=>this.fill(e,t?1-Math.sin(Math.PI*n)*.8:n)),this.tween(1.6,n=>e.s.material.uniforms.uA.value=n);this.teaT=Date.now(),this.left("tea",this.teaT),this.say(t?"\u63DB\u4E0A\u4E86\u71B1\u8336\u3002":"\u71B1\u8336\u5DF2\u659F\u4E0A\u3002"),await this.wait(1.8),await this.go("hall",2)})}bowl(){this.state==="hall"&&(this.sound.start(),this.sound.bowl(1),this.stir=1)}fish(){this.state==="hall"&&(this.sound.start(),this.sound.fish(1,.97+Math.random()*.05),this.stir=Math.max(this.stir,.18))}async toFire(t){this.fires.visible=!0,this.sound.fireOn(),this.fire=.12,await this.go("fire",2.1),this.sound.ignite(1.6),this.fire=t;for(let e=0;e<16;e++)this.sparks.add(this.br,.18,.55,1.6)}async leaveFire(){this.fire=0,await this.go("hall",2.3),this.wait(1.5).then(()=>{this.fire||(this.fires.visible=!1)})}drop(){if(this.sheets.length>9)return;let t=So(.115,.155,6,9),e=t.userData.u;e.map.value=this.jossTex,e.uBend.value=.6;let n=this.cam,s=new U((Math.random()-.5)*.1,-.42,-.75);n.localToWorld(s);let r=this.br.clone().add(new U((Math.random()-.5)*.13,.06,(Math.random()-.5)*.1));this.inside.add(t),this.sound.rustle(.55),this.sheets.push({m:t,u:e,a:s,b:r,t:0,s:Math.random()*6}),this.count=(this.count||0)+1}papers(t){for(let e of[...this.sheets]){e.t+=t;let n=sn(e.t/1.25),s=wi(n);e.m.position.lerpVectors(e.a,e.b,s),e.m.position.y+=Math.sin(Math.PI*n)*.42,e.m.position.x+=Math.sin(e.t*5+e.s)*.05*(1-n),e.m.rotation.set(-.9*s+Math.sin(e.t*6+e.s)*.45*(1-n),Math.sin(e.t*3.3+e.s)*.9*(1-n*.6),e.s*.3+e.t*.6*(1-n));let r=sn((e.t-.95)/1.9);e.u.uB.value=-.2+r*1.45,r>0&&r<.9&&(this.flare=1,Math.random()<.5&&this.sparks.add(e.m.position,.1,.62,1.7)),r>=1&&(this.inside.remove(e.m),e.m.geometry.dispose(),e.m.material.dispose(),this.sheets.splice(this.sheets.indexOf(e),1))}if(this.fire&&!this.letterUp){let e=this.sheets.filter(n=>n.t>1).length;this.fire=Hn(this.fire,.48+Math.min(.75,e*.2),Math.min(1,t*2.2))}}paper(){return this.rite(async()=>{this.count=0,await this.toFire(.5),dn.classList.add("feeding"),this.say("\u9EDE\u4E00\u4E0B\uFF0C\u6DFB\u4E00\u5F35\u3002",5),this.drop(),this.feeding=!0,await new Promise(t=>this.stopFeeding=t),this.feeding=!1,dn.classList.remove("feeding"),await this.wait(.5),this.say(`\u5316\u4E86${vs(this.count)}\u5F35\u3002`),await this.leaveFire()})}burn(t){return this.rite(async()=>{let e=await Qu(t),n=.4,s=n*1088/768,r=So(n,s,22,32),a=r.userData.u;a.map.value=e.map,this.letterUp=!0;let o=this.cam,l=new U,c=new We;this.inside.add(r),r.position.set(0,-9,0),await this.go("hall",.6);let u={y:-1.1};this.held={follow:()=>{l.set(0,u.y,-.92),o.localToWorld(l),r.position.copy(l),r.quaternion.copy(o.quaternion)}},this.sound.rustle(),this.tween(.9,p=>yo.value=1-.92*p),await this.tween(1.1,p=>u.y=Hn(-1.1,.02,p),gc),await this.wait(1),await this.toFire(.55),await this.wait(.3),this.held=null;let d=r.position.clone(),h=this.br.clone().add(new U(-.015,s*.5+.02,.05));c.copy(r.quaternion);let f=new Mn(-.2,Math.atan2(this.poses().fire.p.x-this.br.x,this.poses().fire.p.z-this.br.z),.03,"YXZ"),_=new We().setFromEuler(f);this.sound.rustle(.7),this.tween(2,p=>yo.value=.08+.92*p),await this.tween(2,p=>{r.position.lerpVectors(d,h,p),r.quaternion.slerpQuaternions(c,_,p)},wi),this.rise.u.map.value=e.glyphs,this.rise.u.uSz.value=e.size*n*1.25;let x=s/n,g=Math.max(1,Math.ceil(e.at.length/170)),m=e.at.filter((p,M)=>M%g===0).map(p=>({...p,f:Pu(p.u,p.v,a.uS.value,x)})).sort((p,M)=>p.f-M.f);this.sound.ignite(1.4),this.fire=.95;let S=this.pose.t.clone(),T=this.poses().fire,b=0,A=new U,w=sn(6+m.length*.035,6,10.5);this.tween(w*.55+3,p=>{this.pose.t.y=Hn(S.y,S.y+(innerWidth<innerHeight?.52:.4),p),this.pose.p.y=Hn(T.p.y,T.p.y-.1,p)},wi,"cam"),await this.tween(w,p=>{for(a.uB.value=Hn(-.16,1.16,p),r.position.y=h.y-.3*p;b<m.length&&m[b].f<a.uB.value+.05;){let M=m[b++];A.set((M.u-.5)*n,(M.v-.5)*s,.012),r.localToWorld(A),this.rise.add(A,[M.u-e.size*.62,M.v-e.sizeV*.62,e.size*1.24,e.sizeV*1.24])}Math.random()<.55&&(A.set((Math.random()-.5)*n,(sn(a.uB.value+.02)-.5)*s,0),r.localToWorld(A),this.sparks.add(A,.1,.5,2)),this.fire=.95+.28*Math.sin(Math.PI*p)},p=>p),this.inside.remove(r),r.geometry.dispose(),r.material.dispose(),e.map.dispose(),this.fire=.45,await this.wait(2.4),this.fire=.2,this.say("\u4FE1\u5DF2\u5BC4\u51FA\u3002"),await this.wait(1.4),this.letterUp=!1,await this.leaveFire(),e.glyphs.dispose(),this.rise.u.map.value=xi,this.sound.bowl(.45)})}restore(){let t=Date.now();for(let{t:s,slot:r}of(this.got("incense")||[]).slice(-3))if(t-s<Ro*2&&s<=t){let a=this.makeSet();a.g.position.copy(this.place(r)),this.sets.push({j:a,slot:r,t:s,left:1-(t-s)/Ro})}let e=(this.got("flowers")||[]).filter(s=>t-s<a3).slice(-14);this.left("flowers",e),e.forEach((s,r)=>{let a=this.flowerAt(r);a.position.copy(a.userData.to),this.inside.add(a),this.flowers.push(a)});let n=this.got("tea");n&&t-n<864e5&&this.tea.forEach(s=>{this.fill(s,1),s.s.material.uniforms.uA.value=sn(1-(t-n)/9e5)})}act(t){({incense:()=>this.incense(),flower:()=>this.flower(),tea:()=>this.teaRite(),paper:()=>this.paper(),letter:()=>!this.busy&&this.state==="hall"&&this.open("letter"),bowl:()=>this.bowl(),fish:()=>this.fish(),tablet:()=>this.near("tablet"),photo:()=>this.photo||this.name||this.guest?this.near("photo"):this.edit()})[t]?.()}edit(){this.busy||this.state!=="hall"||(this.sound.start(),this.arrange?.("face"))}near(t){this.busy||this.state!=="hall"||(this.hush(),this.go(this.where===t?"hall":t,1.6))}bind(){let t=Se("#c");Se("#gate").addEventListener("click",()=>this.enter());for(let h of document.querySelectorAll("[data-act]"))h.addEventListener("click",()=>{this.sound.start(),this.act(h.dataset.act)});Se("#slip").addEventListener("click",()=>this.edit()),Se("#done").addEventListener("click",()=>this.stopFeeding?.());let e=Se("#mute"),n=()=>{e.setAttribute("aria-pressed",String(!this.sound.on)),e.setAttribute("aria-label",this.sound.on?"\u95DC\u9589\u8072\u97F3":"\u958B\u555F\u8072\u97F3")};n(),e.addEventListener("click",()=>{this.sound.start(),this.sound.set(!this.sound.on),Ie.put("mute",!this.sound.on),this.sound.music(this.sound.on&&this.state==="hall"),n()});let s=new Map,r,a,o,l=0;t.addEventListener("pointerdown",h=>{t.setPointerCapture(h.pointerId),s.set(h.pointerId,h),r=h.clientX,a=h.clientY,o=0,this.dragging=!0}),t.addEventListener("pointermove",h=>{let f=s.get(h.pointerId);if(!f||this.state!=="hall")return;let _=this.look;if(s.size===2){s.set(h.pointerId,h);let[m,S]=[...s.values()],T=Math.hypot(m.clientX-S.clientX,m.clientY-S.clientY);l&&(_.tz=sn(_.tz+(T-l)/innerHeight*1.1,-.12,.42)),l=T,o=99;return}let x=h.clientX-f.clientX,g=h.clientY-f.clientY;if(o=Math.max(o,Math.hypot(h.clientX-r,h.clientY-a)),!this.busy){let m=this.where==="hall"?1:.6;_.ty=sn(_.ty-x/innerHeight*.9,-.42*m,.42*m),_.tp=sn(_.tp-g/innerHeight*.55,-.16,.13)}s.set(h.pointerId,h)});let c=h=>{s.delete(h.pointerId)&&(l=0,this.dragging=s.size>0,h.type==="pointerup"&&o<9&&this.tap(h.clientX,h.clientY))};t.addEventListener("pointerup",c),t.addEventListener("pointercancel",c),t.addEventListener("wheel",h=>{this.state==="hall"&&(h.preventDefault(),this.look.tz=sn(this.look.tz-h.deltaY*6e-4,-.12,.42))},{passive:!1}),document.addEventListener("visibilitychange",()=>{let h=this.sound.ctx;h&&(document.hidden?h.suspend():h.resume()),document.hidden||(this.clock=performance.now(),this.words())}),setInterval(()=>this.words(),6e4);let u=window.visualViewport,d=document.documentElement;if(u){let h=()=>{let f=Math.max(0,innerHeight-u.height-u.offsetTop);d.style.setProperty("--kb",(f>60?f:0)+"px"),d.style.setProperty("--vh",u.height+"px")};h(),u.addEventListener("resize",h),u.addEventListener("scroll",h)}addEventListener("keydown",h=>{h.key==="Escape"&&(this.sheet?this.close():this.feeding?this.stopFeeding():this.where&&this.where!=="hall"&&!this.busy&&this.go("hall",1.4))}),addEventListener("hashchange",()=>location.reload())}tap(t,e){if(this.sheet)return this.close();if(this.feeding)return this.drop();if(this.busy||this.state!=="hall")return;let n=new Ws;n.setFromCamera(new Bt(t/innerWidth*2-1,1-e/innerHeight*2),this.cam);let s=n.intersectObjects(this.hits,!1)[0];if(this.where!=="hall")return this.go("hall",1.5);s&&this.act(s.object.name)}open(t){this.sheet&&this.close(!0),this.sheet=t,dn.classList.add("sheeted");let e=Se("#"+t);e.hidden=!1,e.offsetWidth,e.classList.add("up");let n=innerWidth>=760;this.tshift=n?0:t==="arrange"?.325:.2,this.tside=n?234/innerWidth:0,this.tag()}aim(t){if(this.sheet!=="arrange")return;let e=t==="face"?"face":innerWidth>=760?"hall":"lay";this.where!==e&&this.go(e,1)}close(t){let e=this.sheet;if(!e)return;this.sheet=null;let n=Se("#"+e);n.classList.remove("up"),setTimeout(()=>{this.sheet!==e&&(n.hidden=!0)},420),t||(dn.classList.remove("sheeted"),this.tshift=this.tside=0,document.activeElement?.blur?.(),this.where!=="hall"&&this.state==="hall"&&this.go("hall",1.2),this.tag(),this.onclose?.(e))}},cd=new _c;window.linton=cd;cd.boot().catch(i=>{console.error(i),dn.classList.add("flat"),Se("#hint").textContent="\u756B\u9762\u6C92\u6709\u8F09\u5165\u6210\u529F\uFF0C\u8ACB\u91CD\u65B0\u6574\u7406\u4E00\u6B21\u3002"});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
