(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();const $o="180",af=0,Pl=1,of=2,Pc=1,Ic=2,Cn=3,qn=0,Ue=1,nn=2,Vn=0,Bi=1,Ha=2,Il=3,Ll=4,lf=5,oi=100,hf=101,cf=102,uf=103,ff=104,df=200,pf=201,mf=202,_f=203,Va=204,Wa=205,gf=206,vf=207,Mf=208,xf=209,yf=210,Sf=211,Ef=212,bf=213,Af=214,qa=0,Xa=1,$a=2,qi=3,ja=4,Ya=5,Ka=6,Za=7,jo=0,Tf=1,wf=2,Wn=0,Rf=1,Cf=2,Pf=3,If=4,Lf=5,Nf=6,Df=7,Lc=300,Xi=301,$i=302,Ja=303,Qa=304,qr=306,Nr=1e3,hi=1001,to=1002,Ke=1003,Uf=1004,Js=1005,mn=1006,na=1007,ci=1008,Mn=1009,Nc=1010,Dc=1011,Us=1012,Yo=1013,fi=1014,_n=1015,Zi=1016,Ko=1017,Zo=1018,Fs=1020,Uc=35902,Fc=35899,Oc=1021,Gc=1022,un=1023,Os=1026,Gs=1027,Jo=1028,Qo=1029,Bc=1030,tl=1031,el=1033,Tr=33776,wr=33777,Rr=33778,Cr=33779,eo=35840,no=35841,io=35842,so=35843,ro=36196,ao=37492,oo=37496,lo=37808,ho=37809,co=37810,uo=37811,fo=37812,po=37813,mo=37814,_o=37815,go=37816,vo=37817,Mo=37818,xo=37819,yo=37820,So=37821,Eo=36492,bo=36494,Ao=36495,To=36283,wo=36284,Ro=36285,Co=36286,Ff=3200,Of=3201,zc=0,Gf=1,zn="",$e="srgb",ji="srgb-linear",Dr="linear",se="srgb",_i=7680,Nl=519,Bf=512,zf=513,kf=514,kc=515,Hf=516,Vf=517,Wf=518,qf=519,Dl=35044,Xf=35048,Ul="300 es",gn=2e3,Ur=2001;class Ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const s=i[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const we=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Fl=1234567;const ys=Math.PI/180,Bs=180/Math.PI;function Qi(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(we[n&255]+we[n>>8&255]+we[n>>16&255]+we[n>>24&255]+"-"+we[t&255]+we[t>>8&255]+"-"+we[t>>16&15|64]+we[t>>24&255]+"-"+we[e&63|128]+we[e>>8&255]+"-"+we[e>>16&255]+we[e>>24&255]+we[i&255]+we[i>>8&255]+we[i>>16&255]+we[i>>24&255]).toLowerCase()}function Kt(n,t,e){return Math.max(t,Math.min(e,n))}function nl(n,t){return(n%t+t)%t}function $f(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function jf(n,t,e){return n!==t?(e-n)/(t-n):0}function Ss(n,t,e){return(1-e)*n+e*t}function Yf(n,t,e,i){return Ss(n,t,1-Math.exp(-e*i))}function Kf(n,t=1){return t-Math.abs(nl(n,t*2)-t)}function Zf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Jf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Qf(n,t){return n+Math.floor(Math.random()*(t-n+1))}function td(n,t){return n+Math.random()*(t-n)}function ed(n){return n*(.5-Math.random())}function nd(n){n!==void 0&&(Fl=n);let t=Fl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function id(n){return n*ys}function sd(n){return n*Bs}function rd(n){return(n&n-1)===0&&n!==0}function ad(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function od(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ld(n,t,e,i,s){const r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),h=r((t+i)/2),u=a((t+i)/2),c=r((t-i)/2),f=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*u,l*c,l*f,o*h);break;case"YZY":n.set(l*f,o*u,l*c,o*h);break;case"ZXZ":n.set(l*c,l*f,o*u,o*h);break;case"XZX":n.set(o*u,l*g,l*d,o*h);break;case"YXY":n.set(l*d,o*u,l*g,o*h);break;case"ZYZ":n.set(l*g,l*d,o*u,o*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Le(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const kn={DEG2RAD:ys,RAD2DEG:Bs,generateUUID:Qi,clamp:Kt,euclideanModulo:nl,mapLinear:$f,inverseLerp:jf,lerp:Ss,damp:Yf,pingpong:Kf,smoothstep:Zf,smootherstep:Jf,randInt:Qf,randFloat:td,randFloatSpread:ed,seededRandom:nd,degToRad:id,radToDeg:sd,isPowerOfTwo:rd,ceilPowerOfTwo:ad,floorPowerOfTwo:od,setQuaternionFromProperEuler:ld,normalize:Le,denormalize:Li};class Xt{constructor(t=0,e=0){Xt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class $s{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],c=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(c!==_||l!==f||h!==d||u!==g){let m=1-o;const p=l*f+h*d+u*g+c*_,S=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const b=Math.sqrt(v),T=Math.atan2(b,p*S);m=Math.sin(m*T)/b,o=Math.sin(o*T)/b}const M=o*S;if(l=l*m+f*M,h=h*m+d*M,u=u*m+g*M,c=c*m+_*M,m===1-o){const b=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=b,h*=b,u*=b,c*=b}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=c}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],c=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+u*c+l*d-h*f,t[e+1]=l*g+u*f+h*c-o*d,t[e+2]=h*g+u*d+o*f-l*c,t[e+3]=u*g-o*c-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),c=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*u*c+h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c-f*d*g;break;case"YXZ":this._x=f*u*c+h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c+f*d*g;break;case"ZXY":this._x=f*u*c-h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c-f*d*g;break;case"ZYX":this._x=f*u*c-h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c+f*d*g;break;case"YZX":this._x=f*u*c+h*d*g,this._y=h*d*c+f*u*g,this._z=h*u*g-f*d*c,this._w=h*u*c-f*d*g;break;case"XZY":this._x=f*u*c-h*d*g,this._y=h*d*c-f*u*g,this._z=h*u*g+f*d*c,this._w=h*u*c+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],c=e[10],f=i+o+c;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(i>o&&i>c){const d=2*Math.sqrt(1+i-o-c);this._w=(u-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>c){const d=2*Math.sqrt(1+o-i-c);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+c-i-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),u=Math.atan2(h,o),c=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=a*c+this._w*f,this._x=i*c+this._x*f,this._y=s*c+this._y*f,this._z=r*c+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,i=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),c=2*(r*i-a*e);return this.x=e+l*h+a*c-o*u,this.y=i+l*u+o*h-r*c,this.z=s+l*c+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Kt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new U,Ol=new $s;class Wt{constructor(t,e,i,s,r,a,o,l,h){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){const u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],S=s[1],v=s[4],M=s[7],b=s[2],T=s[5],R=s[8];return r[0]=a*_+o*S+l*b,r[3]=a*m+o*v+l*T,r[6]=a*p+o*M+l*R,r[1]=h*_+u*S+c*b,r[4]=h*m+u*v+c*T,r[7]=h*p+u*M+c*R,r[2]=f*_+d*S+g*b,r[5]=f*m+d*v+g*T,r[8]=f*p+d*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=u*a-o*h,f=o*l-u*r,d=h*r-a*l,g=e*c+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=c*_,t[1]=(s*h-u*i)*_,t[2]=(o*i-s*a)*_,t[3]=f*_,t[4]=(u*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-h*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const sa=new Wt;function Hc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function hd(){const n=zs("canvas");return n.style.display="block",n}const Gl={};function ks(n){n in Gl||(Gl[n]=!0,console.warn(n))}function cd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}const Bl=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ud(){const n={enabled:!0,workingColorSpace:ji,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===se&&(s.r=In(s.r),s.g=In(s.g),s.b=In(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===se&&(s.r=zi(s.r),s.g=zi(s.g),s.b=zi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return ks("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ji]:{primaries:t,whitePoint:i,transfer:Dr,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:t,whitePoint:i,transfer:se,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}}),n}const Qt=ud();function In(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let gi;class fd{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gi===void 0&&(gi=zs("canvas")),gi.width=t.width,gi.height=t.height;const s=gi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gi}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=zs("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=In(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(In(e[i]/255)*255):e[i]=In(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let dd=0;class il{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Qi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ra(s[a].image)):r.push(ra(s[a]))}else r=ra(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function ra(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pd=0;const aa=new U;class Pe extends Ji{constructor(t=Pe.DEFAULT_IMAGE,e=Pe.DEFAULT_MAPPING,i=hi,s=hi,r=mn,a=ci,o=un,l=Mn,h=Pe.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=Qi(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(aa).x}get height(){return this.source.getSize(aa).y}get depth(){return this.source.getSize(aa).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Nr:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case to:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Nr:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case to:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pe.DEFAULT_IMAGE=null;Pe.DEFAULT_MAPPING=Lc;Pe.DEFAULT_ANISOTROPY=1;class de{constructor(t=0,e=0,i=0,s=1){de.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,h=l[0],u=l[4],c=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(c-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(c+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(h+1)/2,M=(d+1)/2,b=(p+1)/2,T=(u+f)/4,R=(c+_)/4,w=(g+m)/4;return v>M&&v>b?v<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(v),s=T/i,r=R/i):M>b?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=T/s,r=w/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=R/r,s=w/r),this.set(i,s,r,e),this}let S=Math.sqrt((m-g)*(m-g)+(c-_)*(c-_)+(f-u)*(f-u));return Math.abs(S)<.001&&(S=1),this.x=(m-g)/S,this.y=(c-_)/S,this.z=(f-u)/S,this.w=Math.acos((h+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Kt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class md extends Ji{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);const s={width:t,height:e,depth:i.depth},r=new Pe(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){const e={minFilter:mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const s=Object.assign({},t.textures[e].image);this.textures[e].source=new il(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xn extends md{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Vc extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _d extends Pe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class jn{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,on):on.fromBufferAttribute(r,a),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qs.copy(i.boundingBox)),Qs.applyMatrix4(t.matrixWorld),this.union(Qs)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ls),tr.subVectors(this.max,ls),vi.subVectors(t.a,ls),Mi.subVectors(t.b,ls),xi.subVectors(t.c,ls),Dn.subVectors(Mi,vi),Un.subVectors(xi,Mi),Zn.subVectors(vi,xi);let e=[0,-Dn.z,Dn.y,0,-Un.z,Un.y,0,-Zn.z,Zn.y,Dn.z,0,-Dn.x,Un.z,0,-Un.x,Zn.z,0,-Zn.x,-Dn.y,Dn.x,0,-Un.y,Un.x,0,-Zn.y,Zn.x,0];return!oa(e,vi,Mi,xi,tr)||(e=[1,0,0,0,1,0,0,0,1],!oa(e,vi,Mi,xi,tr))?!1:(er.crossVectors(Dn,Un),e=[er.x,er.y,er.z],oa(e,vi,Mi,xi,tr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const En=[new U,new U,new U,new U,new U,new U,new U,new U],on=new U,Qs=new jn,vi=new U,Mi=new U,xi=new U,Dn=new U,Un=new U,Zn=new U,ls=new U,tr=new U,er=new U,Jn=new U;function oa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Jn.fromArray(n,r);const o=s.x*Math.abs(Jn.x)+s.y*Math.abs(Jn.y)+s.z*Math.abs(Jn.z),l=t.dot(Jn),h=e.dot(Jn),u=i.dot(Jn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const gd=new jn,hs=new U,la=new U;class ts{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):gd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);const e=hs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(hs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(la)),this.expandByPoint(hs.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const bn=new U,ha=new U,nr=new U,Fn=new U,ca=new U,ir=new U,ua=new U;class Xr{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bn.copy(this.origin).addScaledVector(this.direction,e),bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ha.copy(t).add(e).multiplyScalar(.5),nr.copy(e).sub(t).normalize(),Fn.copy(this.origin).sub(ha);const r=t.distanceTo(e)*.5,a=-this.direction.dot(nr),o=Fn.dot(this.direction),l=-Fn.dot(nr),h=Fn.lengthSq(),u=Math.abs(1-a*a);let c,f,d,g;if(u>0)if(c=a*l-o,f=a*o-l,g=r*u,c>=0)if(f>=-g)if(f<=g){const _=1/u;c*=_,f*=_,d=c*(c+a*f+2*o)+f*(a*c+f+2*l)+h}else f=r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f=-r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;else f<=-g?(c=Math.max(0,-(-a*r+o)),f=c>0?-r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h):f<=g?(c=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(c=Math.max(0,-(a*r+o)),f=c>0?r:Math.min(Math.max(-r,-l),r),d=-c*c+f*(f+2*l)+h);else f=a>0?-r:r,c=Math.max(0,-(a*f+o)),d=-c*c+f*(f+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),s&&s.copy(ha).addScaledVector(nr,f),d}intersectSphere(t,e){bn.subVectors(t.center,this.origin);const i=bn.dot(this.direction),s=bn.dot(bn)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),c>=0?(o=(t.min.z-f.z)*c,l=(t.max.z-f.z)*c):(o=(t.max.z-f.z)*c,l=(t.min.z-f.z)*c),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bn)!==null}intersectTriangle(t,e,i,s,r){ca.subVectors(e,t),ir.subVectors(i,t),ua.crossVectors(ca,ir);let a=this.direction.dot(ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Fn.subVectors(this.origin,t);const l=o*this.direction.dot(ir.crossVectors(Fn,ir));if(l<0)return null;const h=o*this.direction.dot(ca.cross(Fn));if(h<0||l+h>a)return null;const u=-o*Fn.dot(ua);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,i,s,r,a,o,l,h,u,c,f,d,g,_,m){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,u,c,f,d,g,_,m)}set(t,e,i,s,r,a,o,l,h,u,c,f,d,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=u,p[10]=c,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/yi.setFromMatrixColumn(t,0).length(),r=1/yi.setFromMatrixColumn(t,1).length(),a=1/yi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),c=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*c,g=o*u,_=o*c;e[0]=l*u,e[4]=-l*c,e[8]=h,e[1]=d+g*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=g+d*h,e[10]=a*l}else if(t.order==="YXZ"){const f=l*u,d=l*c,g=h*u,_=h*c;e[0]=f+_*o,e[4]=g*o-d,e[8]=a*h,e[1]=a*c,e[5]=a*u,e[9]=-o,e[2]=d*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*u,d=l*c,g=h*u,_=h*c;e[0]=f-_*o,e[4]=-a*c,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*u,d=a*c,g=o*u,_=o*c;e[0]=l*u,e[4]=g*h-d,e[8]=f*h+_,e[1]=l*c,e[5]=_*h+f,e[9]=d*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*h,g=o*l,_=o*h;e[0]=l*u,e[4]=_-f*c,e[8]=g*c+d,e[1]=c,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=d*c+g,e[10]=f-_*c}else if(t.order==="XZY"){const f=a*l,d=a*h,g=o*l,_=o*h;e[0]=l*u,e[4]=-c,e[8]=h*u,e[1]=f*c+_,e[5]=a*u,e[9]=d*c-g,e[2]=g*c-d,e[6]=o*u,e[10]=_*c+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vd,t,Md)}lookAt(t,e,i){const s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),On.crossVectors(i,qe),On.lengthSq()===0&&(Math.abs(i.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),On.crossVectors(i,qe)),On.normalize(),sr.crossVectors(qe,On),s[0]=On.x,s[4]=sr.x,s[8]=qe.x,s[1]=On.y,s[5]=sr.y,s[9]=qe.y,s[2]=On.z,s[6]=sr.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],S=i[3],v=i[7],M=i[11],b=i[15],T=s[0],R=s[4],w=s[8],y=s[12],x=s[1],P=s[5],N=s[9],I=s[13],F=s[2],G=s[6],H=s[10],$=s[14],z=s[3],Q=s[7],lt=s[11],X=s[15];return r[0]=a*T+o*x+l*F+h*z,r[4]=a*R+o*P+l*G+h*Q,r[8]=a*w+o*N+l*H+h*lt,r[12]=a*y+o*I+l*$+h*X,r[1]=u*T+c*x+f*F+d*z,r[5]=u*R+c*P+f*G+d*Q,r[9]=u*w+c*N+f*H+d*lt,r[13]=u*y+c*I+f*$+d*X,r[2]=g*T+_*x+m*F+p*z,r[6]=g*R+_*P+m*G+p*Q,r[10]=g*w+_*N+m*H+p*lt,r[14]=g*y+_*I+m*$+p*X,r[3]=S*T+v*x+M*F+b*z,r[7]=S*R+v*P+M*G+b*Q,r[11]=S*w+v*N+M*H+b*lt,r[15]=S*y+v*I+M*$+b*X,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],c=t[6],f=t[10],d=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*c-s*h*c-r*o*f+i*h*f+s*o*d-i*l*d)+_*(+e*l*d-e*h*f+r*a*f-s*a*d+s*h*u-r*l*u)+m*(+e*h*c-e*o*d-r*a*c+i*a*d+r*o*u-i*h*u)+p*(-s*o*u-e*l*c+e*o*f+s*a*c-i*a*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],c=t[9],f=t[10],d=t[11],g=t[12],_=t[13],m=t[14],p=t[15],S=c*m*h-_*f*h+_*l*d-o*m*d-c*l*p+o*f*p,v=g*f*h-u*m*h-g*l*d+a*m*d+u*l*p-a*f*p,M=u*_*h-g*c*h+g*o*d-a*_*d-u*o*p+a*c*p,b=g*c*l-u*_*l-g*o*f+a*_*f+u*o*m-a*c*m,T=e*S+i*v+s*M+r*b;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=S*R,t[1]=(_*f*r-c*m*r-_*s*d+i*m*d+c*s*p-i*f*p)*R,t[2]=(o*m*r-_*l*r+_*s*h-i*m*h-o*s*p+i*l*p)*R,t[3]=(c*l*r-o*f*r-c*s*h+i*f*h+o*s*d-i*l*d)*R,t[4]=v*R,t[5]=(u*m*r-g*f*r+g*s*d-e*m*d-u*s*p+e*f*p)*R,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*p-e*l*p)*R,t[7]=(a*f*r-u*l*r+u*s*h-e*f*h-a*s*d+e*l*d)*R,t[8]=M*R,t[9]=(g*c*r-u*_*r-g*i*d+e*_*d+u*i*p-e*c*p)*R,t[10]=(a*_*r-g*o*r+g*i*h-e*_*h-a*i*p+e*o*p)*R,t[11]=(u*o*r-a*c*r-u*i*h+e*c*h+a*i*d-e*o*d)*R,t[12]=b*R,t[13]=(u*_*s-g*c*s+g*i*f-e*_*f-u*i*m+e*c*m)*R,t[14]=(g*o*s-a*_*s-g*i*l+e*_*l+a*i*m-e*o*m)*R,t[15]=(a*c*s-u*o*s+u*i*l-e*c*l-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,c=o+o,f=r*h,d=r*u,g=r*c,_=a*u,m=a*c,p=o*c,S=l*h,v=l*u,M=l*c,b=i.x,T=i.y,R=i.z;return s[0]=(1-(_+p))*b,s[1]=(d+M)*b,s[2]=(g-v)*b,s[3]=0,s[4]=(d-M)*T,s[5]=(1-(f+p))*T,s[6]=(m+S)*T,s[7]=0,s[8]=(g+v)*R,s[9]=(m-S)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=yi.set(s[0],s[1],s[2]).length();const a=yi.set(s[4],s[5],s[6]).length(),o=yi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ln.copy(this);const h=1/r,u=1/a,c=1/o;return ln.elements[0]*=h,ln.elements[1]*=h,ln.elements[2]*=h,ln.elements[4]*=u,ln.elements[5]*=u,ln.elements[6]*=u,ln.elements[8]*=c,ln.elements[9]*=c,ln.elements[10]*=c,e.setFromRotationMatrix(ln),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=gn,l=!1){const h=this.elements,u=2*r/(e-t),c=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===gn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=c,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=gn,l=!1){const h=this.elements,u=2/(e-t),c=2/(i-s),f=-(e+t)/(e-t),d=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===gn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=c,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=g,h[14]=_,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const yi=new U,ln=new re,vd=new U(0,0,0),Md=new U(1,1,1),On=new U,sr=new U,qe=new U,kl=new re,Hl=new $s;class xn{constructor(t=0,e=0,i=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],c=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-c,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Kt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return kl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(kl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Hl.setFromEuler(this),this.setFromQuaternion(Hl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";let sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xd=0;const Vl=new U,Si=new $s,An=new re,rr=new U,cs=new U,yd=new U,Sd=new $s,Wl=new U(1,0,0),ql=new U(0,1,0),Xl=new U(0,0,1),$l={type:"added"},Ed={type:"removed"},Ei={type:"childadded",child:null},fa={type:"childremoved",child:null};class xe extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new U,e=new xn,i=new $s,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Wt}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.multiply(Si),this}rotateOnWorldAxis(t,e){return Si.setFromAxisAngle(t,e),this.quaternion.premultiply(Si),this}rotateX(t){return this.rotateOnAxis(Wl,t)}rotateY(t){return this.rotateOnAxis(ql,t)}rotateZ(t){return this.rotateOnAxis(Xl,t)}translateOnAxis(t,e){return Vl.copy(t).applyQuaternion(this.quaternion),this.position.add(Vl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wl,t)}translateY(t){return this.translateOnAxis(ql,t)}translateZ(t){return this.translateOnAxis(Xl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?rr.copy(t):rr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),cs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(cs,rr,this.up):An.lookAt(rr,cs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),Si.setFromRotationMatrix(An),this.quaternion.premultiply(Si.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($l),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),fa.child=t,this.dispatchEvent(fa),fa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($l),Ei.child=t,this.dispatchEvent(Ei),Ei.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,t,yd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cs,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];r(t.shapes,c)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),c=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}xe.DEFAULT_UP=new U(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const hn=new U,Tn=new U,da=new U,wn=new U,bi=new U,Ai=new U,jl=new U,pa=new U,ma=new U,_a=new U,ga=new de,va=new de,Ma=new de;class cn{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),hn.subVectors(t,e),s.cross(hn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){hn.subVectors(s,e),Tn.subVectors(i,e),da.subVectors(t,e);const a=hn.dot(hn),o=hn.dot(Tn),l=hn.dot(da),h=Tn.dot(Tn),u=Tn.dot(da),c=a*h-o*o;if(c===0)return r.set(0,0,0),null;const f=1/c,d=(h*l-o*u)*f,g=(a*u-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wn)===null?!1:wn.x>=0&&wn.y>=0&&wn.x+wn.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,wn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,wn.x),l.addScaledVector(a,wn.y),l.addScaledVector(o,wn.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ga.setScalar(0),va.setScalar(0),Ma.setScalar(0),ga.fromBufferAttribute(t,e),va.fromBufferAttribute(t,i),Ma.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ga,r.x),a.addScaledVector(va,r.y),a.addScaledVector(Ma,r.z),a}static isFrontFacing(t,e,i,s){return hn.subVectors(i,e),Tn.subVectors(t,e),hn.cross(Tn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),Tn.subVectors(this.a,this.b),hn.cross(Tn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return cn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return cn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return cn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return cn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return cn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;bi.subVectors(s,i),Ai.subVectors(r,i),pa.subVectors(t,i);const l=bi.dot(pa),h=Ai.dot(pa);if(l<=0&&h<=0)return e.copy(i);ma.subVectors(t,s);const u=bi.dot(ma),c=Ai.dot(ma);if(u>=0&&c<=u)return e.copy(s);const f=l*c-u*h;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(bi,a);_a.subVectors(t,r);const d=bi.dot(_a),g=Ai.dot(_a);if(g>=0&&d<=g)return e.copy(r);const _=d*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(i).addScaledVector(Ai,o);const m=u*g-d*c;if(m<=0&&c-u>=0&&d-g>=0)return jl.subVectors(r,s),o=(c-u)/(c-u+(d-g)),e.copy(s).addScaledVector(jl,o);const p=1/(m+_+f);return a=_*p,o=f*p,e.copy(i).addScaledVector(bi,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Wc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ar={h:0,s:0,l:0};function xa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Ft{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Qt.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Qt.workingColorSpace){if(t=nl(t,1),e=Kt(e,0,1),i=Kt(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=xa(a,r,t+1/3),this.g=xa(a,r,t),this.b=xa(a,r,t-1/3)}return Qt.colorSpaceToWorking(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){const i=Wc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=In(t.r),this.g=In(t.g),this.b=In(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Qt.workingToColorSpace(Re.copy(this),t),Math.round(Kt(Re.r*255,0,255))*65536+Math.round(Kt(Re.g*255,0,255))*256+Math.round(Kt(Re.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.workingToColorSpace(Re.copy(this),e);const i=Re.r,s=Re.g,r=Re.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(s-r)/c+(s<r?6:0);break;case s:l=(r-i)/c+2;break;case r:l=(i-s)/c+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=Qt.workingColorSpace){return Qt.workingToColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=$e){Qt.workingToColorSpace(Re.copy(this),t);const e=Re.r,i=Re.g,s=Re.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gn),this.setHSL(Gn.h+t,Gn.s+e,Gn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gn),t.getHSL(ar);const i=Ss(Gn.h,ar.h,e),s=Ss(Gn.s,ar.s,e),r=Ss(Gn.l,ar.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Re=new Ft;Ft.NAMES=Wc;let bd=0;class es extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Qi(),this.name="",this.type="Material",this.blending=Bi,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Va,this.blendDst=Wa,this.blendEquation=oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ft(0,0,0),this.blendAlpha=0,this.depthFunc=qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_i,this.stencilZFail=_i,this.stencilZPass=_i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Bi&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Va&&(i.blendSrc=this.blendSrc),this.blendDst!==Wa&&(i.blendDst=this.blendDst),this.blendEquation!==oi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==qi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_i&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_i&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_i&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class rl extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new U,or=new Xt;let Ad=0;class Ze{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ad++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Dl,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)or.fromBufferAttribute(this,e),or.applyMatrix3(t),this.setXY(e,or.x,or.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Le(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=Le(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Le(e,this.array),i=Le(i,this.array),s=Le(s,this.array),r=Le(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class qc extends Ze{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class Xc extends Ze{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class ye extends Ze{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Td=0;const tn=new re,ya=new xe,Ti=new U,Xe=new jn,us=new jn,Ae=new U;class Fe extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Qi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Hc(t)?Xc:qc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,i){return tn.makeTranslation(t,e,i),this.applyMatrix4(tn),this}scale(t,e,i){return tn.makeScale(t,e,i),this.applyMatrix4(tn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ti).negate(),this.translate(Ti.x,Ti.y,Ti.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ye(i,3))}else{const i=Math.min(t.length,e.count);for(let s=0;s<i;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Xe.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Xe.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Xe.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Xe.min),this.boundingBox.expandByPoint(Xe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const i=this.boundingSphere.center;if(Xe.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];us.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Xe.min,us.min),Xe.expandByPoint(Ae),Ae.addVectors(Xe.max,us.max),Xe.expandByPoint(Ae)):(Xe.expandByPoint(us.min),Xe.expandByPoint(us.max))}Xe.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)Ae.fromBufferAttribute(o,h),l&&(Ti.fromBufferAttribute(t,h),Ae.add(Ti)),s=Math.max(s,i.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ze(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let w=0;w<i.count;w++)o[w]=new U,l[w]=new U;const h=new U,u=new U,c=new U,f=new Xt,d=new Xt,g=new Xt,_=new U,m=new U;function p(w,y,x){h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,y),c.fromBufferAttribute(i,x),f.fromBufferAttribute(r,w),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,x),u.sub(h),c.sub(h),d.sub(f),g.sub(f);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(c,-d.y).multiplyScalar(P),m.copy(c).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),o[w].add(_),o[y].add(_),o[x].add(_),l[w].add(m),l[y].add(m),l[x].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,y=S.length;w<y;++w){const x=S[w],P=x.start,N=x.count;for(let I=P,F=P+N;I<F;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const v=new U,M=new U,b=new U,T=new U;function R(w){b.fromBufferAttribute(s,w),T.copy(b);const y=o[w];v.copy(y),v.sub(b.multiplyScalar(b.dot(y))).normalize(),M.crossVectors(T,y);const P=M.dot(l[w])<0?-1:1;a.setXYZW(w,v.x,v.y,v.z,P)}for(let w=0,y=S.length;w<y;++w){const x=S[w],P=x.start,N=x.count;for(let I=P,F=P+N;I<F;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ze(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new U,r=new U,a=new U,o=new U,l=new U,h=new U,u=new U,c=new U;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),c.subVectors(s,r),u.cross(c),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){const h=o.array,u=o.itemSize,c=o.normalized,f=new h.constructor(l.length*u);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*u;for(let p=0;p<u;p++)f[g++]=h[d++]}return new Ze(f,u,c)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Fe,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,i);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let u=0,c=h.length;u<c;u++){const f=h[u],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const h=i[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,f=h.length;c<f;c++){const d=h[c];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const s=t.attributes;for(const h in s){const u=s[h];this.setAttribute(h,u.clone(e))}const r=t.morphAttributes;for(const h in r){const u=[],c=r[h];for(let f=0,d=c.length;f<d;f++)u.push(c[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,u=a.length;h<u;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Yl=new re,Qn=new Xr,lr=new ts,Kl=new U,hr=new U,cr=new U,ur=new U,Sa=new U,fr=new U,Zl=new U,dr=new U;class De extends xe{constructor(t=new Fe,e=new rl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){fr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const u=o[l],c=r[l];u!==0&&(Sa.fromBufferAttribute(c,t),a?fr.addScaledVector(Sa,u):fr.addScaledVector(Sa.sub(e),u))}e.add(fr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lr.copy(i.boundingSphere),lr.applyMatrix4(r),Qn.copy(t.ray).recast(t.near),!(lr.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(lr,Kl)===null||Qn.origin.distanceToSquared(Kl)>(t.far-t.near)**2))&&(Yl.copy(r).invert(),Qn.copy(t.ray).applyMatrix4(Yl),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Qn)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,c=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,b=v;M<b;M+=3){const T=o.getX(M),R=o.getX(M+1),w=o.getX(M+2);s=pr(this,p,t,i,h,u,c,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const S=o.getX(m),v=o.getX(m+1),M=o.getX(m+2);s=pr(this,a,t,i,h,u,c,S,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],S=Math.max(m.start,d.start),v=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=S,b=v;M<b;M+=3){const T=M,R=M+1,w=M+2;s=pr(this,p,t,i,h,u,c,T,R,w),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const S=m,v=m+1,M=m+2;s=pr(this,a,t,i,h,u,c,S,v,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function wd(n,t,e,i,s,r,a,o){let l;if(t.side===Ue?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;dr.copy(o),dr.applyMatrix4(n.matrixWorld);const h=e.ray.origin.distanceTo(dr);return h<e.near||h>e.far?null:{distance:h,point:dr.clone(),object:n}}function pr(n,t,e,i,s,r,a,o,l,h){n.getVertexPosition(o,hr),n.getVertexPosition(l,cr),n.getVertexPosition(h,ur);const u=wd(n,t,e,i,hr,cr,ur,Zl);if(u){const c=new U;cn.getBarycoord(Zl,hr,cr,ur,c),s&&(u.uv=cn.getInterpolatedAttribute(s,o,l,h,c,new Xt)),r&&(u.uv1=cn.getInterpolatedAttribute(r,o,l,h,c,new Xt)),a&&(u.normal=cn.getInterpolatedAttribute(a,o,l,h,c,new U),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new U,materialIndex:0};cn.getNormal(hr,cr,ur,f.normal),u.face=f,u.barycoord=c}return u}class ns extends Fe{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],u=[],c=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ye(h,3)),this.setAttribute("normal",new ye(u,3)),this.setAttribute("uv",new ye(c,2));function g(_,m,p,S,v,M,b,T,R,w,y){const x=M/R,P=b/w,N=M/2,I=b/2,F=T/2,G=R+1,H=w+1;let $=0,z=0;const Q=new U;for(let lt=0;lt<H;lt++){const X=lt*P-I;for(let et=0;et<G;et++){const ft=et*x-N;Q[_]=ft*S,Q[m]=X*v,Q[p]=F,h.push(Q.x,Q.y,Q.z),Q[_]=0,Q[m]=0,Q[p]=T>0?1:-1,u.push(Q.x,Q.y,Q.z),c.push(et/R),c.push(1-lt/w),$+=1}}for(let lt=0;lt<w;lt++)for(let X=0;X<R;X++){const et=f+X+G*lt,ft=f+X+G*(lt+1),Ut=f+(X+1)+G*(lt+1),Et=f+(X+1)+G*lt;l.push(et,ft,Et),l.push(ft,Ut,Et),z+=6}o.addGroup(d,z,y),d+=z,f+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ns(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Yi(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ne(n){const t={};for(let e=0;e<n.length;e++){const i=Yi(n[e]);for(const s in i)t[s]=i[s]}return t}function Rd(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function $c(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}const jc={clone:Yi,merge:Ne};var Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rn extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Yi(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}let Yc=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=gn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}};const Bn=new U,Jl=new Xt,Ql=new Xt;class je extends Yc{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ys*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(ys*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z),Bn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bn.x,Bn.y).multiplyScalar(-t/Bn.z)}getViewSize(t,e){return this.getViewBounds(t,Jl,Ql),e.subVectors(Ql,Jl)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ys*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const wi=-90,Ri=1;class Id extends xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new je(wi,Ri,t,e);s.layers=this.layers,this.add(s);const r=new je(wi,Ri,t,e);r.layers=this.layers,this.add(r);const a=new je(wi,Ri,t,e);a.layers=this.layers,this.add(a);const o=new je(wi,Ri,t,e);o.layers=this.layers,this.add(o);const l=new je(wi,Ri,t,e);l.layers=this.layers,this.add(l);const h=new je(wi,Ri,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===gn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,u]=this.children,c=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(c,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Kc extends Pe{constructor(t=[],e=Xi,i,s,r,a,o,l,h,u){super(t,e,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ld extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ns(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Yi(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ue,blending:Vn});r.uniforms.tEquirect.value=e;const a=new De(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=mn),new Id(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}class _s extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class Ea{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _s,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _s,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _s,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,i),p=this._getHandJoint(h,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],f=u.position.distanceTo(c.position),d=.02,g=.005;h.inputState.pinching&&f>d+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new _s;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class al{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ft(t),this.near=e,this.far=i}clone(){return new al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Dd extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ud extends Pe{constructor(t=null,e=1,i=1,s,r,a,o,l,h=Ke,u=Ke,c,f){super(null,a,o,l,h,u,s,r,c,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Po extends Ze{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ci=new re,th=new re,mr=[],eh=new jn,Fd=new re,fs=new De,ds=new ts;class Io extends De{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Po(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ci),eh.copy(t.boundingBox).applyMatrix4(Ci),this.boundingBox.union(eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ci),ds.copy(t.boundingSphere).applyMatrix4(Ci),this.boundingSphere.union(ds)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(fs.geometry=this.geometry,fs.material=this.material,fs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ds.copy(this.boundingSphere),ds.applyMatrix4(i),t.ray.intersectsSphere(ds)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ci),th.multiplyMatrices(i,Ci),fs.matrixWorld=th,fs.raycast(t,mr);for(let a=0,o=mr.length;a<o;a++){const l=mr[a];l.instanceId=r,l.object=this,e.push(l)}mr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Po(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ud(new Float32Array(s*this.count),s,this.count,Jo,_n));const r=this.morphTexture.source.data.data;let a=0;for(let h=0;h<i.length;h++)a+=i[h];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ba=new U,Od=new U,Gd=new Wt;class Pn{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ba.subVectors(i,e).cross(Od.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ba),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gd.getNormalMatrix(t),s=this.coplanarPoint(ba).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new ts,Bd=new Xt(.5,.5),_r=new U;class ol{constructor(t=new Pn,e=new Pn,i=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=gn,i=!1){const s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],u=r[4],c=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],S=r[12],v=r[13],M=r[14],b=r[15];if(s[0].setComponents(h-a,d-u,p-g,b-S).normalize(),s[1].setComponents(h+a,d+u,p+g,b+S).normalize(),s[2].setComponents(h+o,d+c,p+_,b+v).normalize(),s[3].setComponents(h-o,d-c,p-_,b-v).normalize(),i)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(h-l,d-f,p-m,b-M).normalize();else if(s[4].setComponents(h-l,d-f,p-m,b-M).normalize(),e===gn)s[5].setComponents(h+l,d+f,p+m,b+M).normalize();else if(e===Ur)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(t){ti.center.set(0,0,0);const e=Bd.distanceTo(t.center);return ti.radius=.7071067811865476+e,ti.applyMatrix4(t.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(_r.x=s.normal.x>0?t.max.x:t.min.x,_r.y=s.normal.y>0?t.max.y:t.min.y,_r.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class zd extends es{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ft(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const nh=new re,Lo=new Xr,gr=new ts,vr=new U;class kd extends xe{constructor(t=new Fe,e=new zd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),gr.copy(i.boundingSphere),gr.applyMatrix4(s),gr.radius+=r,t.ray.intersectsSphere(gr)===!1)return;nh.copy(s).invert(),Lo.copy(t.ray).applyMatrix4(nh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=i.index,c=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let g=f,_=d;g<_;g++){const m=h.getX(g);vr.fromBufferAttribute(c,m),ih(vr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++)vr.fromBufferAttribute(c,g),ih(vr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ih(n,t,e,i,s,r,a){const o=Lo.distanceSqToPoint(n);if(o<e){const l=new U;Lo.closestPointToPoint(n,l),l.applyMatrix4(i);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class Zc extends Pe{constructor(t,e,i=fi,s,r,a,o=Ke,l=Ke,h,u=Os,c=1){if(u!==Os&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:t,height:e,depth:c};super(f,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new il(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Jc extends Pe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class ui extends Fe{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const u=[],c=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;S(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new ye(c,3)),this.setAttribute("normal",new ye(f,3)),this.setAttribute("uv",new ye(d,2));function S(){const M=new U,b=new U;let T=0;const R=(e-t)/i;for(let w=0;w<=r;w++){const y=[],x=w/r,P=x*(e-t)+t;for(let N=0;N<=s;N++){const I=N/s,F=I*l+o,G=Math.sin(F),H=Math.cos(F);b.x=P*G,b.y=-x*i+m,b.z=P*H,c.push(b.x,b.y,b.z),M.set(G,R,H).normalize(),f.push(M.x,M.y,M.z),d.push(I,1-x),y.push(g++)}_.push(y)}for(let w=0;w<s;w++)for(let y=0;y<r;y++){const x=_[y][w],P=_[y+1][w],N=_[y+1][w+1],I=_[y][w+1];(t>0||y!==0)&&(u.push(x,P,I),T+=3),(e>0||y!==r-1)&&(u.push(P,N,I),T+=3)}h.addGroup(p,T,0),p+=T}function v(M){const b=g,T=new Xt,R=new U;let w=0;const y=M===!0?t:e,x=M===!0?1:-1;for(let N=1;N<=s;N++)c.push(0,m*x,0),f.push(0,x,0),d.push(.5,.5),g++;const P=g;for(let N=0;N<=s;N++){const F=N/s*l+o,G=Math.cos(F),H=Math.sin(F);R.x=y*H,R.y=m*x,R.z=y*G,c.push(R.x,R.y,R.z),f.push(0,x,0),T.x=G*.5+.5,T.y=H*.5*x+.5,d.push(T.x,T.y),g++}for(let N=0;N<s;N++){const I=b+N,F=P+N;M===!0?u.push(F,F+1,I):u.push(F+1,F,I),w+=3}h.addGroup(p,w,M===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ui(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends ui{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new ll(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class hl extends Fe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),h(i),u(),this.setAttribute("position",new ye(r,3)),this.setAttribute("normal",new ye(r.slice(),3)),this.setAttribute("uv",new ye(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(S){const v=new U,M=new U,b=new U;for(let T=0;T<e.length;T+=3)d(e[T+0],v),d(e[T+1],M),d(e[T+2],b),l(v,M,b,S)}function l(S,v,M,b){const T=b+1,R=[];for(let w=0;w<=T;w++){R[w]=[];const y=S.clone().lerp(M,w/T),x=v.clone().lerp(M,w/T),P=T-w;for(let N=0;N<=P;N++)N===0&&w===T?R[w][N]=y:R[w][N]=y.clone().lerp(x,N/P)}for(let w=0;w<T;w++)for(let y=0;y<2*(T-w)-1;y++){const x=Math.floor(y/2);y%2===0?(f(R[w][x+1]),f(R[w+1][x]),f(R[w][x])):(f(R[w][x+1]),f(R[w+1][x+1]),f(R[w+1][x]))}}function h(S){const v=new U;for(let M=0;M<r.length;M+=3)v.x=r[M+0],v.y=r[M+1],v.z=r[M+2],v.normalize().multiplyScalar(S),r[M+0]=v.x,r[M+1]=v.y,r[M+2]=v.z}function u(){const S=new U;for(let v=0;v<r.length;v+=3){S.x=r[v+0],S.y=r[v+1],S.z=r[v+2];const M=m(S)/2/Math.PI+.5,b=p(S)/Math.PI+.5;a.push(M,1-b)}g(),c()}function c(){for(let S=0;S<a.length;S+=6){const v=a[S+0],M=a[S+2],b=a[S+4],T=Math.max(v,M,b),R=Math.min(v,M,b);T>.9&&R<.1&&(v<.2&&(a[S+0]+=1),M<.2&&(a[S+2]+=1),b<.2&&(a[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function d(S,v){const M=S*3;v.x=t[M+0],v.y=t[M+1],v.z=t[M+2]}function g(){const S=new U,v=new U,M=new U,b=new U,T=new Xt,R=new Xt,w=new Xt;for(let y=0,x=0;y<r.length;y+=9,x+=6){S.set(r[y+0],r[y+1],r[y+2]),v.set(r[y+3],r[y+4],r[y+5]),M.set(r[y+6],r[y+7],r[y+8]),T.set(a[x+0],a[x+1]),R.set(a[x+2],a[x+3]),w.set(a[x+4],a[x+5]),b.copy(S).add(v).add(M).divideScalar(3);const P=m(b);_(T,x+0,S,P),_(R,x+2,v,P),_(w,x+4,M,P)}}function _(S,v,M,b){b<0&&S.x===1&&(a[v]=S.x-1),M.x===0&&M.z===0&&(a[v]=b/2/Math.PI+.5)}function m(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new hl(t.vertices,t.indices,t.radius,t.details)}}class Fr extends hl{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fr(t.radius,t.detail)}}class is extends Fe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,c=t/o,f=e/l,d=[],g=[],_=[],m=[];for(let p=0;p<u;p++){const S=p*f-a;for(let v=0;v<h;v++){const M=v*c-r;g.push(M,-S,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<o;S++){const v=S+h*p,M=S+h*(p+1),b=S+1+h*(p+1),T=S+1+h*p;d.push(v,M,T),d.push(M,b,T)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new is(t.width,t.height,t.widthSegments,t.heightSegments)}}class cl extends Fe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let h=0;const u=[],c=new U,f=new U,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const S=[],v=p/i;let M=0;p===0&&a===0?M=.5/e:p===i&&l===Math.PI&&(M=-.5/e);for(let b=0;b<=e;b++){const T=b/e;c.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),c.y=t*Math.cos(a+v*o),c.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(c.x,c.y,c.z),f.copy(c).normalize(),_.push(f.x,f.y,f.z),m.push(T+M,1-v),S.push(h++)}u.push(S)}for(let p=0;p<i;p++)for(let S=0;S<e;S++){const v=u[p][S+1],M=u[p][S],b=u[p+1][S],T=u[p+1][S+1];(p!==0||a>0)&&d.push(v,M,T),(p!==i-1||l<Math.PI)&&d.push(M,b,T)}this.setIndex(d),this.setAttribute("position",new ye(g,3)),this.setAttribute("normal",new ye(_,3)),this.setAttribute("uv",new ye(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ul extends es{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ft(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ft(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=zc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=jo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Hd extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ff,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vd extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Aa={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(this.files[n]=t)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Wd{constructor(t,e,i){const s=this;let r=!1,a=0,o=0,l;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,c){return h.push(u,c),this},this.removeHandler=function(u){const c=h.indexOf(u);return c!==-1&&h.splice(c,2),this},this.getHandler=function(u){for(let c=0,f=h.length;c<f;c+=2){const d=h[c],g=h[c+1];if(d.global&&(d.lastIndex=0),d.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const qd=new Wd;class fl{constructor(t){this.manager=t!==void 0?t:qd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}}fl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Pi=new WeakMap;class Xd extends fl{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Aa.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let c=Pi.get(a);c===void 0&&(c=[],Pi.set(a,c)),c.push({onLoad:e,onError:s})}return a}const o=zs("img");function l(){u(),e&&e(this);const c=Pi.get(this)||[];for(let f=0;f<c.length;f++){const d=c[f];d.onLoad&&d.onLoad(this)}Pi.delete(this),r.manager.itemEnd(t)}function h(c){u(),s&&s(c),Aa.remove(`image:${t}`);const f=Pi.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(c)}Pi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Aa.add(`image:${t}`,o),r.manager.itemStart(t),o.src=t,o}}class $d extends fl{constructor(t){super(t)}load(t,e,i,s){const r=new Pe,a=new Xd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}}class Qc extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ft(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class jd extends Qc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ft(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ta=new re,sh=new U,rh=new U;class Yd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.mapType=Mn,this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),Ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ta,e.coordinateSystem,e.reversedDepth),e.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class dl extends Yc{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Kd extends Yd{constructor(){super(new dl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zd extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Kd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Jd extends Fe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Qd extends je{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}const ah=new re;class tp{constructor(t,e,i=0,s=1/0){this.ray=new Xr(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new sl,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ah.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ah),this}intersectObject(t,e=!0,i=[]){return No(t,this,i,e),i.sort(oh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)No(t[s],this,i,e);return i.sort(oh),i}}function oh(n,t){return n.distance-t.distance}function No(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)No(r[a],t,e,!0)}}function lh(n,t,e,i){const s=ep(i);switch(e){case Oc:return n*t;case Jo:return n*t/s.components*s.byteLength;case Qo:return n*t/s.components*s.byteLength;case Bc:return n*t*2/s.components*s.byteLength;case tl:return n*t*2/s.components*s.byteLength;case Gc:return n*t*3/s.components*s.byteLength;case un:return n*t*4/s.components*s.byteLength;case el:return n*t*4/s.components*s.byteLength;case Tr:case wr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Rr:case Cr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case no:case so:return Math.max(n,16)*Math.max(t,8)/4;case eo:case io:return Math.max(n,8)*Math.max(t,8)/2;case ro:case ao:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case uo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case fo:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case po:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case mo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case _o:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case vo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case xo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Eo:case bo:case Ao:return Math.ceil(n/4)*Math.ceil(t/4)*16;case To:case wo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ro:case Co:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ep(n){switch(n){case Mn:case Nc:return{byteLength:1,components:1};case Us:case Dc:case Zi:return{byteLength:2,components:1};case Ko:case Zo:return{byteLength:2,components:4};case fi:case Yo:case _n:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);function tu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function np(n){const t=new WeakMap;function e(o,l){const h=o.array,u=o.usage,c=h.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,h,u),o.onUploadCallback();let d;if(h instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=n.SHORT;else if(h instanceof Uint32Array)d=n.UNSIGNED_INT;else if(h instanceof Int32Array)d=n.INT;else if(h instanceof Int8Array)d=n.BYTE;else if(h instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){const u=l.array,c=l.updateRanges;if(n.bindBuffer(h,o),c.length===0)n.bufferSubData(h,0,u);else{c.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<c.length;d++){const g=c[f],_=c[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,c[f]=_)}c.length=f+1;for(let d=0,g=c.length;d<g;d++){const _=c[d];n.bufferSubData(h,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ap=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,cp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_p=`#ifdef USE_IRIDESCENCE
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
#endif`,gp=`#ifdef USE_BUMPMAP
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
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Tp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,wp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Rp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Up=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,zp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,Yp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,e0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,n0=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,i0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,s0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f0=`#if defined( USE_POINTS_UV )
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
#endif`,d0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,g0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v0=`#ifdef USE_MORPHTARGETS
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
#endif`,M0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,y0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,S0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,b0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,A0=`#ifdef USE_NORMALMAP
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
#endif`,T0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,w0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,L0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,O0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,B0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,z0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,k0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,H0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V0=`#ifdef USE_SKINNING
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
#endif`,W0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q0=`#ifdef USE_SKINNING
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
#endif`,X0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,j0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Y0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Z0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,em=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,im=`uniform sampler2D t2D;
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
}`,sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`#include <common>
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
}`,hm=`#if DEPTH_PACKING == 3200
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
}`,cm=`#define DISTANCE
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
}`,um=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pm=`uniform float scale;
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
}`,mm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,vm=`#define LAMBERT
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
}`,Mm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`#define MATCAP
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
}`,ym=`#define MATCAP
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
}`,Sm=`#define NORMAL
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
}`,Em=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,bm=`#define PHONG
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
}`,Am=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Tm=`#define STANDARD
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
}`,wm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Rm=`#define TOON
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
}`,Cm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Pm=`uniform float size;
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
}`,Im=`uniform vec3 diffuse;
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
}`,Lm=`#include <common>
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
}`,Nm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Dm=`uniform float rotation;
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
}`,Um=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:ap,alphatest_fragment:op,alphatest_pars_fragment:lp,aomap_fragment:hp,aomap_pars_fragment:cp,batching_pars_vertex:up,batching_vertex:fp,begin_vertex:dp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:_p,bumpmap_pars_fragment:gp,clipping_planes_fragment:vp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:xp,clipping_planes_vertex:yp,color_fragment:Sp,color_pars_fragment:Ep,color_pars_vertex:bp,color_vertex:Ap,common:Tp,cube_uv_reflection_fragment:wp,defaultnormal_vertex:Rp,displacementmap_pars_vertex:Cp,displacementmap_vertex:Pp,emissivemap_fragment:Ip,emissivemap_pars_fragment:Lp,colorspace_fragment:Np,colorspace_pars_fragment:Dp,envmap_fragment:Up,envmap_common_pars_fragment:Fp,envmap_pars_fragment:Op,envmap_pars_vertex:Gp,envmap_physical_pars_fragment:Yp,envmap_vertex:Bp,fog_vertex:zp,fog_pars_vertex:kp,fog_fragment:Hp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Wp,lightmap_pars_fragment:qp,lights_lambert_fragment:Xp,lights_lambert_pars_fragment:$p,lights_pars_begin:jp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Zp,lights_phong_fragment:Jp,lights_phong_pars_fragment:Qp,lights_physical_fragment:t0,lights_physical_pars_fragment:e0,lights_fragment_begin:n0,lights_fragment_maps:i0,lights_fragment_end:s0,logdepthbuf_fragment:r0,logdepthbuf_pars_fragment:a0,logdepthbuf_pars_vertex:o0,logdepthbuf_vertex:l0,map_fragment:h0,map_pars_fragment:c0,map_particle_fragment:u0,map_particle_pars_fragment:f0,metalnessmap_fragment:d0,metalnessmap_pars_fragment:p0,morphinstance_vertex:m0,morphcolor_vertex:_0,morphnormal_vertex:g0,morphtarget_pars_vertex:v0,morphtarget_vertex:M0,normal_fragment_begin:x0,normal_fragment_maps:y0,normal_pars_fragment:S0,normal_pars_vertex:E0,normal_vertex:b0,normalmap_pars_fragment:A0,clearcoat_normal_fragment_begin:T0,clearcoat_normal_fragment_maps:w0,clearcoat_pars_fragment:R0,iridescence_pars_fragment:C0,opaque_fragment:P0,packing:I0,premultiplied_alpha_fragment:L0,project_vertex:N0,dithering_fragment:D0,dithering_pars_fragment:U0,roughnessmap_fragment:F0,roughnessmap_pars_fragment:O0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:B0,shadowmap_vertex:z0,shadowmask_pars_fragment:k0,skinbase_vertex:H0,skinning_pars_vertex:V0,skinning_vertex:W0,skinnormal_vertex:q0,specularmap_fragment:X0,specularmap_pars_fragment:$0,tonemapping_fragment:j0,tonemapping_pars_fragment:Y0,transmission_fragment:K0,transmission_pars_fragment:Z0,uv_pars_fragment:J0,uv_pars_vertex:Q0,uv_vertex:tm,worldpos_vertex:em,background_vert:nm,background_frag:im,backgroundCube_vert:sm,backgroundCube_frag:rm,cube_vert:am,cube_frag:om,depth_vert:lm,depth_frag:hm,distanceRGBA_vert:cm,distanceRGBA_frag:um,equirect_vert:fm,equirect_frag:dm,linedashed_vert:pm,linedashed_frag:mm,meshbasic_vert:_m,meshbasic_frag:gm,meshlambert_vert:vm,meshlambert_frag:Mm,meshmatcap_vert:xm,meshmatcap_frag:ym,meshnormal_vert:Sm,meshnormal_frag:Em,meshphong_vert:bm,meshphong_frag:Am,meshphysical_vert:Tm,meshphysical_frag:wm,meshtoon_vert:Rm,meshtoon_frag:Cm,points_vert:Pm,points_frag:Im,shadow_vert:Lm,shadow_frag:Nm,sprite_vert:Dm,sprite_frag:Um},dt={common:{diffuse:{value:new Ft(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ft(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ft(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ft(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},pn={basic:{uniforms:Ne([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Ne([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Ne([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},specular:{value:new Ft(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Ne([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Ne([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Ft(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Ne([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Ne([dt.points,dt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Ne([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Ne([dt.common,dt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Ne([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Ne([dt.sprite,dt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Ne([dt.common,dt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Ne([dt.lights,dt.fog,{color:{value:new Ft(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};pn.physical={uniforms:Ne([pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ft(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ft(0)},specularColor:{value:new Ft(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const Mr={r:0,b:0,g:0},ei=new xn,Fm=new re;function Om(n,t,e,i,s,r,a){const o=new Ft(0);let l=r===!0?0:1,h,u,c=null,f=0,d=null;function g(v){let M=v.isScene===!0?v.background:null;return M&&M.isTexture&&(M=(v.backgroundBlurriness>0?e:t).get(M)),M}function _(v){let M=!1;const b=g(v);b===null?p(o,l):b&&b.isColor&&(p(b,1),M=!0);const T=n.xr.getEnvironmentBlendMode();T==="additive"?i.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,M){const b=g(M);b&&(b.isCubeTexture||b.mapping===qr)?(u===void 0&&(u=new De(new ns(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Yi(pn.backgroundCube.uniforms),vertexShader:pn.backgroundCube.vertexShader,fragmentShader:pn.backgroundCube.fragmentShader,side:Ue,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ei.copy(M.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Fm.makeRotationFromEuler(ei)),u.material.toneMapped=Qt.getTransfer(b.colorSpace)!==se,(c!==b||f!==b.version||d!==n.toneMapping)&&(u.material.needsUpdate=!0,c=b,f=b.version,d=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new De(new is(2,2),new rn({name:"BackgroundMaterial",uniforms:Yi(pn.background.uniforms),vertexShader:pn.background.vertexShader,fragmentShader:pn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(b.colorSpace)!==se,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(c!==b||f!==b.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,c=b,f=b.version,d=n.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function p(v,M){v.getRGB(Mr,$c(n)),i.buffers.color.setClear(Mr.r,Mr.g,Mr.b,M,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,M=1){o.set(v),l=M,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:m,dispose:S}}function Gm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(x,P,N,I,F){let G=!1;const H=c(I,N,P);r!==H&&(r=H,h(r.object)),G=d(x,I,N,F),G&&g(x,I,N,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,M(x,P,N,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function h(x){return n.bindVertexArray(x)}function u(x){return n.deleteVertexArray(x)}function c(x,P,N){const I=N.wireframe===!0;let F=i[x.id];F===void 0&&(F={},i[x.id]=F);let G=F[P.id];G===void 0&&(G={},F[P.id]=G);let H=G[I];return H===void 0&&(H=f(l()),G[I]=H),H}function f(x){const P=[],N=[],I=[];for(let F=0;F<e;F++)P[F]=0,N[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:I,object:x,attributes:{},index:null}}function d(x,P,N,I){const F=r.attributes,G=P.attributes;let H=0;const $=N.getAttributes();for(const z in $)if($[z].location>=0){const lt=F[z];let X=G[z];if(X===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(X=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(X=x.instanceColor)),lt===void 0||lt.attribute!==X||X&&lt.data!==X.data)return!0;H++}return r.attributesNum!==H||r.index!==I}function g(x,P,N,I){const F={},G=P.attributes;let H=0;const $=N.getAttributes();for(const z in $)if($[z].location>=0){let lt=G[z];lt===void 0&&(z==="instanceMatrix"&&x.instanceMatrix&&(lt=x.instanceMatrix),z==="instanceColor"&&x.instanceColor&&(lt=x.instanceColor));const X={};X.attribute=lt,lt&&lt.data&&(X.data=lt.data),F[z]=X,H++}r.attributes=F,r.attributesNum=H,r.index=I}function _(){const x=r.newAttributes;for(let P=0,N=x.length;P<N;P++)x[P]=0}function m(x){p(x,0)}function p(x,P){const N=r.newAttributes,I=r.enabledAttributes,F=r.attributeDivisors;N[x]=1,I[x]===0&&(n.enableVertexAttribArray(x),I[x]=1),F[x]!==P&&(n.vertexAttribDivisor(x,P),F[x]=P)}function S(){const x=r.newAttributes,P=r.enabledAttributes;for(let N=0,I=P.length;N<I;N++)P[N]!==x[N]&&(n.disableVertexAttribArray(N),P[N]=0)}function v(x,P,N,I,F,G,H){H===!0?n.vertexAttribIPointer(x,P,N,F,G):n.vertexAttribPointer(x,P,N,I,F,G)}function M(x,P,N,I){_();const F=I.attributes,G=N.getAttributes(),H=P.defaultAttributeValues;for(const $ in G){const z=G[$];if(z.location>=0){let Q=F[$];if(Q===void 0&&($==="instanceMatrix"&&x.instanceMatrix&&(Q=x.instanceMatrix),$==="instanceColor"&&x.instanceColor&&(Q=x.instanceColor)),Q!==void 0){const lt=Q.normalized,X=Q.itemSize,et=t.get(Q);if(et===void 0)continue;const ft=et.buffer,Ut=et.type,Et=et.bytesPerElement,V=Ut===n.INT||Ut===n.UNSIGNED_INT||Q.gpuType===Yo;if(Q.isInterleavedBufferAttribute){const j=Q.data,ct=j.stride,At=Q.offset;if(j.isInstancedInterleavedBuffer){for(let Mt=0;Mt<z.locationSize;Mt++)p(z.location+Mt,j.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let Mt=0;Mt<z.locationSize;Mt++)m(z.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let Mt=0;Mt<z.locationSize;Mt++)v(z.location+Mt,X/z.locationSize,Ut,lt,ct*Et,(At+X/z.locationSize*Mt)*Et,V)}else{if(Q.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)p(z.location+j,Q.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let j=0;j<z.locationSize;j++)m(z.location+j);n.bindBuffer(n.ARRAY_BUFFER,ft);for(let j=0;j<z.locationSize;j++)v(z.location+j,X/z.locationSize,Ut,lt,X*Et,X/z.locationSize*j*Et,V)}}else if(H!==void 0){const lt=H[$];if(lt!==void 0)switch(lt.length){case 2:n.vertexAttrib2fv(z.location,lt);break;case 3:n.vertexAttrib3fv(z.location,lt);break;case 4:n.vertexAttrib4fv(z.location,lt);break;default:n.vertexAttrib1fv(z.location,lt)}}}}S()}function b(){w();for(const x in i){const P=i[x];for(const N in P){const I=P[N];for(const F in I)u(I[F].object),delete I[F];delete P[N]}delete i[x]}}function T(x){if(i[x.id]===void 0)return;const P=i[x.id];for(const N in P){const I=P[N];for(const F in I)u(I[F].object),delete I[F];delete P[N]}delete i[x.id]}function R(x){for(const P in i){const N=i[P];if(N[x.id]===void 0)continue;const I=N[x.id];for(const F in I)u(I[F].object),delete I[F];delete N[x.id]}}function w(){y(),a=!0,r!==s&&(r=s,h(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:y,dispose:b,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:S}}function Bm(n,t,e){let i;function s(h){i=h}function r(h,u){n.drawArrays(i,h,u),e.update(u,i,1)}function a(h,u,c){c!==0&&(n.drawArraysInstanced(i,h,u,c),e.update(u,i,c))}function o(h,u,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,h,0,u,0,c);let d=0;for(let g=0;g<c;g++)d+=u[g];e.update(d,i,1)}function l(h,u,c,f){if(c===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<h.length;g++)a(h[g],u[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,h,0,u,0,f,0,c);let g=0;for(let _=0;_<c;_++)g+=u[_]*f[_];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function zm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==un&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const w=R===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Mn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==_n&&!w)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const u=l(h);u!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=e.logarithmicDepthBuffer===!0,f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,T=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:S,maxVaryings:v,maxFragmentUniforms:M,vertexTextures:b,maxSamples:T}}function km(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Pn,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,f){const d=c.length!==0||f||i!==0||s;return s=f,i=c.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(c,f){e=u(c,f,0)},this.setState=function(c,f,d){const g=c.clippingPlanes,_=c.clipIntersection,m=c.clipShadows,p=n.get(c);if(!s||g===null||g.length===0||r&&!m)r?u(null):h();else{const S=r?0:i,v=S*4;let M=p.clippingState||null;l.value=M,M=u(g,f,v,d);for(let b=0;b!==v;++b)M[b]=e[b];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(c,f,d,g){const _=c!==null?c.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,M=d;v!==_;++v,M+=4)a.copy(c[v]).applyMatrix4(S,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Hm(n){let t=new WeakMap;function e(a,o){return o===Ja?a.mapping=Xi:o===Qa&&(a.mapping=$i),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ja||o===Qa)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Ld(l.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}const Di=4,hh=[.125,.215,.35,.446,.526,.582],li=20,wa=new dl,ch=new Ft;let Ra=null,Ca=0,Pa=0,Ia=!1;const si=(1+Math.sqrt(5))/2,Ii=1/si,uh=[new U(-si,Ii,0),new U(si,Ii,0),new U(-Ii,0,si),new U(Ii,0,si),new U(0,si,-Ii),new U(0,si,Ii),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],Vm=new U;class fh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100,r={}){const{size:a=256,position:o=Vm}=r;Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ph(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ra,Ca,Pa),this._renderer.xr.enabled=Ia,t.scissorTest=!1,xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===$i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ra=this._renderer.getRenderTarget(),Ca=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Zi,format:un,colorSpace:ji,depthBuffer:!1},s=dh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dh(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Wm(r)),this._blurMaterial=qm(r,t,e)}return s}_compileMaterial(t){const e=new De(this._lodPlanes[0],t);this._renderer.compile(e,wa)}_sceneToCubeUV(t,e,i,s,r){const l=new je(90,1,e,i),h=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,d=c.toneMapping;c.getClearColor(ch),c.toneMapping=Wn,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(s),c.clearDepth(),c.setRenderTarget(null));const _=new rl({name:"PMREM.Background",side:Ue,depthWrite:!1,depthTest:!1}),m=new De(new ns,_);let p=!1;const S=t.background;S?S.isColor&&(_.color.copy(S),t.background=null,p=!0):(_.color.copy(ch),p=!0);for(let v=0;v<6;v++){const M=v%3;M===0?(l.up.set(0,h[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+u[v],r.y,r.z)):M===1?(l.up.set(0,0,h[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+u[v],r.z)):(l.up.set(0,h[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+u[v]));const b=this._cubeSize;xr(s,M*b,v>2?b:0,b,b),c.setRenderTarget(s),p&&c.render(m,l),c.render(t,l)}m.geometry.dispose(),m.material.dispose(),c.toneMapping=d,c.autoClear=f,t.background=S}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Xi||t.mapping===$i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=mh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ph());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;xr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,wa)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=uh[(s-r-1)%uh.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,c=new De(this._lodPlanes[s],h),f=h.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*li-1),_=r/g,m=isFinite(r)?1+Math.floor(u*_):li;m>li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${li}`);const p=[];let S=0;for(let R=0;R<li;++R){const w=R/_,y=Math.exp(-w*w/2);p.push(y),R===0?S+=y:R<m&&(S+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-i;const M=this._sizeLods[s],b=3*M*(s>v-Di?s-v+Di:0),T=4*(this._cubeSize-M);xr(e,b,T,3*M,2*M),l.setRenderTarget(e),l.render(c,wa)}}function Wm(n){const t=[],e=[],i=[];let s=n;const r=n-Di+1+hh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Di?l=hh[a-n+Di-1]:a===0&&(l=0),i.push(l);const h=1/(o-2),u=-h,c=1+h,f=[u,u,c,u,c,c,u,u,c,c,u,c],d=6,g=6,_=3,m=2,p=1,S=new Float32Array(_*g*d),v=new Float32Array(m*g*d),M=new Float32Array(p*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,w=T>2?0:-1,y=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];S.set(y,_*g*T),v.set(f,m*g*T);const x=[T,T,T,T,T,T];M.set(x,p*g*T)}const b=new Fe;b.setAttribute("position",new Ze(S,_)),b.setAttribute("uv",new Ze(v,m)),b.setAttribute("faceIndex",new Ze(M,p)),t.push(b),s>Di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function dh(n,t,e){const i=new Xn(n,t,e);return i.texture.mapping=qr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function qm(n,t,e){const i=new Float32Array(li),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function ph(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function mh(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function pl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Xm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,h=l===Ja||l===Qa,u=l===Xi||l===$i;if(h||u){let c=t.get(o);const f=c!==void 0?c.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new fh(n)),c=h?e.fromEquirectangular(o,c):e.fromCubemap(o,c),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),c.texture;if(c!==void 0)return c.texture;{const d=o.image;return h&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new fh(n)),c=h?e.fromEquirectangular(o):e.fromCubemap(o),c.texture.pmremVersion=o.pmremVersion,t.set(o,c),o.addEventListener("dispose",r),c.texture):null}}}return o}function s(o){let l=0;const h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function $m(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&ks("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function jm(n,t,e,i){const s={},r=new WeakMap;function a(c){const f=c.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(c,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(c){const f=c.attributes;for(const d in f)t.update(f[d],n.ARRAY_BUFFER)}function h(c){const f=[],d=c.index,g=c.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let v=0,M=S.length;v<M;v+=3){const b=S[v+0],T=S[v+1],R=S[v+2];f.push(b,T,T,R,R,b)}}else if(g!==void 0){const S=g.array;_=g.version;for(let v=0,M=S.length/3-1;v<M;v+=3){const b=v+0,T=v+1,R=v+2;f.push(b,T,T,R,R,b)}}else return;const m=new(Hc(f)?Xc:qc)(f,1);m.version=_;const p=r.get(c);p&&t.remove(p),r.set(c,m)}function u(c){const f=r.get(c);if(f){const d=c.index;d!==null&&f.version<d.version&&h(c)}else h(c);return r.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Ym(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function h(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function u(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function c(f,d,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)h(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u,this.renderMultiDrawInstances=c}function Km(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Zm(n,t,e){const i=new WeakMap,s=new de;function r(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==c){let x=function(){w.dispose(),i.delete(o),o.removeEventListener("dispose",x)};var d=x;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],S=o.morphAttributes.normal||[],v=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let b=o.attributes.position.count*M,T=1;b>t.maxTextureSize&&(T=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*T*4*c),w=new Vc(R,b,T,c);w.type=_n,w.needsUpdate=!0;const y=M*4;for(let P=0;P<c;P++){const N=p[P],I=S[P],F=v[P],G=b*T*4*P;for(let H=0;H<N.count;H++){const $=H*y;g===!0&&(s.fromBufferAttribute(N,H),R[G+$+0]=s.x,R[G+$+1]=s.y,R[G+$+2]=s.z,R[G+$+3]=0),_===!0&&(s.fromBufferAttribute(I,H),R[G+$+4]=s.x,R[G+$+5]=s.y,R[G+$+6]=s.z,R[G+$+7]=0),m===!0&&(s.fromBufferAttribute(F,H),R[G+$+8]=s.x,R[G+$+9]=s.y,R[G+$+10]=s.z,R[G+$+11]=F.itemSize===4?s.w:1)}}f={count:c,texture:w,size:new Xt(b,T)},i.set(o,f),o.addEventListener("dispose",x)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Jm(n,t,e,i){let s=new WeakMap;function r(l){const h=i.render.frame,u=l.geometry,c=t.get(l,u);if(s.get(c)!==h&&(t.update(c),s.set(c,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return c}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}const eu=new Pe,_h=new Zc(1,1),nu=new Vc,iu=new _d,su=new Kc,gh=[],vh=[],Mh=new Float32Array(16),xh=new Float32Array(9),yh=new Float32Array(4);function ss(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=gh[s];if(r===void 0&&(r=new Float32Array(s),gh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ee(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function be(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $r(n,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function t_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2fv(this.addr,t),be(e,t)}}function e_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ee(e,t))return;n.uniform3fv(this.addr,t),be(e,t)}}function n_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4fv(this.addr,t),be(e,t)}}function i_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;yh.set(i),n.uniformMatrix2fv(this.addr,!1,yh),be(e,i)}}function s_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;xh.set(i),n.uniformMatrix3fv(this.addr,!1,xh),be(e,i)}}function r_(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ee(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ee(e,i))return;Mh.set(i),n.uniformMatrix4fv(this.addr,!1,Mh),be(e,i)}}function a_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function o_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2iv(this.addr,t),be(e,t)}}function l_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3iv(this.addr,t),be(e,t)}}function h_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4iv(this.addr,t),be(e,t)}}function c_(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function u_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ee(e,t))return;n.uniform2uiv(this.addr,t),be(e,t)}}function f_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ee(e,t))return;n.uniform3uiv(this.addr,t),be(e,t)}}function d_(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ee(e,t))return;n.uniform4uiv(this.addr,t),be(e,t)}}function p_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(_h.compareFunction=kc,r=_h):r=eu,e.setTexture2D(t||r,s)}function m_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||iu,s)}function __(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||su,s)}function g_(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nu,s)}function v_(n){switch(n){case 5126:return Qm;case 35664:return t_;case 35665:return e_;case 35666:return n_;case 35674:return i_;case 35675:return s_;case 35676:return r_;case 5124:case 35670:return a_;case 35667:case 35671:return o_;case 35668:case 35672:return l_;case 35669:case 35673:return h_;case 5125:return c_;case 36294:return u_;case 36295:return f_;case 36296:return d_;case 35678:case 36198:case 36298:case 36306:case 35682:return p_;case 35679:case 36299:case 36307:return m_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return g_}}function M_(n,t){n.uniform1fv(this.addr,t)}function x_(n,t){const e=ss(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){const e=ss(t,this.size,3);n.uniform3fv(this.addr,e)}function S_(n,t){const e=ss(t,this.size,4);n.uniform4fv(this.addr,e)}function E_(n,t){const e=ss(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function b_(n,t){const e=ss(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function A_(n,t){const e=ss(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function T_(n,t){n.uniform1iv(this.addr,t)}function w_(n,t){n.uniform2iv(this.addr,t)}function R_(n,t){n.uniform3iv(this.addr,t)}function C_(n,t){n.uniform4iv(this.addr,t)}function P_(n,t){n.uniform1uiv(this.addr,t)}function I_(n,t){n.uniform2uiv(this.addr,t)}function L_(n,t){n.uniform3uiv(this.addr,t)}function N_(n,t){n.uniform4uiv(this.addr,t)}function D_(n,t,e){const i=this.cache,s=t.length,r=$r(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||eu,r[a])}function U_(n,t,e){const i=this.cache,s=t.length,r=$r(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||iu,r[a])}function F_(n,t,e){const i=this.cache,s=t.length,r=$r(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||su,r[a])}function O_(n,t,e){const i=this.cache,s=t.length,r=$r(e,s);Ee(i,r)||(n.uniform1iv(this.addr,r),be(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nu,r[a])}function G_(n){switch(n){case 5126:return M_;case 35664:return x_;case 35665:return y_;case 35666:return S_;case 35674:return E_;case 35675:return b_;case 35676:return A_;case 5124:case 35670:return T_;case 35667:case 35671:return w_;case 35668:case 35672:return R_;case 35669:case 35673:return C_;case 5125:return P_;case 36294:return I_;case 36295:return L_;case 36296:return N_;case 35678:case 36198:case 36298:case 36306:case 35682:return D_;case 35679:case 36299:case 36307:return U_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return O_}}class B_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=v_(e.type)}}class z_{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=G_(e.type)}}class k_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function Sh(n,t){n.seq.push(t),n.map[t.id]=t}function H_(n,t,e){const i=n.name,s=i.length;for(La.lastIndex=0;;){const r=La.exec(i),a=La.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Sh(e,h===void 0?new B_(o,n,t):new z_(o,n,t));break}else{let c=e.map[o];c===void 0&&(c=new k_(o),Sh(e,c)),e=c}}}class Pr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);H_(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function Eh(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const V_=37297;let W_=0;function q_(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const bh=new Wt;function X_(n){Qt._getMatrix(bh,Qt.workingColorSpace,n);const t=`mat3( ${bh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(n)){case Dr:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ah(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+q_(n.getShaderSource(t),o)}else return r}function $_(n,t){const e=X_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function j_(n,t){let e;switch(t){case Rf:e="Linear";break;case Cf:e="Reinhard";break;case Pf:e="Cineon";break;case If:e="ACESFilmic";break;case Nf:e="AgX";break;case Df:e="Neutral";break;case Lf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const yr=new U;function Y_(){Qt.getLuminanceCoefficients(yr);const n=yr.x.toFixed(4),t=yr.y.toFixed(4),e=yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function K_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gs).join(`
`)}function Z_(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function J_(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function gs(n){return n!==""}function Th(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function wh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Q_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(n){return n.replace(Q_,eg)}const tg=new Map;function eg(n,t){let e=qt[t];if(e===void 0){const i=tg.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Do(e)}const ng=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rh(n){return n.replace(ng,ig)}function ig(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ch(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function sg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Pc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function rg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xi:case $i:t="ENVMAP_TYPE_CUBE";break;case qr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ag(n){let t="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===$i&&(t="ENVMAP_MODE_REFRACTION"),t}function og(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case jo:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case wf:t="ENVMAP_BLENDING_ADD";break}return t}function lg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function hg(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=sg(e),h=rg(e),u=ag(e),c=og(e),f=lg(e),d=K_(e),g=Z_(r),_=s.createProgram();let m,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(gs).join(`
`),p.length>0&&(p+=`
`)):(m=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gs).join(`
`),p=[Ch(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+c:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wn?"#define TONE_MAPPING":"",e.toneMapping!==Wn?qt.tonemapping_pars_fragment:"",e.toneMapping!==Wn?j_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,$_("linearToOutputTexel",e.outputColorSpace),Y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gs).join(`
`)),a=Do(a),a=Th(a,e),a=wh(a,e),o=Do(o),o=Th(o,e),o=wh(o,e),a=Rh(a),o=Rh(o),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ul?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ul?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=S+m+a,M=S+p+o,b=Eh(s,s.VERTEX_SHADER,v),T=Eh(s,s.FRAGMENT_SHADER,M);s.attachShader(_,b),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(_)||"",I=s.getShaderInfoLog(b)||"",F=s.getShaderInfoLog(T)||"",G=N.trim(),H=I.trim(),$=F.trim();let z=!0,Q=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,b,T);else{const lt=Ah(s,b,"vertex"),X=Ah(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+lt+`
`+X)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(H===""||$==="")&&(Q=!1);Q&&(P.diagnostics={runnable:z,programLog:G,vertexShader:{log:H,prefix:m},fragmentShader:{log:$,prefix:p}})}s.deleteShader(b),s.deleteShader(T),w=new Pr(s,_),y=J_(s,_)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,V_)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=W_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=T,this}let cg=0;class ug{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new fg(t),e.set(t,i)),i}}class fg{constructor(t){this.id=cg++,this.code=t,this.usedTimes=0}}function dg(n,t,e,i,s,r,a){const o=new sl,l=new ug,h=new Set,u=[],c=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(y){return h.add(y),y===0?"uv":`uv${y}`}function m(y,x,P,N,I){const F=N.fog,G=I.geometry,H=y.isMeshStandardMaterial?N.environment:null,$=(y.isMeshStandardMaterial?e:t).get(y.envMap||H),z=$&&$.mapping===qr?$.image.height:null,Q=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,X=lt!==void 0?lt.length:0;let et=0;G.morphAttributes.position!==void 0&&(et=1),G.morphAttributes.normal!==void 0&&(et=2),G.morphAttributes.color!==void 0&&(et=3);let ft,Ut,Et,V;if(Q){const ee=pn[Q];ft=ee.vertexShader,Ut=ee.fragmentShader}else ft=y.vertexShader,Ut=y.fragmentShader,l.update(y),Et=l.getVertexShaderID(y),V=l.getFragmentShaderID(y);const j=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,Mt=I.isBatchedMesh===!0,kt=!!y.map,oe=!!y.matcap,L=!!$,Zt=!!y.aoMap,Nt=!!y.lightMap,It=!!y.bumpMap,gt=!!y.normalMap,$t=!!y.displacementMap,vt=!!y.emissiveMap,Bt=!!y.metalnessMap,te=!!y.roughnessMap,le=y.anisotropy>0,C=y.clearcoat>0,E=y.dispersion>0,k=y.iridescence>0,K=y.sheen>0,tt=y.transmission>0,Y=le&&!!y.anisotropyMap,Pt=C&&!!y.clearcoatMap,ht=C&&!!y.clearcoatNormalMap,wt=C&&!!y.clearcoatRoughnessMap,Rt=k&&!!y.iridescenceMap,st=k&&!!y.iridescenceThicknessMap,_t=K&&!!y.sheenColorMap,Gt=K&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,pt=!!y.specularColorMap,Vt=!!y.specularIntensityMap,D=tt&&!!y.transmissionMap,rt=tt&&!!y.thicknessMap,ut=!!y.gradientMap,yt=!!y.alphaMap,nt=y.alphaTest>0,J=!!y.alphaHash,Tt=!!y.extensions;let Ht=Wn;y.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ht=n.toneMapping);const he={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:ft,fragmentShader:Ut,defines:y.defines,customVertexShaderID:Et,customFragmentShaderID:V,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Mt,batchingColor:Mt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ji,alphaToCoverage:!!y.alphaToCoverage,map:kt,matcap:oe,envMap:L,envMapMode:L&&$.mapping,envMapCubeUVHeight:z,aoMap:Zt,lightMap:Nt,bumpMap:It,normalMap:gt,displacementMap:f&&$t,emissiveMap:vt,normalMapObjectSpace:gt&&y.normalMapType===Gf,normalMapTangentSpace:gt&&y.normalMapType===zc,metalnessMap:Bt,roughnessMap:te,anisotropy:le,anisotropyMap:Y,clearcoat:C,clearcoatMap:Pt,clearcoatNormalMap:ht,clearcoatRoughnessMap:wt,dispersion:E,iridescence:k,iridescenceMap:Rt,iridescenceThicknessMap:st,sheen:K,sheenColorMap:_t,sheenRoughnessMap:Gt,specularMap:Ct,specularColorMap:pt,specularIntensityMap:Vt,transmission:tt,transmissionMap:D,thicknessMap:rt,gradientMap:ut,opaque:y.transparent===!1&&y.blending===Bi&&y.alphaToCoverage===!1,alphaMap:yt,alphaTest:nt,alphaHash:J,combine:y.combine,mapUv:kt&&_(y.map.channel),aoMapUv:Zt&&_(y.aoMap.channel),lightMapUv:Nt&&_(y.lightMap.channel),bumpMapUv:It&&_(y.bumpMap.channel),normalMapUv:gt&&_(y.normalMap.channel),displacementMapUv:$t&&_(y.displacementMap.channel),emissiveMapUv:vt&&_(y.emissiveMap.channel),metalnessMapUv:Bt&&_(y.metalnessMap.channel),roughnessMapUv:te&&_(y.roughnessMap.channel),anisotropyMapUv:Y&&_(y.anisotropyMap.channel),clearcoatMapUv:Pt&&_(y.clearcoatMap.channel),clearcoatNormalMapUv:ht&&_(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:wt&&_(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Rt&&_(y.iridescenceMap.channel),iridescenceThicknessMapUv:st&&_(y.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&_(y.sheenColorMap.channel),sheenRoughnessMapUv:Gt&&_(y.sheenRoughnessMap.channel),specularMapUv:Ct&&_(y.specularMap.channel),specularColorMapUv:pt&&_(y.specularColorMap.channel),specularIntensityMapUv:Vt&&_(y.specularIntensityMap.channel),transmissionMapUv:D&&_(y.transmissionMap.channel),thicknessMapUv:rt&&_(y.thicknessMap.channel),alphaMapUv:yt&&_(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(gt||le),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!G.attributes.uv&&(kt||yt),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:ct,skinning:I.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:et,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ht,decodeVideoTexture:kt&&y.map.isVideoTexture===!0&&Qt.getTransfer(y.map.colorSpace)===se,decodeVideoTextureEmissive:vt&&y.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(y.emissiveMap.colorSpace)===se,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===nn,flipSided:y.side===Ue,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Tt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&y.extensions.multiDraw===!0||Mt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return he.vertexUv1s=h.has(1),he.vertexUv2s=h.has(2),he.vertexUv3s=h.has(3),h.clear(),he}function p(y){const x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(const P in y.defines)x.push(P),x.push(y.defines[P]);return y.isRawShaderMaterial===!1&&(S(x,y),v(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function S(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapCubeUVHeight),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.morphAttributeCount),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function v(y,x){o.disableAll(),x.supportsVertexTextures&&o.enable(0),x.instancing&&o.enable(1),x.instancingColor&&o.enable(2),x.instancingMorph&&o.enable(3),x.matcap&&o.enable(4),x.envMap&&o.enable(5),x.normalMapObjectSpace&&o.enable(6),x.normalMapTangentSpace&&o.enable(7),x.clearcoat&&o.enable(8),x.iridescence&&o.enable(9),x.alphaTest&&o.enable(10),x.vertexColors&&o.enable(11),x.vertexAlphas&&o.enable(12),x.vertexUv1s&&o.enable(13),x.vertexUv2s&&o.enable(14),x.vertexUv3s&&o.enable(15),x.vertexTangents&&o.enable(16),x.anisotropy&&o.enable(17),x.alphaHash&&o.enable(18),x.batching&&o.enable(19),x.dispersion&&o.enable(20),x.batchingColor&&o.enable(21),x.gradientMap&&o.enable(22),y.push(o.mask),o.disableAll(),x.fog&&o.enable(0),x.useFog&&o.enable(1),x.flatShading&&o.enable(2),x.logarithmicDepthBuffer&&o.enable(3),x.reversedDepthBuffer&&o.enable(4),x.skinning&&o.enable(5),x.morphTargets&&o.enable(6),x.morphNormals&&o.enable(7),x.morphColors&&o.enable(8),x.premultipliedAlpha&&o.enable(9),x.shadowMapEnabled&&o.enable(10),x.doubleSided&&o.enable(11),x.flipSided&&o.enable(12),x.useDepthPacking&&o.enable(13),x.dithering&&o.enable(14),x.transmission&&o.enable(15),x.sheen&&o.enable(16),x.opaque&&o.enable(17),x.pointsUvs&&o.enable(18),x.decodeVideoTexture&&o.enable(19),x.decodeVideoTextureEmissive&&o.enable(20),x.alphaToCoverage&&o.enable(21),y.push(o.mask)}function M(y){const x=g[y.type];let P;if(x){const N=pn[x];P=jc.clone(N.uniforms)}else P=y.uniforms;return P}function b(y,x){let P;for(let N=0,I=u.length;N<I;N++){const F=u[N];if(F.cacheKey===x){P=F,++P.usedTimes;break}}return P===void 0&&(P=new hg(n,x,y,r),u.push(P)),P}function T(y){if(--y.usedTimes===0){const x=u.indexOf(y);u[x]=u[u.length-1],u.pop(),y.destroy()}}function R(y){l.remove(y)}function w(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:b,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:w}}function pg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function mg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Ph(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ih(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(c,f,d,g,_,m){let p=n[t];return p===void 0?(p={id:c.id,object:c,geometry:f,material:d,groupOrder:g,renderOrder:c.renderOrder,z:_,group:m},n[t]=p):(p.id=c.id,p.object=c,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=c.renderOrder,p.z=_,p.group=m),t++,p}function o(c,f,d,g,_,m){const p=a(c,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(c,f,d,g,_,m){const p=a(c,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function h(c,f){e.length>1&&e.sort(c||mg),i.length>1&&i.sort(f||Ph),s.length>1&&s.sort(f||Ph)}function u(){for(let c=t,f=n.length;c<f;c++){const d=n[c];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function _g(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new Ih,n.set(i,[a])):s>=r.length?(a=new Ih,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function gg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Ft};break;case"SpotLight":e={position:new U,direction:new U,color:new Ft,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ft,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ft,groundColor:new Ft};break;case"RectAreaLight":e={color:new Ft,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function vg(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let Mg=0;function xg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function yg(n){const t=new gg,e=vg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new U);const s=new U,r=new re,a=new re;function o(h){let u=0,c=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,S=0,v=0,M=0,b=0,T=0,R=0;h.sort(xg);for(let y=0,x=h.length;y<x;y++){const P=h[y],N=P.color,I=P.intensity,F=P.distance,G=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=N.r*I,c+=N.g*I,f+=N.b*I;else if(P.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(P.sh.coefficients[H],I);R++}else if(P.isDirectionalLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const $=P.shadow,z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.directionalShadow[d]=z,i.directionalShadowMap[d]=G,i.directionalShadowMatrix[d]=P.shadow.matrix,S++}i.directional[d]=H,d++}else if(P.isSpotLight){const H=t.get(P);H.position.setFromMatrixPosition(P.matrixWorld),H.color.copy(N).multiplyScalar(I),H.distance=F,H.coneCos=Math.cos(P.angle),H.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),H.decay=P.decay,i.spot[_]=H;const $=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,$.updateMatrices(P),P.castShadow&&T++),i.spotLightMatrix[_]=$.matrix,P.castShadow){const z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,i.spotShadow[_]=z,i.spotShadowMap[_]=G,M++}_++}else if(P.isRectAreaLight){const H=t.get(P);H.color.copy(N).multiplyScalar(I),H.halfWidth.set(P.width*.5,0,0),H.halfHeight.set(0,P.height*.5,0),i.rectArea[m]=H,m++}else if(P.isPointLight){const H=t.get(P);if(H.color.copy(P.color).multiplyScalar(P.intensity),H.distance=P.distance,H.decay=P.decay,P.castShadow){const $=P.shadow,z=e.get(P);z.shadowIntensity=$.intensity,z.shadowBias=$.bias,z.shadowNormalBias=$.normalBias,z.shadowRadius=$.radius,z.shadowMapSize=$.mapSize,z.shadowCameraNear=$.camera.near,z.shadowCameraFar=$.camera.far,i.pointShadow[g]=z,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=P.shadow.matrix,v++}i.point[g]=H,g++}else if(P.isHemisphereLight){const H=t.get(P);H.skyColor.copy(P.color).multiplyScalar(I),H.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=dt.LTC_FLOAT_1,i.rectAreaLTC2=dt.LTC_FLOAT_2):(i.rectAreaLTC1=dt.LTC_HALF_1,i.rectAreaLTC2=dt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=f;const w=i.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==m||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==v||w.numSpotShadows!==M||w.numSpotMaps!==b||w.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=M+b-T,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=_,w.rectAreaLength=m,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=v,w.numSpotShadows=M,w.numSpotMaps=b,w.numLightProbes=R,i.version=Mg++)}function l(h,u){let c=0,f=0,d=0,g=0,_=0;const m=u.matrixWorldInverse;for(let p=0,S=h.length;p<S;p++){const v=h[p];if(v.isDirectionalLight){const M=i.directional[c];M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),c++}else if(v.isSpotLight){const M=i.spot[d];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(v.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(v.width*.5,0,0),M.halfHeight.set(0,v.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(v.matrixWorld),M.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(v.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Lh(n){const t=new yg(n),e=[],i=[];function s(u){h.camera=u,e.length=0,i.length=0}function r(u){e.push(u)}function a(u){i.push(u)}function o(){t.setup(e)}function l(u){t.setupView(e,u)}const h={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Sg(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Lh(n),t.set(s,[o])):r>=a.length?(o=new Lh(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Ag(n,t,e){let i=new ol;const s=new Xt,r=new Xt,a=new de,o=new Hd({depthPacking:Of}),l=new Vd,h={},u=e.maxTextureSize,c={[qn]:Ue,[Ue]:qn,[nn]:nn},f=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Eg,fragmentShader:bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Fe;g.setAttribute("position",new Ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new De(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Pc;let p=this.type;this.render=function(T,R,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;const y=n.getRenderTarget(),x=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Vn),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const I=p!==Cn&&this.type===Cn,F=p===Cn&&this.type!==Cn;for(let G=0,H=T.length;G<H;G++){const $=T[G],z=$.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);const Q=z.getFrameExtents();if(s.multiply(Q),r.copy(z.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Q.x),s.x=r.x*Q.x,z.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Q.y),s.y=r.y*Q.y,z.mapSize.y=r.y)),z.map===null||I===!0||F===!0){const X=this.type!==Cn?{minFilter:Ke,magFilter:Ke}:{};z.map!==null&&z.map.dispose(),z.map=new Xn(s.x,s.y,X),z.map.texture.name=$.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const lt=z.getViewportCount();for(let X=0;X<lt;X++){const et=z.getViewport(X);a.set(r.x*et.x,r.y*et.y,r.x*et.z,r.y*et.w),N.viewport(a),z.updateMatrices($,X),i=z.getFrustum(),M(R,w,z.camera,$,this.type)}z.isPointLightShadow!==!0&&this.type===Cn&&S(z,w),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,x,P)};function S(T,R){const w=t.update(_);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Xn(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(R,null,w,f,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(R,null,w,d,_,null)}function v(T,R,w,y){let x=null;const P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=w.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=x.uuid,I=R.uuid;let F=h[N];F===void 0&&(F={},h[N]=F);let G=F[I];G===void 0&&(G=x.clone(),F[I]=G,R.addEventListener("dispose",b)),x=G}if(x.visible=R.visible,x.wireframe=R.wireframe,y===Cn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:c[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=n.properties.get(x);N.light=w}return x}function M(T,R,w,y,x){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===Cn)&&(!T.frustumCulled||i.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const I=t.update(T),F=T.material;if(Array.isArray(F)){const G=I.groups;for(let H=0,$=G.length;H<$;H++){const z=G[H],Q=F[z.materialIndex];if(Q&&Q.visible){const lt=v(T,Q,y,x);T.onBeforeShadow(n,T,R,w,I,lt,z),n.renderBufferDirect(w,null,I,lt,T,z),T.onAfterShadow(n,T,R,w,I,lt,z)}}}else if(F.visible){const G=v(T,F,y,x);T.onBeforeShadow(n,T,R,w,I,G,null),n.renderBufferDirect(w,null,I,G,T,null),T.onAfterShadow(n,T,R,w,I,G,null)}}const N=T.children;for(let I=0,F=N.length;I<F;I++)M(N[I],R,w,y,x)}function b(T){T.target.removeEventListener("dispose",b);for(const w in h){const y=h[w],x=T.target.uuid;x in y&&(y[x].dispose(),delete y[x])}}}const Tg={[qa]:Xa,[$a]:Ka,[ja]:Za,[qi]:Ya,[Xa]:qa,[Ka]:$a,[Za]:ja,[Ya]:qi};function wg(n,t){function e(){let D=!1;const rt=new de;let ut=null;const yt=new de(0,0,0,0);return{setMask:function(nt){ut!==nt&&!D&&(n.colorMask(nt,nt,nt,nt),ut=nt)},setLocked:function(nt){D=nt},setClear:function(nt,J,Tt,Ht,he){he===!0&&(nt*=Ht,J*=Ht,Tt*=Ht),rt.set(nt,J,Tt,Ht),yt.equals(rt)===!1&&(n.clearColor(nt,J,Tt,Ht),yt.copy(rt))},reset:function(){D=!1,ut=null,yt.set(-1,0,0,0)}}}function i(){let D=!1,rt=!1,ut=null,yt=null,nt=null;return{setReversed:function(J){if(rt!==J){const Tt=t.get("EXT_clip_control");J?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT),rt=J;const Ht=nt;nt=null,this.setClear(Ht)}},getReversed:function(){return rt},setTest:function(J){J?j(n.DEPTH_TEST):ct(n.DEPTH_TEST)},setMask:function(J){ut!==J&&!D&&(n.depthMask(J),ut=J)},setFunc:function(J){if(rt&&(J=Tg[J]),yt!==J){switch(J){case qa:n.depthFunc(n.NEVER);break;case Xa:n.depthFunc(n.ALWAYS);break;case $a:n.depthFunc(n.LESS);break;case qi:n.depthFunc(n.LEQUAL);break;case ja:n.depthFunc(n.EQUAL);break;case Ya:n.depthFunc(n.GEQUAL);break;case Ka:n.depthFunc(n.GREATER);break;case Za:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}yt=J}},setLocked:function(J){D=J},setClear:function(J){nt!==J&&(rt&&(J=1-J),n.clearDepth(J),nt=J)},reset:function(){D=!1,ut=null,yt=null,nt=null,rt=!1}}}function s(){let D=!1,rt=null,ut=null,yt=null,nt=null,J=null,Tt=null,Ht=null,he=null;return{setTest:function(ee){D||(ee?j(n.STENCIL_TEST):ct(n.STENCIL_TEST))},setMask:function(ee){rt!==ee&&!D&&(n.stencilMask(ee),rt=ee)},setFunc:function(ee,Sn,dn){(ut!==ee||yt!==Sn||nt!==dn)&&(n.stencilFunc(ee,Sn,dn),ut=ee,yt=Sn,nt=dn)},setOp:function(ee,Sn,dn){(J!==ee||Tt!==Sn||Ht!==dn)&&(n.stencilOp(ee,Sn,dn),J=ee,Tt=Sn,Ht=dn)},setLocked:function(ee){D=ee},setClear:function(ee){he!==ee&&(n.clearStencil(ee),he=ee)},reset:function(){D=!1,rt=null,ut=null,yt=null,nt=null,J=null,Tt=null,Ht=null,he=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,h=new WeakMap;let u={},c={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,v=null,M=null,b=null,T=null,R=new Ft(0,0,0),w=0,y=!1,x=null,P=null,N=null,I=null,F=null;const G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,$=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(z)[1]),H=$>=1):z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),H=$>=2);let Q=null,lt={};const X=n.getParameter(n.SCISSOR_BOX),et=n.getParameter(n.VIEWPORT),ft=new de().fromArray(X),Ut=new de().fromArray(et);function Et(D,rt,ut,yt){const nt=new Uint8Array(4),J=n.createTexture();n.bindTexture(D,J),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Tt=0;Tt<ut;Tt++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(rt,0,n.RGBA,1,1,yt,0,n.RGBA,n.UNSIGNED_BYTE,nt):n.texImage2D(rt+Tt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,nt);return J}const V={};V[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(qi),It(!1),gt(Pl),j(n.CULL_FACE),Zt(Vn);function j(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function ct(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function At(D,rt){return c[D]!==rt?(n.bindFramebuffer(D,rt),c[D]=rt,D===n.DRAW_FRAMEBUFFER&&(c[n.FRAMEBUFFER]=rt),D===n.FRAMEBUFFER&&(c[n.DRAW_FRAMEBUFFER]=rt),!0):!1}function Mt(D,rt){let ut=d,yt=!1;if(D){ut=f.get(rt),ut===void 0&&(ut=[],f.set(rt,ut));const nt=D.textures;if(ut.length!==nt.length||ut[0]!==n.COLOR_ATTACHMENT0){for(let J=0,Tt=nt.length;J<Tt;J++)ut[J]=n.COLOR_ATTACHMENT0+J;ut.length=nt.length,yt=!0}}else ut[0]!==n.BACK&&(ut[0]=n.BACK,yt=!0);yt&&n.drawBuffers(ut)}function kt(D){return g!==D?(n.useProgram(D),g=D,!0):!1}const oe={[oi]:n.FUNC_ADD,[hf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};oe[uf]=n.MIN,oe[ff]=n.MAX;const L={[df]:n.ZERO,[pf]:n.ONE,[mf]:n.SRC_COLOR,[Va]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[Mf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[_f]:n.ONE_MINUS_SRC_COLOR,[Wa]:n.ONE_MINUS_SRC_ALPHA,[xf]:n.ONE_MINUS_DST_COLOR,[vf]:n.ONE_MINUS_DST_ALPHA,[Sf]:n.CONSTANT_COLOR,[Ef]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Af]:n.ONE_MINUS_CONSTANT_ALPHA};function Zt(D,rt,ut,yt,nt,J,Tt,Ht,he,ee){if(D===Vn){_===!0&&(ct(n.BLEND),_=!1);return}if(_===!1&&(j(n.BLEND),_=!0),D!==lf){if(D!==m||ee!==y){if((p!==oi||M!==oi)&&(n.blendEquation(n.FUNC_ADD),p=oi,M=oi),ee)switch(D){case Bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFunc(n.ONE,n.ONE);break;case Il:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ll:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ha:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Il:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ll:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}S=null,v=null,b=null,T=null,R.set(0,0,0),w=0,m=D,y=ee}return}nt=nt||rt,J=J||ut,Tt=Tt||yt,(rt!==p||nt!==M)&&(n.blendEquationSeparate(oe[rt],oe[nt]),p=rt,M=nt),(ut!==S||yt!==v||J!==b||Tt!==T)&&(n.blendFuncSeparate(L[ut],L[yt],L[J],L[Tt]),S=ut,v=yt,b=J,T=Tt),(Ht.equals(R)===!1||he!==w)&&(n.blendColor(Ht.r,Ht.g,Ht.b,he),R.copy(Ht),w=he),m=D,y=!1}function Nt(D,rt){D.side===nn?ct(n.CULL_FACE):j(n.CULL_FACE);let ut=D.side===Ue;rt&&(ut=!ut),It(ut),D.blending===Bi&&D.transparent===!1?Zt(Vn):Zt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);const yt=D.stencilWrite;o.setTest(yt),yt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):ct(n.SAMPLE_ALPHA_TO_COVERAGE)}function It(D){x!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),x=D)}function gt(D){D!==af?(j(n.CULL_FACE),D!==P&&(D===Pl?n.cullFace(n.BACK):D===of?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ct(n.CULL_FACE),P=D}function $t(D){D!==N&&(H&&n.lineWidth(D),N=D)}function vt(D,rt,ut){D?(j(n.POLYGON_OFFSET_FILL),(I!==rt||F!==ut)&&(n.polygonOffset(rt,ut),I=rt,F=ut)):ct(n.POLYGON_OFFSET_FILL)}function Bt(D){D?j(n.SCISSOR_TEST):ct(n.SCISSOR_TEST)}function te(D){D===void 0&&(D=n.TEXTURE0+G-1),Q!==D&&(n.activeTexture(D),Q=D)}function le(D,rt,ut){ut===void 0&&(Q===null?ut=n.TEXTURE0+G-1:ut=Q);let yt=lt[ut];yt===void 0&&(yt={type:void 0,texture:void 0},lt[ut]=yt),(yt.type!==D||yt.texture!==rt)&&(Q!==ut&&(n.activeTexture(ut),Q=ut),n.bindTexture(D,rt||V[D]),yt.type=D,yt.texture=rt)}function C(){const D=lt[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function K(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function tt(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ht(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function wt(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(D){ft.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),ft.copy(D))}function Gt(D){Ut.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),Ut.copy(D))}function Ct(D,rt){let ut=h.get(rt);ut===void 0&&(ut=new WeakMap,h.set(rt,ut));let yt=ut.get(D);yt===void 0&&(yt=n.getUniformBlockIndex(rt,D.name),ut.set(D,yt))}function pt(D,rt){const yt=h.get(rt).get(D);l.get(rt)!==yt&&(n.uniformBlockBinding(rt,yt,D.__bindingPointIndex),l.set(rt,yt))}function Vt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,lt={},c={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,S=null,v=null,M=null,b=null,T=null,R=new Ft(0,0,0),w=0,y=!1,x=null,P=null,N=null,I=null,F=null,ft.set(0,0,n.canvas.width,n.canvas.height),Ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:ct,bindFramebuffer:At,drawBuffers:Mt,useProgram:kt,setBlending:Zt,setMaterial:Nt,setFlipSided:It,setCullFace:gt,setLineWidth:$t,setPolygonOffset:vt,setScissorTest:Bt,activeTexture:te,bindTexture:le,unbindTexture:C,compressedTexImage2D:E,compressedTexImage3D:k,texImage2D:Rt,texImage3D:st,updateUBOMapping:Ct,uniformBlockBinding:pt,texStorage2D:ht,texStorage3D:wt,texSubImage2D:K,texSubImage3D:tt,compressedTexSubImage2D:Y,compressedTexSubImage3D:Pt,scissor:_t,viewport:Gt,reset:Vt}}function Rg(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Xt,u=new WeakMap;let c;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,E){return d?new OffscreenCanvas(C,E):zs("canvas")}function _(C,E,k){let K=1;const tt=le(C);if((tt.width>k||tt.height>k)&&(K=k/Math.max(tt.width,tt.height)),K<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Y=Math.floor(K*tt.width),Pt=Math.floor(K*tt.height);c===void 0&&(c=g(Y,Pt));const ht=E?g(Y,Pt):c;return ht.width=Y,ht.height=Pt,ht.getContext("2d").drawImage(C,0,0,Y,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+Y+"x"+Pt+")."),ht}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function m(C){return C.generateMipmaps}function p(C){n.generateMipmap(C)}function S(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,E,k,K,tt=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Y=E;if(E===n.RED&&(k===n.FLOAT&&(Y=n.R32F),k===n.HALF_FLOAT&&(Y=n.R16F),k===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.R8UI),k===n.UNSIGNED_SHORT&&(Y=n.R16UI),k===n.UNSIGNED_INT&&(Y=n.R32UI),k===n.BYTE&&(Y=n.R8I),k===n.SHORT&&(Y=n.R16I),k===n.INT&&(Y=n.R32I)),E===n.RG&&(k===n.FLOAT&&(Y=n.RG32F),k===n.HALF_FLOAT&&(Y=n.RG16F),k===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RG8UI),k===n.UNSIGNED_SHORT&&(Y=n.RG16UI),k===n.UNSIGNED_INT&&(Y=n.RG32UI),k===n.BYTE&&(Y=n.RG8I),k===n.SHORT&&(Y=n.RG16I),k===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),k===n.UNSIGNED_INT&&(Y=n.RGB32UI),k===n.BYTE&&(Y=n.RGB8I),k===n.SHORT&&(Y=n.RGB16I),k===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),k===n.UNSIGNED_INT&&(Y=n.RGBA32UI),k===n.BYTE&&(Y=n.RGBA8I),k===n.SHORT&&(Y=n.RGBA16I),k===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(k===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){const Pt=tt?Dr:Qt.getTransfer(K);k===n.FLOAT&&(Y=n.RGBA32F),k===n.HALF_FLOAT&&(Y=n.RGBA16F),k===n.UNSIGNED_BYTE&&(Y=Pt===se?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function M(C,E){let k;return C?E===null||E===fi||E===Fs?k=n.DEPTH24_STENCIL8:E===_n?k=n.DEPTH32F_STENCIL8:E===Us&&(k=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===fi||E===Fs?k=n.DEPTH_COMPONENT24:E===_n?k=n.DEPTH_COMPONENT32F:E===Us&&(k=n.DEPTH_COMPONENT16),k}function b(C,E){return m(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ke&&C.minFilter!==mn?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function T(C){const E=C.target;E.removeEventListener("dispose",T),w(E),E.isVideoTexture&&u.delete(E)}function R(C){const E=C.target;E.removeEventListener("dispose",R),x(E)}function w(C){const E=i.get(C);if(E.__webglInit===void 0)return;const k=C.source,K=f.get(k);if(K){const tt=K[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&y(C),Object.keys(K).length===0&&f.delete(k)}i.remove(C)}function y(C){const E=i.get(C);n.deleteTexture(E.__webglTexture);const k=C.source,K=f.get(k);delete K[E.__cacheKey],a.memory.textures--}function x(C){const E=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(E.__webglFramebuffer[K]))for(let tt=0;tt<E.__webglFramebuffer[K].length;tt++)n.deleteFramebuffer(E.__webglFramebuffer[K][tt]);else n.deleteFramebuffer(E.__webglFramebuffer[K]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[K])}else{if(Array.isArray(E.__webglFramebuffer))for(let K=0;K<E.__webglFramebuffer.length;K++)n.deleteFramebuffer(E.__webglFramebuffer[K]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let K=0;K<E.__webglColorRenderbuffer.length;K++)E.__webglColorRenderbuffer[K]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[K]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const k=C.textures;for(let K=0,tt=k.length;K<tt;K++){const Y=i.get(k[K]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(k[K])}i.remove(C)}let P=0;function N(){P=0}function I(){const C=P;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),P+=1,C}function F(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function G(C,E){const k=i.get(C);if(C.isVideoTexture&&Bt(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&k.__version!==C.version){const K=C.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(k,C,E);return}}else C.isExternalTexture&&(k.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+E)}function H(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){V(k,C,E);return}e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+E)}function $(C,E){const k=i.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&k.__version!==C.version){V(k,C,E);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+E)}function z(C,E){const k=i.get(C);if(C.version>0&&k.__version!==C.version){j(k,C,E);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+E)}const Q={[Nr]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[to]:n.MIRRORED_REPEAT},lt={[Ke]:n.NEAREST,[Uf]:n.NEAREST_MIPMAP_NEAREST,[Js]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[na]:n.LINEAR_MIPMAP_NEAREST,[ci]:n.LINEAR_MIPMAP_LINEAR},X={[Bf]:n.NEVER,[qf]:n.ALWAYS,[zf]:n.LESS,[kc]:n.LEQUAL,[kf]:n.EQUAL,[Wf]:n.GEQUAL,[Hf]:n.GREATER,[Vf]:n.NOTEQUAL};function et(C,E){if(E.type===_n&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===mn||E.magFilter===na||E.magFilter===Js||E.magFilter===ci||E.minFilter===mn||E.minFilter===na||E.minFilter===Js||E.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,Q[E.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,lt[E.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,lt[E.minFilter]),E.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ke||E.minFilter!==Js&&E.minFilter!==ci||E.type===_n&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const k=t.get("EXT_texture_filter_anisotropic");n.texParameterf(C,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function ft(C,E){let k=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",T));const K=E.source;let tt=f.get(K);tt===void 0&&(tt={},f.set(K,tt));const Y=F(E);if(Y!==C.__cacheKey){tt[Y]===void 0&&(tt[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[Y].usedTimes++;const Pt=tt[C.__cacheKey];Pt!==void 0&&(tt[C.__cacheKey].usedTimes--,Pt.usedTimes===0&&y(E)),C.__cacheKey=Y,C.__webglTexture=tt[Y].texture}return k}function Ut(C,E,k){return Math.floor(Math.floor(C/k)/E)}function Et(C,E,k,K){const Y=C.updateRanges;if(Y.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,k,K,E.data);else{Y.sort((st,_t)=>st.start-_t.start);let Pt=0;for(let st=1;st<Y.length;st++){const _t=Y[Pt],Gt=Y[st],Ct=_t.start+_t.count,pt=Ut(Gt.start,E.width,4),Vt=Ut(_t.start,E.width,4);Gt.start<=Ct+1&&pt===Vt&&Ut(Gt.start+Gt.count-1,E.width,4)===pt?_t.count=Math.max(_t.count,Gt.start+Gt.count-_t.start):(++Pt,Y[Pt]=Gt)}Y.length=Pt+1;const ht=n.getParameter(n.UNPACK_ROW_LENGTH),wt=n.getParameter(n.UNPACK_SKIP_PIXELS),Rt=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let st=0,_t=Y.length;st<_t;st++){const Gt=Y[st],Ct=Math.floor(Gt.start/4),pt=Math.ceil(Gt.count/4),Vt=Ct%E.width,D=Math.floor(Ct/E.width),rt=pt,ut=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Vt),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),e.texSubImage2D(n.TEXTURE_2D,0,Vt,D,rt,ut,k,K,E.data)}C.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ht),n.pixelStorei(n.UNPACK_SKIP_PIXELS,wt),n.pixelStorei(n.UNPACK_SKIP_ROWS,Rt)}}function V(C,E,k){let K=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(K=n.TEXTURE_3D);const tt=ft(C,E),Y=E.source;e.bindTexture(K,C.__webglTexture,n.TEXTURE0+k);const Pt=i.get(Y);if(Y.version!==Pt.__version||tt===!0){e.activeTexture(n.TEXTURE0+k);const ht=Qt.getPrimaries(Qt.workingColorSpace),wt=E.colorSpace===zn?null:Qt.getPrimaries(E.colorSpace),Rt=E.colorSpace===zn||ht===wt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let st=_(E.image,!1,s.maxTextureSize);st=te(E,st);const _t=r.convert(E.format,E.colorSpace),Gt=r.convert(E.type);let Ct=v(E.internalFormat,_t,Gt,E.colorSpace,E.isVideoTexture);et(K,E);let pt;const Vt=E.mipmaps,D=E.isVideoTexture!==!0,rt=Pt.__version===void 0||tt===!0,ut=Y.dataReady,yt=b(E,st);if(E.isDepthTexture)Ct=M(E.format===Gs,E.type),rt&&(D?e.texStorage2D(n.TEXTURE_2D,1,Ct,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,Ct,st.width,st.height,0,_t,Gt,null));else if(E.isDataTexture)if(Vt.length>0){D&&rt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,Vt[0].width,Vt[0].height);for(let nt=0,J=Vt.length;nt<J;nt++)pt=Vt[nt],D?ut&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,Gt,pt.data):e.texImage2D(n.TEXTURE_2D,nt,Ct,pt.width,pt.height,0,_t,Gt,pt.data);E.generateMipmaps=!1}else D?(rt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,st.width,st.height),ut&&Et(E,st,_t,Gt)):e.texImage2D(n.TEXTURE_2D,0,Ct,st.width,st.height,0,_t,Gt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ct,Vt[0].width,Vt[0].height,st.depth);for(let nt=0,J=Vt.length;nt<J;nt++)if(pt=Vt[nt],E.format!==un)if(_t!==null)if(D){if(ut)if(E.layerUpdates.size>0){const Tt=lh(pt.width,pt.height,E.format,E.type);for(const Ht of E.layerUpdates){const he=pt.data.subarray(Ht*Tt/pt.data.BYTES_PER_ELEMENT,(Ht+1)*Tt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,Ht,pt.width,pt.height,1,_t,he)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,_t,pt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,nt,Ct,pt.width,pt.height,st.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,nt,0,0,0,pt.width,pt.height,st.depth,_t,Gt,pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,nt,Ct,pt.width,pt.height,st.depth,0,_t,Gt,pt.data)}else{D&&rt&&e.texStorage2D(n.TEXTURE_2D,yt,Ct,Vt[0].width,Vt[0].height);for(let nt=0,J=Vt.length;nt<J;nt++)pt=Vt[nt],E.format!==un?_t!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,pt.data):e.compressedTexImage2D(n.TEXTURE_2D,nt,Ct,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ut&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,pt.width,pt.height,_t,Gt,pt.data):e.texImage2D(n.TEXTURE_2D,nt,Ct,pt.width,pt.height,0,_t,Gt,pt.data)}else if(E.isDataArrayTexture)if(D){if(rt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,yt,Ct,st.width,st.height,st.depth),ut)if(E.layerUpdates.size>0){const nt=lh(st.width,st.height,E.format,E.type);for(const J of E.layerUpdates){const Tt=st.data.subarray(J*nt/st.data.BYTES_PER_ELEMENT,(J+1)*nt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,st.width,st.height,1,_t,Gt,Tt)}E.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Gt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ct,st.width,st.height,st.depth,0,_t,Gt,st.data);else if(E.isData3DTexture)D?(rt&&e.texStorage3D(n.TEXTURE_3D,yt,Ct,st.width,st.height,st.depth),ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Gt,st.data)):e.texImage3D(n.TEXTURE_3D,0,Ct,st.width,st.height,st.depth,0,_t,Gt,st.data);else if(E.isFramebufferTexture){if(rt)if(D)e.texStorage2D(n.TEXTURE_2D,yt,Ct,st.width,st.height);else{let nt=st.width,J=st.height;for(let Tt=0;Tt<yt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,Ct,nt,J,0,_t,Gt,null),nt>>=1,J>>=1}}else if(Vt.length>0){if(D&&rt){const nt=le(Vt[0]);e.texStorage2D(n.TEXTURE_2D,yt,Ct,nt.width,nt.height)}for(let nt=0,J=Vt.length;nt<J;nt++)pt=Vt[nt],D?ut&&e.texSubImage2D(n.TEXTURE_2D,nt,0,0,_t,Gt,pt):e.texImage2D(n.TEXTURE_2D,nt,Ct,_t,Gt,pt);E.generateMipmaps=!1}else if(D){if(rt){const nt=le(st);e.texStorage2D(n.TEXTURE_2D,yt,Ct,nt.width,nt.height)}ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,Gt,st)}else e.texImage2D(n.TEXTURE_2D,0,Ct,_t,Gt,st);m(E)&&p(K),Pt.__version=Y.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function j(C,E,k){if(E.image.length!==6)return;const K=ft(C,E),tt=E.source;e.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+k);const Y=i.get(tt);if(tt.version!==Y.__version||K===!0){e.activeTexture(n.TEXTURE0+k);const Pt=Qt.getPrimaries(Qt.workingColorSpace),ht=E.colorSpace===zn?null:Qt.getPrimaries(E.colorSpace),wt=E.colorSpace===zn||Pt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const Rt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let J=0;J<6;J++)!Rt&&!st?_t[J]=_(E.image[J],!0,s.maxCubemapSize):_t[J]=st?E.image[J].image:E.image[J],_t[J]=te(E,_t[J]);const Gt=_t[0],Ct=r.convert(E.format,E.colorSpace),pt=r.convert(E.type),Vt=v(E.internalFormat,Ct,pt,E.colorSpace),D=E.isVideoTexture!==!0,rt=Y.__version===void 0||K===!0,ut=tt.dataReady;let yt=b(E,Gt);et(n.TEXTURE_CUBE_MAP,E);let nt;if(Rt){D&&rt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Vt,Gt.width,Gt.height);for(let J=0;J<6;J++){nt=_t[J].mipmaps;for(let Tt=0;Tt<nt.length;Tt++){const Ht=nt[Tt];E.format!==un?Ct!==null?D?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Ht.width,Ht.height,Ct,Ht.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,Vt,Ht.width,Ht.height,0,Ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,0,0,Ht.width,Ht.height,Ct,pt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt,Vt,Ht.width,Ht.height,0,Ct,pt,Ht.data)}}}else{if(nt=E.mipmaps,D&&rt){nt.length>0&&yt++;const J=le(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,yt,Vt,J.width,J.height)}for(let J=0;J<6;J++)if(st){D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,_t[J].width,_t[J].height,Ct,pt,_t[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,_t[J].width,_t[J].height,0,Ct,pt,_t[J].data);for(let Tt=0;Tt<nt.length;Tt++){const he=nt[Tt].image[J].image;D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,he.width,he.height,Ct,pt,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,Vt,he.width,he.height,0,Ct,pt,he.data)}}else{D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ct,pt,_t[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Vt,Ct,pt,_t[J]);for(let Tt=0;Tt<nt.length;Tt++){const Ht=nt[Tt];D?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,0,0,Ct,pt,Ht.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Tt+1,Vt,Ct,pt,Ht.image[J])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),Y.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function ct(C,E,k,K,tt,Y){const Pt=r.convert(k.format,k.colorSpace),ht=r.convert(k.type),wt=v(k.internalFormat,Pt,ht,k.colorSpace),Rt=i.get(E),st=i.get(k);if(st.__renderTarget=E,!Rt.__hasExternalTextures){const _t=Math.max(1,E.width>>Y),Gt=Math.max(1,E.height>>Y);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,Y,wt,_t,Gt,E.depth,0,Pt,ht,null):e.texImage2D(tt,Y,wt,_t,Gt,0,Pt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,C),vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,tt,st.__webglTexture,0,$t(E)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,tt,st.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function At(C,E,k){if(n.bindRenderbuffer(n.RENDERBUFFER,C),E.depthBuffer){const K=E.depthTexture,tt=K&&K.isDepthTexture?K.type:null,Y=M(E.stencilBuffer,tt),Pt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=$t(E);vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Y,E.width,E.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,C)}else{const K=E.textures;for(let tt=0;tt<K.length;tt++){const Y=K[tt],Pt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),wt=v(Y.internalFormat,Pt,ht,Y.colorSpace),Rt=$t(E);k&&vt(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Rt,wt,E.width,E.height):vt(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Rt,wt,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,wt,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Mt(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(E.depthTexture);K.__renderTarget=E,(!K.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);const tt=K.__webglTexture,Y=$t(E);if(E.depthTexture.format===Os)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Gs)vt(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function kt(C){const E=i.get(C),k=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const K=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),K){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,K.removeEventListener("dispose",tt)};K.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=K}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");const K=C.texture.mipmaps;K&&K.length>0?Mt(E.__webglFramebuffer[0],C):Mt(E.__webglFramebuffer,C)}else if(k){E.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[K]),E.__webglDepthbuffer[K]===void 0)E.__webglDepthbuffer[K]=n.createRenderbuffer(),At(E.__webglDepthbuffer[K],C,!1);else{const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Y)}}else{const K=C.texture.mipmaps;if(K&&K.length>0?e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),At(E.__webglDepthbuffer,C,!1);else{const tt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,Y)}}e.bindFramebuffer(n.FRAMEBUFFER,null)}function oe(C,E,k){const K=i.get(C);E!==void 0&&ct(K.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&kt(C)}function L(C){const E=C.texture,k=i.get(C),K=i.get(E);C.addEventListener("dispose",R);const tt=C.textures,Y=C.isWebGLCubeRenderTarget===!0,Pt=tt.length>1;if(Pt||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=E.version,a.memory.textures++),Y){k.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer[ht]=[];for(let wt=0;wt<E.mipmaps.length;wt++)k.__webglFramebuffer[ht][wt]=n.createFramebuffer()}else k.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){k.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)k.__webglFramebuffer[ht]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let ht=0,wt=tt.length;ht<wt;ht++){const Rt=i.get(tt[ht]);Rt.__webglTexture===void 0&&(Rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&vt(C)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let ht=0;ht<tt.length;ht++){const wt=tt[ht];k.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[ht]);const Rt=r.convert(wt.format,wt.colorSpace),st=r.convert(wt.type),_t=v(wt.internalFormat,Rt,st,wt.colorSpace,C.isXRRenderTarget===!0),Gt=$t(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,_t,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,k.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),At(k.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),et(n.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)ct(k.__webglFramebuffer[ht][wt],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,wt);else ct(k.__webglFramebuffer[ht],C,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(E)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ht=0,wt=tt.length;ht<wt;ht++){const Rt=tt[ht],st=i.get(Rt);let _t=n.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(_t=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(_t,st.__webglTexture),et(_t,Rt),ct(k.__webglFramebuffer,C,Rt,n.COLOR_ATTACHMENT0+ht,_t,0),m(Rt)&&p(_t)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(ht=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,K.__webglTexture),et(ht,E),E.mipmaps&&E.mipmaps.length>0)for(let wt=0;wt<E.mipmaps.length;wt++)ct(k.__webglFramebuffer[wt],C,E,n.COLOR_ATTACHMENT0,ht,wt);else ct(k.__webglFramebuffer,C,E,n.COLOR_ATTACHMENT0,ht,0);m(E)&&p(ht),e.unbindTexture()}C.depthBuffer&&kt(C)}function Zt(C){const E=C.textures;for(let k=0,K=E.length;k<K;k++){const tt=E[k];if(m(tt)){const Y=S(C),Pt=i.get(tt).__webglTexture;e.bindTexture(Y,Pt),p(Y),e.unbindTexture()}}}const Nt=[],It=[];function gt(C){if(C.samples>0){if(vt(C)===!1){const E=C.textures,k=C.width,K=C.height;let tt=n.COLOR_BUFFER_BIT;const Y=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(C),ht=E.length>1;if(ht)for(let Rt=0;Rt<E.length;Rt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);const wt=C.texture.mipmaps;wt&&wt.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Rt=0;Rt<E.length;Rt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const st=i.get(E[Rt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,k,K,0,0,k,K,tt,n.NEAREST),l===!0&&(Nt.length=0,It.length=0,Nt.push(n.COLOR_ATTACHMENT0+Rt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Nt.push(Y),It.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,It)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let Rt=0;Rt<E.length;Rt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Rt]);const st=i.get(E[Rt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Rt,n.TEXTURE_2D,st,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&l){const E=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function $t(C){return Math.min(s.maxSamples,C.samples)}function vt(C){const E=i.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Bt(C){const E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function te(C,E){const k=C.colorSpace,K=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||k!==ji&&k!==zn&&(Qt.getTransfer(k)===se?(K!==un||tt!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),E}function le(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=I,this.resetTextureUnits=N,this.setTexture2D=G,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=z,this.rebindTextures=oe,this.setupRenderTarget=L,this.updateRenderTargetMipmap=Zt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=vt}function Cg(n,t){function e(i,s=zn){let r;const a=Qt.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nc)return n.BYTE;if(i===Dc)return n.SHORT;if(i===Us)return n.UNSIGNED_SHORT;if(i===Yo)return n.INT;if(i===fi)return n.UNSIGNED_INT;if(i===_n)return n.FLOAT;if(i===Zi)return n.HALF_FLOAT;if(i===Oc)return n.ALPHA;if(i===Gc)return n.RGB;if(i===un)return n.RGBA;if(i===Os)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===Jo)return n.RED;if(i===Qo)return n.RED_INTEGER;if(i===Bc)return n.RG;if(i===tl)return n.RG_INTEGER;if(i===el)return n.RGBA_INTEGER;if(i===Tr||i===wr||i===Rr||i===Cr)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Tr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Tr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===eo||i===no||i===io||i===so)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===no)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===io)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ro||i===ao||i===oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ro||i===ao)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===lo||i===ho||i===co||i===uo||i===fo||i===po||i===mo||i===_o||i===go||i===vo||i===Mo||i===xo||i===yo||i===So)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===fo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_o)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===vo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===xo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===yo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===So)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Eo||i===bo||i===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Eo)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===To||i===wo||i===Ro||i===Co)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===To)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Co)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}const Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`;class Lg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){const i=new Jc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new rn({vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new De(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ng extends Ji{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Lg,p={},S=e.getContextAttributes();let v=null,M=null;const b=[],T=[],R=new Xt;let w=null;const y=new je;y.viewport=new de;const x=new je;x.viewport=new de;const P=[y,x],N=new Qd;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let j=b[V];return j===void 0&&(j=new Ea,b[V]=j),j.getTargetRaySpace()},this.getControllerGrip=function(V){let j=b[V];return j===void 0&&(j=new Ea,b[V]=j),j.getGripSpace()},this.getHand=function(V){let j=b[V];return j===void 0&&(j=new Ea,b[V]=j),j.getHandSpace()};function G(V){const j=T.indexOf(V.inputSource);if(j===-1)return;const ct=b[j];ct!==void 0&&(ct.update(V.inputSource,V.frame,h||a),ct.dispatchEvent({type:V.type,data:V.inputSource}))}function H(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",$);for(let V=0;V<b.length;V++){const j=T[V];j!==null&&(T[V]=null,b[V].disconnect(j))}I=null,F=null,m.reset();for(const V in p)delete p[V];t.setRenderTarget(v),d=null,f=null,c=null,s=null,M=null,Et.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return c===null&&_&&(c=new XRWebGLBinding(s,e)),c},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",H),s.addEventListener("inputsourceschange",$),S.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ct=null,At=null,Mt=null;S.depth&&(Mt=S.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=S.stencil?Gs:Os,At=S.stencil?Fs:fi);const kt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:r};c=this.getBinding(),f=c.createProjectionLayer(kt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Xn(f.textureWidth,f.textureHeight,{format:un,type:Mn,depthTexture:new Zc(f.textureWidth,f.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:S.stencil,colorSpace:t.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const ct={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Xn(d.framebufferWidth,d.framebufferHeight,{format:un,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Et.setContext(s),Et.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function $(V){for(let j=0;j<V.removed.length;j++){const ct=V.removed[j],At=T.indexOf(ct);At>=0&&(T[At]=null,b[At].disconnect(ct))}for(let j=0;j<V.added.length;j++){const ct=V.added[j];let At=T.indexOf(ct);if(At===-1){for(let kt=0;kt<b.length;kt++)if(kt>=T.length){T.push(ct),At=kt;break}else if(T[kt]===null){T[kt]=ct,At=kt;break}if(At===-1)break}const Mt=b[At];Mt&&Mt.connect(ct)}}const z=new U,Q=new U;function lt(V,j,ct){z.setFromMatrixPosition(j.matrixWorld),Q.setFromMatrixPosition(ct.matrixWorld);const At=z.distanceTo(Q),Mt=j.projectionMatrix.elements,kt=ct.projectionMatrix.elements,oe=Mt[14]/(Mt[10]-1),L=Mt[14]/(Mt[10]+1),Zt=(Mt[9]+1)/Mt[5],Nt=(Mt[9]-1)/Mt[5],It=(Mt[8]-1)/Mt[0],gt=(kt[8]+1)/kt[0],$t=oe*It,vt=oe*gt,Bt=At/(-It+gt),te=Bt*-It;if(j.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(te),V.translateZ(Bt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),Mt[10]===-1)V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const le=oe+Bt,C=L+Bt,E=$t-te,k=vt+(At-te),K=Zt*L/C*le,tt=Nt*L/C*le;V.projectionMatrix.makePerspective(E,k,K,tt,le,C),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function X(V,j){j===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(j.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let j=V.near,ct=V.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),N.near=x.near=y.near=j,N.far=x.far=y.far=ct,(I!==N.near||F!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),I=N.near,F=N.far),N.layers.mask=V.layers.mask|6,y.layers.mask=N.layers.mask&3,x.layers.mask=N.layers.mask&5;const At=V.parent,Mt=N.cameras;X(N,At);for(let kt=0;kt<Mt.length;kt++)X(Mt[kt],At);Mt.length===2?lt(N,y,x):N.projectionMatrix.copy(y.projectionMatrix),et(V,N,At)};function et(V,j,ct){ct===null?V.matrix.copy(j.matrixWorld):(V.matrix.copy(ct.matrixWorld),V.matrix.invert(),V.matrix.multiply(j.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(j.projectionMatrix),V.projectionMatrixInverse.copy(j.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(V){l=V,f!==null&&(f.fixedFoveation=V),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(V){return p[V]};let ft=null;function Ut(V,j){if(u=j.getViewerPose(h||a),g=j,u!==null){const ct=u.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let At=!1;ct.length!==N.cameras.length&&(N.cameras.length=0,At=!0);for(let L=0;L<ct.length;L++){const Zt=ct[L];let Nt=null;if(d!==null)Nt=d.getViewport(Zt);else{const gt=c.getViewSubImage(f,Zt);Nt=gt.viewport,L===0&&(t.setRenderTargetTextures(M,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(M))}let It=P[L];It===void 0&&(It=new je,It.layers.enable(L),It.viewport=new de,P[L]=It),It.matrix.fromArray(Zt.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Zt.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),L===0&&(N.matrix.copy(It.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),At===!0&&N.cameras.push(It)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){c=i.getBinding();const L=c.getDepthInformation(ct[0]);L&&L.isValid&&L.texture&&m.init(L,s.renderState)}if(Mt&&Mt.includes("camera-access")&&_){t.state.unbindTexture(),c=i.getBinding();for(let L=0;L<ct.length;L++){const Zt=ct[L].camera;if(Zt){let Nt=p[Zt];Nt||(Nt=new Jc,p[Zt]=Nt);const It=c.getCameraImage(Zt);Nt.sourceTexture=It}}}}for(let ct=0;ct<b.length;ct++){const At=T[ct],Mt=b[ct];At!==null&&Mt!==void 0&&Mt.update(At,j,h||a)}ft&&ft(V,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const Et=new tu;Et.setAnimationLoop(Ut),this.setAnimationLoop=function(V){ft=V},this.dispose=function(){}}}const ni=new xn,Dg=new re;function Ug(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,$c(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,S,v,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),c(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,S,v):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ue&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ue&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const S=t.get(p),v=S.envMap,M=S.envMapRotation;v&&(m.envMap.value=v,ni.copy(M),ni.x*=-1,ni.y*=-1,ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),m.envMapRotation.value.setFromMatrix4(Dg.makeRotationFromEuler(ni)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,S,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*S,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function c(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,S){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ue&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=S.texture,m.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const S=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(S.matrixWorld),m.nearDistance.value=S.shadow.camera.near,m.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Fg(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,v){const M=v.program;i.uniformBlockBinding(S,M)}function h(S,v){let M=s[S.id];M===void 0&&(g(S),M=u(S),s[S.id]=M,S.addEventListener("dispose",m));const b=v.program;i.updateUBOMapping(S,b);const T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function u(S){const v=c();S.__bindingPointIndex=v;const M=n.createBuffer(),b=S.__size,T=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,b,T),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,M),M}function c(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const v=s[S.id],M=S.uniforms,b=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let T=0,R=M.length;T<R;T++){const w=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,x=w.length;y<x;y++){const P=w[y];if(d(P,T,y,b)===!0){const N=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let G=0;G<I.length;G++){const H=I[G],$=_(H);typeof H=="number"||typeof H=="boolean"?(P.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,N+F,P.__data)):H.isMatrix3?(P.__data[0]=H.elements[0],P.__data[1]=H.elements[1],P.__data[2]=H.elements[2],P.__data[3]=0,P.__data[4]=H.elements[3],P.__data[5]=H.elements[4],P.__data[6]=H.elements[5],P.__data[7]=0,P.__data[8]=H.elements[6],P.__data[9]=H.elements[7],P.__data[10]=H.elements[8],P.__data[11]=0):(H.toArray(P.__data,F),F+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(S,v,M,b){const T=S.value,R=v+"_"+M;if(b[R]===void 0)return typeof T=="number"||typeof T=="boolean"?b[R]=T:b[R]=T.clone(),!0;{const w=b[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return b[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(S){const v=S.uniforms;let M=0;const b=16;for(let R=0,w=v.length;R<w;R++){const y=Array.isArray(v[R])?v[R]:[v[R]];for(let x=0,P=y.length;x<P;x++){const N=y[x],I=Array.isArray(N.value)?N.value:[N.value];for(let F=0,G=I.length;F<G;F++){const H=I[F],$=_(H),z=M%b,Q=z%$.boundary,lt=z+Q;M+=Q,lt!==0&&b-lt<$.storage&&(M+=b-lt),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=$.storage}}}const T=M%b;return T>0&&(M+=b-T),S.__size=M,S.__cache={},this}function _(S){const v={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(v.boundary=4,v.storage=4):S.isVector2?(v.boundary=8,v.storage=8):S.isVector3||S.isColor?(v.boundary=16,v.storage=12):S.isVector4?(v.boundary=16,v.storage=16):S.isMatrix3?(v.boundary=48,v.storage=48):S.isMatrix4?(v.boundary=64,v.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),v}function m(S){const v=S.target;v.removeEventListener("dispose",m);const M=a.indexOf(v.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const S in s)n.deleteBuffer(s[S]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}class Og{constructor(t={}){const{canvas:e=hd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const S=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const M=this;let b=!1;this._outputColorSpace=$e;let T=0,R=0,w=null,y=-1,x=null;const P=new de,N=new de;let I=null;const F=new Ft(0);let G=0,H=e.width,$=e.height,z=1,Q=null,lt=null;const X=new de(0,0,H,$),et=new de(0,0,H,$);let ft=!1;const Ut=new ol;let Et=!1,V=!1;const j=new re,ct=new U,At=new de,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function oe(){return w===null?z:1}let L=i;function Zt(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$o}`),e.addEventListener("webglcontextlost",ut,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),L===null){const O="webgl2";if(L=Zt(O,A),L===null)throw Zt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Nt,It,gt,$t,vt,Bt,te,le,C,E,k,K,tt,Y,Pt,ht,wt,Rt,st,_t,Gt,Ct,pt,Vt;function D(){Nt=new $m(L),Nt.init(),Ct=new Cg(L,Nt),It=new zm(L,Nt,t,Ct),gt=new wg(L,Nt),It.reversedDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),$t=new Km(L),vt=new pg,Bt=new Rg(L,Nt,gt,vt,It,Ct,$t),te=new Hm(M),le=new Xm(M),C=new np(L),pt=new Gm(L,C),E=new jm(L,C,$t,pt),k=new Jm(L,E,C,$t),st=new Zm(L,It,Bt),ht=new km(vt),K=new dg(M,te,le,Nt,It,pt,ht),tt=new Ug(M,vt),Y=new _g,Pt=new Sg(Nt),Rt=new Om(M,te,le,gt,k,d,l),wt=new Ag(M,k,It),Vt=new Fg(L,$t,It,gt),_t=new Bm(L,Nt,$t),Gt=new Ym(L,Nt,$t),$t.programs=K.programs,M.capabilities=It,M.extensions=Nt,M.properties=vt,M.renderLists=Y,M.shadowMap=wt,M.state=gt,M.info=$t}D();const rt=new Ng(M,L);this.xr=rt,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(A){A!==void 0&&(z=A,this.setSize(H,$,!1))},this.getSize=function(A){return A.set(H,$)},this.setSize=function(A,O,W=!0){if(rt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=A,$=O,e.width=Math.floor(A*z),e.height=Math.floor(O*z),W===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(H*z,$*z).floor()},this.setDrawingBufferSize=function(A,O,W){H=A,$=O,z=W,e.width=Math.floor(A*W),e.height=Math.floor(O*W),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(X)},this.setViewport=function(A,O,W,q){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,O,W,q),gt.viewport(P.copy(X).multiplyScalar(z).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,O,W,q){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,O,W,q),gt.scissor(N.copy(et).multiplyScalar(z).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(A){gt.setScissorTest(ft=A)},this.setOpaqueSort=function(A){Q=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor(...arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha(...arguments)},this.clear=function(A=!0,O=!0,W=!0){let q=0;if(A){let B=!1;if(w!==null){const it=w.texture.format;B=it===el||it===tl||it===Qo}if(B){const it=w.texture.type,mt=it===Mn||it===fi||it===Us||it===Fs||it===Ko||it===Zo,bt=Rt.getClearColor(),xt=Rt.getClearAlpha(),Ot=bt.r,zt=bt.g,Lt=bt.b;mt?(g[0]=Ot,g[1]=zt,g[2]=Lt,g[3]=xt,L.clearBufferuiv(L.COLOR,0,g)):(_[0]=Ot,_[1]=zt,_[2]=Lt,_[3]=xt,L.clearBufferiv(L.COLOR,0,_))}else q|=L.COLOR_BUFFER_BIT}O&&(q|=L.DEPTH_BUFFER_BIT),W&&(q|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ut,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),Rt.dispose(),Y.dispose(),Pt.dispose(),vt.dispose(),te.dispose(),le.dispose(),k.dispose(),pt.dispose(),Vt.dispose(),K.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",dn),rt.removeEventListener("sessionend",bl),Yn.stop()};function ut(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=$t.autoReset,O=wt.enabled,W=wt.autoUpdate,q=wt.needsUpdate,B=wt.type;D(),$t.autoReset=A,wt.enabled=O,wt.autoUpdate=W,wt.needsUpdate=q,wt.type=B}function nt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){const O=A.target;O.removeEventListener("dispose",J),Tt(O)}function Tt(A){Ht(A),vt.remove(A)}function Ht(A){const O=vt.get(A).programs;O!==void 0&&(O.forEach(function(W){K.releaseProgram(W)}),A.isShaderMaterial&&K.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,W,q,B,it){O===null&&(O=Mt);const mt=B.isMesh&&B.matrixWorld.determinant()<0,bt=Qu(A,O,W,q,B);gt.setMaterial(q,mt);let xt=W.index,Ot=1;if(q.wireframe===!0){if(xt=E.getWireframeAttribute(W),xt===void 0)return;Ot=2}const zt=W.drawRange,Lt=W.attributes.position;let jt=zt.start*Ot,ie=(zt.start+zt.count)*Ot;it!==null&&(jt=Math.max(jt,it.start*Ot),ie=Math.min(ie,(it.start+it.count)*Ot)),xt!==null?(jt=Math.max(jt,0),ie=Math.min(ie,xt.count)):Lt!=null&&(jt=Math.max(jt,0),ie=Math.min(ie,Lt.count));const ge=ie-jt;if(ge<0||ge===1/0)return;pt.setup(B,q,bt,W,xt);let ce,ae=_t;if(xt!==null&&(ce=C.get(xt),ae=Gt,ae.setIndex(ce)),B.isMesh)q.wireframe===!0?(gt.setLineWidth(q.wireframeLinewidth*oe()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(B.isLine){let Dt=q.linewidth;Dt===void 0&&(Dt=1),gt.setLineWidth(Dt*oe()),B.isLineSegments?ae.setMode(L.LINES):B.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else B.isPoints?ae.setMode(L.POINTS):B.isSprite&&ae.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ks("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Dt=B._multiDrawStarts,pe=B._multiDrawCounts,Jt=B._multiDrawCount,Ve=xt?C.get(xt).bytesPerElement:1,mi=vt.get(q).currentProgram.getUniforms();for(let We=0;We<Jt;We++)mi.setValue(L,"_gl_DrawID",We),ae.render(Dt[We]/Ve,pe[We])}else if(B.isInstancedMesh)ae.renderInstances(jt,ge,B.count);else if(W.isInstancedBufferGeometry){const Dt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,pe=Math.min(W.instanceCount,Dt);ae.renderInstances(jt,ge,pe)}else ae.render(jt,ge)};function he(A,O,W){A.transparent===!0&&A.side===nn&&A.forceSinglePass===!1?(A.side=Ue,A.needsUpdate=!0,Zs(A,O,W),A.side=qn,A.needsUpdate=!0,Zs(A,O,W),A.side=nn):Zs(A,O,W)}this.compile=function(A,O,W=null){W===null&&(W=A),p=Pt.get(W),p.init(O),v.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==W&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const it=B.material;if(it)if(Array.isArray(it))for(let mt=0;mt<it.length;mt++){const bt=it[mt];he(bt,W,B),q.add(bt)}else he(it,W,B),q.add(it)}),p=v.pop(),q},this.compileAsync=function(A,O,W=null){const q=this.compile(A,O,W);return new Promise(B=>{function it(){if(q.forEach(function(mt){vt.get(mt).currentProgram.isReady()&&q.delete(mt)}),q.size===0){B(A);return}setTimeout(it,10)}Nt.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let ee=null;function Sn(A){ee&&ee(A)}function dn(){Yn.stop()}function bl(){Yn.start()}const Yn=new tu;Yn.setAnimationLoop(Sn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(A){ee=A,rt.setAnimationLoop(A),A===null?Yn.stop():Yn.start()},rt.addEventListener("sessionstart",dn),rt.addEventListener("sessionend",bl),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(O),O=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,O,w),p=Pt.get(A,v.length),p.init(O),v.push(p),j.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ut.setFromProjectionMatrix(j,gn,O.reversedDepth),V=this.localClippingEnabled,Et=ht.init(this.clippingPlanes,V),m=Y.get(A,S.length),m.init(),S.push(m),rt.enabled===!0&&rt.isPresenting===!0){const it=M.xr.getDepthSensingMesh();it!==null&&ta(it,O,-1/0,M.sortObjects)}ta(A,O,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(Q,lt),kt=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,kt&&Rt.addToRenderList(m,A),this.info.render.frame++,Et===!0&&ht.beginShadows();const W=p.state.shadowsArray;wt.render(W,A,O),Et===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){const it=O.cameras;if(B.length>0)for(let mt=0,bt=it.length;mt<bt;mt++){const xt=it[mt];Tl(q,B,A,xt)}kt&&Rt.render(A);for(let mt=0,bt=it.length;mt<bt;mt++){const xt=it[mt];Al(m,A,xt,xt.viewport)}}else B.length>0&&Tl(q,B,A,O),kt&&Rt.render(A),Al(m,A,O);w!==null&&R===0&&(Bt.updateMultisampleRenderTarget(w),Bt.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(M,A,O),pt.resetDefaultState(),y=-1,x=null,v.pop(),v.length>0?(p=v[v.length-1],Et===!0&&ht.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?m=S[S.length-1]:m=null};function ta(A,O,W,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ut.intersectsSprite(A)){q&&At.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);const mt=k.update(A),bt=A.material;bt.visible&&m.push(A,mt,bt,W,At.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ut.intersectsObject(A))){const mt=k.update(A),bt=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),At.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),At.copy(mt.boundingSphere.center)),At.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(bt)){const xt=mt.groups;for(let Ot=0,zt=xt.length;Ot<zt;Ot++){const Lt=xt[Ot],jt=bt[Lt.materialIndex];jt&&jt.visible&&m.push(A,mt,jt,W,At.z,Lt)}}else bt.visible&&m.push(A,mt,bt,W,At.z,null)}}const it=A.children;for(let mt=0,bt=it.length;mt<bt;mt++)ta(it[mt],O,W,q)}function Al(A,O,W,q){const B=A.opaque,it=A.transmissive,mt=A.transparent;p.setupLightsView(W),Et===!0&&ht.setGlobalState(M.clippingPlanes,W),q&&gt.viewport(P.copy(q)),B.length>0&&Ks(B,O,W),it.length>0&&Ks(it,O,W),mt.length>0&&Ks(mt,O,W),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Tl(A,O,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Xn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?Zi:Mn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));const it=p.state.transmissionRenderTarget[q.id],mt=q.viewport||P;it.setSize(mt.z*M.transmissionResolutionScale,mt.w*M.transmissionResolutionScale);const bt=M.getRenderTarget(),xt=M.getActiveCubeFace(),Ot=M.getActiveMipmapLevel();M.setRenderTarget(it),M.getClearColor(F),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),kt&&Rt.render(W);const zt=M.toneMapping;M.toneMapping=Wn;const Lt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),Et===!0&&ht.setGlobalState(M.clippingPlanes,q),Ks(A,W,q),Bt.updateMultisampleRenderTarget(it),Bt.updateRenderTargetMipmap(it),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let jt=!1;for(let ie=0,ge=O.length;ie<ge;ie++){const ce=O[ie],ae=ce.object,Dt=ce.geometry,pe=ce.material,Jt=ce.group;if(pe.side===nn&&ae.layers.test(q.layers)){const Ve=pe.side;pe.side=Ue,pe.needsUpdate=!0,wl(ae,W,q,Dt,pe,Jt),pe.side=Ve,pe.needsUpdate=!0,jt=!0}}jt===!0&&(Bt.updateMultisampleRenderTarget(it),Bt.updateRenderTargetMipmap(it))}M.setRenderTarget(bt,xt,Ot),M.setClearColor(F,G),Lt!==void 0&&(q.viewport=Lt),M.toneMapping=zt}function Ks(A,O,W){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,it=A.length;B<it;B++){const mt=A[B],bt=mt.object,xt=mt.geometry,Ot=mt.group;let zt=mt.material;zt.allowOverride===!0&&q!==null&&(zt=q),bt.layers.test(W.layers)&&wl(bt,O,W,xt,zt,Ot)}}function wl(A,O,W,q,B,it){A.onBeforeRender(M,O,W,q,B,it),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(M,O,W,q,A,it),B.transparent===!0&&B.side===nn&&B.forceSinglePass===!1?(B.side=Ue,B.needsUpdate=!0,M.renderBufferDirect(W,O,q,B,A,it),B.side=qn,B.needsUpdate=!0,M.renderBufferDirect(W,O,q,B,A,it),B.side=nn):M.renderBufferDirect(W,O,q,B,A,it),A.onAfterRender(M,O,W,q,B,it)}function Zs(A,O,W){O.isScene!==!0&&(O=Mt);const q=vt.get(A),B=p.state.lights,it=p.state.shadowsArray,mt=B.state.version,bt=K.getParameters(A,B.state,it,O,W),xt=K.getProgramCacheKey(bt);let Ot=q.programs;q.environment=A.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(A.isMeshStandardMaterial?le:te).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,Ot===void 0&&(A.addEventListener("dispose",J),Ot=new Map,q.programs=Ot);let zt=Ot.get(xt);if(zt!==void 0){if(q.currentProgram===zt&&q.lightsStateVersion===mt)return Cl(A,bt),zt}else bt.uniforms=K.getUniforms(A),A.onBeforeCompile(bt,M),zt=K.acquireProgram(bt,xt),Ot.set(xt,zt),q.uniforms=bt.uniforms;const Lt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=ht.uniform),Cl(A,bt),q.needsLights=ef(A),q.lightsStateVersion=mt,q.needsLights&&(Lt.ambientLightColor.value=B.state.ambient,Lt.lightProbe.value=B.state.probe,Lt.directionalLights.value=B.state.directional,Lt.directionalLightShadows.value=B.state.directionalShadow,Lt.spotLights.value=B.state.spot,Lt.spotLightShadows.value=B.state.spotShadow,Lt.rectAreaLights.value=B.state.rectArea,Lt.ltc_1.value=B.state.rectAreaLTC1,Lt.ltc_2.value=B.state.rectAreaLTC2,Lt.pointLights.value=B.state.point,Lt.pointLightShadows.value=B.state.pointShadow,Lt.hemisphereLights.value=B.state.hemi,Lt.directionalShadowMap.value=B.state.directionalShadowMap,Lt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Lt.spotShadowMap.value=B.state.spotShadowMap,Lt.spotLightMatrix.value=B.state.spotLightMatrix,Lt.spotLightMap.value=B.state.spotLightMap,Lt.pointShadowMap.value=B.state.pointShadowMap,Lt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=zt,q.uniformsList=null,zt}function Rl(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Pr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Cl(A,O){const W=vt.get(A);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function Qu(A,O,W,q,B){O.isScene!==!0&&(O=Mt),Bt.resetTextureUnits();const it=O.fog,mt=q.isMeshStandardMaterial?O.environment:null,bt=w===null?M.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:ji,xt=(q.isMeshStandardMaterial?le:te).get(q.envMap||mt),Ot=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,zt=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!W.morphAttributes.position,jt=!!W.morphAttributes.normal,ie=!!W.morphAttributes.color;let ge=Wn;q.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ge=M.toneMapping);const ce=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ae=ce!==void 0?ce.length:0,Dt=vt.get(q),pe=p.state.lights;if(Et===!0&&(V===!0||A!==x)){const Ie=A===x&&q.id===y;ht.setState(q,A,Ie)}let Jt=!1;q.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==pe.state.version||Dt.outputColorSpace!==bt||B.isBatchedMesh&&Dt.batching===!1||!B.isBatchedMesh&&Dt.batching===!0||B.isBatchedMesh&&Dt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Dt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Dt.instancing===!1||!B.isInstancedMesh&&Dt.instancing===!0||B.isSkinnedMesh&&Dt.skinning===!1||!B.isSkinnedMesh&&Dt.skinning===!0||B.isInstancedMesh&&Dt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Dt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Dt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Dt.instancingMorph===!1&&B.morphTexture!==null||Dt.envMap!==xt||q.fog===!0&&Dt.fog!==it||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ht.numPlanes||Dt.numIntersection!==ht.numIntersection)||Dt.vertexAlphas!==Ot||Dt.vertexTangents!==zt||Dt.morphTargets!==Lt||Dt.morphNormals!==jt||Dt.morphColors!==ie||Dt.toneMapping!==ge||Dt.morphTargetsCount!==ae)&&(Jt=!0):(Jt=!0,Dt.__version=q.version);let Ve=Dt.currentProgram;Jt===!0&&(Ve=Zs(q,O,B));let mi=!1,We=!1,os=!1;const me=Ve.getUniforms(),Je=Dt.uniforms;if(gt.useProgram(Ve.program)&&(mi=!0,We=!0,os=!0),q.id!==y&&(y=q.id,We=!0),mi||x!==A){gt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),me.setValue(L,"projectionMatrix",A.projectionMatrix),me.setValue(L,"viewMatrix",A.matrixWorldInverse);const Oe=me.map.cameraPosition;Oe!==void 0&&Oe.setValue(L,ct.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&me.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,We=!0,os=!0)}if(B.isSkinnedMesh){me.setOptional(L,B,"bindMatrix"),me.setOptional(L,B,"bindMatrixInverse");const Ie=B.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),me.setValue(L,"boneTexture",Ie.boneTexture,Bt))}B.isBatchedMesh&&(me.setOptional(L,B,"batchingTexture"),me.setValue(L,"batchingTexture",B._matricesTexture,Bt),me.setOptional(L,B,"batchingIdTexture"),me.setValue(L,"batchingIdTexture",B._indirectTexture,Bt),me.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&me.setValue(L,"batchingColorTexture",B._colorsTexture,Bt));const Qe=W.morphAttributes;if((Qe.position!==void 0||Qe.normal!==void 0||Qe.color!==void 0)&&st.update(B,W,Ve),(We||Dt.receiveShadow!==B.receiveShadow)&&(Dt.receiveShadow=B.receiveShadow,me.setValue(L,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Je.envMap.value=xt,Je.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(Je.envMapIntensity.value=O.environmentIntensity),We&&(me.setValue(L,"toneMappingExposure",M.toneMappingExposure),Dt.needsLights&&tf(Je,os),it&&q.fog===!0&&tt.refreshFogUniforms(Je,it),tt.refreshMaterialUniforms(Je,q,z,$,p.state.transmissionRenderTarget[A.id]),Pr.upload(L,Rl(Dt),Je,Bt)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pr.upload(L,Rl(Dt),Je,Bt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(L,"center",B.center),me.setValue(L,"modelViewMatrix",B.modelViewMatrix),me.setValue(L,"normalMatrix",B.normalMatrix),me.setValue(L,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Ie=q.uniformsGroups;for(let Oe=0,ea=Ie.length;Oe<ea;Oe++){const Kn=Ie[Oe];Vt.update(Kn,Ve),Vt.bind(Kn,Ve)}}return Ve}function tf(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ef(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,O,W){const q=vt.get(A);q.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),vt.get(A.texture).__webglTexture=O,vt.get(A.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,O){const W=vt.get(A);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0};const nf=L.createFramebuffer();this.setRenderTarget=function(A,O=0,W=0){w=A,T=O,R=W;let q=!0,B=null,it=!1,mt=!1;if(A){const xt=vt.get(A);if(xt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(L.FRAMEBUFFER,null),q=!1;else if(xt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(xt.__hasExternalTextures)Bt.rebindTextures(A,vt.get(A.texture).__webglTexture,vt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Lt=A.depthTexture;if(xt.__boundDepthTexture!==Lt){if(Lt!==null&&vt.has(Lt)&&(A.width!==Lt.image.width||A.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}const Ot=A.texture;(Ot.isData3DTexture||Ot.isDataArrayTexture||Ot.isCompressedArrayTexture)&&(mt=!0);const zt=vt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(zt[O])?B=zt[O][W]:B=zt[O],it=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?B=vt.get(A).__webglMultisampledFramebuffer:Array.isArray(zt)?B=zt[W]:B=zt,P.copy(A.viewport),N.copy(A.scissor),I=A.scissorTest}else P.copy(X).multiplyScalar(z).floor(),N.copy(et).multiplyScalar(z).floor(),I=ft;if(W!==0&&(B=nf),gt.bindFramebuffer(L.FRAMEBUFFER,B)&&q&&gt.drawBuffers(A,B),gt.viewport(P),gt.scissor(N),gt.setScissorTest(I),it){const xt=vt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,xt.__webglTexture,W)}else if(mt){const xt=O;for(let Ot=0;Ot<A.textures.length;Ot++){const zt=vt.get(A.textures[Ot]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ot,zt.__webglTexture,W,xt)}}else if(A!==null&&W!==0){const xt=vt.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,xt.__webglTexture,W)}y=-1},this.readRenderTargetPixels=function(A,O,W,q,B,it,mt,bt=0){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt){gt.bindFramebuffer(L.FRAMEBUFFER,xt);try{const Ot=A.textures[bt],zt=Ot.format,Lt=Ot.type;if(!It.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&W>=0&&W<=A.height-B&&(A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(O,W,q,B,Ct.convert(zt),Ct.convert(Lt),it))}finally{const Ot=w!==null?vt.get(w).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,Ot)}}},this.readRenderTargetPixelsAsync=async function(A,O,W,q,B,it,mt,bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=vt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(xt=xt[mt]),xt)if(O>=0&&O<=A.width-q&&W>=0&&W<=A.height-B){gt.bindFramebuffer(L.FRAMEBUFFER,xt);const Ot=A.textures[bt],zt=Ot.format,Lt=Ot.type;if(!It.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const jt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.bufferData(L.PIXEL_PACK_BUFFER,it.byteLength,L.STREAM_READ),A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+bt),L.readPixels(O,W,q,B,Ct.convert(zt),Ct.convert(Lt),0);const ie=w!==null?vt.get(w).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,ie);const ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await cd(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,jt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,it),L.deleteBuffer(jt),L.deleteSync(ge),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,O=null,W=0){const q=Math.pow(2,-W),B=Math.floor(A.image.width*q),it=Math.floor(A.image.height*q),mt=O!==null?O.x:0,bt=O!==null?O.y:0;Bt.setTexture2D(A,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,mt,bt,B,it),gt.unbindTexture()};const sf=L.createFramebuffer(),rf=L.createFramebuffer();this.copyTextureToTexture=function(A,O,W=null,q=null,B=0,it=null){it===null&&(B!==0?(ks("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),it=B,B=0):it=0);let mt,bt,xt,Ot,zt,Lt,jt,ie,ge;const ce=A.isCompressedTexture?A.mipmaps[it]:A.image;if(W!==null)mt=W.max.x-W.min.x,bt=W.max.y-W.min.y,xt=W.isBox3?W.max.z-W.min.z:1,Ot=W.min.x,zt=W.min.y,Lt=W.isBox3?W.min.z:0;else{const Qe=Math.pow(2,-B);mt=Math.floor(ce.width*Qe),bt=Math.floor(ce.height*Qe),A.isDataArrayTexture?xt=ce.depth:A.isData3DTexture?xt=Math.floor(ce.depth*Qe):xt=1,Ot=0,zt=0,Lt=0}q!==null?(jt=q.x,ie=q.y,ge=q.z):(jt=0,ie=0,ge=0);const ae=Ct.convert(O.format),Dt=Ct.convert(O.type);let pe;O.isData3DTexture?(Bt.setTexture3D(O,0),pe=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Bt.setTexture2DArray(O,0),pe=L.TEXTURE_2D_ARRAY):(Bt.setTexture2D(O,0),pe=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const Jt=L.getParameter(L.UNPACK_ROW_LENGTH),Ve=L.getParameter(L.UNPACK_IMAGE_HEIGHT),mi=L.getParameter(L.UNPACK_SKIP_PIXELS),We=L.getParameter(L.UNPACK_SKIP_ROWS),os=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ce.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ce.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ot),L.pixelStorei(L.UNPACK_SKIP_ROWS,zt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Lt);const me=A.isDataArrayTexture||A.isData3DTexture,Je=O.isDataArrayTexture||O.isData3DTexture;if(A.isDepthTexture){const Qe=vt.get(A),Ie=vt.get(O),Oe=vt.get(Qe.__renderTarget),ea=vt.get(Ie.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,Oe.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ea.__webglFramebuffer);for(let Kn=0;Kn<xt;Kn++)me&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(A).__webglTexture,B,Lt+Kn),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,vt.get(O).__webglTexture,it,ge+Kn)),L.blitFramebuffer(Ot,zt,mt,bt,jt,ie,mt,bt,L.DEPTH_BUFFER_BIT,L.NEAREST);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(B!==0||A.isRenderTargetTexture||vt.has(A)){const Qe=vt.get(A),Ie=vt.get(O);gt.bindFramebuffer(L.READ_FRAMEBUFFER,sf),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,rf);for(let Oe=0;Oe<xt;Oe++)me?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Qe.__webglTexture,B,Lt+Oe):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Qe.__webglTexture,B),Je?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ie.__webglTexture,it,ge+Oe):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ie.__webglTexture,it),B!==0?L.blitFramebuffer(Ot,zt,mt,bt,jt,ie,mt,bt,L.COLOR_BUFFER_BIT,L.NEAREST):Je?L.copyTexSubImage3D(pe,it,jt,ie,ge+Oe,Ot,zt,mt,bt):L.copyTexSubImage2D(pe,it,jt,ie,Ot,zt,mt,bt);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Je?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(pe,it,jt,ie,ge,mt,bt,xt,ae,Dt,ce.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(pe,it,jt,ie,ge,mt,bt,xt,ae,ce.data):L.texSubImage3D(pe,it,jt,ie,ge,mt,bt,xt,ae,Dt,ce):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,it,jt,ie,mt,bt,ae,Dt,ce.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,it,jt,ie,ce.width,ce.height,ae,ce.data):L.texSubImage2D(L.TEXTURE_2D,it,jt,ie,mt,bt,ae,Dt,ce);L.pixelStorei(L.UNPACK_ROW_LENGTH,Jt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ve),L.pixelStorei(L.UNPACK_SKIP_PIXELS,mi),L.pixelStorei(L.UNPACK_SKIP_ROWS,We),L.pixelStorei(L.UNPACK_SKIP_IMAGES,os),it===0&&O.generateMipmaps&&L.generateMipmap(pe),gt.unbindTexture()},this.initRenderTarget=function(A){vt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),gt.unbindTexture()},this.resetState=function(){T=0,R=0,w=null,gt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}}const ru={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};const au=([n,t,e])=>{const i=document.createElementNS("http://www.w3.org/2000/svg",n);return Object.keys(t).forEach(s=>{i.setAttribute(s,String(t[s]))}),e?.length&&e.forEach(s=>{const r=au(s);i.appendChild(r)}),i},Hs=(n,t={})=>{const i={...ru,...t};return au(["svg",i,n])};const Gg=n=>Array.from(n.attributes).reduce((t,e)=>(t[e.name]=e.value,t),{}),Bg=n=>typeof n=="string"?n:!n||!n.class?"":n.class&&typeof n.class=="string"?n.class.split(" "):n.class&&Array.isArray(n.class)?n.class:"",zg=n=>n.flatMap(Bg).map(e=>e.trim()).filter(Boolean).filter((e,i,s)=>s.indexOf(e)===i).join(" "),kg=n=>n.replace(/(\w)(\w*)(_|-|\s*)/g,(t,e,i)=>e.toUpperCase()+i.toLowerCase()),Nh=(n,{nameAttr:t,icons:e,attrs:i})=>{const s=n.getAttribute(t);if(s==null)return;const r=kg(s),a=e[r];if(!a)return console.warn(`${n.outerHTML} icon name was not found in the provided icons object.`);const o=Gg(n),l={...ru,"data-lucide":s,...i,...o},h=zg(["lucide",`lucide-${s}`,o,i]);h&&Object.assign(l,{class:h});const u=Hs(a,l);return n.parentNode?.replaceChild(u,n)};const Uo=[["path",{d:"M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"}],["path",{d:"M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"}],["path",{d:"M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"}],["path",{d:"M10 6h4"}],["path",{d:"M10 10h4"}],["path",{d:"M10 14h4"}],["path",{d:"M10 18h4"}]];const Hg=[["path",{d:"M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z"}],["circle",{cx:"12",cy:"13",r:"3"}]];const Vg=[["path",{d:"m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"}],["path",{d:"M7 14h.01"}],["path",{d:"M17 14h.01"}],["rect",{width:"18",height:"8",x:"3",y:"10",rx:"2"}],["path",{d:"M5 18v2"}],["path",{d:"M19 18v2"}]];const Wg=[["path",{d:"m6 9 6 6 6-6"}]];const qg=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"}],["path",{d:"M12 17h.01"}]];const Xg=[["path",{d:"M12 6v6h4"}],["circle",{cx:"12",cy:"12",r:"10"}]];const ou=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M16 14v6"}],["path",{d:"M8 14v6"}],["path",{d:"M12 16v6"}]];const lu=[["path",{d:"M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"}],["path",{d:"M8 15h.01"}],["path",{d:"M8 19h.01"}],["path",{d:"M12 17h.01"}],["path",{d:"M12 21h.01"}],["path",{d:"M16 15h.01"}],["path",{d:"M16 19h.01"}]];const hu=[["path",{d:"M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z"}]];const $g=[["path",{d:"M12 5a3 3 0 1 1 3 3m-3-3a3 3 0 1 0-3 3m3-3v1M9 8a3 3 0 1 0 3 3M9 8h1m5 0a3 3 0 1 1-3 3m3-3h-1m-2 3v-1"}],["circle",{cx:"12",cy:"8",r:"2"}],["path",{d:"M12 10v12"}],["path",{d:"M12 22c4.2 0 7-1.667 7-5-4.2 0-7 1.667-7 5Z"}],["path",{d:"M12 22c-4.2 0-7-1.667-7-5 4.2 0 7 1.667 7 5Z"}]];const jg=[["circle",{cx:"12",cy:"12",r:"3"}],["path",{d:"M3 7V5a2 2 0 0 1 2-2h2"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2"}]];const Yg=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];const Kg=[["path",{d:"M10 18v-7"}],["path",{d:"M11.12 2.198a2 2 0 0 1 1.76.006l7.866 3.847c.476.233.31.949-.22.949H3.474c-.53 0-.695-.716-.22-.949z"}],["path",{d:"M14 18v-7"}],["path",{d:"M18 18v-7"}],["path",{d:"M3 22h18"}],["path",{d:"M6 18v-7"}]];const Zg=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"}]];const Jg=[["path",{d:"M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"}],["path",{d:"M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"}]];const Qg=[["line",{x1:"2",x2:"5",y1:"12",y2:"12"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22"}],["circle",{cx:"12",cy:"12",r:"7"}],["circle",{cx:"12",cy:"12",r:"3"}]];const cu=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"}],["circle",{cx:"12",cy:"10",r:"3"}]];const t1=[["path",{d:"M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"}],["path",{d:"M15 5.764v15"}],["path",{d:"M9 3.236v15"}]];const e1=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3"}]];const n1=[["path",{d:"M5 12h14"}]];const i1=[["path",{d:"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"}]];const s1=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];const uu=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];const r1=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];const a1=[["path",{d:"M16.466 7.5C15.643 4.237 13.952 2 12 2 9.239 2 7 6.477 7 12s2.239 10 5 10c.342 0 .677-.069 1-.2"}],["path",{d:"m15.194 13.707 3.814 1.86-1.86 3.814"}],["path",{d:"M19 15.57c-1.804.885-4.274 1.43-7 1.43-5.523 0-10-2.239-10-5s4.477-5 10-5c4.838 0 8.873 1.718 9.8 4"}]];const o1=[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"}],["path",{d:"m14.5 12.5 2-2"}],["path",{d:"m11.5 9.5 2-2"}],["path",{d:"m8.5 6.5 2-2"}],["path",{d:"m17.5 15.5 2-2"}]];const l1=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];const h1=[["path",{d:"m10 20-1.25-2.5L6 18"}],["path",{d:"M10 4 8.75 6.5 6 6"}],["path",{d:"m14 20 1.25-2.5L18 18"}],["path",{d:"m14 4 1.25 2.5L18 6"}],["path",{d:"m17 21-3-6h-4"}],["path",{d:"m17 3-3 6 1.5 3"}],["path",{d:"M2 12h6.5L10 9"}],["path",{d:"m20 10-1.5 2 1.5 2"}],["path",{d:"M22 12h-6.5L14 15"}],["path",{d:"m4 10 1.5 2L4 14"}],["path",{d:"m7 21 3-6-1.5-3"}],["path",{d:"m7 3 3 6h4"}]];const fu=[["circle",{cx:"12",cy:"12",r:"4"}],["path",{d:"M12 2v2"}],["path",{d:"M12 20v2"}],["path",{d:"m4.93 4.93 1.41 1.41"}],["path",{d:"m17.66 17.66 1.41 1.41"}],["path",{d:"M2 12h2"}],["path",{d:"M20 12h2"}],["path",{d:"m6.34 17.66-1.41 1.41"}],["path",{d:"m19.07 4.93-1.41 1.41"}]];const c1=[["path",{d:"M8 3.1V7a4 4 0 0 0 8 0V3.1"}],["path",{d:"m9 15-1-1"}],["path",{d:"m15 15 1-1"}],["path",{d:"M9 19c-2.8 0-5-2.2-5-5v-4a8 8 0 0 1 16 0v4c0 2.8-2.2 5-5 5Z"}],["path",{d:"m8 19-2 3"}],["path",{d:"m16 19 2 3"}]];const u1=[["path",{d:"M8 19a4 4 0 0 1-2.24-7.32A3.5 3.5 0 0 1 9 6.03V6a3 3 0 1 1 6 0v.04a3.5 3.5 0 0 1 3.24 5.65A4 4 0 0 1 16 19Z"}],["path",{d:"M12 19v3"}]];const f1=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z"}],["path",{d:"M12 22v-3"}]];const d1=[["path",{d:"M10 10v.2A3 3 0 0 1 8.9 16H5a3 3 0 0 1-1-5.8V10a3 3 0 0 1 6 0Z"}],["path",{d:"M7 16v6"}],["path",{d:"M13 19v3"}],["path",{d:"M12 19h8.3a1 1 0 0 0 .7-1.7L18 14h.3a1 1 0 0 0 .7-1.7L16 9h.2a1 1 0 0 0 .8-1.7L13 3l-1.4 1.5"}]];const p1=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"}]];const m1=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"}]];const _1=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];const g1=({icons:n={},nameAttr:t="data-lucide",attrs:e={},root:i=document}={})=>{if(!Object.values(n).length)throw new Error(`Please provide an icons object.
If you want to use all the icons you can import it like:
 \`import { createIcons, icons } from 'lucide';
lucide.createIcons({icons});\``);if(typeof i>"u")throw new Error("`createIcons()` only works in a browser environment.");const s=i.querySelectorAll(`[${t}]`);if(Array.from(s).forEach(r=>Nh(r,{nameAttr:t,icons:n,attrs:e})),t==="data-lucide"){const r=i.querySelectorAll("[icon-name]");r.length>0&&(console.warn("[Lucide] Some icons were found with the now deprecated icon-name attribute. These will still be replaced for backwards compatibility, but will no longer be supported in v1.0 and you should switch to data-lucide"),Array.from(r).forEach(a=>Nh(a,{nameAttr:"icon-name",icons:n,attrs:e})))}};function v1(n){return n&&n.__esModule&&Object.prototype.hasOwnProperty.call(n,"default")?n.default:n}var Na={exports:{}},Dh;function M1(){return Dh||(Dh=1,(function(n,t){(function(){var e=Math.PI,i=Math.sin,s=Math.cos,r=Math.tan,a=Math.asin,o=Math.atan2,l=Math.acos,h=e/180,u=1e3*60*60*24,c=2440588,f=2451545;function d(X){return X.valueOf()/u-.5+c}function g(X){return new Date((X+.5-c)*u)}function _(X){return d(X)-f}var m=h*23.4397;function p(X,et){return o(i(X)*s(m)-r(et)*i(m),s(X))}function S(X,et){return a(i(et)*s(m)+s(et)*i(m)*i(X))}function v(X,et,ft){return o(i(X),s(X)*i(et)-r(ft)*s(et))}function M(X,et,ft){return a(i(et)*i(ft)+s(et)*s(ft)*s(X))}function b(X,et){return h*(280.16+360.9856235*X)-et}function T(X){return X<0&&(X=0),2967e-7/Math.tan(X+.00312536/(X+.08901179))}function R(X){return h*(357.5291+.98560028*X)}function w(X){var et=h*(1.9148*i(X)+.02*i(2*X)+3e-4*i(3*X)),ft=h*102.9372;return X+et+ft+e}function y(X){var et=R(X),ft=w(et);return{dec:S(ft,0),ra:p(ft,0)}}var x={};x.getPosition=function(X,et,ft){var Ut=h*-ft,Et=h*et,V=_(X),j=y(V),ct=b(V,Ut)-j.ra;return{azimuth:v(ct,Et,j.dec),altitude:M(ct,Et,j.dec)}};var P=x.times=[[-.833,"sunrise","sunset"],[-.3,"sunriseEnd","sunsetStart"],[-6,"dawn","dusk"],[-12,"nauticalDawn","nauticalDusk"],[-18,"nightEnd","night"],[6,"goldenHourEnd","goldenHour"]];x.addTime=function(X,et,ft){P.push([X,et,ft])};var N=9e-4;function I(X,et){return Math.round(X-N-et/(2*e))}function F(X,et,ft){return N+(X+et)/(2*e)+ft}function G(X,et,ft){return f+X+.0053*i(et)-.0069*i(2*ft)}function H(X,et,ft){return l((i(X)-i(et)*i(ft))/(s(et)*s(ft)))}function $(X){return-2.076*Math.sqrt(X)/60}function z(X,et,ft,Ut,Et,V,j){var ct=H(X,ft,Ut),At=F(ct,et,Et);return G(At,V,j)}x.getTimes=function(X,et,ft,Ut){Ut=Ut||0;var Et=h*-ft,V=h*et,j=$(Ut),ct=_(X),At=I(ct,Et),Mt=F(0,Et,At),kt=R(Mt),oe=w(kt),L=S(oe,0),Zt=G(Mt,kt,oe),Nt,It,gt,$t,vt,Bt,te={solarNoon:g(Zt),nadir:g(Zt-.5)};for(Nt=0,It=P.length;Nt<It;Nt+=1)gt=P[Nt],$t=(gt[0]+j)*h,vt=z($t,Et,V,L,At,kt,oe),Bt=Zt-(vt-Zt),te[gt[1]]=g(Bt),te[gt[2]]=g(vt);return te};function Q(X){var et=h*(218.316+13.176396*X),ft=h*(134.963+13.064993*X),Ut=h*(93.272+13.22935*X),Et=et+h*6.289*i(ft),V=h*5.128*i(Ut),j=385001-20905*s(ft);return{ra:p(Et,V),dec:S(Et,V),dist:j}}x.getMoonPosition=function(X,et,ft){var Ut=h*-ft,Et=h*et,V=_(X),j=Q(V),ct=b(V,Ut)-j.ra,At=M(ct,Et,j.dec),Mt=o(i(ct),r(Et)*s(j.dec)-i(j.dec)*s(ct));return At=At+T(At),{azimuth:v(ct,Et,j.dec),altitude:At,distance:j.dist,parallacticAngle:Mt}},x.getMoonIllumination=function(X){var et=_(X||new Date),ft=y(et),Ut=Q(et),Et=149598e3,V=l(i(ft.dec)*i(Ut.dec)+s(ft.dec)*s(Ut.dec)*s(ft.ra-Ut.ra)),j=o(Et*i(V),Ut.dist-Et*s(V)),ct=o(s(ft.dec)*i(ft.ra-Ut.ra),i(ft.dec)*s(Ut.dec)-s(ft.dec)*i(Ut.dec)*s(ft.ra-Ut.ra));return{fraction:(1+s(j))/2,phase:.5+.5*j*(ct<0?-1:1)/Math.PI,angle:ct}};function lt(X,et){return new Date(X.valueOf()+et*u/24)}x.getMoonTimes=function(X,et,ft,Ut){var Et=new Date(X);Ut?Et.setUTCHours(0,0,0,0):Et.setHours(0,0,0,0);for(var V=.133*h,j=x.getMoonPosition(Et,et,ft).altitude-V,ct,At,Mt,kt,oe,L,Zt,Nt,It,gt,$t,vt,Bt,te=1;te<=24&&(ct=x.getMoonPosition(lt(Et,te),et,ft).altitude-V,At=x.getMoonPosition(lt(Et,te+1),et,ft).altitude-V,oe=(j+At)/2-ct,L=(At-j)/2,Zt=-L/(2*oe),Nt=(oe*Zt+L)*Zt+ct,It=L*L-4*oe*ct,gt=0,It>=0&&(Bt=Math.sqrt(It)/(Math.abs(oe)*2),$t=Zt-Bt,vt=Zt+Bt,Math.abs($t)<=1&&gt++,Math.abs(vt)<=1&&gt++,$t<-1&&($t=vt)),gt===1?j<0?Mt=te+$t:kt=te+$t:gt===2&&(Mt=te+(Nt<0?vt:$t),kt=te+(Nt<0?$t:vt)),!(Mt&&kt));te+=2)j=At;var le={};return Mt&&(le.rise=lt(Et,Mt)),kt&&(le.set=lt(Et,kt)),!Mt&&!kt&&(le[Nt>0?"alwaysUp":"alwaysDown"]=!0),le},n.exports=x})()})(Na)),Na.exports}var x1=M1();const du=v1(x1);class jr extends De{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new je;const i=this,s=e.color!==void 0?new Ft(e.color):new Ft(8355711),r=e.textureWidth||512,a=e.textureHeight||512,o=e.clipBias||0,l=e.shader||jr.ReflectorShader,h=e.multisample!==void 0?e.multisample:4,u=new Pn,c=new U,f=new U,d=new U,g=new re,_=new U(0,0,-1),m=new de,p=new U,S=new U,v=new de,M=new re,b=this.camera,T=new Xn(r,a,{samples:h,type:Zi}),R=new rn({name:l.name!==void 0?l.name:"unspecified",uniforms:jc.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=T.texture,R.uniforms.color.value=s,R.uniforms.textureMatrix.value=M,this.material=R,this.onBeforeRender=function(w,y,x){if(f.setFromMatrixPosition(i.matrixWorld),d.setFromMatrixPosition(x.matrixWorld),g.extractRotation(i.matrixWorld),c.set(0,0,1),c.applyMatrix4(g),p.subVectors(f,d),p.dot(c)>0===!0&&this.forceUpdate===!1)return;p.reflect(c).negate(),p.add(f),g.extractRotation(x.matrixWorld),_.set(0,0,-1),_.applyMatrix4(g),_.add(d),S.subVectors(f,_),S.reflect(c).negate(),S.add(f),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(c),b.lookAt(S),b.far=x.far,b.updateMatrixWorld(),b.projectionMatrix.copy(x.projectionMatrix),M.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),M.multiply(b.projectionMatrix),M.multiply(b.matrixWorldInverse),M.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(c,f),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);const N=b.projectionMatrix;v.x=(Math.sign(m.x)+N.elements[8])/N.elements[0],v.y=(Math.sign(m.y)+N.elements[9])/N.elements[5],v.z=-1,v.w=(1+N.elements[10])/N.elements[14],m.multiplyScalar(2/m.dot(v)),N.elements[2]=m.x,N.elements[6]=m.y,N.elements[10]=m.z+1-o,N.elements[14]=m.w,i.visible=!1;const I=w.getRenderTarget(),F=w.xr.enabled,G=w.shadowMap.autoUpdate;w.xr.enabled=!1,w.shadowMap.autoUpdate=!1,w.setRenderTarget(T),w.state.buffers.depth.setMask(!0),w.autoClear===!1&&w.clear(),w.render(y,b),w.xr.enabled=F,w.shadowMap.autoUpdate=G,w.setRenderTarget(I);const H=x.viewport;H!==void 0&&w.state.viewport(H),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),i.material.dispose()}}}jr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function Fo(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Fe;let h=0;for(let u=0;u<n.length;++u){const c=n[u];let f=0;if(e!==(c.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in c.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(c.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==c.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in c.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(c.morphAttributes[d])}if(t){let d;if(e)d=c.index.count;else if(c.attributes.position!==void 0)d=c.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,d,u),h+=d}}if(e){let u=0;const c=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)c.push(d.getX(g)+u);u+=n[f].attributes.position.count}l.setIndex(c)}for(const u in r){const c=Uh(r[u]);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,c)}for(const u in a){const c=a[u][0].length;if(c===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let f=0;f<c;++f){const d=[];for(let _=0;_<a[u].length;++_)d.push(a[u][_][f]);const g=Uh(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(g)}}return l}function Uh(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){const u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}const a=new t(r),o=new Ze(a,e,i);let l=0;for(let h=0;h<n.length;++h){const u=n[h];if(u.isInterleavedBufferAttribute){const c=l/e;for(let f=0,d=u.count;f<d;f++)for(let g=0;g<e;g++){const _=u.getComponent(f,g);o.setComponent(f+c,g,_)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}const ml=.25;function Or(n){n.fragmentShader=n.fragmentShader.replace("#include <fog_fragment>",`
    #ifdef USE_FOG
      float haze = smoothstep(fogNear, fogFar, vFogDepth);
      gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, haze * ${ml});
    #endif
  `)}function y1(n,t){const e=new De(new cl(1,32,16),new rn({side:Ue,depthWrite:!1,uniforms:{...t,skyColor:{value:n.background},horizon:{value:n.fog.color}},vertexShader:`
      varying vec3 direction;
      void main(){
        direction=position;
        vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);
        gl_Position=p.xyww;
      }`,fragmentShader:`
      uniform vec3 skyColor,horizon;
      uniform float clouds,seconds,night;
      varying vec3 direction;
      float hash(vec2 p){
        vec3 h=fract(p.xyx*.1031);h+=dot(h,h.yzx+33.33);
        return fract((h.x+h.y)*h.z);
      }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 dir=normalize(direction);
        vec3 sky=skyColor;
        if(clouds>.01 && dir.y>0.){
          vec2 p=dir.xz/(dir.y+.08)*1.5+vec2(seconds*.028,0.);
          float n=noise(p)*.52+noise(p*2.2)*.27+noise(p*4.7)*.14+noise(p*9.8)*.07;
          float density=smoothstep(.68,.92,n+clouds*.48);
          vec3 cloud=mix(vec3(.41,.50,.61),vec3(.99),smoothstep(.28,.8,n));
          sky=mix(sky,cloud*(1.-.955*night),density);
        }
        float haze=(1.-smoothstep(0.,.053,dir.y))*${ml};
        gl_FragColor=vec4(mix(sky,horizon,haze),1.);
        #include <colorspace_fragment>
      }`}));e.frustumCulled=!1,e.renderOrder=10,n.add(e);const i=new Jd().copy(new is(2,2)),s=2400,r=Float32Array.from({length:4*s},()=>Math.random());i.setAttribute("seed",new Po(r,4));const a=new Xt,o=new De(i,new rn({uniforms:{...t,viewport:{value:a}},transparent:!0,depthTest:!1,depthWrite:!1,vertexShader:`
      attribute vec4 seed;
      uniform vec2 viewport;
      uniform float seconds,snow;
      varying vec2 local;
      varying float opacity;
      void main(){
        float z=seed.z*seed.z;
        float phase=6.283*seed.w;
        float t=seconds*(.55+z);
        float fall=mix(670.,69.,snow);
        float drift=mix(-100.,-15.,snow)+snow*17.*cos(phase+.8*t);
        vec2 offset=vec2(-t*mix(100.,15.,snow)+snow*22.*sin(phase+.8*t),-fall*t);
        vec2 extent=viewport+48.;
        vec2 center=fract(seed.xy+offset/extent)*extent-24.;
        float size=.95+2.6*z;
        vec2 halfSize=mix(vec2(.62+.53*z,5.+12.*z),vec2(size),snow);
        vec2 q=position.xy*halfSize;
        q.x-=drift*q.y/fall;
        local=position.xy;
        opacity=mix(.20+.34*z,.49+.46*z,snow);
        gl_Position=vec4(2.*(center+q)/viewport-1.,0.,1.);
      }`,fragmentShader:`
      varying vec2 local;
      varying float opacity;
      uniform float snow,night;
      void main(){
        float a=1.-smoothstep(.12,1.,length(local));
        gl_FragColor=vec4(mix(vec3(.74,.87,1.),vec3(1.),snow),a*opacity*(1.-night*.38));
        #include <colorspace_fragment>
      }`}));return o.frustumCulled=!1,o.renderOrder=1e3,o.layers.set(1),n.add(o),l=>{l.layers.enable(1),e.visible=!l.isOrthographicCamera,o.visible=!!(t.snow.value||t.rain.value),a.set(innerWidth,innerHeight),i.instanceCount=Math.min(s,Math.round(a.x*a.y/(t.snow.value?950:720)))}}const Fh=3373767,S1=3373767,pu="./data/";async function ki(n){const t=await fetch(pu+n);if(!t.ok)throw new Error(n+" "+t.status);return n.endsWith(".dat")?new Response(t.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():t.json()}const E1=new $d;async function ps(n,t=!0){const e=await E1.loadAsync(pu+n);return e.flipY=!1,t&&(e.colorSpace=$e),e.anisotropy=4,e}function b1(n,t){let e=0;function i(r,a,o,l=!1){const h=new r(n,e,a*o);return e=e+h.byteLength+3&-4,new Ze(h,o,l)}const s=t.map(([r,a,o,l])=>{const h=new Fe;return h.setAttribute("position",i(Float32Array,o,3)),h.setAttribute("normal",i(Int8Array,o,3,!0)),h.setAttribute("uv",i(Float32Array,o,2)),h.setAttribute("color",i(Uint8Array,o,3,!0)),h.setAttribute("feature",i(Float32Array,o,2)),h.setIndex(i(Uint32Array,l,1)),h.computeBoundingSphere(),{layer:r,tex:a,g:h}});if(e!==n.byteLength)throw new Error("3D 데이터 길이 오류");return s}const A1=`
  attribute vec2 feature;
  varying vec2 vFeature;
  varying vec3 vPoint;
`,T1=`
  varying vec2 vFeature;
  varying vec3 vPoint;
  uniform float activeID, night, colorMode, treeFactor, buildingFactor;
  uniform float snow, rain, clouds, seconds;
  uniform vec3 grass;
  uniform sampler2D uAO;
  uniform vec3 sunVec;
  float rnd(vec2 p) { vec3 p3=fract(vec3(p.xyx)*0.1031); p3+=dot(p3,p3.yzx+33.33); return fract((p3.x+p3.y)*p3.z); }
  vec3 heightRamp(float h) {
    vec3 a=mix(vec3(.17,.58,.77),vec3(.018,.33,.94),smoothstep(0.,65.,h));
    a=mix(a,vec3(.38,.12,.88),smoothstep(65.,150.,h));
    return mix(a,vec3(1.,.12,.24),smoothstep(150.,280.,h));
  }
`,w1=`
  vec3 wn = inverseTransformDirection(normal, viewMatrix);
  float wall = 1.-smoothstep(.28,.75,abs(wn.y));
  float h = max(vFeature.y,1.);
  float rise = clamp(vPoint.y/h,0.,1.);
  float pane = 0.;
  vec3 env = vec3(0.);
  #ifdef USE_MAP
    vec3 src = diffuseColor.rgb;
    float luma = dot(src,vec3(.27,.6,.13));
    pane=wall*(1.-smoothstep(.34,.78,luma));
    vec3 eye = normalize(cameraPosition-vPoint);
    vec3 reflected = reflect(-eye,wn);
    float streak = sin(reflected.x*19.+reflected.z*9.)*.5+.5;
    float sky = smoothstep(.0,.85,rise)*.48+streak*.23;
    float glint = pow(max(dot(reflected,sunVec),0.),64.);
    vec3 cold = vec3(.22,.41,.66);
    if(src.r>src.b*1.6) cold=vec3(.86,.49,.13);
    env=(cold*sky*.42 + vec3(1.,.83,.58)*glint*.7)*pane;
  #endif
  float u=dot(vPoint.xz,normalize(vec2(wn.z,-wn.x)+.00001));
  float floorID=floor(vPoint.y/3.55);
  float lightID=rnd(vec2(floor((u+12.)/3.25),floorID)+vFeature.x);
  float row = rnd(vec2(floorID, vFeature.x));
  float light = step(.66,lightID+.28*(row-.55))*smoothstep(.13,.24,fract(vPoint.y/3.55))*(1.-smoothstep(.74,.87,fract(vPoint.y/3.55)));
  float farGlass=smoothstep(500.,2600.,length(vViewPosition));
  light=mix(light, .13+.23*max(0.,row-.3), farGlass*.71);
  vec3 lamp=mix(vec3(1.,.53,.15),vec3(.45,.76,1.),step(.922,lightID));
  outgoingLight *= mix(.67,1.08,smoothstep(0.,.71,rise));
  outgoingLight += env*(1.-night*.89) + (lamp * (light*.65+.015)*night)*pane;
  float frameRed=step(diffuseColor.g*3.5+.035,diffuseColor.r);
  outgoingLight+=night*frameRed*vec3(.44,.021,.013);
  outgoingLight+=night*vec3(.047,.12,.21)*wall*step(145.,h)*smoothstep(.94,.99,rise);
  if(colorMode>.5) {
    vec3 analysis=heightRamp(vFeature.y)*(.37+.46*max(dot(wn,normalize(vec3(.7,1.,-.3))),0.)+.24*rise);
    outgoingLight=mix(outgoingLight,analysis,.88);
  }
  if(abs(activeID-vFeature.x)<.1) {
    float rim=pow(1.-abs(dot(wn,normalize(cameraPosition-vPoint))),2.);
    outgoingLight=mix(outgoingLight,vec3(.025,.38,1.),.34)+vec3(.06,.18,.45)*(.42+rim);
  }
`,R1=`
  vec2 loc=(vPoint.xz-vec2(-2563.5,-2477.9))/vec2(2842.1,3047.);
  vec2 occlusion = texture2D(uAO,loc).rg;
  outgoingLight *= (1.-occlusion.r*.64*buildingFactor)*(1.-occlusion.g*.63*treeFactor);
  float road = 1.-smoothstep(.12,.24,diffuseColor.g);
  outgoingLight += road*night*vec3(.047,.029,.009);
`,C1=`
  float green=smoothstep(.005,.095,diffuseColor.g-max(diffuseColor.r,diffuseColor.b));
  outgoingLight=mix(outgoingLight*vec3(.94,.98,1.04),outgoingLight.g*grass,green);
  outgoingLight*=1.-rain*.32;
  if(snow>.0){
    float shade=clamp(outgoingLight.g/max(.04,diffuseColor.g),.09,1.05);
    float cover=mix(.24,.95,max(green,smoothstep(.13,.55,diffuseColor.g)));
    outgoingLight=mix(outgoingLight,vec3(.84,.92,1.)*shade,cover);
  }
`,P1=`
  if((snow+rain)>.0 && colorMode<.5 && (activeID<0.||abs(activeID-vFeature.x)>.1)){
    float top=smoothstep(.65,.97,inverseTransformDirection(normal,viewMatrix).y);
    vec3 ice=vec3(.78,.87,.96)*mix(1.,.12,night);
    outgoingLight=mix(outgoingLight*(1.-rain*top*.25),ice,top*snow*.85);
  }
`,I1=`
  if(clouds>.0){
    vec2 p=vPoint.xz*.004-vec2(seconds*.043,0.);
    float patchiness=sin(p.x+sin(p.y*1.3))*.5+.5*cos(p.y+p.x*.48);
    outgoingLight*=1.-clouds*(.13+.14*patchiness)*(1.-night);
  }
`;function L1(n,t,e){const i=new ul({vertexColors:!0,side:nn,map:t});return i.shadowSide=nn,i.customProgramCacheKey=()=>"district-"+n,i.onBeforeCompile=s=>{Or(s),Object.assign(s.uniforms,e),s.vertexShader=A1+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vPoint = position; vFeature = feature;`);let r="";n==="buildings"&&(r=w1),n==="land"&&(r=R1),n==="context"&&(r=`
      vec3 wn=inverseTransformDirection(normal,viewMatrix);
      float wall=1.-abs(wn.y);
      float band=smoothstep(.12,.22,fract(vPoint.y/3.5))*(1.-smoothstep(.68,.84,fract(vPoint.y/3.5)));
      float id=rnd(floor(vec2((vPoint.x+vPoint.z)*.27,vPoint.y/3.5)));
      outgoingLight*=1.-wall*band*(.22+id*.23);
      outgoingLight+=night*vec3(.38,.245,.12)*wall*band*step(.84,id);
      outgoingLight*=.74+.29*smoothstep(0.,30.,vPoint.y);
    `),n==="works"&&(r=`
      outgoingLight+=night*vec3(.035,.022,.008)*max(0.,normal.y);
    `),n==="land"||n==="environs"?r+=C1:r+=P1,s.fragmentShader=T1+s.fragmentShader.replace("#include <opaque_fragment>",r+I1+`
#include <opaque_fragment>`)},i}function N1(n,t){const e={};for(const w of["land","buildings","works","trees","context","environs","traffic"])e[w]=new _s,e[w].name=w,n.add(e[w]);const i={activeID:{value:-1},night:{value:0},uAO:{value:null},sunVec:{value:new U},rain:{value:0},snow:{value:0},clouds:{value:0},seconds:{value:0},grass:{value:new U},colorMode:{value:0},treeFactor:{value:1},buildingFactor:{value:1}},s=[],r=new Zd(16774116,2.6);r.castShadow=!0;const a=Math.min(t.capabilities.maxTextureSize,4096);r.shadow.mapSize.set(a,a),r.shadow.bias=-45e-6,r.shadow.normalBias=.42,r.shadow.radius=2,r.target.position.set(-1140,0,-800);const o=r.shadow.camera;Object.assign(o,{near:10,far:7200,left:-2020,right:2020,top:2020,bottom:-2020}),o.updateProjectionMatrix();const l=new jd(15069695,11778760,1.94);n.add(r,r.target,l),n.background=new Ft(Fh),n.fog=new al(15003900,1e3,5e3),t.shadowMap.enabled=!0,t.shadowMap.type=Ic,t.shadowMap.autoUpdate=!1;const h=D1(n,i),u=y1(n,i),c={spring:[.66,1.08,.31],summer:[.36,.88,.27],autumn:[1.36,.82,.29],winter:[.84,.77,.61]};let f=0,d=!0,g=0,_=0,m=0,p,S;function v(w,y,x,P,N){p=x,i.grass.value.set(...c[p]),i.rain.value=+(P==="rain"),i.snow.value=+(P==="snow"),S?.(p,i.snow.value);const{azimuth:I,altitude:F}=du.getPosition(new Date(y+"T00:00:00+09:00").getTime()+w*36e5,37.525,126.924),G=i.sunVec.value,H=Math.max(.085,F);G.set(-Math.sin(I)*Math.cos(H),Math.sin(H),Math.cos(I)*Math.cos(H)),r.position.copy(G).multiplyScalar(3540).add(r.target.position);const $=kn.smoothstep(F,-.14,.115),z=kn.smoothstep(F,.03,.52),Q=1-$;d=P==="clear",f=i.clouds.value=d?0:kn.clamp(N.cloud_cover/100,0,1),i.night.value=Q,r.color.set(16751710).lerp(new Ft(16773590),z),r.intensity=(1.8+z*1.22)*$*(1-f*.87),l.color.set(9547263).lerp(new Ft(14544639),$),l.groundColor.set(9800616).lerp(new Ft(12896974),$),l.intensity=.43+$*(1.27+.04*z+f*(i.rain.value?.14:.65));const lt=kn.smoothstep(F,.02,.31),X=new Ft(i.rain.value?8557735:i.snow.value?14673903:11979226);return n.background.set(1320002).lerp(new Ft(16765356),$).lerp(new Ft(Fh),lt).lerp(X,f*$),n.fog.color.copy(n.background),d||n.fog.color.lerp(new Ft(14807034),lt*.68*(1-f)),h.material.uniforms.wind.value=.8+Math.min(N.wind_speed_10m/6,1.7),h.material.uniforms.sky.value.copy(n.fog.color),h.userData.dirty=!0,t.shadowMap.needsUpdate=!0,{altitude:F,day:$,bright:z}}async function M(w){const[y,x]=await Promise.all([ki(w+".json"),ki(w+".dat")]);await Promise.all(b1(x,y).map(async({layer:P,tex:N,g:I})=>{let F=null;P==="land"?F=await ps(N+"s.webp"):P==="environs"?F=await ps("surround.webp"):N&&(F=await ps(N+".png"),F.wrapS=F.wrapT=Nr);const G=new De(I,L1(P,F,i));G.castShadow=["buildings","works","context"].includes(P),G.receiveShadow=!0,G.matrixAutoUpdate=!1,e[P].add(G),P==="land"&&s.push({mesh:G,tex:N,low:F})})),t.shadowMap.needsUpdate=!0,h.userData.dirty=!0}async function b(){await Promise.all([M("district"),M("outer"),ps("occlusion.webp",!1).then(w=>i.uAO.value=w),ki("grove.dat").then(w=>{S=U1(e.trees,new Float32Array(w)),S(p,i.snow.value)})]),t.shadowMap.needsUpdate=!0}function T(w,y){if(y>1050)return;const x=s.slice().sort((P,N)=>P.mesh.geometry.boundingSphere.center.distanceToSquared(w)-N.mesh.geometry.boundingSphere.center.distanceToSquared(w));for(const[P,N]of x.entries())P<4&&!N.hi&&!N.busy?(N.busy=!0,ps(N.tex+".webp").then(I=>{N.hi=I,N.mesh.material.map=I}).catch(()=>{}).finally(()=>N.busy=!1)):P>5&&N.hi&&(N.mesh.material.map=N.low,N.hi.dispose(),N.hi=null)}function R(w,y,x,P,N){const I=!!w.isOrthographicCamera;if(u(w),h.material.uniforms.plan.value=I?1:0,d)n.fog.near=w.far,n.fog.far=w.far*2;else if(I)n.fog.near=8e3,n.fog.far=12500;else{const G=(3600+Math.min(x,2600)*.28)*(1-f*.47);n.fog.near=Math.max(500,x*(.83-f*.22)*1.5),n.fog.far=x+G*1.8}h.material.uniforms.haze.value.set(n.fog.near,n.fog.far);const F=x<580?880:x<1300?1480:2020;(F!==g||Math.hypot(y.x-_,y.z-m)>F*.235)&&(g=F,_=y.x,m=y.z,r.position.sub(r.target.position),r.target.position.set(y.x,0,y.z),r.position.add(r.target.position),Object.assign(o,{left:-F,right:F,top:F,bottom:-F}),o.updateProjectionMatrix(),t.shadowMap.needsUpdate=!0),i.seconds.value=P,N&&(h.userData.dirty=!0)}return{groups:e,prepare:b,uniforms:i,climate:v,refine:T,update:R,water:h}}function D1(n,t){const e={uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},plan:{value:0},wind:{value:1},seconds:{value:0},sky:{value:new Ft},night:{value:0},sunVec:{value:new U},river:{value:new Ft(S1)},rain:{value:0},clouds:{value:0},haze:{value:new Xt}},vertexShader:`
      varying vec3 point;
      varying vec4 reflected;
      uniform mat4 textureMatrix;
      void main(){
        point=(modelMatrix*vec4(position,1.)).xyz;
        reflected=textureMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec3 point;
      varying vec4 reflected;
      uniform sampler2D tDiffuse;
      uniform float seconds, night, wind, plan, rain, clouds;
      uniform vec3 sunVec, sky, river;
      uniform vec2 haze;
      float hash(vec2 p){ vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z); }
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
      }
      void main(){
        vec3 eye=normalize(cameraPosition-point);
        float dist=length(cameraPosition-point);
        vec2 uv=reflected.xy/reflected.w;
        vec2 p=point.xz;
        float t=seconds*.5*wind;
        float large=noise(p*.012+vec2(t*.12,0.));
        float small=noise(p*vec2(.118,.47)+vec2(.25*t,t)+large*3.)-.5;
        float chop=noise(p*vec2(.38,.82)+vec2(t,-t*.8))-.5;
        float w=(small*.77+chop*.29)*wind;
        vec2 drift=vec2(chop*.004,w*.032)*clamp(1750./dist,.7,2.);
        vec3 reflectedColor=plan>.5?sky:texture2D(tDiffuse,clamp(uv+drift,.002,.998)).rgb;
        vec3 base=river*(.88+.24*large+w*.20)*(1.-night*.68);
        float fresnel=pow(1.-abs(eye.y),2.);
        vec3 reflection=reflectedColor*vec3(.12,.16,.23);
        float amount=clamp(.05+fresnel*.31+small*.065+night*.36,0.,.75)*(1.-plan);
        vec3 mixed=mix(base,reflection,amount);
        vec3 norm=normalize(vec3(chop*.13,1.,w*.25));
        float sparkle=pow(max(dot(reflect(-eye,norm),sunVec),.0),230.);
        mixed+=vec3(1.,.81,.58)*sparkle*.9*(1.-night)*(1.-clouds);
        mixed+=(.015*w+.006*small)*vec3(.65,.87,1.)*(1.-.89*night);
        if(rain>.0){
          vec2 cell=p*.72;
          float age=fract(hash(floor(cell))+seconds*1.9);
          float ring=abs(length(fract(cell)-.5)-age*.45);
          mixed+=vec3(.13,.17,.22)*(1.-smoothstep(0.,.065,ring))*(1.-age)*(1.-smoothstep(290.,1200.,dist));
        }
        float depth=-(viewMatrix*vec4(point,1.)).z;
        float fog=smoothstep(haze.x,haze.y,depth);
        gl_FragColor=vec4(mix(mixed,sky,fog*fog*${ml}),1.);
        #include <colorspace_fragment>
      }`},i=new jr(new is(12e3,12e3),{textureWidth:960,textureHeight:540,shader:e,multisample:0});i.rotation.x=-Math.PI/2,i.position.set(-1140,-1.802,-850);for(const a of["night","sunVec","seconds","clouds","rain"])i.material.uniforms[a]=t[a];const s=i.onBeforeRender;let r=-1e3;return i.userData.dirty=!0,i.onBeforeRender=function(...a){const o=performance.now();a[2].isOrthographicCamera||(this.userData.dirty||o-r>210)&&(this.userData.dirty=!1,r=o,s.apply(this,a))},n.add(i),i}function U1(n,t){const e=[[],[]],i=[],s={spring:[16756164,9750616,16767452,8697662,12245607,16157613,6991435],summer:[3506495,6134838,4556083,7973442,5477175,2848838,5540662],autumn:[12337202,15238183,16105009,14964521,10371876,14853424,11956268],winter:[7824472,7624514,9204829,7757383],pine:[2319431,3698512,3175254,2318149]};for(let l=0;l<t.length;l+=4)e[t[l+3]].push(l);let r=23;const a=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296;for(const[l,h]of e.entries()){const u=[],c=new ui(.045,.07,1.04,5,1,!0).toNonIndexed().translate(0,.52,0),f=(v,M)=>{v.deleteAttribute("uv");const b=[];for(let T=0;T<v.attributes.position.count;T++)b.push(...M);v.setAttribute("color",new ye(b,3)),u.push(v)};if(f(c,[.48,.3,.28]),l)for(let v=0;v<3;v++)f(new ll(.98-v*.22,1.32,7,1,!0).toNonIndexed().translate(0,1.65+.49*v,0),[.74+v*.17,.74+v*.17,.74+v*.17]);else{f(new Fr(1,0).scale(1.1,.96,1.13).translate(0,1.93,0),[1,1,1]);for(let v=0;v<3;v++){const M=v*2.094;f(new Fr(.67,0).translate(.68*Math.sin(M),1.9+.23*Math.cos(M),.68*Math.cos(M)),[.92,.94,.88])}}const d=Fo(u);let g;if(!l){u.length=0,f(new ui(.026,.1,2.65,5,1,!0).toNonIndexed().translate(0,1.325,0),[1,1,1]);for(let v=0;v<7;v++){const M=v*2.4,b=.76-v*.043,T=1.42-v*.08,R=.94+v*.21,w=new ui(.012,.064,T,4,1,!0).toNonIndexed();w.translate(0,T*.5,0).rotateZ(b).rotateY(M).translate(0,R,0),f(w,[1,1,1]);const y=new ui(.008,.038,.67,3,1,!0).toNonIndexed();y.translate(0,.335,0).rotateX(.43).translate(-Math.sin(b)*T*.46,R+Math.cos(b)*T*.46,0).rotateY(M),f(y,[1,1,1])}g=Fo(u)}const _=new ul({vertexColors:!0,side:nn});_.onBeforeCompile=Or;const m=new Io(d,_,h.length),p=new xe,S=new Float32Array(h.length);h.forEach((v,M)=>{const b=t[v+2];p.scale.set(b,.8*b+.65,b),p.position.set(t[v],0,t[v+1]),p.rotation.y=a()*Math.PI*2,p.updateMatrix(),m.setMatrixAt(M,p.matrix),S[M]=a()}),m.castShadow=m.receiveShadow=!0,n.add(m),i.push((v,M)=>{const b=!l&&v==="winter";m.geometry=b?g:d;const T=new Ft(14741503),R=s[l?"pine":v].map(w=>new Ft(w).lerp(T,M*(b?.22:.62)));S.forEach((w,y)=>m.setColorAt(y,R[Math.floor(w*R.length)])),m.instanceColor.needsUpdate=!0})}let o="";return(l,h)=>{if(o!==l+h){o=l+h;for(const u of i)u(l,h)}}}const ii=Math.PI/180,Rn=kn.clamp,Oh=new Pn(new U(0,1,0),0);class F1{constructor(t,e){this.camera=t,this.ortho=new dl(-1,1,1,-1,.1,18e3),this.lens=t,this.canvas=e,this.pointers=new Map,this.ray=new tp,this.target=new U,this.keys=new Set,this.pose=this.home(),this.dirty=!0,this.events()}home(){const t=innerWidth/innerHeight;return{x:-1340,y:40,z:-795,d:Math.min(4520,Math.max(2380,4490/t)),az:0,el:31}}stop(){this.flight=null,this.onControl?.()}set(t){const e=this.pose={...this.pose,...t};e.d=Rn(e.d,48,4850),e.el=Rn(e.el,12,89.99),e.y=Rn(e.y,0,320),e.x=Rn(e.x,-2750,500),e.z=Rn(e.z,-2570,700),this.dirty=!0}fly(t,e=900){const i={...this.pose},s={...i,...t};s.az=i.az+kn.euclideanModulo(s.az-i.az+180,360)-180,this.flight={start:i,end:s,duration:e,at:performance.now()}}update(t,e){if(this.flight){const{start:a,end:o,duration:l,at:h}=this.flight,u=Rn((t-h)/l,0,1),c=u*u*(3-2*u),f={};for(const d in o)f[d]=kn.lerp(a[d],o[d],c);l>650&&(f.d+=Math.sin(c*Math.PI)*Math.min(720,.28*Math.hypot(o.x-a.x,o.z-a.z))),this.set(f),u>=1&&(this.flight=null)}if(this.keys.size){const a=(h,u)=>Number(this.keys.has(h)||this.keys.has(u)),o=a("d","arrowright")-a("a","arrowleft"),l=a("s","arrowdown")-a("w","arrowup");this.pan(-o*e*360,-l*e*360)}if(!this.dirty)return!1;const i=this.pose,s=i.az*ii,r=i.el*ii;if(this.target.set(i.x,i.y,i.z),this.camera.position.set(Math.sin(s)*Math.cos(r),Math.sin(r),Math.cos(s)*Math.cos(r)).multiplyScalar(i.d).add(this.target),this.camera.lookAt(this.target),this.camera.near=Rn(i.d*.002,.22,5),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld(),this.lens=this.camera,i.el>89.98){const a=i.d*Math.tan(this.camera.fov*ii*.5),o=a*this.camera.aspect,l=this.ortho;Object.assign(l,{left:-o,right:o,bottom:-a,top:a}),l.position.set(i.x,i.y+Math.max(550,i.d),i.z),l.up.set(-Math.sin(s),0,-Math.cos(s)),l.lookAt(this.target),l.updateProjectionMatrix(),l.updateMatrixWorld(),this.lens=l}return this.dirty=!1,!0}pan(t,e){const i=this.pose,s=i.az*ii,r=2*i.d*Math.tan(this.camera.fov*ii*.5)/innerHeight;e/=Math.max(.28,Math.sin(i.el*ii)),this.set({x:i.x-(t*Math.cos(s)+e*Math.sin(s))*r,z:i.z-(-t*Math.sin(s)+e*Math.cos(s))*r})}pointerRay(t,e){return this.ray.setFromCamera(new Xt(2*t/innerWidth-1,1-2*e/innerHeight),this.lens),this.ray}ground(t,e,i=0){return Oh.constant=-i,this.pointerRay(t,e).ray.intersectPlane(Oh,new U)}zoom(t,e=innerWidth*.5,i=innerHeight*.5){const s=this.pose,r=this.ground(e,i,s.y),a=Rn(s.d*t,48,4850)/s.d,o={d:s.d*a};r&&r.distanceTo(this.target)<s.d*1.6&&(o.x=r.x+(s.x-r.x)*a,o.z=r.z+(s.z-r.z)*a),a>1&&(o.y=Math.max(0,s.y-(a-1)*s.d*.22)),this.set(o)}events(){const t=this.canvas,e=this.pointers;t.addEventListener("contextmenu",s=>s.preventDefault()),t.addEventListener("pointerdown",s=>{this.stop(),t.setPointerCapture(s.pointerId);const{clientX:r,clientY:a}=s;e.set(s.pointerId,{x:r,y:a}),this.start={x:r,y:a,drag:e.size>1,rotate:s.button!==0||s.shiftKey},t.classList.add("dragging")}),t.addEventListener("pointermove",s=>{const r=s.clientX,a=s.clientY;if(!e.has(s.pointerId)){this.onHover?.(r,a);return}const o=e.get(s.pointerId),l=r-o.x,h=a-o.y;if(Math.hypot(r-this.start.x,a-this.start.y)>4&&(this.start.drag=!0),e.size===2){const[u]=[...e].filter(([_])=>_!==s.pointerId),c=u[1].x,f=u[1].y,d=Math.hypot(o.x-c,o.y-f),g=Math.hypot(r-c,a-f);if(g>30&&d>30){const _=Math.atan2(a-f,r-c)-Math.atan2(o.y-f,o.x-c);this.zoom(d/g,(r+c)/2,(a+f)/2),this.set({az:this.pose.az+_/ii,el:this.pose.el+h*.11})}}else this.start.drag&&(this.start.rotate?this.set({az:this.pose.az-l*.29,el:this.pose.el+h*.21}):this.pan(l,h));e.set(s.pointerId,{x:r,y:a})});const i=s=>{e.has(s.pointerId)&&(e.delete(s.pointerId),e.size===0&&(t.classList.remove("dragging"),!this.start.drag&&!this.start.rotate&&s.type==="pointerup"&&this.onPick?.(s.clientX,s.clientY)))};for(const s of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(s,i);t.addEventListener("wheel",s=>{s.preventDefault(),this.stop(),this.zoom(Math.exp(Rn(s.deltaY*(s.deltaMode?30:1)*.0013,-.45,.45)),s.clientX,s.clientY)},{passive:!1}),t.addEventListener("dblclick",s=>{this.measuring||this.zoom(.55,s.clientX,s.clientY)}),window.addEventListener("keydown",s=>{if(s.target.matches("input,textarea")||s.ctrlKey||s.altKey||s.metaKey)return;const r=s.key.toLowerCase();["arrowleft","arrowright","arrowup","arrowdown","a","s","d","w"].includes(r)&&(this.stop(),this.keys.add(r),s.preventDefault())}),window.addEventListener("keyup",s=>this.keys.delete(s.key.toLowerCase())),window.addEventListener("blur",()=>this.keys.clear())}}function Oo(n){const t=n.map(([s,r,a])=>new U(s,a+.08,-r));let e=0;const i=t.map((s,r)=>(r&&(e+=t[r-1].distanceTo(s)),e));return{path:t,stops:i,length:e}}const Gh=new U,Bh=new U;function Gr(n,t,e){let i=1;for(;i<n.stops.length-1&&n.stops[i]<t;)i++;const s=(t-n.stops[i-1])/Math.max(.01,n.stops[i]-n.stops[i-1]);return e.lerpVectors(n.path[i-1],n.path[i],Math.min(1,s))}function zh(n,t=!1){const e=[];function i(s,r,a,o,l,h,u){const c=new ns(o,l,h).translate(s,r,a),f=Array(24).fill(0).flatMap(()=>new Ft(u).toArray());c.setAttribute("color",new ye(f,3)),e.push(c)}if(n==="ship"){i(0,.52,0,8.6,1.95,32,14151154),i(0,1.3,0,8.86,.65,32.1,2322860),i(0,2.83,-.7,7.5,2.5,26,15133931),i(0,3,-.7,7.65,1.36,26.2,2377568),i(0,4.28,-.7,8.3,.42,27,16777215),i(0,5.12,5,5.6,1.5,8,3495009),i(0,6.08,5,6.3,.42,9,16186108);for(let s=-12;s<12;s+=3)i(0,3,s,7.72,1.54,.22,14151167)}else if(t){const s=n==="bus"?5.58:2.37;for(const r of[-.65,.65])i(r,.69,s,.52,.32,.12,16773308),i(r,.76,-s,.49,.3,.12,16723994)}else if(n==="bus"){i(0,1.12,0,2.53,1.76,11.15,16777215),i(0,2.1,0,2.44,1.66,11,4610410),i(0,3.01,0,2.57,.29,11.14,14540253);for(let s=-4;s<=4;s+=2)i(0,2.2,s,2.53,1.4,.1,16711422)}else i(0,.32,0,1.78,.38,4.15,2567477),i(0,.77,0,1.99,.83,4.7,16711422),i(0,1.28,-.2,1.78,.72,2.79,3685959),i(0,1.62,-.21,1.72,.18,2.26,16777215);return Fo(e)}function O1(n,t){let e=603;const i=()=>(e=Math.imul(e,1103515245)+12345>>>0)/4294967296,s={car:[],bus:[],ship:[]};for(const l of t.roads.map(Oo)){const h=Math.floor(l.length/47+i());if(h<1)continue;const u=6+i()*7;for(let c=0;c<h;c++){const f=i()<.085&&l.length>55?"bus":"car";s[f].push({r:l,offset:(c+.1+i()*.8)*l.length/h,velocity:u})}}for(const[l,h]of t.boats.entries()){const u=Oo(l?h.slice().reverse():h);for(const c of[.24,.71])s.ship.push({r:u,offset:u.length*c,velocity:5.4+l})}const r=[];for(const[l,h]of Object.entries(s)){const u=new Io(zh(l),new ul({vertexColors:!0}),h.length);u.material.onBeforeCompile=Or;const c=l==="car"?[16711422,11648971,15725303,16228138,3425634,5529455,16645368,13453114,12569042,3621716]:l==="ship"?[16777215]:[5548141,4754151,3115224,15157040];for(let d=0;d<h.length;d++)u.setColorAt(d,new Ft(c[Math.floor(i()*c.length)]));u.frustumCulled=!1,u.instanceMatrix.setUsage(Xf),n.add(u);let f;l!=="ship"&&(f=new Io(zh(l,!0),new rl({vertexColors:!0}),h.length),f.material.onBeforeCompile=Or,f.frustumCulled=!1,f.instanceMatrix=u.instanceMatrix,n.add(f)),r.push({list:h,inst:u,lights:f,type:l})}const a=new xe;let o=0;return function(h,u){if(n.visible){o+=h;for(const{list:c,inst:f,lights:d,type:g}of r)c.forEach(({r:_,offset:m,velocity:p},S)=>{const v=(o*p+m)%_.length;Gr(_,v,Gh),Gr(_,Math.min(_.length,v+(g==="ship"?8:2.3)),Bh),a.position.copy(Gh),a.lookAt(Bh);const M=Math.min(1,v/4,(_.length-v)/4);a.scale.setScalar(Math.max(.001,M)),a.updateMatrix(),f.setMatrixAt(S,a.matrix)}),f.instanceMatrix.needsUpdate=!0,d&&(d.visible=u>.15)}}}function G1(n,t,e){const i=[],s=[],r=new Set,a=new U,o=new U;for(const c of t.roads.map(Oo)){const f=Math.max(1,Math.round(c.length/30));for(let d=0;d<f;d++){const g=(d+.5)*c.length/f;Gr(c,g,a),Gr(c,g+1,o);const _=Math.round(a.x/11)+","+Math.round(a.z/11);if(r.has(_))continue;r.add(_);const m=a.x-(o.z-a.z)*4,p=a.z+(o.x-a.x)*4;i.push(m,a.y+5.8,p),s.push(...a.y>4?[.65,.87,1]:[1,.66,.28])}}const l=new Fe;l.setAttribute("position",new ye(i,3)),l.setAttribute("tint",new ye(s,3));const h=new rn({uniforms:{night:e},transparent:!0,blending:Ha,depthWrite:!1,vertexShader:`
      attribute vec3 tint;
      varying vec3 col;
      void main(){
        vec4 v=modelViewMatrix*vec4(position,1.);
        col=tint*(1.-smoothstep(2600.,5700.,-v.z));
        gl_Position=projectionMatrix*v;
        gl_PointSize=clamp(22000./max(10.,-v.z),4.,28.);
      }`,fragmentShader:`
      uniform float night;
      varying vec3 col;
      void main(){
        float d=length(gl_PointCoord-.5);
        float g=exp(-d*d*19.)*.34+exp(-d*d*195.)*.99;
        gl_FragColor=vec4(col,g*night*.89);
      }`}),u=new kd(l,h);return n.add(u),u}const ue=n=>document.getElementById(n),kh=n=>String(n).padStart(2,"0"),Da=n=>kh(Math.floor(n/60))+":"+kh(Math.floor(n)%60),Ua=()=>new Date(Date.now()+324e5).toISOString(),B1="https://api.open-meteo.com/v1/forecast?latitude=37.525&longitude=126.924&current=temperature_2m,wind_speed_10m,weather_code,cloud_cover,precipitation&timezone=Asia%2FSeoul&wind_speed_unit=ms",z1={spring:"04-10",summer:"07-15",autumn:"10-25",winter:"01-15"},Hh={clear:{icon:fu,cloud_cover:0,wind_speed_10m:1.2},cloudy:{icon:hu,cloud_cover:78,wind_speed_10m:3.6},rain:{icon:ou,cloud_cover:100,wind_speed_10m:5.4},snow:{icon:lu,cloud_cover:92,wind_speed_10m:2.2}};function Vh(n){return n===0?["맑음","clear"]:n<=3?[n<3?"구름 조금":"흐림","cloudy"]:n<50?["안개","cloudy"]:n>=71&&n<=77||n===85||n===86?["눈","snow"]:[n>=95?"뇌우":"비","rain"]}function k1(n,t,e){let i=870,s=!1,r=!1,a=null,o=-1e3,l=Ua().slice(0,10),h="clear",u="";const c=[...document.querySelectorAll("[data-season]")],f=[...document.querySelectorAll("[data-weather]")],d=ue("slider");function g(){const b=Number(l.slice(5,7)),T=b<3||b===12?"winter":b<6?"spring":b<9?"summer":"autumn";r&&(h=a?Vh(a.weather_code)[1]:"clear");const w=n.climate(i/60,l,T,h,r&&a?a:Hh[h]).day<.55,y=[l,h,w,r,!!a].join("/");if(u!==y){u=y;const G=c.find(Q=>Q.dataset.season===T),H=f.find(Q=>Q.dataset.weather===h);for(const Q of[...c,...f])Q.setAttribute("aria-pressed",Q===G||Q===H);ue("season-date").textContent=l.replaceAll("-","."),ue("mode").textContent=r&&a?"현재 날씨":"시뮬레이션";const $=G.textContent+" · "+H.textContent;ue("conditions").textContent=$,ue("weather").setAttribute("aria-label","계절과 날씨 선택, "+$);const z=h==="clear";ue("weather-icon").replaceChildren(Hs(z&&w?i1:Hh[h].icon,{class:z&&!w?"sun":""}))}ue("date").value=l,ue("time").textContent=Da(i),ue("day").textContent=l.replaceAll("-","."),d.value=Math.floor(i),d.setAttribute("aria-valuetext",Da(i)),ue("now").classList.toggle("active",r),ue("now").setAttribute("aria-pressed",r),document.body.classList.toggle("night",w);const{sunrise:x,sunset:P}=du.getTimes(new Date(l+"T12:00:00+09:00"),37.525,126.924),N=G=>(G.getTime()+324e5)%864e5/864e3,I=N(x),F=N(P);document.querySelector(".track").style.background=`linear-gradient(to right,#3c558c,#8294c5 ${I-6}%,#ffb76c ${I}%,#ffca56 51%,#fd9957 ${F}%,#727db0 ${F+7}%,#374c81)`}function _(b){s=b,ue("play").replaceChildren(Hs(s?s1:uu)),ue("play").title=b?"일시 정지":"하루 재생",ue("play").setAttribute("aria-label",ue("play").title)}function m(b){r=!1,_(!1),i=Number(b),g()}function p(){_(!1),r=!0;const b=Ua();l=b.slice(0,10),i=Number(b.slice(11,13))*60+Number(b.slice(14,16)),g()}function S(){p(),t(a?"서울 현재 시각과 날씨를 반영했습니다.":"서울 현재 시각을 반영했습니다. 날씨는 미연결 상태입니다."),e()}function v(){const b=Ua().slice(11,16);ue("clock").textContent=b,r&&b!==Da(i)&&p()}async function M(){try{const b=await fetch(B1,{signal:AbortSignal.timeout(8500),cache:"no-store"});if(!b.ok)throw Error();const{current:T}=await b.json();if(!T||!["temperature_2m","wind_speed_10m","cloud_cover","weather_code"].every(w=>Number.isFinite(T[w]))||Math.abs(Date.now()-Date.parse(T.time+"+09:00"))>54e5)throw Error();a=T;const[R]=Vh(T.weather_code);ue("weather-detail").textContent=`${T.time.slice(11)} 기준 ${R} · 기온 ${T.temperature_2m}°C · 풍속 ${T.wind_speed_10m} m/s · 구름량 ${T.cloud_cover}%`,ue("sync-weather").textContent="현재 시각과 날씨 적용"}catch{a=null,ue("weather-detail").textContent="현재 기상 데이터를 가져올 수 없습니다. 직접 날씨를 선택할 수 있습니다.",ue("sync-weather").textContent="서울 현재 시각 적용"}r&&g()}ue("now").onclick=()=>{r?(r=!1,g(),t("시각 동기화를 해제했습니다.")):S()},ue("sync-weather").onclick=S;for(const b of c)b.onclick=()=>{l=l.slice(0,5)+z1[b.dataset.season],r=!1,g()};for(const b of f)b.onclick=()=>{h=b.dataset.weather,r=!1,g()};ue("play").onclick=()=>{r=!1,_(!s),g()},ue("date").onchange=b=>{if(!/^\d{4}-\d\d-\d\d$/.test(b.target.value)){b.target.value=l;return}l=b.target.value,m(i)},d.oninput=b=>m(b.target.value);for(const b of document.querySelectorAll("[data-time]"))b.onclick=()=>m(b.dataset.time);return v(),g(),M(),setInterval(v,1e4),setInterval(M,9e5),(b,T)=>{s&&(i=(i+T*32)%1440,b-o>90&&(g(),o=b))}}function H1(n){n("EPSG:4326","+title=WGS 84 (long/lat) +proj=longlat +ellps=WGS84 +datum=WGS84 +units=degrees"),n("EPSG:4269","+title=NAD83 (long/lat) +proj=longlat +a=6378137.0 +b=6356752.31414036 +ellps=GRS80 +datum=NAD83 +units=degrees"),n("EPSG:3857","+title=WGS 84 / Pseudo-Mercator +proj=merc +a=6378137 +b=6378137 +lat_ts=0.0 +lon_0=0.0 +x_0=0.0 +y_0=0 +k=1.0 +units=m +nadgrids=@null +no_defs");for(var t=1;t<=60;++t)n("EPSG:"+(32600+t),"+proj=utm +zone="+t+" +datum=WGS84 +units=m"),n("EPSG:"+(32700+t),"+proj=utm +zone="+t+" +south +datum=WGS84 +units=m");n("EPSG:5041","+title=WGS 84 / UPS North (E,N) +proj=stere +lat_0=90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"),n("EPSG:5042","+title=WGS 84 / UPS South (E,N) +proj=stere +lat_0=-90 +lon_0=0 +k=0.994 +x_0=2000000 +y_0=2000000 +datum=WGS84 +units=m"),n.WGS84=n["EPSG:4326"],n["EPSG:3785"]=n["EPSG:3857"],n.GOOGLE=n["EPSG:3857"],n["EPSG:900913"]=n["EPSG:3857"],n["EPSG:102113"]=n["EPSG:3857"]}var di=1,pi=2,Hi=3,V1=4,Go=5,Wh=6378137,W1=6356752314e-3,qh=.0066943799901413165,Es=484813681109536e-20,Z=Math.PI/2,q1=.16666666666666666,X1=.04722222222222222,$1=.022156084656084655,at=1e-10,fe=.017453292519943295,ze=57.29577951308232,Yt=Math.PI/4,Vs=Math.PI*2,ve=3.14159265359,He={};He.greenwich=0;He.lisbon=-9.131906111111;He.paris=2.337229166667;He.bogota=-74.080916666667;He.madrid=-3.687938888889;He.rome=12.452333333333;He.bern=7.439583333333;He.jakarta=106.807719444444;He.ferro=-17.666666666667;He.brussels=4.367975;He.stockholm=18.058277777778;He.athens=23.7163375;He.oslo=10.722916666667;const j1={mm:{to_meter:.001},cm:{to_meter:.01},ft:{to_meter:.3048},"us-ft":{to_meter:1200/3937},fath:{to_meter:1.8288},kmi:{to_meter:1852},"us-ch":{to_meter:20.1168402336805},"us-mi":{to_meter:1609.34721869444},km:{to_meter:1e3},"ind-ft":{to_meter:.30479841},"ind-yd":{to_meter:.91439523},mi:{to_meter:1609.344},yd:{to_meter:.9144},ch:{to_meter:20.1168},link:{to_meter:.201168},dm:{to_meter:.1},in:{to_meter:.0254},"ind-ch":{to_meter:20.11669506},"us-in":{to_meter:.025400050800101},"us-yd":{to_meter:.914401828803658}};var Xh=/[\s_\-\/\(\)]/g;function $n(n,t){if(n[t])return n[t];for(var e=Object.keys(n),i=t.toLowerCase().replace(Xh,""),s=-1,r,a;++s<e.length;)if(r=e[s],a=r.toLowerCase().replace(Xh,""),a===i)return n[r]}function Bo(n){var t={},e=n.split("+").map(function(o){return o.trim()}).filter(function(o){return o}).reduce(function(o,l){var h=l.split("=");return h.push(!0),o[h[0].toLowerCase()]=h[1],o},{}),i,s,r,a={proj:function(o){t.projName=["lonlat","latlon","latlong"].includes(o)?"longlat":o},datum:"datumCode",rf:function(o){t.rf=parseFloat(o)},lat_0:function(o){t.lat0=o*fe},lat_1:function(o){t.lat1=o*fe},lat_2:function(o){t.lat2=o*fe},lat_ts:function(o){t.lat_ts=o*fe},lon_0:function(o){t.long0=o*fe},lon_wrap:function(o){t.long_wrap=parseFloat(o)*fe},lon_1:function(o){t.long1=o*fe},lon_2:function(o){t.long2=o*fe},alpha:function(o){t.alpha=parseFloat(o)*fe},gamma:function(o){t.rectified_grid_angle=parseFloat(o)*fe},lonc:function(o){t.longc=o*fe},x_0:function(o){t.x0=parseFloat(o)},y_0:function(o){t.y0=parseFloat(o)},h_0:function(o){t.h=parseFloat(o)},k_0:function(o){t.k0=parseFloat(o)},k:function(o){t.k0=parseFloat(o)},a:function(o){t.a=parseFloat(o)},b:function(o){t.b=parseFloat(o)},r:function(o){t.a=t.b=parseFloat(o)},r_a:function(){t.R_A=!0},zone:function(o){t.zone=parseInt(o,10)},south:function(){t.utmSouth=!0},hyperbolic:function(){t.hyperbolic=!0},towgs84:function(o){t.datum_params=o.split(",").map(function(l){return parseFloat(l)})},to_meter:function(o){t.to_meter=parseFloat(o)},units:function(o){t.units=o;var l=$n(j1,o);l&&(t.to_meter=l.to_meter)},from_greenwich:function(o){t.from_greenwich=o*fe},pm:function(o){var l=$n(He,o);t.from_greenwich=(l||parseFloat(o))*fe},nadgrids:function(o){o==="@null"?t.datumCode="none":t.nadgrids=o},axis:function(o){var l="ewnsud";o.length===3&&l.indexOf(o.substr(0,1))!==-1&&l.indexOf(o.substr(1,1))!==-1&&l.indexOf(o.substr(2,1))!==-1&&(t.axis=o)},approx:function(){t.approx=!0},over:function(){t.over=!0}};for(i in e)s=e[i],i in a?(r=a[i],typeof r=="function"?r(s):t[r]=s):t[i]=s;return typeof t.datumCode=="string"&&t.datumCode!=="WGS84"&&(t.datumCode=t.datumCode.toLowerCase()),t.projStr=n,t}var Y1=.017453292519943295;function Vi(n){return n*Y1}function mu(n){return/^(equirectangular|equidistant[ _]cylindrical)/i.test(n||"")}function _u(n){const t=(n.projName||"").toLowerCase().replace(/_/g," ");n.long0===void 0&&n.longc!==void 0&&(n.long0=n.longc),!n.lat_ts&&n.lat1&&(t==="stereographic south pole"||t==="polar stereographic (variant b)")?(n.lat0=Vi(n.lat1>0?90:-90),n.lat_ts=n.lat1,delete n.lat1):!n.lat_ts&&n.lat0&&(t==="polar stereographic"||t==="polar stereographic (variant a)")?(n.lat_ts=n.lat0,n.lat0=Vi(n.lat0>0?90:-90),delete n.lat1):n.lat_ts===void 0&&n.lat1!==void 0&&mu(n.projName)&&(n.lat_ts=n.lat1,delete n.lat1)}class K1{static getId(t){const e=t.find(i=>Array.isArray(i)&&i[0]==="ID");return e&&e.length>=3?{authority:e[1],code:this.parseCode(e[2])}:null}static parseCode(t){return/^-?\d+$/.test(t)?parseInt(t,10):t}static convertUnit(t,e="unit"){if(!t||t.length<3)return{type:e,name:"unknown",conversion_factor:null};const i=t[1],s=parseFloat(t[2])||null,r=t.find(o=>Array.isArray(o)&&o[0]==="ID"),a=r?{authority:r[1],code:this.parseCode(r[2])}:null;return{type:e,name:i,conversion_factor:s,id:a}}static convertAxis(t){const e=t[1]||"Unknown";let i;const s=e.match(/^\((.)\)$/);if(s){const h=s[1].toUpperCase();if(h==="E")i="east";else if(h==="N")i="north";else if(h==="U")i="up";else if(t[2])i=t[2];else throw new Error(`Unknown axis abbreviation: ${h}`)}else i=t[2]||"unknown";const r=t.find(h=>Array.isArray(h)&&h[0]==="ORDER"),a=r?parseInt(r[1],10):null,o=t.find(h=>Array.isArray(h)&&(h[0]==="LENGTHUNIT"||h[0]==="ANGLEUNIT"||h[0]==="SCALEUNIT")),l=this.convertUnit(o);return{name:e,direction:i,unit:l,order:a}}static extractAxes(t){return t.filter(e=>Array.isArray(e)&&e[0]==="AXIS").map(e=>this.convertAxis(e)).sort((e,i)=>(e.order||0)-(i.order||0))}static convertPrimeMeridianLongitude(t,e){const i=parseFloat(t[2]),s=t.find(a=>Array.isArray(a)&&(a[0]==="ANGLEUNIT"||a[0]==="UNIT"))||e,r=this.convertUnit(s,"AngularUnit");return!r.conversion_factor||Math.abs(r.conversion_factor/Vi(1)-1)<1e-9?i:{value:i,unit:r}}static convert(t,e={}){switch(t[0]){case"PROJCRS":e.type="ProjectedCRS",e.name=t[1];const i=t.find(_=>Array.isArray(_)&&(_[0]==="BASEGEOGCRS"||_[0]==="BASEGEODCRS"));e.base_crs=i?this.convert(i):null,e.conversion=t.find(_=>Array.isArray(_)&&_[0]==="CONVERSION")?this.convert(t.find(_=>Array.isArray(_)&&_[0]==="CONVERSION")):null;const s=t.find(_=>Array.isArray(_)&&_[0]==="CS");s&&(e.coordinate_system={subtype:s[1],axis:this.extractAxes(t)});const r=t.find(_=>Array.isArray(_)&&_[0]==="LENGTHUNIT");if(r){const _=this.convertUnit(r);e.coordinate_system.unit=_}e.id=this.getId(t);break;case"BASEGEOGCRS":case"BASEGEODCRS":case"GEOGCRS":case"GEODCRS":e.type=t[0]==="GEODCRS"?"GeodeticCRS":"GeographicCRS",e.name=t[1];const a=t.find(_=>Array.isArray(_)&&(_[0]==="DATUM"||_[0]==="ENSEMBLE"));if(a){const _=this.convert(a);a[0]==="ENSEMBLE"?e.datum_ensemble=_:e.datum=_;const m=t.find(p=>Array.isArray(p)&&p[0]==="PRIMEM");m&&m[1]!=="Greenwich"&&(_.prime_meridian={name:m[1],longitude:this.convertPrimeMeridianLongitude(m,t.find(p=>Array.isArray(p)&&p[0]==="ANGLEUNIT"))})}const o=t.find(_=>Array.isArray(_)&&_[0]==="CS");e.coordinate_system={subtype:o?o[1]:"ellipsoidal",axis:this.extractAxes(t)},e.id=this.getId(t);break;case"DATUM":e.type="GeodeticReferenceFrame",e.name=t[1],e.ellipsoid=t.find(_=>Array.isArray(_)&&_[0]==="ELLIPSOID")?this.convert(t.find(_=>Array.isArray(_)&&_[0]==="ELLIPSOID")):null;break;case"ENSEMBLE":e.type="DatumEnsemble",e.name=t[1],e.members=t.filter(_=>Array.isArray(_)&&_[0]==="MEMBER").map(_=>({type:"DatumEnsembleMember",name:_[1],id:this.getId(_)}));const l=t.find(_=>Array.isArray(_)&&_[0]==="ENSEMBLEACCURACY");l&&(e.accuracy=parseFloat(l[1]));const h=t.find(_=>Array.isArray(_)&&_[0]==="ELLIPSOID");h&&(e.ellipsoid=this.convert(h)),e.id=this.getId(t);break;case"ELLIPSOID":e.type="Ellipsoid",e.name=t[1],e.semi_major_axis=parseFloat(t[2]),e.inverse_flattening=parseFloat(t[3]);const u=t.find(_=>Array.isArray(_)&&_[0]==="LENGTHUNIT");u&&this.convert(u,e);break;case"CONVERSION":e.type="Conversion",e.name=t[1],e.method=t.find(_=>Array.isArray(_)&&_[0]==="METHOD")?this.convert(t.find(_=>Array.isArray(_)&&_[0]==="METHOD")):null,e.parameters=t.filter(_=>Array.isArray(_)&&_[0]==="PARAMETER").map(_=>this.convert(_));break;case"METHOD":e.type="Method",e.name=t[1],e.id=this.getId(t);break;case"PARAMETER":e.type="Parameter",e.name=t[1],e.value=parseFloat(t[2]),e.unit=this.convertUnit(t.find(_=>Array.isArray(_)&&(_[0]==="LENGTHUNIT"||_[0]==="ANGLEUNIT"||_[0]==="SCALEUNIT"))),e.id=this.getId(t);break;case"COMPOUNDCRS":e.type="CompoundCRS",e.name=t[1],e.components=t.slice(2).filter(_=>Array.isArray(_)&&_[0].endsWith("CRS")).map(_=>this.convert(_)),e.id=this.getId(t);break;case"BOUNDCRS":e.type="BoundCRS";const c=t.find(_=>Array.isArray(_)&&_[0]==="SOURCECRS");if(c){const _=c.find(m=>Array.isArray(m));e.source_crs=_?this.convert(_):null}const f=t.find(_=>Array.isArray(_)&&_[0]==="TARGETCRS");if(f){const _=f.find(m=>Array.isArray(m));e.target_crs=_?this.convert(_):null}const d=t.find(_=>Array.isArray(_)&&_[0]==="ABRIDGEDTRANSFORMATION");d?e.transformation=this.convert(d):e.transformation=null;break;case"ABRIDGEDTRANSFORMATION":if(e.type="Transformation",e.name=t[1],e.method=t.find(_=>Array.isArray(_)&&_[0]==="METHOD")?this.convert(t.find(_=>Array.isArray(_)&&_[0]==="METHOD")):null,e.parameters=t.filter(_=>Array.isArray(_)&&(_[0]==="PARAMETER"||_[0]==="PARAMETERFILE")).map(_=>{if(_[0]==="PARAMETER")return this.convert(_);if(_[0]==="PARAMETERFILE")return{name:_[1],value:_[2],id:{authority:"EPSG",code:8656}}}),e.parameters.length===7){const _=e.parameters[6];_.name==="Scale difference"&&!_.unit.conversion_factor&&(_.value=Math.round((_.value-1)*1e12)/1e6,_.unit={type:"ScaleUnit",name:"parts per million",conversion_factor:1e-6,id:null})}e.id=this.getId(t);break;case"AXIS":e.coordinate_system||(e.coordinate_system={type:"unspecified",axis:[]}),e.coordinate_system.axis.push(this.convertAxis(t));break;case"LENGTHUNIT":const g=this.convertUnit(t,"LinearUnit");e.coordinate_system&&e.coordinate_system.axis&&e.coordinate_system.axis.forEach(_=>{_.unit||(_.unit=g)}),g.conversion_factor&&g.conversion_factor!==1&&e.semi_major_axis&&(e.semi_major_axis={value:e.semi_major_axis,unit:g});break;default:e.keyword=t[0];break}return e}}function gu(n){n[0]=n[0].toUpperCase();for(var t=1;t<n.length;t++)Array.isArray(n[t])&&gu(n[t])}var Z1={GEODETICCRS:"GEODCRS",GEOGRAPHICCRS:"GEOGCRS",PROJECTEDCRS:"PROJCRS",GEODETICDATUM:"DATUM",TRF:"DATUM",SPHEROID:"ELLIPSOID",PRIMEMERIDIAN:"PRIMEM",PROJECTION:"METHOD",VERTICALCRS:"VERTCRS",VERTICALDATUM:"VDATUM",VRF:"VDATUM",ENGINEERINGCRS:"ENGCRS",ENGINEERINGDATUM:"EDATUM",PARAMETRICDATUM:"PDATUM",TIMEDATUM:"TDATUM",TEMPORALQUANTITY:"TIMEUNIT"};function vu(n){n[0]=Z1[n[0]]||n[0];for(var t=1;t<n.length;t++)Array.isArray(n[t])&&vu(n[t])}function J1(n){return gu(n),vu(n),K1.convert(n)}function Q1(n){const t=n.toUpperCase();return t.includes("PROJCRS")||t.includes("GEOGCRS")||t.includes("BOUNDCRS")||t.includes("VERTCRS")||t.includes("LENGTHUNIT")||t.includes("ANGLEUNIT")||t.includes("SCALEUNIT")?"WKT2":(t.includes("PROJCS")||t.includes("GEOGCS")||t.includes("LOCAL_CS")||t.includes("VERT_CS")||t.includes("UNIT"),"WKT1")}var Ws=1,Mu=2,xu=3,Br=4,yu=5,_l=-1,tv=/\s/,ev=/[A-Za-z]/,nv=/[A-Za-z84_]/,Yr=/[,\])]/,Su=/[\d\.Ee\-\+]/;function Nn(n){if(typeof n!="string")throw new Error("not a string");this.text=n.trim(),this.level=0,this.place=0,this.root=null,this.stack=[],this.currentObject=null,this.state=Ws}Nn.prototype.readCharicter=function(){var n=this.text[this.place++];if(this.state!==Br)for(;tv.test(n);){if(this.place>=this.text.length)return;n=this.text[this.place++]}switch(this.state){case Ws:return this.neutral(n);case Mu:return this.keyword(n);case Br:return this.quoted(n);case yu:return this.afterquote(n);case xu:return this.number(n);case _l:return}};Nn.prototype.afterquote=function(n){if(n==='"'){this.word+='"',this.state=Br;return}if(Yr.test(n)){this.word=this.word.trim(),this.afterItem(n);return}throw new Error(`havn't handled "`+n+'" in afterquote yet, index '+this.place)};Nn.prototype.afterItem=function(n){if(n===","){this.word!==null&&this.currentObject.push(this.word),this.word=null,this.state=Ws;return}if(n==="]"||n===")"){this.level--,this.word!==null&&(this.currentObject.push(this.word),this.word=null),this.state=Ws,this.currentObject=this.stack.pop(),this.currentObject||(this.state=_l);return}};Nn.prototype.number=function(n){if(Su.test(n)){this.word+=n;return}if(Yr.test(n)){this.word=parseFloat(this.word),this.afterItem(n);return}throw new Error(`havn't handled "`+n+'" in number yet, index '+this.place)};Nn.prototype.quoted=function(n){if(n==='"'){this.state=yu;return}this.word+=n};Nn.prototype.keyword=function(n){if(nv.test(n)){this.word+=n;return}if(n==="["||n==="("){var t=[];t.push(this.word),this.level++,this.root===null?this.root=t:this.currentObject.push(t),this.stack.push(this.currentObject),this.currentObject=t,this.state=Ws;return}if(Yr.test(n)){this.afterItem(n);return}throw new Error(`havn't handled "`+n+'" in keyword yet, index '+this.place)};Nn.prototype.neutral=function(n){if(ev.test(n)){this.word=n,this.state=Mu;return}if(n==='"'){this.word="",this.state=Br;return}if(Su.test(n)){this.word=n,this.state=xu;return}if(Yr.test(n)){this.afterItem(n);return}throw new Error(`havn't handled "`+n+'" in neutral yet, index '+this.place)};Nn.prototype.output=function(){for(;this.place<this.text.length;)this.readCharicter();if(this.state===_l)return this.root;throw new Error('unable to parse string "'+this.text+'". State is '+this.state)};function iv(n){var t=new Nn(n);return t.output()}function Fa(n,t,e){Array.isArray(t)&&(e.unshift(t),t=null);var i=t?{}:n,s=e.reduce(function(r,a){return Ui(a,r),r},i);t&&(n[t]=s)}function Ui(n,t){if(!Array.isArray(n)){t[n]=!0;return}var e=n.shift();if(e==="PARAMETER"&&(e=n.shift()),n.length===1){if(Array.isArray(n[0])){t[e]={},Ui(n[0],t[e]);return}t[e]=n[0];return}if(!n.length){t[e]=!0;return}if(e==="TOWGS84"){t[e]=n;return}if(e==="AXIS"){e in t||(t[e]=[]),t[e].push(n);return}Array.isArray(e)||(t[e]={});var i;switch(e){case"UNIT":case"PRIMEM":case"VERT_DATUM":t[e]={name:n[0].toLowerCase(),convert:n[1]},n.length===3&&Ui(n[2],t[e]);return;case"SPHEROID":case"ELLIPSOID":t[e]={name:n[0],a:n[1],rf:n[2]},n.length===4&&Ui(n[3],t[e]);return;case"EDATUM":case"ENGINEERINGDATUM":case"LOCAL_DATUM":case"DATUM":case"VERT_CS":case"VERTCRS":case"VERTICALCRS":n[0]=["name",n[0]],Fa(t,e,n);return;case"COMPD_CS":case"COMPOUNDCRS":case"FITTED_CS":case"PROJECTEDCRS":case"PROJCRS":case"GEOGCS":case"GEOCCS":case"PROJCS":case"LOCAL_CS":case"GEODCRS":case"GEODETICCRS":case"GEODETICDATUM":case"ENGCRS":case"ENGINEERINGCRS":n[0]=["name",n[0]],Fa(t,e,n),t[e].type=e;return;default:for(i=-1;++i<n.length;)if(!Array.isArray(n[i]))return Ui(n,t[e]);return Fa(t,e,n)}}function $h(n){let t={units:null,to_meter:void 0};return typeof n=="string"?(t.units=n.toLowerCase(),t.units==="metre"&&(t.units="meter"),t.units==="meter"&&(t.to_meter=1)):n&&n.name&&(t.units=n.name.toLowerCase(),t.units==="metre"&&(t.units="meter"),t.to_meter=n.conversion_factor),t}function zo(n){return typeof n=="object"?n.value*n.unit.conversion_factor:n}function jh(n){return typeof n!="object"?n*Math.PI/180:n.unit==="degree"?n.value*Math.PI/180:zo(n)}const Oa=Math.PI/648e3,Yh=[1,1,1,Oa,Oa,Oa,1e-6];function sv(n,t){const e=n.unit,i=e&&typeof e=="object"?e.conversion_factor:e==="degree"?Math.PI/180:e==="metre"||e==="unity"?1:null;return i&&t<Yh.length?n.value*i/Yh[t]:n.value}function rv(n){return n?n.id&&n.id.authority==="EPSG"?[9607,1032,1038].includes(Number(n.id.code)):/^Coordinate Frame rotation\b/i.test(n.name):!1}function Kh(n,t){n.ellipsoid.radius?(t.a=n.ellipsoid.radius,t.rf=0):(t.a=zo(n.ellipsoid.semi_major_axis),n.ellipsoid.inverse_flattening!==void 0?t.rf=n.ellipsoid.inverse_flattening:n.ellipsoid.semi_major_axis!==void 0&&n.ellipsoid.semi_minor_axis!==void 0&&(t.rf=t.a/(t.a-zo(n.ellipsoid.semi_minor_axis))))}function Eu(n){return n.type==="BoundCRS"?!!n.source_crs&&Eu(n.source_crs):n.type==="GeodeticCRS"?!n.coordinate_system||n.coordinate_system.subtype!=="Cartesian":n.type==="GeographicCRS"||n.type==="ProjectedCRS"}function bs(n,t={}){if(!n||typeof n!="object")return n;if(n.type==="CompoundCRS"){const e=(n.components||[]).find(Eu);return e?bs(e,t):t}if(n.type==="BoundCRS"){if(bs(n.source_crs,t),n.transformation){if(n.transformation.method&&n.transformation.method.name==="NTv2")t.nadgrids=n.transformation.parameters[0].value;else if(t.datum_params=n.transformation.parameters.map(sv),t.datum_params.length>=6&&rv(n.transformation.method))for(let e=3;e<6;++e)t.datum_params[e]=-t.datum_params[e]}return t}return Object.keys(n).forEach(e=>{const i=n[e];if(i!==null)switch(e){case"name":if(t.srsCode)break;t.name=i,t.srsCode=i;break;case"type":i==="GeographicCRS"?t.projName="longlat":i==="GeodeticCRS"?n.coordinate_system&&n.coordinate_system.subtype==="Cartesian"?t.projName="geocent":t.projName="longlat":i==="ProjectedCRS"&&n.conversion&&n.conversion.method&&(t.projName=n.conversion.method.name);break;case"datum":case"datum_ensemble":i.ellipsoid&&(t.ellps=i.ellipsoid.name,Kh(i,t)),i.prime_meridian&&(t.from_greenwich=jh(i.prime_meridian.longitude));break;case"ellipsoid":t.ellps=i.name,Kh(i,t);break;case"prime_meridian":t.long0=jh(i.longitude||0);break;case"coordinate_system":if(i.axis){const s={east:"e",north:"n",west:"w",south:"s",up:"u",down:"d",geocentricx:"e",geocentricy:"n",geocentricz:"u"},r=i.axis.map(a=>s[a.direction.toLowerCase()]);if(r.every(Boolean)&&(t.axis=r.join(""),t.axis.length===2&&(t.axis+="u")),i.unit){const{units:a,to_meter:o}=$h(i.unit);t.units=a,t.to_meter=o}else if(i.axis[0]&&i.axis[0].unit){const{units:a,to_meter:o}=$h(i.axis[0].unit);t.units=a,t.to_meter=o}}break;case"id":i.authority&&i.code&&(t.title=i.authority+":"+i.code);break;case"conversion":i.method&&i.method.name&&(t.projName=i.method.name),i.parameters&&i.parameters.forEach(s=>{const r=s.name.toLowerCase().replace(/\s+/g,"_"),a=s.value;s.unit&&s.unit.conversion_factor?t[r]=a*s.unit.conversion_factor:s.unit==="degree"?t[r]=a*Math.PI/180:t[r]=a});break;case"unit":i.name&&(t.units=i.name.toLowerCase(),t.units==="metre"&&(t.units="meter")),i.conversion_factor&&(t.to_meter=i.conversion_factor);break;case"base_crs":bs(i,t),t.datumCode=i.id?i.id.authority+"_"+i.id.code:i.name;break}}),!t.datumCode&&(n.type==="GeographicCRS"||n.type==="GeodeticCRS")&&n.id&&(t.datumCode=n.id.authority+"_"+n.id.code),t.latitude_of_false_origin!==void 0&&(t.lat0=t.latitude_of_false_origin),t.longitude_of_false_origin!==void 0&&(t.long0=t.longitude_of_false_origin),t.latitude_of_standard_parallel!==void 0&&(t.lat0=t.latitude_of_standard_parallel,t.lat1=t.latitude_of_standard_parallel),t.latitude_of_1st_standard_parallel!==void 0&&(t.lat1=t.latitude_of_1st_standard_parallel),t.latitude_of_2nd_standard_parallel!==void 0&&(t.lat2=t.latitude_of_2nd_standard_parallel),t.latitude_of_projection_centre!==void 0&&(t.lat0=t.latitude_of_projection_centre),t.longitude_of_projection_centre!==void 0&&(t.longc=t.longitude_of_projection_centre),t.easting_at_false_origin!==void 0&&(t.x0=t.easting_at_false_origin),t.northing_at_false_origin!==void 0&&(t.y0=t.northing_at_false_origin),t.latitude_of_natural_origin!==void 0&&(t.lat0=t.latitude_of_natural_origin),t.longitude_of_natural_origin!==void 0&&(t.long0=t.longitude_of_natural_origin),t.longitude_of_origin!==void 0&&(t.long0=t.longitude_of_origin),t.false_easting!==void 0&&(t.x0=t.false_easting),t.easting_at_projection_centre&&(t.x0=t.easting_at_projection_centre),t.false_northing!==void 0&&(t.y0=t.false_northing),t.northing_at_projection_centre&&(t.y0=t.northing_at_projection_centre),t.projection_plane_origin_height!==void 0&&(t.h=t.projection_plane_origin_height),t.satellite_height!==void 0&&(t.h=t.satellite_height),t.viewpoint_height!==void 0&&(t.h=t.viewpoint_height),t.standard_parallel_1!==void 0&&(t.lat1=t.standard_parallel_1),t.standard_parallel_2!==void 0&&(t.lat2=t.standard_parallel_2),t.scale_factor_at_natural_origin!==void 0&&(t.k0=t.scale_factor_at_natural_origin),t.scale_factor_at_projection_centre!==void 0&&(t.k0=t.scale_factor_at_projection_centre),t.scale_factor_on_pseudo_standard_parallel!==void 0&&(t.k0=t.scale_factor_on_pseudo_standard_parallel),t.azimuth!==void 0&&(t.alpha=t.azimuth),t.azimuth_at_projection_centre!==void 0&&(t.alpha=t.azimuth_at_projection_centre),t.angle_from_rectified_to_skew_grid&&(t.rectified_grid_angle=t.angle_from_rectified_to_skew_grid),t.long0===void 0&&t.central_meridian!==void 0&&(t.long0=t.central_meridian),t.lat0===void 0&&t.latitude_of_origin!==void 0&&(t.lat0=t.latitude_of_origin),t.lat0===void 0&&t.latitude_of_center!==void 0&&(t.lat0=t.latitude_of_center),t.longc===void 0&&t.longitude_of_center!==void 0&&(t.longc=t.longitude_of_center),t.k0===void 0&&t.scale_factor!==void 0&&(t.k0=t.scale_factor),_u(t),t}var av=["PROJECTEDCRS","PROJCRS","GEOGCS","GEOCCS","PROJCS","LOCAL_CS","GEODCRS","GEODETICCRS","GEODETICDATUM","ENGCRS","ENGINEERINGCRS"],ov=["projName","axis","units","to_meter","datumCode","datum_params","nadgrids","ellps","from_greenwich","a","rf","sphere","k0","x0","y0","long0","longc","lat0","lat1","lat2","lat_ts","alpha","rectified_grid_angle"];function lv(n,t){var e=t[0],i=t[1];!(e in n)&&i in n&&(n[e]=n[i],t.length===3&&(n[e]=t[2](n[e])))}function bu(n){for(var t=Object.keys(n),e=0,i=t.length;e<i;++e){var s=t[e];av.indexOf(s)!==-1&&hv(n[s]),typeof n[s]=="object"&&bu(n[s])}}function hv(n){if(n.AUTHORITY){var t=Object.keys(n.AUTHORITY)[0];t&&t in n.AUTHORITY&&(n.title=t+":"+n.AUTHORITY[t])}if(n.type==="GEOGCS"?n.projName="longlat":n.type==="LOCAL_CS"?(n.projName="identity",n.local=!0):typeof n.PROJECTION=="object"?n.projName=Object.keys(n.PROJECTION)[0]:n.projName=n.PROJECTION,n.AXIS){for(var e="",i=0,s=n.AXIS.length;i<s;++i){var r=[n.AXIS[i][0].toLowerCase(),n.AXIS[i][1].toLowerCase()];r[0].indexOf("north")!==-1||(r[0]==="y"||r[0]==="lat")&&r[1]==="north"?e+="n":r[0].indexOf("south")!==-1||(r[0]==="y"||r[0]==="lat")&&r[1]==="south"?e+="s":r[0].indexOf("east")!==-1||(r[0]==="x"||r[0]==="lon")&&r[1]==="east"?e+="e":(r[0].indexOf("west")!==-1||(r[0]==="x"||r[0]==="lon")&&r[1]==="west")&&(e+="w")}e.length===2&&(e+="u"),e.length===3&&(n.axis=e)}n.UNIT&&(n.units=n.UNIT.name.toLowerCase(),n.units==="metre"&&(n.units="meter"),n.UNIT.convert&&(n.type==="GEOGCS"?n.DATUM&&n.DATUM.SPHEROID&&(n.to_meter=n.UNIT.convert*n.DATUM.SPHEROID.a):n.to_meter=n.UNIT.convert));var a=n.GEOGCS;n.type==="GEOGCS"&&(a=n),a&&(a.PRIMEM&&a.PRIMEM.convert&&(n.from_greenwich=Vi(a.PRIMEM.convert)),a.DATUM?n.datumCode=a.DATUM.name.toLowerCase():n.datumCode=a.name.toLowerCase(),n.datumCode.slice(0,2)==="d_"&&(n.datumCode=n.datumCode.slice(2)),n.datumCode==="new_zealand_1949"&&(n.datumCode="nzgd49"),(n.datumCode==="wgs_1984"||n.datumCode==="world_geodetic_system_1984")&&(n.PROJECTION==="Mercator_Auxiliary_Sphere"&&(n.sphere=!0),n.datumCode="wgs84"),n.datumCode==="belge_1972"&&(n.datumCode="rnb72"),a.DATUM&&a.DATUM.SPHEROID&&(n.ellps=a.DATUM.SPHEROID.name.replace("_19","").replace(/[Cc]larke\_18/,"clrk"),n.ellps.toLowerCase().slice(0,13)==="international"&&(n.ellps="intl"),n.a=a.DATUM.SPHEROID.a,n.rf=parseFloat(a.DATUM.SPHEROID.rf)),a.DATUM&&a.DATUM.TOWGS84&&(n.datum_params=a.DATUM.TOWGS84),~n.datumCode.indexOf("osgb_1936")&&(n.datumCode="osgb36"),~n.datumCode.indexOf("osni_1952")&&(n.datumCode="osni52"),(~n.datumCode.indexOf("tm65")||~n.datumCode.indexOf("geodetic_datum_of_1965"))&&(n.datumCode="ire65"),n.datumCode==="ch1903+"&&(n.datumCode="ch1903"),~n.datumCode.indexOf("israel")&&(n.datumCode="isr93")),n.b&&!isFinite(n.b)&&(n.b=n.a);var o=a&&a.UNIT&&a.UNIT.convert,l=o&&Math.abs(o/Vi(1)-1)>1e-9?function(f){return f*o}:Vi;n.rectified_grid_angle&&(n.rectified_grid_angle=l(n.rectified_grid_angle));function h(f){var d=n.to_meter||1;return f*d}var u=function(f){return lv(n,f)},c=[["standard_parallel_1","Standard_Parallel_1"],["standard_parallel_1","Latitude of 1st standard parallel"],["standard_parallel_2","Standard_Parallel_2"],["standard_parallel_2","Latitude of 2nd standard parallel"],["false_easting","False_Easting"],["false_easting","False easting"],["false-easting","Easting at false origin"],["false_northing","False_Northing"],["false_northing","False northing"],["false_northing","Northing at false origin"],["central_meridian","Central_Meridian"],["central_meridian","Longitude of natural origin"],["central_meridian","Longitude of false origin"],["latitude_of_origin","Latitude_Of_Origin"],["latitude_of_origin","Central_Parallel"],["latitude_of_origin","Latitude of natural origin"],["latitude_of_origin","Latitude of false origin"],["scale_factor","Scale_Factor"],["k0","scale_factor"],["latitude_of_center","Latitude_Of_Center"],["latitude_of_center","Latitude_of_center"],["lat0","latitude_of_center",l],["longitude_of_center","Longitude_Of_Center"],["longitude_of_center","Longitude_of_center"],["longc","longitude_of_center",l],["x0","false_easting",h],["y0","false_northing",h],["long0","central_meridian",l],["lat0","latitude_of_origin",l],["lat1","standard_parallel_1",l],["lat2","standard_parallel_2",l],["h","Height",h],["azimuth","Azimuth"],["alpha","azimuth",l],["srsCode","name"]];c.forEach(u),mu(n.projName)||u(["lat0","standard_parallel_1",l]),_u(n)}function zr(n){if(typeof n=="object")return bs(n);const t=Q1(n);var e=iv(n);if(t==="WKT2"){const o=J1(e);return bs(o)}var i=e[0],s={};Ui(e,s),bu(s);var r=s[i];if(i==="COMPD_CS"){var a=r.PROJCS||r.GEOGCS;a&&ov.forEach(function(o){o in a&&(r[o]=a[o])})}return r}function Se(n){var t=this;if(arguments.length===2){var e=arguments[1];typeof e=="string"?e.charAt(0)==="+"?Se[n]=Bo(arguments[1]):Se[n]=zr(arguments[1]):e&&typeof e=="object"&&!("projName"in e)?Se[n]=zr(arguments[1]):(Se[n]=e,e||delete Se[n])}else if(arguments.length===1){if(Array.isArray(n))return n.map(function(i){return Array.isArray(i)?Se.apply(t,i):Se(i)});if(typeof n=="string"){if(n in Se)return Se[n]}else"EPSG"in n?Se["EPSG:"+n.EPSG]=n:"ESRI"in n?Se["ESRI:"+n.ESRI]=n:"IAU2000"in n?Se["IAU2000:"+n.IAU2000]=n:console.log(n);return}}H1(Se);function cv(n){return typeof n=="string"}function uv(n){return n in Se}function fv(n){return n.indexOf("+")!==0&&(n.indexOf("[")!==-1||n.indexOf("(")!==-1)||typeof n=="object"&&!("srsCode"in n)}var Zh=["3857","900913","3785","102113"];function dv(n){if(n.title)return n.title.toLowerCase().indexOf("epsg:")===0&&Zh.indexOf(n.title.substr(5))>-1;var t=$n(n,"authority");if(t){var e=$n(t,"epsg");return e&&Zh.indexOf(e)>-1}}function pv(n){var t=$n(n,"extension");if(t)return $n(t,"proj4")}function mv(n){return n[0]==="+"}function _v(n){let t;if(cv(n))if(uv(n))t=Se[n];else if(fv(n)){t=zr(n);var e=pv(t);e&&(t=Bo(e))}else mv(n)&&(t=Bo(n));else"projName"in n?t=n:t=zr(n);return t&&dv(t)?Se["EPSG:3857"]:t}function Jh(n,t){n=n||{};var e,i;if(!t)return n;for(i in t)e=t[i],e!==void 0&&(n[i]=e);return n}function yn(n,t,e){var i=n*t;return e/Math.sqrt(1-i*i)}function ke(n){return n<0?-1:1}function ot(n,t){return t||Math.abs(n)<=ve?n:n-ke(n)*Vs}function fn(n,t,e){var i=n*e,s=.5*n;return i=Math.pow((1-i)/(1+i),s),Math.tan(.5*(Z-t))/i}function qs(n,t){for(var e=.5*n,i,s,r=Z-2*Math.atan(t),a=0;a<=15;a++)if(i=n*Math.sin(r),s=Z-2*Math.atan(t*Math.pow((1-i)/(1+i),e))-r,r+=s,Math.abs(s)<=1e-10)return r;return-9999}function gv(){var n=this.b/this.a;this.es=1-n*n,this.e=Math.sqrt(this.es),this.lat_ts?this.sphere?this.k0=Math.cos(this.lat_ts):this.k0=yn(this.e,Math.sin(this.lat_ts),Math.cos(this.lat_ts)):this.k0||(this.k?this.k0=this.k:this.k0=1)}function vv(n){var t=n.x,e=n.y;if(e*ze>90&&e*ze<-90&&t*ze>180&&t*ze<-180)return null;var i,s;if(Math.abs(Math.abs(e)-Z)<=at)return null;if(this.sphere)i=this.x0+this.a*this.k0*ot(t-this.long0,this.over),s=this.y0+this.a*this.k0*Math.log(Math.tan(Yt+.5*e));else{var r=Math.sin(e),a=fn(this.e,e,r);i=this.x0+this.a*this.k0*ot(t-this.long0,this.over),s=this.y0-this.a*this.k0*Math.log(a)}return n.x=i,n.y=s,n}function Mv(n){var t=n.x-this.x0,e=n.y-this.y0,i,s;if(this.sphere)s=Z-2*Math.atan(Math.exp(-e/(this.a*this.k0)));else{var r=Math.exp(-e/(this.a*this.k0));if(s=qs(this.e,r),s===-9999)return null}return i=ot(this.long0+t/(this.a*this.k0),this.over),n.x=i,n.y=s,n}var xv=["Mercator","Popular Visualisation Pseudo Mercator","Mercator_1SP","Mercator_Auxiliary_Sphere","Mercator_Variant_A","merc"];const yv={init:gv,forward:vv,inverse:Mv,names:xv};function Sv(){}function Qh(n){return n}var Au=["longlat","identity","lonlat","latlon","latlong"];const Ev={init:Sv,forward:Qh,inverse:Qh,names:Au};var bv=[yv,Ev],ri={},Fi=[];function Tu(n,t){var e=Fi.length;return n.names?(Fi[e]=n,n.names.forEach(function(i){ri[i.toLowerCase()]=e}),this):(console.log(t),!0)}function js(n){return n.replace(/[-\(\)\s]+/g," ").trim().replace(/ /g,"_")}function Av(n){if(!n)return!1;var t=n.toLowerCase();if(typeof ri[t]<"u"&&Fi[ri[t]]||(t=js(t),t in ri&&Fi[ri[t]]))return Fi[ri[t]]}function Tv(){bv.forEach(Tu)}const wv={start:Tv,add:Tu,get:Av};var wu={MERIT:{a:6378137,rf:298.257,ellipseName:"MERIT 1983"},SGS85:{a:6378136,rf:298.257,ellipseName:"Soviet Geodetic System 85"},GRS80:{a:6378137,rf:298.257222101,ellipseName:"GRS 1980(IUGG, 1980)"},IAU76:{a:6378140,rf:298.257,ellipseName:"IAU 1976"},airy:{a:6377563396e-3,b:635625691e-2,ellipseName:"Airy 1830"},"APL4.9":{a:6378137,rf:298.25,ellipseName:"Appl. Physics. 1965"},NWL9D:{a:6378145,rf:298.25,ellipseName:"Naval Weapons Lab., 1965"},mod_airy:{a:6377340189e-3,b:6356034446e-3,ellipseName:"Modified Airy"},andrae:{a:637710443e-2,rf:300,ellipseName:"Andrae 1876 (Den., Iclnd.)"},danish:{a:63770192563e-4,rf:300,ellipseName:"Andrae 1876 (Denmark, Iceland)"},aust_SA:{a:6378160,rf:298.25,ellipseName:"Australian Natl & S. Amer. 1969"},GRS67:{a:6378160,rf:298.247167427,ellipseName:"GRS 67(IUGG 1967)"},GSK2011:{a:63781365e-1,rf:298.2564151,ellipseName:"GSK-2011"},bessel:{a:6377397155e-3,rf:299.1528128,ellipseName:"Bessel 1841"},bess_nam:{a:6377483865e-3,rf:299.1528128,ellipseName:"Bessel 1841 (Namibia)"},clrk66:{a:63782064e-1,b:63565838e-1,ellipseName:"Clarke 1866"},clrk80:{a:6378249145e-3,rf:293.4663,ellipseName:"Clarke 1880 mod."},clrk80ign:{a:63782492e-1,b:6356515,rf:293.4660213,ellipseName:"Clarke 1880 (IGN)"},clrk58:{a:6378293645208759e-9,rf:294.2606763692654,ellipseName:"Clarke 1858"},CPM:{a:63757387e-1,rf:334.29,ellipseName:"Comm. des Poids et Mesures 1799"},delmbr:{a:6376428,rf:311.5,ellipseName:"Delambre 1810 (Belgium)"},engelis:{a:637813605e-2,rf:298.2566,ellipseName:"Engelis 1985"},evrst30:{a:6377276345e-3,rf:300.8017,ellipseName:"Everest 1830"},evrst48:{a:6377304063e-3,rf:300.8017,ellipseName:"Everest 1948"},evrst56:{a:6377301243e-3,rf:300.8017,ellipseName:"Everest 1956"},evrst69:{a:6377295664e-3,rf:300.8017,ellipseName:"Everest 1969"},evrstSS:{a:6377298556e-3,rf:300.8017,ellipseName:"Everest (Sabah & Sarawak)"},fschr60:{a:6378166,rf:298.3,ellipseName:"Fischer (Mercury Datum) 1960"},fschr60m:{a:6378155,rf:298.3,ellipseName:"Fischer 1960"},fschr68:{a:6378150,rf:298.3,ellipseName:"Fischer 1968"},helmert:{a:6378200,rf:298.3,ellipseName:"Helmert 1906"},hough:{a:6378270,rf:297,ellipseName:"Hough"},intl:{a:6378388,rf:297,ellipseName:"International 1909 (Hayford)"},kaula:{a:6378163,rf:298.24,ellipseName:"Kaula 1961"},lerch:{a:6378139,rf:298.257,ellipseName:"Lerch 1979"},mprts:{a:6397300,rf:191,ellipseName:"Maupertius 1738"},new_intl:{a:63781575e-1,b:63567722e-1,ellipseName:"New International 1967"},plessis:{a:6376523,b:6355863,ellipseName:"Plessis 1817 (France)"},PZ90:{a:6378136,rf:298.25784,ellipseName:"PZ-90"},krass:{a:6378245,rf:298.3,ellipseName:"Krassovsky, 1942"},SEasia:{a:6378155,b:63567733205e-4,ellipseName:"Southeast Asia"},walbeck:{a:6376896,b:63558348467e-4,ellipseName:"Walbeck"},WGS60:{a:6378165,rf:298.3,ellipseName:"WGS 60"},WGS66:{a:6378145,rf:298.25,ellipseName:"WGS 66"},WGS72:{a:6378135,rf:298.26,ellipseName:"WGS 72"},WGS84:{a:6378137,rf:298.257223563,ellipseName:"WGS 84"},sphere:{a:6370997,b:6370997,ellipseName:"Normal Sphere (r=6370997)"}};const Rv=wu.WGS84;function Cv(n,t,e,i){var s=n*n,r=t*t,a=(s-r)/s,o=0;i?(n*=1-a*(q1+a*(X1+a*$1)),s=n*n,a=0):o=Math.sqrt(a);var l=(s-r)/r;return{es:a,e:o,ep2:l}}function Pv(n,t,e,i,s){if(!n){var r=$n(wu,i);r||(r=Rv),n=r.a,t=r.b,e=r.rf}return e&&!t&&(t=(1-1/e)*n),(e===0||Math.abs(n-t)<at)&&(s=!0,t=n),{a:n,b:t,rf:e,sphere:s}}var As={wgs84:{towgs84:"0,0,0",ellipse:"WGS84",datumName:"WGS84"},ch1903:{towgs84:"674.374,15.056,405.346",ellipse:"bessel",datumName:"swiss"},ggrs87:{towgs84:"-199.87,74.79,246.62",ellipse:"GRS80",datumName:"Greek_Geodetic_Reference_System_1987"},nad83:{towgs84:"0,0,0",ellipse:"GRS80",datumName:"North_American_Datum_1983"},nad27:{nadgrids:"@conus,@alaska,@ntv2_0.gsb,@ntv1_can.dat",ellipse:"clrk66",datumName:"North_American_Datum_1927"},potsdam:{towgs84:"598.1,73.7,418.2,0.202,0.045,-2.455,6.7",ellipse:"bessel",datumName:"Potsdam Rauenberg 1950 DHDN"},carthage:{towgs84:"-263.0,6.0,431.0",ellipse:"clrk80ign",datumName:"Carthage 1934 Tunisia"},hermannskogel:{towgs84:"577.326,90.129,463.919,5.137,1.474,5.297,2.4232",ellipse:"bessel",datumName:"Hermannskogel"},mgi:{towgs84:"577.326,90.129,463.919,5.137,1.474,5.297,2.4232",ellipse:"bessel",datumName:"Militar-Geographische Institut"},osni52:{towgs84:"482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",ellipse:"airy",datumName:"Irish National"},ire65:{towgs84:"482.530,-130.596,564.557,-1.042,-0.214,-0.631,8.15",ellipse:"mod_airy",datumName:"Ireland 1965"},rassadiran:{towgs84:"-133.63,-157.5,-158.62",ellipse:"intl",datumName:"Rassadiran"},nzgd49:{towgs84:"59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993",ellipse:"intl",datumName:"New Zealand Geodetic Datum 1949"},osgb36:{towgs84:"446.448,-125.157,542.060,0.1502,0.2470,0.8421,-20.4894",ellipse:"airy",datumName:"Ordnance Survey of Great Britain 1936"},s_jtsk:{towgs84:"589,76,480",ellipse:"bessel",datumName:"S-JTSK (Ferro)"},beduaram:{towgs84:"-106,-87,188",ellipse:"clrk80",datumName:"Beduaram"},gunung_segara:{towgs84:"-403,684,41",ellipse:"bessel",datumName:"Gunung Segara Jakarta"},rnb72:{towgs84:"106.869,-52.2978,103.724,-0.33657,0.456955,-1.84218,1",ellipse:"intl",datumName:"Reseau National Belge 1972"},amersfoort:{towgs84:"565.7381,50.4018,465.2904,-0.395026,0.330772,-1.876073,4.07244",ellipse:"bessel",datumName:"Amersfoort"}},tc={"213.11,9.37,-74.95":"EPSG_5451","-192.986,13.673,-39.309,-0.4099,-2.9332,2.6881,0.43":"IGNF_LURESG IGNF_LUREF IGNF_LURES IGNF_LUXGEO","-119.4248,-303.65872,-11.00061,1.164298,0.174458,1.096259,3.657065":"EPSG_4614","-499,-249,314":"EPSG_4615","-76.822,257.457,-12.817,2.136,-0.033,-2.392,-0.031":"ESRI_37241","-440.296,58.548,296.265,1.128,10.202,4.559,-0.438":"ESRI_37249","-511.151,-181.269,139.609,1.05,2.703,1.798,3.071":"ESRI_37245","24.9,-126.4,-93.2,-0.063,-0.247,-0.041,1.01":"EPSG_4178","-472.29,-5.63,-304.12,0.4362,-0.8374,0.2563,1.8984":"EPSG_4622","126.93,547.94,130.41,-2.7867,5.1612,-0.8584,13.8227":"EPSG_4625 IGNF_MART38 IGNF_MART38G IGNF_MART38GEO IGNF_MARTFD IGNF_MARTFDG","0.023,0.036,-0.068,0.00176,0.00912,-0.01136,0.00439":"EPSG_5252 EPSG_5250 EPSG_5251","597.1,71.4,412.1,0.894,0.068,-1.563,7.58":"EPSG_4314","-178.3,-316.7,-131.5,5.278,6.077,10.979,19.166":"EPSG_4282","-83.11,-97.38,-117.22,0.005693,-0.044698,0.044285,0.1218":"EPSG_4231","-239.749,88.181,30.488,0.263,0.082,1.211,2.229":"EPSG_4274","-180.624,-225.516,173.919,-0.81,-1.898,8.336,16.71006":"EPSG_4134","18.38,192.45,96.82,0.056,-0.142,-0.2,-0.0013":"EPSG_4254","-194.513,-63.978,-25.759,-3.4027,3.756,-3.352,-0.9175":"EPSG_4159","0.072,-0.507,-0.245,0.0183,-0.0003,0.007,-0.0093":"EPSG_4687 EPSG_4998 EPSG_4999","-83.58,-397.54,458.78,-17.595,-2.847,4.256,3.225":"EPSG_4227","599.4,72.4,419.2,-0.062,-0.022,-2.723,6.46":"EPSG_4746","612.4,77,440.2,-0.054,0.057,-2.797,2.55":"EPSG_4745","8.846,-4.394,-1.122,-0.00237,-0.146528,0.130428,0.783926":"EPSG_6311 EPSG_6309 EPSG_6310","565.7381,50.4018,465.2904,-0.395026,0.330772,-1.876073,4.07244":"EPSG_4289","-89.5,-93.8,-123.1,0,0,-0.156,1.2":"EPSG_4230","-123.02,-158.95,-168.47":"EPSG_4154","570.8,85.7,462.8,4.998,1.587,5.261,3.56":"EPSG_4156","482.5,-130.6,564.6,-1.042,-0.214,-0.631,8.15":"EPSG_4299 EPSG_4300 EPSG_4188","33.4,-146.6,-76.3,-0.359,-0.053,0.844,-0.84":"EPSG_4179","-106.8686,52.2978,-103.7239,0.3366,-0.457,1.8422,-1.2747":"EPSG_4313","163.511,127.533,-159.789,0,0,0.814,-0.6":"EPSG_4194","105,326,-102.5,0,0,0.814,-0.6":"EPSG_4195","-45,417,-3.5,0,0,0.814,-0.6":"EPSG_4196","-162.619,-276.959,-161.764,0.067753,-2.243648,-1.158828,-1.094246":"EPSG_4611","137.092,131.66,91.475,-1.9436,-11.5993,-4.3321,-7.4824":"EPSG_4633 IGNF_LIFOU56 IGNF_LIFOU56G","-408.809,366.856,-412.987,1.8842,-0.5308,2.1655,-121.0993":"EPSG_4641 IGNF_MARE53 IGNF_MARE53G","-480.26,-438.32,-643.429,16.3119,20.1721,-4.0349,-111.7002":"EPSG_4643","982.6087,552.753,-540.873,6.681627,-31.611492,-19.848161,16.805":"EPSG_4660","97.295,-263.247,310.882,-1.5999,0.8386,3.1409,13.3259":"EPSG_4662","577.88891,165.22205,391.18289,4.9145,-0.94729,-13.05098,7.78664":"EPSG_3906","-209.3622,-87.8162,404.6198,0.0046,3.4784,0.5805,-1.4547":"EPSG_4307","-76.269,-16.683,68.562,-6.275,10.536,-4.286,-13.686":"EPSG_6892","221.597,152.441,176.523,2.403,1.3893,0.884,11.4648":"EPSG_4690","218.769,150.75,176.75,3.5231,2.0037,1.288,10.9817":"EPSG_4691 IGNF_MOOREA87 IGNF_MOOREA87G IGNF_MOOREA87GEO","72.51,345.411,79.241,-1.5862,-0.8826,-0.5495,1.3653":"EPSG_4629","165.804,216.213,180.26,-0.6251,-0.4515,-0.0721,7.4111":"EPSG_4630","217.109,86.452,23.711,0.0183,-0.0003,0.007,-0.0093":"EPSG_4692","0,0,0,-0.008393,0.000749,-0.010276,0":"EPSG_9333 EPSG_9331 EPSG_9332","601.705,84.263,485.227,4.7354,1.3145,5.393,-2.3887":"EPSG_4312 EPSG_9266 EPSG_9267","-96.062,-82.428,-121.753,4.801,0.345,-1.376,1.496":"EPSG_4123","-124.45,183.74,44.64,-0.4384,0.5446,-0.9706,-2.1365":"EPSG_4309","-283.088,-70.693,117.445,-1.157,0.059,-0.652,-4.058":"ESRI_104106","-275.7224,94.7824,340.8944,-8.001,-4.42,-11.821,1":"EPSG_4281","0,0,4.5,0,0,0.554,0.2263":"EPSG_4322 EPSG_4720 EPSG_4984 EPSG_4985","0,0,1.9,0,0,0.814,-0.38":"EPSG_4324 EPSG_4986 EPSG_4987","43.822,-108.842,-119.585,1.455,-0.761,0.737,0.549":"EPSG_4284 ESRI_104135","446.448,-125.157,542.06,0.15,0.247,0.842,-20.489":"EPSG_4277","-282.1,-72.2,120,-1.529,0.145,-0.89,-4.46":"EPSG_4207 EPSG_4803","347.175,1077.618,2623.677,33.9058,-70.6776,9.4013,186.0647":"EPSG_4688","410.793,54.542,80.501,-2.5596,-2.3517,-0.6594,17.3218":"EPSG_4689","278.3,93,474.5,7.889,0.05,-6.61,6.21":"EPSG_4273 EPSG_4817","204.64,834.74,293.8":"EPSG_4240","426.62,142.62,460.09,4.98,4.49,-12.42,-17.1":"ESRI_104131","-104.1,-49.1,-9.9,0.971,-2.917,0.714,-11.68":"EPSG_4265 EPSG_4806","-111.92,-87.85,114.5,1.875,0.202,0.219,0.032":"EPSG_4263","-689.5937,623.84046,-65.93566,-0.02331,1.17094,-0.80054,5.88536":"EPSG_4298","-253.4392,-148.452,386.5267,0.15605,0.43,-0.1013,-0.0424":"EPSG_4270","-130,110,-13":"EPSG_4229","-55.5,-348,-229.2":"EPSG_4220","12.646,-155.176,-80.863":"EPSG_4214","-345,3,223":"EPSG_4232","-1.977,-13.06,-9.993,0.364,0.254,0.689,-1.037":"EPSG_4238","-170,33,326":"EPSG_4168","198,881,317":"EPSG_4131","-0.9738,1.9453,0.5486,0.027551,0.010049,0.011359,0":"EPSG_4152 EPSG_4956 EPSG_4957","-0.9102,2.0141,0.5602,0.029039,0.010065,0.010101,0":"EPSG_9075 EPSG_9072 EPSG_9073 EPSG_9074 EPSG_9070 EPSG_9071","572.213,85.334,461.94,4.9732,1.529,5.2484,3.5378":"EPSG_5228 ESRI_104696 ESRI_104697 EPSG_5229","485.021,169.465,483.839,7.786342,4.397554,4.102655,0":"EPSG_8351 ESRI_104648","-127.62,-67.24,-47.04,-3.068,4.903,1.578,-1.06":"EPSG_4683 EPSG_4994 EPSG_4995","1.16835,-1.42001,-2.24431,-0.00822,-0.05508,0.01818,0.23388":"EPSG_9294 EPSG_9292 EPSG_9293","31.95,300.99,419.19":"EPSG_4212","-44.183,-0.58,-38.489,2.3867,2.7072,-3.5196,-8.2703":"EPSG_4191","52.684,-71.194,-13.975,-0.312,-0.1063,-0.3729,1.0191":"EPSG_4237","-1.08,-0.27,-0.9,0,0,0.16,-0.12":"EPSG_4740 EPSG_4922 EPSG_4923","419.3836,99.3335,591.3451,0.850389,1.817277,-7.862238,-0.99496":"EPSG_4124","584.9636,107.7175,413.8067,1.1155,0.2824,-3.1384,7.9922":"EPSG_5681 EPSG_5828 EPSG_5830","23.772,17.49,17.859,-0.3132,-1.85274,1.67299,-5.4262":"EPSG_4141","-85.645,-273.077,-79.708,2.289,-1.421,2.532,3.194":"EPSG_4204","226.702,-193.337,-35.371,-2.229,-4.391,9.238,0.9798":"EPSG_4319","24.82,-131.21,-82.66,0,0,0.16,-0.12":"EPSG_4200","-82.875,-57.097,-156.768,-2.158,1.524,-0.982,-0.359":"EPSG_4127","674.374,15.056,405.346":"EPSG_4149 EPSG_4150 EPSG_4801","-0.991,1.9072,0.5129,0.02579,0.00965,0.01166,0":"EPSG_4617 EPSG_4954 EPSG_4955","-210.502,-66.902,-48.476,2.094,-15.067,-5.817,0.485":"EPSG_4663","-211.939,137.626,58.3,-0.089,0.251,0.079,0.384":"EPSG_4664","-105.854,165.589,-38.312,-0.003,-0.026,0.024,-0.048":"EPSG_4665","631.392,-66.551,481.442,1.09,-4.445,-4.487,-4.43":"EPSG_4666 ESRI_104105 EPSG_4904","-192.873,-39.382,-111.202,-0.00205,-0.0005,0.00335,0.0188":"EPSG_4756","-179.483,-69.379,-27.584,-7.862,8.163,6.042,-13.925":"EPSG_4723","8.853,-52.644,180.304,-0.393,-2.323,2.96,-24.081":"EPSG_4726","-8.0,160.0,176.0":"EPSG_4267 OGC_CRS27","-0.16959,0.35312,0.51846,0.03385,-0.16325,0.03446,0.03693":"EPSG_5365 EPSG_5363 EPSG_5364","304.5,306.5,-318.1":"EPSG_4218 EPSG_4802","-33.722,153.789,94.959,-8.581,-4.478,4.54,8.95":"EPSG_4242","-292.295,248.758,429.447,4.9971,2.99,6.6906,1.0289":"EPSG_4216","174.05,-25.49,112.57,0,0,0.554,0.2263":"EPSG_4673","-124,-60,154":"EPSG_4202","-117.763,-51.51,139.061,0.292,0.443,0.277,-0.191":"EPSG_4203","595.48,121.69,515.35,4.115,-2.9383,0.853,-3.408":"EPSG_3819","-93.799,-132.737,-219.073,-1.844,0.648,-6.37,-0.169":"EPSG_8694","275.57,676.78,229.6":"EPSG_4145","0.06155,-0.01087,-0.04019,0.039492,0.032722,0.032898,-0.009994":"EPSG_4283 EPSG_4938 EPSG_4939","2.3287,-147.0425,-92.0802,-0.309248,0.324822,0.497299,5.689063":"EPSG_4317","59.47,-5.04,187.44,0.47,-0.1,1.024,-4.5993":"EPSG_4272","-307.7,265.3,-363.5":"EPSG_4248","24,-121,-76":"EPSG_5561 EPSG_5558 EPSG_5560","-0.293,766.95,87.713,0.195704,1.695068,3.473016,-0.039338":"EPSG_5233 ESRI_104693","-86,-98,-119":"ESRI_104130 EPSG_4668","682,-203,480":"ESRI_104102 EPSG_4805","7,-10,-26":"ESRI_37207","-100,-248,259":"EPSG_4675","-89.121,-348.182,260.871":"ESRI_104109","-185.583,-230.096,281.361":"ESRI_104112","25.1,-275.6,222.6":"ESRI_104113","0,12,6":"IGNF_WGS72G IGNF_WGS72 IGNF_WGS72GEO","-168,-60,320":"IGNF_NTFG IGNF_NTF EPSG_4275 EPSG_4807 IGNF_NTFPGRAD IGNF_NTFP","-127,-769,472":"IGNF_EFATE57G EPSG_4714 IGNF_EFATE57 IGNF_EFATE57GEO","324.8,153.6,172.1":"IGNF_PGP50G IGNF_PGP50 IGNF_TERA50 IGNF_TERA50GEO IGNF_TERA50G","94,-948,-1262":"IGNF_REUN47G IGNF_REUN47 IGNF_REUN47GEO IGNF_REUN49 IGNF_REUN49G EPSG_4626","-186,230,110":"IGNF_CSG67G IGNF_CSG67 IGNF_CSG67GEO EPSG_4623","-467,-16,-300":"IGNF_GUAD48G IGNF_GUAD48 IGNF_GUAD48GEO IGNF_GUADANN IGNF_GUADANNG","162,117,154":"IGNF_TAHI51G IGNF_TAHI51 EPSG_4628","65,342,77":"IGNF_TAHAAG IGNF_TAHAA IGNF_TAHAAGEO","84,274,65":"IGNF_NUKU72G IGNF_NUKU72 IGNF_NUKU72GEO","365,194,166":"IGNF_PETRELS72G IGNF_PETRELS72 EPSG_4636","253,-133,-127":"IGNF_WALL78G IGNF_WALL78 IGNF_WALL78GEO","-382,-59,-262":"IGNF_MAYO50G IGNF_MAYO50 IGNF_MAYO50GEO EPSG_4632","-139,-967,436":"IGNF_TANNAG IGNF_TANNA","-13,-348,292":"IGNF_IGN72G EPSG_4642 IGNF_IGN72 IGNF_IGN72GEO IGNF_OUVE72 IGNF_OUVE72G IGNF_OUVEA72 IGNF_OUVEA72G","1118,23,66":"IGNF_ATIGG EPSG_4901 IGNF_ATI IGNF_ATIG","150.57,158.33,118.32":"IGNF_FANGA84G IGNF_FANGA84","202.13,174.6,-15.74":"IGNF_RUSAT84G IGNF_RUSAT84 IGNF_SAT84 IGNF_SAT84G","126.74,300.1,-75.49":"IGNF_KAUE70G IGNF_KAUE70","-10.8,-1.8,12.77":"IGNF_MOP90G IGNF_MOP90 IGNF_TETIA90 IGNF_TETIA90G","338.08,212.58,-296.17":"IGNF_MHPF67G IGNF_MHPF67","160.61,116.05,153.69":"IGNF_TAHI79G IGNF_TAHI79 IGNF_TAHI79GEO","1.5,3.84,4.81":"IGNF_ANAA92G IGNF_ANAA92 IGNF_ANAA92GEO","330.91,-13.92,58.56":"IGNF_MARQUI72G IGNF_MARQUI72","143.6,197.82,74.05":"IGNF_APAT86G IGNF_APAT86 IGNF_TUAM86 IGNF_TUAM86G","237.17,171.61,-77.84":"IGNF_TUBU69G IGNF_TUBU69","11.363,424.148,373.13":"IGNF_STPM50G IGNF_STPM50 IGNF_STPM50GEO EPSG_4638","-208.4058,-109.8777,-2.5764":"EPSG_4754 EPSG_4899 EPSG_4900","372.87,149.23,585.29":"ESRI_104101","0,-0.15,0.68":"EPSG_4693","293.17,726.18,245.36":"EPSG_6207","-133.63,-157.5,-158.62":"EPSG_4153","-241.54,-163.64,396.06":"EPSG_4132","-154.5,150.7,100.4":"EPSG_4221","-80.7,-132.5,41.1":"EPSG_4266","-70.9,-151.8,-41.4":"EPSG_4193","-0.41,0.46,-0.35":"EPSG_5340 EPSG_5341 EPSG_5342","-294.7,-200.1,525.5":"EPSG_4246","-3.2,-5.7,2.8":"EPSG_4318","-199.87,74.79,246.62":"EPSG_4121","-260.1,5.5,432.2":"EPSG_4223 ESRI_37225 EPSG_4816","-0.465,372.095,171.736":"EPSG_4158","-128.16,-282.42,21.93":"EPSG_4285","-404.78,685.68,45.47":"EPSG_4613 EPSG_4820","195.671,332.517,274.607":"EPSG_4607","-381.788,-57.501,-256.673":"EPSG_4475 EPSG_4472 EPSG_4473","-157.84,308.54,-146.6":"EPSG_4208","70.995,-335.916,262.898":"EPSG_4743","-323.65,551.39,-491.22":"EPSG_4710","-0.077,0.079,0.086":"EPSG_7881 EPSG_7879 EPSG_7880","283.729,735.942,261.143":"EPSG_4682","-156,-271,-189":"EPSG_4739","-80.01,253.26,291.19":"EPSG_4679","-56.263,16.136,-22.856":"EPSG_4750","-10.18,-350.43,291.37":"EPSG_4644","-103.746,-9.614,-255.95":"EPSG_4695","-355,21,72":"EPSG_4292","-61.702,284.488,472.052":"EPSG_4302","-124.76,53,466.79":"EPSG_4143","-153,153,307":"EPSG_4606","-770.1,158.4,-498.2":"EPSG_4699","-273.5,110.6,-357.9":"EPSG_4247","8.88,184.86,106.69":"EPSG_4160","-233.43,6.65,173.64":"EPSG_4161","-9.5,122.9,138.2":"EPSG_9251","-78.1,101.6,133.3":"EPSG_9253","-198.383,-240.517,-107.909":"EPSG_4297 EPSG_4810","-147,506,687":"EPSG_4301","-59,-11,-52":"EPSG_4618","44.585,-131.212,-39.544":"EPSG_4678 EPSG_4992 EPSG_4993","-130,29,364":"EPSG_4250","214,804,268":"EPSG_4144","-17.51,-108.32,-62.39":"EPSG_4147","-254.1,-5.36,-100.29":"EPSG_4259","-76,-138,67":"EPSG_4164","-378.873,676.002,-46.255":"EPSG_4211 EPSG_4813","-422.651,-172.995,84.02":"EPSG_4182","-143.87,243.37,-33.52":"EPSG_4224","-205.57,168.77,-4.12":"EPSG_4225","-67.35,3.88,-38.22":"EPSG_5527","98,390,-22":"EPSG_4752","-30,190,89":"EPSG_4310","-192.26,65.72,132.08":"EPSG_9248","124.5,-63.5,-281":"EPSG_4680","-79.9,-158,-168.9":"EPSG_4701","-146.21,112.63,4.05":"EPSG_4706","-165,-11,206":"EPSG_4201","-157,-2,-299":"EPSG_4210","-104,167,-38":"EPSG_4183","11,72,-101":"EPSG_4139","-2,151,181":"EPSG_4717","102,52,-38":"EPSG_4732","-377,681,-50":"EPSG_4280","-138,-105,-289":"EPSG_4209","31,146,47":"EPSG_4261","-73,46,-86":"EPSG_4658","265.025,384.929,-194.046":"EPSG_4721","-136,-108,-292":"EPSG_4222","-255,-15,71":"EPSG_4601","725,685,536":"EPSG_4602","72,213.7,93":"EPSG_4603","9,183,236":"EPSG_4605","137,248,-430":"EPSG_4621","-28,199,5":"EPSG_4657","103.25,-100.4,-307.19":"EPSG_4316","145,-187,103":"EPSG_4698","-206.1,-174.7,-87.7":"EPSG_4192","-265,120,-358":"EPSG_4311","58,-283,-182":"EPSG_4135","198,-226,-347":"ESRI_104138","-11,851,5":"EPSG_4245","-125,53,467":"EPSG_4142","-106,-87,188":"EPSG_4213","-133,-77,-51":"EPSG_4253","-132,-110,-335":"EPSG_4129","-77,-128,142":"EPSG_4713","217,823,299":"EPSG_4239","295,736,257":"EPSG_4146","-83,37,124":"EPSG_4155","-173,253,27":"EPSG_4165","175,-38,113":"EPSG_4672","-637,-549,-203":"EPSG_4236","-90,40,88":"EPSG_4251","-2,374,172":"EPSG_4271","-88,4,101":"EPSG_4175","298,-304,-375":"EPSG_4716","-23,259,-9":"EPSG_4315","-242.2,-144.9,370.3":"EPSG_4744","-97,787,86":"EPSG_4244","616,97,-251":"EPSG_4293","260,12,-147":"EPSG_4736","-235,-110,393":"EPSG_6883","-63,176,185":"EPSG_6894","-43,-163,45":"EPSG_4205","41,-220,-134":"EPSG_4256","639,405,60":"EPSG_4262","174,359,365":"EPSG_4604","-115,118,426":"EPSG_4169","-106,-129,165":"EPSG_4620","-203,141,53":"EPSG_4184","-289,-124,60":"EPSG_4616","-307,-92,127":"EPSG_9403 EPSG_4728","-133,-321,50":"EPSG_4684","-491,-22,435":"EPSG_4708","114,-116,-333":"EPSG_4707","145,75,-272":"EPSG_4709","-205,107,53":"EPSG_4712","124,-234,-25":"EPSG_4711","230,-199,-752":"EPSG_4718 ESRI_37218","211,147,111":"EPSG_4719","208,-435,-229":"EPSG_4724","189,-79,-202":"EPSG_4725","647,1777,-1124":"EPSG_4735","-794,119,-298":"EPSG_4722","-632,438,-609":"EPSG_4734","912,-58,1227":"EPSG_4727","185,165,42":"EPSG_4729","170,42,84":"EPSG_4730","276,-57,149":"EPSG_4733","-7,215,225":"ESRI_37240","252,-209,-751":"ESRI_37221","-123,-206,219":"ESRI_4305","-73,-247,227":"ESRI_104139 EPSG_4304 EPSG_4811","51,391,-36":"EPSG_4748","-384,664,-48":"EPSG_4219","-333,-222,114":"EPSG_4255","-587.8,519.75,145.76":"EPSG_4257 EPSG_4804","-963,510,-359":"EPSG_4646","-24,-203,268":"EPSG_6881","-183,-15,273":"EPSG_6882","-104,-129,239":"EPSG_4715","0,0,0":"IGNF_RGNCG EPSG_7683 IGNF_RGNC IGNF_RGNCGEO IGNF_RGNCGEODD EPSG_7681 EPSG_7682","589,76,480":"EPSG_4818","-189.6806,18.3463,-42.7695,-0.33746,-3.09264,2.53861,0.4598":"EPSG_9892 EPSG_9893 EPSG_4181","-84,-97,-117":"IGNF_ED50 IGNF_ED50GEO IGNF_ED50G","325,154,172":"EPSG_4637","253,-132,-127":"EPSG_4639"};for(var ec in tc)for(var nc=tc[ec].split(" "),Ga=0;Ga<nc.length;Ga++)As[nc[Ga]]={towgs84:ec};for(var Iv in As){var Ba=As[Iv];Ba.datumName&&(As[Ba.datumName]=Ba)}function Lv(n,t,e,i,s,r,a){var o={};return o.datum_type=Go,t&&(o.datum_type=V1,o.datum_params=t.map(parseFloat),(o.datum_params[0]!==0||o.datum_params[1]!==0||o.datum_params[2]!==0)&&(o.datum_type=di),o.datum_params.length>3&&(o.datum_params[3]!==0||o.datum_params[4]!==0||o.datum_params[5]!==0||o.datum_params[6]!==0)&&(o.datum_type=pi,o.datum_params[3]*=Es,o.datum_params[4]*=Es,o.datum_params[5]*=Es,o.datum_params[6]=o.datum_params[6]/1e6+1)),a&&(o.datum_type=Hi,o.grids=a),o.a=e,o.b=i,o.es=s,o.ep2=r,o}var gl={};function Nv(n,t,e){return t instanceof ArrayBuffer?Dv(n,t,e):{ready:Uv(n,t)}}function Dv(n,t,e){var i=!0;e!==void 0&&e.includeErrorFields===!1&&(i=!1);var s=new DataView(t),r=Gv(s),a=Bv(s,r),o=zv(s,a,r,i),l={header:a,subgrids:o};return gl[n]=l,l}async function Uv(n,t){for(var e=[],i=await t.getImageCount(),s=i-1;s>=0;s--){var r=await t.getImage(s),a=await r.readRasters(),o=a,l=[r.getWidth(),r.getHeight()],h=r.getBoundingBox().map(ic),u=typeof r.fileDirectory.getValue=="function"?r.fileDirectory.getValue("ModelPixelScale"):r.fileDirectory.ModelPixelScale,c=[u[0],u[1]].map(ic),f=h[0]+(l[0]-1)*c[0],d=h[3]-(l[1]-1)*c[1],g=o[0],_=o[1],m=[];for(let v=l[1]-1;v>=0;v--)for(let M=l[0]-1;M>=0;M--){var p=v*l[0]+M;m.push([-Hn(_[p]),Hn(g[p])])}e.push({del:c,lim:l,ll:[-f,d],cvs:m})}var S={header:{nSubgrids:i},subgrids:e};return gl[n]=S,S}function Fv(n){if(n===void 0)return null;var t=n.split(",");return t.map(Ov)}function Ov(n){if(n.length===0)return null;var t=n[0]==="@";return t&&(n=n.slice(1)),n==="null"?{name:"null",mandatory:!t,grid:null,isNull:!0}:{name:n,mandatory:!t,grid:gl[n]||null,isNull:!1}}function ic(n){return n*Math.PI/180}function Hn(n){return n/3600*Math.PI/180}function Gv(n){var t=n.getInt32(8,!1);return t===11?!1:(t=n.getInt32(8,!0),t!==11&&console.warn("Failed to detect nadgrid endian-ness, defaulting to little-endian"),!0)}function Bv(n,t){return{nFields:n.getInt32(8,t),nSubgridFields:n.getInt32(24,t),nSubgrids:n.getInt32(40,t),shiftType:ko(n,56,64).trim(),fromSemiMajorAxis:n.getFloat64(120,t),fromSemiMinorAxis:n.getFloat64(136,t),toSemiMajorAxis:n.getFloat64(152,t),toSemiMinorAxis:n.getFloat64(168,t)}}function ko(n,t,e){return String.fromCharCode.apply(null,new Uint8Array(n.buffer.slice(t,e)))}function zv(n,t,e,i){for(var s=176,r=[],a=0;a<t.nSubgrids;a++){var o=Hv(n,s,e),l=Vv(n,s,o,e,i),h=Math.round(1+(o.upperLongitude-o.lowerLongitude)/o.longitudeInterval),u=Math.round(1+(o.upperLatitude-o.lowerLatitude)/o.latitudeInterval);r.push({ll:[Hn(o.lowerLongitude),Hn(o.lowerLatitude)],del:[Hn(o.longitudeInterval),Hn(o.latitudeInterval)],lim:[h,u],count:o.gridNodeCount,cvs:kv(l)});var c=16;i===!1&&(c=8),s+=176+o.gridNodeCount*c}return r}function kv(n){return n.map(function(t){return[Hn(t.longitudeShift),Hn(t.latitudeShift)]})}function Hv(n,t,e){return{name:ko(n,t+8,t+16).trim(),parent:ko(n,t+24,t+24+8).trim(),lowerLatitude:n.getFloat64(t+72,e),upperLatitude:n.getFloat64(t+88,e),lowerLongitude:n.getFloat64(t+104,e),upperLongitude:n.getFloat64(t+120,e),latitudeInterval:n.getFloat64(t+136,e),longitudeInterval:n.getFloat64(t+152,e),gridNodeCount:n.getInt32(t+168,e)}}function Vv(n,t,e,i,s){var r=t+176,a=16;s===!1&&(a=8);for(var o=[],l=0;l<e.gridNodeCount;l++){var h={latitudeShift:n.getFloat32(r+l*a,i),longitudeShift:n.getFloat32(r+l*a+4,i)};s!==!1&&(h.latitudeAccuracy=n.getFloat32(r+l*a+8,i),h.longitudeAccuracy=n.getFloat32(r+l*a+12,i)),o.push(h)}return o}function sn(n,t){if(!(this instanceof sn))return new sn(n);this.forward=null,this.inverse=null,this.init=null,this.name,this.axis,this.names=null,this.title,t=t||function(h){if(h)throw h};var e=_v(n);if(typeof e!="object"){t("Could not parse to valid json: "+n);return}var i=sn.projections.get(e.projName);if(!i){t("Could not get projection name from: "+n);return}if(e.datumCode&&e.datumCode!=="none"){var s=$n(As,e.datumCode);s&&(e.datum_params=e.datum_params||(s.towgs84?s.towgs84.split(","):null),e.ellps=s.ellipse,e.datumName=s.datumName?s.datumName:e.datumCode)}e.axis=e.axis||"enu",e.ellps=e.ellps||"wgs84",e.lat1=e.lat1||e.lat0,e.x0=e.x0||0,e.y0=e.y0||0,e.lat0=e.lat0||0,e.long0=e.long0||0;var r=Pv(e.a,e.b,e.rf,e.ellps,e.sphere),a=Cv(r.a,r.b,r.rf,e.R_A),o=Fv(e.nadgrids),l=e.datum||Lv(e.datumCode,e.datum_params,r.a,r.b,a.es,a.ep2,o);Jh(this,e),Jh(this,i),this.a=r.a,this.b=r.b,this.rf=r.rf,this.sphere=r.sphere,this.es=a.es,this.e=a.e,this.ep2=a.ep2,this.datum=l,"init"in this&&typeof this.init=="function"&&this.init(),this.k0||(this.k0=1),t(null,this)}sn.projections=wv;sn.projections.start();function Wv(n,t){return n.datum_type!==t.datum_type||n.a!==t.a||Math.abs(n.es-t.es)>5e-11?!1:n.datum_type===di?n.datum_params[0]===t.datum_params[0]&&n.datum_params[1]===t.datum_params[1]&&n.datum_params[2]===t.datum_params[2]:n.datum_type===pi?n.datum_params[0]===t.datum_params[0]&&n.datum_params[1]===t.datum_params[1]&&n.datum_params[2]===t.datum_params[2]&&n.datum_params[3]===t.datum_params[3]&&n.datum_params[4]===t.datum_params[4]&&n.datum_params[5]===t.datum_params[5]&&n.datum_params[6]===t.datum_params[6]:!0}function Ru(n,t,e){var i=n.x,s=n.y,r=n.z?n.z:0,a,o,l,h;if(s<-Z&&s>-1.001*Z)s=-Z;else if(s>Z&&s<1.001*Z)s=Z;else{if(s<-Z)return{x:-1/0,y:-1/0,z:n.z};if(s>Z)return{x:1/0,y:1/0,z:n.z}}return i>Math.PI&&(i-=2*Math.PI),o=Math.sin(s),h=Math.cos(s),l=o*o,a=e/Math.sqrt(1-t*l),{x:(a+r)*h*Math.cos(i),y:(a+r)*h*Math.sin(i),z:(a*(1-t)+r)*o}}function Cu(n,t,e,i){var s=1e-12,r=s*s,a=30,o,l,h,u,c,f,d,g,_,m,p,S,v,M=n.x,b=n.y,T=n.z?n.z:0,R,w,y;if(o=Math.sqrt(M*M+b*b),l=Math.sqrt(M*M+b*b+T*T),o/e<s){if(R=0,l/e<s)return w=Z,y=-i,{x:R,y:w,z:y}}else R=Math.atan2(b,M);h=T/l,u=o/l,c=1/Math.sqrt(1-t*(2-t)*u*u),g=u*(1-t)*c,_=h*c,v=0;do v++,d=e/Math.sqrt(1-t*_*_),y=o*g+T*_-d*(1-t*_*_),f=t*d/(d+y),c=1/Math.sqrt(1-f*(2-f)*u*u),m=u*(1-f)*c,p=h*c,S=p*g-m*_,g=m,_=p;while(S*S>r&&v<a);return w=Math.atan(p/Math.abs(m)),{x:R,y:w,z:y}}function qv(n,t,e){if(t===di)return{x:n.x+e[0],y:n.y+e[1],z:n.z+e[2]};if(t===pi){var i=e[0],s=e[1],r=e[2],a=e[3],o=e[4],l=e[5],h=e[6];return{x:h*(n.x-l*n.y+o*n.z)+i,y:h*(l*n.x+n.y-a*n.z)+s,z:h*(-o*n.x+a*n.y+n.z)+r}}}function Xv(n,t,e){if(t===di)return{x:n.x-e[0],y:n.y-e[1],z:n.z-e[2]};if(t===pi){var i=e[0],s=e[1],r=e[2],a=e[3],o=e[4],l=e[5],h=e[6],u=(n.x-i)/h,c=(n.y-s)/h,f=(n.z-r)/h;return{x:u+l*c-o*f,y:-l*u+c+a*f,z:o*u-a*c+f}}}function Sr(n){return n===di||n===pi}function $v(n,t,e){if(Wv(n,t)||n.datum_type===Go||t.datum_type===Go)return e;var i=n.a,s=n.es;if(n.datum_type===Hi){var r=sc(n,!1,e);if(r!==0)return;i=Wh,s=qh}var a=t.a,o=t.b,l=t.es;if(t.datum_type===Hi&&(a=Wh,o=W1,l=qh),s===l&&i===a&&!Sr(n.datum_type)&&!Sr(t.datum_type))return e;if(e=Ru(e,s,i),Sr(n.datum_type)&&(e=qv(e,n.datum_type,n.datum_params)),Sr(t.datum_type)&&(e=Xv(e,t.datum_type,t.datum_params)),e=Cu(e,l,a,o),t.datum_type===Hi){var h=sc(t,!0,e);if(h!==0)return}return e}function sc(n,t,e){if(n.grids===null||n.grids.length===0)return console.log("Grid shift grids not found"),-1;var i={x:-e.x,y:e.y},s={x:Number.NaN,y:Number.NaN},r=[];t:for(var a=0;a<n.grids.length;a++){var o=n.grids[a];if(r.push(o.name),o.isNull){s=i;break}if(o.grid===null){if(o.mandatory)return console.log("Unable to find mandatory grid '"+o.name+"'"),-1;continue}for(var l=o.grid.subgrids,h=0,u=l.length;h<u;h++){var c=l[h],f=(Math.abs(c.del[1])+Math.abs(c.del[0]))/1e4,d=c.ll[0]-f,g=c.ll[1]-f,_=c.ll[0]+(c.lim[0]-1)*c.del[0]+f,m=c.ll[1]+(c.lim[1]-1)*c.del[1]+f;if(!(g>i.y||d>i.x||m<i.y||_<i.x)&&(s=jv(i,t,c),!isNaN(s.x)))break t}}return isNaN(s.x)?(console.log("Failed to find a grid shift table for location '"+-i.x*ze+" "+i.y*ze+" tried: '"+r+"'"),-1):(e.x=-s.x,e.y=s.y,0)}function jv(n,t,e){var i={x:Number.NaN,y:Number.NaN};if(isNaN(n.x))return i;var s={x:n.x,y:n.y};s.x-=e.ll[0],s.y-=e.ll[1],s.x=ot(s.x-Math.PI)+Math.PI;var r=rc(s,e);if(t){if(isNaN(r.x))return i;r.x=s.x-r.x,r.y=s.y-r.y;var a=9,o=1e-12,l,h;do{if(h=rc(r,e),isNaN(h.x)){console.log("Inverse grid shift iteration failed, presumably at grid edge.  Using first approximation.");break}l={x:s.x-(h.x+r.x),y:s.y-(h.y+r.y)},r.x+=l.x,r.y+=l.y}while(a--&&Math.abs(l.x)>o&&Math.abs(l.y)>o);if(a<0)return console.log("Inverse grid shift iterator failed to converge."),i;i.x=ot(r.x+e.ll[0]),i.y=r.y+e.ll[1]}else isNaN(r.x)||(i.x=n.x+r.x,i.y=n.y+r.y);return i}function rc(n,t){var e={x:n.x/t.del[0],y:n.y/t.del[1]},i={x:Math.floor(e.x),y:Math.floor(e.y)},s={x:e.x-1*i.x,y:e.y-1*i.y},r={x:Number.NaN,y:Number.NaN},a;if(i.x<0||i.x>=t.lim[0]||i.y<0||i.y>=t.lim[1])return r;a=i.y*t.lim[0]+i.x;var o={x:t.cvs[a][0],y:t.cvs[a][1]};a++;var l={x:t.cvs[a][0],y:t.cvs[a][1]};a+=t.lim[0];var h={x:t.cvs[a][0],y:t.cvs[a][1]};a--;var u={x:t.cvs[a][0],y:t.cvs[a][1]},c=s.x*s.y,f=s.x*(1-s.y),d=(1-s.x)*(1-s.y),g=(1-s.x)*s.y;return r.x=d*o.x+f*l.x+g*u.x+c*h.x,r.y=d*o.y+f*l.y+g*u.y+c*h.y,r}var ai=["x","y","z"];function Yv(n,t){const e={};for(let i=0,s=n.axis.length;i<s;i++){if(i===2&&t.z===void 0)continue;let r=t[ai[i]];switch(n.axis[i]){case"e":e.x=r;break;case"w":e.x=-r;break;case"n":e.y=r;break;case"s":e.y=-r;break;case"u":e.z=r;break;case"d":e.z=-r;break;default:return null}}return e}function Kv(n,t){const e={};for(let i=0,s=n.axis.length;i<s;i++)if(!(i===2&&t.z===void 0))switch(n.axis[i]){case"e":e[ai[i]]=t.x;break;case"w":e[ai[i]]=-t.x;break;case"n":e[ai[i]]=t.y;break;case"s":e[ai[i]]=-t.y;break;case"u":e[ai[i]]=t.z;break;case"d":e[ai[i]]=-t.z;break;default:return null}return e}function vl(n){var t={x:n[0],y:n[1]};return n.length>2&&(t.z=n[2]),n.length>3&&(t.m=n[3]),t}function Zv(n){ac(n.x),ac(n.y)}function ac(n){if(typeof Number.isFinite=="function"){if(Number.isFinite(n))return;throw new TypeError("coordinates must be finite numbers")}if(typeof n!="number"||n!==n||!isFinite(n))throw new TypeError("coordinates must be finite numbers")}function Jv(n,t){return(n.datum.datum_type===di||n.datum.datum_type===pi||n.datum.datum_type===Hi)&&t.datumCode!=="WGS84"||(t.datum.datum_type===di||t.datum.datum_type===pi||t.datum.datum_type===Hi)&&n.datumCode!=="WGS84"}var oc,Er;function kr(n,t,e,i){var s=e.z!==void 0;if(Zv(e),n.datum&&t.datum&&Jv(n,t)&&((!Er||oc!==Se("WGS84"))&&(Er=new sn("WGS84"),oc=Se("WGS84")),e=kr(n,Er,e,i),n=Er),i&&n.axis!=="enu"&&(e=Yv(n,e)),n.projName==="longlat")e={x:e.x*fe,y:e.y*fe,z:e.z||0};else if(n.to_meter&&(e={x:e.x*n.to_meter,y:e.y*n.to_meter,z:e.z||0}),e=n.inverse(e),!e)return;if(n.from_greenwich&&(e.x+=n.from_greenwich),e=$v(n.datum,t.datum,e),!!e)return e=e,t.from_greenwich&&(e={x:e.x-t.from_greenwich,y:e.y,z:e.z||0}),t.projName==="longlat"?(t.long_wrap!==void 0&&(e.x=t.long_wrap+ot(e.x-t.long_wrap)),e={x:e.x*ze,y:e.y*ze,z:e.z||0}):(e=t.forward(e),t.to_meter&&(e={x:e.x/t.to_meter,y:e.y/t.to_meter,z:e.z||0})),i&&t.axis!=="enu"?Kv(t,e):(e&&!s&&t.projName!=="geocent"&&(e=e.m===void 0?{x:e.x,y:e.y}:{x:e.x,y:e.y,m:e.m}),e)}function Qv(n,t,e,i){var s;return Array.isArray(e)?s=vl(e):s={x:e.x,y:e.y,z:e.z,m:e.m},kr(n,t,s,i)}var lc=sn("WGS84");function za(n,t,e,i){var s,r,a;return Array.isArray(e)?(s=kr(n,t,vl(e),i)||{x:NaN,y:NaN},e.length>2?(r=typeof n.name<"u"&&n.name==="geocent"||typeof t.name<"u"&&t.name==="geocent",r?typeof s.z=="number"?[s.x,s.y,s.z].concat(e.slice(3)):[s.x,s.y,e[2]].concat(e.slice(3)):i&&typeof s.z=="number"?[s.x,s.y,s.z].concat(e.slice(3)):[s.x,s.y].concat(e.slice(2))):[s.x,s.y]):(s=kr(n,t,{x:e.x,y:e.y,z:e.z,m:e.m},i)||{x:NaN,y:NaN},a=Object.keys(e),a.length===2||(r=typeof n.name<"u"&&n.name==="geocent"||typeof t.name<"u"&&t.name==="geocent",a.forEach(function(o){o==="x"||o==="y"||o==="z"&&(r||i)||(s[o]=e[o])})),s)}function br(n){return n instanceof sn?n:typeof n=="object"&&"oProj"in n?n.oProj:sn(n)}function tM(n,t,e){var i,s,r=!1,a;return typeof t>"u"?(s=br(n),i=lc,r=!0):(typeof t.x<"u"||Array.isArray(t))&&(e=t,s=br(n),i=lc,r=!0),i||(i=br(n)),s||(s=br(t)),e?za(i,s,e):(a={forward:function(o,l){return za(i,s,o,l)},inverse:function(o,l){return za(s,i,o,l)}},r&&(a.oProj=s),a)}var hc=6,Pu="AJSAJS",Iu="AFAFAF",Oi=65,Ge=73,en=79,vs=86,Ms=90;const eM={forward:Lu,inverse:nM,toPoint:Nu};function Lu(n,t){return t=t||5,rM(iM({lat:n[1],lon:n[0]}),t)}function nM(n){var t=Ml(Uu(n.toUpperCase()));return t.lat&&t.lon?[t.lon,t.lat,t.lon,t.lat]:[t.left,t.bottom,t.right,t.top]}function Nu(n){var t=Ml(Uu(n.toUpperCase()));return t.lat&&t.lon?[t.lon,t.lat]:[(t.left+t.right)/2,(t.top+t.bottom)/2]}function ka(n){return n*(Math.PI/180)}function cc(n){return 180*(n/Math.PI)}function iM(n){var t=n.lat,e=n.lon,i=6378137,s=.00669438,r=.9996,a,o,l,h,u,c,f,d=ka(t),g=ka(e),_,m;m=Math.floor((e+180)/6)+1,e===180&&(m=60),t>=56&&t<64&&e>=3&&e<12&&(m=32),t>=72&&t<84&&(e>=0&&e<9?m=31:e>=9&&e<21?m=33:e>=21&&e<33?m=35:e>=33&&e<42&&(m=37)),a=(m-1)*6-180+3,_=ka(a),o=s/(1-s),l=i/Math.sqrt(1-s*Math.sin(d)*Math.sin(d)),h=Math.tan(d)*Math.tan(d),u=o*Math.cos(d)*Math.cos(d),c=Math.cos(d)*(g-_),f=i*((1-s/4-3*s*s/64-5*s*s*s/256)*d-(3*s/8+3*s*s/32+45*s*s*s/1024)*Math.sin(2*d)+(15*s*s/256+45*s*s*s/1024)*Math.sin(4*d)-35*s*s*s/3072*Math.sin(6*d));var p=r*l*(c+(1-h+u)*c*c*c/6+(5-18*h+h*h+72*u-58*o)*c*c*c*c*c/120)+5e5,S=r*(f+l*Math.tan(d)*(c*c/2+(5-h+9*u+4*u*u)*c*c*c*c/24+(61-58*h+h*h+600*u-330*o)*c*c*c*c*c*c/720));return t<0&&(S+=1e7),{northing:Math.round(S),easting:Math.round(p),zoneNumber:m,zoneLetter:sM(t)}}function Ml(n){var t=n.northing,e=n.easting,i=n.zoneLetter,s=n.zoneNumber;if(s<0||s>60)return null;var r=.9996,a=6378137,o=.00669438,l,h=(1-Math.sqrt(1-o))/(1+Math.sqrt(1-o)),u,c,f,d,g,_,m,p,S,v=e-5e5,M=t;i<"N"&&(M-=1e7),m=(s-1)*6-180+3,l=o/(1-o),_=M/r,p=_/(a*(1-o/4-3*o*o/64-5*o*o*o/256)),S=p+(3*h/2-27*h*h*h/32)*Math.sin(2*p)+(21*h*h/16-55*h*h*h*h/32)*Math.sin(4*p)+151*h*h*h/96*Math.sin(6*p),u=a/Math.sqrt(1-o*Math.sin(S)*Math.sin(S)),c=Math.tan(S)*Math.tan(S),f=l*Math.cos(S)*Math.cos(S),d=a*(1-o)/Math.pow(1-o*Math.sin(S)*Math.sin(S),1.5),g=v/(u*r);var b=S-u*Math.tan(S)/d*(g*g/2-(5+3*c+10*f-4*f*f-9*l)*g*g*g*g/24+(61+90*c+298*f+45*c*c-252*l-3*f*f)*g*g*g*g*g*g/720);b=cc(b);var T=(g-(1+2*c+f)*g*g*g/6+(5-2*f+28*c-3*f*f+8*l+24*c*c)*g*g*g*g*g/120)/Math.cos(S);T=m+cc(T);var R;if(n.accuracy){var w=Ml({northing:n.northing+n.accuracy,easting:n.easting+n.accuracy,zoneLetter:n.zoneLetter,zoneNumber:n.zoneNumber});R={top:w.lat,right:w.lon,bottom:b,left:T}}else R={lat:b,lon:T};return R}function sM(n){var t="Z";return 84>=n&&n>=72?t="X":72>n&&n>=64?t="W":64>n&&n>=56?t="V":56>n&&n>=48?t="U":48>n&&n>=40?t="T":40>n&&n>=32?t="S":32>n&&n>=24?t="R":24>n&&n>=16?t="Q":16>n&&n>=8?t="P":8>n&&n>=0?t="N":0>n&&n>=-8?t="M":-8>n&&n>=-16?t="L":-16>n&&n>=-24?t="K":-24>n&&n>=-32?t="J":-32>n&&n>=-40?t="H":-40>n&&n>=-48?t="G":-48>n&&n>=-56?t="F":-56>n&&n>=-64?t="E":-64>n&&n>=-72?t="D":-72>n&&n>=-80&&(t="C"),t}function rM(n,t){var e="00000"+n.easting,i="00000"+n.northing;return n.zoneNumber+n.zoneLetter+aM(n.easting,n.northing,n.zoneNumber)+e.substr(e.length-5,t)+i.substr(i.length-5,t)}function aM(n,t,e){var i=Du(e),s=Math.floor(n/1e5),r=Math.floor(t/1e5)%20;return oM(s,r,i)}function Du(n){var t=n%hc;return t===0&&(t=hc),t}function oM(n,t,e){var i=e-1,s=Pu.charCodeAt(i),r=Iu.charCodeAt(i),a=s+n-1,o=r+t,l=!1;a>Ms&&(a=a-Ms+Oi-1,l=!0),(a===Ge||s<Ge&&a>Ge||(a>Ge||s<Ge)&&l)&&a++,(a===en||s<en&&a>en||(a>en||s<en)&&l)&&(a++,a===Ge&&a++),a>Ms&&(a=a-Ms+Oi-1),o>vs?(o=o-vs+Oi-1,l=!0):l=!1,(o===Ge||r<Ge&&o>Ge||(o>Ge||r<Ge)&&l)&&o++,(o===en||r<en&&o>en||(o>en||r<en)&&l)&&(o++,o===Ge&&o++),o>vs&&(o=o-vs+Oi-1);var h=String.fromCharCode(a)+String.fromCharCode(o);return h}function Uu(n){if(n&&n.length===0)throw"MGRSPoint coverting from nothing";for(var t=n.length,e=null,i="",s,r=0;!/[A-Z]/.test(s=n.charAt(r));){if(r>=2)throw"MGRSPoint bad conversion from: "+n;i+=s,r++}var a=parseInt(i,10);if(r===0||r+3>t)throw"MGRSPoint bad conversion from: "+n;var o=n.charAt(r++);if(o<="A"||o==="B"||o==="Y"||o>="Z"||o==="I"||o==="O")throw"MGRSPoint zone letter "+o+" not handled: "+n;e=n.substring(r,r+=2);for(var l=Du(a),h=lM(e.charAt(0),l),u=hM(e.charAt(1),l);u<cM(o);)u+=2e6;var c=t-r;if(c%2!==0)throw`MGRSPoint has to have an even number 
of digits after the zone letter and two 100km letters - front 
half for easting meters, second half for 
northing meters`+n;var f=c/2,d=0,g=0,_,m,p,S,v;return f>0&&(_=1e5/Math.pow(10,f),m=n.substring(r,r+f),d=parseFloat(m)*_,p=n.substring(r+f),g=parseFloat(p)*_),S=d+h,v=g+u,{easting:S,northing:v,zoneLetter:o,zoneNumber:a,accuracy:_}}function lM(n,t){for(var e=Pu.charCodeAt(t-1),i=1e5,s=!1;e!==n.charCodeAt(0);){if(e++,e===Ge&&e++,e===en&&e++,e>Ms){if(s)throw"Bad character: "+n;e=Oi,s=!0}i+=1e5}return i}function hM(n,t){if(n>"V")throw"MGRSPoint given invalid Northing "+n;for(var e=Iu.charCodeAt(t-1),i=0,s=!1;e!==n.charCodeAt(0);){if(e++,e===Ge&&e++,e===en&&e++,e>vs){if(s)throw"Bad character: "+n;e=Oi,s=!0}i+=1e5}return i}function cM(n){var t;switch(n){case"C":t=11e5;break;case"D":t=2e6;break;case"E":t=28e5;break;case"F":t=37e5;break;case"G":t=46e5;break;case"H":t=55e5;break;case"J":t=64e5;break;case"K":t=73e5;break;case"L":t=82e5;break;case"M":t=91e5;break;case"N":t=0;break;case"P":t=8e5;break;case"Q":t=17e5;break;case"R":t=26e5;break;case"S":t=35e5;break;case"T":t=44e5;break;case"U":t=53e5;break;case"V":t=62e5;break;case"W":t=7e6;break;case"X":t=79e5;break;default:t=-1}if(t>=0)return t;throw"Invalid zone letter: "+n}function Ki(n,t,e){if(!(this instanceof Ki))return new Ki(n,t,e);if(Array.isArray(n))this.x=n[0],this.y=n[1],this.z=n[2]||0;else if(typeof n=="object")this.x=n.x,this.y=n.y,this.z=n.z||0;else if(typeof n=="string"&&typeof t>"u"){var i=n.split(",");this.x=parseFloat(i[0]),this.y=parseFloat(i[1]),this.z=parseFloat(i[2])||0}else this.x=n,this.y=t,this.z=e||0;console.warn("proj4.Point will be removed in version 3, use proj4.toPoint")}Ki.fromMGRS=function(n){return new Ki(Nu(n))};Ki.prototype.toMGRS=function(n){return Lu([this.x,this.y],n)};var uM=1,fM=.25,uc=.046875,fc=.01953125,dc=.01068115234375,dM=.75,pM=.46875,mM=.013020833333333334,_M=.007120768229166667,gM=.3645833333333333,vM=.005696614583333333,MM=.3076171875;function rs(n){var t=[];t[0]=uM-n*(fM+n*(uc+n*(fc+n*dc))),t[1]=n*(dM-n*(uc+n*(fc+n*dc)));var e=n*n;return t[2]=e*(pM-n*(mM+n*_M)),e*=n,t[3]=e*(gM-n*vM),t[4]=e*n*MM,t}function an(n,t,e,i){return e*=t,t*=t,i[0]*n-e*(i[1]+t*(i[2]+t*(i[3]+t*i[4])))}var xM=20;function as(n,t,e){for(var i=1/(1-t),s=n,r=xM;r;--r){var a=Math.sin(s),o=1-t*a*a;if(o=(an(s,a,Math.cos(s),e)-n)*(o*Math.sqrt(o))*i,s-=o,Math.abs(o)<at)return s}return s}function yM(){this.es&&(this.en=rs(this.es),this.ml0=an(this.lat0,Math.sin(this.lat0),Math.cos(this.lat0),this.en))}function SM(n){var t=n.x,e=n.y,i=ot(t-this.long0,this.over),s,r,a,o=Math.sin(e),l=Math.cos(e);if(this.es){var u=l*i,c=Math.pow(u,2),f=this.ep2*Math.pow(l,2),d=Math.pow(f,2),g=Math.abs(l)>at?Math.tan(e):0,_=Math.pow(g,2),m=Math.pow(_,2);s=1-this.es*Math.pow(o,2),u=u/Math.sqrt(s);var p=an(e,o,l,this.en);r=this.a*(this.k0*u*(1+c/6*(1-_+f+c/20*(5-18*_+m+14*f-58*_*f+c/42*(61+179*m-m*_-479*_)))))+this.x0,a=this.a*(this.k0*(p-this.ml0+o*i*u/2*(1+c/12*(5-_+9*f+4*d+c/30*(61+m-58*_+270*f-330*_*f+c/56*(1385+543*m-m*_-3111*_))))))+this.y0}else{var h=l*Math.sin(i);if(Math.abs(Math.abs(h)-1)<at)return 93;if(r=.5*this.a*this.k0*Math.log((1+h)/(1-h))+this.x0,a=l*Math.cos(i)/Math.sqrt(1-Math.pow(h,2)),h=Math.abs(a),h>=1){if(h-1>at)return 93;a=0}else a=Math.acos(a);e<0&&(a=-a),a=this.a*this.k0*(a-this.lat0)+this.y0}return n.x=r,n.y=a,n}function EM(n){var t,e,i,s,r=(n.x-this.x0)*(1/this.a),a=(n.y-this.y0)*(1/this.a);if(this.es)if(t=this.ml0+a/this.k0,e=as(t,this.es,this.en),Math.abs(e)<Z){var c=Math.sin(e),f=Math.cos(e),d=Math.abs(f)>at?Math.tan(e):0,g=this.ep2*Math.pow(f,2),_=Math.pow(g,2),m=Math.pow(d,2),p=Math.pow(m,2);t=1-this.es*Math.pow(c,2);var S=r*Math.sqrt(t)/this.k0,v=Math.pow(S,2);t=t*d,i=e-t*v/(1-this.es)*.5*(1-v/12*(5+3*m-9*g*m+g-4*_-v/30*(61+90*m-252*g*m+45*p+46*g-v/56*(1385+3633*m+4095*p+1574*p*m)))),s=ot(this.long0+S*(1-v/6*(1+2*m+g-v/20*(5+28*m+24*p+8*g*m+6*g-v/42*(61+662*m+1320*p+720*p*m))))/f,this.over)}else i=Z*ke(a),s=0;else{var o=Math.exp(r/this.k0),l=.5*(o-1/o),h=this.lat0+a/this.k0,u=Math.cos(h);t=Math.sqrt((1-Math.pow(u,2))/(1+Math.pow(l,2))),i=Math.asin(t),a<0&&(i=-i),l===0&&u===0?s=0:s=ot(Math.atan2(l,u)+this.long0,this.over)}return n.x=s,n.y=i,n}var bM=["Fast_Transverse_Mercator","Fast Transverse Mercator"];const Ts={init:yM,forward:SM,inverse:EM,names:bM};function Fu(n){var t=Math.exp(n);return t=(t-1/t)/2,t}function Be(n,t){n=Math.abs(n),t=Math.abs(t);var e=Math.max(n,t),i=Math.min(n,t)/(e||1);return e*Math.sqrt(1+Math.pow(i,2))}function AM(n){var t=1+n,e=t-1;return e===0?n:n*Math.log(t)/e}function TM(n){var t=Math.abs(n);return t=AM(t*(1+t/(Be(1,t)+1))),n<0?-t:t}function xl(n,t,e,i){for(var s=2*(e===void 0?Math.cos(2*t):e),r=n.length-1,a=n[r],o=0,l;--r>=0;)l=-o+s*a+n[r],o=a,a=l;return t+l*(i===void 0?Math.sin(2*t):i)}function wM(n,t){for(var e=2*Math.cos(t),i=n.length-1,s=n[i],r=0,a;--i>=0;)a=-r+e*s+n[i],r=s,s=a;return Math.sin(t)*a}function RM(n){var t=Math.exp(n);return t=(t+1/t)/2,t}function Ou(n,t,e){for(var i=Math.sin(t),s=Math.cos(t),r=Fu(e),a=RM(e),o=2*s*a,l=-2*i*r,h=n.length-1,u=n[h],c=0,f=0,d=0,g,_;--h>=0;)g=f,_=c,f=u,c=d,u=-g+o*f-l*c+n[h],d=-_+l*f+o*c;return o=i*a,l=s*r,[o*u-l*d,o*d+l*u]}function CM(){if(!this.approx&&(isNaN(this.es)||this.es<=0))throw new Error('Incorrect elliptical usage. Try using the +approx option in the proj string, or PROJECTION["Fast_Transverse_Mercator"] in the WKT.');this.approx&&(Ts.init.apply(this),this.forward=Ts.forward,this.inverse=Ts.inverse),this.k0=this.k0!==void 0?this.k0:1,this.cgb=[],this.cbg=[],this.utg=[],this.gtu=[];var n=this.es/(1+Math.sqrt(1-this.es)),t=n/(2-n),e=t;this.cgb[0]=t*(2+t*(-2/3+t*(-2+t*(116/45+t*(26/45+t*(-2854/675)))))),this.cbg[0]=t*(-2+t*(2/3+t*(4/3+t*(-82/45+t*(32/45+t*(4642/4725)))))),e=e*t,this.cgb[1]=e*(7/3+t*(-8/5+t*(-227/45+t*(2704/315+t*(2323/945))))),this.cbg[1]=e*(5/3+t*(-16/15+t*(-13/9+t*(904/315+t*(-1522/945))))),e=e*t,this.cgb[2]=e*(56/15+t*(-136/35+t*(-1262/105+t*(73814/2835)))),this.cbg[2]=e*(-26/15+t*(34/21+t*(8/5+t*(-12686/2835)))),e=e*t,this.cgb[3]=e*(4279/630+t*(-332/35+t*(-399572/14175))),this.cbg[3]=e*(1237/630+t*(-12/5+t*(-24832/14175))),e=e*t,this.cgb[4]=e*(4174/315+t*(-144838/6237)),this.cbg[4]=e*(-734/315+t*(109598/31185)),e=e*t,this.cgb[5]=e*(601676/22275),this.cbg[5]=e*(444337/155925),e=Math.pow(t,2),this.Qn=this.k0/(1+t)*(1+e*(1/4+e*(1/64+e/256))),this.utg[0]=t*(-.5+t*(2/3+t*(-37/96+t*(1/360+t*(81/512+t*(-96199/604800)))))),this.gtu[0]=t*(.5+t*(-2/3+t*(5/16+t*(41/180+t*(-127/288+t*(7891/37800)))))),this.utg[1]=e*(-1/48+t*(-1/15+t*(437/1440+t*(-46/105+t*(1118711/3870720))))),this.gtu[1]=e*(13/48+t*(-3/5+t*(557/1440+t*(281/630+t*(-1983433/1935360))))),e=e*t,this.utg[2]=e*(-17/480+t*(37/840+t*(209/4480+t*(-5569/90720)))),this.gtu[2]=e*(61/240+t*(-103/140+t*(15061/26880+t*(167603/181440)))),e=e*t,this.utg[3]=e*(-4397/161280+t*(11/504+t*(830251/7257600))),this.gtu[3]=e*(49561/161280+t*(-179/168+t*(6601661/7257600))),e=e*t,this.utg[4]=e*(-4583/161280+t*(108847/3991680)),this.gtu[4]=e*(34729/80640+t*(-3418889/1995840)),e=e*t,this.utg[5]=e*(-20648693/638668800),this.gtu[5]=e*(212378941/319334400);var i=xl(this.cbg,this.lat0);this.Zb=-this.Qn*(i+wM(this.gtu,2*i))}function PM(n){var t=ot(n.x-this.long0,this.over),e=n.y;e=xl(this.cbg,e);var i=Math.sin(e),s=Math.cos(e),r=Math.sin(t),a=Math.cos(t);e=Math.atan2(i,a*s),t=TM(r*s/Be(i,s*a));var o=Ou(this.gtu,2*e,2*t);e=e+o[0],t=t+o[1];var l,h;return Math.abs(t)<=2.623395162778?(l=this.a*(this.Qn*t)+this.x0,h=this.a*(this.Qn*e+this.Zb)+this.y0):(l=1/0,h=1/0),n.x=l,n.y=h,n}function IM(n){var t=(n.x-this.x0)*(1/this.a),e=(n.y-this.y0)*(1/this.a);e=(e-this.Zb)/this.Qn,t=t/this.Qn;var i,s;if(Math.abs(t)<=2.623395162778){var r=Ou(this.utg,2*e,2*t);e=e+r[0],t=t+r[1];var a=Fu(t),o=Math.sin(e),l=Math.cos(e),h=Be(a,l);t=Math.atan2(a,l),e=Math.atan2(o,h),i=ot(t+this.long0,this.over);var u=o*o+h*h;s=xl(this.cgb,e,(h*h-o*o)/u,2*o*h/u)}else i=1/0,s=1/0;return n.x=i,n.y=s,n}var LM=["Extended_Transverse_Mercator","Extended Transverse Mercator","etmerc"];const ws={init:CM,forward:PM,inverse:IM,names:LM};function NM(){var n=this.approx||this.es===0?Ts:ws;n.init.apply(this),this.forward=n.forward,this.inverse=n.inverse,/south[\W_]*orientated/i.test(this.projName)&&(this.x0=-this.x0,this.y0=-this.y0,this.axis==="enu"&&(this.axis="wsu"))}var DM=["Transverse_Mercator","Transverse Mercator","Gauss Kruger","Gauss_Kruger","Transverse_Mercator_South_Orientated","tmerc"];const UM={init:NM,names:DM};function FM(n,t){if(n===void 0){if(n=Math.floor((ot(t)+Math.PI)*30/Math.PI)+1,n<0)return 0;if(n>60)return 60}return n}var OM="etmerc";function GM(){var n=FM(this.zone,this.long0);if(n===void 0)throw new Error("unknown utm zone");this.lat0=0,this.long0=(6*Math.abs(n)-183)*fe,this.x0=5e5,this.y0=this.utmSouth?1e7:0,this.k0=.9996,ws.init.apply(this),this.forward=ws.forward,this.inverse=ws.inverse}var BM=["Universal Transverse Mercator System","utm"];const zM={init:GM,names:BM,dependsOn:OM};function yl(n,t){return Math.pow((1-n)/(1+n),t)}var kM=20;function HM(){var n=Math.sin(this.lat0),t=Math.cos(this.lat0);t*=t,this.rc=Math.sqrt(1-this.es)/(1-this.es*n*n),this.C=Math.sqrt(1+this.es*t*t/(1-this.es)),this.phic0=Math.asin(n/this.C),this.ratexp=.5*this.C*this.e,this.K=Math.tan(.5*this.phic0+Yt)/(Math.pow(Math.tan(.5*this.lat0+Yt),this.C)*yl(this.e*n,this.ratexp))}function VM(n){var t=n.x,e=n.y;return n.y=2*Math.atan(this.K*Math.pow(Math.tan(.5*e+Yt),this.C)*yl(this.e*Math.sin(e),this.ratexp))-Z,n.x=this.C*t,n}function WM(n){for(var t=1e-14,e=n.x/this.C,i=n.y,s=Math.pow(Math.tan(.5*i+Yt)/this.K,1/this.C),r=kM;r>0&&(i=2*Math.atan(s*yl(this.e*Math.sin(n.y),-.5*this.e))-Z,!(Math.abs(i-n.y)<t));--r)n.y=i;return r?(n.x=e,n.y=i,n):null}const Sl={init:HM,forward:VM,inverse:WM};function qM(){Sl.init.apply(this),this.rc&&(this.sinc0=Math.sin(this.phic0),this.cosc0=Math.cos(this.phic0),this.R2=2*this.rc,this.title||(this.title="Oblique Stereographic Alternative"))}function XM(n){var t,e,i,s;return n.x=ot(n.x-this.long0,this.over),Sl.forward.apply(this,[n]),t=Math.sin(n.y),e=Math.cos(n.y),i=Math.cos(n.x),s=this.k0*this.R2/(1+this.sinc0*t+this.cosc0*e*i),n.x=s*e*Math.sin(n.x),n.y=s*(this.cosc0*t-this.sinc0*e*i),n.x=this.a*n.x+this.x0,n.y=this.a*n.y+this.y0,n}function $M(n){var t,e,i,s,r;if(n.x=(n.x-this.x0)/this.a,n.y=(n.y-this.y0)/this.a,n.x/=this.k0,n.y/=this.k0,r=Be(n.x,n.y)){var a=2*Math.atan2(r,this.R2);t=Math.sin(a),e=Math.cos(a),s=Math.asin(e*this.sinc0+n.y*t*this.cosc0/r),i=Math.atan2(n.x*t,r*this.cosc0*e-n.y*this.sinc0*t)}else s=this.phic0,i=0;return n.x=i,n.y=s,Sl.inverse.apply(this,[n]),n.x=ot(n.x+this.long0,this.over),n}var jM=["Stereographic_North_Pole","Oblique_Stereographic","sterea","Oblique Stereographic Alternative","Double_Stereographic"];const YM={init:qM,forward:XM,inverse:$M,names:jM};function El(n,t,e){return t*=e,Math.tan(.5*(Z+n))*Math.pow((1-t)/(1+t),.5*e)}function KM(){this.coslat0=Math.cos(this.lat0),this.sinlat0=Math.sin(this.lat0),this.sphere?!isNaN(this.lat_ts)&&Math.abs(this.coslat0)<=at&&(this.k0=.5*(1+ke(this.lat0)*Math.sin(this.lat_ts))):(Math.abs(this.coslat0)<=at&&(this.lat0>0?this.con=1:this.con=-1),this.cons=Math.sqrt(Math.pow(1+this.e,1+this.e)*Math.pow(1-this.e,1-this.e)),!isNaN(this.lat_ts)&&Math.abs(this.coslat0)<=at&&Math.abs(Math.cos(this.lat_ts))>at&&(this.k0=.5*this.cons*yn(this.e,Math.sin(this.lat_ts),Math.cos(this.lat_ts))/fn(this.e,this.con*this.lat_ts,this.con*Math.sin(this.lat_ts))),this.ms1=yn(this.e,this.sinlat0,this.coslat0),this.X0=2*Math.atan(El(this.lat0,this.sinlat0,this.e))-Z,this.cosX0=Math.cos(this.X0),this.sinX0=Math.sin(this.X0))}function ZM(n){var t=n.x,e=n.y,i=Math.sin(e),s=Math.cos(e),r,a,o,l,h,u,c=ot(t-this.long0,this.over);return Math.abs(Math.abs(t-this.long0)-Math.PI)<=at&&Math.abs(e+this.lat0)<=at?(n.x=NaN,n.y=NaN,n):this.sphere?(r=2*this.k0/(1+this.sinlat0*i+this.coslat0*s*Math.cos(c)),n.x=this.a*r*s*Math.sin(c)+this.x0,n.y=this.a*r*(this.coslat0*i-this.sinlat0*s*Math.cos(c))+this.y0,n):(a=2*Math.atan(El(e,i,this.e))-Z,l=Math.cos(a),o=Math.sin(a),Math.abs(this.coslat0)<=at?(h=fn(this.e,e*this.con,this.con*i),u=2*this.a*this.k0*h/this.cons,n.x=this.x0+u*Math.sin(t-this.long0),n.y=this.y0-this.con*u*Math.cos(t-this.long0),n):(Math.abs(this.sinlat0)<at?(r=2*this.a*this.k0/(1+l*Math.cos(c)),n.y=r*o):(r=2*this.a*this.k0*this.ms1/(this.cosX0*(1+this.sinX0*o+this.cosX0*l*Math.cos(c))),n.y=r*(this.cosX0*o-this.sinX0*l*Math.cos(c))+this.y0),n.x=r*l*Math.sin(c)+this.x0,n))}function JM(n){n.x-=this.x0,n.y-=this.y0;var t,e,i,s,r,a=Math.sqrt(n.x*n.x+n.y*n.y);if(this.sphere){var o=2*Math.atan(a/(2*this.a*this.k0));return t=this.long0,e=this.lat0,a<=at?(n.x=t,n.y=e,n):(e=Math.asin(Math.cos(o)*this.sinlat0+n.y*Math.sin(o)*this.coslat0/a),Math.abs(this.coslat0)<at?this.lat0>0?t=ot(this.long0+Math.atan2(n.x,-1*n.y),this.over):t=ot(this.long0+Math.atan2(n.x,n.y),this.over):t=ot(this.long0+Math.atan2(n.x*Math.sin(o),a*this.coslat0*Math.cos(o)-n.y*this.sinlat0*Math.sin(o)),this.over),n.x=t,n.y=e,n)}else if(Math.abs(this.coslat0)<=at){if(a<=at)return e=this.lat0,t=this.long0,n.x=t,n.y=e,n;n.x*=this.con,n.y*=this.con,i=a*this.cons/(2*this.a*this.k0),e=this.con*qs(this.e,i),t=this.con*ot(this.con*this.long0+Math.atan2(n.x,-1*n.y),this.over)}else s=2*Math.atan(a*this.cosX0/(2*this.a*this.k0*this.ms1)),t=this.long0,a<=at?r=this.X0:(r=Math.asin(Math.cos(s)*this.sinX0+n.y*Math.sin(s)*this.cosX0/a),t=ot(this.long0+Math.atan2(n.x*Math.sin(s),a*this.cosX0*Math.cos(s)-n.y*this.sinX0*Math.sin(s)),this.over)),e=-1*qs(this.e,Math.tan(.5*(Z+r)));return n.x=t,n.y=e,n}var QM=["stere","Stereographic_South_Pole","Polar_Stereographic_variant_A","Polar_Stereographic_variant_B","Polar_Stereographic"];const tx={init:KM,forward:ZM,inverse:JM,names:QM,ssfn_:El};function ex(){this.k0||(this.k0=1);var n=this.lat0;this.lambda0=this.long0;var t=Math.sin(n),e=this.a,i=this.rf,s=1/i,r=2*s-Math.pow(s,2),a=this.e=Math.sqrt(r);this.R=this.k0*e*Math.sqrt(1-r)/(1-r*Math.pow(t,2)),this.alpha=Math.sqrt(1+r/(1-r)*Math.pow(Math.cos(n),4)),this.b0=Math.asin(t/this.alpha);var o=Math.log(Math.tan(Math.PI/4+this.b0/2)),l=Math.log(Math.tan(Math.PI/4+n/2)),h=Math.log((1+a*t)/(1-a*t));this.K=o-this.alpha*l+this.alpha*a/2*h}function nx(n){var t=Math.log(Math.tan(Math.PI/4-n.y/2)),e=this.e/2*Math.log((1+this.e*Math.sin(n.y))/(1-this.e*Math.sin(n.y))),i=-this.alpha*(t+e)+this.K,s=2*(Math.atan(Math.exp(i))-Math.PI/4),r=this.alpha*(n.x-this.lambda0),a=Math.atan(Math.sin(r)/(Math.sin(this.b0)*Math.tan(s)+Math.cos(this.b0)*Math.cos(r))),o=Math.asin(Math.cos(this.b0)*Math.sin(s)-Math.sin(this.b0)*Math.cos(s)*Math.cos(r));return n.y=this.R/2*Math.log((1+Math.sin(o))/(1-Math.sin(o)))+this.y0,n.x=this.R*a+this.x0,n}function ix(n){for(var t=n.x-this.x0,e=n.y-this.y0,i=t/this.R,s=2*(Math.atan(Math.exp(e/this.R))-Math.PI/4),r=Math.asin(Math.cos(this.b0)*Math.sin(s)+Math.sin(this.b0)*Math.cos(s)*Math.cos(i)),a=Math.atan(Math.sin(i)/(Math.cos(this.b0)*Math.cos(i)-Math.sin(this.b0)*Math.tan(s))),o=this.lambda0+a/this.alpha,l=0,h=r,u=-1e3,c=0;Math.abs(h-u)>1e-7;){if(++c>20)return;l=1/this.alpha*(Math.log(Math.tan(Math.PI/4+r/2))-this.K)+this.e*Math.log(Math.tan(Math.PI/4+Math.asin(this.e*Math.sin(h))/2)),u=h,h=2*Math.atan(Math.exp(l))-Math.PI/2}return n.x=o,n.y=h,n}var sx=["somerc"];const rx={init:ex,forward:nx,inverse:ix,names:sx};var Ni=1e-7;function ax(n){var t=["Hotine_Oblique_Mercator","Hotine_Oblique_Mercator_variant_A","Hotine_Oblique_Mercator_Azimuth_Natural_Origin"],e=typeof n.projName=="object"?Object.keys(n.projName)[0]:n.projName;return"no_uoff"in n||"no_off"in n||t.indexOf(e)!==-1||t.indexOf(js(e))!==-1}function ox(){var n,t,e,i,s,r,a,o,l,h,u=0,c,f=0,d=0,g=0,_=0,m=0,p=0;this.k0||(this.k0=1),this.no_off=ax(this),this.no_rot="no_rot"in this;var S=!1;"alpha"in this&&(S=!0);var v=!1;if("rectified_grid_angle"in this&&(v=!0),S&&(p=this.alpha),v&&(u=this.rectified_grid_angle,S||(p=0,S=!0)),S||v)f=this.longc;else if(d=this.long1,_=this.lat1,g=this.long2,m=this.lat2,Math.abs(_-m)<=Ni||(n=Math.abs(_))<=Ni||Math.abs(n-Z)<=Ni||Math.abs(Math.abs(this.lat0)-Z)<=Ni||Math.abs(Math.abs(m)-Z)<=Ni)throw new Error;var M=1-this.es;t=Math.sqrt(M),Math.abs(this.lat0)>at?(o=Math.sin(this.lat0),e=Math.cos(this.lat0),n=1-this.es*o*o,this.B=e*e,this.B=Math.sqrt(1+this.es*this.B*this.B/M),this.A=this.B*this.k0*t/n,i=this.B*t/(e*Math.sqrt(n)),s=i*i-1,s<=0?s=0:(s=Math.sqrt(s),this.lat0<0&&(s=-s)),this.E=s+=i,this.E*=Math.pow(fn(this.e,this.lat0,o),this.B)):(this.B=1/t,this.A=this.k0,this.E=i=s=1),S||v?(S?(c=Math.asin(Math.sin(p)/i),v||(u=p)):(c=u,p=Math.asin(i*Math.sin(c))),this.lam0=f-Math.asin(.5*(s-1/s)*Math.tan(c))/this.B):(r=Math.pow(fn(this.e,_,Math.sin(_)),this.B),a=Math.pow(fn(this.e,m,Math.sin(m)),this.B),s=this.E/r,l=(a-r)/(a+r),h=this.E*this.E,h=(h-a*r)/(h+a*r),n=d-g,n<-Math.PI?g-=Vs:n>Math.PI&&(g+=Vs),this.lam0=ot(.5*(d+g)-Math.atan(h*Math.tan(.5*this.B*(d-g))/l)/this.B,this.over),c=Math.atan(2*Math.sin(this.B*ot(d-this.lam0,this.over))/(s-1/s)),u=p=Math.asin(i*Math.sin(c))),this.singam=Math.sin(c),this.cosgam=Math.cos(c),this.sinrot=Math.sin(u),this.cosrot=Math.cos(u),this.rB=1/this.B,this.ArB=this.A*this.rB,this.BrA=1/this.ArB,this.no_off?this.u_0=0:(this.u_0=Math.abs(this.ArB*Math.atan(Math.sqrt(i*i-1)/Math.cos(p))),this.lat0<0&&(this.u_0=-this.u_0)),s=.5*c,this.v_pole_n=this.ArB*Math.log(Math.tan(Yt-s)),this.v_pole_s=this.ArB*Math.log(Math.tan(Yt+s))}function lx(n){var t={},e,i,s,r,a,o,l,h;if(n.x=n.x-this.lam0,Math.abs(Math.abs(n.y)-Z)>at){if(a=this.E/Math.pow(fn(this.e,n.y,Math.sin(n.y)),this.B),o=1/a,e=.5*(a-o),i=.5*(a+o),r=Math.sin(this.B*n.x),s=(e*this.singam-r*this.cosgam)/i,Math.abs(Math.abs(s)-1)<at)throw new Error;h=.5*this.ArB*Math.log((1-s)/(1+s)),o=Math.cos(this.B*n.x),Math.abs(o)<Ni?l=this.A*n.x:l=this.ArB*Math.atan2(e*this.cosgam+r*this.singam,o)}else h=n.y>0?this.v_pole_n:this.v_pole_s,l=this.ArB*n.y;return this.no_rot?(t.x=l,t.y=h):(l-=this.u_0,t.x=h*this.cosrot+l*this.sinrot,t.y=l*this.cosrot-h*this.sinrot),t.x=this.a*t.x+this.x0,t.y=this.a*t.y+this.y0,n.z!==void 0&&(t.z=n.z),n.m!==void 0&&(t.m=n.m),t}function hx(n){var t,e,i,s,r,a,o,l={};if(n.x=(n.x-this.x0)*(1/this.a),n.y=(n.y-this.y0)*(1/this.a),this.no_rot?(e=n.y,t=n.x):(e=n.x*this.cosrot-n.y*this.sinrot,t=n.y*this.cosrot+n.x*this.sinrot+this.u_0),i=Math.exp(-this.BrA*e),s=.5*(i-1/i),r=.5*(i+1/i),a=Math.sin(this.BrA*t),o=(a*this.cosgam+s*this.singam)/r,Math.abs(Math.abs(o)-1)<at)l.x=0,l.y=o<0?-Z:Z;else{if(l.y=this.E/Math.sqrt((1+o)/(1-o)),l.y=qs(this.e,Math.pow(l.y,1/this.B)),l.y===1/0)throw new Error;l.x=-this.rB*Math.atan2(s*this.cosgam-a*this.singam,Math.cos(this.BrA*t))}return l.x+=this.lam0,n.z!==void 0&&(l.z=n.z),n.m!==void 0&&(l.m=n.m),l}var cx=["Hotine_Oblique_Mercator","Hotine Oblique Mercator","Hotine_Oblique_Mercator_variant_A","Hotine_Oblique_Mercator_Variant_B","Hotine_Oblique_Mercator_Azimuth_Natural_Origin","Hotine_Oblique_Mercator_Two_Point_Natural_Origin","Hotine_Oblique_Mercator_Azimuth_Center","Oblique_Mercator","omerc"];const ux={init:ox,forward:lx,inverse:hx,names:cx};function fx(){if(this.lat2||(this.lat2=this.lat1),this.k0||(this.k0=1),/west[\W_]*orientated/i.test(this.projName)&&(this.x0=-this.x0,this.axis==="enu"&&(this.axis="wnu")),!(Math.abs(this.lat1+this.lat2)<at)){var n=this.b/this.a;this.e=Math.sqrt(1-n*n);var t=Math.sin(this.lat1),e=Math.cos(this.lat1),i=yn(this.e,t,e),s=fn(this.e,this.lat1,t),r=Math.sin(this.lat2),a=Math.cos(this.lat2),o=yn(this.e,r,a),l=fn(this.e,this.lat2,r),h=fn(this.e,this.lat0,Math.sin(this.lat0));Math.abs(this.lat1-this.lat2)>at?this.ns=Math.log(i/o)/Math.log(s/l):this.ns=t,isNaN(this.ns)&&(this.ns=t),this.f0=i/(this.ns*Math.pow(s,this.ns)),this.rh=Math.abs(Math.abs(this.lat0)-Z)<at?0:this.a*this.f0*Math.pow(h,this.ns),this.title||(this.title="Lambert Conformal Conic")}}function dx(n){var t=n.x,e=n.y;Math.abs(2*Math.abs(e)-Math.PI)<=at&&(e=ke(e)*(Z-2*at));var i=Math.abs(Math.abs(e)-Z),s,r;if(i>at)s=fn(this.e,e,Math.sin(e)),r=this.a*this.f0*Math.pow(s,this.ns);else{if(i=e*this.ns,i<=0)return null;r=0}var a=this.ns*ot(t-this.long0,this.over);return n.x=this.k0*(r*Math.sin(a))+this.x0,n.y=this.k0*(this.rh-r*Math.cos(a))+this.y0,n}function px(n){var t,e,i,s,r,a=(n.x-this.x0)/this.k0,o=this.rh-(n.y-this.y0)/this.k0;this.ns>0?(t=Math.sqrt(a*a+o*o),e=1):(t=-Math.sqrt(a*a+o*o),e=-1);var l=0;if(t!==0&&(l=Math.atan2(e*a,e*o)),t!==0||this.ns>0){if(e=1/this.ns,i=Math.pow(t/(this.a*this.f0),e),s=qs(this.e,i),s===-9999)return null}else s=-Z;return r=ot(l/this.ns+this.long0,this.over),n.x=r,n.y=s,n}var mx=["Lambert Tangential Conformal Conic Projection","Lambert_Conformal_Conic","Lambert_Conformal_Conic_1SP","Lambert_Conformal_Conic_2SP","lcc","Lambert Conic Conformal (1SP)","Lambert Conic Conformal (2SP)","Lambert Conic Conformal (West Orientated)","Lambert_Conic_Conformal_(West_Orientated)"];const _x={init:fx,forward:dx,inverse:px,names:mx};var Gu=1089e3,Bu=654e3,gx=.02946529277,vx=.02515965696,pc=1193845912e-16,mc=-4668270147e-16,_c=9233980362e-21,gc=1523735715e-21,vc=1696780024e-27,Mc=4408314235e-27,xc=-8331083518e-33,yc=-3689471323e-33;function zu(n,t){var e=n*n,i=t*t,s=e*e,r=i*i;return[gx+pc*n-mc*t-2*gc*n*t+_c*(e-i)+vc*n*(e-3*i)-Mc*t*(3*e-i)+4*xc*n*t*(e-i)+yc*(s+r-6*e*i),vx+pc*t+mc*n+2*_c*n*t+gc*(e-i)+Mc*n*(e-3*i)+vc*t*(3*e-i)-4*yc*n*t*(e-i)+xc*(s+r-6*e*i)]}function Mx(){var n=js(this.projName).toLowerCase();this.modified=n==="mod_krovak"||n.indexOf("krovak_modified")===0,this.a=6377397155e-3,this.es=.006674372230614,this.e=Math.sqrt(this.es),this.lat0||(this.lat0=.863937979737193),this.long0||(this.long0=.7417649320975901-.308341501185665),this.k0||(this.k0=.9999),this.s45=.785398163397448,this.s90=2*this.s45,this.fi0=this.lat0,this.e2=this.es,this.e=Math.sqrt(this.e2),this.alfa=Math.sqrt(1+this.e2*Math.pow(Math.cos(this.fi0),4)/(1-this.e2)),this.uq=1.04216856380474,this.u0=Math.asin(Math.sin(this.fi0)/this.alfa),this.g=Math.pow((1+this.e*Math.sin(this.fi0))/(1-this.e*Math.sin(this.fi0)),this.alfa*this.e/2),this.k=Math.tan(this.u0/2+this.s45)/Math.pow(Math.tan(this.fi0/2+this.s45),this.alfa)*this.g,this.k1=this.k0,this.n0=this.a*Math.sqrt(1-this.e2)/(1-this.e2*Math.pow(Math.sin(this.fi0),2)),this.s0=1.37008346281555,this.n=Math.sin(this.s0),this.ro0=this.k1*this.n0/Math.tan(this.s0),this.ad=this.s90-this.uq}function xx(n){var t,e,i,s,r,a,o,l,h=n.x,u=n.y,c=ot(h-this.long0,this.over);return t=Math.pow((1+this.e*Math.sin(u))/(1-this.e*Math.sin(u)),this.alfa*this.e/2),e=2*(Math.atan(this.k*Math.pow(Math.tan(u/2+this.s45),this.alfa)/t)-this.s45),i=-c*this.alfa,s=Math.asin(Math.cos(this.ad)*Math.sin(e)+Math.sin(this.ad)*Math.cos(e)*Math.cos(i)),r=Math.asin(Math.cos(e)*Math.sin(i)/Math.cos(s)),a=this.n*r,o=this.ro0*Math.pow(Math.tan(this.s0/2+this.s45),this.n)/Math.pow(Math.tan(s/2+this.s45),this.n),n.y=o*Math.cos(a)/1,n.x=o*Math.sin(a)/1,this.modified&&(l=zu(n.y-Gu,n.x-Bu),n.y-=l[0],n.x-=l[1]),n.y+=this.y0,n.x+=this.x0,this.czech||(n.y*=-1,n.x*=-1),n}function yx(n){var t,e,i,s,r,a,o,l,h,u=n.x;n.x=n.y,n.y=u,this.czech||(n.y*=-1,n.x*=-1),n.x-=this.y0,n.y-=this.x0,this.modified&&(l=zu(n.x-Gu,n.y-Bu),n.x+=l[0],n.y+=l[1]),a=Math.sqrt(n.x*n.x+n.y*n.y),r=Math.atan2(n.y,n.x),s=r/Math.sin(this.s0),i=2*(Math.atan(Math.pow(this.ro0/a,1/this.n)*Math.tan(this.s0/2+this.s45))-this.s45),t=Math.asin(Math.cos(this.ad)*Math.sin(i)-Math.sin(this.ad)*Math.cos(i)*Math.cos(s)),e=Math.asin(Math.cos(i)*Math.sin(s)/Math.cos(t)),n.x=this.long0-e/this.alfa,o=t,h=0;var c=0;do n.y=2*(Math.atan(Math.pow(this.k,-1/this.alfa)*Math.pow(Math.tan(t/2+this.s45),1/this.alfa)*Math.pow((1+this.e*Math.sin(o))/(1-this.e*Math.sin(o)),this.e/2))-this.s45),Math.abs(o-n.y)<1e-10&&(h=1),o=n.y,c+=1;while(h===0&&c<15);return c>=15?null:n}var Sx=["Krovak","Krovak Modified","Krovak (North Orientated)","Krovak Modified (North Orientated)","krovak","mod_krovak"];const Ex={init:Mx,forward:xx,inverse:yx,names:Sx};function Ys(n){return Math.abs(n)<Z?n:n-ke(n)*Math.PI}function bx(){this.hyperbolic=!!this.hyperbolic||js(this.projName).toLowerCase()==="hyperbolic_cassini_soldner",this.sphere||(this.en=rs(this.es),this.m0=an(this.lat0,Math.sin(this.lat0),Math.cos(this.lat0),this.en))}function ku(n,t){var e=this.es,i=Math.sin(t),s=Math.cos(t),r=an(t,i,s,this.en),a=1/Math.sqrt(1-e*i*i),o=Math.tan(t),l=o*o,h=n*s,u=e*s*s/(1-e),c=h*h,f=a*h*(1-c*l*(1/6+(8-l+8*u)*c/120)),d=r-this.m0+a*o*c*(.5+(5-l+6*u)*c/24);if(this.hyperbolic){var g=a*a*a*(1-e);d-=d*d*d/(6*g*a)}return[f,d]}function Ax(n,t,e,i,s){for(var r=0,a=0,o=0,l=0,h=0;h<15;h++){var u=n(i,s),c=u[0]-t,f=u[1]-e;if(Math.abs(c)<1e-12&&Math.abs(f)<1e-12)return[i,s];if(h===0||Math.abs(c)>1e-6||Math.abs(f)>1e-6){var d=i>0?-1e-6:1e-6,g=n(i+d,s),_=(g[0]-u[0])/d,m=(g[1]-u[1])/d,p=s>0?-1e-6:1e-6;g=n(i,s+p);var S=(g[0]-u[0])/p,v=(g[1]-u[1])/p,M=_*v-S*m;M!==0&&(r=v/M,a=-S/M,o=-m/M,l=_/M)}i-=Math.max(Math.min(c*r+f*a,.3),-.3),i=Math.max(Math.min(i,Math.PI),-Math.PI),s-=Math.max(Math.min(c*o+f*l,.3),-.3),s=Math.max(Math.min(s,Z),-Z)}return null}function Tx(n){var t,e,i=n.x,s=n.y;if(i=ot(i-this.long0,this.over),this.sphere)t=this.a*Math.asin(Math.cos(s)*Math.sin(i)),e=this.a*(Math.atan2(Math.tan(s),Math.cos(i))-this.lat0);else{var r=ku.call(this,i,s);t=this.a*r[0],e=this.a*r[1]}return n.x=t+this.x0,n.y=e+this.y0,n}function wx(n){n.x-=this.x0,n.y-=this.y0;var t=n.x/this.a,e=n.y/this.a,i,s;if(this.sphere){var r=e+this.lat0;i=Math.asin(Math.sin(r)*Math.cos(t)),s=Math.atan2(Math.tan(t),Math.cos(r))}else{var a=this.es,o=as(this.m0+e,a,this.en);if(Math.abs(Math.abs(o)-Z)<=at)return n.x=this.long0,n.y=Z,e<0&&(n.y*=-1),n;var l=Math.tan(o),h=l*l,u=Math.sin(o),c=1/Math.sqrt(1-a*u*u),f=c*c*c*(1-a),d=t/c,g=d*d;i=o-c*l/f*g*(.5-(1+3*h)*g/24),s=d*(1-h*g*(1/3-(1+3*h)*g/15))/Math.cos(o);var _=Ax(ku.bind(this),t,e,s,i);if(!_)return null;s=_[0],i=_[1]}return n.x=ot(s+this.long0,this.over),n.y=this.sphere?Ys(i):i,n}var Rx=["Cassini","Cassini_Soldner","Hyperbolic_Cassini_Soldner","cass"];const Cx={init:bx,forward:Tx,inverse:wx,names:Rx};function vn(n,t){var e;return n>1e-7?(e=n*t,(1-n*n)*(t/(1-e*e)-.5/n*Math.log((1-e)/(1+e)))):2*t}var Px=.3333333333333333,Ix=.17222222222222222,Lx=.10257936507936508,Nx=.06388888888888888,Dx=.0664021164021164,Ux=.016415012942191543;function Hu(n){var t,e=[];return e[0]=n*Px,t=n*n,e[0]+=t*Ix,e[1]=t*Nx,t*=n,e[0]+=t*Lx,e[1]+=t*Dx,e[2]=t*Ux,e}function Vu(n,t){var e=n+n;return n+t[0]*Math.sin(e)+t[1]*Math.sin(e+e)+t[2]*Math.sin(e+e+e)}var Ho=1,Vo=2,Wo=3,Ir=4;function Fx(){var n=Math.abs(this.lat0);if(Math.abs(n-Z)<at?this.mode=this.lat0<0?Ho:Vo:Math.abs(n)<at?this.mode=Wo:this.mode=Ir,this.es>0){var t;switch(this.qp=vn(this.e,1),this.mmf=.5/(1-this.es),this.apa=Hu(this.es),this.mode){case Vo:this.dd=1;break;case Ho:this.dd=1;break;case Wo:this.rq=Math.sqrt(.5*this.qp),this.dd=1/this.rq,this.xmf=1,this.ymf=.5*this.qp;break;case Ir:this.rq=Math.sqrt(.5*this.qp),t=Math.sin(this.lat0),this.sinb1=vn(this.e,t)/this.qp,this.cosb1=Math.sqrt(1-this.sinb1*this.sinb1),this.dd=Math.cos(this.lat0)/(Math.sqrt(1-this.es*t*t)*this.rq*this.cosb1),this.ymf=(this.xmf=this.rq)/this.dd,this.xmf*=this.dd;break}}else this.mode===Ir&&(this.sinph0=Math.sin(this.lat0),this.cosph0=Math.cos(this.lat0))}function Ox(n){var t,e,i,s,r,a,o,l,h,u,c=n.x,f=n.y;if(c=ot(c-this.long0,this.over),this.sphere){if(r=Math.sin(f),u=Math.cos(f),i=Math.cos(c),this.mode===this.OBLIQ||this.mode===this.EQUIT){if(e=this.mode===this.EQUIT?1+u*i:1+this.sinph0*r+this.cosph0*u*i,e<=at)return null;e=Math.sqrt(2/e),t=e*u*Math.sin(c),e*=this.mode===this.EQUIT?r:this.cosph0*r-this.sinph0*u*i}else if(this.mode===this.N_POLE||this.mode===this.S_POLE){if(this.mode===this.N_POLE&&(i=-i),Math.abs(f+this.lat0)<at)return null;e=Yt-f*.5,e=2*(this.mode===this.S_POLE?Math.cos(e):Math.sin(e)),t=e*Math.sin(c),e*=i}}else{switch(o=0,l=0,h=0,i=Math.cos(c),s=Math.sin(c),r=Math.sin(f),a=vn(this.e,r),(this.mode===this.OBLIQ||this.mode===this.EQUIT)&&(o=a/this.qp,l=Math.sqrt(1-o*o)),this.mode){case this.OBLIQ:h=1+this.sinb1*o+this.cosb1*l*i;break;case this.EQUIT:h=1+l*i;break;case this.N_POLE:h=Z+f,a=this.qp-a;break;case this.S_POLE:h=f-Z,a=this.qp+a;break}if(Math.abs(h)<at)return null;switch(this.mode){case this.OBLIQ:case this.EQUIT:h=Math.sqrt(2/h),this.mode===this.OBLIQ?e=this.ymf*h*(this.cosb1*o-this.sinb1*l*i):e=(h=Math.sqrt(2/(1+l*i)))*o*this.ymf,t=this.xmf*h*l*s;break;case this.N_POLE:case this.S_POLE:a>=0?(t=(h=Math.sqrt(a))*s,e=i*(this.mode===this.S_POLE?h:-h)):t=e=0;break}}return n.x=this.a*t+this.x0,n.y=this.a*e+this.y0,n}function Gx(n){n.x-=this.x0,n.y-=this.y0;var t=n.x/this.a,e=n.y/this.a,i,s,r,a,o,l,h;if(this.sphere){var u=0,c,f=0;if(c=Math.sqrt(t*t+e*e),s=c*.5,s>1)return null;switch(s=2*Math.asin(s),(this.mode===this.OBLIQ||this.mode===this.EQUIT)&&(f=Math.sin(s),u=Math.cos(s)),this.mode){case this.EQUIT:s=Math.abs(c)<=at?0:Math.asin(e*f/c),t*=f,e=u*c;break;case this.OBLIQ:s=Math.abs(c)<=at?this.lat0:Math.asin(u*this.sinph0+e*f*this.cosph0/c),t*=f*this.cosph0,e=(u-Math.sin(s)*this.sinph0)*c;break;case this.N_POLE:e=-e,s=Z-s;break;case this.S_POLE:s-=Z;break}i=e===0&&(this.mode===this.EQUIT||this.mode===this.OBLIQ)?0:Math.atan2(t,e)}else{if(h=0,this.mode===this.OBLIQ||this.mode===this.EQUIT){if(t/=this.dd,e*=this.dd,l=Math.sqrt(t*t+e*e),l<at)return n.x=this.long0,n.y=this.lat0,n;a=2*Math.asin(.5*l/this.rq),r=Math.cos(a),t*=a=Math.sin(a),this.mode===this.OBLIQ?(h=r*this.sinb1+e*a*this.cosb1/l,o=this.qp*h,e=l*this.cosb1*r-e*this.sinb1*a):(h=e*a/l,o=this.qp*h,e=l*r)}else if(this.mode===this.N_POLE||this.mode===this.S_POLE){if(this.mode===this.N_POLE&&(e=-e),o=t*t+e*e,!o)return n.x=this.long0,n.y=this.lat0,n;h=1-o/this.qp,this.mode===this.S_POLE&&(h=-h)}i=Math.atan2(t,e),s=Vu(Math.asin(h),this.apa)}return n.x=ot(this.long0+i,this.over),n.y=s,n}var Bx=["Lambert Azimuthal Equal Area","Lambert_Azimuthal_Equal_Area","laea"];const zx={init:Fx,forward:Ox,inverse:Gx,names:Bx,S_POLE:Ho,N_POLE:Vo,EQUIT:Wo,OBLIQ:Ir};function Ln(n){return Math.abs(n)>1&&(n=n>1?1:-1),Math.asin(n)}function kx(){Math.abs(this.lat1+this.lat2)<at||(this.temp=this.b/this.a,this.es=1-Math.pow(this.temp,2),this.e3=Math.sqrt(this.es),this.sin_po=Math.sin(this.lat1),this.cos_po=Math.cos(this.lat1),this.t1=this.sin_po,this.con=this.sin_po,this.ms1=yn(this.e3,this.sin_po,this.cos_po),this.qs1=vn(this.e3,this.sin_po),this.sin_po=Math.sin(this.lat2),this.cos_po=Math.cos(this.lat2),this.t2=this.sin_po,this.ms2=yn(this.e3,this.sin_po,this.cos_po),this.qs2=vn(this.e3,this.sin_po),this.sin_po=Math.sin(this.lat0),this.cos_po=Math.cos(this.lat0),this.t3=this.sin_po,this.qs0=vn(this.e3,this.sin_po),Math.abs(this.lat1-this.lat2)>at?this.ns0=(this.ms1*this.ms1-this.ms2*this.ms2)/(this.qs2-this.qs1):this.ns0=this.con,this.c=this.ms1*this.ms1+this.ns0*this.qs1,this.rh=this.a*Math.sqrt(this.c-this.ns0*this.qs0)/this.ns0)}function Hx(n){var t=n.x,e=n.y;this.sin_phi=Math.sin(e),this.cos_phi=Math.cos(e);var i=vn(this.e3,this.sin_phi),s=this.a*Math.sqrt(this.c-this.ns0*i)/this.ns0,r=this.ns0*ot(t-this.long0,this.over),a=s*Math.sin(r)+this.x0,o=this.rh-s*Math.cos(r)+this.y0;return n.x=a,n.y=o,n}function Vx(n){var t,e,i,s,r,a;return n.x-=this.x0,n.y=this.rh-n.y+this.y0,this.ns0>=0?(t=Math.sqrt(n.x*n.x+n.y*n.y),i=1):(t=-Math.sqrt(n.x*n.x+n.y*n.y),i=-1),s=0,t!==0&&(s=Math.atan2(i*n.x,i*n.y)),i=t*this.ns0/this.a,this.sphere?a=Math.asin((this.c-i*i)/(2*this.ns0)):(e=(this.c-i*i)/this.ns0,a=this.phi1z(this.e3,e)),r=ot(s/this.ns0+this.long0,this.over),n.x=r,n.y=a,n}function Wx(n,t){var e,i,s,r,a,o=Ln(.5*t);if(n<at)return o;for(var l=n*n,h=1;h<=25;h++)if(e=Math.sin(o),i=Math.cos(o),s=n*e,r=1-s*s,a=.5*r*r/i*(t/(1-l)-e/r+.5/n*Math.log((1-s)/(1+s))),o=o+a,Math.abs(a)<=1e-7)return o;return null}var qx=["Albers_Conic_Equal_Area","Albers_Equal_Area","Albers","aea"];const Xx={init:kx,forward:Hx,inverse:Vx,names:qx,phi1z:Wx};function $x(){this.sin_p14=Math.sin(this.lat0),this.cos_p14=Math.cos(this.lat0),this.infinity_dist=1e3*this.a,this.rc=1}function jx(n){var t,e,i,s,r,a,o,l,h=n.x,u=n.y;return i=ot(h-this.long0,this.over),t=Math.sin(u),e=Math.cos(u),s=Math.cos(i),a=this.sin_p14*t+this.cos_p14*e*s,r=1,a>0||Math.abs(a)<=at?(o=this.x0+this.a*r*e*Math.sin(i)/a,l=this.y0+this.a*r*(this.cos_p14*t-this.sin_p14*e*s)/a):(o=this.x0+this.infinity_dist*e*Math.sin(i),l=this.y0+this.infinity_dist*(this.cos_p14*t-this.sin_p14*e*s)),n.x=o,n.y=l,n}function Yx(n){var t,e,i,s,r,a;return n.x=(n.x-this.x0)/this.a,n.y=(n.y-this.y0)/this.a,n.x/=this.k0,n.y/=this.k0,(t=Math.sqrt(n.x*n.x+n.y*n.y))?(s=Math.atan2(t,this.rc),e=Math.sin(s),i=Math.cos(s),a=Ln(i*this.sin_p14+n.y*e*this.cos_p14/t),r=Math.atan2(n.x*e,t*this.cos_p14*i-n.y*this.sin_p14*e),r=ot(this.long0+r,this.over)):(a=this.phic0,r=0),n.x=r,n.y=a,n}var Kx=["gnom"];const Zx={init:$x,forward:jx,inverse:Yx,names:Kx};function Jx(n,t){var e=1-(1-n*n)/(2*n)*Math.log((1-n)/(1+n));if(Math.abs(Math.abs(t)-e)<1e-6)return t<0?-1*Z:Z;for(var i=Math.asin(.5*t),s,r,a,o,l=0;l<30;l++)if(r=Math.sin(i),a=Math.cos(i),o=n*r,s=Math.pow(1-o*o,2)/(2*a)*(t/(1-n*n)-r/(1-o*o)+.5/n*Math.log((1-o)/(1+o))),i+=s,Math.abs(s)<=1e-10)return i;return NaN}function Qx(){this.sphere||(this.k0=yn(this.e,Math.sin(this.lat_ts),Math.cos(this.lat_ts)))}function t2(n){var t=n.x,e=n.y,i,s,r=ot(t-this.long0,this.over);if(this.sphere)i=this.x0+this.a*r*Math.cos(this.lat_ts),s=this.y0+this.a*Math.sin(e)/Math.cos(this.lat_ts);else{var a=vn(this.e,Math.sin(e));i=this.x0+this.a*this.k0*r,s=this.y0+this.a*a*.5/this.k0}return n.x=i,n.y=s,n}function e2(n){n.x-=this.x0,n.y-=this.y0;var t,e;return this.sphere?(t=ot(this.long0+n.x/this.a/Math.cos(this.lat_ts),this.over),e=Math.asin(n.y/this.a*Math.cos(this.lat_ts))):(e=Jx(this.e,2*n.y*this.k0/this.a),t=ot(this.long0+n.x/(this.a*this.k0),this.over)),n.x=t,n.y=e,n}var n2=["cea"];const i2={init:Qx,forward:t2,inverse:e2,names:n2};function s2(){if(!this.lat0)throw new Error("Invalid value for lat_0: lat_0 should be different from 0");this.k0||(this.k0=1);var n=this.alpha!==void 0?this.alpha:(parseFloat(this.azi)||0)*fe,t=Math.sin(this.lat0),e=1-this.es*t*t,i=1/Math.sqrt(e),s=(1-this.es)*i/e;this.kRg=this.k0*Math.sqrt(i*s),this.p0s=Math.atan(Math.sqrt(s/i)*Math.tan(this.lat0)),this.A=t/Math.sin(this.p0s),e=this.e*t,this.C=.5*this.e*this.A*Math.log((1+e)/(1-e))-this.A*Math.log(Math.tan(Yt+.5*this.lat0))+Math.log(Math.tan(Yt+.5*this.p0s)),e=n+n,this.Cb=1/(12*this.kRg*this.kRg),this.Ca=(1-Math.cos(e))*this.Cb,this.Cb*=Math.sin(e),this.Cc=3*(this.Ca*this.Ca-this.Cb*this.Cb),this.Cd=6*this.Ca*this.Cb}function r2(n){var t=ot(n.x-this.long0,this.over),e=n.y,i=this.A*Math.log(Math.tan(Yt+.5*e)),s=this.e*Math.sin(e),r=.5*this.e*this.A*Math.log((1+s)/(1-s)),a=2*(Math.atan(Math.exp(i-r+this.C))-Yt),o=a-this.p0s,l=Math.cos(a),h=l*l,u=Math.sin(a),c=u*u,f=this.A*l,d=.5*this.A*f*u,g=d*this.A*this.A*(5*h-c)/12,_=f*this.A*this.A,m=_*(h-c)/6;_*=this.A*this.A*(5*h*h+c*(c-18*h))/120,s=t*t;var p=this.kRg*t*(f+s*(m+s*_)),S=this.kRg*(o+s*(d+s*g)),v=p*p,M=S*S;return i=3*p*M-p*v,r=S*M-3*v*S,p+=this.Ca*i+this.Cb*r,S+=this.Ca*r-this.Cb*i,n.x=this.a*p+this.x0,n.y=this.a*S+this.y0,n}function a2(n){var t=(n.x-this.x0)/this.a,e=(n.y-this.y0)/this.a,i=t*t,s=e*e,r=3*t*s-t*i,a=e*s-3*i*e,o=t*(5*s*s+i*(-10*s+i)),l=e*(5*i*i+s*(-10*i+s));t+=-this.Ca*r-this.Cb*a+this.Cc*o+this.Cd*l,e+=this.Cb*r-this.Ca*a-this.Cd*o+this.Cc*l;for(var h=this.p0s+e/this.kRg,u=h+this.lat0-this.p0s,c,f,d=20;d&&(r=this.A*Math.log(Math.tan(Yt+.5*u)),f=this.e*Math.sin(u),a=.5*this.e*this.A*Math.log((1+f)/(1-f)),c=h-2*(Math.atan(Math.exp(r-a+this.C))-Yt),u+=c,!(Math.abs(c)<at));--d);c=this.e*Math.sin(u),c=1-c*c;var g=(1-this.es)/(c*Math.sqrt(c));c=Math.tan(h);var _=c*c,m=this.kRg*this.kRg,p=g*this.k0*this.kRg,S=c/(2*p),v=c*(5+3*_)/(24*p*m);p=Math.cos(h)*this.kRg*this.A;var M=1/p;p*=m;var b=(1+2*_)/(6*p),T=(5+_*(28+24*_))/(120*p*m);return i=t*t,n.x=ot(t*(M+i*(-b+i*T))+this.long0,this.over),n.y=u+i*(-S+v*i),n}var o2=["Laborde_Oblique_Mercator","labrd"];const l2={init:s2,forward:r2,inverse:a2,names:o2};function h2(){if(this.lat_ts=this.lat_ts||0,this.title=this.title||"Equidistant Cylindrical (Plate Carre)",this.rc=Math.cos(this.lat_ts),this.es){var n=Math.sin(this.lat_ts),t=1/Math.sqrt(1-this.es*n*n);this.rc*=t,this.en=rs(this.es),this.ml0=an(this.lat0,Math.sin(this.lat0),Math.cos(this.lat0),this.en)}}function c2(n){var t=n.x,e=n.y,i=ot(t-this.long0,this.over);return n.x=this.x0+this.a*i*this.rc,this.es?n.y=this.y0+this.a*(an(e,Math.sin(e),Math.cos(e),this.en)-this.ml0):n.y=this.y0+this.a*(e-this.lat0),n}function u2(n){var t=n.x,e=n.y;return n.x=ot(this.long0+(t-this.x0)/(this.a*this.rc),this.over),this.es?n.y=as((e-this.y0)/this.a+this.ml0,this.es,this.en):n.y=this.lat0+(e-this.y0)/this.a,n}var f2=["Equirectangular","Equidistant_Cylindrical","Equidistant_Cylindrical_Spherical","Equidistant_Cylindrical_Ellipsoidal","Plate_Carree","eqc"];const d2={init:h2,forward:c2,inverse:u2,names:f2};function Kr(n){return 1-.25*n*(1+n/16*(3+1.25*n))}function Zr(n){return .375*n*(1+.25*n*(1+.46875*n))}function Jr(n){return .05859375*n*n*(1+.75*n)}function Qr(n){return n*n*n*(35/3072)}function Ye(n,t,e,i,s){return n*s-t*Math.sin(2*s)+e*Math.sin(4*s)-i*Math.sin(6*s)}function p2(n,t,e){var i=t*e;return n/Math.sqrt(1-i*i)}var Sc=20;function m2(){this.temp=this.b/this.a,this.es=1-Math.pow(this.temp,2),this.e=Math.sqrt(this.es),this.e0=Kr(this.es),this.e1=Zr(this.es),this.e2=Jr(this.es),this.e3=Qr(this.es),this.ml0=this.a*Ye(this.e0,this.e1,this.e2,this.e3,this.lat0)}function _2(n){var t=n.x,e=n.y,i,s,r,a=ot(t-this.long0,this.over);if(r=a*Math.sin(e),this.sphere)Math.abs(e)<=at?(i=this.a*a,s=-1*this.a*this.lat0):(i=this.a*Math.sin(r)/Math.tan(e),s=this.a*(Ys(e-this.lat0)+(1-Math.cos(r))/Math.tan(e)));else if(Math.abs(e)<=at)i=this.a*a,s=-1*this.ml0;else{var o=p2(this.a,this.e,Math.sin(e))/Math.tan(e);i=o*Math.sin(r),s=this.a*Ye(this.e0,this.e1,this.e2,this.e3,e)-this.ml0+o*(1-Math.cos(r))}return n.x=i+this.x0,n.y=s+this.y0,n}function g2(n){var t,e,i,s,r,a,o,l,h;if(i=n.x-this.x0,s=n.y-this.y0,this.sphere)if(Math.abs(s+this.a*this.lat0)<=at)t=ot(i/this.a+this.long0,this.over),e=0;else{a=this.lat0+s/this.a,o=i*i/this.a/this.a+a*a,l=a;var u;for(r=Sc;r;--r)if(u=Math.tan(l),h=-1*(a*(l*u+1)-l-.5*(l*l+o)*u)/((l-a)/u-1),l+=h,Math.abs(h)<=at){e=l;break}t=ot(this.long0+Math.asin(i*Math.tan(l)/this.a)/Math.sin(e),this.over)}else if(Math.abs(s+this.ml0)<=at)e=0,t=ot(this.long0+i/this.a,this.over);else{a=(this.ml0+s)/this.a,o=i*i/this.a/this.a+a*a,l=a;var c,f,d,g,_;for(r=Sc;r;--r)if(_=this.e*Math.sin(l),c=Math.sqrt(1-_*_)*Math.tan(l),f=this.a*Ye(this.e0,this.e1,this.e2,this.e3,l),d=this.e0-2*this.e1*Math.cos(2*l)+4*this.e2*Math.cos(4*l)-6*this.e3*Math.cos(6*l),g=f/this.a,h=(a*(c*g+1)-g-.5*c*(g*g+o))/(this.es*Math.sin(2*l)*(g*g+o-2*a*g)/(4*c)+(a-g)*(c*d-2/Math.sin(2*l))-d),l-=h,Math.abs(h)<=at){e=l;break}c=Math.sqrt(1-this.es*Math.pow(Math.sin(e),2))*Math.tan(e),t=ot(this.long0+Math.asin(i*c/this.a)/Math.sin(e),this.over)}return n.x=t,n.y=e,n}var v2=["Polyconic","American_Polyconic","poly"];const M2={init:m2,forward:_2,inverse:g2,names:v2};var x2=1;function y2(){this.A=[],this.A[1]=.6399175073,this.A[2]=-.1358797613,this.A[3]=.063294409,this.A[4]=-.02526853,this.A[5]=.0117879,this.A[6]=-.0055161,this.A[7]=.0026906,this.A[8]=-.001333,this.A[9]=67e-5,this.A[10]=-34e-5,this.B_re=[],this.B_im=[],this.B_re[1]=.7557853228,this.B_im[1]=0,this.B_re[2]=.249204646,this.B_im[2]=.003371507,this.B_re[3]=-.001541739,this.B_im[3]=.04105856,this.B_re[4]=-.10162907,this.B_im[4]=.01727609,this.B_re[5]=-.26623489,this.B_im[5]=-.36249218,this.B_re[6]=-.6870983,this.B_im[6]=-1.1651967,this.C_re=[],this.C_im=[],this.C_re[1]=1.3231270439,this.C_im[1]=0,this.C_re[2]=-.577245789,this.C_im[2]=-.007809598,this.C_re[3]=.508307513,this.C_im[3]=-.112208952,this.C_re[4]=-.15094762,this.C_im[4]=.18200602,this.C_re[5]=1.01418179,this.C_im[5]=1.64497696,this.C_re[6]=1.9660549,this.C_im[6]=2.5127645,this.D=[],this.D[1]=1.5627014243,this.D[2]=.5185406398,this.D[3]=-.03333098,this.D[4]=-.1052906,this.D[5]=-.0368594,this.D[6]=.007317,this.D[7]=.0122,this.D[8]=.00394,this.D[9]=-.0013}function S2(n){var t,e=n.x,i=n.y,s=i-this.lat0,r=e-this.long0,a=s/Es*1e-5,o=r,l=1,h=0;for(t=1;t<=10;t++)l=l*a,h=h+this.A[t]*l;var u=h,c=o,f=1,d=0,g,_,m=0,p=0;for(t=1;t<=6;t++)g=f*u-d*c,_=d*u+f*c,f=g,d=_,m=m+this.B_re[t]*f-this.B_im[t]*d,p=p+this.B_im[t]*f+this.B_re[t]*d;return n.x=p*this.a+this.x0,n.y=m*this.a+this.y0,n}function E2(n){var t,e=n.x,i=n.y,s=e-this.x0,r=i-this.y0,a=r/this.a,o=s/this.a,l=1,h=0,u,c,f=0,d=0;for(t=1;t<=6;t++)u=l*a-h*o,c=h*a+l*o,l=u,h=c,f=f+this.C_re[t]*l-this.C_im[t]*h,d=d+this.C_im[t]*l+this.C_re[t]*h;for(var g=0;g<this.iterations;g++){var _=f,m=d,p,S,v=a,M=o;for(t=2;t<=6;t++)p=_*f-m*d,S=m*f+_*d,_=p,m=S,v=v+(t-1)*(this.B_re[t]*_-this.B_im[t]*m),M=M+(t-1)*(this.B_im[t]*_+this.B_re[t]*m);_=1,m=0;var b=this.B_re[1],T=this.B_im[1];for(t=2;t<=6;t++)p=_*f-m*d,S=m*f+_*d,_=p,m=S,b=b+t*(this.B_re[t]*_-this.B_im[t]*m),T=T+t*(this.B_im[t]*_+this.B_re[t]*m);var R=b*b+T*T;f=(v*b+M*T)/R,d=(M*b-v*T)/R}var w=f,y=d,x=1,P=0;for(t=1;t<=9;t++)x=x*w,P=P+this.D[t]*x;var N=this.lat0+P*Es*1e5,I=this.long0+y;return n.x=I,n.y=N,n}var b2=["New_Zealand_Map_Grid","nzmg"];const A2={init:y2,forward:S2,inverse:E2,names:b2,iterations:x2};function T2(){}function w2(n){var t=n.x,e=n.y,i=ot(t-this.long0,this.over),s=this.x0+this.a*i,r=this.y0+this.a*Math.log(Math.tan(Math.PI/4+e/2.5))*1.25;return n.x=s,n.y=r,n}function R2(n){n.x-=this.x0,n.y-=this.y0;var t=ot(this.long0+n.x/this.a,this.over),e=2.5*(Math.atan(Math.exp(.8*n.y/this.a))-Math.PI/4);return n.x=t,n.y=e,n}var C2=["Miller_Cylindrical","mill"];const P2={init:T2,forward:w2,inverse:R2,names:C2};var I2=20;function L2(){this.sphere?(this.n=1,this.m=0,this.es=0,this.C_y=Math.sqrt((this.m+1)/this.n),this.C_x=this.C_y/(this.m+1)):this.en=rs(this.es)}function Wu(n){var t,e,i=n.x,s=n.y;if(i=ot(i-this.long0,this.over),this.sphere){if(!this.m)s=this.n!==1?Math.asin(this.n*Math.sin(s)):s;else for(var r=this.n*Math.sin(s),a=I2;a;--a){var o=(this.m*s+Math.sin(s)-r)/(this.m+Math.cos(s));if(s-=o,Math.abs(o)<at)break}t=this.a*this.C_x*i*(this.m+Math.cos(s)),e=this.a*this.C_y*s}else{var l=Math.sin(s),h=Math.cos(s);e=this.a*an(s,l,h,this.en),t=this.a*i*h/Math.sqrt(1-this.es*l*l)}return n.x=t,n.y=e,n}function qu(n){var t,e,i,s;return n.x-=this.x0,i=n.x/this.a,n.y-=this.y0,t=n.y/this.a,this.sphere?(t/=this.C_y,Math.abs(t)>Z&&(t=ke(t)*Z),i=i/(this.C_x*(this.m+Math.cos(t))),this.m?t=Ln((this.m*t+Math.sin(t))/this.n):this.n!==1&&(t=Ln(Math.sin(t)/this.n)),!this.over&&Math.abs(i)>Math.PI&&(i=ke(i)*Math.PI),i=ot(i+this.long0,this.over)):(t=as(n.y/this.a,this.es,this.en),Math.abs(t)>Z&&(t=ke(t)*Z),s=Math.abs(t),s<Z?(s=Math.sin(t),e=n.x*Math.sqrt(1-this.es*s*s)/(this.a*Math.cos(t)),!this.over&&Math.abs(e)>Math.PI&&(e=ke(e)*Math.PI),i=ot(this.long0+e,this.over)):i=this.long0),n.x=i,n.y=t,n}var N2=["Sinusoidal","sinu"];const D2={init:L2,forward:Wu,inverse:qu,names:N2};function U2(){this.sphere=!0,this.b=this.a,this.m=1,this.n=2.5707963267948966,this.es=0,this.C_y=Math.sqrt((this.m+1)/this.n),this.C_x=this.C_y/(this.m+1)}var F2=Wu,O2=qu,G2=["Eckert_VI","eck6"];const B2={init:U2,forward:F2,inverse:O2,names:G2};function z2(){}function k2(n){for(var t=n.x,e=n.y,i=ot(t-this.long0,this.over),s=e,r=Math.PI*Math.sin(e);;){var a=-(s+Math.sin(s)-r)/(1+Math.cos(s));if(s+=a,Math.abs(a)<at)break}s/=2,Math.PI/2-Math.abs(e)<at&&(i=0);var o=.900316316158*this.a*i*Math.cos(s)+this.x0,l=1.4142135623731*this.a*Math.sin(s)+this.y0;return n.x=o,n.y=l,n}function H2(n){var t,e;n.x-=this.x0,n.y-=this.y0,e=n.y/(1.4142135623731*this.a),Math.abs(e)>.999999999999&&(e=ke(e)*.999999999999),t=Math.asin(e);var i=n.x/(.900316316158*this.a*Math.cos(t));!this.over&&Math.abs(i)>Math.PI&&(i=ke(i)*Math.PI);var s=ot(this.long0+i,this.over);e=(2*t+Math.sin(2*t))/Math.PI,Math.abs(e)>1&&(e=1);var r=Math.asin(e);return n.x=s,n.y=r,n}var V2=["Mollweide","moll"];const W2={init:z2,forward:k2,inverse:H2,names:V2};function qo(n,t,e,i,s){var r,a;r=n/t;for(var o=0;o<15;o++)if(a=(n-(t*r-e*Math.sin(2*r)+i*Math.sin(4*r)-s*Math.sin(6*r)))/(t-2*e*Math.cos(2*r)+4*i*Math.cos(4*r)-6*s*Math.cos(6*r)),r+=a,Math.abs(a)<=1e-10)return r;return NaN}function q2(){Math.abs(this.lat1+this.lat2)<at||(this.lat2=this.lat2||this.lat1,this.temp=this.b/this.a,this.es=1-Math.pow(this.temp,2),this.e=Math.sqrt(this.es),this.e0=Kr(this.es),this.e1=Zr(this.es),this.e2=Jr(this.es),this.e3=Qr(this.es),this.sin_phi=Math.sin(this.lat1),this.cos_phi=Math.cos(this.lat1),this.ms1=yn(this.e,this.sin_phi,this.cos_phi),this.ml1=Ye(this.e0,this.e1,this.e2,this.e3,this.lat1),Math.abs(this.lat1-this.lat2)<at?this.ns=this.sin_phi:(this.sin_phi=Math.sin(this.lat2),this.cos_phi=Math.cos(this.lat2),this.ms2=yn(this.e,this.sin_phi,this.cos_phi),this.ml2=Ye(this.e0,this.e1,this.e2,this.e3,this.lat2),this.ns=(this.ms1-this.ms2)/(this.ml2-this.ml1)),this.g=this.ml1+this.ms1/this.ns,this.ml0=Ye(this.e0,this.e1,this.e2,this.e3,this.lat0),this.rh=this.a*(this.g-this.ml0))}function X2(n){var t=n.x,e=n.y,i;if(this.sphere)i=this.a*(this.g-e);else{var s=Ye(this.e0,this.e1,this.e2,this.e3,e);i=this.a*(this.g-s)}var r=this.ns*ot(t-this.long0,this.over),a=this.x0+i*Math.sin(r),o=this.y0+this.rh-i*Math.cos(r);return n.x=a,n.y=o,n}function $2(n){n.x-=this.x0,n.y=this.rh-n.y+this.y0;var t,e,i,s;this.ns>=0?(e=Math.sqrt(n.x*n.x+n.y*n.y),t=1):(e=-Math.sqrt(n.x*n.x+n.y*n.y),t=-1);var r=0;if(e!==0&&(r=Math.atan2(t*n.x,t*n.y)),this.sphere)return s=ot(this.long0+r/this.ns,this.over),i=Ys(this.g-e/this.a),n.x=s,n.y=i,n;var a=this.g-e/this.a;return i=qo(a,this.e0,this.e1,this.e2,this.e3),s=ot(this.long0+r/this.ns,this.over),n.x=s,n.y=i,n}var j2=["Equidistant_Conic","eqdc"];const Y2={init:q2,forward:X2,inverse:$2,names:j2};function K2(){this.R=this.a}function Z2(n){var t=n.x,e=n.y,i=ot(t-this.long0,this.over),s,r;if(Math.abs(e)<=at)return s=this.x0+this.R*i,r=this.y0,n.x=s,n.y=r,n;var a=Ln(2*Math.abs(e/Math.PI));if(Math.abs(i)<=at||Math.abs(Math.abs(e)-Z)<=at)return s=this.x0,e>=0?r=this.y0+Math.PI*this.R*Math.tan(.5*a):r=this.y0+Math.PI*this.R*-Math.tan(.5*a),n.x=s,n.y=r,n;var o=.5*Math.abs(Math.PI/i-i/Math.PI),l=o*o,h=Math.sin(a),u=Math.cos(a),c=u/(h+u-1),f=c*c,d=c*(2/h-1),g=d*d,_=Math.PI*this.R*(o*(c-g)+Math.sqrt(l*(c-g)*(c-g)-(g+l)*(f-g)))/(g+l);i<0&&(_=-_),s=this.x0+_;var m=l+c;return _=Math.PI*this.R*(d*m-o*Math.sqrt((g+l)*(l+1)-m*m))/(g+l),e>=0?r=this.y0+_:r=this.y0-_,n.x=s,n.y=r,n}function J2(n){var t,e,i,s,r,a,o,l,h,u,c,f,d;return n.x-=this.x0,n.y-=this.y0,c=Math.PI*this.R,i=n.x/c,s=n.y/c,r=i*i+s*s,r>1&&(c=Math.sqrt(r),i/=c,s/=c,r=1),a=-Math.abs(s)*(1+r),o=a-2*s*s+i*i,l=-2*a+1+2*s*s+r*r,d=s*s/l+(2*o*o*o/l/l/l-9*a*o/l/l)/27,h=(a-o*o/3/l)/l,u=2*Math.sqrt(-h/3),c=3*d/h/u,Math.abs(c)>1&&(c>=0?c=1:c=-1),f=Math.acos(c)/3,n.y>=0?e=(-u*Math.cos(f+Math.PI/3)-o/3/l)*Math.PI:e=-(-u*Math.cos(f+Math.PI/3)-o/3/l)*Math.PI,Math.abs(i)<at?t=this.long0:t=ot(this.long0+Math.PI*(r-1+Math.sqrt(1+2*(i*i-s*s)+r*r))/2/i,this.over),n.x=t,n.y=e,n}var Q2=["Van_der_Grinten_I","VanDerGrinten","Van_der_Grinten","vandg"];const ty={init:K2,forward:Z2,inverse:J2,names:Q2};function ey(n,t,e,i,s,r){const a=i-t,o=Math.atan((1-r)*Math.tan(n)),l=Math.atan((1-r)*Math.tan(e)),h=Math.sin(o),u=Math.cos(o),c=Math.sin(l),f=Math.cos(l);let d=a,g,_=100,m,p,S,v,M,b,T,R,w,y,x,P,N,I;do{if(m=Math.sin(d),p=Math.cos(d),S=Math.sqrt(f*m*(f*m)+(u*c-h*f*p)*(u*c-h*f*p)),S===0)return{azi1:0,s12:0};v=h*c+u*f*p,M=Math.atan2(S,v),b=u*f*m/S,T=1-b*b,R=T!==0?v-2*h*c/T:0,w=r/16*T*(4+r*(4-3*T)),g=d,d=a+(1-w)*r*b*(M+w*S*(R+w*v*(-1+2*R*R)))}while(Math.abs(d-g)>1e-12&&--_>0);return _===0?{azi1:NaN,s12:NaN}:(y=T*(s*s-s*(1-r)*(s*(1-r)))/(s*(1-r)*(s*(1-r))),x=1+y/16384*(4096+y*(-768+y*(320-175*y))),P=y/1024*(256+y*(-128+y*(74-47*y))),N=P*S*(R+P/4*(v*(-1+2*R*R)-P/6*R*(-3+4*S*S)*(-3+4*R*R))),I=s*(1-r)*x*(M-N),{azi1:Math.atan2(f*m,u*c-h*f*p),s12:I})}function ny(n,t,e,i,s,r){const a=Math.atan((1-r)*Math.tan(n)),o=Math.sin(a),l=Math.cos(a),h=Math.sin(e),u=Math.cos(e),c=Math.atan2(o,l*u),f=l*h,d=1-f*f,g=d*(s*s-s*(1-r)*(s*(1-r)))/(s*(1-r)*(s*(1-r))),_=1+g/16384*(4096+g*(-768+g*(320-175*g))),m=g/1024*(256+g*(-128+g*(74-47*g)));let p=i/(s*(1-r)*_),S,v=100,M,b,T,R;do M=Math.cos(2*c+p),b=Math.sin(p),T=Math.cos(p),R=m*b*(M+m/4*(T*(-1+2*M*M)-m/6*M*(-3+4*b*b)*(-3+4*M*M))),S=p,p=i/(s*(1-r)*_)+R;while(Math.abs(p-S)>1e-12&&--v>0);if(v===0)return{lat2:NaN,lon2:NaN};const w=o*b-l*T*u,y=Math.atan2(o*T+l*b*u,(1-r)*Math.sqrt(f*f+w*w)),x=Math.atan2(b*h,l*T-o*b*u),P=r/16*d*(4+r*(4-3*d)),N=x-(1-P)*r*f*(p+P*b*(M+P*T*(-1+2*M*M))),I=t+N;return{lat2:y,lon2:I}}function iy(){this.sin_p12=Math.sin(this.lat0),this.cos_p12=Math.cos(this.lat0),this.f=this.es/(1+Math.sqrt(1-this.es)),this.guam=(this.guam===!0||js(this.projName).toLowerCase()==="guam_projection")&&this.es!==0,this.guam&&(this.en=rs(this.es),this.M1=an(this.lat0,this.sin_p12,this.cos_p12,this.en))}function sy(n){var t=n.x,e=n.y,i=Math.sin(n.y),s=Math.cos(n.y),r=ot(t-this.long0,this.over),a,o,l,h,u,c,f,d,g,_,m,p;return this.sphere?Math.abs(this.sin_p12-1)<=at?(n.x=this.x0+this.a*(Z-e)*Math.sin(r),n.y=this.y0-this.a*(Z-e)*Math.cos(r),n):Math.abs(this.sin_p12+1)<=at?(n.x=this.x0+this.a*(Z+e)*Math.sin(r),n.y=this.y0+this.a*(Z+e)*Math.cos(r),n):(g=this.sin_p12*i+this.cos_p12*s*Math.cos(r),f=Math.acos(g),d=f?f/Math.sin(f):1,n.x=this.x0+this.a*d*s*Math.sin(r),n.y=this.y0+this.a*d*(this.cos_p12*i-this.sin_p12*s*Math.cos(r)),n):this.guam?(p=1/Math.sqrt(1-this.es*i*i),n.x=this.x0+this.a*r*s*p,n.y=this.y0+this.a*(an(e,i,s,this.en)-this.M1+.5*r*r*s*i*p),n):(a=Kr(this.es),o=Zr(this.es),l=Jr(this.es),h=Qr(this.es),Math.abs(this.sin_p12-1)<=at?(u=this.a*Ye(a,o,l,h,Z),c=this.a*Ye(a,o,l,h,e),n.x=this.x0+(u-c)*Math.sin(r),n.y=this.y0-(u-c)*Math.cos(r),n):Math.abs(this.sin_p12+1)<=at?(u=this.a*Ye(a,o,l,h,Z),c=this.a*Ye(a,o,l,h,e),n.x=this.x0+(u+c)*Math.sin(r),n.y=this.y0+(u+c)*Math.cos(r),n):Math.abs(t)<at&&Math.abs(e-this.lat0)<at?(n.x=this.x0,n.y=this.y0,n):(_=ey(this.lat0,this.long0,e,t,this.a,this.f),m=_.azi1,n.x=this.x0+_.s12*Math.sin(m),n.y=this.y0+_.s12*Math.cos(m),n))}function ry(n){n.x-=this.x0,n.y-=this.y0;var t,e,i,s,r,a,o,l,h,u,c,f,d,g,_,m,p,S,v,M;if(this.sphere)return t=Math.sqrt(n.x*n.x+n.y*n.y),t>2*Z*this.a?void 0:(e=t/this.a,i=Math.sin(e),s=Math.cos(e),r=this.long0,Math.abs(t)<=at?a=this.lat0:(a=Ln(s*this.sin_p12+n.y*i*this.cos_p12/t),o=Math.abs(this.lat0)-Z,Math.abs(o)<=at?this.lat0>=0?r=ot(this.long0+Math.atan2(n.x,-n.y),this.over):r=ot(this.long0-Math.atan2(-n.x,n.y),this.over):r=ot(this.long0+Math.atan2(n.x*i,t*this.cos_p12*s-n.y*this.sin_p12*i),this.over)),n.x=r,n.y=a,n);if(this.guam){for(p=n.x/this.a,S=.5*p*p,a=this.lat0,M=0;M<3;++M)v=this.e*Math.sin(a),v=Math.sqrt(1-v*v),a=as(this.M1+n.y/this.a-S*Math.tan(a)*v,this.es,this.en);return n.x=ot(this.long0+p*v/Math.cos(a),this.over),n.y=a,n}else return l=Kr(this.es),h=Zr(this.es),u=Jr(this.es),c=Qr(this.es),Math.abs(this.sin_p12-1)<=at?(f=this.a*Ye(l,h,u,c,Z),t=Math.sqrt(n.x*n.x+n.y*n.y),d=f-t,a=qo(d/this.a,l,h,u,c),r=ot(this.long0+Math.atan2(n.x,-1*n.y),this.over),n.x=r,n.y=a,n):Math.abs(this.sin_p12+1)<=at?(f=this.a*Ye(l,h,u,c,Z),t=Math.sqrt(n.x*n.x+n.y*n.y),d=t-f,a=qo(d/this.a,l,h,u,c),r=ot(this.long0+Math.atan2(n.x,n.y),this.over),n.x=r,n.y=a,n):(g=Math.atan2(n.x,n.y),_=Math.sqrt(n.x*n.x+n.y*n.y),m=ny(this.lat0,this.long0,g,_,this.a,this.f),n.x=m.lon2,n.y=m.lat2,n)}var ay=["Azimuthal_Equidistant","Guam_Projection","aeqd"];const oy={init:iy,forward:sy,inverse:ry,names:ay};var Lr=1,Xu=2,$u=3,ly=4;function hy(){var n=this.lat0||0;this.sin_p14=Math.sin(n),this.cos_p14=Math.cos(n),this.sinalpha=Math.sin(this.alpha||0),this.cosalpha=Math.cos(this.alpha||0),Math.abs(Math.abs(n)-Z)<=at?this.mode=n<0?Xu:Lr:Math.abs(n)>at?this.mode=ly:this.mode=$u,this.nu0=1/Math.sqrt(1-this.es*this.sin_p14*this.sin_p14),this.y_shift=this.es*this.nu0*this.sin_p14*this.cos_p14,this.y_scale=1/Math.sqrt(1-this.es*this.cos_p14*this.cos_p14)}function cy(n){var t,e,i,s,r,a,o,l,h,u,c,f=n.x,d=n.y;return i=ot(f-(this.long0||0),this.over),t=Math.sin(d),e=Math.cos(d),s=Math.cos(i),r=this.sin_p14*t+this.cos_p14*e*s,(r>0||Math.abs(r)<=at)&&(c=this.a*this.k0,u=1/Math.sqrt(1-this.es*t*t),l=c*u*e*Math.sin(i),h=c*(u*(t*this.cos_p14-e*this.sin_p14*s)+this.es*(this.nu0*this.sin_p14-u*t)*this.cos_p14),a=(this.x0||0)+this.cosalpha*l-this.sinalpha*h,o=(this.y0||0)+this.sinalpha*l+this.cosalpha*h),n.x=a,n.y=o,n}function uy(n){var t,e,i,s,r,a,o,l,h,u,c,f,d,g,_,m,p,S,v,M,b,T,R,w,y,x,P,N,I,F;if(u=n.x-(this.x0||0),c=n.y-(this.y0||0),n.x=(this.cosalpha*u+this.sinalpha*c)/this.k0,n.y=(-this.sinalpha*u+this.cosalpha*c)/this.k0,this.es!==0){if(u=n.x/this.a,c=n.y/this.a,this.mode===Lr||this.mode===Xu){if(d=u*u+c*c,d>=1-1e-15){if(d-1>at)return null;o=0}else o=Math.acos(Math.sqrt(d*(1-this.es)/(1-this.es*d)))*(this.mode===Lr?1:-1);a=Math.atan2(u,c*(this.mode===Lr?-1:1))}else if(this.mode===$u){if(f=c*this.a/this.b,u*u+f*f>1+1e-11)return null;r=(1-this.es)/c,g=c===0?0:1/(r*r+this.es),g>1-1e-11?(o=Z*(c>0?1:-1),a=0):(o=Math.asin(Math.sqrt(g))*(c>0?1:-1),p=u*Math.sqrt((1-this.es*g)/(1-g)),a=Math.abs(p)-1>-1e-15?Z*(u>0?1:-1):Math.asin(p))}else{if(f=(c-this.y_shift)/this.y_scale,d=u*u+f*f,d>1+1e-11)return null;for(t=Math.sqrt(d),t<=at?(o=this.lat0,a=0):(i=Math.min(t,1),s=Math.sqrt(1-i*i),_=s*this.sin_p14+f*i*this.cos_p14/t,o=Ln(_),a=Math.atan2(u*i*this.cos_p14,(s-this.sin_p14*_)*t)),F=0;F<20&&(_=Math.sin(o),m=Math.cos(o),p=Math.sin(a),S=Math.cos(a),r=1-this.es*_*_,v=1/Math.sqrt(r),M=(1-this.es)*v/r,b=-M*_*p,T=v*m*S,R=M*(m*this.cos_p14+_*this.sin_p14*S),w=v*this.sin_p14*m*p,y=b*w-T*R,x=u-v*m*p,P=c-(v*(_*this.cos_p14-m*this.sin_p14*S)+this.es*(this.nu0*this.sin_p14-v*_)*this.cos_p14),!(Math.abs(x)<1e-15&&Math.abs(P)<1e-15||(N=(w*x-T*P)/y,I=(-R*x+b*P)/y,o+=N,o>Z?(o=Z-(o-Z),a=ot(a+Math.PI)):o<-Z&&(o=-Z+(-Z-o),a=ot(a+Math.PI)),a+=I,Math.abs(N)<1e-12&&Math.abs(I)<1e-12)));F++);if(F===20)return null}return n.x=ot(a+(this.long0||0),this.over),n.y=o,n}return t=Math.sqrt(n.x*n.x+n.y*n.y),e=Ln(t/this.a),i=Math.sin(e),s=Math.cos(e),l=this.long0||0,h=this.lat0||0,a=l,Math.abs(t)<=at?(o=h,n.x=a,n.y=o,n):(o=Ln(s*this.sin_p14+n.y*i*this.cos_p14/t),r=Math.abs(h)-Z,Math.abs(r)<=at?(h>=0?a=ot(l+Math.atan2(n.x,-n.y),this.over):a=ot(l-Math.atan2(-n.x,n.y),this.over),n.x=a,n.y=o,n):(a=ot(l+Math.atan2(n.x*i,t*this.cos_p14*s-n.y*this.sin_p14*i),this.over),n.x=a,n.y=o,n))}var fy=["Orthographic","Local_Orthographic","ortho"];const dy={init:hy,forward:cy,inverse:uy,names:fy};var _e={FRONT:1,RIGHT:2,BACK:3,LEFT:4,TOP:5,BOTTOM:6},ne={AREA_0:1,AREA_1:2,AREA_2:3,AREA_3:4};function py(){this.lat_ts=this.lat_ts||0,this.title=this.title||"Quadrilateralized Spherical Cube",this.lat0>=Z-Yt/2?this.face=_e.TOP:this.lat0<=-(Z-Yt/2)?this.face=_e.BOTTOM:Math.abs(this.long0)<=Yt?this.face=_e.FRONT:Math.abs(this.long0)<=Z+Yt?this.face=this.long0>0?_e.RIGHT:_e.LEFT:this.face=_e.BACK,this.es!==0&&(this.one_minus_f=1-(this.a-this.b)/this.a,this.one_minus_f_squared=this.one_minus_f*this.one_minus_f)}function my(n){var t={x:0,y:0},e,i,s,r,a,o,l={value:0};if(n.x-=this.long0,this.es!==0?e=Math.atan(this.one_minus_f_squared*Math.tan(n.y)):e=n.y,i=n.x,this.face===_e.TOP)r=Z-e,i>=Yt&&i<=Z+Yt?(l.value=ne.AREA_0,s=i-Z):i>Z+Yt||i<=-(Z+Yt)?(l.value=ne.AREA_1,s=i>0?i-ve:i+ve):i>-(Z+Yt)&&i<=-Yt?(l.value=ne.AREA_2,s=i+Z):(l.value=ne.AREA_3,s=i);else if(this.face===_e.BOTTOM)r=Z+e,i>=Yt&&i<=Z+Yt?(l.value=ne.AREA_0,s=-i+Z):i<Yt&&i>=-Yt?(l.value=ne.AREA_1,s=-i):i<-Yt&&i>=-(Z+Yt)?(l.value=ne.AREA_2,s=-i-Z):(l.value=ne.AREA_3,s=i>0?-i+ve:-i-ve);else{var h,u,c,f,d,g,_;this.face===_e.RIGHT?i=Wi(i,+Z):this.face===_e.BACK?i=Wi(i,+ve):this.face===_e.LEFT&&(i=Wi(i,-Z)),f=Math.sin(e),d=Math.cos(e),g=Math.sin(i),_=Math.cos(i),h=d*_,u=d*g,c=f,this.face===_e.FRONT?(r=Math.acos(h),s=Ar(r,c,u,l)):this.face===_e.RIGHT?(r=Math.acos(u),s=Ar(r,c,-h,l)):this.face===_e.BACK?(r=Math.acos(-h),s=Ar(r,c,-u,l)):this.face===_e.LEFT?(r=Math.acos(-u),s=Ar(r,c,h,l)):(r=s=0,l.value=ne.AREA_0)}return o=Math.atan(12/ve*(s+Math.acos(Math.sin(s)*Math.cos(Yt))-Z)),a=Math.sqrt((1-Math.cos(r))/(Math.cos(o)*Math.cos(o))/(1-Math.cos(Math.atan(1/Math.cos(s))))),l.value===ne.AREA_1?o+=Z:l.value===ne.AREA_2?o+=ve:l.value===ne.AREA_3&&(o+=1.5*ve),t.x=a*Math.cos(o),t.y=a*Math.sin(o),t.x=t.x*this.a+this.x0,t.y=t.y*this.a+this.y0,n.x=t.x,n.y=t.y,n}function _y(n){var t={lam:0,phi:0},e,i,s,r,a,o,l,h,u,c={value:0};if(n.x=(n.x-this.x0)/this.a,n.y=(n.y-this.y0)/this.a,i=Math.atan(Math.sqrt(n.x*n.x+n.y*n.y)),e=Math.atan2(n.y,n.x),n.x>=0&&n.x>=Math.abs(n.y)?c.value=ne.AREA_0:n.y>=0&&n.y>=Math.abs(n.x)?(c.value=ne.AREA_1,e-=Z):n.x<0&&-n.x>=Math.abs(n.y)?(c.value=ne.AREA_2,e=e<0?e+ve:e-ve):(c.value=ne.AREA_3,e+=Z),u=ve/12*Math.tan(e),a=Math.sin(u)/(Math.cos(u)-1/Math.sqrt(2)),o=Math.atan(a),s=Math.cos(e),r=Math.tan(i),l=1-s*s*r*r*(1-Math.cos(Math.atan(1/Math.cos(o)))),l<-1?l=-1:l>1&&(l=1),this.face===_e.TOP)h=Math.acos(l),t.phi=Z-h,c.value===ne.AREA_0?t.lam=o+Z:c.value===ne.AREA_1?t.lam=o<0?o+ve:o-ve:c.value===ne.AREA_2?t.lam=o-Z:t.lam=o;else if(this.face===_e.BOTTOM)h=Math.acos(l),t.phi=h-Z,c.value===ne.AREA_0?t.lam=-o+Z:c.value===ne.AREA_1?t.lam=-o:c.value===ne.AREA_2?t.lam=-o-Z:t.lam=o<0?-o-ve:-o+ve;else{var f,d,g;f=l,u=f*f,u>=1?g=0:g=Math.sqrt(1-u)*Math.sin(o),u+=g*g,u>=1?d=0:d=Math.sqrt(1-u),c.value===ne.AREA_1?(u=d,d=-g,g=u):c.value===ne.AREA_2?(d=-d,g=-g):c.value===ne.AREA_3&&(u=d,d=g,g=-u),this.face===_e.RIGHT?(u=f,f=-d,d=u):this.face===_e.BACK?(f=-f,d=-d):this.face===_e.LEFT&&(u=f,f=d,d=-u),t.phi=Math.acos(-g)-Z,t.lam=Math.atan2(d,f),this.face===_e.RIGHT?t.lam=Wi(t.lam,-Z):this.face===_e.BACK?t.lam=Wi(t.lam,-ve):this.face===_e.LEFT&&(t.lam=Wi(t.lam,+Z))}if(this.es!==0){var _,m,p;_=t.phi<0?1:0,m=Math.tan(t.phi),p=this.b/Math.sqrt(m*m+this.one_minus_f_squared),t.phi=Math.atan(Math.sqrt(this.a*this.a-p*p)/(this.one_minus_f*p)),_&&(t.phi=-t.phi)}return t.lam+=this.long0,n.x=t.lam,n.y=t.phi,n}function Ar(n,t,e,i){var s;return n<at?(i.value=ne.AREA_0,s=0):(s=Math.atan2(t,e),Math.abs(s)<=Yt?i.value=ne.AREA_0:s>Yt&&s<=Z+Yt?(i.value=ne.AREA_1,s-=Z):s>Z+Yt||s<=-(Z+Yt)?(i.value=ne.AREA_2,s=s>=0?s-ve:s+ve):(i.value=ne.AREA_3,s+=Z)),s}function Wi(n,t){var e=n+t;return e<-ve?e+=Vs:e>+ve&&(e-=Vs),e}var gy=["Quadrilateralized Spherical Cube","Quadrilateralized_Spherical_Cube","qsc"];const vy={init:py,forward:my,inverse:_y,names:gy};var Xo=[[1,22199e-21,-715515e-10,31103e-10],[.9986,-482243e-9,-24897e-9,-13309e-10],[.9954,-83103e-8,-448605e-10,-986701e-12],[.99,-.00135364,-59661e-9,36777e-10],[.9822,-.00167442,-449547e-11,-572411e-11],[.973,-.00214868,-903571e-10,18736e-12],[.96,-.00305085,-900761e-10,164917e-11],[.9427,-.00382792,-653386e-10,-26154e-10],[.9216,-.00467746,-10457e-8,481243e-11],[.8962,-.00536223,-323831e-10,-543432e-11],[.8679,-.00609363,-113898e-9,332484e-11],[.835,-.00698325,-640253e-10,934959e-12],[.7986,-.00755338,-500009e-10,935324e-12],[.7597,-.00798324,-35971e-9,-227626e-11],[.7186,-.00851367,-701149e-10,-86303e-10],[.6732,-.00986209,-199569e-9,191974e-10],[.6213,-.010418,883923e-10,624051e-11],[.5722,-.00906601,182e-6,624051e-11],[.5322,-.00677797,275608e-9,624051e-11]],xs=[[-520417e-23,.0124,121431e-23,-845284e-16],[.062,.0124,-126793e-14,422642e-15],[.124,.0124,507171e-14,-160604e-14],[.186,.0123999,-190189e-13,600152e-14],[.248,.0124002,710039e-13,-224e-10],[.31,.0123992,-264997e-12,835986e-13],[.372,.0124029,988983e-12,-311994e-12],[.434,.0123893,-369093e-11,-435621e-12],[.4958,.0123198,-102252e-10,-345523e-12],[.5571,.0121916,-154081e-10,-582288e-12],[.6176,.0119938,-241424e-10,-525327e-12],[.6769,.011713,-320223e-10,-516405e-12],[.7346,.0113541,-397684e-10,-609052e-12],[.7903,.0109107,-489042e-10,-104739e-11],[.8435,.0103431,-64615e-9,-140374e-14],[.8936,.00969686,-64636e-9,-8547e-9],[.9394,.00840947,-192841e-9,-42106e-10],[.9761,.00616527,-256e-6,-42106e-10],[1,.00328947,-319159e-9,-42106e-10]],ju=.8487,Yu=1.3523,Ku=ze/5,My=1/Ku,Gi=18,Hr=function(n,t){return n[0]+t*(n[1]+t*(n[2]+t*n[3]))},xy=function(n,t){return n[1]+t*(2*n[2]+t*3*n[3])};function yy(n,t,e,i){for(var s=t;i;--i){var r=n(s);if(s-=r,Math.abs(r)<e)break}return s}function Sy(){this.es=0,this.title=this.title||"Robinson"}function Ey(n){var t=ot(n.x-this.long0,this.over),e=Math.abs(n.y),i=Math.floor(e*Ku);i<0?i=0:i>=Gi&&(i=Gi-1),e=ze*(e-My*i);var s={x:Hr(Xo[i],e)*t,y:Hr(xs[i],e)};return n.y<0&&(s.y=-s.y),s.x=s.x*this.a*ju+this.x0,s.y=s.y*this.a*Yu+this.y0,n.z!==void 0&&(s.z=n.z),n.m!==void 0&&(s.m=n.m),s}function by(n){var t={x:(n.x-this.x0)/(this.a*ju),y:Math.abs(n.y-this.y0)/(this.a*Yu)};if(t.y>=1)t.x/=Xo[Gi][0],t.y=n.y<0?-Z:Z;else{var e=Math.floor(t.y*Gi);for(e<0?e=0:e>=Gi&&(e=Gi-1);;)if(xs[e][0]>t.y)--e;else if(xs[e+1][0]<=t.y)++e;else break;var i=xs[e],s=5*(t.y-i[0])/(xs[e+1][0]-i[0]);s=yy(function(r){return(Hr(i,r)-t.y)/xy(i,r)},s,at,100),t.x/=Hr(Xo[e],s),t.y=(5*e+s)*fe,n.y<0&&(t.y=-t.y)}return!this.over&&Math.abs(t.x)>Math.PI&&(t.x=ke(t.x)*Math.PI),t.x=ot(t.x+this.long0,this.over),n.z!==void 0&&(t.z=n.z),n.m!==void 0&&(t.m=n.m),t}var Ay=["Robinson","robin"];const Ty={init:Sy,forward:Ey,inverse:by,names:Ay};function wy(){this.name="geocent"}function Ry(n){var t=Ru(n,this.es,this.a);return t}function Cy(n){var t=Cu(n,this.es,this.a,this.b);return t}var Py=["Geocentric","geocentric","geocent","Geocent"];const Iy={init:wy,forward:Ry,inverse:Cy,names:Py};var Ce={N_POLE:0,S_POLE:1,EQUIT:2,OBLIQ:3},ms={h:{def:1e5,num:!0},azi:{def:0,num:!0,degrees:!0},tilt:{def:0,num:!0,degrees:!0},long0:{def:0,num:!0},lat0:{def:0,num:!0}};function Ly(){if(Object.keys(ms).forEach((function(e){if(typeof this[e]>"u")this[e]=ms[e].def;else{if(ms[e].num&&isNaN(this[e]))throw new Error("Invalid parameter value, must be numeric "+e+" = "+this[e]);ms[e].num&&(this[e]=parseFloat(this[e]))}ms[e].degrees&&(this[e]=this[e]*fe)}).bind(this)),Math.abs(Math.abs(this.lat0)-Z)<at?this.mode=this.lat0<0?Ce.S_POLE:Ce.N_POLE:Math.abs(this.lat0)<at?this.mode=Ce.EQUIT:(this.mode=Ce.OBLIQ,this.sinph0=Math.sin(this.lat0),this.cosph0=Math.cos(this.lat0)),this.pn1=this.h/this.a,this.pn1<=0||this.pn1>1e10)throw new Error("Invalid height");this.p=1+this.pn1,this.rp=1/this.p,this.h1=1/this.pn1,this.pfact=(this.p+1)*this.h1,this.es=0;var n=this.tilt,t=this.azi;this.cg=Math.cos(t),this.sg=Math.sin(t),this.cw=Math.cos(n),this.sw=Math.sin(n)}function Ny(n){n.x-=this.long0;var t=Math.sin(n.y),e=Math.cos(n.y),i=Math.cos(n.x),s,r;switch(this.mode){case Ce.OBLIQ:r=this.sinph0*t+this.cosph0*e*i;break;case Ce.EQUIT:r=e*i;break;case Ce.S_POLE:r=-t;break;case Ce.N_POLE:r=t;break}switch(r=this.pn1/(this.p-r),s=r*e*Math.sin(n.x),this.mode){case Ce.OBLIQ:r*=this.cosph0*t-this.sinph0*e*i;break;case Ce.EQUIT:r*=t;break;case Ce.N_POLE:r*=-(e*i);break;case Ce.S_POLE:r*=e*i;break}var a,o;return a=r*this.cg+s*this.sg,o=1/(a*this.sw*this.h1+this.cw),s=(s*this.cg-r*this.sg)*this.cw*o,r=a*o,n.x=s*this.a,n.y=r*this.a,n}function Dy(n){n.x/=this.a,n.y/=this.a;var t={x:n.x,y:n.y},e,i,s;s=1/(this.pn1-n.y*this.sw),e=this.pn1*n.x*s,i=this.pn1*n.y*this.cw*s,n.x=e*this.cg+i*this.sg,n.y=i*this.cg-e*this.sg;var r=Be(n.x,n.y);if(Math.abs(r)<at)t.x=0,t.y=n.y;else{var a,o;switch(o=1-r*r*this.pfact,o=(this.p-Math.sqrt(o))/(this.pn1/r+r/this.pn1),a=Math.sqrt(1-o*o),this.mode){case Ce.OBLIQ:t.y=Math.asin(a*this.sinph0+n.y*o*this.cosph0/r),n.y=(a-this.sinph0*Math.sin(t.y))*r,n.x*=o*this.cosph0;break;case Ce.EQUIT:t.y=Math.asin(n.y*o/r),n.y=a*r,n.x*=o;break;case Ce.N_POLE:t.y=Math.asin(a),n.y=-n.y;break;case Ce.S_POLE:t.y=-Math.asin(a);break}t.x=Math.atan2(n.x,n.y)}return n.x=t.x+this.long0,n.y=t.y,n}var Uy=["Tilted_Perspective","tpers"];const Fy={init:Ly,forward:Ny,inverse:Dy,names:Uy};function Oy(){if(this.flip_axis=this.sweep==="x"?1:0,this.h=Number(this.h),this.radius_g_1=this.h/this.a,this.radius_g_1<=0||this.radius_g_1>1e10)throw new Error;if(this.radius_g=1+this.radius_g_1,this.C=this.radius_g*this.radius_g-1,this.es!==0){var n=1-this.es,t=1/n;this.radius_p=Math.sqrt(n),this.radius_p2=n,this.radius_p_inv2=t,this.shape="ellipse"}else this.radius_p=1,this.radius_p2=1,this.radius_p_inv2=1,this.shape="sphere";this.title||(this.title="Geostationary Satellite View")}function Gy(n){var t=n.x,e=n.y,i,s,r,a;if(t=t-this.long0,this.shape==="ellipse"){e=Math.atan(this.radius_p2*Math.tan(e));var o=this.radius_p/Be(this.radius_p*Math.cos(e),Math.sin(e));if(s=o*Math.cos(t)*Math.cos(e),r=o*Math.sin(t)*Math.cos(e),a=o*Math.sin(e),(this.radius_g-s)*s-r*r-a*a*this.radius_p_inv2<0)return n.x=Number.NaN,n.y=Number.NaN,n;i=this.radius_g-s,this.flip_axis?(n.x=this.radius_g_1*Math.atan(r/Be(a,i)),n.y=this.radius_g_1*Math.atan(a/i)):(n.x=this.radius_g_1*Math.atan(r/i),n.y=this.radius_g_1*Math.atan(a/Be(r,i)))}else this.shape==="sphere"&&(i=Math.cos(e),s=Math.cos(t)*i,r=Math.sin(t)*i,a=Math.sin(e),i=this.radius_g-s,this.flip_axis?(n.x=this.radius_g_1*Math.atan(r/Be(a,i)),n.y=this.radius_g_1*Math.atan(a/i)):(n.x=this.radius_g_1*Math.atan(r/i),n.y=this.radius_g_1*Math.atan(a/Be(r,i))));return n.x=n.x*this.a,n.y=n.y*this.a,n}function By(n){var t=-1,e=0,i=0,s,r,a,o;if(n.x=n.x/this.a,n.y=n.y/this.a,this.shape==="ellipse"){this.flip_axis?(i=Math.tan(n.y/this.radius_g_1),e=Math.tan(n.x/this.radius_g_1)*Be(1,i)):(e=Math.tan(n.x/this.radius_g_1),i=Math.tan(n.y/this.radius_g_1)*Be(1,e));var l=i/this.radius_p;if(s=e*e+l*l+t*t,r=2*this.radius_g*t,a=r*r-4*s*this.C,a<0)return n.x=Number.NaN,n.y=Number.NaN,n;o=(-r-Math.sqrt(a))/(2*s),t=this.radius_g+o*t,e*=o,i*=o,n.x=Math.atan2(e,t),n.y=Math.atan(i*Math.cos(n.x)/t),n.y=Math.atan(this.radius_p_inv2*Math.tan(n.y))}else if(this.shape==="sphere"){if(this.flip_axis?(i=Math.tan(n.y/this.radius_g_1),e=Math.tan(n.x/this.radius_g_1)*Math.sqrt(1+i*i)):(e=Math.tan(n.x/this.radius_g_1),i=Math.tan(n.y/this.radius_g_1)*Math.sqrt(1+e*e)),s=e*e+i*i+t*t,r=2*this.radius_g*t,a=r*r-4*s*this.C,a<0)return n.x=Number.NaN,n.y=Number.NaN,n;o=(-r-Math.sqrt(a))/(2*s),t=this.radius_g+o*t,e*=o,i*=o,n.x=Math.atan2(e,t),n.y=Math.atan(i*Math.cos(n.x)/t)}return n.x=n.x+this.long0,n}var zy=["Geostationary Satellite View","Geostationary_Satellite","geos"];const ky={init:Oy,forward:Gy,inverse:By,names:zy};var Rs=1.340264,Cs=-.081106,Ps=893e-6,Is=.003796,Vr=Math.sqrt(3)/2;function Hy(){this.es!==0&&(this.apa=Hu(this.es),this.qp=vn(this.e,1),this.rqda=Math.sqrt(.5*this.qp))}function Vy(n){var t=ot(n.x-this.long0,this.over),e=n.y,i=Math.sin(e);this.es!==0&&(i=vn(this.e,i)/this.qp);var s=Math.asin(Vr*i),r=s*s,a=r*r*r;return n.x=t*Math.cos(s)/(Vr*(Rs+3*Cs*r+a*(7*Ps+9*Is*r))),n.y=s*(Rs+Cs*r+a*(Ps+Is*r)),this.es!==0&&(n.x*=this.rqda,n.y*=this.rqda),n.x=this.a*n.x+this.x0,n.y=this.a*n.y+this.y0,n}function Wy(n){n.x=(n.x-this.x0)/this.a,n.y=(n.y-this.y0)/this.a,this.es!==0&&(n.x/=this.rqda,n.y/=this.rqda);var t=1e-9,e=12,i=n.y,s,r,a,o,l,h;for(h=0;h<e&&(s=i*i,r=s*s*s,a=i*(Rs+Cs*s+r*(Ps+Is*s))-n.y,o=Rs+3*Cs*s+r*(7*Ps+9*Is*s),i-=l=a/o,!(Math.abs(l)<t));++h);return Math.abs(i)>Math.PI/3&&(i=ke(i)*Math.PI/3),s=i*i,r=s*s*s,n.x=Vr*n.x*(Rs+3*Cs*s+r*(7*Ps+9*Is*s))/Math.cos(i),!this.over&&Math.abs(n.x)>Math.PI&&(n.x=ke(n.x)*Math.PI),n.y=Math.asin(Math.sin(i)/Vr),this.es!==0&&(n.y=Vu(n.y,this.apa)),n.x=ot(n.x+this.long0,this.over),n}var qy=["eqearth","Equal Earth","Equal_Earth"];const Xy={init:Hy,forward:Vy,inverse:Wy,names:qy};var Xs=1e-10;function $y(){var n;if(this.phi1=this.lat1,Math.abs(this.phi1)<Xs)throw new Error;this.es?(this.en=rs(this.es),this.m1=an(this.phi1,this.am1=Math.sin(this.phi1),n=Math.cos(this.phi1),this.en),this.am1=n/(Math.sqrt(1-this.es*this.am1*this.am1)*this.am1),this.inverse=Yy,this.forward=jy):(Math.abs(this.phi1)+Xs>=Z?this.cphi1=0:this.cphi1=1/Math.tan(this.phi1),this.inverse=Zy,this.forward=Ky)}function jy(n){var t=ot(n.x-(this.long0||0),this.over),e=n.y,i,s,r;return i=this.am1+this.m1-an(e,s=Math.sin(e),r=Math.cos(e),this.en),s=r*t/(i*Math.sqrt(1-this.es*s*s)),n.x=i*Math.sin(s),n.y=this.am1-i*Math.cos(s),n.x=this.a*n.x+(this.x0||0),n.y=this.a*n.y+(this.y0||0),n}function Yy(n){n.x=(n.x-(this.x0||0))/this.a,n.y=(n.y-(this.y0||0))/this.a;var t,e,i,s;if(e=Be(n.x,n.y=this.am1-n.y),s=as(this.am1+this.m1-e,this.es,this.en),(t=Math.abs(s))<Z)t=Math.sin(s),i=e*Math.atan2(n.x,n.y)*Math.sqrt(1-this.es*t*t)/Math.cos(s);else if(Math.abs(t-Z)<=Xs)i=0;else throw new Error;return n.x=ot(i+(this.long0||0),this.over),n.y=Ys(s),n}function Ky(n){var t=ot(n.x-(this.long0||0),this.over),e=n.y,i,s;return s=this.cphi1+this.phi1-e,Math.abs(s)>Xs?(n.x=s*Math.sin(i=t*Math.cos(e)/s),n.y=this.cphi1-s*Math.cos(i)):n.x=n.y=0,n.x=this.a*n.x+(this.x0||0),n.y=this.a*n.y+(this.y0||0),n}function Zy(n){n.x=(n.x-(this.x0||0))/this.a,n.y=(n.y-(this.y0||0))/this.a;var t,e,i=Be(n.x,n.y=this.cphi1-n.y);if(e=this.cphi1+this.phi1-i,Math.abs(e)>Z)throw new Error;return Math.abs(Math.abs(e)-Z)<=Xs?t=0:t=i*Math.atan2(n.x,n.y)/Math.cos(e),n.x=ot(t+(this.long0||0),this.over),n.y=Ys(e),n}var Jy=["bonne","Bonne (Werner lat_1=90)"];const Qy={init:$y,names:Jy},Ec={OBLIQUE:{forward:sS,inverse:aS},TRANSVERSE:{forward:rS,inverse:oS}},Wr={ROTATE:{o_alpha:"oAlpha",o_lon_c:"oLongC",o_lat_c:"oLatC"},NEW_POLE:{o_lat_p:"oLatP",o_lon_p:"oLongP"},NEW_EQUATOR:{o_lon_1:"oLong1",o_lat_1:"oLat1",o_lon_2:"oLong2",o_lat_2:"oLat2"}};function tS(){if(this.title=this.title||"General Oblique Transformation",this.isIdentity=Au.includes(this.o_proj),!this.o_proj)throw new Error("Missing parameter: o_proj");if(this.o_proj==="ob_tran")throw new Error("Invalid value for o_proj: "+this.o_proj);const n=this.projStr.replace("+proj=ob_tran","").replace("+o_proj=","+proj=").trim(),t=sn(n);if(!t)throw new Error("Invalid parameter: o_proj. Unknown projection "+this.o_proj);t.long0=0,this.obliqueProjection=t;let e;const i=Object.keys(Wr),s=o=>{if(typeof this[o]>"u")return;const l=parseFloat(this[o])*fe;if(isNaN(l))throw new Error("Invalid value for "+o+": "+this[o]);return l};for(let o=0;o<i.length;o++){const l=i[o],h=Wr[l],u=Object.entries(h);if(u.some(([f])=>typeof this[f]<"u")){e=h;for(let f=0;f<u.length;f++){const[d,g]=u[f],_=s(d);if(typeof _>"u")throw new Error("Missing parameter: "+d+".");this[g]=_}break}}if(!e)throw new Error("No valid parameters provided for ob_tran projection.");const{lamp:r,phip:a}=iS(this,e);this.lamp=r,Math.abs(a)>at?(this.cphip=Math.cos(a),this.sphip=Math.sin(a),this.projectionType=Ec.OBLIQUE):this.projectionType=Ec.TRANSVERSE}function eS(n){return this.projectionType.forward(this,n)}function nS(n){return this.projectionType.inverse(this,n)}function iS(n,t){let e,i;if(t===Wr.ROTATE){let s=n.oLongC,r=n.oLatC,a=n.oAlpha;if(Math.abs(Math.abs(r)-Z)<=at)throw new Error("Invalid value for o_lat_c: "+n.o_lat_c+" should be < 90°");i=s+Math.atan2(-1*Math.cos(a),-1*Math.sin(a)*Math.sin(r)),e=Math.asin(Math.cos(r)*Math.sin(a))}else if(t===Wr.NEW_POLE)i=n.oLongP,e=n.oLatP;else{let s=n.oLong1,r=n.oLat1,a=n.oLong2,o=n.oLat2,l=Math.abs(r);if(Math.abs(r)>Z-at)throw new Error("Invalid value for o_lat_1: "+n.o_lat_1+" should be < 90°");if(Math.abs(o)>Z-at)throw new Error("Invalid value for o_lat_2: "+n.o_lat_2+" should be < 90°");if(Math.abs(r-o)<at)throw new Error("Invalid value for o_lat_1 and o_lat_2: o_lat_1 should be different from o_lat_2");if(l<at)throw new Error("Invalid value for o_lat_1: o_lat_1 should be different from zero");i=Math.atan2(Math.cos(r)*Math.sin(o)*Math.cos(s)-Math.sin(r)*Math.cos(o)*Math.cos(a),Math.sin(r)*Math.cos(o)*Math.sin(a)-Math.cos(r)*Math.sin(o)*Math.sin(s)),e=Math.atan(-1*Math.cos(i-s)/Math.tan(r))}return{lamp:i,phip:e}}function sS(n,t){let{x:e,y:i}=t;e=ot(e-n.long0,n.over);const s=Math.cos(e),r=Math.sin(i),a=Math.cos(i);t.x=ot(Math.atan2(a*Math.sin(e),n.sphip*a*s+n.cphip*r)+n.lamp),t.y=Math.asin(n.sphip*r-n.cphip*a*s);const o=n.obliqueProjection.forward(t);return n.isIdentity&&(o.x*=ze,o.y*=ze),o}function rS(n,t){let{x:e,y:i}=t;e=ot(e-n.long0,n.over);const s=Math.cos(i),r=Math.cos(e);t.x=ot(Math.atan2(s*Math.sin(e),Math.sin(i))+n.lamp),t.y=Math.asin(-1*s*r);const a=n.obliqueProjection.forward(t);return n.isIdentity&&(a.x*=ze,a.y*=ze),a}function aS(n,t){n.isIdentity&&(t.x*=fe,t.y*=fe);const e=n.obliqueProjection.inverse(t);if(!e)return null;let{x:i,y:s}=e;if(i<Number.MAX_VALUE){i-=n.lamp;const r=Math.cos(i),a=Math.sin(s),o=Math.cos(s);t.x=Math.atan2(o*Math.sin(i),n.sphip*o*r-n.cphip*a),t.y=Math.asin(n.sphip*a+n.cphip*o*r)}return t.x=ot(t.x+n.long0),t}function oS(n,t){n.isIdentity&&(t.x*=fe,t.y*=fe);const e=n.obliqueProjection.inverse(t);if(!e)return null;let{x:i,y:s}=e;if(i<Number.MAX_VALUE){const r=Math.cos(s);i-=n.lamp,t.x=Math.atan2(r*Math.sin(i),-1*Math.sin(s)),t.y=Math.asin(r*Math.cos(i))}return t.x=ot(t.x+n.long0),t}var lS=["General Oblique Transformation","General_Oblique_Transformation","ob_tran"];const hS={init:tS,forward:eS,inverse:nS,names:lS};function cS(){this.h=this.h||0;var n=this.h/this.a,t=Math.sin(this.lat0),e=1/Math.sqrt(1-this.es*t*t);this.A=1+n/e,this.rho0=(1-this.es)/Math.pow(1-this.es*t*t,1.5),this.B=Math.tan(this.lat0)/(2*this.rho0*e),this.C=1+n,this.D=this.rho0*(1+n/(1-this.es))}function uS(n){var t=ot(n.x-this.long0,this.over),e=n.y,i=Math.sin(e),s=1/Math.sqrt(1-this.es*i*i),r=t*s*Math.cos(e),a=Math.sin(.5*(e+this.lat0)),o=(1-this.es)/Math.pow(1-this.es*a*a,1.5),l=1+this.h/(this.a*o);return n.x=this.a*this.A*r+this.x0,n.y=this.a*l*this.rho0*(e-this.lat0+this.B*r*r)+this.y0,n}function fS(n){var t=(n.x-this.x0)/this.a,e=(n.y-this.y0)/this.a,i=this.lat0+e/this.D-this.B*(t/this.C)*(t/this.C),s=Math.sin(i),r=1/Math.sqrt(1-this.es*s*s),a=t/(this.C*r*Math.cos(i));return n.x=ot(a+this.long0,this.over),n.y=i,n}var dS=["Colombia Urban","IGAC_Plano_Cartesiano","col_urban"];const pS={init:cS,forward:uS,inverse:fS,names:dS};function mS(n){n.Proj.projections.add(UM),n.Proj.projections.add(Ts),n.Proj.projections.add(ws),n.Proj.projections.add(zM),n.Proj.projections.add(YM),n.Proj.projections.add(tx),n.Proj.projections.add(rx),n.Proj.projections.add(ux),n.Proj.projections.add(_x),n.Proj.projections.add(Ex),n.Proj.projections.add(Cx),n.Proj.projections.add(zx),n.Proj.projections.add(Xx),n.Proj.projections.add(Zx),n.Proj.projections.add(i2),n.Proj.projections.add(l2),n.Proj.projections.add(d2),n.Proj.projections.add(M2),n.Proj.projections.add(A2),n.Proj.projections.add(P2),n.Proj.projections.add(D2),n.Proj.projections.add(B2),n.Proj.projections.add(W2),n.Proj.projections.add(Y2),n.Proj.projections.add(ty),n.Proj.projections.add(oy),n.Proj.projections.add(dy),n.Proj.projections.add(vy),n.Proj.projections.add(Ty),n.Proj.projections.add(Iy),n.Proj.projections.add(Fy),n.Proj.projections.add(ky),n.Proj.projections.add(Xy),n.Proj.projections.add(Qy),n.Proj.projections.add(hS),n.Proj.projections.add(pS)}const Zu=Object.assign(tM,{defaultDatum:"WGS84",Proj:sn,WGS84:new sn("WGS84"),Point:Ki,toPoint:vl,defs:Se,nadgrid:Nv,transform:Qv,mgrs:eM,version:"__VERSION__"});mS(Zu);const Te=n=>document.getElementById(n),_S=Zu("+proj=tmerc +lat_0=38 +lon_0=127 +k=1 +x_0=200000 +y_0=600000 +ellps=GRS80 +units=m +no_defs","WGS84");function Ju(n,t){const[e,i]=_S.forward([194700+n,546700-t]);return i.toFixed(5)+"° N  "+e.toFixed(5)+"° E"}const bc={landmark:"주요 건물",tower:"고층 건물",area:"공원·자연",station:"대중교통",bridge:"교량",place:"광장",building:"건물"},Ac={landmark:Kg,tower:Uo,area:f1,station:c1,bridge:m1,place:cu,building:Uo},gS={63:["b63"],assembly:["b_asm","b_asm_dome"],assembly_members:["b14607"],assembly_library:["b14602"],parc1:["b15236"],parc2:["b15237"],ifc:["cry14116","cry14115","cry14135","cry14136"],conrad:["cry14117"],hyundai:["b15238"],lg:Array.from({length:42},(n,t)=>"b"+(13125+t)),fki:["b14378"],church:["b14502"],krx:["b14422"],kbs:["b14122"]},vS={63:"금빛 외벽의 곡면과 옥상 안테나를 함께 모델링했습니다.",parc1:"붉은 수직 프레임으로 두 타워가 구분됩니다. 옆 건물은 파크원 타워2입니다.",parc2:"파크원 단지에서 한강에 더 가까운 타워입니다.",ifc:"One·Two·Three IFC 세 업무동이 있는 단지입니다. 표시 높이는 Three IFC의 모델 최고점입니다.",assembly:"국회의사당 본관의 기둥과 중앙 돔을 살펴볼 수 있습니다.",park:"여의도 중앙을 남서쪽에서 북동쪽으로 가로지르는 공원입니다.",hangang:"여의도 북쪽 한강변을 따라 펼쳐진 수변 공원입니다.",mapo:"여의도와 마포를 잇는 한강의 다리입니다.",lg:"한강변을 따라 나란히 배치된 두 타워입니다.",hyundai:"파크원과 연결된 백화점으로, 지붕의 붉은 구조물이 특징입니다."},MS=["parc1","63","assembly","park","ifc","lg","hangang","mapo","hyundai","fki","bamseom","station_여의도","assembly_library","church","krx","parc2","conrad","kbs","mulbit","station_여의나루","station_국회의사당","station_샛강","saetgang_park","wonhyo","seogang","park_plaza","assembly_members","saetgang_bridge","station_신길","station_한강버스 여의도선착장"],Tc={parc1:[207,23,960],parc2:[170,26,815],ifc:[239,27,860],assembly:[39,32,540],63:[130,25,840],park:[40,45,1380],lg:[167,26,660],hyundai:[77,42,480],fki:[235,27,750],mapo:[126,38,1430],hangang:[161,26,1240],saetgang_park:[20,42,1020],bamseom:[140,48,1070],conrad:[58,32,750],church:[117,35,470]},wc=n=>n.toLowerCase().replace(/[\s·()_]/g,""),xS={63:"63스퀘어 육삼빌딩 63building",parc1:"파크원 parc1 parc one 파크원타워1",assembly:"national assembly",ifc:"국제금융센터 one ifc two ifc three ifc 아이에프씨",hyundai:"the hyundai",park:"yeouido park",hangang:"한강공원 여의도 한강공원",parc2:"nh금융타워",lg:"엘지트윈타워"},yS=new U;function Rc(n){const[t,,e,i,s,r]=n.box;return{key:n.node,x:(t+i)/2,z:(e+r)/2,h:s,id:n.id,name:n.name||"건물 "+n.id,kind:"building",span:Math.max(i-t,r-e)}}function SS(n,t){const e=new Map(n.map(r=>[r.node,r])),i=new Map,s=[];t.kbs={name:"KBS 본관",kind:"landmark"},t.parc2.name="파크원 타워2",t.fki.name="FKI타워";for(const r of MS){const a=t[r];if(!a)continue;const o=(gS[r]||[]).map(u=>e.get(u)).filter(Boolean),l=o[0]?Rc(o[0]):{},h={...a,key:r,id:l.id,h:Math.max(...o.map(u=>u.box[4]),a.kind==="bridge"?15:0)};o.length&&r!=="lg"&&(h.x=l.x,h.z=l.z),r==="assembly"&&(h.x=-2283.93,h.z=-1342.45),r==="hangang"&&(h.x=-883,h.z=-1220),r==="park"&&(h.x=-1580,h.z=-643),r==="mapo"&&(h.x=-695,h.z=-1243),r==="lg"&&(h.x=-905,h.z=-929);for(const u of o)i.set(u.id,h);s.push(h)}for(const r of n){if(i.has(r.id))continue;const a=Rc(r);i.set(r.id,a),r.name&&!s.some(o=>o.name===a.name)&&s.push(a)}return{places:s,byID:i}}function ES({city:n,nav:t,camera:e,features:i,landmarks:s,closeTools:r,stopMeasurement:a}){const{places:o,byID:l}=SS(i,s),h=i.filter(I=>I.box[4]>8).map(I=>{const[F,G,H,$,z,Q]=I.box,lt=($-F)*.13,X=(Q-H)*.13;return new jn(new U(F+lt,G,H+X),new U($-lt,z-.8,Q-X))}),u=new Xr,c=new U;function f(I){if(!n.groups.buildings.visible||t.lens.isOrthographicCamera)return!1;u.origin.copy(e.position),u.direction.subVectors(I,u.origin).normalize();const F=I.distanceToSquared(u.origin);return h.some(G=>u.intersectBox(G,c)&&c.distanceToSquared(u.origin)<F)}let d=null,g=!1;const _=Te("query"),m=Te("info"),p=Te("matches"),S=Te("results"),v=o.filter(I=>I.kind!=="building").map((I,F)=>{const G=document.createElement("button");return G.className="marker "+I.kind,G.append(Hs(Ac[I.kind]),document.createTextNode(I.name)),G.onclick=()=>R(I,!0),Te("markers").append(G),{el:G,p:I,index:F}});function M(I){g=I,Te("orbit").classList.toggle("active",I),Te("orbit").querySelector("span").textContent=I?"회전 정지":"주변 회전"}function b(){M(!1),d=null,m.hidden=!0,n.uniforms.activeID.value=-1,t.dirty=!0;for(const{el:I}of v)I.classList.remove("picked")}function T(I){const[F,G,H]=Tc[I.key]||[t.pose.az,37,Math.max(265,I.h*3.25||520,(I.span||0)*2.8)],$=innerWidth<695,z=H*($?1.23:1),Q=$?0:Math.min(.11,180/innerWidth)*z;t.fly({x:I.x-Math.cos(F*Math.PI/180)*Q,z:I.z+Math.sin(F*Math.PI/180)*Q,d:z,y:Math.max(0,I.h*.42),az:F,el:G},1100)}function R(I,F,G=null){a(),r(),M(!1),_.value="",_.blur(),S.hidden=!0,d=I,m.hidden=!1,Te("name").textContent=I.name,Te("category").textContent=bc[I.kind]+"  ·  서울",Te("about").textContent=vS[I.key]||"",n.uniforms.activeID.value=G||I.id||-1;for(const{el:lt,p:X}of v)lt.classList.toggle("picked",I===X);const H=Te("metrics");H.replaceChildren();function $(lt,X){const et=document.createElement("dt"),ft=document.createElement("dd");et.textContent=lt,ft.textContent=X,H.append(et,ft)}I.id&&$("모델 최고점",I.h.toFixed(1)+" m");const[z,Q]=Ju(I.x,I.z).split("  ");$("위도",z),$("경도",Q),I.id&&$("모델 객체",String(I.id).padStart(3,"0")),I.id&&!n.groups.buildings.visible&&(Te("buildings").checked=!0,Te("buildings").dispatchEvent(new Event("change"))),F&&T(I)}Te("focus").onclick=()=>T(d),Te("orbit").onclick=()=>{if(!g){const I=d;t.fly({x:I.x,z:I.z,y:I.h*.4,d:Tc[I.key]?.[2]||Math.max(360,I.h*3.1),el:32},600)}M(!g)};let w=-1;function y(){r(),a(),b(),S.hidden=!1,p.replaceChildren(),w=-1;const I=wc(_.value),F=I?o.filter(G=>wc(G.name+" "+(xS[G.key]||"")).includes(I)).slice(0,25):o.slice(0,12);Te("results-title").textContent=I?"검색 결과":"주요 장소";for(const G of F){const H=document.createElement("button"),$=document.createElement("span"),z=document.createElement("small");$.textContent=G.name,z.textContent=bc[G.kind],H.append(Hs(Ac[G.kind]),$,z),H.onclick=()=>R(G,!0),p.append(H)}if(!F.length){const G=document.createElement("p");G.textContent="일치하는 장소가 없습니다.",p.append(G)}}_.onfocus=y,_.oninput=y,_.onkeydown=I=>{const F=p.querySelectorAll("button");F.length&&(I.key==="Enter"&&(F[Math.max(w,0)].click(),I.preventDefault()),["ArrowDown","ArrowUp"].includes(I.key)&&(I.preventDefault(),w=kn.euclideanModulo(w+(I.key==="ArrowDown"?1:-1),F.length),F.forEach((G,H)=>G.classList.toggle("selected",H===w)),F[w].scrollIntoView({block:"nearest"})))};function x(){S.hidden=!0,_.blur()}document.addEventListener("pointerdown",I=>{I.target.closest(".search-box,#results")||x()});function P(I,F){if(!n.groups.buildings.visible){b();return}const H=t.pointerRay(I,F).intersectObjects(n.groups.buildings.children,!1)[0];if(!H){b();return}const $=H.object.geometry.attributes.feature.getX(H.face.a),z=l.get($);z&&R(z,!1,$)}function N(){const I=innerWidth<700,F=t.pose.d<1250?I?3:6:I?4:7,G=[];m.hidden||G.push(m.getBoundingClientRect());const H=t.pose.d>1400?12:t.pose.d>820?20:v.length;let $=0;for(const{p:z,el:Q,index:lt}of v){if(Q.hidden=!0,t.measuring||!Te("labels").checked||z.id&&!n.groups.buildings.visible||d!==z&&(lt>=H||$>=F))continue;const X=yS.set(z.x,z.h+3,z.z);if(f(X)||(X.project(t.lens),X.z<-1||X.z>1))continue;const et=Math.round((X.x+1)*innerWidth*.5),ft=Math.round((1-X.y)*innerHeight*.5),Ut=Q._w||(Q._w=Math.ceil(z.name.length*(I?12:14)+(I?36:47))),Et=I?15:22,V={left:et-Ut/2,right:et+Ut/2,top:ft-Et-33,bottom:ft+6};V.left<12||V.right>innerWidth-14||V.top<85||V.bottom>innerHeight-110||V.right>innerWidth-90&&Math.abs(ft-innerHeight*.5)<235||V.left<195&&V.bottom>innerHeight-190||G.some(j=>V.left<j.right+14&&V.right>j.left-14&&V.top<j.bottom+8&&V.bottom>j.top-8)||(Q.hidden=!1,Q.style.setProperty("--stem",Et+"px"),Q.style.transform=`translate3d(${et}px,${ft-Et}px,0) translate(-50%,-100%)`,G.push(V),$++)}}return{pick:P,labels:N,clear:b,closeSearch:x,stop:()=>M(!1),tick(I){g&&!t.flight&&t.set({az:t.pose.az+I*7})}}}const St=n=>document.getElementById(n),Ls=St("view");let Cc;function Ns(n){St("notice").textContent=n,St("notice").hidden=!1,clearTimeout(Cc),Cc=setTimeout(()=>St("notice").hidden=!0,3e3)}function Ds(){St("layer-panel").hidden=St("weather-panel").hidden=!0,St("layers").classList.remove("active"),St("weather").classList.remove("active"),St("weather").setAttribute("aria-expanded","false")}function bS(){for(const[n,t]of[["layers","layer-panel"],["weather","weather-panel"]])St(n).onclick=()=>{const e=St(t).hidden;Ds(),St(t).hidden=!e,St(n).classList.toggle("active",e),n==="weather"&&St(n).setAttribute("aria-expanded",e)};document.addEventListener("pointerdown",n=>{n.target.closest(".right-popup,#layers,#weather")||Ds()}),St("help").onclick=()=>St("guide").showModal(),document.querySelector("[data-close=guide]").onclick=()=>St("guide").close(),St("guide").addEventListener("click",n=>{const t=St("guide").getBoundingClientRect();(n.clientX<t.left||n.clientX>t.right||n.clientY<t.top||n.clientY>t.bottom)&&St("guide").close()}),St("expand").onclick=async()=>{try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{Ns("이 창에서는 전체 화면이 지원되지 않습니다.")}},St("capture").onclick=()=>{const n=document.createElement("canvas");n.width=Ls.width,n.height=Ls.height;const t=n.getContext("2d");t.drawImage(Ls,0,0),t.save();const e=Math.max(10,Math.min(22,n.width/90));t.font="600 "+e+'px "Manrope Variable",sans-serif',t.textAlign="right",t.shadowColor="#153054",t.shadowBlur=3,t.fillStyle="#fff",t.fillText("Seoul Miniature by midagedev · © OpenStreetMap contributors · ODbL 1.0",n.width-e,n.height-e,n.width-2*e),t.restore(),n.toBlob(i=>{if(!i){Ns("이미지를 저장할 수 없습니다.");return}const s=URL.createObjectURL(i),r=document.createElement("a");r.href=s,r.download="Yeouido-"+St("date").value+"-"+St("time").textContent.replace(":","")+".png",r.click(),setTimeout(()=>URL.revokeObjectURL(s),5e3),Ns("3D 화면을 PNG로 저장했습니다.")})}}function AS(n,t){let e=[];const i=St("measure-drawing");function s(){const o=e.map(u=>{const c=u.clone().project(n.lens);return[(c.x+1)*innerWidth/2,(1-c.y)*innerHeight/2]});i.querySelector("polyline").setAttribute("points",o.map(u=>u.join(",")).join(" "));const l=i.querySelector("div");l.replaceChildren();for(const[u,c]of o){const f=document.createElement("span");f.style.left=u+"px",f.style.top=c+"px",l.append(f)}const h=e.slice(1).reduce((u,c,f)=>u+c.distanceTo(e[f]),0);St("length").textContent=e.length<2?e.length?"다음 지점을 선택하세요":"지도에서 시작점을 선택하세요":"수평 거리  "+(h>=1e3?(h/1e3).toFixed(2)+" km":h.toFixed(1)+" m"),St("undo").disabled=!e.length}function r(o){e=[],n.measuring=o,St("ruler").classList.toggle("active",o),document.body.classList.toggle("measuring",o),St("measure").hidden=i.hidden=!o,n.dirty=!0,s()}function a(o,l){const h=n.ground(o,l);if(!h||h.distanceTo(n.target)>6200){Ns("지도 위의 가까운 지점을 선택하세요.");return}e.push(h),s()}return St("end").onclick=()=>r(!1),St("undo").onclick=()=>{e.pop(),s()},{render:s,add:a,toggle:r}}function TS(n){const t=St("cone").getContext("2d"),e=s=>176+(s+1140)*.088,i=s=>120+(s+850)*.088;return St("minimap").onclick=s=>{const r=St("minimap").getBoundingClientRect();n.stop(),n.fly({x:((s.clientX-r.left)/r.width-.5)*4e3-1140,z:((s.clientY-r.top)/r.height-.5)*2727.27-850,y:0},580)},function(){const s=n.pose;t.clearRect(0,0,352,240),t.save(),t.translate(e(s.x),i(s.z)),t.rotate(-s.az*Math.PI/180);const r=Math.max(30,Math.min(116,s.d*.05)),a=t.createLinearGradient(0,0,0,-r);a.addColorStop(0,"rgba(30,102,248,.64)"),a.addColorStop(1,"rgba(30,102,248,.03)"),t.beginPath(),t.moveTo(0,0),t.arc(0,0,r,-2.26,-.88),t.closePath(),t.fillStyle=a,t.fill(),t.beginPath(),t.arc(0,0,10,0,2*Math.PI),t.fillStyle="#1a6aff",t.fill(),t.lineWidth=4,t.strokeStyle="white",t.stroke(),t.restore(),St("coordinates").textContent=Ju(s.x,s.z),St("north").style.rotate=s.az+"deg",St("north").querySelector("b").style.rotate=-s.az+"deg",St("plan").textContent=s.el>89?"3D":"2D",St("plan").title=s.el>89?"입체로 보기":"위에서 보기";const o=innerHeight/(2*s.d*Math.tan(n.camera.fov*Math.PI/360)),l=[1,2,5,10,20,50,100,200,500,1e3,2e3].filter(h=>h*o<114).pop()||1;St("scale").querySelector("b")||St("scale").prepend(document.createElement("b")),St("scale").querySelector("b").textContent=l>=1e3?l/1e3+" km":l+" m",St("scale").querySelector("span").style.width=l*o+"px"}}async function wS(){g1({icons:{Search:l1,X:_1,Focus:jg,Rotate3d:a1,Cloud:hu,Layers3:Zg,ChevronDown:Wg,CircleHelp:qg,MapPin:cu,Building2:Uo,Trees:d1,CarFront:Vg,Map:t1,House:Yg,Plus:r1,Minus:n1,Ruler:o1,Camera:Hg,Maximize:e1,Undo2:p1,LocateFixed:Qg,Play:uu,Clock3:Xg,Flower2:$g,TreeDeciduous:u1,Leaf:Jg,Snowflake:h1,Sun:fu,CloudRain:ou,CloudSnow:lu}});for(const v of document.querySelectorAll("button[title]"))v.textContent.trim()||v.setAttribute("aria-label",v.title);const n=new Og({canvas:Ls,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0}),t=new Dd,e=new je(36,innerWidth/innerHeight,.3,18e3),i=new F1(e,Ls),s=N1(t,n),r=()=>{e.aspect=innerWidth/innerHeight,n.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(56e5/(innerHeight*innerWidth)))),n.setSize(innerWidth,innerHeight),i.dirty=!0};window.addEventListener("resize",r),r(),bS();const a=k1(s,Ns,Ds),[o,l,h]=await Promise.all([ki("features.json"),ki("places.json"),ki("paths.json"),s.prepare()]),u=G1(s.groups.works,h,s.uniforms.night),c=O1(s.groups.traffic,h),f=AS(i),d=ES({city:s,nav:i,camera:e,features:o,landmarks:l,closeTools:Ds,stopMeasurement:()=>f.toggle(!1)}),g=TS(i);i.onControl=d.stop,i.onPick=(v,M)=>i.measuring?f.add(v,M):d.pick(v,M),St("ruler").onclick=()=>{const v=!i.measuring;d.clear(),i.stop(),f.toggle(v),v&&i.fly({el:89.99,y:0},500)},document.querySelector("[data-close=info]").onclick=()=>{d.clear(),i.dirty=!0},St("brand").onclick=St("home").onclick=()=>{i.stop(),d.clear(),d.closeSearch(),f.toggle(!1),i.fly(i.home(),1e3)},St("north").onclick=()=>{i.stop(),i.fly({az:0},720)},St("plan").onclick=()=>{i.stop(),i.measuring&&f.toggle(!1),i.fly({el:i.pose.el>89?34:89.99,y:0},660)};for(const[v,M]of[["in",.65],["out",1.54]])St(v).onclick=()=>{const b=(i.flight?.end.d??i.pose.d)*M;i.stop(),i.fly({d:b},290)};function _(){const{groups:v,uniforms:M}=s;v.buildings.visible=v.context.visible=St("buildings").checked,v.trees.visible=St("trees").checked,v.traffic.visible=St("traffic").checked,St("minimap").hidden=!St("locator").checked,M.treeFactor.value=Number(v.trees.visible),M.buildingFactor.value=Number(v.buildings.visible),v.buildings.visible||d.clear(),St("legend").hidden=!v.buildings.visible||!M.colorMode.value,n.shadowMap.needsUpdate=!0,i.dirty=!0}for(const v of document.querySelectorAll(".checks input"))v.onchange=_;for(const v of["material","height"])St(v).onclick=()=>{s.uniforms.colorMode.value=+(v==="height"),v==="height"&&(St("buildings").checked=!0);for(const M of document.querySelectorAll(".tabs button"))M.classList.toggle("chosen",M.id===v);_()};document.addEventListener("keydown",v=>{St("guide").open||(v.key==="Escape"?(d.clear(),d.closeSearch(),Ds(),f.toggle(!1),i.stop()):v.key==="/"&&!v.target.matches("input")&&(v.preventDefault(),St("query").focus()))});let m=0,p=0;function S(v){const M=Math.min(.09,(v-m)*.001);m=v,a(v,M),d.tick(M);const b=i.update(v,M);s.update(i.lens,i.target,i.pose.d,v/1e3,b),v-p>420&&(s.refine(i.target,i.pose.d),p=v),u.visible=s.uniforms.night.value>.02,c(M,s.uniforms.night.value),n.render(t,i.lens),b&&(g(),d.labels(),i.measuring&&f.render()),requestAnimationFrame(S)}S(performance.now()),St("loading").hidden=!0,document.body.dataset.ready="true"}wS().catch(n=>{console.error(n),St("loading").hidden=!1,St("loading").querySelector("span").textContent="3D 지도를 열 수 없습니다. WebGL 2 지원과 데이터 파일을 확인해 주세요.",St("loading").querySelector("div").hidden=!0});
