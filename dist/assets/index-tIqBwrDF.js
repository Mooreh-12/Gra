(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const xl="180",Cu=0,Kl=1,Pu=2,vh=1,xh=2,qn=3,Jn=0,qt=1,St=2,ai=0,as=1,xo=2,jl=3,Ql=4,Lu=5,wi=100,Iu=101,Du=102,Uu=103,Nu=104,Fu=200,zu=201,Ou=202,ku=203,Mo=204,yo=205,Bu=206,Hu=207,Gu=208,Vu=209,Wu=210,Xu=211,$u=212,qu=213,Yu=214,So=0,bo=1,wo=2,fs=3,Eo=4,To=5,Ao=6,Ro=7,Mh=0,Zu=1,Ju=2,oi=0,Ku=1,ju=2,Qu=3,yh=4,ef=5,tf=6,nf=7,Sh=300,ds=301,ps=302,Co=303,Po=304,da=306,$s=1e3,Ti=1001,Lo=1002,cn=1003,sf=1004,fr=1005,In=1006,xa=1007,Ai=1008,Fn=1009,bh=1010,wh=1011,qs=1012,Ml=1013,Ri=1014,Dn=1015,rr=1016,yl=1017,Sl=1018,Ys=1020,Eh=35902,Th=35899,Ah=1021,Rh=1022,An=1023,Zs=1026,Js=1027,bl=1028,wl=1029,Ch=1030,El=1031,Tl=1033,Kr=33776,jr=33777,Qr=33778,ea=33779,Io=35840,Do=35841,Uo=35842,No=35843,Fo=36196,zo=37492,Oo=37496,ko=37808,Bo=37809,Ho=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,$o=37815,qo=37816,Yo=37817,Zo=37818,Jo=37819,Ko=37820,jo=37821,Qo=36492,el=36494,tl=36495,nl=36283,il=36284,sl=36285,rl=36286,rf=3200,af=3201,Ph=0,of=1,Yn="",Ht="srgb",ms="srgb-linear",ia="linear",ct="srgb",Ni=7680,ec=519,lf=512,cf=513,hf=514,Lh=515,uf=516,ff=517,df=518,pf=519,al=35044,tc="300 es",Un=2e3,sa=2001;class xs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nc=1234567;const Bs=Math.PI/180,Ks=180/Math.PI;function Nn(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function Ye(n,e,t){return Math.max(e,Math.min(t,n))}function Al(n,e){return(n%e+e)%e}function mf(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function gf(n,e,t){return n!==e?(t-n)/(e-n):0}function Hs(n,e,t){return(1-t)*n+t*e}function _f(n,e,t,i){return Hs(n,e,1-Math.exp(-t*i))}function vf(n,e=1){return e-Math.abs(Al(n,e*2)-e)}function xf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Mf(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function yf(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Sf(n,e){return n+Math.random()*(e-n)}function bf(n){return n*(.5-Math.random())}function wf(n){n!==void 0&&(nc=n);let e=nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ef(n){return n*Bs}function Tf(n){return n*Ks}function Af(n){return(n&n-1)===0&&n!==0}function Rf(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Cf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Pf(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),g=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*f,o*c);break;case"YZY":n.set(l*f,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*f,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const En={DEG2RAD:Bs,RAD2DEG:Ks,generateUUID:Nn,clamp:Ye,euclideanModulo:Al,mapLinear:mf,inverseLerp:gf,lerp:Hs,damp:_f,pingpong:vf,smoothstep:xf,smootherstep:Mf,randInt:yf,randFloat:Sf,randFloatSpread:bf,seededRandom:wf,degToRad:Ef,radToDeg:Tf,isPowerOfTwo:Af,ceilPowerOfTwo:Rf,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:Pf,normalize:rt,denormalize:wn};class ge{constructor(e=0,t=0){ge.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ms{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=g,e[t+3]=_;return}if(u!==_||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*_,b=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,p*b);m=Math.sin(m*A)/T,o=Math.sin(o*A)/T}const y=o*b;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+_*y,m===1-o){const T=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=T,c*=T,h*=T,u*=T}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,f=Math.sin(t*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ic.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ic.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ma=new L,ic=new Ms;class Xe{constructor(e,t,i,s,r,a,o,l,c){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],_=s[0],m=s[3],p=s[6],b=s[1],x=s[4],y=s[7],T=s[2],A=s[5],w=s[8];return r[0]=a*_+o*b+l*T,r[3]=a*m+o*x+l*A,r[6]=a*p+o*y+l*w,r[1]=c*_+h*b+u*T,r[4]=c*m+h*x+u*A,r[7]=c*p+h*y+u*w,r[2]=f*_+d*b+g*T,r[5]=f*m+d*x+g*A,r[8]=f*p+d*y+g*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=u*_,e[1]=(s*c-h*i)*_,e[2]=(o*i-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ya.makeScale(e,t)),this}rotate(e){return this.premultiply(ya.makeRotation(-e)),this}translate(e,t){return this.premultiply(ya.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ya=new Xe;function Ih(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lf(){const n=js("canvas");return n.style.display="block",n}const sc={};function Qs(n){n in sc||(sc[n]=!0,console.warn(n))}function If(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const rc=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ac=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Df(){const n={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=Zn(s.r),s.g=Zn(s.g),s.b=Zn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?ia:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Qs("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(s,r)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ms]:{primaries:e,whitePoint:i,transfer:ia,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:rc,fromXYZ:ac,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}}),n}const it=Df();function Zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function os(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Fi;class Uf{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fi===void 0&&(Fi=js("canvas")),Fi.width=e.width,Fi.height=e.height;const s=Fi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Fi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=js("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Zn(t[i]/255)*255):t[i]=Zn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Nf=0;class Rl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Nn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Sa(s[a].image)):r.push(Sa(s[a]))}else r=Sa(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Sa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Uf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ff=0;const ba=new L;class Ot extends xs{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Ti,s=Ti,r=In,a=Ai,o=An,l=Fn,c=Ot.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Nn(),this.name="",this.source=new Rl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case Ti:e.x=e.x<0?0:1;break;case Lo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case Ti:e.y=e.y<0?0:1;break;case Lo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=Sh;Ot.DEFAULT_ANISOTROPY=1;class bt{constructor(e=0,t=0,i=0,s=1){bt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(d+1)/2,T=(p+1)/2,A=(h+f)/4,w=(u+_)/4,v=(g+m)/4;return x>y&&x>T?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=A/i,r=w/i):y>T?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=v/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=w/r,s=v/r),this.set(i,s,r,t),this}let b=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-_)/b,this.z=(f-h)/b,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zf extends xs{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new bt(0,0,e,t),this.scissorTest=!1,this.viewport=new bt(0,0,e,t);const s={width:e,height:t,depth:i.depth},r=new Ot(s);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rl(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ci extends zf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Dh extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Of extends Ot{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=Ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Di{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Mn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(e.matrixWorld),this.expandByPoint(Mn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dr.copy(i.boundingBox)),dr.applyMatrix4(e.matrixWorld),this.union(dr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mn),Mn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ws),pr.subVectors(this.max,ws),zi.subVectors(e.a,ws),Oi.subVectors(e.b,ws),ki.subVectors(e.c,ws),Kn.subVectors(Oi,zi),jn.subVectors(ki,Oi),fi.subVectors(zi,ki);let t=[0,-Kn.z,Kn.y,0,-jn.z,jn.y,0,-fi.z,fi.y,Kn.z,0,-Kn.x,jn.z,0,-jn.x,fi.z,0,-fi.x,-Kn.y,Kn.x,0,-jn.y,jn.x,0,-fi.y,fi.x,0];return!wa(t,zi,Oi,ki,pr)||(t=[1,0,0,0,1,0,0,0,1],!wa(t,zi,Oi,ki,pr))?!1:(mr.crossVectors(Kn,jn),t=[mr.x,mr.y,mr.z],wa(t,zi,Oi,ki,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gn=[new L,new L,new L,new L,new L,new L,new L,new L],Mn=new L,dr=new Di,zi=new L,Oi=new L,ki=new L,Kn=new L,jn=new L,fi=new L,ws=new L,pr=new L,mr=new L,di=new L;function wa(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){di.fromArray(n,r);const o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=e.dot(di),c=t.dot(di),h=i.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const kf=new Di,Es=new L,Ea=new L;class ar{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kf.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Es.subVectors(e,this.center);const t=Es.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Es,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ea.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Es.copy(e.center).add(Ea)),this.expandByPoint(Es.copy(e.center).sub(Ea))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Vn=new L,Ta=new L,gr=new L,Qn=new L,Aa=new L,_r=new L,Ra=new L;class Bf{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ta.copy(e).add(t).multiplyScalar(.5),gr.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(Ta);const r=e.distanceTo(t)*.5,a=-this.direction.dot(gr),o=Qn.dot(this.direction),l=-Qn.dot(gr),c=Qn.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ta).addScaledVector(gr,f),d}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),s=Vn.dot(Vn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,s,r){Aa.subVectors(t,e),_r.subVectors(i,e),Ra.crossVectors(Aa,_r);let a=this.direction.dot(Ra),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qn.subVectors(this.origin,e);const l=o*this.direction.dot(_r.crossVectors(Qn,_r));if(l<0)return null;const c=o*this.direction.dot(Aa.cross(Qn));if(c<0||l+c>a)return null;const h=-o*Qn.dot(Ra);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class at{constructor(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,m){at.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,m)}set(e,t,i,s,r,a,o,l,c,h,u,f,d,g,_,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new at().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Bi.setFromMatrixColumn(e,0).length(),r=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){const f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Hf,e,Gf)}lookAt(e,t,i){const s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ei.crossVectors(i,tn),ei.lengthSq()===0&&(Math.abs(i.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ei.crossVectors(i,tn)),ei.normalize(),vr.crossVectors(tn,ei),s[0]=ei.x,s[4]=vr.x,s[8]=tn.x,s[1]=ei.y,s[5]=vr.y,s[9]=tn.y,s[2]=ei.z,s[6]=vr.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],_=i[6],m=i[10],p=i[14],b=i[3],x=i[7],y=i[11],T=i[15],A=s[0],w=s[4],v=s[8],M=s[12],S=s[1],C=s[5],D=s[9],z=s[13],U=s[2],k=s[6],O=s[10],W=s[14],N=s[3],V=s[7],Y=s[11],X=s[15];return r[0]=a*A+o*S+l*U+c*N,r[4]=a*w+o*C+l*k+c*V,r[8]=a*v+o*D+l*O+c*Y,r[12]=a*M+o*z+l*W+c*X,r[1]=h*A+u*S+f*U+d*N,r[5]=h*w+u*C+f*k+d*V,r[9]=h*v+u*D+f*O+d*Y,r[13]=h*M+u*z+f*W+d*X,r[2]=g*A+_*S+m*U+p*N,r[6]=g*w+_*C+m*k+p*V,r[10]=g*v+_*D+m*O+p*Y,r[14]=g*M+_*z+m*W+p*X,r[3]=b*A+x*S+y*U+T*N,r[7]=b*w+x*C+y*k+T*V,r[11]=b*v+x*D+y*O+T*Y,r[15]=b*M+x*z+y*W+T*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+_*(+t*l*d-t*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+t*c*u-t*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],b=u*m*c-_*f*c+_*l*d-o*m*d-u*l*p+o*f*p,x=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*_*c-g*u*c+g*o*d-a*_*d-h*o*p+a*u*p,T=g*u*l-h*_*l-g*o*f+a*_*f+h*o*m-a*u*m,A=t*b+i*x+s*y+r*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/A;return e[0]=b*w,e[1]=(_*f*r-u*m*r-_*s*d+i*m*d+u*s*p-i*f*p)*w,e[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*w,e[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*w,e[4]=x*w,e[5]=(h*m*r-g*f*r+g*s*d-t*m*d-h*s*p+t*f*p)*w,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*w,e[7]=(a*f*r-h*l*r+h*s*c-t*f*c-a*s*d+t*l*d)*w,e[8]=y*w,e[9]=(g*u*r-h*_*r-g*i*d+t*_*d+h*i*p-t*u*p)*w,e[10]=(a*_*r-g*o*r+g*i*c-t*_*c-a*i*p+t*o*p)*w,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*d-t*o*d)*w,e[12]=T*w,e[13]=(h*_*s-g*u*s+g*i*f-t*_*f-h*i*m+t*u*m)*w,e[14]=(g*o*s-a*_*s-g*i*l+t*_*l+a*i*m-t*o*m)*w,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*f+t*o*f)*w,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,b=l*c,x=l*h,y=l*u,T=i.x,A=i.y,w=i.z;return s[0]=(1-(_+p))*T,s[1]=(d+y)*T,s[2]=(g-x)*T,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(f+p))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+x)*w,s[9]=(m-b)*w,s[10]=(1-(f+_))*w,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Bi.set(s[0],s[1],s[2]).length();const a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],yn.copy(this);const c=1/r,h=1/a,u=1/o;return yn.elements[0]*=c,yn.elements[1]*=c,yn.elements[2]*=c,yn.elements[4]*=h,yn.elements[5]*=h,yn.elements[6]*=h,yn.elements[8]*=u,yn.elements[9]*=u,yn.elements[10]*=u,t.setFromRotationMatrix(yn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Un,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(i-s),f=(t+e)/(t-e),d=(i+s)/(i-s);let g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Un)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===sa)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un,l=!1){const c=this.elements,h=2/(t-e),u=2/(i-s),f=-(t+e)/(t-e),d=-(i+s)/(i-s);let g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Un)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===sa)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new L,yn=new at,Hf=new L(0,0,0),Gf=new L(1,1,1),ei=new L,vr=new L,tn=new L,oc=new at,lc=new Ms;class zn{constructor(e=0,t=0,i=0,s=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return oc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(oc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Uh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Vf=0;const cc=new L,Hi=new Ms,Wn=new at,xr=new L,Ts=new L,Wf=new L,Xf=new Ms,hc=new L(1,0,0),uc=new L(0,1,0),fc=new L(0,0,1),dc={type:"added"},$f={type:"removed"},Gi={type:"childadded",child:null},Ca={type:"childremoved",child:null};class Pt extends xs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Nn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pt.DEFAULT_UP.clone();const e=new L,t=new zn,i=new Ms,s=new L(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Xe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Pt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Uh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(hc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(fc,e)}translateOnAxis(e,t){return cc.copy(e).applyQuaternion(this.quaternion),this.position.add(cc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(hc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?xr.copy(e):xr.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ts.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Ts,xr,this.up):Wn.lookAt(xr,Ts,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(dc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($f),Ca.child=e,this.dispatchEvent(Ca),Ca.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(dc),Gi.child=e,this.dispatchEvent(Gi),Gi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,e,Wf),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ts,Xf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Pt.DEFAULT_UP=new L(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new L,Xn=new L,Pa=new L,$n=new L,Vi=new L,Wi=new L,pc=new L,La=new L,Ia=new L,Da=new L,Ua=new bt,Na=new bt,Fa=new bt;class vn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),Xn.subVectors(i,t),Pa.subVectors(e,t);const a=Sn.dot(Sn),o=Sn.dot(Xn),l=Sn.dot(Pa),c=Xn.dot(Xn),h=Xn.dot(Pa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ua.setScalar(0),Na.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,i),Fa.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ua,r.x),a.addScaledVector(Na,r.y),a.addScaledVector(Fa,r.z),a}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),Xn.subVectors(e,t),Sn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return vn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Vi.subVectors(s,i),Wi.subVectors(r,i),La.subVectors(e,i);const l=Vi.dot(La),c=Wi.dot(La);if(l<=0&&c<=0)return t.copy(i);Ia.subVectors(e,s);const h=Vi.dot(Ia),u=Wi.dot(Ia);if(h>=0&&u<=h)return t.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(Vi,a);Da.subVectors(e,r);const d=Vi.dot(Da),g=Wi.dot(Da);if(g>=0&&d<=g)return t.copy(r);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Wi,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return pc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(pc,o);const p=1/(m+_+f);return a=_*p,o=f*p,t.copy(i).addScaledVector(Vi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function za(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Pe{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=it.workingColorSpace){if(e=Al(e,1),t=Ye(t,0,1),i=Ye(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=za(a,r,e+1/3),this.g=za(a,r,e),this.b=za(a,r,e-1/3)}return it.colorSpaceToWorking(this,s),this}setStyle(e,t=Ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const i=Nh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Zn(e.r),this.g=Zn(e.g),this.b=Zn(e.b),this}copyLinearToSRGB(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return it.workingToColorSpace(Bt.copy(this),e),Math.round(Ye(Bt.r*255,0,255))*65536+Math.round(Ye(Bt.g*255,0,255))*256+Math.round(Ye(Bt.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Bt.copy(this),t);const i=Bt.r,s=Bt.g,r=Bt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Bt.copy(this),t),e.r=Bt.r,e.g=Bt.g,e.b=Bt.b,e}getStyle(e=Ht){it.workingToColorSpace(Bt.copy(this),e);const t=Bt.r,i=Bt.g,s=Bt.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Mr);const i=Hs(ti.h,Mr.h,t),s=Hs(ti.s,Mr.s,t),r=Hs(ti.l,Mr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bt=new Pe;Pe.NAMES=Nh;let qf=0;class ys extends xs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Nn(),this.name="",this.type="Material",this.blending=as,this.side=Jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mo,this.blendDst=yo,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pe(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(i.blending=this.blending),this.side!==Jn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mo&&(i.blendSrc=this.blendSrc),this.blendDst!==yo&&(i.blendDst=this.blendDst),this.blendEquation!==wi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class jt extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new L,yr=new ge;let Yf=0;class hn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=Dn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)yr.fromBufferAttribute(this,t),yr.applyMatrix3(e),this.setXY(t,yr.x,yr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==al&&(e.usage=this.usage),e}}class Fh extends hn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zh extends hn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Ke extends hn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Zf=0;const dn=new at,Oa=new Pt,Xi=new L,nn=new Di,As=new Di,Nt=new L;class Rt extends xs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Nn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ih(e)?zh:Fh)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Xe().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,i){return dn.makeTranslation(e,t,i),this.applyMatrix4(dn),this}scale(e,t,i){return dn.makeScale(e,t,i),this.applyMatrix4(dn),this}lookAt(e){return Oa.lookAt(e),Oa.updateMatrix(),this.applyMatrix4(Oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xi).negate(),this.translate(Xi.x,Xi.y,Xi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(Nt.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(Nt),Nt.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(Nt)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ar);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(Nt.addVectors(nn.min,As.min),nn.expandByPoint(Nt),Nt.addVectors(nn.max,As.max),nn.expandByPoint(Nt)):(nn.expandByPoint(As.min),nn.expandByPoint(As.max))}nn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Nt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Nt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Nt.fromBufferAttribute(o,c),l&&(Xi.fromBufferAttribute(e,c),Nt.add(Xi)),s=Math.max(s,i.distanceToSquared(Nt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new hn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let v=0;v<i.count;v++)o[v]=new L,l[v]=new L;const c=new L,h=new L,u=new L,f=new ge,d=new ge,g=new ge,_=new L,m=new L;function p(v,M,S){c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,S),f.fromBufferAttribute(r,v),d.fromBufferAttribute(r,M),g.fromBufferAttribute(r,S),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[v].add(_),o[M].add(_),o[S].add(_),l[v].add(m),l[M].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let v=0,M=b.length;v<M;++v){const S=b[v],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)p(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const x=new L,y=new L,T=new L,A=new L;function w(v){T.fromBufferAttribute(s,v),A.copy(T);const M=o[v];x.copy(M),x.sub(T.multiplyScalar(T.dot(M))).normalize(),y.crossVectors(A,M);const C=y.dot(l[v])<0?-1:1;a.setXYZW(v,x.x,x.y,x.z,C)}for(let v=0,M=b.length;v<M;++v){const S=b[v],C=S.start,D=S.count;for(let z=C,U=C+D;z<U;z+=3)w(e.getX(z+0)),w(e.getX(z+1)),w(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new hn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(e)for(let f=0,d=e.count;f<d;f+=3){const g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Nt.fromBufferAttribute(e,t),Nt.normalize(),e.setXYZ(t,Nt.x,Nt.y,Nt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new hn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Rt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=e(f,i);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const mc=new at,pi=new Bf,Sr=new ar,gc=new L,br=new L,wr=new L,Er=new L,ka=new L,Tr=new L,_c=new L,Ar=new L;class Ze extends Pt{constructor(e=new Rt,t=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(ka.fromBufferAttribute(u,e),a?Tr.addScaledVector(ka,h):Tr.addScaledVector(ka.sub(t),h))}t.add(Tr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Sr.copy(i.boundingSphere),Sr.applyMatrix4(r),pi.copy(e.ray).recast(e.near),!(Sr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(Sr,gc)===null||pi.origin.distanceToSquared(gc)>(e.far-e.near)**2))&&(mc.copy(r).invert(),pi.copy(e.ray).applyMatrix4(mc),!(i.boundingBox!==null&&pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,pi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,T=x;y<T;y+=3){const A=o.getX(y),w=o.getX(y+1),v=o.getX(y+2);s=Rr(this,p,e,i,c,h,u,A,w,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);s=Rr(this,a,e,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],p=a[m.materialIndex],b=Math.max(m.start,d.start),x=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=b,T=x;y<T;y+=3){const A=y,w=y+1,v=y+2;s=Rr(this,p,e,i,c,h,u,A,w,v),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){const b=m,x=m+1,y=m+2;s=Rr(this,a,e,i,c,h,u,b,x,y),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Jf(n,e,t,i,s,r,a,o){let l;if(e.side===qt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Jn,o),l===null)return null;Ar.copy(o),Ar.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ar);return c<t.near||c>t.far?null:{distance:c,point:Ar.clone(),object:n}}function Rr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,br),n.getVertexPosition(l,wr),n.getVertexPosition(c,Er);const h=Jf(n,e,t,i,br,wr,Er,_c);if(h){const u=new L;vn.getBarycoord(_c,br,wr,Er,u),s&&(h.uv=vn.getInterpolatedAttribute(s,o,l,c,u,new ge)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,l,c,u,new ge)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,l,c,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};vn.getNormal(br,wr,Er,f.normal),h.face=f,h.barycoord=u}return h}class gt extends Rt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(_,m,p,b,x,y,T,A,w,v,M){const S=y/w,C=T/v,D=y/2,z=T/2,U=A/2,k=w+1,O=v+1;let W=0,N=0;const V=new L;for(let Y=0;Y<O;Y++){const X=Y*C-z;for(let F=0;F<k;F++){const Z=F*S-D;V[_]=Z*b,V[m]=X*x,V[p]=U,c.push(V.x,V.y,V.z),V[_]=0,V[m]=0,V[p]=A>0?1:-1,h.push(V.x,V.y,V.z),u.push(F/w),u.push(1-Y/v),W+=1}}for(let Y=0;Y<v;Y++)for(let X=0;X<w;X++){const F=f+X+k*Y,Z=f+X+k*(Y+1),te=f+(X+1)+k*(Y+1),ue=f+(X+1)+k*Y;l.push(F,Z,ue),l.push(Z,te,ue),N+=6}o.addGroup(d,N,M),d+=N,f+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function gs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function Wt(n){const e={};for(let t=0;t<n.length;t++){const i=gs(n[t]);for(const s in i)e[s]=i[s]}return e}function Kf(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Oh(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const jf={clone:gs,merge:Wt};var Qf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qf,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gs(e.uniforms),this.uniformsGroups=Kf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class kh extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ni=new L,vc=new ge,xc=new ge;class gn extends kh{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Bs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Bs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,vc,xc),t.subVectors(xc,vc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Bs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const $i=-90,qi=1;class td extends Pt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new gn($i,qi,e,t);s.layers=this.layers,this.add(s);const r=new gn($i,qi,e,t);r.layers=this.layers,this.add(r);const a=new gn($i,qi,e,t);a.layers=this.layers,this.add(a);const o=new gn($i,qi,e,t);o.layers=this.layers,this.add(o);const l=new gn($i,qi,e,t);l.layers=this.layers,this.add(l);const c=new gn($i,qi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Bh extends Ot{constructor(e=[],t=ds,i,s,r,a,o,l,c,h){super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nd extends Ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Bh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gt(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:gs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qt,blending:ai});r.uniforms.tEquirect.value=t;const a=new Ze(s,r),o=t.minFilter;return t.minFilter===Ai&&(t.minFilter=In),new td(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}class Be extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const id={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Be;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Cl{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Pe(e),this.density=t}clone(){return new Cl(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Hh extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class sd{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=Nn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Nn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vt=new L;class ra{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyMatrix4(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.applyNormalMatrix(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Vt.fromBufferAttribute(this,t),Vt.transformDirection(e),this.setXYZ(t,Vt.x,Vt.y,Vt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=wn(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=wn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=wn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=wn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=wn(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),s=rt(s,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new hn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ra(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class _s extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Pe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Yi;const Rs=new L,Zi=new L,Ji=new L,Ki=new ge,Cs=new ge,Gh=new at,Cr=new L,Ps=new L,Pr=new L,Mc=new ge,Ha=new ge,yc=new ge;class er extends Pt{constructor(e=new _s){if(super(),this.isSprite=!0,this.type="Sprite",Yi===void 0){Yi=new Rt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new sd(t,5);Yi.setIndex([0,1,2,0,2,3]),Yi.setAttribute("position",new ra(i,3,0,!1)),Yi.setAttribute("uv",new ra(i,2,3,!1))}this.geometry=Yi,this.material=e,this.center=new ge(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zi.setFromMatrixScale(this.matrixWorld),Gh.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ji.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zi.multiplyScalar(-Ji.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Lr(Cr.set(-.5,-.5,0),Ji,a,Zi,s,r),Lr(Ps.set(.5,-.5,0),Ji,a,Zi,s,r),Lr(Pr.set(.5,.5,0),Ji,a,Zi,s,r),Mc.set(0,0),Ha.set(1,0),yc.set(1,1);let o=e.ray.intersectTriangle(Cr,Ps,Pr,!1,Rs);if(o===null&&(Lr(Ps.set(-.5,.5,0),Ji,a,Zi,s,r),Ha.set(0,1),o=e.ray.intersectTriangle(Cr,Pr,Ps,!1,Rs),o===null))return;const l=e.ray.origin.distanceTo(Rs);l<e.near||l>e.far||t.push({distance:l,point:Rs.clone(),uv:vn.getInterpolation(Rs,Cr,Ps,Pr,Mc,Ha,yc,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Lr(n,e,t,i,s,r){Ki.subVectors(n,t).addScalar(.5).multiply(i),s!==void 0?(Cs.x=r*Ki.x-s*Ki.y,Cs.y=s*Ki.x+r*Ki.y):Cs.copy(Ki),n.copy(e),n.x+=Cs.x,n.y+=Cs.y,n.applyMatrix4(Gh)}class rd extends Ot{constructor(e=null,t=1,i=1,s,r,a,o,l,c=cn,h=cn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Sc extends hn{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ji=new at,bc=new at,Ir=[],wc=new Di,ad=new at,Ls=new Ze,Is=new ar;class Pl extends Ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ad)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Di),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ji),wc.copy(e.boundingBox).applyMatrix4(ji),this.boundingBox.union(wc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ar),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ji),Is.copy(e.boundingSphere).applyMatrix4(ji),this.boundingSphere.union(Is)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Ls.geometry=this.geometry,Ls.material=this.material,Ls.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Is.copy(this.boundingSphere),Is.applyMatrix4(i),e.ray.intersectsSphere(Is)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ji),bc.multiplyMatrices(i,ji),Ls.matrixWorld=bc,Ls.raycast(e,Ir);for(let a=0,o=Ir.length;a<o;a++){const l=Ir[a];l.instanceId=r,l.object=this,t.push(l)}Ir.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Sc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new rd(new Float32Array(s*this.count),s,this.count,bl,Dn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Ga=new L,od=new L,ld=new Xe;class Si{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Ga.subVectors(i,t).cross(od.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Ga),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ld.getNormalMatrix(e),s=this.coplanarPoint(Ga).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const mi=new ar,cd=new ge(.5,.5),Dr=new L;class Ll{constructor(e=new Si,t=new Si,i=new Si,s=new Si,r=new Si,a=new Si){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],b=r[12],x=r[13],y=r[14],T=r[15];if(s[0].setComponents(c-a,d-h,p-g,T-b).normalize(),s[1].setComponents(c+a,d+h,p+g,T+b).normalize(),s[2].setComponents(c+o,d+u,p+_,T+x).normalize(),s[3].setComponents(c-o,d-u,p-_,T-x).normalize(),i)s[4].setComponents(l,f,m,y).normalize(),s[5].setComponents(c-l,d-f,p-m,T-y).normalize();else if(s[4].setComponents(c-l,d-f,p-m,T-y).normalize(),t===Un)s[5].setComponents(c+l,d+f,p+m,T+y).normalize();else if(t===sa)s[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(e){mi.center.set(0,0,0);const t=cd.distanceTo(e.center);return mi.radius=.7071067811865476+t,mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Dr.x=s.normal.x>0?e.max.x:e.min.x,Dr.y=s.normal.y>0?e.max.y:e.min.y,Dr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Dr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vh extends Ot{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wh extends Ot{constructor(e,t,i=Ri,s,r,a,o=cn,l=cn,c,h=Zs,u=1){if(h!==Zs&&h!==Js)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Xh extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Tn extends Rt{constructor(e=1,t=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:r},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));const a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=i*2+r,_=s+1,m=new L,p=new L;for(let b=0;b<=g;b++){let x=0,y=0,T=0,A=0;if(b<=i){const M=b/i,S=M*Math.PI/2;y=-h-e*Math.cos(S),T=e*Math.sin(S),A=-e*Math.cos(S),x=M*u}else if(b<=i+r){const M=(b-i)/r;y=-h+M*t,T=e,A=0,x=u+M*f}else{const M=(b-i-r)/i,S=M*Math.PI/2;y=h+e*Math.sin(S),T=e*Math.cos(S),A=e*Math.sin(S),x=u+f+M*u}const w=Math.max(0,Math.min(1,x/d));let v=0;b===0?v=.5/s:b===g&&(v=-.5/s);for(let M=0;M<=s;M++){const S=M/s,C=S*Math.PI*2,D=Math.sin(C),z=Math.cos(C);p.x=-T*z,p.y=y,p.z=T*D,o.push(p.x,p.y,p.z),m.set(-T*z,A,T*D),m.normalize(),l.push(m.x,m.y,m.z),c.push(S+v,w)}if(b>0){const M=(b-1)*_;for(let S=0;S<s;S++){const C=M+S,D=M+S+1,z=b*_+S,U=b*_+S+1;a.push(C,D,z),a.push(D,U,z)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tn(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class ci extends Rt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new L,h=new ge;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){const d=i+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ci(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class $t extends Rt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],f=[],d=[];let g=0;const _=[],m=i/2;let p=0;b(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function b(){const y=new L,T=new L;let A=0;const w=(t-e)/i;for(let v=0;v<=r;v++){const M=[],S=v/r,C=S*(t-e)+e;for(let D=0;D<=s;D++){const z=D/s,U=z*l+o,k=Math.sin(U),O=Math.cos(U);T.x=C*k,T.y=-S*i+m,T.z=C*O,u.push(T.x,T.y,T.z),y.set(k,w,O).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-S),M.push(g++)}_.push(M)}for(let v=0;v<s;v++)for(let M=0;M<r;M++){const S=_[M][v],C=_[M+1][v],D=_[M+1][v+1],z=_[M][v+1];(e>0||M!==0)&&(h.push(S,C,z),A+=3),(t>0||M!==r-1)&&(h.push(C,D,z),A+=3)}c.addGroup(p,A,0),p+=A}function x(y){const T=g,A=new ge,w=new L;let v=0;const M=y===!0?e:t,S=y===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*S,0),f.push(0,S,0),d.push(.5,.5),g++;const C=g;for(let D=0;D<=s;D++){const U=D/s*l+o,k=Math.cos(U),O=Math.sin(U);w.x=M*O,w.y=m*S,w.z=M*k,u.push(w.x,w.y,w.z),f.push(0,S,0),A.x=k*.5+.5,A.y=O*.5*S+.5,d.push(A.x,A.y),g++}for(let D=0;D<s;D++){const z=T+D,U=C+D;y===!0?h.push(U,U+1,z):h.push(U+1,U,z),v+=3}c.addGroup(p,v,y===!0?1:2),p+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $t(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ls extends $t{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ls(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Il extends Rt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const x=new L,y=new L,T=new L;for(let A=0;A<t.length;A+=3)d(t[A+0],x),d(t[A+1],y),d(t[A+2],T),l(x,y,T,b)}function l(b,x,y,T){const A=T+1,w=[];for(let v=0;v<=A;v++){w[v]=[];const M=b.clone().lerp(y,v/A),S=x.clone().lerp(y,v/A),C=A-v;for(let D=0;D<=C;D++)D===0&&v===A?w[v][D]=M:w[v][D]=M.clone().lerp(S,D/C)}for(let v=0;v<A;v++)for(let M=0;M<2*(A-v)-1;M++){const S=Math.floor(M/2);M%2===0?(f(w[v][S+1]),f(w[v+1][S]),f(w[v][S])):(f(w[v][S+1]),f(w[v+1][S+1]),f(w[v+1][S]))}}function c(b){const x=new L;for(let y=0;y<r.length;y+=3)x.x=r[y+0],x.y=r[y+1],x.z=r[y+2],x.normalize().multiplyScalar(b),r[y+0]=x.x,r[y+1]=x.y,r[y+2]=x.z}function h(){const b=new L;for(let x=0;x<r.length;x+=3){b.x=r[x+0],b.y=r[x+1],b.z=r[x+2];const y=m(b)/2/Math.PI+.5,T=p(b)/Math.PI+.5;a.push(y,1-T)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const x=a[b+0],y=a[b+2],T=a[b+4],A=Math.max(x,y,T),w=Math.min(x,y,T);A>.9&&w<.1&&(x<.2&&(a[b+0]+=1),y<.2&&(a[b+2]+=1),T<.2&&(a[b+4]+=1))}}function f(b){r.push(b.x,b.y,b.z)}function d(b,x){const y=b*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function g(){const b=new L,x=new L,y=new L,T=new L,A=new ge,w=new ge,v=new ge;for(let M=0,S=0;M<r.length;M+=9,S+=6){b.set(r[M+0],r[M+1],r[M+2]),x.set(r[M+3],r[M+4],r[M+5]),y.set(r[M+6],r[M+7],r[M+8]),A.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),v.set(a[S+4],a[S+5]),T.copy(b).add(x).add(y).divideScalar(3);const C=m(T);_(A,S+0,b,C),_(w,S+2,x,C),_(v,S+4,y,C)}}function _(b,x,y,T){T<0&&b.x===1&&(a[x]=b.x-1),y.x===0&&y.z===0&&(a[x]=T/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Il(e.vertices,e.indices,e.radius,e.details)}}class Bn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ge:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new L,s=[],r=[],a=[],o=new L,l=new at;for(let d=0;d<=e;d++){const g=d/e;s[d]=this.getTangentAt(g,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(Ye(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Dl extends Bn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ge){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class hd extends Dl{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Ul(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ur=new L,Va=new Ul,Wa=new Ul,Xa=new Ul;class Nl extends Bn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new L){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ur.subVectors(s[0],s[1]).add(s[0]),c=Ur);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ur.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ur),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Va.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),Wa.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),Xa.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Va.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Wa.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Xa.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Va.calc(l),Wa.calc(l),Xa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new L().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Ec(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function ud(n,e){const t=1-n;return t*t*e}function fd(n,e){return 2*(1-n)*n*e}function dd(n,e){return n*n*e}function Gs(n,e,t,i){return ud(n,e)+fd(n,t)+dd(n,i)}function pd(n,e){const t=1-n;return t*t*t*e}function md(n,e){const t=1-n;return 3*t*t*n*e}function gd(n,e){return 3*(1-n)*n*n*e}function _d(n,e){return n*n*n*e}function Vs(n,e,t,i,s){return pd(n,e)+md(n,t)+gd(n,i)+_d(n,s)}class $h extends Bn{constructor(e=new ge,t=new ge,i=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,s.x,r.x,a.x,o.x),Vs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class vd extends Bn{constructor(e=new L,t=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Vs(e,s.x,r.x,a.x,o.x),Vs(e,s.y,r.y,a.y,o.y),Vs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qh extends Bn{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xd extends Bn{constructor(e=new L,t=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new L){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yh extends Bn{constructor(e=new ge,t=new ge,i=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ge){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class or extends Bn{constructor(e=new L,t=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new L){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Gs(e,s.x,r.x,a.x),Gs(e,s.y,r.y,a.y),Gs(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zh extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Ec(o,l.x,c.x,h.x,u.x),Ec(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ge().fromArray(s))}return this}}var ol=Object.freeze({__proto__:null,ArcCurve:hd,CatmullRomCurve3:Nl,CubicBezierCurve:$h,CubicBezierCurve3:vd,EllipseCurve:Dl,LineCurve:qh,LineCurve3:xd,QuadraticBezierCurve:Yh,QuadraticBezierCurve3:or,SplineCurve:Zh});class Md extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ol[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new ol[s.type]().fromJSON(s))}return this}}class Tc extends Md{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new qh(this.currentPoint.clone(),new ge(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new Yh(this.currentPoint.clone(),new ge(e,t),new ge(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new $h(this.currentPoint.clone(),new ge(e,t),new ge(i,s),new ge(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Zh(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Dl(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Jh extends Tc{constructor(e){super(e),this.uuid=Nn(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new Tc().fromJSON(s))}return this}}function yd(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=Kh(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Td(n,e,r,t)),n.length>80*t){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let f=t;f<s;f+=t){const d=n[f],g=n[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return tr(r,a,t,o,l,c,0),a}function Kh(n,e,t,i,s){let r;if(s===zd(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=Ac(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=Ac(a/i|0,n[a],n[a+1],r);return r&&vs(r,r.next)&&(ir(r),r=r.next),r}function Pi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(vs(t,t.next)||Mt(t.prev,t,t.next)===0)){if(ir(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function tr(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Ld(n,i,s,r);let o=n;for(;n.prev!==n.next;){const l=n.prev,c=n.next;if(r?bd(n,i,s,r):Sd(n)){e.push(l.i,n.i,c.i),ir(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=wd(Pi(n),e),tr(n,e,t,i,s,r,2)):a===2&&Ed(n,e,t,i,s,r):tr(Pi(n),e,t,i,s,r,1);break}}}function Sd(n){const e=n.prev,t=n,i=n.next;if(Mt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c);let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&zs(s,o,r,l,a,c,g.x,g.y)&&Mt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bd(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Mt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),p=ll(d,g,e,t,i),b=ll(_,m,e,t,i);let x=n.prevZ,y=n.nextZ;for(;x&&x.z>=p&&y&&y.z<=b;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&zs(o,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&zs(o,h,l,u,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=p;){if(x.x>=d&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&zs(o,h,l,u,c,f,x.x,x.y)&&Mt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=b;){if(y.x>=d&&y.x<=_&&y.y>=g&&y.y<=m&&y!==s&&y!==a&&zs(o,h,l,u,c,f,y.x,y.y)&&Mt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wd(n,e){let t=n;do{const i=t.prev,s=t.next.next;!vs(i,s)&&Qh(i,t,t.next,s)&&nr(i,s)&&nr(s,i)&&(e.push(i.i,t.i,s.i),ir(t),ir(t.next),t=n=s),t=t.next}while(t!==n);return Pi(t)}function Ed(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ud(a,o)){let l=eu(a,o);a=Pi(a,a.next),l=Pi(l,l.next),tr(a,e,t,i,s,r,0),tr(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Td(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=Kh(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Dd(c))}s.sort(Ad);for(let r=0;r<s.length;r++)t=Rd(s[r],t);return t}function Ad(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Rd(n,e){const t=Cd(n,e);if(!t)return e;const i=eu(t,n);return Pi(i,i.next),Pi(t,t.next)}function Cd(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(vs(n,t))return t;do{if(vs(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,l=a.x,c=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=l&&i!==t.x&&jh(s<c?i:r,s,l,c,s<c?r:i,s,t.x,t.y)){const u=Math.abs(s-t.y)/(i-t.x);nr(t,n)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&Pd(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function Pd(n,e){return Mt(n.prev,n,e.prev)<0&&Mt(e.next,n,n.next)<0}function Ld(n,e,t,i){let s=n;do s.z===0&&(s.z=ll(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Id(s)}function Id(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function ll(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Dd(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function jh(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function zs(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&jh(n,e,t,i,s,r,a,o)}function Ud(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Nd(n,e)&&(nr(n,e)&&nr(e,n)&&Fd(n,e)&&(Mt(n.prev,n,e.prev)||Mt(n,e.prev,e))||vs(n,e)&&Mt(n.prev,n,n.next)>0&&Mt(e.prev,e,e.next)>0)}function Mt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function vs(n,e){return n.x===e.x&&n.y===e.y}function Qh(n,e,t,i){const s=Fr(Mt(n,e,t)),r=Fr(Mt(n,e,i)),a=Fr(Mt(t,i,n)),o=Fr(Mt(t,i,e));return!!(s!==r&&a!==o||s===0&&Nr(n,t,e)||r===0&&Nr(n,i,e)||a===0&&Nr(t,n,i)||o===0&&Nr(t,e,i))}function Nr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fr(n){return n>0?1:n<0?-1:0}function Nd(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qh(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function nr(n,e){return Mt(n.prev,n,n.next)<0?Mt(n,e,n.next)>=0&&Mt(n,n.prev,e)>=0:Mt(n,e,n.prev)<0||Mt(n,n.next,e)<0}function Fd(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function eu(n,e){const t=cl(n.i,n.x,n.y),i=cl(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Ac(n,e,t,i){const s=cl(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ir(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cl(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Od{static triangulate(e,t,i=2){return yd(e,t,i)}}class Ws{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Ws.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Rc(e),Cc(i,e);let a=e.length;t.forEach(Rc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cc(i,t[l]);const o=Od.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Rc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class pa extends Il{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pa(e.radius,e.detail)}}class _t extends Rt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){const b=p*f-a;for(let x=0;x<c;x++){const y=x*u-r;g.push(y,-b,0),_.push(0,0,1),m.push(x/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const x=b+c*p,y=b+c*(p+1),T=b+1+c*(p+1),A=b+1+c*p;d.push(x,y,A),d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new _t(e.width,e.height,e.widthSegments,e.heightSegments)}}class xn extends Rt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const f=(t-e)/s,d=new L,g=new ge;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){const p=r+m/i*a;d.x=u*Math.cos(p),d.y=u*Math.sin(p),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/t+1)/2,g.y=(d.y/t+1)/2,h.push(g.x,g.y)}u+=f}for(let _=0;_<s;_++){const m=_*(i+1);for(let p=0;p<i;p++){const b=p+m,x=b,y=b+i+1,T=b+i+2,A=b+1;o.push(x,y,A),o.push(y,T,A)}}this.setIndex(o),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xn(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Fl extends Rt{constructor(e=new Jh([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};const i=[],s=[],r=[],a=[];let o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){const u=s.length/3,f=h.extractPoints(t);let d=f.shape;const g=f.holes;Ws.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){const b=g[m];Ws.isClockWise(b)===!0&&(g[m]=b.reverse())}const _=Ws.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){const b=g[m];d=d.concat(b)}for(let m=0,p=d.length;m<p;m++){const b=d[m];s.push(b.x,b.y,0),r.push(0,0,1),a.push(b.x,b.y)}for(let m=0,p=_.length;m<p;m++){const b=_[m],x=b[0]+u,y=b[1]+u,T=b[2]+u;i.push(x,y,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes;return kd(t,e)}static fromJSON(e,t){const i=[];for(let s=0,r=e.shapes.length;s<r;s++){const a=t[e.shapes[s]];i.push(a)}return new Fl(i,e.curveSegments)}}function kd(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){const s=n[t];e.shapes.push(s.uuid)}else e.shapes.push(n.uuid);return e}class mt extends Rt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new L,f=new L,d=[],g=[],_=[],m=[];for(let p=0;p<=i;p++){const b=[],x=p/i;let y=0;p===0&&a===0?y=.5/t:p===i&&l===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const A=T/t;u.x=-e*Math.cos(s+A*r)*Math.sin(a+x*o),u.y=e*Math.cos(a+x*o),u.z=e*Math.sin(s+A*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+y,1-x),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<t;b++){const x=h[p][b+1],y=h[p][b],T=h[p+1][b],A=h[p+1][b+1];(p!==0||a>0)&&d.push(x,y,A),(p!==i-1||l<Math.PI)&&d.push(y,T,A)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class li extends Rt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new L,u=new L,f=new L;for(let d=0;d<=i;d++)for(let g=0;g<=s;g++){const _=g/s*r,m=d/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(_),u.y=(e+t*Math.cos(m))*Math.sin(_),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(_),h.y=e*Math.sin(_),f.subVectors(u,h).normalize(),l.push(f.x,f.y,f.z),c.push(g/s),c.push(d/i)}for(let d=1;d<=i;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,m=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,b=(s+1)*d+g;a.push(_,m,b),a.push(m,p,b)}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new li(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class lr extends Rt{constructor(e=new or(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),t=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:s,closed:r};const a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new L,l=new L,c=new ge;let h=new L;const u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){for(let x=0;x<t;x++)m(x);m(r===!1?t:0),b(),p()}function m(x){h=e.getPointAt(x/t,h);const y=a.normals[x],T=a.binormals[x];for(let A=0;A<=s;A++){const w=A/s*Math.PI*2,v=Math.sin(w),M=-Math.cos(w);l.x=M*y.x+v*T.x,l.y=M*y.y+v*T.y,l.z=M*y.z+v*T.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=t;x++)for(let y=1;y<=s;y++){const T=(s+1)*(x-1)+(y-1),A=(s+1)*x+(y-1),w=(s+1)*x+y,v=(s+1)*(x-1)+y;g.push(T,A,v),g.push(A,w,v)}}function b(){for(let x=0;x<=t;x++)for(let y=0;y<=s;y++)c.x=x/t,c.y=y/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new lr(new ol[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}class je extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Pe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Pe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aa extends je{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Pe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Pe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Pe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class Bd extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hd extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const $a={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Gd{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){const d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}}const Vd=new Gd;class zl{constructor(e){this.manager=e!==void 0?e:Vd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}zl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qi=new WeakMap;class Wd extends zl{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=$a.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=Qi.get(a);u===void 0&&(u=[],Qi.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=js("img");function l(){h(),t&&t(this);const u=Qi.get(this)||[];for(let f=0;f<u.length;f++){const d=u[f];d.onLoad&&d.onLoad(this)}Qi.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),$a.remove(`image:${e}`);const f=Qi.get(this)||[];for(let d=0;d<f.length;d++){const g=f[d];g.onError&&g.onError(u)}Qi.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),$a.add(`image:${e}`,o),r.manager.itemStart(e),o.src=e,o}}class Xd extends zl{constructor(e){super(e)}load(e,t,i,s){const r=new Ot,a=new Wd(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}}class tu extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Pe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class $d extends tu{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Pe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const qa=new at,Pc=new L,Lc=new L;class qd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=Fn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ll,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new bt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Pc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),qa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(qa,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(qa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class nu extends kh{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Yd extends qd{constructor(){super(new nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ic extends tu{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new Yd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Zd extends gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Dc(n,e,t,i){const s=Jd(i);switch(t){case Ah:return n*e;case bl:return n*e/s.components*s.byteLength;case wl:return n*e/s.components*s.byteLength;case Ch:return n*e*2/s.components*s.byteLength;case El:return n*e*2/s.components*s.byteLength;case Rh:return n*e*3/s.components*s.byteLength;case An:return n*e*4/s.components*s.byteLength;case Tl:return n*e*4/s.components*s.byteLength;case Kr:case jr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qr:case ea:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Do:case No:return Math.max(n,16)*Math.max(e,8)/4;case Io:case Uo:return Math.max(n,8)*Math.max(e,8)/2;case Fo:case zo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Vo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case qo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Jo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Ko:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qo:case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nl:case il:return Math.ceil(n/4)*Math.ceil(e/4)*8;case sl:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Jd(n){switch(n){case Fn:case bh:return{byteLength:1,components:1};case qs:case wh:case rr:return{byteLength:2,components:1};case yl:case Sl:return{byteLength:2,components:4};case Ri:case Ml:case Dn:return{byteLength:4,components:1};case Eh:case Th:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);function iu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Kd(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const _=u[d];n.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Qd=`#ifdef USE_ALPHAHASH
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
#endif`,ep=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,np=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sp=`#ifdef USE_AOMAP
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
#endif`,rp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ap=`#ifdef USE_BATCHING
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
#endif`,op=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,cp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,up=`#ifdef USE_IRIDESCENCE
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
#endif`,fp=`#ifdef USE_BUMPMAP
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
#endif`,dp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,xp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yp=`#define PI 3.141592653589793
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
} // validated`,Sp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bp=`vec3 transformedNormal = objectNormal;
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
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ep=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Tp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ap=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ip=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Fp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Op=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,kp=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Wp=`#ifdef USE_ENVMAP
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
#endif`,Xp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Yp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zp=`PhysicalMaterial material;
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
#endif`,Jp=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Qp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,t0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,n0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,s0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,r0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,o0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,c0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,h0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,u0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,f0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,x0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,M0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,S0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,b0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,w0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,E0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,T0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,A0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,C0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,P0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,L0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,I0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,D0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,F0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,k0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,H0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,G0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,j0=`uniform sampler2D t2D;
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,em=`#ifdef ENVMAP_TYPE_CUBE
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
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,im=`#include <common>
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
}`,sm=`#if DEPTH_PACKING == 3200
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
}`,rm=`#define DISTANCE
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
}`,am=`#define DISTANCE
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
}`,om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`uniform float scale;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 diffuse;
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
}`,dm=`#define LAMBERT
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
}`,pm=`#define LAMBERT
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
}`,mm=`#define MATCAP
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
}`,gm=`#define MATCAP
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
}`,_m=`#define NORMAL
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
}`,vm=`#define NORMAL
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
}`,xm=`#define PHONG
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
}`,Mm=`#define PHONG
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
}`,ym=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,bm=`#define TOON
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
}`,wm=`#define TOON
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
}`,Em=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Am=`#include <common>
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
}`,Rm=`uniform vec3 color;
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
}`,Cm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:jd,alphahash_pars_fragment:Qd,alphamap_fragment:ep,alphamap_pars_fragment:tp,alphatest_fragment:np,alphatest_pars_fragment:ip,aomap_fragment:sp,aomap_pars_fragment:rp,batching_pars_vertex:ap,batching_vertex:op,begin_vertex:lp,beginnormal_vertex:cp,bsdfs:hp,iridescence_fragment:up,bumpmap_pars_fragment:fp,clipping_planes_fragment:dp,clipping_planes_pars_fragment:pp,clipping_planes_pars_vertex:mp,clipping_planes_vertex:gp,color_fragment:_p,color_pars_fragment:vp,color_pars_vertex:xp,color_vertex:Mp,common:yp,cube_uv_reflection_fragment:Sp,defaultnormal_vertex:bp,displacementmap_pars_vertex:wp,displacementmap_vertex:Ep,emissivemap_fragment:Tp,emissivemap_pars_fragment:Ap,colorspace_fragment:Rp,colorspace_pars_fragment:Cp,envmap_fragment:Pp,envmap_common_pars_fragment:Lp,envmap_pars_fragment:Ip,envmap_pars_vertex:Dp,envmap_physical_pars_fragment:Wp,envmap_vertex:Up,fog_vertex:Np,fog_pars_vertex:Fp,fog_fragment:zp,fog_pars_fragment:Op,gradientmap_pars_fragment:kp,lightmap_pars_fragment:Bp,lights_lambert_fragment:Hp,lights_lambert_pars_fragment:Gp,lights_pars_begin:Vp,lights_toon_fragment:Xp,lights_toon_pars_fragment:$p,lights_phong_fragment:qp,lights_phong_pars_fragment:Yp,lights_physical_fragment:Zp,lights_physical_pars_fragment:Jp,lights_fragment_begin:Kp,lights_fragment_maps:jp,lights_fragment_end:Qp,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:t0,logdepthbuf_pars_vertex:n0,logdepthbuf_vertex:i0,map_fragment:s0,map_pars_fragment:r0,map_particle_fragment:a0,map_particle_pars_fragment:o0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:c0,morphinstance_vertex:h0,morphcolor_vertex:u0,morphnormal_vertex:f0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:_0,normal_pars_vertex:v0,normal_vertex:x0,normalmap_pars_fragment:M0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:S0,clearcoat_pars_fragment:b0,iridescence_pars_fragment:w0,opaque_fragment:E0,packing:T0,premultiplied_alpha_fragment:A0,project_vertex:R0,dithering_fragment:C0,dithering_pars_fragment:P0,roughnessmap_fragment:L0,roughnessmap_pars_fragment:I0,shadowmap_pars_fragment:D0,shadowmap_pars_vertex:U0,shadowmap_vertex:N0,shadowmask_pars_fragment:F0,skinbase_vertex:z0,skinning_pars_vertex:O0,skinning_vertex:k0,skinnormal_vertex:B0,specularmap_fragment:H0,specularmap_pars_fragment:G0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:X0,transmission_pars_fragment:$0,uv_pars_fragment:q0,uv_pars_vertex:Y0,uv_vertex:Z0,worldpos_vertex:J0,background_vert:K0,background_frag:j0,backgroundCube_vert:Q0,backgroundCube_frag:em,cube_vert:tm,cube_frag:nm,depth_vert:im,depth_frag:sm,distanceRGBA_vert:rm,distanceRGBA_frag:am,equirect_vert:om,equirect_frag:lm,linedashed_vert:cm,linedashed_frag:hm,meshbasic_vert:um,meshbasic_frag:fm,meshlambert_vert:dm,meshlambert_frag:pm,meshmatcap_vert:mm,meshmatcap_frag:gm,meshnormal_vert:_m,meshnormal_frag:vm,meshphong_vert:xm,meshphong_frag:Mm,meshphysical_vert:ym,meshphysical_frag:Sm,meshtoon_vert:bm,meshtoon_frag:wm,points_vert:Em,points_frag:Tm,shadow_vert:Am,shadow_frag:Rm,sprite_vert:Cm,sprite_frag:Pm},me={common:{diffuse:{value:new Pe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Pe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Pe(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},Ln={basic:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Wt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Pe(0)},specular:{value:new Pe(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Wt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Pe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Wt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Pe(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Wt([me.points,me.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Wt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Wt([me.common,me.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Wt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Wt([me.sprite,me.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Wt([me.common,me.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Wt([me.lights,me.fog,{color:{value:new Pe(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};Ln.physical={uniforms:Wt([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Pe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Pe(0)},specularColor:{value:new Pe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const zr={r:0,b:0,g:0},gi=new zn,Lm=new at;function Im(n,e,t,i,s,r,a){const o=new Pe(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function _(x){let y=!1;const T=g(x);T===null?p(o,l):T&&T.isColor&&(p(T,1),y=!0);const A=n.xr.getEnvironmentBlendMode();A==="additive"?i.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){const T=g(y);T&&(T.isCubeTexture||T.mapping===da)?(h===void 0&&(h=new Ze(new gt(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:gs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:qt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(y.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=T,h.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Lm.makeRotationFromEuler(gi)),h.material.toneMapped=it.getTransfer(T.colorSpace)!==ct,(u!==T||f!==T.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new Ze(new _t(2,2),new On({name:"BackgroundMaterial",uniforms:gs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=it.getTransfer(T.colorSpace)!==ct,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||f!==T.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=T,f=T.version,d=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,y){x.getRGB(zr,Oh(n)),i.buffers.color.setClear(zr.r,zr.g,zr.b,y,a)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:_,addToRenderList:m,dispose:b}}function Dm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(S,C,D,z,U){let k=!1;const O=u(z,D,C);r!==O&&(r=O,c(r.object)),k=d(S,z,D,U),k&&g(S,z,D,U),U!==null&&e.update(U,n.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,y(S,C,D,z),U!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function h(S){return n.deleteVertexArray(S)}function u(S,C,D){const z=D.wireframe===!0;let U=i[S.id];U===void 0&&(U={},i[S.id]=U);let k=U[C.id];k===void 0&&(k={},U[C.id]=k);let O=k[z];return O===void 0&&(O=f(l()),k[z]=O),O}function f(S){const C=[],D=[],z=[];for(let U=0;U<t;U++)C[U]=0,D[U]=0,z[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function d(S,C,D,z){const U=r.attributes,k=C.attributes;let O=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){const Y=U[N];let X=k[N];if(X===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(X=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(X=S.instanceColor)),Y===void 0||Y.attribute!==X||X&&Y.data!==X.data)return!0;O++}return r.attributesNum!==O||r.index!==z}function g(S,C,D,z){const U={},k=C.attributes;let O=0;const W=D.getAttributes();for(const N in W)if(W[N].location>=0){let Y=k[N];Y===void 0&&(N==="instanceMatrix"&&S.instanceMatrix&&(Y=S.instanceMatrix),N==="instanceColor"&&S.instanceColor&&(Y=S.instanceColor));const X={};X.attribute=Y,Y&&Y.data&&(X.data=Y.data),U[N]=X,O++}r.attributes=U,r.attributesNum=O,r.index=z}function _(){const S=r.newAttributes;for(let C=0,D=S.length;C<D;C++)S[C]=0}function m(S){p(S,0)}function p(S,C){const D=r.newAttributes,z=r.enabledAttributes,U=r.attributeDivisors;D[S]=1,z[S]===0&&(n.enableVertexAttribArray(S),z[S]=1),U[S]!==C&&(n.vertexAttribDivisor(S,C),U[S]=C)}function b(){const S=r.newAttributes,C=r.enabledAttributes;for(let D=0,z=C.length;D<z;D++)C[D]!==S[D]&&(n.disableVertexAttribArray(D),C[D]=0)}function x(S,C,D,z,U,k,O){O===!0?n.vertexAttribIPointer(S,C,D,U,k):n.vertexAttribPointer(S,C,D,z,U,k)}function y(S,C,D,z){_();const U=z.attributes,k=D.getAttributes(),O=C.defaultAttributeValues;for(const W in k){const N=k[W];if(N.location>=0){let V=U[W];if(V===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),V!==void 0){const Y=V.normalized,X=V.itemSize,F=e.get(V);if(F===void 0)continue;const Z=F.buffer,te=F.type,ue=F.bytesPerElement,$=te===n.INT||te===n.UNSIGNED_INT||V.gpuType===Ml;if(V.isInterleavedBufferAttribute){const j=V.data,se=j.stride,ae=V.offset;if(j.isInstancedInterleavedBuffer){for(let he=0;he<N.locationSize;he++)p(N.location+he,j.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let he=0;he<N.locationSize;he++)m(N.location+he);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let he=0;he<N.locationSize;he++)x(N.location+he,X/N.locationSize,te,Y,se*ue,(ae+X/N.locationSize*he)*ue,$)}else{if(V.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)p(N.location+j,V.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let j=0;j<N.locationSize;j++)m(N.location+j);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let j=0;j<N.locationSize;j++)x(N.location+j,X/N.locationSize,te,Y,X*ue,X/N.locationSize*j*ue,$)}}else if(O!==void 0){const Y=O[W];if(Y!==void 0)switch(Y.length){case 2:n.vertexAttrib2fv(N.location,Y);break;case 3:n.vertexAttrib3fv(N.location,Y);break;case 4:n.vertexAttrib4fv(N.location,Y);break;default:n.vertexAttrib1fv(N.location,Y)}}}}b()}function T(){v();for(const S in i){const C=i[S];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete i[S]}}function A(S){if(i[S.id]===void 0)return;const C=i[S.id];for(const D in C){const z=C[D];for(const U in z)h(z[U].object),delete z[U];delete C[D]}delete i[S.id]}function w(S){for(const C in i){const D=i[C];if(D[S.id]===void 0)continue;const z=D[S.id];for(const U in z)h(z[U].object),delete z[U];delete D[S.id]}}function v(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:v,resetDefaultState:M,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:b}}function Um(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];t.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=e.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*f[_];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Nm(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==An&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const v=w===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Fn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Dn&&!v)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function Fm(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new Si,o=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:i,x=b*4;let y=p.clippingState||null;l.value=y,y=h(g,f,x,d);for(let T=0;T!==x;++T)y[T]=t[T];p.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=d+_*4,b=f.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,y=d;x!==_;++x,y+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function zm(n){let e=new WeakMap;function t(a,o){return o===Co?a.mapping=ds:o===Po&&(a.mapping=ps),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Co||o===Po)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new nd(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}const rs=4,Uc=[.125,.215,.35,.446,.526,.582],Ei=20,Ya=new nu,Nc=new Pe;let Za=null,Ja=0,Ka=0,ja=!1;const bi=(1+Math.sqrt(5))/2,es=1/bi,Fc=[new L(-bi,es,0),new L(bi,es,0),new L(-es,0,bi),new L(es,0,bi),new L(0,bi,-es),new L(0,bi,es),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Om=new L;class hl{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=Om}=r;Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,s,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Za,Ja,Ka),this._renderer.xr.enabled=ja,e.scissorTest=!1,Or(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ds||e.mapping===ps?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Za=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),ja=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:rr,format:An,colorSpace:ms,depthBuffer:!1},s=zc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zc(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=km(r)),this._blurMaterial=Bm(r,e,t)}return s}_compileMaterial(e){const t=new Ze(this._lodPlanes[0],e);this._renderer.compile(t,Ya)}_sceneToCubeUV(e,t,i,s,r){const l=new gn(90,1,t,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(Nc),u.toneMapping=oi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));const _=new jt({name:"PMREM.Background",side:qt,depthWrite:!1,depthTest:!1}),m=new Ze(new gt,_);let p=!1;const b=e.background;b?b.isColor&&(_.color.copy(b),e.background=null,p=!0):(_.color.copy(Nc),p=!0);for(let x=0;x<6;x++){const y=x%3;y===0?(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[x],r.y,r.z)):y===1?(l.up.set(0,0,c[x]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[x],r.z)):(l.up.set(0,c[x],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[x]));const T=this._cubeSize;Or(s,y*T,x>2?T:0,T,T),u.setRenderTarget(s),p&&u.render(m,l),u.render(e,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=f,e.background=b}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===ds||e.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Oc());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;Or(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ya)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Fc[(s-r-1)%Fc.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ze(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ei-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const p=[];let b=0;for(let w=0;w<Ei;++w){const v=w/_,M=Math.exp(-v*v/2);p.push(M),w===0?b+=M:w<m&&(b+=2*M)}for(let w=0;w<p.length;w++)p[w]=p[w]/b;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=g,f.mipInt.value=x-i;const y=this._sizeLods[s],T=3*y*(s>x-rs?s-x+rs:0),A=4*(this._cubeSize-y);Or(t,T,A,3*y,2*y),l.setRenderTarget(t),l.render(u,Ya)}}function km(n){const e=[],t=[],i=[];let s=n;const r=n-rs+1+Uc.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-rs?l=Uc[a-n+rs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,_=3,m=2,p=1,b=new Float32Array(_*g*d),x=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let A=0;A<d;A++){const w=A%3*2/3-1,v=A>2?0:-1,M=[w,v,0,w+2/3,v,0,w+2/3,v+1,0,w,v,0,w+2/3,v+1,0,w,v+1,0];b.set(M,_*g*A),x.set(f,m*g*A);const S=[A,A,A,A,A,A];y.set(S,p*g*A)}const T=new Rt;T.setAttribute("position",new hn(b,_)),T.setAttribute("uv",new hn(x,m)),T.setAttribute("faceIndex",new hn(y,p)),e.push(T),s>rs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function zc(n,e,t){const i=new Ci(n,e,t);return i.texture.mapping=da,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Or(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Bm(n,e,t){const i=new Float32Array(Ei),s=new L(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Oc(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:ai,depthTest:!1,depthWrite:!1})}function kc(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Hm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Co||l===Po,h=l===ds||l===ps;if(c||h){let u=e.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new hl(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new hl(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Gm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Qs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Vm(n,e,t,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&e.remove(f.index);for(const g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function l(u){const f=u.attributes;for(const d in f)e.update(f[d],n.ARRAY_BUFFER)}function c(u){const f=[],d=u.index,g=u.attributes.position;let _=0;if(d!==null){const b=d.array;_=d.version;for(let x=0,y=b.length;x<y;x+=3){const T=b[x+0],A=b[x+1],w=b[x+2];f.push(T,A,A,w,w,T)}}else if(g!==void 0){const b=g.array;_=g.version;for(let x=0,y=b.length/3-1;x<y;x+=3){const T=x+0,A=x+1,w=x+2;f.push(T,A,A,w,w,T)}}else return;const m=new(Ih(f)?zh:Fh)(f,1);m.version=_;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Wm(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),t.update(d,i,g))}function h(f,d,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];t.update(m,i,1)}function u(f,d,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,_,0,g);let p=0;for(let b=0;b<g;b++)p+=d[b]*_[b];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Xm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function $m(n,e,t){const i=new WeakMap,s=new bt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let S=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",S)};var d=S;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let T=o.attributes.position.count*y,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const w=new Float32Array(T*A*4*u),v=new Dh(w,T,A,u);v.type=Dn,v.needsUpdate=!0;const M=y*4;for(let C=0;C<u;C++){const D=p[C],z=b[C],U=x[C],k=T*A*4*C;for(let O=0;O<D.count;O++){const W=O*M;g===!0&&(s.fromBufferAttribute(D,O),w[k+W+0]=s.x,w[k+W+1]=s.y,w[k+W+2]=s.z,w[k+W+3]=0),_===!0&&(s.fromBufferAttribute(z,O),w[k+W+4]=s.x,w[k+W+5]=s.y,w[k+W+6]=s.z,w[k+W+7]=0),m===!0&&(s.fromBufferAttribute(U,O),w[k+W+8]=s.x,w[k+W+9]=s.y,w[k+W+10]=s.z,w[k+W+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:v,size:new ge(T,A)},i.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function qm(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}const su=new Ot,Bc=new Wh(1,1),ru=new Dh,au=new Of,ou=new Bh,Hc=[],Gc=[],Vc=new Float32Array(16),Wc=new Float32Array(9),Xc=new Float32Array(4);function Ss(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Hc[s];if(r===void 0&&(r=new Float32Array(s),Hc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Lt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function It(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ma(n,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Ym(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2fv(this.addr,e),It(t,e)}}function Jm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;n.uniform3fv(this.addr,e),It(t,e)}}function Km(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4fv(this.addr,e),It(t,e)}}function jm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Xc.set(i),n.uniformMatrix2fv(this.addr,!1,Xc),It(t,i)}}function Qm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Wc.set(i),n.uniformMatrix3fv(this.addr,!1,Wc),It(t,i)}}function eg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Lt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),It(t,e)}else{if(Lt(t,i))return;Vc.set(i),n.uniformMatrix4fv(this.addr,!1,Vc),It(t,i)}}function tg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function ng(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2iv(this.addr,e),It(t,e)}}function ig(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3iv(this.addr,e),It(t,e)}}function sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4iv(this.addr,e),It(t,e)}}function rg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;n.uniform2uiv(this.addr,e),It(t,e)}}function og(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;n.uniform3uiv(this.addr,e),It(t,e)}}function lg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;n.uniform4uiv(this.addr,e),It(t,e)}}function cg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Bc.compareFunction=Lh,r=Bc):r=su,t.setTexture2D(e||r,s)}function hg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||au,s)}function ug(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||ou,s)}function fg(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||ru,s)}function dg(n){switch(n){case 5126:return Ym;case 35664:return Zm;case 35665:return Jm;case 35666:return Km;case 35674:return jm;case 35675:return Qm;case 35676:return eg;case 5124:case 35670:return tg;case 35667:case 35671:return ng;case 35668:case 35672:return ig;case 35669:case 35673:return sg;case 5125:return rg;case 36294:return ag;case 36295:return og;case 36296:return lg;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return hg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return fg}}function pg(n,e){n.uniform1fv(this.addr,e)}function mg(n,e){const t=Ss(e,this.size,2);n.uniform2fv(this.addr,t)}function gg(n,e){const t=Ss(e,this.size,3);n.uniform3fv(this.addr,t)}function _g(n,e){const t=Ss(e,this.size,4);n.uniform4fv(this.addr,t)}function vg(n,e){const t=Ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function xg(n,e){const t=Ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Mg(n,e){const t=Ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function yg(n,e){n.uniform1iv(this.addr,e)}function Sg(n,e){n.uniform2iv(this.addr,e)}function bg(n,e){n.uniform3iv(this.addr,e)}function wg(n,e){n.uniform4iv(this.addr,e)}function Eg(n,e){n.uniform1uiv(this.addr,e)}function Tg(n,e){n.uniform2uiv(this.addr,e)}function Ag(n,e){n.uniform3uiv(this.addr,e)}function Rg(n,e){n.uniform4uiv(this.addr,e)}function Cg(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||su,r[a])}function Pg(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||au,r[a])}function Lg(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||ou,r[a])}function Ig(n,e,t){const i=this.cache,s=e.length,r=ma(t,s);Lt(i,r)||(n.uniform1iv(this.addr,r),It(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||ru,r[a])}function Dg(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return _g;case 35674:return vg;case 35675:return xg;case 35676:return Mg;case 5124:case 35670:return yg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Tg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Ig}}class Ug{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dg(t.type)}}class Ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dg(t.type)}}class Fg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Qa=/(\w+)(\])?(\[|\.)?/g;function $c(n,e){n.seq.push(e),n.map[e.id]=e}function zg(n,e,t){const i=n.name,s=i.length;for(Qa.lastIndex=0;;){const r=Qa.exec(i),a=Qa.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$c(t,c===void 0?new Ug(o,n,e):new Ng(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Fg(o),$c(t,u)),t=u}}}class ta{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);zg(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function qc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Og=37297;let kg=0;function Bg(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Yc=new Xe;function Hg(n){it._getMatrix(Yc,it.workingColorSpace,n);const e=`mat3( ${Yc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case ia:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Zc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Bg(n.getShaderSource(e),o)}else return r}function Gg(n,e){const t=Hg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Vg(n,e){let t;switch(e){case Ku:t="Linear";break;case ju:t="Reinhard";break;case Qu:t="Cineon";break;case yh:t="ACESFilmic";break;case tf:t="AgX";break;case nf:t="Neutral";break;case ef:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const kr=new L;function Wg(){it.getLuminanceCoefficients(kr);const n=kr.x.toFixed(4),e=kr.y.toFixed(4),t=kr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Os).join(`
`)}function $g(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Os(n){return n!==""}function Jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Yg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ul(n){return n.replace(Yg,Jg)}const Zg=new Map;function Jg(n,e){let t=qe[e];if(t===void 0){const i=Zg.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ul(t)}const Kg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jc(n){return n.replace(Kg,jg)}function jg(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Qg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===xh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function e_(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ds:case ps:e="ENVMAP_TYPE_CUBE";break;case da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function t_(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ps&&(e="ENVMAP_MODE_REFRACTION"),e}function n_(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Mh:e="ENVMAP_BLENDING_MULTIPLY";break;case Zu:e="ENVMAP_BLENDING_MIX";break;case Ju:e="ENVMAP_BLENDING_ADD";break}return e}function i_(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function s_(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Qg(t),c=e_(t),h=t_(t),u=n_(t),f=i_(t),d=Xg(t),g=$g(r),_=s.createProgram();let m,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Os).join(`
`),p.length>0&&(p+=`
`)):(m=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Os).join(`
`),p=[Qc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?qe.tonemapping_pars_fragment:"",t.toneMapping!==oi?Vg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,Gg("linearToOutputTexel",t.outputColorSpace),Wg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Os).join(`
`)),a=ul(a),a=Jc(a,t),a=Kc(a,t),o=ul(o),o=Jc(o,t),o=Kc(o,t),a=jc(a),o=jc(o),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===tc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===tc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=b+m+a,y=b+p+o,T=qc(s,s.VERTEX_SHADER,x),A=qc(s,s.FRAGMENT_SHADER,y);s.attachShader(_,T),s.attachShader(_,A),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function w(C){if(n.debug.checkShaderErrors){const D=s.getProgramInfoLog(_)||"",z=s.getShaderInfoLog(T)||"",U=s.getShaderInfoLog(A)||"",k=D.trim(),O=z.trim(),W=U.trim();let N=!0,V=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,_,T,A);else{const Y=Zc(s,T,"vertex"),X=Zc(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+Y+`
`+X)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(O===""||W==="")&&(V=!1);V&&(C.diagnostics={runnable:N,programLog:k,vertexShader:{log:O,prefix:m},fragmentShader:{log:W,prefix:p}})}s.deleteShader(T),s.deleteShader(A),v=new ta(s,_),M=qg(s,_)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(_,Og)),S},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=T,this.fragmentShader=A,this}let r_=0;class a_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new o_(e),t.set(e,i)),i}}class o_{constructor(e){this.id=r_++,this.code=e,this.usedTimes=0}}function l_(n,e,t,i,s,r,a){const o=new Uh,l=new a_,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,C,D,z){const U=D.fog,k=z.geometry,O=M.isMeshStandardMaterial?D.environment:null,W=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),N=W&&W.mapping===da?W.image.height:null,V=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const Y=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,X=Y!==void 0?Y.length:0;let F=0;k.morphAttributes.position!==void 0&&(F=1),k.morphAttributes.normal!==void 0&&(F=2),k.morphAttributes.color!==void 0&&(F=3);let Z,te,ue,$;if(V){const st=Ln[V];Z=st.vertexShader,te=st.fragmentShader}else Z=M.vertexShader,te=M.fragmentShader,l.update(M),ue=l.getVertexShaderID(M),$=l.getFragmentShaderID(M);const j=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ae=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,Ae=!!M.map,ot=!!M.matcap,I=!!W,et=!!M.aoMap,ze=!!M.lightMap,Le=!!M.bumpMap,_e=!!M.normalMap,ut=!!M.displacementMap,we=!!M.emissiveMap,$e=!!M.metalnessMap,Ut=!!M.roughnessMap,wt=M.anisotropy>0,P=M.clearcoat>0,E=M.dispersion>0,q=M.iridescence>0,ee=M.sheen>0,ie=M.transmission>0,Q=wt&&!!M.anisotropyMap,Ne=P&&!!M.clearcoatMap,fe=P&&!!M.clearcoatNormalMap,Ie=P&&!!M.clearcoatRoughnessMap,De=q&&!!M.iridescenceMap,le=q&&!!M.iridescenceThicknessMap,Me=ee&&!!M.sheenColorMap,He=ee&&!!M.sheenRoughnessMap,Ue=!!M.specularMap,ve=!!M.specularColorMap,We=!!M.specularIntensityMap,B=ie&&!!M.transmissionMap,ce=ie&&!!M.thicknessMap,de=!!M.gradientMap,Ee=!!M.alphaMap,re=M.alphaTest>0,ne=!!M.alphaHash,Re=!!M.extensions;let Ve=oi;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const ft={shaderID:V,shaderType:M.type,shaderName:M.name,vertexShader:Z,fragmentShader:te,defines:M.defines,customVertexShaderID:ue,customFragmentShaderID:$,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:ae,instancingColor:ae&&z.instanceColor!==null,instancingMorph:ae&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:j===null?n.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ms,alphaToCoverage:!!M.alphaToCoverage,map:Ae,matcap:ot,envMap:I,envMapMode:I&&W.mapping,envMapCubeUVHeight:N,aoMap:et,lightMap:ze,bumpMap:Le,normalMap:_e,displacementMap:f&&ut,emissiveMap:we,normalMapObjectSpace:_e&&M.normalMapType===of,normalMapTangentSpace:_e&&M.normalMapType===Ph,metalnessMap:$e,roughnessMap:Ut,anisotropy:wt,anisotropyMap:Q,clearcoat:P,clearcoatMap:Ne,clearcoatNormalMap:fe,clearcoatRoughnessMap:Ie,dispersion:E,iridescence:q,iridescenceMap:De,iridescenceThicknessMap:le,sheen:ee,sheenColorMap:Me,sheenRoughnessMap:He,specularMap:Ue,specularColorMap:ve,specularIntensityMap:We,transmission:ie,transmissionMap:B,thicknessMap:ce,gradientMap:de,opaque:M.transparent===!1&&M.blending===as&&M.alphaToCoverage===!1,alphaMap:Ee,alphaTest:re,alphaHash:ne,combine:M.combine,mapUv:Ae&&_(M.map.channel),aoMapUv:et&&_(M.aoMap.channel),lightMapUv:ze&&_(M.lightMap.channel),bumpMapUv:Le&&_(M.bumpMap.channel),normalMapUv:_e&&_(M.normalMap.channel),displacementMapUv:ut&&_(M.displacementMap.channel),emissiveMapUv:we&&_(M.emissiveMap.channel),metalnessMapUv:$e&&_(M.metalnessMap.channel),roughnessMapUv:Ut&&_(M.roughnessMap.channel),anisotropyMapUv:Q&&_(M.anisotropyMap.channel),clearcoatMapUv:Ne&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:fe&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:le&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:He&&_(M.sheenRoughnessMap.channel),specularMapUv:Ue&&_(M.specularMap.channel),specularColorMapUv:ve&&_(M.specularColorMap.channel),specularIntensityMapUv:We&&_(M.specularIntensityMap.channel),transmissionMapUv:B&&_(M.transmissionMap.channel),thicknessMapUv:ce&&_(M.thicknessMap.channel),alphaMapUv:Ee&&_(M.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||wt),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!k.attributes.uv&&(Ae||Ee),fog:!!U,useFog:M.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:z.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:X,morphTextureStride:F,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Ae&&M.map.isVideoTexture===!0&&it.getTransfer(M.map.colorSpace)===ct,decodeVideoTextureEmissive:we&&M.emissiveMap.isVideoTexture===!0&&it.getTransfer(M.emissiveMap.colorSpace)===ct,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===St,flipSided:M.side===qt,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Re&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Re&&M.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function p(M){const S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(const C in M.defines)S.push(C),S.push(M.defines[C]);return M.isRawShaderMaterial===!1&&(b(S,M),x(S,M),S.push(n.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function x(M,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),M.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const S=g[M.type];let C;if(S){const D=Ln[S];C=jf.clone(D.uniforms)}else C=M.uniforms;return C}function T(M,S){let C;for(let D=0,z=h.length;D<z;D++){const U=h[D];if(U.cacheKey===S){C=U,++C.usedTimes;break}}return C===void 0&&(C=new s_(n,S,M,r),h.push(C)),C}function A(M){if(--M.usedTimes===0){const S=h.indexOf(M);h[S]=h[h.length-1],h.pop(),M.destroy()}}function w(M){l.remove(M)}function v(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:w,programs:h,dispose:v}}function c_(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function h_(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function eh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function th(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,g,_,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),e++,p}function o(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function l(u,f,d,g,_,m){const p=a(u,f,d,g,_,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,f){t.length>1&&t.sort(u||h_),i.length>1&&i.sort(f||eh),s.length>1&&s.sort(f||eh)}function h(){for(let u=e,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function u_(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new th,n.set(i,[a])):s>=r.length?(a=new th,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function f_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Pe};break;case"SpotLight":t={position:new L,direction:new L,color:new Pe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Pe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Pe,groundColor:new Pe};break;case"RectAreaLight":t={color:new Pe,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function d_(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let p_=0;function m_(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function g_(n){const e=new f_,t=d_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const s=new L,r=new at,a=new at;function o(c){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,g=0,_=0,m=0,p=0,b=0,x=0,y=0,T=0,A=0,w=0;c.sort(m_);for(let M=0,S=c.length;M<S;M++){const C=c[M],D=C.color,z=C.intensity,U=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=D.r*z,u+=D.g*z,f+=D.b*z;else if(C.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(C.sh.coefficients[O],z);w++}else if(C.isDirectionalLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const W=C.shadow,N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.directionalShadow[d]=N,i.directionalShadowMap[d]=k,i.directionalShadowMatrix[d]=C.shadow.matrix,b++}i.directional[d]=O,d++}else if(C.isSpotLight){const O=e.get(C);O.position.setFromMatrixPosition(C.matrixWorld),O.color.copy(D).multiplyScalar(z),O.distance=U,O.coneCos=Math.cos(C.angle),O.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),O.decay=C.decay,i.spot[_]=O;const W=C.shadow;if(C.map&&(i.spotLightMap[T]=C.map,T++,W.updateMatrices(C),C.castShadow&&A++),i.spotLightMatrix[_]=W.matrix,C.castShadow){const N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,i.spotShadow[_]=N,i.spotShadowMap[_]=k,y++}_++}else if(C.isRectAreaLight){const O=e.get(C);O.color.copy(D).multiplyScalar(z),O.halfWidth.set(C.width*.5,0,0),O.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=O,m++}else if(C.isPointLight){const O=e.get(C);if(O.color.copy(C.color).multiplyScalar(C.intensity),O.distance=C.distance,O.decay=C.decay,C.castShadow){const W=C.shadow,N=t.get(C);N.shadowIntensity=W.intensity,N.shadowBias=W.bias,N.shadowNormalBias=W.normalBias,N.shadowRadius=W.radius,N.shadowMapSize=W.mapSize,N.shadowCameraNear=W.camera.near,N.shadowCameraFar=W.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=k,i.pointShadowMatrix[g]=C.shadow.matrix,x++}i.point[g]=O,g++}else if(C.isHemisphereLight){const O=e.get(C);O.skyColor.copy(C.color).multiplyScalar(z),O.groundColor.copy(C.groundColor).multiplyScalar(z),i.hemi[p]=O,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=me.LTC_FLOAT_1,i.rectAreaLTC2=me.LTC_FLOAT_2):(i.rectAreaLTC1=me.LTC_HALF_1,i.rectAreaLTC2=me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const v=i.hash;(v.directionalLength!==d||v.pointLength!==g||v.spotLength!==_||v.rectAreaLength!==m||v.hemiLength!==p||v.numDirectionalShadows!==b||v.numPointShadows!==x||v.numSpotShadows!==y||v.numSpotMaps!==T||v.numLightProbes!==w)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+T-A,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=w,v.directionalLength=d,v.pointLength=g,v.spotLength=_,v.rectAreaLength=m,v.hemiLength=p,v.numDirectionalShadows=b,v.numPointShadows=x,v.numSpotShadows=y,v.numSpotMaps=T,v.numLightProbes=w,i.version=p_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const x=c[p];if(x.isDirectionalLight){const y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(x.isSpotLight){const y=i.spot[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(x.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(x.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(x.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function nh(n){const e=new g_(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function __(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new nh(n),e.set(s,[o])):r>=a.length?(o=new nh(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,x_=`uniform sampler2D shadow_pass;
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
}`;function M_(n,e,t){let i=new Ll;const s=new ge,r=new ge,a=new bt,o=new Bd({depthPacking:af}),l=new Hd,c={},h=t.maxTextureSize,u={[Jn]:qt,[qt]:Jn,[St]:St},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:v_,fragmentShader:x_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new Rt;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ze(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vh;let p=this.type;this.render=function(A,w,v){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const M=n.getRenderTarget(),S=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),D=n.state;D.setBlending(ai),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const z=p!==qn&&this.type===qn,U=p===qn&&this.type!==qn;for(let k=0,O=A.length;k<O;k++){const W=A[k],N=W.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",W,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const V=N.getFrameExtents();if(s.multiply(V),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,N.mapSize.y=r.y)),N.map===null||z===!0||U===!0){const X=this.type!==qn?{minFilter:cn,magFilter:cn}:{};N.map!==null&&N.map.dispose(),N.map=new Ci(s.x,s.y,X),N.map.texture.name=W.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const Y=N.getViewportCount();for(let X=0;X<Y;X++){const F=N.getViewport(X);a.set(r.x*F.x,r.y*F.y,r.x*F.z,r.y*F.w),D.viewport(a),N.updateMatrices(W,X),i=N.getFrustum(),y(w,v,N.camera,W,this.type)}N.isPointLightShadow!==!0&&this.type===qn&&b(N,v),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(M,S,C)};function b(A,w){const v=e.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(w,null,v,f,_,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(w,null,v,d,_,null)}function x(A,w,v,M){let S=null;const C=v.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)S=C;else if(S=v.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const D=S.uuid,z=w.uuid;let U=c[D];U===void 0&&(U={},c[D]=U);let k=U[z];k===void 0&&(k=S.clone(),U[z]=k,w.addEventListener("dispose",T)),S=k}if(S.visible=w.visible,S.wireframe=w.wireframe,M===qn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:u[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,v.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=n.properties.get(S);D.light=v}return S}function y(A,w,v,M,S){if(A.visible===!1)return;if(A.layers.test(w.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===qn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,A.matrixWorld);const z=e.update(A),U=A.material;if(Array.isArray(U)){const k=z.groups;for(let O=0,W=k.length;O<W;O++){const N=k[O],V=U[N.materialIndex];if(V&&V.visible){const Y=x(A,V,M,S);A.onBeforeShadow(n,A,w,v,z,Y,N),n.renderBufferDirect(v,null,z,Y,A,N),A.onAfterShadow(n,A,w,v,z,Y,N)}}}else if(U.visible){const k=x(A,U,M,S);A.onBeforeShadow(n,A,w,v,z,k,null),n.renderBufferDirect(v,null,z,k,A,null),A.onAfterShadow(n,A,w,v,z,k,null)}}const D=A.children;for(let z=0,U=D.length;z<U;z++)y(D[z],w,v,M,S)}function T(A){A.target.removeEventListener("dispose",T);for(const v in c){const M=c[v],S=A.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}const y_={[So]:bo,[wo]:Ao,[Eo]:Ro,[fs]:To,[bo]:So,[Ao]:wo,[Ro]:Eo,[To]:fs};function S_(n,e){function t(){let B=!1;const ce=new bt;let de=null;const Ee=new bt(0,0,0,0);return{setMask:function(re){de!==re&&!B&&(n.colorMask(re,re,re,re),de=re)},setLocked:function(re){B=re},setClear:function(re,ne,Re,Ve,ft){ft===!0&&(re*=Ve,ne*=Ve,Re*=Ve),ce.set(re,ne,Re,Ve),Ee.equals(ce)===!1&&(n.clearColor(re,ne,Re,Ve),Ee.copy(ce))},reset:function(){B=!1,de=null,Ee.set(-1,0,0,0)}}}function i(){let B=!1,ce=!1,de=null,Ee=null,re=null;return{setReversed:function(ne){if(ce!==ne){const Re=e.get("EXT_clip_control");ne?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ce=ne;const Ve=re;re=null,this.setClear(Ve)}},getReversed:function(){return ce},setTest:function(ne){ne?j(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(ne){de!==ne&&!B&&(n.depthMask(ne),de=ne)},setFunc:function(ne){if(ce&&(ne=y_[ne]),Ee!==ne){switch(ne){case So:n.depthFunc(n.NEVER);break;case bo:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case fs:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Ao:n.depthFunc(n.GREATER);break;case Ro:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=ne}},setLocked:function(ne){B=ne},setClear:function(ne){re!==ne&&(ce&&(ne=1-ne),n.clearDepth(ne),re=ne)},reset:function(){B=!1,de=null,Ee=null,re=null,ce=!1}}}function s(){let B=!1,ce=null,de=null,Ee=null,re=null,ne=null,Re=null,Ve=null,ft=null;return{setTest:function(st){B||(st?j(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(st){ce!==st&&!B&&(n.stencilMask(st),ce=st)},setFunc:function(st,Hn,Cn){(de!==st||Ee!==Hn||re!==Cn)&&(n.stencilFunc(st,Hn,Cn),de=st,Ee=Hn,re=Cn)},setOp:function(st,Hn,Cn){(ne!==st||Re!==Hn||Ve!==Cn)&&(n.stencilOp(st,Hn,Cn),ne=st,Re=Hn,Ve=Cn)},setLocked:function(st){B=st},setClear:function(st){ft!==st&&(n.clearStencil(st),ft=st)},reset:function(){B=!1,ce=null,de=null,Ee=null,re=null,ne=null,Re=null,Ve=null,ft=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,x=null,y=null,T=null,A=null,w=new Pe(0,0,0),v=0,M=!1,S=null,C=null,D=null,z=null,U=null;const k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,W=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(N)[1]),O=W>=1):N.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),O=W>=2);let V=null,Y={};const X=n.getParameter(n.SCISSOR_BOX),F=n.getParameter(n.VIEWPORT),Z=new bt().fromArray(X),te=new bt().fromArray(F);function ue(B,ce,de,Ee){const re=new Uint8Array(4),ne=n.createTexture();n.bindTexture(B,ne),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Re=0;Re<de;Re++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(ce,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,re):n.texImage2D(ce+Re,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,re);return ne}const $={};$[n.TEXTURE_2D]=ue(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ue(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ue(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ue(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(n.DEPTH_TEST),a.setFunc(fs),Le(!1),_e(Kl),j(n.CULL_FACE),et(ai);function j(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function se(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function ae(B,ce){return u[B]!==ce?(n.bindFramebuffer(B,ce),u[B]=ce,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ce),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ce),!0):!1}function he(B,ce){let de=d,Ee=!1;if(B){de=f.get(ce),de===void 0&&(de=[],f.set(ce,de));const re=B.textures;if(de.length!==re.length||de[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Re=re.length;ne<Re;ne++)de[ne]=n.COLOR_ATTACHMENT0+ne;de.length=re.length,Ee=!0}}else de[0]!==n.BACK&&(de[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(de)}function Ae(B){return g!==B?(n.useProgram(B),g=B,!0):!1}const ot={[wi]:n.FUNC_ADD,[Iu]:n.FUNC_SUBTRACT,[Du]:n.FUNC_REVERSE_SUBTRACT};ot[Uu]=n.MIN,ot[Nu]=n.MAX;const I={[Fu]:n.ZERO,[zu]:n.ONE,[Ou]:n.SRC_COLOR,[Mo]:n.SRC_ALPHA,[Wu]:n.SRC_ALPHA_SATURATE,[Gu]:n.DST_COLOR,[Bu]:n.DST_ALPHA,[ku]:n.ONE_MINUS_SRC_COLOR,[yo]:n.ONE_MINUS_SRC_ALPHA,[Vu]:n.ONE_MINUS_DST_COLOR,[Hu]:n.ONE_MINUS_DST_ALPHA,[Xu]:n.CONSTANT_COLOR,[$u]:n.ONE_MINUS_CONSTANT_COLOR,[qu]:n.CONSTANT_ALPHA,[Yu]:n.ONE_MINUS_CONSTANT_ALPHA};function et(B,ce,de,Ee,re,ne,Re,Ve,ft,st){if(B===ai){_===!0&&(se(n.BLEND),_=!1);return}if(_===!1&&(j(n.BLEND),_=!0),B!==Lu){if(B!==m||st!==M){if((p!==wi||y!==wi)&&(n.blendEquation(n.FUNC_ADD),p=wi,y=wi),st)switch(B){case as:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFunc(n.ONE,n.ONE);break;case jl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ql:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case as:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case xo:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case jl:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ql:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}b=null,x=null,T=null,A=null,w.set(0,0,0),v=0,m=B,M=st}return}re=re||ce,ne=ne||de,Re=Re||Ee,(ce!==p||re!==y)&&(n.blendEquationSeparate(ot[ce],ot[re]),p=ce,y=re),(de!==b||Ee!==x||ne!==T||Re!==A)&&(n.blendFuncSeparate(I[de],I[Ee],I[ne],I[Re]),b=de,x=Ee,T=ne,A=Re),(Ve.equals(w)===!1||ft!==v)&&(n.blendColor(Ve.r,Ve.g,Ve.b,ft),w.copy(Ve),v=ft),m=B,M=!1}function ze(B,ce){B.side===St?se(n.CULL_FACE):j(n.CULL_FACE);let de=B.side===qt;ce&&(de=!de),Le(de),B.blending===as&&B.transparent===!1?et(ai):et(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Ee=B.stencilWrite;o.setTest(Ee),Ee&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?j(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Le(B){S!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),S=B)}function _e(B){B!==Cu?(j(n.CULL_FACE),B!==C&&(B===Kl?n.cullFace(n.BACK):B===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),C=B}function ut(B){B!==D&&(O&&n.lineWidth(B),D=B)}function we(B,ce,de){B?(j(n.POLYGON_OFFSET_FILL),(z!==ce||U!==de)&&(n.polygonOffset(ce,de),z=ce,U=de)):se(n.POLYGON_OFFSET_FILL)}function $e(B){B?j(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function Ut(B){B===void 0&&(B=n.TEXTURE0+k-1),V!==B&&(n.activeTexture(B),V=B)}function wt(B,ce,de){de===void 0&&(V===null?de=n.TEXTURE0+k-1:de=V);let Ee=Y[de];Ee===void 0&&(Ee={type:void 0,texture:void 0},Y[de]=Ee),(Ee.type!==B||Ee.texture!==ce)&&(V!==de&&(n.activeTexture(de),V=de),n.bindTexture(B,ce||$[B]),Ee.type=B,Ee.texture=ce)}function P(){const B=Y[V];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ee(){try{n.texSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ie(){try{n.texSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Q(){try{n.compressedTexSubImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ne(){try{n.compressedTexSubImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function fe(){try{n.texStorage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ie(){try{n.texStorage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function De(){try{n.texImage2D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{n.texImage3D(...arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Me(B){Z.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function He(B){te.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),te.copy(B))}function Ue(B,ce){let de=c.get(ce);de===void 0&&(de=new WeakMap,c.set(ce,de));let Ee=de.get(B);Ee===void 0&&(Ee=n.getUniformBlockIndex(ce,B.name),de.set(B,Ee))}function ve(B,ce){const Ee=c.get(ce).get(B);l.get(ce)!==Ee&&(n.uniformBlockBinding(ce,Ee,B.__bindingPointIndex),l.set(ce,Ee))}function We(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,Y={},u={},f=new WeakMap,d=[],g=null,_=!1,m=null,p=null,b=null,x=null,y=null,T=null,A=null,w=new Pe(0,0,0),v=0,M=!1,S=null,C=null,D=null,z=null,U=null,Z.set(0,0,n.canvas.width,n.canvas.height),te.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:se,bindFramebuffer:ae,drawBuffers:he,useProgram:Ae,setBlending:et,setMaterial:ze,setFlipSided:Le,setCullFace:_e,setLineWidth:ut,setPolygonOffset:we,setScissorTest:$e,activeTexture:Ut,bindTexture:wt,unbindTexture:P,compressedTexImage2D:E,compressedTexImage3D:q,texImage2D:De,texImage3D:le,updateUBOMapping:Ue,uniformBlockBinding:ve,texStorage2D:fe,texStorage3D:Ie,texSubImage2D:ee,texSubImage3D:ie,compressedTexSubImage2D:Q,compressedTexSubImage3D:Ne,scissor:Me,viewport:He,reset:We}}function b_(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ge,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,E){return d?new OffscreenCanvas(P,E):js("canvas")}function _(P,E,q){let ee=1;const ie=wt(P);if((ie.width>q||ie.height>q)&&(ee=q/Math.max(ie.width,ie.height)),ee<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Q=Math.floor(ee*ie.width),Ne=Math.floor(ee*ie.height);u===void 0&&(u=g(Q,Ne));const fe=E?g(Q,Ne):u;return fe.width=Q,fe.height=Ne,fe.getContext("2d").drawImage(P,0,0,Q,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+Q+"x"+Ne+")."),fe}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){n.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(P,E,q,ee,ie=!1){if(P!==null){if(n[P]!==void 0)return n[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Q=E;if(E===n.RED&&(q===n.FLOAT&&(Q=n.R32F),q===n.HALF_FLOAT&&(Q=n.R16F),q===n.UNSIGNED_BYTE&&(Q=n.R8)),E===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.R8UI),q===n.UNSIGNED_SHORT&&(Q=n.R16UI),q===n.UNSIGNED_INT&&(Q=n.R32UI),q===n.BYTE&&(Q=n.R8I),q===n.SHORT&&(Q=n.R16I),q===n.INT&&(Q=n.R32I)),E===n.RG&&(q===n.FLOAT&&(Q=n.RG32F),q===n.HALF_FLOAT&&(Q=n.RG16F),q===n.UNSIGNED_BYTE&&(Q=n.RG8)),E===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RG8UI),q===n.UNSIGNED_SHORT&&(Q=n.RG16UI),q===n.UNSIGNED_INT&&(Q=n.RG32UI),q===n.BYTE&&(Q=n.RG8I),q===n.SHORT&&(Q=n.RG16I),q===n.INT&&(Q=n.RG32I)),E===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),q===n.UNSIGNED_INT&&(Q=n.RGB32UI),q===n.BYTE&&(Q=n.RGB8I),q===n.SHORT&&(Q=n.RGB16I),q===n.INT&&(Q=n.RGB32I)),E===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),q===n.UNSIGNED_INT&&(Q=n.RGBA32UI),q===n.BYTE&&(Q=n.RGBA8I),q===n.SHORT&&(Q=n.RGBA16I),q===n.INT&&(Q=n.RGBA32I)),E===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(Q=n.R11F_G11F_B10F)),E===n.RGBA){const Ne=ie?ia:it.getTransfer(ee);q===n.FLOAT&&(Q=n.RGBA32F),q===n.HALF_FLOAT&&(Q=n.RGBA16F),q===n.UNSIGNED_BYTE&&(Q=Ne===ct?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function y(P,E){let q;return P?E===null||E===Ri||E===Ys?q=n.DEPTH24_STENCIL8:E===Dn?q=n.DEPTH32F_STENCIL8:E===qs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Ri||E===Ys?q=n.DEPTH_COMPONENT24:E===Dn?q=n.DEPTH_COMPONENT32F:E===qs&&(q=n.DEPTH_COMPONENT16),q}function T(P,E){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==cn&&P.minFilter!==In?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),v(E),E.isVideoTexture&&h.delete(E)}function w(P){const E=P.target;E.removeEventListener("dispose",w),S(E)}function v(P){const E=i.get(P);if(E.__webglInit===void 0)return;const q=P.source,ee=f.get(q);if(ee){const ie=ee[E.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&M(P),Object.keys(ee).length===0&&f.delete(q)}i.remove(P)}function M(P){const E=i.get(P);n.deleteTexture(E.__webglTexture);const q=P.source,ee=f.get(q);delete ee[E.__cacheKey],a.memory.textures--}function S(P){const E=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(E.__webglFramebuffer[ee]))for(let ie=0;ie<E.__webglFramebuffer[ee].length;ie++)n.deleteFramebuffer(E.__webglFramebuffer[ee][ie]);else n.deleteFramebuffer(E.__webglFramebuffer[ee]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[ee])}else{if(Array.isArray(E.__webglFramebuffer))for(let ee=0;ee<E.__webglFramebuffer.length;ee++)n.deleteFramebuffer(E.__webglFramebuffer[ee]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ee=0;ee<E.__webglColorRenderbuffer.length;ee++)E.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[ee]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const q=P.textures;for(let ee=0,ie=q.length;ee<ie;ee++){const Q=i.get(q[ee]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),a.memory.textures--),i.remove(q[ee])}i.remove(P)}let C=0;function D(){C=0}function z(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function U(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function k(P,E){const q=i.get(P);if(P.isVideoTexture&&$e(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){const ee=P.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(q,P,E);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+E)}function O(P,E){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){$(q,P,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+E)}function W(P,E){const q=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){$(q,P,E);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+E)}function N(P,E){const q=i.get(P);if(P.version>0&&q.__version!==P.version){j(q,P,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+E)}const V={[$s]:n.REPEAT,[Ti]:n.CLAMP_TO_EDGE,[Lo]:n.MIRRORED_REPEAT},Y={[cn]:n.NEAREST,[sf]:n.NEAREST_MIPMAP_NEAREST,[fr]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Ai]:n.LINEAR_MIPMAP_LINEAR},X={[lf]:n.NEVER,[pf]:n.ALWAYS,[cf]:n.LESS,[Lh]:n.LEQUAL,[hf]:n.EQUAL,[df]:n.GEQUAL,[uf]:n.GREATER,[ff]:n.NOTEQUAL};function F(P,E){if(E.type===Dn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===In||E.magFilter===xa||E.magFilter===fr||E.magFilter===Ai||E.minFilter===In||E.minFilter===xa||E.minFilter===fr||E.minFilter===Ai)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(P,n.TEXTURE_WRAP_S,V[E.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,V[E.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,V[E.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,Y[E.magFilter]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,Y[E.minFilter]),E.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,X[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===cn||E.minFilter!==fr&&E.minFilter!==Ai||E.type===Dn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function Z(P,E){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const ee=E.source;let ie=f.get(ee);ie===void 0&&(ie={},f.set(ee,ie));const Q=U(E);if(Q!==P.__cacheKey){ie[Q]===void 0&&(ie[Q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ie[Q].usedTimes++;const Ne=ie[P.__cacheKey];Ne!==void 0&&(ie[P.__cacheKey].usedTimes--,Ne.usedTimes===0&&M(E)),P.__cacheKey=Q,P.__webglTexture=ie[Q].texture}return q}function te(P,E,q){return Math.floor(Math.floor(P/q)/E)}function ue(P,E,q,ee){const Q=P.updateRanges;if(Q.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,q,ee,E.data);else{Q.sort((le,Me)=>le.start-Me.start);let Ne=0;for(let le=1;le<Q.length;le++){const Me=Q[Ne],He=Q[le],Ue=Me.start+Me.count,ve=te(He.start,E.width,4),We=te(Me.start,E.width,4);He.start<=Ue+1&&ve===We&&te(He.start+He.count-1,E.width,4)===ve?Me.count=Math.max(Me.count,He.start+He.count-Me.start):(++Ne,Q[Ne]=He)}Q.length=Ne+1;const fe=n.getParameter(n.UNPACK_ROW_LENGTH),Ie=n.getParameter(n.UNPACK_SKIP_PIXELS),De=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let le=0,Me=Q.length;le<Me;le++){const He=Q[le],Ue=Math.floor(He.start/4),ve=Math.ceil(He.count/4),We=Ue%E.width,B=Math.floor(Ue/E.width),ce=ve,de=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,We),n.pixelStorei(n.UNPACK_SKIP_ROWS,B),t.texSubImage2D(n.TEXTURE_2D,0,We,B,ce,de,q,ee,E.data)}P.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,De)}}function $(P,E,q){let ee=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ee=n.TEXTURE_3D);const ie=Z(P,E),Q=E.source;t.bindTexture(ee,P.__webglTexture,n.TEXTURE0+q);const Ne=i.get(Q);if(Q.version!==Ne.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);const fe=it.getPrimaries(it.workingColorSpace),Ie=E.colorSpace===Yn?null:it.getPrimaries(E.colorSpace),De=E.colorSpace===Yn||fe===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,De);let le=_(E.image,!1,s.maxTextureSize);le=Ut(E,le);const Me=r.convert(E.format,E.colorSpace),He=r.convert(E.type);let Ue=x(E.internalFormat,Me,He,E.colorSpace,E.isVideoTexture);F(ee,E);let ve;const We=E.mipmaps,B=E.isVideoTexture!==!0,ce=Ne.__version===void 0||ie===!0,de=Q.dataReady,Ee=T(E,le);if(E.isDepthTexture)Ue=y(E.format===Js,E.type),ce&&(B?t.texStorage2D(n.TEXTURE_2D,1,Ue,le.width,le.height):t.texImage2D(n.TEXTURE_2D,0,Ue,le.width,le.height,0,Me,He,null));else if(E.isDataTexture)if(We.length>0){B&&ce&&t.texStorage2D(n.TEXTURE_2D,Ee,Ue,We[0].width,We[0].height);for(let re=0,ne=We.length;re<ne;re++)ve=We[re],B?de&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,Me,He,ve.data):t.texImage2D(n.TEXTURE_2D,re,Ue,ve.width,ve.height,0,Me,He,ve.data);E.generateMipmaps=!1}else B?(ce&&t.texStorage2D(n.TEXTURE_2D,Ee,Ue,le.width,le.height),de&&ue(E,le,Me,He)):t.texImage2D(n.TEXTURE_2D,0,Ue,le.width,le.height,0,Me,He,le.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){B&&ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ue,We[0].width,We[0].height,le.depth);for(let re=0,ne=We.length;re<ne;re++)if(ve=We[re],E.format!==An)if(Me!==null)if(B){if(de)if(E.layerUpdates.size>0){const Re=Dc(ve.width,ve.height,E.format,E.type);for(const Ve of E.layerUpdates){const ft=ve.data.subarray(Ve*Re/ve.data.BYTES_PER_ELEMENT,(Ve+1)*Re/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,Ve,ve.width,ve.height,1,Me,ft)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,le.depth,Me,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,re,Ue,ve.width,ve.height,le.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else B?de&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,re,0,0,0,ve.width,ve.height,le.depth,Me,He,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,re,Ue,ve.width,ve.height,le.depth,0,Me,He,ve.data)}else{B&&ce&&t.texStorage2D(n.TEXTURE_2D,Ee,Ue,We[0].width,We[0].height);for(let re=0,ne=We.length;re<ne;re++)ve=We[re],E.format!==An?Me!==null?B?de&&t.compressedTexSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,re,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):B?de&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,ve.width,ve.height,Me,He,ve.data):t.texImage2D(n.TEXTURE_2D,re,Ue,ve.width,ve.height,0,Me,He,ve.data)}else if(E.isDataArrayTexture)if(B){if(ce&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Ue,le.width,le.height,le.depth),de)if(E.layerUpdates.size>0){const re=Dc(le.width,le.height,E.format,E.type);for(const ne of E.layerUpdates){const Re=le.data.subarray(ne*re/le.data.BYTES_PER_ELEMENT,(ne+1)*re/le.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,le.width,le.height,1,Me,He,Re)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,le.width,le.height,le.depth,Me,He,le.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,le.width,le.height,le.depth,0,Me,He,le.data);else if(E.isData3DTexture)B?(ce&&t.texStorage3D(n.TEXTURE_3D,Ee,Ue,le.width,le.height,le.depth),de&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,le.width,le.height,le.depth,Me,He,le.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,le.width,le.height,le.depth,0,Me,He,le.data);else if(E.isFramebufferTexture){if(ce)if(B)t.texStorage2D(n.TEXTURE_2D,Ee,Ue,le.width,le.height);else{let re=le.width,ne=le.height;for(let Re=0;Re<Ee;Re++)t.texImage2D(n.TEXTURE_2D,Re,Ue,re,ne,0,Me,He,null),re>>=1,ne>>=1}}else if(We.length>0){if(B&&ce){const re=wt(We[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Ue,re.width,re.height)}for(let re=0,ne=We.length;re<ne;re++)ve=We[re],B?de&&t.texSubImage2D(n.TEXTURE_2D,re,0,0,Me,He,ve):t.texImage2D(n.TEXTURE_2D,re,Ue,Me,He,ve);E.generateMipmaps=!1}else if(B){if(ce){const re=wt(le);t.texStorage2D(n.TEXTURE_2D,Ee,Ue,re.width,re.height)}de&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,He,le)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Me,He,le);m(E)&&p(ee),Ne.__version=Q.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function j(P,E,q){if(E.image.length!==6)return;const ee=Z(P,E),ie=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+q);const Q=i.get(ie);if(ie.version!==Q.__version||ee===!0){t.activeTexture(n.TEXTURE0+q);const Ne=it.getPrimaries(it.workingColorSpace),fe=E.colorSpace===Yn?null:it.getPrimaries(E.colorSpace),Ie=E.colorSpace===Yn||Ne===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const De=E.isCompressedTexture||E.image[0].isCompressedTexture,le=E.image[0]&&E.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!De&&!le?Me[ne]=_(E.image[ne],!0,s.maxCubemapSize):Me[ne]=le?E.image[ne].image:E.image[ne],Me[ne]=Ut(E,Me[ne]);const He=Me[0],Ue=r.convert(E.format,E.colorSpace),ve=r.convert(E.type),We=x(E.internalFormat,Ue,ve,E.colorSpace),B=E.isVideoTexture!==!0,ce=Q.__version===void 0||ee===!0,de=ie.dataReady;let Ee=T(E,He);F(n.TEXTURE_CUBE_MAP,E);let re;if(De){B&&ce&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,He.width,He.height);for(let ne=0;ne<6;ne++){re=Me[ne].mipmaps;for(let Re=0;Re<re.length;Re++){const Ve=re[Re];E.format!==An?Ue!==null?B?de&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,Ve.width,Ve.height,Ue,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,We,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,0,0,Ve.width,Ve.height,Ue,ve,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re,We,Ve.width,Ve.height,0,Ue,ve,Ve.data)}}}else{if(re=E.mipmaps,B&&ce){re.length>0&&Ee++;const ne=wt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,We,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(le){B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,Ue,ve,Me[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,We,Me[ne].width,Me[ne].height,0,Ue,ve,Me[ne].data);for(let Re=0;Re<re.length;Re++){const ft=re[Re].image[ne].image;B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,ft.width,ft.height,Ue,ve,ft.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,We,ft.width,ft.height,0,Ue,ve,ft.data)}}else{B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ue,ve,Me[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,We,Ue,ve,Me[ne]);for(let Re=0;Re<re.length;Re++){const Ve=re[Re];B?de&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,0,0,Ue,ve,Ve.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Re+1,We,Ue,ve,Ve.image[ne])}}}m(E)&&p(n.TEXTURE_CUBE_MAP),Q.__version=ie.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function se(P,E,q,ee,ie,Q){const Ne=r.convert(q.format,q.colorSpace),fe=r.convert(q.type),Ie=x(q.internalFormat,Ne,fe,q.colorSpace),De=i.get(E),le=i.get(q);if(le.__renderTarget=E,!De.__hasExternalTextures){const Me=Math.max(1,E.width>>Q),He=Math.max(1,E.height>>Q);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,Q,Ie,Me,He,E.depth,0,Ne,fe,null):t.texImage2D(ie,Q,Ie,Me,He,0,Ne,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,P),we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,ie,le.__webglTexture,0,ut(E)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,ie,le.__webglTexture,Q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(P,E,q){if(n.bindRenderbuffer(n.RENDERBUFFER,P),E.depthBuffer){const ee=E.depthTexture,ie=ee&&ee.isDepthTexture?ee.type:null,Q=y(E.stencilBuffer,ie),Ne=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ut(E);we(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Q,E.width,E.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Q,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Q,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,P)}else{const ee=E.textures;for(let ie=0;ie<ee.length;ie++){const Q=ee[ie],Ne=r.convert(Q.format,Q.colorSpace),fe=r.convert(Q.type),Ie=x(Q.internalFormat,Ne,fe,Q.colorSpace),De=ut(E);q&&we(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,De,Ie,E.width,E.height):we(E)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De,Ie,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(E.depthTexture);ee.__renderTarget=E,(!ee.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),k(E.depthTexture,0);const ie=ee.__webglTexture,Q=ut(E);if(E.depthTexture.format===Zs)we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(E.depthTexture.format===Js)we(E)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Ae(P){const E=i.get(P),q=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ee=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ee){const ie=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ee.removeEventListener("dispose",ie)};ee.addEventListener("dispose",ie),E.__depthDisposeCallback=ie}E.__boundDepthTexture=ee}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");const ee=P.texture.mipmaps;ee&&ee.length>0?he(E.__webglFramebuffer[0],P):he(E.__webglFramebuffer,P)}else if(q){E.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[ee]),E.__webglDepthbuffer[ee]===void 0)E.__webglDepthbuffer[ee]=n.createRenderbuffer(),ae(E.__webglDepthbuffer[ee],P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}else{const ee=P.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ae(E.__webglDepthbuffer,P,!1);else{const ie=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,Q)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ot(P,E,q){const ee=i.get(P);E!==void 0&&se(ee.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ae(P)}function I(P){const E=P.texture,q=i.get(P),ee=i.get(E);P.addEventListener("dispose",w);const ie=P.textures,Q=P.isWebGLCubeRenderTarget===!0,Ne=ie.length>1;if(Ne||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=E.version,a.memory.textures++),Q){q.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer[fe]=[];for(let Ie=0;Ie<E.mipmaps.length;Ie++)q.__webglFramebuffer[fe][Ie]=n.createFramebuffer()}else q.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){q.__webglFramebuffer=[];for(let fe=0;fe<E.mipmaps.length;fe++)q.__webglFramebuffer[fe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let fe=0,Ie=ie.length;fe<Ie;fe++){const De=i.get(ie[fe]);De.__webglTexture===void 0&&(De.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let fe=0;fe<ie.length;fe++){const Ie=ie[fe];q.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[fe]);const De=r.convert(Ie.format,Ie.colorSpace),le=r.convert(Ie.type),Me=x(Ie.internalFormat,De,le,Ie.colorSpace,P.isXRRenderTarget===!0),He=ut(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,He,Me,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,q.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),F(n.TEXTURE_CUBE_MAP,E);for(let fe=0;fe<6;fe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)se(q.__webglFramebuffer[fe][Ie],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie);else se(q.__webglFramebuffer[fe],P,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(E)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let fe=0,Ie=ie.length;fe<Ie;fe++){const De=ie[fe],le=i.get(De);let Me=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Me=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,le.__webglTexture),F(Me,De),se(q.__webglFramebuffer,P,De,n.COLOR_ATTACHMENT0+fe,Me,0),m(De)&&p(Me)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(fe=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,ee.__webglTexture),F(fe,E),E.mipmaps&&E.mipmaps.length>0)for(let Ie=0;Ie<E.mipmaps.length;Ie++)se(q.__webglFramebuffer[Ie],P,E,n.COLOR_ATTACHMENT0,fe,Ie);else se(q.__webglFramebuffer,P,E,n.COLOR_ATTACHMENT0,fe,0);m(E)&&p(fe),t.unbindTexture()}P.depthBuffer&&Ae(P)}function et(P){const E=P.textures;for(let q=0,ee=E.length;q<ee;q++){const ie=E[q];if(m(ie)){const Q=b(P),Ne=i.get(ie).__webglTexture;t.bindTexture(Q,Ne),p(Q),t.unbindTexture()}}}const ze=[],Le=[];function _e(P){if(P.samples>0){if(we(P)===!1){const E=P.textures,q=P.width,ee=P.height;let ie=n.COLOR_BUFFER_BIT;const Q=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(P),fe=E.length>1;if(fe)for(let De=0;De<E.length;De++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer);const Ie=P.texture.mipmaps;Ie&&Ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let De=0;De<E.length;De++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);const le=i.get(E[De]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,q,ee,0,0,q,ee,ie,n.NEAREST),l===!0&&(ze.length=0,Le.length=0,ze.push(n.COLOR_ATTACHMENT0+De),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ze.push(Q),Le.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Le)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let De=0;De<E.length;De++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[De]);const le=i.get(E[De]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+De,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function ut(P){return Math.min(s.maxSamples,P.samples)}function we(P){const E=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function $e(P){const E=a.render.frame;h.get(P)!==E&&(h.set(P,E),P.update())}function Ut(P,E){const q=P.colorSpace,ee=P.format,ie=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ms&&q!==Yn&&(it.getTransfer(q)===ct?(ee!==An||ie!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),E}function wt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=k,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=N,this.rebindTextures=ot,this.setupRenderTarget=I,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=se,this.useMultisampledRTT=we}function w_(n,e){function t(i,s=Yn){let r;const a=it.getTransfer(s);if(i===Fn)return n.UNSIGNED_BYTE;if(i===yl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Th)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===bh)return n.BYTE;if(i===wh)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Ml)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Dn)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Ah)return n.ALPHA;if(i===Rh)return n.RGB;if(i===An)return n.RGBA;if(i===Zs)return n.DEPTH_COMPONENT;if(i===Js)return n.DEPTH_STENCIL;if(i===bl)return n.RED;if(i===wl)return n.RED_INTEGER;if(i===Ch)return n.RG;if(i===El)return n.RG_INTEGER;if(i===Tl)return n.RGBA_INTEGER;if(i===Kr||i===jr||i===Qr||i===ea)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Kr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Kr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===jr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Qr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Do||i===Uo||i===No)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Do)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===No)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fo||i===zo||i===Oo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fo||i===zo)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ko||i===Bo||i===Ho||i===Go||i===Vo||i===Wo||i===Xo||i===$o||i===qo||i===Yo||i===Zo||i===Jo||i===Ko||i===jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ho)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ko)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jo)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qo||i===el||i===tl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Qo)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nl||i===il||i===sl||i===rl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===nl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===il)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===sl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ys?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const E_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`;class A_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Xh(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new On({vertexShader:E_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ze(new _t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R_ extends xs{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const _=typeof XRWebGLBinding<"u",m=new A_,p={},b=t.getContextAttributes();let x=null,y=null;const T=[],A=[],w=new ge;let v=null;const M=new gn;M.viewport=new bt;const S=new gn;S.viewport=new bt;const C=[M,S],D=new Zd;let z=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let j=T[$];return j===void 0&&(j=new Ba,T[$]=j),j.getTargetRaySpace()},this.getControllerGrip=function($){let j=T[$];return j===void 0&&(j=new Ba,T[$]=j),j.getGripSpace()},this.getHand=function($){let j=T[$];return j===void 0&&(j=new Ba,T[$]=j),j.getHandSpace()};function k($){const j=A.indexOf($.inputSource);if(j===-1)return;const se=T[j];se!==void 0&&(se.update($.inputSource,$.frame,c||a),se.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let $=0;$<T.length;$++){const j=A[$];j!==null&&(A[$]=null,T[$].disconnect(j))}z=null,U=null,m.reset();for(const $ in p)delete p[$];e.setRenderTarget(x),d=null,f=null,u=null,s=null,y=null,ue.stop(),i.isPresenting=!1,e.setPixelRatio(v),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(x=e.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),b.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(w),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ae=null,he=null;b.depth&&(he=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Js:Zs,ae=b.stencil?Ys:Ri);const Ae={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ae),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Ci(f.textureWidth,f.textureHeight,{format:An,type:Fn,depthTexture:new Wh(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{const se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,se),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ci(d.framebufferWidth,d.framebufferHeight,{format:An,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function W($){for(let j=0;j<$.removed.length;j++){const se=$.removed[j],ae=A.indexOf(se);ae>=0&&(A[ae]=null,T[ae].disconnect(se))}for(let j=0;j<$.added.length;j++){const se=$.added[j];let ae=A.indexOf(se);if(ae===-1){for(let Ae=0;Ae<T.length;Ae++)if(Ae>=A.length){A.push(se),ae=Ae;break}else if(A[Ae]===null){A[Ae]=se,ae=Ae;break}if(ae===-1)break}const he=T[ae];he&&he.connect(se)}}const N=new L,V=new L;function Y($,j,se){N.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(se.matrixWorld);const ae=N.distanceTo(V),he=j.projectionMatrix.elements,Ae=se.projectionMatrix.elements,ot=he[14]/(he[10]-1),I=he[14]/(he[10]+1),et=(he[9]+1)/he[5],ze=(he[9]-1)/he[5],Le=(he[8]-1)/he[0],_e=(Ae[8]+1)/Ae[0],ut=ot*Le,we=ot*_e,$e=ae/(-Le+_e),Ut=$e*-Le;if(j.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ut),$.translateZ($e),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),he[10]===-1)$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{const wt=ot+$e,P=I+$e,E=ut-Ut,q=we+(ae-Ut),ee=et*I/P*wt,ie=ze*I/P*wt;$.projectionMatrix.makePerspective(E,q,ee,ie,wt,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function X($,j){j===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(j.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let j=$.near,se=$.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(se=m.depthFar)),D.near=S.near=M.near=j,D.far=S.far=M.far=se,(z!==D.near||U!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,U=D.far),D.layers.mask=$.layers.mask|6,M.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;const ae=$.parent,he=D.cameras;X(D,ae);for(let Ae=0;Ae<he.length;Ae++)X(he[Ae],ae);he.length===2?Y(D,M,S):D.projectionMatrix.copy(M.projectionMatrix),F($,D,ae)};function F($,j,se){se===null?$.matrix.copy(j.matrixWorld):($.matrix.copy(se.matrixWorld),$.matrix.invert(),$.matrix.multiply(j.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(j.projectionMatrix),$.projectionMatrixInverse.copy(j.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ks*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function($){return p[$]};let Z=null;function te($,j){if(h=j.getViewerPose(c||a),g=j,h!==null){const se=h.views;d!==null&&(e.setRenderTargetFramebuffer(y,d.framebuffer),e.setRenderTarget(y));let ae=!1;se.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let I=0;I<se.length;I++){const et=se[I];let ze=null;if(d!==null)ze=d.getViewport(et);else{const _e=u.getViewSubImage(f,et);ze=_e.viewport,I===0&&(e.setRenderTargetTextures(y,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(y))}let Le=C[I];Le===void 0&&(Le=new gn,Le.layers.enable(I),Le.viewport=new bt,C[I]=Le),Le.matrix.fromArray(et.transform.matrix),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale),Le.projectionMatrix.fromArray(et.projectionMatrix),Le.projectionMatrixInverse.copy(Le.projectionMatrix).invert(),Le.viewport.set(ze.x,ze.y,ze.width,ze.height),I===0&&(D.matrix.copy(Le.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(Le)}const he=s.enabledFeatures;if(he&&he.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();const I=u.getDepthInformation(se[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),u=i.getBinding();for(let I=0;I<se.length;I++){const et=se[I].camera;if(et){let ze=p[et];ze||(ze=new Xh,p[et]=ze);const Le=u.getCameraImage(et);ze.sourceTexture=Le}}}}for(let se=0;se<T.length;se++){const ae=A[se],he=T[se];ae!==null&&he!==void 0&&he.update(ae,j,c||a)}Z&&Z($,j),j.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:j}),g=null}const ue=new iu;ue.setAnimationLoop(te),this.setAnimationLoop=function($){Z=$},this.dispose=function(){}}}const _i=new zn,C_=new at;function P_(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Oh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,x,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=e.get(p),x=b.envMap,y=b.envMapRotation;x&&(m.envMap.value=x,_i.copy(y),_i.x*=-1,_i.y*=-1,_i.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(_i.y*=-1,_i.z*=-1),m.envMapRotation.value.setFromMatrix4(C_.makeRotationFromEuler(_i)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const b=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function L_(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){const y=x.program;i.uniformBlockBinding(b,y)}function c(b,x){let y=s[b.id];y===void 0&&(g(b),y=h(b),s[b.id]=y,b.addEventListener("dispose",m));const T=x.program;i.updateUBOMapping(b,T);const A=e.render.frame;r[b.id]!==A&&(f(b),r[b.id]=A)}function h(b){const x=u();b.__bindingPointIndex=x;const y=n.createBuffer(),T=b.__size,A=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const x=s[b.id],y=b.uniforms,T=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let A=0,w=y.length;A<w;A++){const v=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,S=v.length;M<S;M++){const C=v[M];if(d(C,A,M,T)===!0){const D=C.__offset,z=Array.isArray(C.value)?C.value:[C.value];let U=0;for(let k=0;k<z.length;k++){const O=z[k],W=_(O);typeof O=="number"||typeof O=="boolean"?(C.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,D+U,C.__data)):O.isMatrix3?(C.__data[0]=O.elements[0],C.__data[1]=O.elements[1],C.__data[2]=O.elements[2],C.__data[3]=0,C.__data[4]=O.elements[3],C.__data[5]=O.elements[4],C.__data[6]=O.elements[5],C.__data[7]=0,C.__data[8]=O.elements[6],C.__data[9]=O.elements[7],C.__data[10]=O.elements[8],C.__data[11]=0):(O.toArray(C.__data,U),U+=W.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,D,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(b,x,y,T){const A=b.value,w=x+"_"+y;if(T[w]===void 0)return typeof A=="number"||typeof A=="boolean"?T[w]=A:T[w]=A.clone(),!0;{const v=T[w];if(typeof A=="number"||typeof A=="boolean"){if(v!==A)return T[w]=A,!0}else if(v.equals(A)===!1)return v.copy(A),!0}return!1}function g(b){const x=b.uniforms;let y=0;const T=16;for(let w=0,v=x.length;w<v;w++){const M=Array.isArray(x[w])?x[w]:[x[w]];for(let S=0,C=M.length;S<C;S++){const D=M[S],z=Array.isArray(D.value)?D.value:[D.value];for(let U=0,k=z.length;U<k;U++){const O=z[U],W=_(O),N=y%T,V=N%W.boundary,Y=N+V;y+=V,Y!==0&&T-Y<W.storage&&(y+=T-Y),D.__data=new Float32Array(W.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=y,y+=W.storage}}}const A=y%T;return A>0&&(y+=T-A),b.__size=y,b.__cache={},this}function _(b){const x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function m(b){const x=b.target;x.removeEventListener("dispose",m);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class I_{constructor(e={}){const{canvas:t=Lf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,p=null;const b=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let T=!1;this._outputColorSpace=Ht;let A=0,w=0,v=null,M=-1,S=null;const C=new bt,D=new bt;let z=null;const U=new Pe(0);let k=0,O=t.width,W=t.height,N=1,V=null,Y=null;const X=new bt(0,0,O,W),F=new bt(0,0,O,W);let Z=!1;const te=new Ll;let ue=!1,$=!1;const j=new at,se=new L,ae=new bt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ae=!1;function ot(){return v===null?N:1}let I=i;function et(R,H){return t.getContext(R,H)}try{const R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${xl}`),t.addEventListener("webglcontextlost",de,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",re,!1),I===null){const H="webgl2";if(I=et(H,R),I===null)throw et(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let ze,Le,_e,ut,we,$e,Ut,wt,P,E,q,ee,ie,Q,Ne,fe,Ie,De,le,Me,He,Ue,ve,We;function B(){ze=new Gm(I),ze.init(),Ue=new w_(I,ze),Le=new Nm(I,ze,e,Ue),_e=new S_(I,ze),Le.reversedDepthBuffer&&f&&_e.buffers.depth.setReversed(!0),ut=new Xm(I),we=new c_,$e=new b_(I,ze,_e,we,Le,Ue,ut),Ut=new zm(y),wt=new Hm(y),P=new Kd(I),ve=new Dm(I,P),E=new Vm(I,P,ut,ve),q=new qm(I,E,P,ut),le=new $m(I,Le,$e),fe=new Fm(we),ee=new l_(y,Ut,wt,ze,Le,ve,fe),ie=new P_(y,we),Q=new u_,Ne=new __(ze),De=new Im(y,Ut,wt,_e,q,d,l),Ie=new M_(y,q,Le),We=new L_(I,ut,Le,_e),Me=new Um(I,ze,ut),He=new Wm(I,ze,ut),ut.programs=ee.programs,y.capabilities=Le,y.extensions=ze,y.properties=we,y.renderLists=Q,y.shadowMap=Ie,y.state=_e,y.info=ut}B();const ce=new R_(y,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const R=ze.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=ze.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(R){R!==void 0&&(N=R,this.setSize(O,W,!1))},this.getSize=function(R){return R.set(O,W)},this.setSize=function(R,H,J=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=R,W=H,t.width=Math.floor(R*N),t.height=Math.floor(H*N),J===!0&&(t.style.width=R+"px",t.style.height=H+"px"),this.setViewport(0,0,R,H)},this.getDrawingBufferSize=function(R){return R.set(O*N,W*N).floor()},this.setDrawingBufferSize=function(R,H,J){O=R,W=H,N=J,t.width=Math.floor(R*J),t.height=Math.floor(H*J),this.setViewport(0,0,R,H)},this.getCurrentViewport=function(R){return R.copy(C)},this.getViewport=function(R){return R.copy(X)},this.setViewport=function(R,H,J,K){R.isVector4?X.set(R.x,R.y,R.z,R.w):X.set(R,H,J,K),_e.viewport(C.copy(X).multiplyScalar(N).round())},this.getScissor=function(R){return R.copy(F)},this.setScissor=function(R,H,J,K){R.isVector4?F.set(R.x,R.y,R.z,R.w):F.set(R,H,J,K),_e.scissor(D.copy(F).multiplyScalar(N).round())},this.getScissorTest=function(){return Z},this.setScissorTest=function(R){_e.setScissorTest(Z=R)},this.setOpaqueSort=function(R){V=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(De.getClearColor())},this.setClearColor=function(){De.setClearColor(...arguments)},this.getClearAlpha=function(){return De.getClearAlpha()},this.setClearAlpha=function(){De.setClearAlpha(...arguments)},this.clear=function(R=!0,H=!0,J=!0){let K=0;if(R){let G=!1;if(v!==null){const oe=v.texture.format;G=oe===Tl||oe===El||oe===wl}if(G){const oe=v.texture.type,xe=oe===Fn||oe===Ri||oe===qs||oe===Ys||oe===yl||oe===Sl,Te=De.getClearColor(),be=De.getClearAlpha(),ke=Te.r,Ge=Te.g,Fe=Te.b;xe?(g[0]=ke,g[1]=Ge,g[2]=Fe,g[3]=be,I.clearBufferuiv(I.COLOR,0,g)):(_[0]=ke,_[1]=Ge,_[2]=Fe,_[3]=be,I.clearBufferiv(I.COLOR,0,_))}else K|=I.COLOR_BUFFER_BIT}H&&(K|=I.DEPTH_BUFFER_BIT),J&&(K|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",de,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",re,!1),De.dispose(),Q.dispose(),Ne.dispose(),we.dispose(),Ut.dispose(),wt.dispose(),q.dispose(),ve.dispose(),We.dispose(),ee.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Cn),ce.removeEventListener("sessionend",Xl),hi.stop()};function de(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const R=ut.autoReset,H=Ie.enabled,J=Ie.autoUpdate,K=Ie.needsUpdate,G=Ie.type;B(),ut.autoReset=R,Ie.enabled=H,Ie.autoUpdate=J,Ie.needsUpdate=K,Ie.type=G}function re(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ne(R){const H=R.target;H.removeEventListener("dispose",ne),Re(H)}function Re(R){Ve(R),we.remove(R)}function Ve(R){const H=we.get(R).programs;H!==void 0&&(H.forEach(function(J){ee.releaseProgram(J)}),R.isShaderMaterial&&ee.releaseShaderCache(R))}this.renderBufferDirect=function(R,H,J,K,G,oe){H===null&&(H=he);const xe=G.isMesh&&G.matrixWorld.determinant()<0,Te=bu(R,H,J,K,G);_e.setMaterial(K,xe);let be=J.index,ke=1;if(K.wireframe===!0){if(be=E.getWireframeAttribute(J),be===void 0)return;ke=2}const Ge=J.drawRange,Fe=J.attributes.position;let Je=Ge.start*ke,lt=(Ge.start+Ge.count)*ke;oe!==null&&(Je=Math.max(Je,oe.start*ke),lt=Math.min(lt,(oe.start+oe.count)*ke)),be!==null?(Je=Math.max(Je,0),lt=Math.min(lt,be.count)):Fe!=null&&(Je=Math.max(Je,0),lt=Math.min(lt,Fe.count));const yt=lt-Je;if(yt<0||yt===1/0)return;ve.setup(G,K,Te,J,be);let dt,ht=Me;if(be!==null&&(dt=P.get(be),ht=He,ht.setIndex(dt)),G.isMesh)K.wireframe===!0?(_e.setLineWidth(K.wireframeLinewidth*ot()),ht.setMode(I.LINES)):ht.setMode(I.TRIANGLES);else if(G.isLine){let Oe=K.linewidth;Oe===void 0&&(Oe=1),_e.setLineWidth(Oe*ot()),G.isLineSegments?ht.setMode(I.LINES):G.isLineLoop?ht.setMode(I.LINE_LOOP):ht.setMode(I.LINE_STRIP)}else G.isPoints?ht.setMode(I.POINTS):G.isSprite&&ht.setMode(I.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Qs("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(ze.get("WEBGL_multi_draw"))ht.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Oe=G._multiDrawStarts,vt=G._multiDrawCounts,tt=G._multiDrawCount,Qt=be?P.get(be).bytesPerElement:1,Ui=we.get(K).currentProgram.getUniforms();for(let en=0;en<tt;en++)Ui.setValue(I,"_gl_DrawID",en),ht.render(Oe[en]/Qt,vt[en])}else if(G.isInstancedMesh)ht.renderInstances(Je,yt,G.count);else if(J.isInstancedBufferGeometry){const Oe=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,vt=Math.min(J.instanceCount,Oe);ht.renderInstances(Je,yt,vt)}else ht.render(Je,yt)};function ft(R,H,J){R.transparent===!0&&R.side===St&&R.forceSinglePass===!1?(R.side=qt,R.needsUpdate=!0,ur(R,H,J),R.side=Jn,R.needsUpdate=!0,ur(R,H,J),R.side=St):ur(R,H,J)}this.compile=function(R,H,J=null){J===null&&(J=R),p=Ne.get(J),p.init(H),x.push(p),J.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),R!==J&&R.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const K=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const oe=G.material;if(oe)if(Array.isArray(oe))for(let xe=0;xe<oe.length;xe++){const Te=oe[xe];ft(Te,J,G),K.add(Te)}else ft(oe,J,G),K.add(oe)}),p=x.pop(),K},this.compileAsync=function(R,H,J=null){const K=this.compile(R,H,J);return new Promise(G=>{function oe(){if(K.forEach(function(xe){we.get(xe).currentProgram.isReady()&&K.delete(xe)}),K.size===0){G(R);return}setTimeout(oe,10)}ze.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let st=null;function Hn(R){st&&st(R)}function Cn(){hi.stop()}function Xl(){hi.start()}const hi=new iu;hi.setAnimationLoop(Hn),typeof self<"u"&&hi.setContext(self),this.setAnimationLoop=function(R){st=R,ce.setAnimationLoop(R),R===null?hi.stop():hi.start()},ce.addEventListener("sessionstart",Cn),ce.addEventListener("sessionend",Xl),this.render=function(R,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(H),H=ce.getCamera()),R.isScene===!0&&R.onBeforeRender(y,R,H,v),p=Ne.get(R,x.length),p.init(H),x.push(p),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),te.setFromProjectionMatrix(j,Un,H.reversedDepth),$=this.localClippingEnabled,ue=fe.init(this.clippingPlanes,$),m=Q.get(R,b.length),m.init(),b.push(m),ce.enabled===!0&&ce.isPresenting===!0){const oe=y.xr.getDepthSensingMesh();oe!==null&&_a(oe,H,-1/0,y.sortObjects)}_a(R,H,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(V,Y),Ae=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Ae&&De.addToRenderList(m,R),this.info.render.frame++,ue===!0&&fe.beginShadows();const J=p.state.shadowsArray;Ie.render(J,R,H),ue===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=m.opaque,G=m.transmissive;if(p.setupLights(),H.isArrayCamera){const oe=H.cameras;if(G.length>0)for(let xe=0,Te=oe.length;xe<Te;xe++){const be=oe[xe];ql(K,G,R,be)}Ae&&De.render(R);for(let xe=0,Te=oe.length;xe<Te;xe++){const be=oe[xe];$l(m,R,be,be.viewport)}}else G.length>0&&ql(K,G,R,H),Ae&&De.render(R),$l(m,R,H);v!==null&&w===0&&($e.updateMultisampleRenderTarget(v),$e.updateRenderTargetMipmap(v)),R.isScene===!0&&R.onAfterRender(y,R,H),ve.resetDefaultState(),M=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],ue===!0&&fe.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function _a(R,H,J,K){if(R.visible===!1)return;if(R.layers.test(H.layers)){if(R.isGroup)J=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(H);else if(R.isLight)p.pushLight(R),R.castShadow&&p.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||te.intersectsSprite(R)){K&&ae.setFromMatrixPosition(R.matrixWorld).applyMatrix4(j);const xe=q.update(R),Te=R.material;Te.visible&&m.push(R,xe,Te,J,ae.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||te.intersectsObject(R))){const xe=q.update(R),Te=R.material;if(K&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ae.copy(R.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ae.copy(xe.boundingSphere.center)),ae.applyMatrix4(R.matrixWorld).applyMatrix4(j)),Array.isArray(Te)){const be=xe.groups;for(let ke=0,Ge=be.length;ke<Ge;ke++){const Fe=be[ke],Je=Te[Fe.materialIndex];Je&&Je.visible&&m.push(R,xe,Je,J,ae.z,Fe)}}else Te.visible&&m.push(R,xe,Te,J,ae.z,null)}}const oe=R.children;for(let xe=0,Te=oe.length;xe<Te;xe++)_a(oe[xe],H,J,K)}function $l(R,H,J,K){const G=R.opaque,oe=R.transmissive,xe=R.transparent;p.setupLightsView(J),ue===!0&&fe.setGlobalState(y.clippingPlanes,J),K&&_e.viewport(C.copy(K)),G.length>0&&hr(G,H,J),oe.length>0&&hr(oe,H,J),xe.length>0&&hr(xe,H,J),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ql(R,H,J,K){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new Ci(1,1,{generateMipmaps:!0,type:ze.has("EXT_color_buffer_half_float")||ze.has("EXT_color_buffer_float")?rr:Fn,minFilter:Ai,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const oe=p.state.transmissionRenderTarget[K.id],xe=K.viewport||C;oe.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const Te=y.getRenderTarget(),be=y.getActiveCubeFace(),ke=y.getActiveMipmapLevel();y.setRenderTarget(oe),y.getClearColor(U),k=y.getClearAlpha(),k<1&&y.setClearColor(16777215,.5),y.clear(),Ae&&De.render(J);const Ge=y.toneMapping;y.toneMapping=oi;const Fe=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),ue===!0&&fe.setGlobalState(y.clippingPlanes,K),hr(R,J,K),$e.updateMultisampleRenderTarget(oe),$e.updateRenderTargetMipmap(oe),ze.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let lt=0,yt=H.length;lt<yt;lt++){const dt=H[lt],ht=dt.object,Oe=dt.geometry,vt=dt.material,tt=dt.group;if(vt.side===St&&ht.layers.test(K.layers)){const Qt=vt.side;vt.side=qt,vt.needsUpdate=!0,Yl(ht,J,K,Oe,vt,tt),vt.side=Qt,vt.needsUpdate=!0,Je=!0}}Je===!0&&($e.updateMultisampleRenderTarget(oe),$e.updateRenderTargetMipmap(oe))}y.setRenderTarget(Te,be,ke),y.setClearColor(U,k),Fe!==void 0&&(K.viewport=Fe),y.toneMapping=Ge}function hr(R,H,J){const K=H.isScene===!0?H.overrideMaterial:null;for(let G=0,oe=R.length;G<oe;G++){const xe=R[G],Te=xe.object,be=xe.geometry,ke=xe.group;let Ge=xe.material;Ge.allowOverride===!0&&K!==null&&(Ge=K),Te.layers.test(J.layers)&&Yl(Te,H,J,be,Ge,ke)}}function Yl(R,H,J,K,G,oe){R.onBeforeRender(y,H,J,K,G,oe),R.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(y,H,J,K,R,oe),G.transparent===!0&&G.side===St&&G.forceSinglePass===!1?(G.side=qt,G.needsUpdate=!0,y.renderBufferDirect(J,H,K,G,R,oe),G.side=Jn,G.needsUpdate=!0,y.renderBufferDirect(J,H,K,G,R,oe),G.side=St):y.renderBufferDirect(J,H,K,G,R,oe),R.onAfterRender(y,H,J,K,G,oe)}function ur(R,H,J){H.isScene!==!0&&(H=he);const K=we.get(R),G=p.state.lights,oe=p.state.shadowsArray,xe=G.state.version,Te=ee.getParameters(R,G.state,oe,H,J),be=ee.getProgramCacheKey(Te);let ke=K.programs;K.environment=R.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(R.isMeshStandardMaterial?wt:Ut).get(R.envMap||K.environment),K.envMapRotation=K.environment!==null&&R.envMap===null?H.environmentRotation:R.envMapRotation,ke===void 0&&(R.addEventListener("dispose",ne),ke=new Map,K.programs=ke);let Ge=ke.get(be);if(Ge!==void 0){if(K.currentProgram===Ge&&K.lightsStateVersion===xe)return Jl(R,Te),Ge}else Te.uniforms=ee.getUniforms(R),R.onBeforeCompile(Te,y),Ge=ee.acquireProgram(Te,be),ke.set(be,Ge),K.uniforms=Te.uniforms;const Fe=K.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Fe.clippingPlanes=fe.uniform),Jl(R,Te),K.needsLights=Eu(R),K.lightsStateVersion=xe,K.needsLights&&(Fe.ambientLightColor.value=G.state.ambient,Fe.lightProbe.value=G.state.probe,Fe.directionalLights.value=G.state.directional,Fe.directionalLightShadows.value=G.state.directionalShadow,Fe.spotLights.value=G.state.spot,Fe.spotLightShadows.value=G.state.spotShadow,Fe.rectAreaLights.value=G.state.rectArea,Fe.ltc_1.value=G.state.rectAreaLTC1,Fe.ltc_2.value=G.state.rectAreaLTC2,Fe.pointLights.value=G.state.point,Fe.pointLightShadows.value=G.state.pointShadow,Fe.hemisphereLights.value=G.state.hemi,Fe.directionalShadowMap.value=G.state.directionalShadowMap,Fe.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Fe.spotShadowMap.value=G.state.spotShadowMap,Fe.spotLightMatrix.value=G.state.spotLightMatrix,Fe.spotLightMap.value=G.state.spotLightMap,Fe.pointShadowMap.value=G.state.pointShadowMap,Fe.pointShadowMatrix.value=G.state.pointShadowMatrix),K.currentProgram=Ge,K.uniformsList=null,Ge}function Zl(R){if(R.uniformsList===null){const H=R.currentProgram.getUniforms();R.uniformsList=ta.seqWithValue(H.seq,R.uniforms)}return R.uniformsList}function Jl(R,H){const J=we.get(R);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function bu(R,H,J,K,G){H.isScene!==!0&&(H=he),$e.resetTextureUnits();const oe=H.fog,xe=K.isMeshStandardMaterial?H.environment:null,Te=v===null?y.outputColorSpace:v.isXRRenderTarget===!0?v.texture.colorSpace:ms,be=(K.isMeshStandardMaterial?wt:Ut).get(K.envMap||xe),ke=K.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Ge=!!J.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Fe=!!J.morphAttributes.position,Je=!!J.morphAttributes.normal,lt=!!J.morphAttributes.color;let yt=oi;K.toneMapped&&(v===null||v.isXRRenderTarget===!0)&&(yt=y.toneMapping);const dt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ht=dt!==void 0?dt.length:0,Oe=we.get(K),vt=p.state.lights;if(ue===!0&&($===!0||R!==S)){const Gt=R===S&&K.id===M;fe.setState(K,R,Gt)}let tt=!1;K.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==vt.state.version||Oe.outputColorSpace!==Te||G.isBatchedMesh&&Oe.batching===!1||!G.isBatchedMesh&&Oe.batching===!0||G.isBatchedMesh&&Oe.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Oe.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Oe.instancing===!1||!G.isInstancedMesh&&Oe.instancing===!0||G.isSkinnedMesh&&Oe.skinning===!1||!G.isSkinnedMesh&&Oe.skinning===!0||G.isInstancedMesh&&Oe.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Oe.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Oe.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Oe.instancingMorph===!1&&G.morphTexture!==null||Oe.envMap!==be||K.fog===!0&&Oe.fog!==oe||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==fe.numPlanes||Oe.numIntersection!==fe.numIntersection)||Oe.vertexAlphas!==ke||Oe.vertexTangents!==Ge||Oe.morphTargets!==Fe||Oe.morphNormals!==Je||Oe.morphColors!==lt||Oe.toneMapping!==yt||Oe.morphTargetsCount!==ht)&&(tt=!0):(tt=!0,Oe.__version=K.version);let Qt=Oe.currentProgram;tt===!0&&(Qt=ur(K,H,G));let Ui=!1,en=!1,bs=!1;const xt=Qt.getUniforms(),un=Oe.uniforms;if(_e.useProgram(Qt.program)&&(Ui=!0,en=!0,bs=!0),K.id!==M&&(M=K.id,en=!0),Ui||S!==R){_e.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(I,"projectionMatrix",R.projectionMatrix),xt.setValue(I,"viewMatrix",R.matrixWorldInverse);const Yt=xt.map.cameraPosition;Yt!==void 0&&Yt.setValue(I,se.setFromMatrixPosition(R.matrixWorld)),Le.logarithmicDepthBuffer&&xt.setValue(I,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&xt.setValue(I,"isOrthographic",R.isOrthographicCamera===!0),S!==R&&(S=R,en=!0,bs=!0)}if(G.isSkinnedMesh){xt.setOptional(I,G,"bindMatrix"),xt.setOptional(I,G,"bindMatrixInverse");const Gt=G.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),xt.setValue(I,"boneTexture",Gt.boneTexture,$e))}G.isBatchedMesh&&(xt.setOptional(I,G,"batchingTexture"),xt.setValue(I,"batchingTexture",G._matricesTexture,$e),xt.setOptional(I,G,"batchingIdTexture"),xt.setValue(I,"batchingIdTexture",G._indirectTexture,$e),xt.setOptional(I,G,"batchingColorTexture"),G._colorsTexture!==null&&xt.setValue(I,"batchingColorTexture",G._colorsTexture,$e));const fn=J.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&le.update(G,J,Qt),(en||Oe.receiveShadow!==G.receiveShadow)&&(Oe.receiveShadow=G.receiveShadow,xt.setValue(I,"receiveShadow",G.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(un.envMap.value=be,un.flipEnvMap.value=be.isCubeTexture&&be.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&H.environment!==null&&(un.envMapIntensity.value=H.environmentIntensity),en&&(xt.setValue(I,"toneMappingExposure",y.toneMappingExposure),Oe.needsLights&&wu(un,bs),oe&&K.fog===!0&&ie.refreshFogUniforms(un,oe),ie.refreshMaterialUniforms(un,K,N,W,p.state.transmissionRenderTarget[R.id]),ta.upload(I,Zl(Oe),un,$e)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(ta.upload(I,Zl(Oe),un,$e),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&xt.setValue(I,"center",G.center),xt.setValue(I,"modelViewMatrix",G.modelViewMatrix),xt.setValue(I,"normalMatrix",G.normalMatrix),xt.setValue(I,"modelMatrix",G.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const Gt=K.uniformsGroups;for(let Yt=0,va=Gt.length;Yt<va;Yt++){const ui=Gt[Yt];We.update(ui,Qt),We.bind(ui,Qt)}}return Qt}function wu(R,H){R.ambientLightColor.needsUpdate=H,R.lightProbe.needsUpdate=H,R.directionalLights.needsUpdate=H,R.directionalLightShadows.needsUpdate=H,R.pointLights.needsUpdate=H,R.pointLightShadows.needsUpdate=H,R.spotLights.needsUpdate=H,R.spotLightShadows.needsUpdate=H,R.rectAreaLights.needsUpdate=H,R.hemisphereLights.needsUpdate=H}function Eu(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return v},this.setRenderTargetTextures=function(R,H,J){const K=we.get(R);K.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,K.__autoAllocateDepthBuffer===!1&&(K.__useRenderToTexture=!1),we.get(R.texture).__webglTexture=H,we.get(R.depthTexture).__webglTexture=K.__autoAllocateDepthBuffer?void 0:J,K.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,H){const J=we.get(R);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0};const Tu=I.createFramebuffer();this.setRenderTarget=function(R,H=0,J=0){v=R,A=H,w=J;let K=!0,G=null,oe=!1,xe=!1;if(R){const be=we.get(R);if(be.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(I.FRAMEBUFFER,null),K=!1;else if(be.__webglFramebuffer===void 0)$e.setupRenderTarget(R);else if(be.__hasExternalTextures)$e.rebindTextures(R,we.get(R.texture).__webglTexture,we.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Fe=R.depthTexture;if(be.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(R.width!==Fe.image.width||R.height!==Fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(R)}}const ke=R.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(xe=!0);const Ge=we.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Ge[H])?G=Ge[H][J]:G=Ge[H],oe=!0):R.samples>0&&$e.useMultisampledRTT(R)===!1?G=we.get(R).__webglMultisampledFramebuffer:Array.isArray(Ge)?G=Ge[J]:G=Ge,C.copy(R.viewport),D.copy(R.scissor),z=R.scissorTest}else C.copy(X).multiplyScalar(N).floor(),D.copy(F).multiplyScalar(N).floor(),z=Z;if(J!==0&&(G=Tu),_e.bindFramebuffer(I.FRAMEBUFFER,G)&&K&&_e.drawBuffers(R,G),_e.viewport(C),_e.scissor(D),_e.setScissorTest(z),oe){const be=we.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+H,be.__webglTexture,J)}else if(xe){const be=H;for(let ke=0;ke<R.textures.length;ke++){const Ge=we.get(R.textures[ke]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+ke,Ge.__webglTexture,J,be)}}else if(R!==null&&J!==0){const be=we.get(R.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,be.__webglTexture,J)}M=-1},this.readRenderTargetPixels=function(R,H,J,K,G,oe,xe,Te=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be){_e.bindFramebuffer(I.FRAMEBUFFER,be);try{const ke=R.textures[Te],Ge=ke.format,Fe=ke.type;if(!Le.textureFormatReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Le.textureTypeReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=R.width-K&&J>=0&&J<=R.height-G&&(R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(H,J,K,G,Ue.convert(Ge),Ue.convert(Fe),oe))}finally{const ke=v!==null?we.get(v).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,ke)}}},this.readRenderTargetPixelsAsync=async function(R,H,J,K,G,oe,xe,Te=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=we.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&xe!==void 0&&(be=be[xe]),be)if(H>=0&&H<=R.width-K&&J>=0&&J<=R.height-G){_e.bindFramebuffer(I.FRAMEBUFFER,be);const ke=R.textures[Te],Ge=ke.format,Fe=ke.type;if(!Le.textureFormatReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Le.textureTypeReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.bufferData(I.PIXEL_PACK_BUFFER,oe.byteLength,I.STREAM_READ),R.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+Te),I.readPixels(H,J,K,G,Ue.convert(Ge),Ue.convert(Fe),0);const lt=v!==null?we.get(v).__webglFramebuffer:null;_e.bindFramebuffer(I.FRAMEBUFFER,lt);const yt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await If(I,yt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Je),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,oe),I.deleteBuffer(Je),I.deleteSync(yt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,H=null,J=0){const K=Math.pow(2,-J),G=Math.floor(R.image.width*K),oe=Math.floor(R.image.height*K),xe=H!==null?H.x:0,Te=H!==null?H.y:0;$e.setTexture2D(R,0),I.copyTexSubImage2D(I.TEXTURE_2D,J,0,0,xe,Te,G,oe),_e.unbindTexture()};const Au=I.createFramebuffer(),Ru=I.createFramebuffer();this.copyTextureToTexture=function(R,H,J=null,K=null,G=0,oe=null){oe===null&&(G!==0?(Qs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),oe=G,G=0):oe=0);let xe,Te,be,ke,Ge,Fe,Je,lt,yt;const dt=R.isCompressedTexture?R.mipmaps[oe]:R.image;if(J!==null)xe=J.max.x-J.min.x,Te=J.max.y-J.min.y,be=J.isBox3?J.max.z-J.min.z:1,ke=J.min.x,Ge=J.min.y,Fe=J.isBox3?J.min.z:0;else{const fn=Math.pow(2,-G);xe=Math.floor(dt.width*fn),Te=Math.floor(dt.height*fn),R.isDataArrayTexture?be=dt.depth:R.isData3DTexture?be=Math.floor(dt.depth*fn):be=1,ke=0,Ge=0,Fe=0}K!==null?(Je=K.x,lt=K.y,yt=K.z):(Je=0,lt=0,yt=0);const ht=Ue.convert(H.format),Oe=Ue.convert(H.type);let vt;H.isData3DTexture?($e.setTexture3D(H,0),vt=I.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?($e.setTexture2DArray(H,0),vt=I.TEXTURE_2D_ARRAY):($e.setTexture2D(H,0),vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,H.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,H.unpackAlignment);const tt=I.getParameter(I.UNPACK_ROW_LENGTH),Qt=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Ui=I.getParameter(I.UNPACK_SKIP_PIXELS),en=I.getParameter(I.UNPACK_SKIP_ROWS),bs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,dt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,dt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,ke),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ge),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Fe);const xt=R.isDataArrayTexture||R.isData3DTexture,un=H.isDataArrayTexture||H.isData3DTexture;if(R.isDepthTexture){const fn=we.get(R),Gt=we.get(H),Yt=we.get(fn.__renderTarget),va=we.get(Gt.__renderTarget);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Yt.__webglFramebuffer),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,va.__webglFramebuffer);for(let ui=0;ui<be;ui++)xt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(R).__webglTexture,G,Fe+ui),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,we.get(H).__webglTexture,oe,yt+ui)),I.blitFramebuffer(ke,Ge,xe,Te,Je,lt,xe,Te,I.DEPTH_BUFFER_BIT,I.NEAREST);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(G!==0||R.isRenderTargetTexture||we.has(R)){const fn=we.get(R),Gt=we.get(H);_e.bindFramebuffer(I.READ_FRAMEBUFFER,Au),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,Ru);for(let Yt=0;Yt<be;Yt++)xt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,fn.__webglTexture,G,Fe+Yt):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,fn.__webglTexture,G),un?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Gt.__webglTexture,oe,yt+Yt):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Gt.__webglTexture,oe),G!==0?I.blitFramebuffer(ke,Ge,xe,Te,Je,lt,xe,Te,I.COLOR_BUFFER_BIT,I.NEAREST):un?I.copyTexSubImage3D(vt,oe,Je,lt,yt+Yt,ke,Ge,xe,Te):I.copyTexSubImage2D(vt,oe,Je,lt,ke,Ge,xe,Te);_e.bindFramebuffer(I.READ_FRAMEBUFFER,null),_e.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else un?R.isDataTexture||R.isData3DTexture?I.texSubImage3D(vt,oe,Je,lt,yt,xe,Te,be,ht,Oe,dt.data):H.isCompressedArrayTexture?I.compressedTexSubImage3D(vt,oe,Je,lt,yt,xe,Te,be,ht,dt.data):I.texSubImage3D(vt,oe,Je,lt,yt,xe,Te,be,ht,Oe,dt):R.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,oe,Je,lt,xe,Te,ht,Oe,dt.data):R.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,oe,Je,lt,dt.width,dt.height,ht,dt.data):I.texSubImage2D(I.TEXTURE_2D,oe,Je,lt,xe,Te,ht,Oe,dt);I.pixelStorei(I.UNPACK_ROW_LENGTH,tt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Qt),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ui),I.pixelStorei(I.UNPACK_SKIP_ROWS,en),I.pixelStorei(I.UNPACK_SKIP_IMAGES,bs),oe===0&&H.generateMipmaps&&I.generateMipmap(vt),_e.unbindTexture()},this.initRenderTarget=function(R){we.get(R).__webglFramebuffer===void 0&&$e.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?$e.setTextureCube(R,0):R.isData3DTexture?$e.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?$e.setTexture2DArray(R,0):$e.setTexture2D(R,0),_e.unbindTexture()},this.resetState=function(){A=0,w=0,v=null,_e.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const vi={bound:55,start:{x:-17.5,z:6.55,heading:Math.PI}},oa=[{id:"labrador",name:"Labrador",size:.84,length:1,girth:1.06,leg:.98,ear:"floppy",earSize:1,tail:"straight",coat:"#c48a4a",coat2:"#d9a96c",accent:"#ecd0a0",muzzle:"#e4c08d",nose:"#241a14",fluffy:.25,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.8},{id:"golden",name:"Golden Retriever",size:.9,length:1.02,girth:1.06,leg:.98,ear:"floppy",earSize:1.05,tail:"feather",coat:"#d5a25e",coat2:"#e6bd82",accent:"#f3dcb2",muzzle:"#efd3a2",nose:"#2a1d16",fluffy:.85,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.72},{id:"owczarek",name:"Owczarek niemiecki",size:1,length:1.04,girth:1.04,leg:1.05,ear:"pointy",earSize:1,tail:"saber",coat:"#a77440",coat2:"#4c3423",accent:"#d8b17c",muzzle:"#30241d",nose:"#17120f",fluffy:.45,saddle:!0,mask:!1,socks:!1,flat:!1,tug:1.02},{id:"husky",name:"Husky",size:.9,length:1,girth:1,leg:1.02,ear:"pointy",earSize:.9,tail:"curl",coat:"#707b87",coat2:"#3d454e",accent:"#f2efe8",muzzle:"#f6f3ed",nose:"#1a1716",fluffy:.85,saddle:!0,mask:!0,socks:!0,flat:!1,tug:1.25},{id:"border",name:"Border Collie",size:.84,length:1,girth:.95,leg:1.02,ear:"semi",earSize:.85,tail:"feather",coat:"#25272a",coat2:"#151719",accent:"#f1eee6",muzzle:"#f4f1eb",nose:"#141212",fluffy:.65,saddle:!1,mask:!0,socks:!0,flat:!1,tug:1.18},{id:"beagle",name:"Beagle",size:.7,length:1.04,girth:1.02,leg:.84,ear:"floppy",earSize:1.25,tail:"saber",coat:"#b5763c",coat2:"#392a20",accent:"#f2ede2",muzzle:"#f6f1e7",nose:"#211915",fluffy:.2,saddle:!0,mask:!1,socks:!0,flat:!1,tug:1},{id:"corgi",name:"Corgi",size:.66,length:1.12,girth:1.14,leg:.66,ear:"pointy",earSize:1.25,tail:"pom",coat:"#d08a42",coat2:"#ebd7b8",accent:"#f8f1e4",muzzle:"#faf4e9",nose:"#201916",fluffy:.6,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.8},{id:"jamnik",name:"Jamnik",size:.62,length:1.38,girth:.9,leg:.6,ear:"floppy",earSize:1.3,tail:"straight",coat:"#70452d",coat2:"#523120",accent:"#b98254",muzzle:"#a56e44",nose:"#1d1511",fluffy:.15,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.65},{id:"pudel",name:"Pudel miniaturowy",size:.72,length:.96,girth:.9,leg:1.02,ear:"floppy",earSize:1.15,tail:"pom",coat:"#e6d8c4",coat2:"#d2bfa8",accent:"#faf5ec",muzzle:"#f2e7d7",nose:"#231c19",fluffy:1,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.72},{id:"buldog",name:"Buldog francuski",size:.7,length:.9,girth:1.24,leg:.82,ear:"bat",earSize:1.15,tail:"pom",coat:"#c9a17a",coat2:"#e4cfb4",accent:"#f4e9d8",muzzle:"#3d3531",nose:"#171312",fluffy:.15,saddle:!1,mask:!0,socks:!1,flat:!0,tug:.45},{id:"shih",name:"Shih tzu",size:.62,length:.92,girth:1.04,leg:.78,ear:"floppy",earSize:1.12,tail:"pom",coat:"#eee6d8",coat2:"#d3c3ab",accent:"#fffdf8",muzzle:"#e3d6c3",nose:"#211a18",fluffy:1,saddle:!1,mask:!1,socks:!1,flat:!0,tug:.42},{id:"chocolate",name:"Labrador czekoladowy",size:.84,length:1,girth:1.06,leg:.98,ear:"floppy",earSize:1,tail:"straight",coat:"#5f3c29",coat2:"#7c5238",accent:"#b38259",muzzle:"#ae7d54",nose:"#150f0d",fluffy:.25,saddle:!1,mask:!1,socks:!1,flat:!1,tug:.82}],ih=["Burek","Łatek","Luna","Bella","Figa","Tosia","Rocky","Bruno","Fifi","Oreo","Kropka","Maksio","Daisy","Nala","Gucio","Lola","Milo","Szarik","Reksio","Piorun","Czekolada","Puszek","Mokka","Frytka","Bąbel","Saba","Kubuś","Pestka","Rudi","Węgielek"],lu={Burek:{acc:"Burka",g:"m"},Łatek:{acc:"Łatka",g:"m"},Luna:{acc:"Lunę",g:"f"},Bella:{acc:"Bellę",g:"f"},Figa:{acc:"Figę",g:"f"},Tosia:{acc:"Tosię",g:"f"},Rocky:{acc:"Rocky'ego",g:"m"},Bruno:{acc:"Bruna",g:"m"},Fifi:{acc:"Fifi",g:"f"},Oreo:{acc:"Oreo",g:"m"},Kropka:{acc:"Kropkę",g:"f"},Maksio:{acc:"Maksia",g:"m"},Daisy:{acc:"Daisy",g:"f"},Nala:{acc:"Nalę",g:"f"},Gucio:{acc:"Gucia",g:"m"},Lola:{acc:"Lolę",g:"f"},Milo:{acc:"Milo",g:"m"},Szarik:{acc:"Szarika",g:"m"},Reksio:{acc:"Reksia",g:"m"},Piorun:{acc:"Pioruna",g:"m"},Czekolada:{acc:"Czekoladę",g:"f"},Puszek:{acc:"Puszka",g:"m"},Mokka:{acc:"Mokkę",g:"f"},Frytka:{acc:"Frytkę",g:"f"},Bąbel:{acc:"Bąbla",g:"m"},Saba:{acc:"Sabę",g:"f"},Kubuś:{acc:"Kubusia",g:"m"},Pestka:{acc:"Pestkę",g:"f"},Rudi:{acc:"Rudiego",g:"m"},Węgielek:{acc:"Węgielka",g:"m"}};function ri(n){return lu[n]?.acc??n}function eo(n,e,t){return lu[n]?.g==="f"?t:e}const sh=[{label:"Spokojny",desc:"Lubi równy krok i spokojne otoczenie.",tug:.82,poop:1},{label:"Ciekawski",desc:"Węszy w każdą stronę i sprawdza każdy krzak.",tug:1.14,poop:1.05},{label:"Energiczny",desc:"Rwie do przodu, więc trzymaj smycz pewnie.",tug:1.3,poop:.95},{label:"Pieszczoch",desc:"Trzyma się blisko nogi i szuka głaskania.",tug:.72,poop:1.1},{label:"Wędrowiec",desc:"Co chwilę zmienia kierunek, jakby miał plan.",tug:1.2,poop:1},{label:"Nieśmiały",desc:"Potrzebuje spokojnego tempa i łagodnego głosu.",tug:.68,poop:1.15}],cs=[{id:0,name:"Pani Kowalska",short:"Pani Kowalska",gen:"Pani Kowalskiej",houseNo:"2",x:-44,doorOffset:-1.25,wallColor:"#f2dfc6",roof:"clay",doorColor:"#2e6a60",shutterColor:"#3c6b60",fenceColor:"#f4eee2"},{id:1,name:"Pan Marek",short:"Pan Marek",gen:"Pana Marka",houseNo:"4",x:-28,doorOffset:1.25,wallColor:"#efd9be",roof:"grey",doorColor:"#7b3b2d",shutterColor:"#70463a",fenceColor:"#e9e2d4"},{id:2,name:"Rodzina Nowaków",short:"Pani Nowak",gen:"Pani Nowak",houseNo:"6",x:-12,doorOffset:-1.25,wallColor:"#f1e1c8",roof:"clay",doorColor:"#274f6b",shutterColor:"#365a70",fenceColor:"#f5efe5"},{id:3,name:"Pani Basia",short:"Pani Basia",gen:"Pani Basi",houseNo:"8",x:4,doorOffset:1.25,wallColor:"#d5dfc8",roof:"grey",doorColor:"#8a4b2f",shutterColor:"#516a4a",fenceColor:"#f0eadf"},{id:4,name:"Pan Tomek",short:"Pan Tomek",gen:"Pana Tomka",houseNo:"10",x:20,doorOffset:-1.25,wallColor:"#efd3c2",roof:"clay",doorColor:"#38624b",shutterColor:"#6d4a3a",fenceColor:"#f3ede2"},{id:5,name:"Pani Ola",short:"Pani Ola",gen:"Pani Oli",houseNo:"12",x:36,doorOffset:1.25,wallColor:"#d6e0e3",roof:"grey",doorColor:"#b1672f",shutterColor:"#3f5e74",fenceColor:"#f6f1e7"},{id:6,name:"Pan Jacek",short:"Pan Jacek",gen:"Pana Jacka",houseNo:"14",x:51,doorOffset:-1.25,wallColor:"#f3e7d0",roof:"clay",doorColor:"#5b3a5e",shutterColor:"#5e4a69",fenceColor:"#f1ebde"}],na=[{id:"fontanna",name:"Fontanna",area:"Plac Fontanny",x:-33,z:-34,radius:8.2,markerY:.1,icon:"fontanna"},{id:"staw",name:"Staw Łabędzi",area:"Staw Łabędzi",x:-39.6,z:-21,radius:4.6,markerY:.1,icon:"staw"},{id:"plac",name:"Plac Zabaw",area:"Plac Zabaw",x:-19.1,z:-45.1,radius:5.6,markerY:.1,icon:"plac"},{id:"wybieg",name:"Psi Wybieg",area:"Psi Wybieg",x:-46.2,z:-45,radius:5.8,markerY:.1,icon:"wybieg"}],la=[{id:"shoes",name:"Buty biegowe",icon:"👟",tag:"TEMPO",desc:"Lżejszy krok i szybsze tempo spaceru.",effect:"+11% prędkości",costs:[70,160,300,480],color:"#e39a31"},{id:"capacity",name:"Dodatkowa smycz",icon:"🦮",tag:"PAKIET",desc:"Zabieraj na spacer o jednego psa więcej.",effect:"+1 pies w pakiecie",costs:[120,290],color:"#258078"},{id:"treats",name:"Smaczki trenera",icon:"🦴",tag:"OPANOWANIE",desc:"Psy mniej ciągną w różne strony i wolniej tracisz tempo.",effect:"−18% ciągnięcia",costs:[60,150,280],color:"#c46345"},{id:"bags",name:"Worek na odpady",icon:"🧤",tag:"NAPIWKI",desc:"Większy zasięg sprzątania i wyższy napiwek za każdą kupę.",effect:"+2 zł napiwku, +0,25 m zasięgu",costs:[50,130,250],color:"#748646"},{id:"marketing",name:"Wizytówki u sąsiadów",icon:"📣",tag:"STAWKA",desc:"Sąsiedzi płacą więcej za każde zlecenie.",effect:"+12% wynagrodzenia",costs:[90,210,380],color:"#84599e"}],D_={shoes:0,capacity:0,treats:0,bags:0,marketing:0},sn={startCash:30,speedBase:4.15,maxAds:4,packBonusPerDog:.15,packSlowPerDog:.14,incidentPenalty:.08,baseTip:3,bagsTip:2,bagsRadius:.25};function Kt(n){return`${Math.round(n)} zł`}function U_(n){return n===1?"1 pies":n>=2&&n<=4?`${n} psy`:`${n} psów`}const N_={asphalt:"asphalt",pavers:"pavers",grass:"grass",gravel:"gravel",plaster:"plaster",roofClay:"roof_clay",roofGrey:"roof_grey",bark:"bark",wood:"wood",brick:"brick",concrete:"concrete"};async function F_(n,e=()=>{}){const i="./".endsWith("/")?"./":".//",s=new Xd,r=Math.min(8,n.capabilities.getMaxAnisotropy()),a={},o=[];let l=0,c=0;for(const[h,u]of Object.entries(N_)){a[h]={};for(const f of["diff","nor","arm"]){l+=1;const d=`${i}textures/${u}_${f}.jpg`;o.push(s.loadAsync(d).then(g=>{g.wrapS=g.wrapT=$s,g.anisotropy=r,g.colorSpace=f==="diff"?Ht:Yn,g.name=`${h}_${f}`,a[h][f]=g}).catch(g=>{console.warn(`Nie udało się wczytać tekstury ${d}`,g),a[h][f]=null}).finally(()=>{c+=1,e(c/l)}))}}return await Promise.all(o),a}function Xs(n,e=1,t=1,i=0,s=0,r=0){if(!n)return null;const a=n.clone();return a.repeat.set(e,t),a.rotation=i,a.offset.set(s,r),a.needsUpdate=!0,a}function At(n,e,t={}){const i=n[e]||{},s=t.repeat?.[0]??1,r=t.repeat?.[1]??1,a=t.rotation??0,o=t.offset?.[0]??0,l=t.offset?.[1]??0,c=t.normalScale??1,h=new je({map:Xs(i.diff,s,r,a,o,l),normalMap:Xs(i.nor,s,r,a,o,l),roughnessMap:Xs(i.arm,s,r,a,o,l),color:t.color??16777215,roughness:t.roughness??1,metalness:t.metalness??0,normalScale:new ge(c,c),side:t.side??Jn,transparent:t.transparent??!1,opacity:t.opacity??1,envMapIntensity:t.envMapIntensity??.75});return t.polygonOffset&&(h.polygonOffset=!0,h.polygonOffsetFactor=-1,h.polygonOffsetUnits=-1),h}function Se(n,e=.8,t=0,i={}){return new je({color:n,roughness:e,metalness:t,...i})}function z_(n,e=.35,t=.4,i={}){return new aa({color:n,roughness:e,metalness:t,clearcoat:.8,clearcoatRoughness:.12,envMapIntensity:1.15,...i})}function kn(n=1234567){let e=n>>>0;return()=>{e+=1831565813;let t=e;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Dt(n,e,t,i={}){const s=document.createElement("canvas");s.width=n,s.height=e;const r=s.getContext("2d");t(r,n,e);const a=new Vh(s);return i.srgb!==!1&&(a.colorSpace=Ht),i.wrap&&(a.wrapS=a.wrapT=$s),a.anisotropy=i.anisotropy??4,a.needsUpdate=!0,a}const to=new Map;function O_(n,e,t=700,i=1){const s=`${n}_${e}_${t}_${i}`;if(to.has(s))return to.get(s);const r=Dt(256,256,(a,o,l)=>{a.fillStyle=n,a.fillRect(0,0,o,l);const c=kn(i*7919+13);for(let h=0;h<t;h++){const u=c()*o,f=c()*l,d=4+c()*11,g=(c()-.5)*3;a.strokeStyle=c()>.42?e:n,a.globalAlpha=.12+c()*.3,a.lineWidth=.8+c()*1.1,a.beginPath(),a.moveTo(u,f),a.quadraticCurveTo(u+g,f+d*.5,u+g*1.5,f+d),a.stroke()}a.globalAlpha=1},{wrap:!0});return to.set(s,r),r}function Br(n,e,t,i,s=.035,r=.92){const a=O_(n,e,t,i);return new je({map:a,bumpMap:a,bumpScale:s,roughness:r,metalness:0,color:16777215,envMapIntensity:.35})}let Hr=null;function rh(){return Hr||(Hr=Dt(256,256,(n,e,t)=>{n.fillStyle="#8a8a8a",n.fillRect(0,0,e,t);const i=kn(4242);for(let s=0;s<1500;s++){const r=i()*e,a=i()*t,o=2+i()*6,l=90+Math.floor(i()*140);n.fillStyle=`rgba(${l},${l},${l},${.35+i()*.35})`,n.beginPath(),n.ellipse(r,a,o,o*(.45+i()*.4),i()*Math.PI,0,Math.PI*2),n.fill()}},{srgb:!1,wrap:!0}),Hr)}function k_(n,e={}){return Dt(256,64,(t,i,s)=>{t.fillStyle=e.bg??"#f6f4ee",t.fillRect(0,0,i,s),t.strokeStyle="#1b2a5c",t.lineWidth=5,t.strokeRect(4,4,i-8,s-8),e.eu!==!1&&(t.fillStyle="#1e4ea6",t.fillRect(8,8,36,s-16),t.fillStyle="#ffd84a",t.font="700 22px Arial",t.textAlign="center",t.fillText("PL",26,40)),t.fillStyle="#1b1d26",t.font="800 40px Arial",t.textAlign="center",t.textBaseline="middle",t.fillText(n,i/2+16,s/2+3)})}let Gr=null;function B_(){return Gr||(Gr=Dt(256,128,(n,e,t)=>{n.clearRect(0,0,e,t);const i=kn(9001);for(let s=0;s<22;s++){const r=34+i()*(e-68),a=52+i()*38,o=24+i()*30,l=n.createRadialGradient(r,a,2,r,a,o);l.addColorStop(0,"rgba(255,255,255,0.5)"),l.addColorStop(.55,"rgba(255,255,255,0.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=l,n.beginPath(),n.arc(r,a,o,0,Math.PI*2),n.fill()}}),Gr)}const Ds=new L;function pn(n,e,t,i,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ds.copy(e),Ds[i]=0,Ds.normalize();const c=.5*a/(a+o),h=1-Ds.angleTo(n)/l;return Math.sign(Ds[t])===1?h*c:o/(a+o)+c+c*(1-h)}class nt extends gt{constructor(e=1,t=1,i=1,s=2,r=.1){const a=s*2+1;if(r=Math.min(e/2,t/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:s,radius:r},a===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const l=new L,c=new L,h=new L(e,t,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new L,m=.5/a;for(let p=0,b=0;p<u.length;p+=3,b+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[b+0]=pn(_,c,"z","y",r,i),d[b+1]=1-pn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[b+0]=1-pn(_,c,"z","y",r,i),d[b+1]=1-pn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[b+0]=1-pn(_,c,"x","z",r,e),d[b+1]=pn(_,c,"z","x",r,i);break;case 3:_.set(0,-1,0),d[b+0]=1-pn(_,c,"x","z",r,e),d[b+1]=1-pn(_,c,"z","x",r,i);break;case 4:_.set(0,0,1),d[b+0]=1-pn(_,c,"x","y",r,e),d[b+1]=1-pn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[b+0]=pn(_,c,"x","y",r,e),d[b+1]=1-pn(_,c,"y","x",r,t);break}}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.segments,e.radius)}}function Vr(n,e,t){let i=!1;for(let s=0;s<t.length;s++){const r=t[s];if(!r.off)if(r.type==="circle"){const a=n.x-r.x,o=n.z-r.z,l=r.r+e,c=a*a+o*o;if(c<l*l){const h=Math.sqrt(c);if(h>1e-5){const u=l-h;n.x+=a/h*u,n.z+=o/h*u}else n.x+=l;i=!0}}else{const a=Math.max(r.minX,Math.min(n.x,r.maxX)),o=Math.max(r.minZ,Math.min(n.z,r.maxZ)),l=n.x-a,c=n.z-o,h=l*l+c*c;if(h<e*e){if(h>1e-8){const u=Math.sqrt(h),f=e-u;n.x+=l/u*f,n.z+=c/u*f}else{const u=n.x-r.minX,f=r.maxX-n.x,d=n.z-r.minZ,g=r.maxZ-n.z,_=Math.min(u,f,d,g);_===u?n.x=r.minX-e:_===f?n.x=r.maxX+e:_===d?n.z=r.minZ-e:n.z=r.maxZ+e}i=!0}}}return i}const Wr=new L(.44,.72,.52).normalize();function H_(n,e,t){const i=[],s=[],r=kn(778899),a=new gt(1,1,1),o=new mt(1,18,14),l=Xs(rh(),3,3),c=(U,k=.93)=>new je({color:U,roughness:k,metalness:0,bumpMap:l,bumpScale:.09,envMapIntensity:.35}),h=Xs(rh(),5,2),u={grass:At(t,"grass",{repeat:[40,40],color:13623465,normalScale:.85}),road:At(t,"asphalt",{repeat:[30,2.2],color:9409176,normalScale:1,roughness:1}),sidewalk:At(t,"pavers",{repeat:[42,1.08],color:15920095,normalScale:.9}),walkway:At(t,"pavers",{repeat:[1.15,4.2],color:15920095,normalScale:.9}),lot:At(t,"asphalt",{repeat:[6.5,5.4],color:9014418,normalScale:1}),path:At(t,"gravel",{repeat:[1,1],color:15984855,normalScale:.9,side:St,polygonOffset:!0}),plaza:At(t,"concrete",{repeat:[7,7],color:14076603,rotation:.35}),concrete:At(t,"concrete",{repeat:[2,2],color:13354942}),stone:At(t,"concrete",{repeat:[2.5,2.5],color:12893873,normalScale:1.15}),curb:At(t,"concrete",{repeat:[28,.25],color:13947078}),brick:At(t,"brick",{repeat:[3,1.5],color:14532530}),roofClay:At(t,"roofClay",{repeat:[4.5,1.7],color:16115935,normalScale:1.1}),roofGrey:At(t,"roofGrey",{repeat:[4.5,1.7],color:13225162,normalScale:1.1}),bark:At(t,"bark",{repeat:[1,2],color:13482145,normalScale:1.1}),wood:At(t,"wood",{repeat:[2,1],color:14200969}),benchWood:At(t,"wood",{repeat:[1.6,.7],color:14727050}),hedge:new je({color:4023603,roughness:.95,bumpMap:h,bumpScale:.13,envMapIntensity:.3}),leafA:c(4615985),leafB:c(5537593),leafC:c(6524739),leafD:c(4022832),leafWarm:c(8097086),trim:Se(15525077,.62),frame:Se(15855075,.55),glass:new aa({color:2045763,roughness:.07,metalness:.28,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.55}),warmGlass:new aa({color:12094290,roughness:.16,metalness:.15,clearcoat:1,clearcoatRoughness:.08,emissive:7226133,emissiveIntensity:.38,envMapIntensity:.85}),iron:Se(2042406,.55,.45),metal:Se(10133923,.35,.75),chrome:Se(14146524,.18,.9),brass:Se(12950083,.3,.8),terracotta:Se(11887939,.86),soil:Se(4994856,.96),lineWhite:Se(15657178,.78),lineYellow:Se(15053884,.75),lampGlow:Se(16770221,.4,0,{emissive:16760418,emissiveIntensity:1.25}),darkGreen:Se(1522994,.62),brandAmber:Se(15771179,.55),shopCream:Se(15787730,.8),red:Se(12864053,.6),yellow:Se(15382079,.58),teal:Se(2195581,.5,.15),blue:Se(2909852,.52,.15),sand:new je({color:14138764,roughness:.97,envMapIntensity:.3}),mulch:new je({color:8084030,roughness:.98,envMapIntensity:.25}),waterPipe:Se(13156520,.9)},f=(U,k,O,W=0,N=0,V=0,Y=!1,X=!0)=>{const F=new Ze(k,O);return F.position.set(W,N,V),F.castShadow=Y,F.receiveShadow=X,U.add(F),F},d=(U,k,O,W,N,V=0,Y=0,X=0,F={})=>{const Z=new Ze(a,k);return Z.scale.set(O,W,N),Z.position.set(V,Y,X),F.rot&&Z.rotation.set(F.rot[0],F.rot[1],F.rot[2]),Z.castShadow=F.cast??!1,Z.receiveShadow=F.recv??!0,U.add(Z),Z},g=(U,k,O,W,N,V,Y=0,X=0,F=0,Z={})=>{const te=new Ze(new $t(O,W,N,V,1,Z.open??!1),k);return te.position.set(Y,X,F),Z.rot&&te.rotation.set(Z.rot[0],Z.rot[1],Z.rot[2]),te.castShadow=Z.cast??!1,te.receiveShadow=Z.recv??!0,U.add(te),te},_=(U,k,O,W,N,V=0,Y=0,X=0,F={})=>{const Z=new Ze(o,k);return Z.scale.set(O,W,N),Z.position.set(V,Y,X),F.rot&&Z.rotation.set(F.rot[0],F.rot[1],F.rot[2]),Z.castShadow=F.cast??!0,Z.receiveShadow=F.recv??!0,U.add(Z),Z},m=(U,k,O,W,N,V,Y=0,X=0,F=0,Z={})=>{const te=new Ze(new nt(O,W,N,4,V),k);return te.position.set(Y,X,F),Z.rot&&te.rotation.set(Z.rot[0],Z.rot[1],Z.rot[2]),te.castShadow=Z.cast??!0,te.receiveShadow=Z.recv??!0,U.add(te),te},p=(U,k,O,W,N,V,Y=8,X=!0)=>{const F=new L().subVectors(W,O),Z=F.length(),te=new Ze(new $t(V,N,Z,Y),k);return te.position.copy(O).addScaledVector(F,.5),te.quaternion.setFromUnitVectors(new L(0,1,0),F.normalize()),te.castShadow=X,te.receiveShadow=!0,U.add(te),te},b=(U,k,O,W,N="")=>{const V={type:"box",minX:U,maxX:k,minZ:O,maxZ:W,tag:N};return i.push(V),V},x=(U,k,O,W="")=>{const N={type:"circle",x:U,z:k,r:O,tag:W};return i.push(N),N},y=(U,k,O,W,N,V,Y={})=>{const X=Y.y??0;for(let F=0;F<N;F++){const Z=r()*Math.PI*2,te=Math.sqrt(r());s.push({x:U+Math.cos(Z)*O*te,z:k+Math.sin(Z)*W*te,y:X+.16+r()*.16,s:.045+r()*.04,color:V[Math.floor(r()*V.length)]})}if(Y.bed!==!1){const F=_(n,u.hedge,O*.95,.12,W*.95,U,X+.06,k,{cast:!1});F.receiveShadow=!0;const Z=_(n,u.soil,O,.08,W,U,X+.03,k,{cast:!1});Z.position.y=X+.025}},T={topColor:{value:new Pe("#3f80cf")},horizonColor:{value:new Pe("#d9e8f2")},lowColor:{value:new Pe("#c2d4dc")},sunColor:{value:new Pe("#fff1cf")},sunDir:{value:Wr.clone()}},A=new On({uniforms:T,side:qt,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 topColor;
      uniform vec3 horizonColor;
      uniform vec3 lowColor;
      uniform vec3 sunColor;
      uniform vec3 sunDir;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, -0.25, 1.0);
        float t = pow(max(h, 0.0), 0.52);
        vec3 col = mix(horizonColor, topColor, t);
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += sunColor * pow(sd, 900.0) * 1.8;
        col += sunColor * pow(sd, 14.0) * 0.16;
        col = mix(col, lowColor, smoothstep(0.02, -0.22, h));
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `}),w=new Ze(new mt(260,32,18),A);w.frustumCulled=!1,w.renderOrder=-10,n.add(w);const v=B_(),M=kn(5511);for(let U=0;U<13;U++){const k=U/13*Math.PI*2+M()*.35,O=105+M()*75,W=new _s({map:v,transparent:!0,opacity:.42+M()*.3,depthWrite:!1,fog:!1,color:16777215}),N=new er(W);N.position.set(Math.cos(k)*O,42+M()*34,Math.sin(k)*O);const V=38+M()*36;N.scale.set(V,V*.4,1),N.renderOrder=-8,n.add(N)}const S=new $d(14281727,7827804,.92);n.add(S);const C=new Ic(16773330,2.65);C.castShadow=!0,C.shadow.mapSize.set(2048,2048),C.shadow.camera.left=-34,C.shadow.camera.right=34,C.shadow.camera.top=34,C.shadow.camera.bottom=-34,C.shadow.camera.near=1,C.shadow.camera.far=160,C.shadow.bias=-35e-5,C.shadow.normalBias=.035,C.shadow.radius=2.2,n.add(C),n.add(C.target);const D=new Ic(12441599,.35);D.position.set(-25,30,-35),n.add(D),n.fog=new Cl(12966374,.0049);try{const U=new hl(e),k=new Hh,O=new Ze(new mt(60,24,12),A);k.add(O);const W=new Ze(new _t(200,200),new jt({color:7633762}));W.rotation.x=-Math.PI/2,W.position.y=-2,k.add(W);const N=U.fromScene(k,.02,.1,150);n.environment=N.texture,n.environmentIntensity=.72,U.dispose(),O.geometry.dispose(),W.geometry.dispose(),W.material.dispose()}catch(U){console.warn("Nie udało się wygenerować środowiska PBR",U)}const z=(U,k)=>{C.target.position.set(U,0,k),C.position.set(U+Wr.x*70,Wr.y*70,k+Wr.z*70),C.target.updateMatrixWorld()};return z(0,0),{scene:n,renderer:e,assets:t,colliders:i,flowerData:s,rng:r,mats:u,unitBox:a,unitSphere:o,mesh:f,box:d,cyl:g,sphere:_,rbox:m,limb:p,addBoxCol:b,addCircleCol:x,addFlowerPatch:y,updateSun:z,sun:C,hemi:S,sky:w,skyMat:A,skyUniforms:T}}const Jt={x:-33,z:-34,r:8.9,ringR:7.45};function Us(n,e,t,i,s,r={}){const a=!!r.closed,o=r.samples??84,l=new Nl(e.map(b=>new L(b[0],0,b[1])),a,"centripetal");l.arcLengthDivisions=240;const c=[],h=[],u=[],f=t/2;let d=0,g=null;const _=new L;for(let b=0;b<=o;b++){const x=b/o,y=l.getPointAt(x),T=l.getTangentAt(x);if(_.set(-T.z,0,T.x).normalize(),g&&(d+=y.distanceTo(g)),g=y,c.push(y.x+_.x*f,i,y.z+_.z*f,y.x-_.x*f,i,y.z-_.z*f),h.push(0,d/1.45,t/1.45,d/1.45),b>0){const A=(b-1)*2,w=A+1,v=b*2,M=v+1;u.push(A,v,w,w,v,M)}}const m=new Rt;m.setAttribute("position",new Ke(c,3)),m.setAttribute("uv",new Ke(h,2)),m.setIndex(u),m.computeVertexNormals();const p=n.mesh(n.scene,m,s,0,0,0,!1,!0);return p.renderOrder=1,p}function G_(){return Dt(1024,160,(n,e,t)=>{n.fillStyle="#173d32",n.fillRect(0,0,e,t),n.strokeStyle="#e9b04a",n.lineWidth=6,n.strokeRect(9,9,e-18,t-18),n.fillStyle="#f3c462";const i=96,s=96;n.beginPath(),n.ellipse(i,s+12,24,20,0,0,Math.PI*2),n.fill();for(const[r,a,o]of[[-26,-14,10],[-9,-27,10],[9,-27,10],[26,-14,10]])n.beginPath(),n.ellipse(i+r,s+a,o,o*1.2,0,0,Math.PI*2),n.fill();n.fillStyle="#f6efe1",n.textAlign="left",n.textBaseline="middle",n.font='700 70px "Fraunces Variable", Georgia, serif',n.fillText("Park Czterech Łap",160,76),n.fillStyle="#e9b04a",n.font='700 21px "Manrope Variable", Arial, sans-serif',n.fillText("OSIEDLE ZIELONE WZGÓRZE  •  EST. 1998",164,128)})}function V_(){return Dt(128,128,(n,e,t)=>{n.fillStyle="#1d5da8",n.beginPath(),n.roundRect(4,4,e-8,t-8,12),n.fill(),n.strokeStyle="#f7f7f2",n.lineWidth=5,n.stroke(),n.fillStyle="#f7f7f2",n.beginPath(),n.moveTo(64,18),n.lineTo(112,104),n.lineTo(16,104),n.closePath(),n.fill(),n.fillStyle="#1a1c20",n.beginPath(),n.arc(64,50,7,0,Math.PI*2),n.fill(),n.lineWidth=6,n.strokeStyle="#1a1c20",n.lineCap="round",n.beginPath(),n.moveTo(64,59),n.lineTo(62,78),n.lineTo(53,95),n.moveTo(62,78),n.lineTo(73,95),n.moveTo(63,63),n.lineTo(50,72),n.moveTo(63,63),n.lineTo(77,70),n.stroke(),n.fillStyle="#1a1c20";for(let i=0;i<4;i++)n.fillRect(40+i*13,97,8,4)})}function W_(){return Dt(128,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.fillStyle="#3b3a38",n.beginPath(),n.arc(64,64,61,0,Math.PI*2),n.fill(),n.strokeStyle="#5b5954",n.lineWidth=4,n.beginPath(),n.arc(64,64,54,0,Math.PI*2),n.stroke(),n.strokeStyle="#2b2a28",n.lineWidth=3;for(let i=-3;i<=3;i++)n.beginPath(),n.moveTo(64+i*12,22),n.lineTo(64+i*12,106),n.stroke();n.beginPath(),n.arc(64,64,20,0,Math.PI*2),n.stroke()})}function X_(n){const{scene:e,mats:t}=n,i=n.mesh(e,new _t(170,170),t.grass,0,0,0,!1,!0);i.rotation.x=-Math.PI/2,i.receiveShadow=!0;const s=n.mesh(e,new _t(140,8.6),t.road,0,.028,0,!1,!0);s.rotation.x=-Math.PI/2;for(const T of[-1,1])n.box(e,t.sidewalk,128,.09,3.08,0,.012,T*5.84,{recv:!0}),n.box(e,t.curb,128,.2,.2,0,.045,T*4.29,{recv:!0,cast:!0}),n.box(e,t.lineWhite,128,.012,.09,0,.041,T*3.68,{recv:!0});n.box(e,t.lineWhite,128,.012,.09,0,.041,-3.68,{recv:!0});const r=[-17.5,40.6];for(let T=-62;T<=62;T+=5.2)r.some(A=>Math.abs(T-A)<3.4)||n.box(e,t.lineWhite,2.25,.012,.13,T,.041,0,{recv:!0});for(const T of r){for(let A=-3.3;A<=3.31;A+=1.1)n.box(e,t.lineWhite,3.35,.012,.56,T,.042,A,{recv:!0});n.box(e,t.lineWhite,.32,.012,3.5,T-3.1,.041,2.05,{recv:!0}),n.box(e,t.lineWhite,.32,.012,3.5,T+3.1,.041,-2.05,{recv:!0})}const a=new je({map:W_(),transparent:!0,roughness:.62,metalness:.5,depthWrite:!1});for(const[T,A]of[[-7,1.15],[9,-1.2],[27,1.2],[50,-1.1]]){const w=n.mesh(e,new ci(.37,24),a,T,.043,A,!1,!1);w.rotation.x=-Math.PI/2}const o=new je({map:V_(),roughness:.55,metalness:.15}),l=(T,A,w)=>{const v=new Be;v.position.set(T,0,A),v.rotation.y=w,e.add(v),n.cyl(v,t.metal,.034,.04,2.75,8,0,1.4,0,{cast:!0}),n.box(v,t.frame,.62,.62,.035,0,2.72,.025,{cast:!0});const M=n.mesh(v,new _t(.56,.56),o,0,2.72,.047,!1,!1);M.castShadow=!1,n.addCircleCol(T,A,.13,"sign")};for(const T of r)l(T-3.8,4.92,0),l(T+3.8,-4.92,Math.PI);const c=new gt(.034,1.05,.034),h=(T,A,w,v,M={})=>{const S=w-T,C=v-A,D=Math.hypot(S,C),z=new Be;z.position.set((T+w)/2,0,(A+v)/2),z.rotation.y=Math.atan2(-C,S),e.add(z),n.box(z,t.stone,D,.34,.32,0,.17,0,{cast:!0}),n.box(z,t.iron,D,.07,.055,0,1.5,0,{cast:!0}),n.box(z,t.iron,D,.05,.05,0,.43,0,{});const U=Math.max(2,Math.round(D/.34)),k=new Pl(c,t.iron,U),O=new at;for(let W=0;W<U;W++){const N=-D/2+(W+.5)*(D/U);O.makeTranslation(N,.96,0),k.setMatrixAt(W,O)}if(k.instanceMatrix.needsUpdate=!0,k.castShadow=!0,k.receiveShadow=!0,z.add(k),M.pillars!==!1){const W=Math.max(1,Math.round(D/10));for(let N=0;N<=W;N++){if(!M.ends&&(N===0||N===W))continue;const V=-D/2+N/W*D;n.box(z,t.stone,.5,1.72,.5,V,.86,0,{cast:!0}),n.box(z,t.concrete,.62,.13,.62,V,1.78,0,{cast:!0}),n.sphere(z,t.concrete,.18,.15,.18,V,1.96,0,{cast:!0})}}M.collider!==!1&&(Math.abs(S)<.01?n.addBoxCol(T-.22,T+.22,Math.min(A,v),Math.max(A,v),"park-fence"):n.addBoxCol(Math.min(T,w),Math.max(T,w),A-.22,A+.22,"park-fence"))};h(-56,-8.55,-20.55,-8.55,{ends:!0,pillars:!1}),h(-14.45,-8.55,-9.55,-8.55,{ends:!0,pillars:!1}),h(-9.55,-8.55,-9.55,-56,{ends:!0}),h(-56,-8.55,-56,-56,{ends:!0,pillars:!1}),h(-56,-56,-9.55,-56,{ends:!0});const u=-8.55,f=[-20.55,-14.45];for(const T of f)n.box(e,t.stone,.86,.45,.86,T,.225,u,{cast:!0}),n.box(e,t.stone,.68,2.35,.68,T,1.6,u,{cast:!0}),n.box(e,t.concrete,.84,.16,.84,T,2.85,u,{cast:!0}),n.box(e,t.concrete,.62,.12,.62,T,2.98,u,{cast:!0}),n.box(e,t.iron,.3,.06,.3,T,3.08,u,{cast:!0}),n.sphere(e,t.lampGlow,.14,.17,.14,T,3.25,u,{cast:!1,recv:!1}),n.cyl(e,t.iron,.03,.21,.13,4,T,3.48,u,{rot:[0,Math.PI/4,0],cast:!0}),n.sphere(e,t.brass,.045,.05,.045,T,3.58,u,{cast:!1}),n.addCircleCol(T,u,.48,"gate");const d=new or(new L(f[0],2.98,u),new L(-17.5,3.82,u),new L(f[1],2.98,u)),g=n.mesh(e,new lr(d,28,.055,7,!1),t.iron,0,0,0,!0,!1);g.castShadow=!0;for(const T of[-19.2,-15.8])n.box(e,t.iron,.035,.42,.035,T,3.2,u,{});const _=G_(),m=new je({map:_,roughness:.62,metalness:.05});n.box(e,t.darkGreen,4.62,.72,.11,-17.5,2.99,u,{cast:!0});const p=n.mesh(e,new _t(4.52,.67),m,-17.5,2.99,u+.06,!1,!1),b=n.mesh(e,new _t(4.52,.67),m,-17.5,2.99,u-.06,!1,!1);b.rotation.y=Math.PI,p.castShadow=!1,b.castShadow=!1;const x=n.mesh(e,new ci(Jt.r,64),t.plaza,Jt.x,.05,Jt.z,!1,!0);x.rotation.x=-Math.PI/2;const y=[];for(let T=0;T<20;T++){const A=T/20*Math.PI*2;y.push([Jt.x+Math.cos(A)*Jt.ringR,Jt.z+Math.sin(A)*Jt.ringR])}return Us(n,y,2.4,.074,t.path,{closed:!0,samples:120}),Us(n,[[-17.5,-8.35],[-17.65,-11.6],[-19.3,-14.9],[-22.3,-18.2],[-24.8,-21.9],[-26.1,-25.3],[-27.55,-28.95]],2.7,.07,t.path,{samples:70}),Us(n,[[-38.15,-28.55],[-38.15,-25.1],[-38.75,-22],[-39.1,-18.7],[-39.9,-15.5],[-41.7,-12.6]],2.5,.07,t.path,{samples:60}),Us(n,[[-27.2,-38.68],[-25.2,-40.65],[-22.6,-42.2],[-20.4,-43.15],[-19.2,-43.95]],2.5,.07,t.path,{samples:44}),Us(n,[[-38.7,-38.8],[-41.5,-40.75],[-43.8,-42.55],[-45.1,-43.65],[-46.15,-44.2]],2.5,.07,t.path,{samples:44}),{ground:i,road:s,crosswalks:r,PLAZA:Jt}}const no={x:-33,z:-34},Xr={x:-47,z:-19,r:6};function $_(){return new On({transparent:!0,depthWrite:!1,side:St,uniforms:{time:{value:0},deepColor:{value:new Pe("#1e545d")},shallowColor:{value:new Pe("#71b0a4")},skyColor:{value:new Pe("#c2ddf0")},sunColor:{value:new Pe("#fff1cf")}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorld = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float time;
      uniform vec3 deepColor;
      uniform vec3 shallowColor;
      uniform vec3 skyColor;
      uniform vec3 sunColor;
      varying vec3 vWorld;
      void main() {
        vec2 p = vWorld.xz;
        float w1 = sin(p.x * 1.35 + time * 1.05) * 0.5 + sin(p.y * 1.9 - time * 0.8) * 0.5;
        float w2 = sin((p.x + p.y) * 2.7 + time * 1.65) * 0.5 + cos((p.x - p.y) * 3.3 - time * 1.2) * 0.5;
        vec3 n = normalize(vec3(w1 * 0.16, 1.0, w2 * 0.16));
        vec3 viewDir = normalize(cameraPosition - vWorld);
        float ndv = clamp(dot(viewDir, n), 0.0, 1.0);
        float fres = pow(1.0 - ndv, 2.1);
        vec3 base = mix(deepColor, shallowColor, smoothstep(-1.0, 1.0, w1 * 0.6 + w2 * 0.4));
        vec3 col = mix(base, skyColor, fres * 0.62);
        float sparkle = pow(max(0.0, w1 * 0.5 + w2 * 0.5), 5.0);
        col += sunColor * sparkle * 0.26;
        gl_FragColor = vec4(col, 0.95);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}function io(n,e){const t=new Be,i=new je({color:e,roughness:.85}),s=new je({color:15242030,roughness:.6});n.sphere(t,i,.26,.19,.42,0,.16,0,{cast:!0}),n.sphere(t,i,.15,.12,.22,0,.2,-.3,{cast:!0,rot:[-.5,0,0]});const r=n.cyl(t,i,.075,.1,.28,10,0,.34,.27,{cast:!0});r.rotation.x=.25,n.sphere(t,i,.13,.13,.14,0,.5,.33,{cast:!0});const a=n.mesh(t,new ls(.065,.18,10),s,0,.48,.49,!0,!1);a.rotation.x=Math.PI/2;const o=new je({color:1446416,roughness:.3});return n.sphere(t,o,.018,.018,.018,-.085,.54,.4,{cast:!1}),n.sphere(t,o,.018,.018,.018,.085,.54,.4,{cast:!1}),t}function q_(n){const{scene:e,mats:t}=n,i=kn(98765),s=$_(),r=new ci(1,48),a=(N,V,Y,X)=>{const F=n.mesh(e,r,s,N,V,Y,!1,!1);return F.scale.set(X,X,1),F.rotation.x=-Math.PI/2,F.renderOrder=2,F},o=no.x,l=no.z;n.cyl(e,t.stone,3.18,3.36,.62,48,o,.36,l,{cast:!0});const c=n.mesh(e,new li(3.14,.16,10,56),t.concrete,o,.7,l,!0,!0);c.rotation.x=Math.PI/2,c.scale.z=1,n.cyl(e,t.stone,2.9,2.9,.08,48,o,.1,l,{cast:!1}),a(o,.665,l,2.88);const h=new jt({color:15924223,transparent:!0,opacity:.22,depthWrite:!1}),u=n.mesh(e,new xn(2.68,2.86,56),h,o,.674,l,!1,!1);u.rotation.x=-Math.PI/2,n.cyl(e,t.stone,.92,1.08,.22,28,o,.23,l,{cast:!0}),n.cyl(e,t.concrete,.42,.6,.86,24,o,.76,l,{cast:!0}),n.cyl(e,t.stone,1.32,.94,.28,36,o,1.25,l,{cast:!0});const f=n.mesh(e,new li(1.28,.065,8,40),t.concrete,o,1.385,l,!0,!0);f.rotation.x=Math.PI/2,a(o,1.39,l,1.21),n.cyl(e,t.stone,.25,.36,.96,20,o,1.86,l,{cast:!0}),n.cyl(e,t.stone,1,.72,.24,32,o,2.44,l,{cast:!0});const d=n.mesh(e,new li(.97,.055,8,36),t.concrete,o,2.56,l,!0,!0);d.rotation.x=Math.PI/2,a(o,2.565,l,.89),n.cyl(e,t.stone,.09,.16,.34,14,o,2.76,l,{cast:!0}),n.sphere(e,t.concrete,.17,.19,.17,o,2.99,l,{cast:!0}),n.cyl(e,t.brass,.025,.06,.2,10,o,3.2,l,{cast:!0}),n.addCircleCol(o,l,3.38,"fountain");const g=new jt({color:15333119,transparent:!0,opacity:.5,depthWrite:!1}),_=new Be;e.add(_);const m=(N,V,Y,X,F,Z,te,ue,$,j=.032)=>{const se=new or(new L(N,V,Y),new L(X,F,Z),new L(te,ue,$)),ae=n.mesh(_,new lr(se,14,j,6,!1),g,0,0,0,!1,!1);return ae.renderOrder=3,ae};for(let N=0;N<8;N++){const V=N/8*Math.PI*2+.2,Y=Math.cos(V),X=Math.sin(V);m(o+Y*.12,3.18,l+X*.12,o+Y*1.28,4.12,l+X*1.28,o+Y*2.08,.74,l+X*2.08,.034)}for(let N=0;N<6;N++){const V=N/6*Math.PI*2+.5,Y=Math.cos(V),X=Math.sin(V);m(o+Y*.22,2.1,l+X*.22,o+Y*.72,2.32,l+X*.72,o+Y*1.1,1.46,l+X*1.1,.022)}const p=n.mesh(_,new $t(.035,.06,.8,10),g,o,3.55,l,!1,!1);p.renderOrder=3,n.sphere(_,g,.1,.14,.1,o,3.96,l,{cast:!1,recv:!1});const b=Xr.x,x=Xr.z,y=Xr.r;a(b,.086,x,y);const T=n.mesh(e,new xn(y-.02,y+.62,64),t.stone,b,.064,x,!1,!0);T.rotation.x=-Math.PI/2;const A=n.mesh(e,new xn(y-.55,y-.02,64),new jt({color:15333119,transparent:!0,opacity:.12,depthWrite:!1}),b,.092,x,!1,!1);A.rotation.x=-Math.PI/2;const w=new pa(1,1);for(let N=0;N<20;N++){const V=N/20*Math.PI*2+i()*.16,Y=y+.58+i()*.15,X=.24+i()*.24,F=n.sphere(e,N%3===0?t.concrete:t.stone,X*(1+i()*.4),X*.62,X,b+Math.cos(V)*Y,.1+X*.18,x+Math.sin(V)*Y,{cast:N%2===0});F.geometry=w,F.rotation.set(i()*.5,i()*Math.PI,i()*.4)}n.addCircleCol(b,x,y+.18,"pond");const v=new je({color:5211976,roughness:.72,side:St}),M=[[-45.4,-20.9,.42],[-48.9,-17.5,.36],[-46.2,-22.9,.34],[-50.6,-21.2,.44],[-45.2,-16.9,.3],[-49.8,-15.4,.35],[-44.4,-19.1,.27],[-48.4,-22.6,.3]];for(let N=0;N<M.length;N++){const[V,Y,X]=M[N],F=n.mesh(e,new ci(X,16,.35,Math.PI*2-.5),v,V,.1+N*.001,Y,!1,!0);if(F.rotation.x=-Math.PI/2,F.rotation.z=i()*Math.PI*2,N===1||N===4){const Z=new Be;Z.position.set(V,.13,Y);const te=new je({color:N===1?16037058:16180146,roughness:.7});for(let ue=0;ue<6;ue++){const $=ue/6*Math.PI*2,j=n.sphere(Z,te,.075,.035,.16,Math.cos($)*.08,.06,Math.sin($)*.08,{cast:!1});j.rotation.y=-$+Math.PI/2,j.rotation.x=-.45}n.sphere(Z,t.yellow,.06,.045,.06,0,.08,0,{cast:!1}),e.add(Z)}}const S=new $t(.018,.026,1.5,5),C=new je({color:6126654,roughness:.9}),D=new je({color:5913895,roughness:.9});for(const[N,V,Y]of[[-52.6,-15.6,9],[-51.8,-23.4,8],[-48.8,-13,7],[-42.6,-25,6]])for(let X=0;X<Y;X++){const F=N+(i()-.5)*1.3,Z=V+(i()-.5)*1.3,te=1+i()*.8,ue=n.mesh(e,S,C,F,.06+te*.45,Z,!1,!1);ue.scale.set(1,te/1.5,1),ue.rotation.z=(i()-.5)*.18,ue.rotation.x=(i()-.5)*.18,X%2===0&&n.cyl(e,D,.055,.055,.3,7,F+.02,.1+te*.86,Z,{cast:!1})}const z=[],U=io(n,16052452),k=io(n,15326402),O=io(n,10255706);for(const N of[U,k,O])N.userData.dynamic=!0;return e.add(U,k,O),z.push({g:U,r:2.2,speed:.085,phase:.4,dir:1,scale:1},{g:k,r:2.7,speed:-.07,phase:3.1,dir:-1,scale:.95},{g:O,r:1.5,speed:.06,phase:5,dir:1,scale:.72}),{waterMat:s,update:(N,V)=>{s.uniforms.time.value=V;const Y=.42+Math.sin(V*3.1)*.08;g.opacity=Y,p.scale.y=1+Math.sin(V*5.5)*.06;for(const X of z){const F=X.phase+V*X.speed,Z=b+Math.cos(F)*X.r,te=x+Math.sin(F)*X.r*.8;X.g.position.set(Z,.06+Math.sin(V*1.8+X.phase)*.018,te);const ue=-Math.sin(F)*X.r*X.speed,$=Math.cos(F)*X.r*.8*X.speed;X.g.rotation.y=Math.atan2(ue,$),X.g.rotation.z=Math.sin(V*1.3+X.phase)*.05,X.g.rotation.x=Math.sin(V*1.1+X.phase*2)*.04,X.g.scale.setScalar(X.scale)}},FOUNTAIN:no,POND:Xr}}const ca=[14966126,15764028,15976523,16052195,13199285,14832959,16099517],Y_=new nt(.085,.62,.036,2,.015);function Z_(n){return Dt(160,128,(e,t,i)=>{e.clearRect(0,0,t,i),e.fillStyle="#1b4036",e.beginPath(),e.roundRect(6,6,t-12,i-12,18),e.fill(),e.strokeStyle="#e3b054",e.lineWidth=5,e.stroke(),e.fillStyle="#f6efe1",e.font='700 82px "Fraunces Variable", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText(String(n),t/2,i/2+4)})}function $r(n,e,t,i,s,r,a,o={}){const l=r-i,c=a-s,h=Math.hypot(l,c);if(h<.2)return;const u=new Be;u.position.set((i+r)/2,0,(s+a)/2),u.rotation.y=Math.atan2(-c,l),e.add(u),n.box(u,t,h,.055,.045,0,.24,0,{cast:!1}),n.box(u,t,h,.055,.045,0,.52,0,{cast:!1});const f=Math.max(2,Math.floor(h/.205)),d=new Pl(Y_,t,f),g=new at;for(let _=0;_<f;_++){const m=-h/2+(_+.5)*(h/f);g.makeTranslation(m,.42,0),d.setMatrixAt(_,g)}if(d.instanceMatrix.needsUpdate=!0,d.castShadow=!0,d.receiveShadow=!0,u.add(d),o.posts!==!1)for(const _ of[-h/2,h/2])n.rbox(u,t,.13,.86,.13,.025,_,.43,0,{cast:!0}),n.rbox(u,t,.19,.07,.19,.025,_,.88,0,{cast:!0})}function so(n,e,t,i={}){const s=new Be,{mats:r}=n;if(n.box(s,r.frame,e+.2,t+.2,.1,0,0,-.02,{}),n.box(s,i.warm?r.warmGlass:r.glass,e,t,.055,0,0,-.08,{recv:!1}),n.box(s,r.frame,.055,t,.045,0,0,-.112,{}),n.box(s,r.frame,e,.055,.045,0,0,-.112,{}),e>1.25&&(n.box(s,r.frame,.04,t,.04,-e*.24,0,-.114,{}),n.box(s,r.frame,.04,t,.04,e*.24,0,-.114,{})),n.box(s,r.concrete,e+.36,.09,.22,0,-t/2-.15,-.08,{cast:!1}),i.shutter)for(const a of[-1,1]){n.rbox(s,i.shutter,.34,t+.14,.075,.025,a*(e/2+.33),0,-.045,{cast:!1});for(let o=-2;o<=2;o++)n.box(s,i.shutterDark,.245,.025,.022,a*(e/2+.33),o*(t*.16),-.09,{recv:!1})}if(i.flowerBox){n.rbox(s,r.wood,e*.82,.2,.26,.035,0,-t/2-.31,-.2,{cast:!1});for(let a=0;a<5;a++){const o=(a-2)*(e*.16);n.sphere(s,r.hedge,.12,.1,.13,o,-t/2-.16,-.2,{cast:!1});const l=new je({color:ca[(a+(i.seed??0))%ca.length],roughness:.75});n.sphere(s,l,.045,.045,.045,o+.03,-t/2-.1,-.24,{cast:!1})}}return s}function ro(n,e,t=0){const{scene:i,mats:s,assets:r,colliders:a}=n,o=kn(1e3+t*97+Math.round((e.x+60)*13)),l=e.detailed!==!1,c=e.width??8.4,h=e.depth??7.1,u=e.wallH??5.3,f=e.doorOffset??0,d=e.x,g=e.z,_=new Be;_.position.set(d,0,g),i.add(_);const m=At(r,"plaster",{repeat:[Math.max(2,c/2.8),Math.max(2,u/2.5)],color:e.wallColor,normalScale:.7}),p=At(r,"plaster",{repeat:[1.8,1.1],color:e.wallColor,normalScale:.7,side:St}),b=e.roof==="grey"?s.roofGrey:s.roofClay,x=Se(e.doorColor??3038542,.58),y=Se(new Pe(e.doorColor??3038542).multiplyScalar(.72),.65),T=Se(e.shutterColor??3959648,.72),A=Se(new Pe(e.shutterColor??3959648).multiplyScalar(.72),.78),w=Se(e.fenceColor??15788508,.74),v=.42,M=v+u,S=e.roofRise??2.15,C=M+S;n.box(_,s.concrete,c+.16,v+.06,h+.16,0,(v+.06)/2,0,{cast:!0}),n.box(_,m,c,u,h,0,v+u/2,0,{cast:!0});const D=Math.atan2(S,h/2),z=h/2+.42,U=M-.42*Math.tan(D),k=Math.hypot(z,C-U),O=(C+U)/2;n.box(_,b,c+.72,.16,k,0,O,z/2,{rot:[D,0,0],cast:!0}),n.box(_,b,c+.72,.16,k,0,O,-z/2,{rot:[-D,0,0],cast:!0}),n.box(_,e.roof==="grey"?Se(6843758,.6,.2):Se(11622967,.65),c+.84,.15,.34,0,C+.03,0,{cast:!0});const W=new Jh;W.moveTo(-h/2,0),W.lineTo(h/2,0),W.lineTo(0,S),W.closePath();const N=new Fl(W);for(const se of[-1,1]){const ae=n.mesh(_,N,p,se*(c/2+.012),M,0,!1,!0);ae.rotation.y=Math.PI/2}const V=o()>.5?c*.27:-c*.27,Y=-.7;n.box(_,s.brick,.62,1.75,.62,V,C-.35,Y,{cast:!0}),n.box(_,s.concrete,.78,.12,.78,V,C+.55,Y,{cast:!0}),n.cyl(_,s.terracotta,.11,.13,.32,10,V-.16,C+.75,Y,{cast:!0}),n.cyl(_,s.terracotta,.11,.13,.32,10,V+.16,C+.75,Y,{cast:!0});const X=-h/2;if(n.box(_,s.brick,c+.02,.55,.07,0,v+.3,X-.035,{}),l){for(const ae of[-1,1])n.box(_,s.trim,.2,u,.07,ae*(c/2-.1),v+u/2,X-.04,{});n.box(_,s.trim,c+.12,.16,.11,0,M-.12,X-.055,{}),n.box(_,s.metal,c+.74,.1,.14,0,U-.02,X-.24,{cast:!0}),n.cyl(_,s.metal,.05,.05,u-.12,8,c/2+.14,v+(u-.12)/2,X-.12,{cast:!0});const se=n.cyl(_,s.metal,.05,.05,.32,8,c/2+.14,v+.1,X-.25,{cast:!1});se.rotation.x=.95}const F=X-.015,Z=M-1.32,te=v+1.58,ue=-Math.sign(f||1)*1.25;if(l){const se=so(n,1.55,1.5,{shutter:T,shutterDark:A,flowerBox:!0,seed:t});se.position.set(ue,te,F),_.add(se);const ae=so(n,.72,1.42,{});ae.position.set(Math.sign(f||1)*3.12,te,F),_.add(ae);for(let he=0;he<3;he++){const Ae=(he-1)*2.48,ot=he!==1,I=so(n,1.1,1.28,{shutter:ot?T:null,shutterDark:A,flowerBox:ot&&he===(t%2===0?0:2),warm:he===1&&t%2===0,seed:t+he});I.position.set(Ae,Z,F),_.add(I)}}else for(const[se,ae,he,Ae]of[[-2.4,Z,1.25,1.3],[0,Z,1.25,1.3],[2.4,Z,1.25,1.3],[ue,te,1.6,1.45]])n.box(_,s.frame,he+.2,Ae+.2,.09,se,ae,X-.04,{}),n.box(_,o()>.75?s.warmGlass:s.glass,he,Ae,.05,se,ae,X-.095,{recv:!1}),n.box(_,s.frame,.05,Ae,.04,se,ae,X-.125,{});const $=new Be;if($.position.set(f,0,X),_.add($),n.box($,s.trim,1.34,2.44,.14,0,1.56,-.03,{cast:!1}),n.rbox($,x,1.08,2.2,.12,.035,0,1.55,-.115,{cast:!1}),l){n.rbox($,y,.78,.72,.035,.02,0,2.02,-.185,{cast:!1}),n.rbox($,y,.78,.82,.035,.02,0,1.08,-.185,{cast:!1}),n.rbox($,s.brass,.055,.09,.05,.02,.38,1.55,-.215,{cast:!1}),n.rbox($,s.brass,.22,.045,.045,.02,.25,1.55,-.22,{cast:!1}),n.box($,s.brass,.86,.035,.035,0,.52,-.19,{recv:!1}),n.box($,s.darkGreen,2.05,.11,1,0,3.28,-.5,{rot:[.14,0,0],cast:!0}),n.box($,s.trim,2.1,.07,.12,0,3.18,-.015,{});for(const ae of[-.86,.86]){const he=new L(ae,3.08,-.04),Ae=new L(ae,3.04,-.86);n.limb($,s.trim,he,Ae,.045,.04,6,!0)}for(const ae of[-.92,.92])n.box($,s.iron,.13,.2,.12,ae,2.42,-.1,{cast:!1}),n.sphere($,s.lampGlow,.055,.08,.055,ae,2.42,-.17,{cast:!1,recv:!1});const se=n.mesh($,new _t(.3,.24),new je({map:Z_(e.houseNo??""),transparent:!0,roughness:.5}),.84,1.95,-.105,!1,!1);se.renderOrder=1,n.rbox($,s.iron,.32,.38,.13,.035,-.85,1.58,-.13,{cast:!1}),n.box($,s.brass,.22,.025,.025,-.85,1.66,-.2,{recv:!1})}if(n.box(_,s.concrete,1.9,.14,1,f,.33,X-.46,{cast:!1}),n.box(_,s.concrete,2.08,.1,.48,f,.2,X-1.02,{cast:!1}),n.box(_,s.darkGreen,1,.025,.55,f,.415,X-.46,{recv:!0}),l){for(const[_e,ut,we]of[[f-1.95,X-.65,.5],[f+1.95,X-.65,.48],[ue+1.15,X-.5,.34]])n.sphere(_,s.hedge,we*1.25,we,we*1.05,_e,we*.85,ut,{cast:!0});const se=g+X-.72;n.addFlowerPatch(d+f-2.25,se,.82,.34,16,ca,{}),n.addFlowerPatch(d+f+2.25,se,.82,.34,16,ca,{});const ae=X-1.22,he=-h/2-5.3,Ae=Math.abs(he-ae),ot=(ae+he)/2;n.box(_,s.walkway,1.34,.055,Ae,f,.047,ot,{recv:!0}),n.box(_,s.concrete,.07,.1,Ae,f-.7,.05,ot,{}),n.box(_,s.concrete,.07,.1,Ae,f+.7,.05,ot,{});const I=-h/2-5.3,et=f-1,ze=f+1;$r(n,_,w,-4.12,I,et,I,{posts:!0}),$r(n,_,w,ze,I,4.12,I,{posts:!0}),$r(n,_,w,-4.12,I,-4.12,-h/2-.55,{posts:!0}),$r(n,_,w,4.12,I,4.12,-h/2-.55,{posts:!0});for(const _e of[et,ze])n.rbox(_,s.brick,.2,.98,.2,.03,_e,.49,I,{cast:!0}),n.rbox(_,s.concrete,.27,.08,.27,.03,_e,1.02,I,{cast:!0});const Le=g+I;n.addBoxCol(d-4.12,d+et,Le-.12,Le+.12,"fence"),n.addBoxCol(d+ze,d+4.12,Le-.12,Le+.12,"fence");for(const _e of[-4.12,4.12])n.addBoxCol(d+_e-.1,d+_e+.1,Le,g-h/2-.55,"fence")}n.addBoxCol(d-c/2-.08,d+c/2+.08,g-h/2-.08,g+h/2+.08,"house");const j=l?{x:d+f,z:g+X-1.87}:{x:d,z:g+h/2+2};return{group:_,pickup:j,frontZ:g+X,doorX:d+f,width:c,depth:h,wallTop:M,rng:o}}function J_(n){const{scene:e,mats:t,colliders:i}=n,s=[];for(let o=0;o<cs.length;o++){const l=cs[o],c=ro(n,{x:l.x,z:16.4,width:8.4,depth:7.1,wallH:5.3,doorOffset:l.doorOffset,wallColor:l.wallColor,roof:l.roof,doorColor:l.doorColor,shutterColor:l.shutterColor,fenceColor:l.fenceColor,houseNo:l.houseNo,detailed:!0},o);if(s.push({...c,neighbor:l,index:o,pickup:c.pickup}),o%2===0){const h=l.x+(l.doorOffset>0?-2.95:2.95),u=16.4-7.1/2-3.35;n.addCircleCol(h,u,.25,"yard-tree"),n._yardTrees=n._yardTrees||[],n._yardTrees.push({x:h,z:u,scale:.46+o%3*.04,seed:o})}}const r=["#ead8bf","#d8dfcd","#efd0be","#d5dfe2","#f0e4cb"],a=["clay","grey","clay","grey","clay"];for(let o=0;o<5;o++)ro(n,{x:-43+o*21.5,z:43.2,width:10.2,depth:7.4,wallH:4.7,doorOffset:o%2?1.6:-1.6,wallColor:r[o],roof:a[o],doorColor:o%2?"#38515f":"#5e3a30",houseNo:String(20+o*2),detailed:!1,roofRise:2},20+o);for(let o=0;o<2;o++)ro(n,{x:20+o*24,z:-41.5,width:11,depth:7.6,wallH:4.8,doorOffset:o?1.7:-1.7,wallColor:o?"#e8d5bf":"#d9e0cf",roof:o?"clay":"grey",doorColor:"#3b5d52",houseNo:String(1+o*2),detailed:!1,roofRise:2.05},40+o);return s}const _n={x:20.9,z:-18.95,w:17.4,d:13.5,h:4.85,frontZ:-12.2},Ct={xMin:32.9,xMax:55.1,zMin:-26.9,zMax:-8.65,vanX:40.85,vanZ:-24.15,parked:[34.57,44,47.13,53.41]};function K_(){return Dt(1536,180,(n,e,t)=>{n.fillStyle="#15392f",n.fillRect(0,0,e,t),n.fillStyle="#e9ad45",n.beginPath(),n.arc(92,90,60,0,Math.PI*2),n.fill(),n.fillStyle="#15392f",n.beginPath(),n.ellipse(92,103,25,21,0,0,Math.PI*2),n.fill();for(const[i,s]of[[-27,-13],[-10,-27],[10,-27],[27,-13]])n.beginPath(),n.ellipse(92+i,96+s,10,12.5,0,0,Math.PI*2),n.fill();n.fillStyle="#f5eddc",n.textAlign="left",n.textBaseline="middle",n.font='700 108px "Fraunces Variable", Georgia, serif',n.fillText("Psi Raj",178,92),n.fillStyle="#e9ad45",n.font='700 25px "Manrope Variable", Arial, sans-serif',n.fillText("SKLEP ZOOLOGICZNY",650,68),n.fillStyle="#f5eddc",n.font='600 23px "Manrope Variable", Arial, sans-serif',n.fillText("KARMA  •  PRZYSMAKI  •  AKCESORIA  •  PROSTO OD SĄSIADÓW",650,110)})}function j_(n){return Dt(768,512,(e,t,i)=>{if(e.clearRect(0,0,t,i),e.strokeStyle="rgba(246,239,225,0.9)",e.fillStyle="rgba(246,239,225,0.92)",n==="paw"){e.lineWidth=10,e.beginPath(),e.arc(t/2,180,96,0,Math.PI*2),e.stroke(),e.beginPath(),e.ellipse(t/2,200,40,34,0,0,Math.PI*2),e.fill();for(const[s,r]of[[-46,-24],[-18,-48],[18,-48],[46,-24]])e.beginPath(),e.ellipse(t/2+s,188+r,15,20,0,0,Math.PI*2),e.fill();e.textAlign="center",e.font='700 38px "Fraunces Variable", Georgia, serif',e.fillText("Witamy w Psie Raju",t/2,356),e.font='600 21px "Manrope Variable", Arial, sans-serif',e.fillText("wszystko, czego potrzebuje Twój pies",t/2,396)}else e.textAlign="center",e.font='700 46px "Fraunces Variable", Georgia, serif',e.fillText("Nowości",t/2,96),e.font='800 96px "Manrope Variable", Arial, sans-serif',e.fillStyle="#f4bb52",e.fillText("−10%",t/2,222),e.fillStyle="rgba(246,239,225,0.92)",e.font='600 27px "Manrope Variable", Arial, sans-serif',e.fillText("na przysmaki i zabawki",t/2,282),e.fillText("dla stałych bywalców parku",t/2,320)})}function Q_(){return Dt(512,128,(n,e,t)=>{for(let s=0;s<8;s++)n.fillStyle=s%2===0?"#e7a63d":"#f4ead7",n.fillRect(s/8*e,0,e/8+1,t);const i=n.createLinearGradient(0,0,0,t);i.addColorStop(0,"rgba(0,0,0,0.06)"),i.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=i,n.fillRect(0,0,e,t)})}function ev(){return Dt(128,128,(n,e,t)=>{n.fillStyle="#1d5da8",n.beginPath(),n.roundRect(4,4,e-8,t-8,16),n.fill(),n.strokeStyle="#f5f5f0",n.lineWidth=6,n.stroke(),n.fillStyle="#f5f5f0",n.textAlign="center",n.textBaseline="middle",n.font='800 94px "Manrope Variable", Arial, sans-serif',n.fillText("P",e/2,t/2+4)})}function tv(n){const{scene:e,mats:t,assets:i}=n,s=_n.x,r=_n.z,a=_n.w,o=_n.d,l=_n.h,c=_n.frontZ,h=new Be;h.position.set(s,0,r),e.add(h);const u=c-r,f=At(i,"plaster",{repeat:[6,2],color:15392713,normalScale:.6}),d=.3,g=d+l;n.box(h,t.concrete,a+.12,d+.06,o+.12,0,(d+.06)/2,0,{cast:!0}),n.box(h,f,a,l,o,0,d+l/2,0,{cast:!0}),n.box(h,t.brick,a+.02,.62,.07,0,d+.34,u-.035,{}),n.box(h,t.darkGreen,a+.34,.24,o+.34,0,g+.04,0,{cast:!0}),n.box(h,t.trim,a+.5,.12,o+.5,0,g+.2,0,{cast:!0});const _=At(i,"wood",{repeat:[3.2,.45],color:7163189});n.box(h,_,a-.1,.95,.14,0,3.9,u-.09,{cast:!1});const m=2.18,p=2.12,b=(F,Z,te)=>{n.box(h,t.darkGreen,Z+.26,p+.26,.18,F,m,u-.1,{cast:!1}),n.box(h,t.warmGlass,Z,p,.06,F,m,u-.21,{recv:!1});const ue=Math.max(1,Math.round(Z/1.35));for(let ae=1;ae<ue;ae++)n.box(h,t.darkGreen,.085,p,.08,F-Z/2+ae/ue*Z,m,u-.25,{cast:!1});n.box(h,t.darkGreen,Z,.09,.08,F,m+.35,u-.25,{cast:!1}),n.box(h,t.darkGreen,Z+.26,.62,.2,F,.72,u-.12,{cast:!1}),n.box(h,t.wood,Z+.06,.44,.05,F,.72,u-.23,{cast:!1});const $=new je({map:j_(te),transparent:!0,roughness:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),j=n.mesh(h,new _t(2.05,1.37),$,F,m+.06,u-.248,!1,!1);j.renderOrder=2;const se=new je({map:Q_(),roughness:.82,side:St});n.box(h,se,Z+.55,.07,1.25,F,3.46,u-.6,{rot:[.34,0,0],cast:!0});for(const ae of[-1,1])n.limb(h,t.iron,new L(F+ae*(Z/2+.1),3.08,u-.04),new L(F+ae*(Z/2+.1),3.29,u-1.08),.03,.03,6,!1)};b(-4.55,5.6,"paw"),b(4.55,5.6,"promo"),n.box(h,t.darkGreen,3,3.06,.22,0,1.86,u-.11,{cast:!1});for(const F of[-.68,.68])n.box(h,t.warmGlass,1.08,2.25,.06,F,1.78,u-.24,{recv:!1}),n.box(h,t.darkGreen,.065,2.25,.07,F,1.78,u-.28,{cast:!1}),n.box(h,t.brass,.045,.65,.055,F*.16,1.55,u-.31,{cast:!1}),n.box(h,t.darkGreen,1.1,.16,.08,F,2.95,u-.27,{cast:!1});n.box(h,t.darkGreen,1.42,.62,.09,0,.85,u-.27,{cast:!1}),n.box(h,t.darkGreen,1.56,.085,.12,0,2.93,u-.28,{cast:!1}),n.box(h,t.iron,2.5,.035,1.15,0,.085,u-.95,{recv:!0});for(const F of[-2.25,2.25])n.cyl(h,t.terracotta,.36,.27,.62,14,F,.39,u-.62,{cast:!0}),n.sphere(h,t.hedge,.44,.52,.44,F,.98,u-.62,{cast:!0}),n.sphere(h,t.hedge,.28,.3,.28,F+.13,1.3,u-.58,{cast:!1});n.cyl(h,t.metal,.28,.3,.09,16,-3.25,.3,u-1.1,{cast:!0}),n.cyl(h,t.metal,.05,.05,.32,8,-3.25,.15,u-1.1,{cast:!0}),n.cyl(h,new je({color:4889528,roughness:.15,metalness:.2}),.24,.24,.02,16,-3.25,.35,u-1.1,{cast:!1}),n.rbox(h,t.darkGreen,10.4,1.28,.2,.06,.4,4.68,u-.22,{cast:!0});const x=new je({map:K_(),roughness:.5,metalness:.05});n.mesh(h,new _t(10.2,1.17),x,.4,4.68,u-.33,!1,!1);for(const F of[-4.2,-1.5,1.2,3.9])n.cyl(h,t.iron,.02,.02,.42,6,F,5.36,u-.35,{rot:[1.15,0,0],cast:!1}),n.sphere(h,t.lampGlow,.09,.07,.09,F,5.29,u-.55,{cast:!1,recv:!1});n.rbox(h,t.metal,1.9,.85,1.25,.06,-4.8,g+.62,-2,{cast:!0}),n.rbox(h,t.concrete,1.2,.65,1.1,.06,4.6,g+.52,2.2,{cast:!0}),n.cyl(h,t.metal,.1,.1,.65,10,5.6,g+.52,-2.4,{cast:!0});const y=Dt(256,384,(F,Z,te)=>{F.fillStyle="#183d33",F.fillRect(0,0,Z,te),F.strokeStyle="#e8ad45",F.lineWidth=10,F.strokeRect(10,10,Z-20,te-20),F.textAlign="center",F.fillStyle="#f5eddc",F.font='700 42px "Fraunces Variable", Georgia, serif',F.fillText("Psi Raj",Z/2,78),F.font='600 23px "Manrope Variable", Arial, sans-serif',F.fillStyle="#e8ad45",F.fillText("DZISIAJ",Z/2,128),F.font='800 82px "Manrope Variable", Arial, sans-serif',F.fillStyle="#f5eddc",F.fillText("−10%",Z/2,216),F.font='600 22px "Manrope Variable", Arial, sans-serif',F.fillText("na przysmaki",Z/2,264),F.fillText("i zabawki",Z/2,294),F.fillStyle="#e8ad45",F.font='800 64px "Fraunces Variable", Georgia, serif',F.fillText("🐾",Z/2,350)}),T=new je({map:y,roughness:.7}),A=new Be;A.position.set(s-3.3,0,c-1.15),A.rotation.y=.14,e.add(A);for(const F of[-1,1]){n.box(A,t.wood,.7,1.02,.055,0,.55,F*.17,{rot:[F*-.25,0,0],cast:!0});const Z=n.mesh(A,new _t(.62,.92),T,0,.56,F*.205+F*.02,!1,!1);F<0&&(Z.rotation.y=Math.PI),Z.rotation.x=F<0?.25:-.25,Z.castShadow=!1}n.addCircleCol(s-3.3,c-1.15,.45,"sign"),n.box(e,t.walkway,2.7,.06,4.95,s,.052,-9.85,{recv:!0}),n.addBoxCol(s-a/2-.1,s+a/2+.1,c-.1,c+o+.1,"shop");const w=Ct.xMin,v=Ct.xMax,M=Ct.zMin,S=Ct.zMax,C=v-w,D=S-M,z=(w+v)/2,U=(M+S)/2,k=n.mesh(e,new _t(C,D),t.lot,z,.056,U,!1,!0);k.rotation.x=-Math.PI/2,n.box(e,t.lot,7,.055,1.55,41.1,.045,-7.95,{recv:!0}),n.box(e,t.curb,.22,.19,D+.3,w-.1,.075,U,{cast:!0}),n.box(e,t.curb,.22,.19,D+.3,v+.1,.075,U,{cast:!0}),n.box(e,t.curb,C+.4,.19,.22,z,.075,M-.12,{cast:!0});const O=33,W=3.14,N=5.25;for(let F=0;F<=7;F++)n.box(e,t.lineWhite,.1,.012,N,O+F*W,.067,-24.15,{recv:!0});n.box(e,t.lineWhite,7*W,.012,.1,O+3.5*W,.067,-21.5,{recv:!0});for(const F of[34.57,37.71,44,47.13,50.27,53.41])n.rbox(e,t.concrete,1.7,.13,.22,.04,F,.12,-22.05,{cast:!0});n.rbox(e,t.hedge,22.4,1,.85,.22,z,.52,M-.72,{cast:!0}),n.addBoxCol(w-.2,v+.2,M-1.2,M-.25,"hedge"),n.rbox(e,t.hedge,.85,1,14.1,.22,30.8,.52,-19.9,{cast:!0}),n.addBoxCol(30.3,31.3,-27,-12.8,"hedge");for(const F of[33.25,54.75]){const Z=new Be;Z.position.set(F,0,-18.6),e.add(Z),n.cyl(Z,t.iron,.07,.11,4.7,10,0,2.35,0,{cast:!0}),n.box(Z,t.iron,1.2,.07,.08,0,4.68,0,{cast:!0});for(const te of[-.55,.55])n.sphere(Z,t.lampGlow,.14,.07,.2,te,4.6,0,{cast:!1,recv:!1});n.addCircleCol(F,-18.6,.2,"lamp")}const V=ev(),Y=new je({map:V,roughness:.5}),X=new Be;return X.position.set(45.2,0,-8.95),e.add(X),n.cyl(X,t.metal,.035,.04,2.55,8,0,1.28,0,{cast:!0}),n.box(X,t.frame,.58,.58,.035,0,2.55,.02,{cast:!0}),n.mesh(X,new _t(.52,.52),Y,0,2.55,.042,!1,!1),n.mesh(X,new _t(.52,.52),Y,0,2.55,-.002,!1,!1).rotation.y=Math.PI,n.addCircleCol(45.2,-8.95,.14,"sign"),{sign:x}}const Ns=[15097198,15829821,15976779,16183524,13133234,14832703,16033725];function nv(){const n=new pa(1,2),e=n.attributes.position,t=new L;for(let i=0;i<e.count;i++){t.fromBufferAttribute(e,i);const s=1+.075*Math.sin(t.x*4.1+1.7)+.06*Math.cos(t.y*5.3+t.z*3.7)+.045*Math.sin(t.z*6.3);t.multiplyScalar(s),e.setXYZ(i,t.x,t.y,t.z)}return n.computeVertexNormals(),n}let ao=null;function qr(n,e,t,i=1,s={}){const{scene:r,mats:a}=n;ao||(ao=nv());const o=kn(Math.round(e*131+t*67+11)),l=new Be;l.position.set(e,0,t),l.scale.setScalar(i),l.rotation.y=s.rotY??o()*Math.PI*2,r.add(l);const c=s.cast!==!1,h=!!s.simple,u=3.1;n.cyl(l,a.bark,.19,.33,u,10,0,u/2,0,{cast:c,recv:!0}),n.cyl(l,a.bark,.33,.52,.34,10,0,.17,0,{cast:c,recv:!0});const f=h?[{p:[0,4.55,0],s:[2.05,1.85,2],m:"leafA"},{p:[1.25,4.05,.3],s:[1.45,1.25,1.35],m:"leafB"},{p:[-1.25,4.1,-.2],s:[1.42,1.25,1.35],m:"leafC"},{p:[.15,5.2,-.75],s:[1.35,1.15,1.3],m:"leafB"},{p:[-.25,3.9,.95],s:[1.25,1.05,1.2],m:"leafD"}]:[{p:[0,4.55,0],s:[2,1.78,1.95],m:"leafA"},{p:[1.25,4.05,.35],s:[1.45,1.22,1.35],m:"leafB"},{p:[-1.28,4.1,-.2],s:[1.42,1.24,1.36],m:"leafC"},{p:[.22,5.2,-.78],s:[1.36,1.12,1.28],m:"leafB"},{p:[-.35,3.82,1.02],s:[1.24,1.02,1.18],m:"leafD"},{p:[.98,5.32,.78],s:[1.1,.95,1.06],m:"leafA"}];for(const d of f){const g=n.mesh(l,ao,a[d.m],d.p[0],d.p[1],d.p[2],c,!0);g.scale.set(d.s[0],d.s[1],d.s[2]),g.rotation.set(o()*.6,o()*Math.PI*2,o()*.6)}if(!h){const d=[[1.05,3.8,.35],[-1.05,3.85,-.25],[.25,3.95,-.95],[-.3,3.65,1]];for(const g of d)n.limb(l,a.bark,new L(0,2.3,0),new L(g[0],g[1],g[2]),.115,.06,7,c)}if(s.pit){const d=n.mesh(r,new xn(.52,.82,22),a.iron,e,.092,t,!1,!1);d.rotation.x=-Math.PI/2}return s.collider!==!1&&n.addCircleCol(e,t,(s.trunkR??.36)*i+.12,"tree"),l}function oo(n,e,t,i,s={}){const{scene:r,mats:a}=n,o=new Be;o.position.set(e,0,t),o.rotation.y=i,r.add(o);for(const l of[-.2,-.04,.12])n.rbox(o,a.benchWood,1.72,.055,.13,.02,0,.47,l,{cast:!0});for(const l of[.64,.8,.96])n.rbox(o,a.benchWood,1.72,.125,.055,.018,0,l,-.295-(l-.64)*.12,{cast:!0,rot:[-.13,0,0]});for(const l of[-.76,.76])n.limb(o,a.iron,new L(l,.04,-.24),new L(l,.47,-.24),.036,.032,7,!0),n.limb(o,a.iron,new L(l,.04,.22),new L(l,.47,.22),.036,.032,7,!0),n.limb(o,a.iron,new L(l,.46,-.3),new L(l,.46,.27),.04,.04,7,!0),n.limb(o,a.iron,new L(l,.46,-.29),new L(l,1.02,-.345),.035,.032,7,!0),n.limb(o,a.iron,new L(l,.66,.25),new L(l,.66,-.33),.035,.035,7,!0),n.limb(o,a.iron,new L(l,.48,.23),new L(l,.66,.25),.03,.03,6,!0);if(s.collider!==!1){const c=Math.cos(i),h=Math.sin(i);for(const u of[-.48,.48])n.addCircleCol(e+c*u,t-h*u,.56,"bench")}return o}function ah(n,e,t){const{scene:i,mats:s}=n,r=new Be;return r.position.set(e,0,t),i.add(r),n.cyl(r,s.darkGreen,.26,.22,.72,14,0,.4,0,{cast:!0}),n.cyl(r,s.iron,.29,.29,.075,14,0,.79,0,{cast:!0}),n.sphere(r,s.iron,.11,.08,.11,0,.87,0,{cast:!0}),n.box(r,s.darkGreen,.38,.06,.3,0,.05,0,{cast:!0}),n.addCircleCol(e,t,.34,"bin"),r}function oh(n,e,t,i={}){const{scene:s,mats:r}=n,a=i.height??3.7,o=new Be;o.position.set(e,0,t),s.add(o),n.cyl(o,r.iron,.16,.22,.26,10,0,.13,0,{cast:!0}),n.cyl(o,r.iron,.045,.085,a,10,0,.26+a/2,0,{cast:!0}),n.cyl(o,r.iron,.12,.06,.12,10,0,.26+a+.04,0,{cast:!0});const l=.26+a+.3;return n.cyl(o,r.lampGlow,.15,.2,.36,6,0,l,0,{cast:!1,recv:!1}),n.cyl(o,r.iron,.035,.25,.17,6,0,l+.27,0,{cast:!0}),n.sphere(o,r.brass,.045,.055,.045,0,l+.39,0,{cast:!1}),n.cyl(o,r.iron,.19,.09,.08,6,0,l-.21,0,{cast:!0}),i.collider!==!1&&n.addCircleCol(e,t,.2,"lamp"),o}function iv(){return Dt(512,384,(n,e,t)=>{n.fillStyle="#f2e9d5",n.fillRect(0,0,e,t),n.fillStyle="#1c4338",n.fillRect(0,0,e,64),n.fillStyle="#f5eddc",n.textAlign="center",n.textBaseline="middle",n.font='700 32px "Fraunces Variable", Georgia, serif',n.fillText("Park Czterech Łap",e/2,33),n.fillStyle="#cfe0b3",n.fillRect(18,78,e-36,t-96),n.strokeStyle="#1c4338",n.lineWidth=3,n.strokeRect(18,78,e-36,t-96),n.fillStyle="#7db9c6",n.beginPath(),n.ellipse(95,148,46,34,0,0,Math.PI*2),n.fill(),n.fillStyle="#ead8bd",n.beginPath(),n.arc(248,212,52,0,Math.PI*2),n.fill(),n.fillStyle="#5b9eae",n.beginPath(),n.arc(248,212,18,0,Math.PI*2),n.fill(),n.strokeStyle="#d8b88c",n.lineWidth=13,n.lineCap="round",n.beginPath(),n.arc(248,212,44,0,Math.PI*2),n.stroke(),n.beginPath(),n.moveTo(382,354),n.lineTo(315,286),n.lineTo(290,244),n.stroke(),n.beginPath(),n.moveTo(205,200),n.lineTo(152,178),n.lineTo(105,180),n.stroke(),n.beginPath(),n.moveTo(258,258),n.lineTo(322,308),n.lineTo(392,318),n.stroke(),n.beginPath(),n.moveTo(212,206),n.lineTo(140,250),n.lineTo(88,304),n.stroke(),n.fillStyle="#1c3b31",n.font='700 15px "Manrope Variable", Arial, sans-serif',n.fillText("Staw",95,148),n.fillText("Fontanna",248,212),n.fillText("Plac zabaw",392,300),n.fillText("Psi wybieg",88,326),n.fillText("Wejście",392,360),n.fillStyle="#c45b3a",n.beginPath(),n.arc(382,354,6,0,Math.PI*2),n.fill(),n.fillStyle="#1c4338",n.font='700 13px "Manrope Variable", Arial, sans-serif',n.textAlign="left",n.fillText("Jesteś tutaj",300,374)})}function lh(n,e,t,i,s,r={}){const{scene:a,mats:o}=n,l=new Be;l.position.set(e,0,t),l.rotation.y=i,a.add(l),n.cyl(l,o.wood,.045,.055,2.15,8,0,1.08,0,{cast:!0});const c=Dt(480,120,(u,f,d)=>{u.fillStyle="#1b4338",u.beginPath(),u.roundRect(0,0,f,d,16),u.fill(),u.strokeStyle="#e3b054",u.lineWidth=6,u.stroke(),u.fillStyle="#f6efe1",u.textAlign="center",u.textBaseline="middle",u.font='700 38px "Manrope Variable", Arial, sans-serif',u.fillText(s,f/2,d/2+3)}),h=new je({map:c,roughness:.65});return n.rbox(l,o.wood,1.52,.4,.07,.05,0,1.92,.05,{cast:!0}),n.mesh(l,new _t(1.46,.36),h,0,1.92,.092,!1,!1),n.mesh(l,new _t(1.46,.36),h,0,1.92,.006,!1,!1).rotation.y=Math.PI,r.collider!==!1&&n.addCircleCol(e,t,.2,"sign"),l}function sv(n,e,t,i){const{scene:s,mats:r}=n,a=new Be;a.position.set(e,0,t),a.rotation.y=i,s.add(a),n.cyl(a,r.iron,.045,.06,1.35,8,0,.68,0,{cast:!0}),n.rbox(a,r.darkGreen,.46,.62,.3,.04,0,1.15,0,{cast:!0}),n.box(a,r.frame,.32,.32,.02,0,1.18,.165,{recv:!1}),n.cyl(a,r.wood,.09,.09,.34,10,.43,1.22,.02,{rot:[Math.PI/2,0,0],cast:!1});const o=Dt(256,128,(l,c,h)=>{l.fillStyle="#f4ecdc",l.beginPath(),l.roundRect(0,0,c,h,12),l.fill(),l.fillStyle="#1c4338",l.textAlign="center",l.textBaseline="middle",l.font='800 27px "Manrope Variable", Arial, sans-serif',l.fillText("WORKI",c/2,44),l.fillText("NA KUPĘ",c/2,84)});return n.mesh(a,new _t(.4,.24),new je({map:o,roughness:.6}),0,1.45,.19,!1,!1),n.addCircleCol(e,t,.2,"station"),a}function rv(n){const e=n.flowerData;if(!e.length)return;const t=new mt(1,7,5),i=new je({roughness:.7,metalness:0,envMapIntensity:.3}),s=new Pl(t,i,e.length),r=new at,a=new Ms,o=new L,l=new L,c=new Pe;for(let h=0;h<e.length;h++){const u=e[h];o.set(u.x,u.y,u.z),l.set(u.s,u.s*1.25,u.s),r.compose(o,a,l),s.setMatrixAt(h,r),s.setColorAt(h,c.setHex(u.color))}s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0),s.castShadow=!1,s.receiveShadow=!1,n.scene.add(s)}function av(n,e,t){const{scene:i,mats:s}=n,r=t.x,a=t.z,o=[[-11.9,-12,1.02],[-29,-13,.95],[-38.5,-12.2,.9],[-54,-12.5,.82],[-12.8,-25,1.05],[-53.2,-29,.95],[-43.3,-30.5,.9],[-26.8,-54,1],[-36,-53.3,.88],[-53.8,-54.5,.95],[-11.6,-38.5,1],[-11.7,-51.5,.92],[-31.5,-10.7,.78]];for(const[d,g,_]of o)qr(n,d,g,_);const l=[[-36.5,6.82,.95],[-21,6.82,1],[-5.2,6.82,.92],[11,6.82,1],[27.3,6.82,.96],[43,6.82,.94],[54,6.82,.86],[-5.9,-6.82,.95],[8.8,-6.82,.9],[31.2,-6.82,.96],[48.7,-6.82,.88]];for(const[d,g,_]of l)qr(n,d,g,_,{pit:!0});if(n._yardTrees)for(const d of n._yardTrees)qr(n,d.x,d.z,d.scale,{collider:!1,simple:!0});const c=[[-62,-58,1.6],[-50,-62,1.45],[-34,-63,1.55],[-16,-62,1.5],[2,-63,1.65],[22,-63,1.5],[42,-62,1.6],[58,-58,1.55],[63,-40,1.5],[63,-22,1.65],[63,-2,1.5],[63,20,1.6],[62,42,1.5],[58,60,1.55],[40,63,1.6],[20,62,1.5],[0,63,1.65],[-20,62,1.5],[-40,63,1.6],[-58,60,1.5],[-63,42,1.55],[-63,20,1.6],[-62,0,1.5],[-62,-22,1.65],[-62,-42,1.55]];for(const[d,g,_]of c)qr(n,d,g,_,{simple:!0,cast:!1,collider:!1,rotY:(d*.7+g)%6.28});const h=[0,Math.PI/2,Math.PI,Math.PI*1.5];for(const d of h){const g=r+Math.cos(d)*10,_=a+Math.sin(d)*10;oo(n,g,_,Math.atan2(-Math.cos(d),-Math.sin(d)));const m=11.75,p=r+Math.cos(d)*m,b=a+Math.sin(d)*m,x=Math.abs(Math.cos(d))>.5?1.35:.46,y=Math.abs(Math.cos(d))>.5?.46:1.35;n.addFlowerPatch(p,b,x,y,24,Ns)}for(const d of[67.5,112.5,247.5,292.5]){const g=d*Math.PI/180;oh(n,r+Math.cos(g)*9.42,a+Math.sin(g)*9.42)}oo(n,-36.2,-22.1,Math.atan2(-10.8,3.1)),ah(n,-35,-23),oh(n,-37.2,-26.6,{height:3.4}),oo(n,-8.4,8.9,Math.PI),ah(n,-7.3,8.9);const u=new Be;u.position.set(-13.35,0,-9.3),u.rotation.y=-.22,i.add(u),n.cyl(u,s.wood,.055,.065,2.05,8,-.62,1.02,0,{cast:!0}),n.cyl(u,s.wood,.055,.065,2.05,8,.62,1.02,0,{cast:!0}),n.rbox(u,s.wood,1.58,1.14,.09,.035,0,1.52,0,{cast:!0});const f=new je({map:iv(),roughness:.6});n.mesh(u,new _t(1.46,1.06),f,0,1.52,.052,!1,!1),n.mesh(u,new _t(1.46,1.06),f,0,1.52,-.052,!1,!1).rotation.y=Math.PI,n.rbox(u,s.darkGreen,1.66,.1,.24,.03,0,2.16,0,{cast:!0}),n.addBoxCol(-14.2,-12.5,-9.48,-9.12,"map"),sv(n,-15.25,-10.4,.3),lh(n,-22.8,-15.4,Math.PI-.25,"← Staw   •   Fontanna →"),lh(n,-27.9,-25.6,.35,"↑ Fontanna   •   Psi wybieg ←"),n.addFlowerPatch(-22.6,-10.6,1.35,.55,26,Ns),n.addFlowerPatch(-12.6,-11.4,1,.5,18,Ns),n.addFlowerPatch(-24.5,-40.7,.75,.4,12,Ns),n.addFlowerPatch(-39.4,-40,.7,.4,12,Ns),rv(n)}function ov(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Rt;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,h),c+=d}}if(t){let h=0;const u=[];for(let f=0;f<n.length;++f){const d=n[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=n[f].attributes.position.count}l.setIndex(u)}for(const h in r){const u=ch(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){const d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);const g=ch(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function ch(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new hn(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){const _=h.getComponent(f,g);o.setComponent(f+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function lv(n){n.updateMatrixWorld(!0);const e=new Map,t=r=>{let a=r;for(;a;){if(a.userData&&(a.userData.noBatch||a.userData.dynamic))return!0;a=a.parent}return!1};n.traverse(r=>{if(!r.isMesh||r.isInstancedMesh||r.isSkinnedMesh||t(r))return;const a=r.material;if(!a||Array.isArray(a)||a.transparent||a.depthWrite===!1||r.renderOrder!==0||r.matrixWorld.determinant()<=1e-6)return;const l=r.geometry;if(!l||!l.attributes||!l.attributes.position||l.morphAttributes&&Object.keys(l.morphAttributes).length>0)return;const c=Object.keys(l.attributes).sort().map(f=>`${f}:${l.attributes[f].itemSize}:${l.attributes[f].normalized?1:0}`).join(","),h=`${a.uuid}|${r.castShadow?1:0}|${r.receiveShadow?1:0}|${c}|${r.renderOrder}`;let u=e.get(h);u||(u={mat:a,cast:r.castShadow,recv:r.receiveShadow,order:r.renderOrder,meshes:[]},e.set(h,u)),u.meshes.push(r)});let i=0,s=0;for(const r of e.values()){if(r.meshes.length<2)continue;const a=[];let o=!1;for(const h of r.meshes){const u=h.geometry;let f=u.index?u.toNonIndexed():u.clone();u.index,f.applyMatrix4(h.matrixWorld),a.push(f)}const l=ov(a,!1);if(!l){o=!0,a.forEach(h=>h.dispose());continue}if(a.forEach(h=>h.dispose()),o)continue;l.computeBoundingBox(),l.computeBoundingSphere();const c=new Ze(l,r.mat);c.castShadow=r.cast,c.receiveShadow=r.recv,c.renderOrder=r.order,c.matrixAutoUpdate=!1,c.userData.batched=!0,n.add(c);for(const h of r.meshes)h.parent&&h.parent.remove(h),i+=1;s+=1}return{removed:i,created:s,groups:e.size}}class cv{constructor(e=!0){this.enabled=e,this.ctx=null,this.master=null}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;try{this.ctx=new e,this.master=this.ctx.createGain(),this.master.gain.value=.55,this.master.connect(this.ctx.destination)}catch(t){console.warn("Audio niedostępne",t)}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}setEnabled(e){this.enabled=e,e&&this.unlock()}_tone({freq:e=440,to:t=null,dur:i=.15,type:s="sine",gain:r=.08,delay:a=0,attack:o=.012}){if(!this.enabled||!this.ctx||!this.master)return;const l=this.ctx.currentTime+a,c=this.ctx.createOscillator(),h=this.ctx.createGain();c.type=s,c.frequency.setValueAtTime(e,l),t&&c.frequency.exponentialRampToValueAtTime(Math.max(20,t),l+i),h.gain.setValueAtTime(1e-4,l),h.gain.exponentialRampToValueAtTime(r,l+o),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(this.master),c.start(l),c.stop(l+i+.03)}_noise({dur:e=.12,gain:t=.08,freq:i=1200,q:s=.9,delay:r=0}){if(!this.enabled||!this.ctx||!this.master)return;const a=this.ctx.currentTime+r,o=Math.max(1,Math.floor(this.ctx.sampleRate*e)),l=this.ctx.createBuffer(1,o,this.ctx.sampleRate),c=l.getChannelData(0);for(let d=0;d<o;d++)c[d]=(Math.random()*2-1)*(1-d/o);const h=this.ctx.createBufferSource();h.buffer=l;const u=this.ctx.createBiquadFilter();u.type="bandpass",u.frequency.value=i,u.Q.value=s;const f=this.ctx.createGain();f.gain.value=t,h.connect(u).connect(f).connect(this.master),h.start(a)}click(){this._tone({freq:640,to:520,dur:.07,type:"triangle",gain:.045})}deny(){this._tone({freq:200,to:150,dur:.16,type:"sawtooth",gain:.04})}accept(){this._tone({freq:523,dur:.12,type:"triangle",gain:.07}),this._tone({freq:784,dur:.18,type:"triangle",gain:.07,delay:.09})}pickup(){this._tone({freq:440,dur:.1,type:"sine",gain:.08}),this._tone({freq:660,dur:.16,type:"sine",gain:.08,delay:.08}),this._noise({dur:.08,gain:.03,freq:800})}deliver(){[523,659,784,1047].forEach((e,t)=>this._tone({freq:e,dur:.2,type:"triangle",gain:.075,delay:t*.085})),this._tone({freq:1047,dur:.4,type:"sine",gain:.05,delay:.36})}clean(){this._noise({dur:.09,gain:.05,freq:1500,q:1.4}),this._tone({freq:320,to:560,dur:.11,type:"sine",gain:.06})}upgrade(){[392,523,659,880].forEach((e,t)=>this._tone({freq:e,dur:.22,type:"triangle",gain:.065,delay:t*.075}))}bark(){this._tone({freq:260,to:140,dur:.14,type:"sawtooth",gain:.09}),this._tone({freq:230,to:120,dur:.16,type:"sawtooth",gain:.075,delay:.19}),this._tone({freq:280,to:150,dur:.12,type:"sawtooth",gain:.06,delay:.42}),this._noise({dur:.1,gain:.04,freq:520,q:.7,delay:.01})}horn(){this._tone({freq:392,dur:.3,type:"square",gain:.028}),this._tone({freq:494,dur:.3,type:"square",gain:.024})}greet(){this._tone({freq:660,dur:.09,type:"sine",gain:.03}),this._tone({freq:880,dur:.12,type:"sine",gain:.03,delay:.08})}}class cu{constructor(e,t="#d24b34",i=.013){this.scene=e,this.radius=i,this.material=new je({color:t,roughness:.72,metalness:.02,envMapIntensity:.4}),this.mesh=new Ze(new Rt,this.material),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,e.add(this.mesh),this._ctrl=new L}update(e,t,i=1){const s=e.distanceTo(t),r=En.clamp(.06+s*.05,.03,.55)*i;this._ctrl.copy(e).add(t).multiplyScalar(.5),this._ctrl.y=(e.y+t.y)*.5-r*2;const a=new or(e,this._ctrl,t),o=new lr(a,12,this.radius,5,!1);this.mesh.geometry&&this.mesh.geometry.dispose(),this.mesh.geometry=o}dispose(){this.scene.remove(this.mesh),this.mesh.geometry&&this.mesh.geometry.dispose(),this.material.dispose()}}const hh=[{jacket:"#e2a13a",pants:"#27364c",beanie:"#1e6a70",pom:"#f3e4c6",shoes:"#7b593c",sole:"#ece3d2"},{jacket:"#3f6f8c",pants:"#3c3f48",beanie:null,hair:"#3a2a20",shoes:"#4e4238",sole:"#d9d1c4"},{jacket:"#8c5a46",pants:"#4a4e57",beanie:null,hair:"#6e6258",shoes:"#3f3933",sole:"#cfc7b8"},{jacket:"#d86b4b",pants:"#24262c",beanie:null,hair:"#2c211b",shoes:"#e8e0d3",sole:"#f6f2ea"},{jacket:"#d9b13f",pants:"#202b41",beanie:null,hair:"#4b3425",shoes:"#3d3c3f",sole:"#e8e3da"},{jacket:"#7f5c91",pants:"#2f3440",beanie:null,hair:"#8c5d3a",shoes:"#5b4032",sole:"#d8d0c3"},{jacket:"#557a5a",pants:"#6a655a",beanie:null,hair:"#bfb7aa",shoes:"#5d4a3a",sole:"#d9d1c1"}];function hu(n={}){const e={jacket:14852410,pants:2569804,skin:14132093,hair:3811872,beanie:1993328,pom:15983814,shoes:8083772,sole:15524818,backpack:3491644,hasBackpack:!1,bag:null,scale:1,cap:null,...n},t=new Be,i=new Be;t.add(i);const s={jacket:Se(e.jacket,.86),jacketDark:Se(new Pe(e.jacket).multiplyScalar(.72),.9),pants:Se(e.pants,.92),skin:Se(e.skin,.66),skinShade:Se(new Pe(e.skin).multiplyScalar(.84),.7),hair:Se(e.hair,.86),shoes:Se(e.shoes,.7),sole:Se(e.sole,.8),dark:Se(2369066,.55),white:Se(15986920,.4),iris:Se(3877406,.35),lip:Se(9129541,.7),band:Se(15460058,.55,.15,{emissive:3354924,emissiveIntensity:.35})},r=(w,v,M,S=0,C=0,D=0)=>{const z=new Ze(v,M);return z.position.set(S,C,D),z.castShadow=!0,z.receiveShadow=!0,w.add(z),z},a=w=>{const v=new Be;v.position.set(w*.095,.91,0),i.add(v),r(v,new Tn(.077,.25,4,10),s.pants,0,-.21,0);const M=new Be;return M.position.set(0,-.42,0),v.add(M),r(M,new Tn(.062,.25,4,10),s.pants,0,-.19,0),r(M,new nt(.125,.11,.265,4,.045),s.shoes,0,-.378,.055),r(M,new nt(.132,.036,.275,3,.018),s.sole,0,-.432,.055),r(M,new nt(.11,.055,.07,3,.025),s.sole,0,-.405,.178),{hip:v,knee:M}},o=a(-1),l=a(1);r(i,new nt(.335,.23,.235,5,.085),s.pants,0,.945,0);const c=r(i,new nt(.425,.56,.255,7,.115),s.jacket,0,1.255,0);r(i,new nt(.418,.075,.25,4,.035),s.jacketDark,0,.995,0),r(i,new gt(.018,.49,.015),s.dark,0,1.255,.128),r(i,new gt(.034,.055,.024),s.band,0,1.47,.132),r(i,new gt(.39,.034,.012),s.band,0,1.165,.13),r(i,new gt(.39,.034,.012),s.band,0,1.14,.13);const h=r(i,new gt(.085,.058,.012),s.jacketDark,-.125,1.365,.132);r(h,new gt(.045,.012,.014),s.band,0,0,.004),r(i,new nt(.11,.075,.02,3,.02),s.jacketDark,-.115,1.075,.126),r(i,new nt(.11,.075,.02,3,.02),s.jacketDark,.115,1.075,.126);const u=r(i,new li(.1,.035,9,22),s.jacketDark,0,1.53,-.005);u.rotation.x=Math.PI/2,u.scale.set(1.08,.95,1);let f=null;if(e.hasBackpack){f=new Be,i.add(f),r(f,new nt(.34,.42,.19,5,.085),Se(e.backpack,.88),0,1.27,-.215),r(f,new nt(.26,.2,.075,4,.04),Se(new Pe(e.backpack).multiplyScalar(.8),.9),0,1.18,-.32),r(f,new nt(.3,.055,.2,3,.03),Se(new Pe(e.backpack).multiplyScalar(.7),.9),0,1.48,-.215);for(const v of[-1,1])r(f,new gt(.04,.46,.03),s.jacketDark,v*.13,1.34,-.11),r(f,new gt(.038,.42,.028),Se(2964018,.9),v*.135,1.3,.118);const w=r(f,new $t(.042,.042,.24,10),Se(7314522,.85),-.195,1.07,-.265);w.rotation.z=Math.PI/2}const d=w=>{const v=new Be;v.position.set(w*.25,1.435,0),v.rotation.z=w*.1,i.add(v),r(v,new mt(.078,12,10),s.jacket,0,.005,0),r(v,new Tn(.062,.215,4,10),s.jacket,0,-.15,0);const M=new Be;return M.position.set(0,-.305,0),v.add(M),r(M,new Tn(.054,.21,4,10),s.jacket,0,-.145,0),r(M,new $t(.058,.058,.045,12),s.jacketDark,0,-.27,0),r(M,new mt(.06,12,10),s.skin,0,-.33,.008).scale.set(.84,1.12,.94),{shoulder:v,elbow:M}},g=d(-1),_=d(1);r(i,new $t(.052,.06,.12,12),s.skin,0,1.55,0);const m=new Be;m.position.set(0,1.56,0),i.add(m),r(m,new mt(.125,26,20),s.skin,0,.095,.005).scale.set(1,1.13,.98),r(m,new mt(.075,16,12),s.skin,0,.035,.05).scale.set(1,.82,.92);for(const w of[-1,1]){r(m,new mt(.034,12,10),s.skinShade,w*.123,.095,-.002).scale.set(.52,1,.8);const v=r(m,new mt(.022,12,10),s.white,w*.044,.118,.108);v.scale.set(1,.9,.5),v.castShadow=!1;const M=r(m,new mt(.0115,10,8),s.iris,w*.044,.118,.119);M.scale.set(1,1,.45),M.castShadow=!1;const S=r(m,new gt(.05,.01,.013),s.hair,w*.044,.153,.114);S.rotation.z=-w*.1,S.castShadow=!1}r(m,new mt(.022,12,10),s.skinShade,0,.087,.128).scale.set(.8,1,.95),r(m,new gt(.045,.007,.012),s.lip,0,.048,.121).castShadow=!1;const x=s.hair;r(m,new mt(.131,22,16),x,0,.136,-.038).scale.set(1.03,.98,1);for(const w of[-1,1])r(m,new mt(.042,12,10),x,w*.112,.065,-.02).scale.set(.65,1.15,1);const T=r(m,new mt(.105,16,10),x,0,.19,.035);T.scale.set(1.12,.45,.72),T.castShadow=!1;let A=null;if(e.beanie){A=new Be,m.add(A),r(A,new mt(.139,24,16,0,Math.PI*2,0,Math.PI*.62),Se(e.beanie,.94,0,{side:St}),0,.13,-.008).scale.set(1.02,1.05,1.03);const v=r(A,new li(.128,.03,10,26),Se(new Pe(e.beanie).multiplyScalar(1.14),.95),0,.138,-.008);v.rotation.x=Math.PI/2,v.scale.set(1,.97,1),r(A,new mt(.042,14,12),Se(e.pom,.95),0,.315,-.012).scale.set(1,.95,1),T.visible=!1}else if(e.cap){A=new Be,m.add(A),r(A,new mt(.136,22,12,0,Math.PI*2,0,Math.PI*.5),Se(e.cap,.88),0,.14,-.005).scale.set(1.02,.92,1.04);const v=r(A,new $t(.13,.13,.018,20,1,!1,0,Math.PI),Se(new Pe(e.cap).multiplyScalar(.85),.9),0,.155,.095);v.rotation.y=-Math.PI/2,v.rotation.x=.12,v.scale.set(1,1,.95),T.visible=!1}if(e.bag){const w=Se(e.bag,.85);r(i,new nt(.085,.29,.3,4,.035),w,-.335,.92,0),r(i,new gt(.025,.46,.03),Se(new Pe(e.bag).multiplyScalar(.62),.86),-.31,1.2,-.05).rotation.x=-.05,r(i,new gt(.025,.46,.03),Se(new Pe(e.bag).multiplyScalar(.62),.86),-.31,1.2,.05).rotation.x=.05}return t.scale.setScalar(e.scale),t.traverse(w=>{w.isMesh&&(w.castShadow=!0,w.receiveShadow=!0)}),{root:t,visual:i,torso:c,head:m,hat:A,backpack:f,legL:o.hip,legR:l.hip,kneeL:o.knee,kneeR:l.knee,armL:g.shoulder,armR:_.shoulder,elbowL:g.elbow,elbowR:_.elbow,phase:0,amp:0,time:0,bend:0,opts:e,height:1.8*e.scale}}function uu(n,e,t,i={}){const s=i.time??0,r=t>.15,a=t>5||i.run,o=a?.74:.62,l=r?Math.min(1.25,t/(a?5.2:3.9))*o:0;n.amp=En.lerp(n.amp,l,1-Math.exp(-10*e));const c=r?2.4+Math.min(t,7.2)*1.78:0;n.phase+=e*c,n.time=s;const h=Math.sin(n.phase),u=Math.cos(n.phase),f=n.amp,d=Math.min(1,f/.25);n.legL.rotation.x=h*f,n.legR.rotation.x=-h*f,n.kneeL.rotation.x=.05+Math.max(0,-u)*f*1.35*d,n.kneeR.rotation.x=.05+Math.max(0,u)*f*1.35*d,n.armL.rotation.x=-h*f*.72,n.armR.rotation.x=h*f*.72,n.elbowL.rotation.x=-.22-Math.max(0,-h)*f*.55,n.elbowR.rotation.x=-.22-Math.max(0,h)*f*.55,n.armL.rotation.z=-.1-f*.02,n.armR.rotation.z=.1+f*.02,n.torso.rotation.y=h*f*.085,n.torso.rotation.x=.025+f*.035,n.head.rotation.y=-h*f*.045,n.head.rotation.x=-.02*f+Math.sin(s*.8+1.3)*.02*(1-d);const g=Math.abs(Math.sin(n.phase))*.032*f+Math.sin(s*1.9)*.005*(1-d);n.visual.position.y=g,n.visual.rotation.z=h*f*.022,n.bend=En.lerp(n.bend,i.bend??0,1-Math.exp(-12*e)),n.visual.rotation.x=n.bend*.55,n.visual.position.y-=n.bend*.07,n.bend>.02&&(n.armL.rotation.x-=n.bend*.85,n.armR.rotation.x-=n.bend*.85)}const mn=new mt(1,22,16),Zt=new mt(1,14,10),uh=[13846578,2063236,14000173,7163292,3829680,12079231];function fu(n,e={}){const t=e.seed??1,i=new Be,s=new Be;i.add(s),i.scale.setScalar(n.size);const r=n.length,a=n.girth,o=n.leg,l=Br(n.coat,n.coat2,700,t,.045),c=Br(n.coat2,n.coat,760,t+3,.045),h=Br(n.accent,n.coat,620,t+7,.035),u=Br(n.muzzle,n.coat2,500,t+11,.03),f=Se(1511951,.32,.05),d=Se(788744,.16,.1),g=Se(uh[(t+(e.collarShift??0))%uh.length],.62),_=Se(15122522,.3,.85),m=(F,Z,te,ue=1,$=1,j=1,se=0,ae=0,he=0)=>{const Ae=new Ze(Z,te);return Ae.scale.set(ue,$,j),Ae.position.set(se,ae,he),Ae.castShadow=!0,Ae.receiveShadow=!0,F.add(Ae),Ae},p=(F,Z,te,ue=1,$=1,j=1,se=0,ae=0,he=0)=>{const Ae=m(F,Z,te,ue,$,j,se,ae,he);return Ae.castShadow=!1,Ae},b=(1-o)*.46,x=new Be;x.position.y=.56-b,s.add(x);const y=x.position.y;m(x,mn,l,.205*a,.225*a,.4*r,0,0,0),m(x,mn,l,.212*a,.25*a,.24*r,0,.035,.19*r),m(x,mn,l,.208*a,.238*a,.24*r,0,.015,-.21*r),p(x,mn,h,.15*a,.145*a,.31*r,0,-.095*a,.03),n.saddle&&m(x,mn,c,.18*a,.168*a,.3*r,0,.093*a,-.09*r),n.socks;const T=m(x,new Tn(.108*a,.19,4,12),l,1,1,1,0,.2,.31*r);T.rotation.x=.74,m(x,mn,h,.125*a,.17*a,.12*r,0,.115,.35*r);const A=m(x,new $t(.118*a+.008,.128*a+.008,.06,20,1,!0),g,1,1,1,0,.255,.39*r);A.rotation.x=.74;const w=m(x,new mt(.03,10,8),_,1,.55,1,.02,.165,.47*r);w.castShadow=!1;const v=new Pt;v.position.set(0,.245,.43*r),x.add(v);const M=new Be;if(M.position.set(0,.31,.44*r),x.add(M),e.headTilt&&(M.rotation.z=e.headTilt),m(M,mn,l,.157,.158,.165,0,.04,.055),n.fluffy>.5){const F=n.fluffy;m(M,Zt,h,.135,.125,.125,0,0,.1),m(M,Zt,l,.08,.08,.075,-.09,.08,.075),m(M,Zt,l,.08,.08,.075,.09,.08,.075),m(M,Zt,h,.07*F,.065*F,.07*F,0,.19,.04)}n.mask&&(m(M,mn,h,.062,.085,.07,-.058,.03,.14),m(M,mn,h,.062,.085,.07,.058,.03,.14),m(M,mn,h,.032,.13,.065,0,.095,.128));const S=m(M,mn,u,.09,.077,.135,0,0,.205);n.flat?(S.scale.set(.115,.07,.09),S.position.z=.195,m(M,Zt,u,.092,.048,.06,0,-.03,.215)):m(M,Zt,u,.073,.043,.1,0,-.043,.225);const C=n.flat?.278:.328,D=p(M,Zt,f,.05,.038,.036,0,.022,C);D.castShadow=!0;for(const F of[-1,1]){p(M,Zt,h,.036,.02,.03,F*.078,.135,.152);const Z=p(M,Zt,d,.027,.03,.025,F*.076,.085,.172);Z.castShadow=!1,p(M,Zt,Se(16777215,.2),.0075,.0085,.006,F*.068,.098,.193);const te=p(M,Zt,h,.033,.014,.022,F*.074,.137,.15);te.rotation.z=-F*.25}const z=[];for(const F of[-1,1]){const Z=new Be;if(Z.position.set(F*.118,.105,.045),M.add(Z),n.ear==="floppy"){const te=n.earSize,ue=m(Z,new nt(.085*te,.23*te,.05,5,.028),c,1,1,1,F*.018,-.095*te,.005);ue.rotation.z=F*.16,ue.rotation.x=.1}else if(n.ear==="bat"){const te=n.earSize,ue=m(Z,mn,l,.07*te,.145*te,.045,F*.025,.085*te,0);ue.rotation.z=-F*.3}else if(n.ear==="semi"){const te=m(Z,new ls(.066,.18,10),l,1,1,.75,F*.018,.075,0);te.rotation.z=-F*.52}else{const te=n.earSize,ue=m(Z,new ls(.077*te,.21*te,12),l,1,1,.8,F*.012,.105*te,-.005);ue.rotation.z=-F*.2,ue.rotation.x=-.08;const $=p(Z,new ls(.045*te,.145*te,10),Se(10250848,.9),1,1,.45,F*.012,.098*te,.015);$.rotation.z=-F*.2,$.rotation.x=-.08}z.push(Z)}const U=new Be;U.position.set(0,.12,-.42*r),U.rotation.order="YXZ",x.add(U);const k=n.tail;if(k==="pom")m(U,new Tn(.045,.08,4,8),l,1,1,1,0,.07,0),m(U,Zt,n.fluffy>.5?h:l,.085,.09,.085,0,.17,0),U.rotation.x=-.35;else if(k==="curl"){const F=m(U,new li(.145,.052,9,20,Math.PI*1.3),l);F.rotation.set(0,Math.PI/2,Math.PI*.52),F.position.set(0,.09,-.035),U.rotation.x=0}else{const F=k==="feather",Z=k==="saber",te=Z?-1.02:k==="curl"?-.8:-1.12;U.rotation.x=te;const ue=F?.36:Z?.37:.31;m(U,new Tn(F||Z?.058:.047,ue,4,9),l,1,1,1,0,.05+ue*.5,0),F?m(U,Zt,h,.085,.16,.085,0,.05+ue*.86,0):Z&&m(U,Zt,c,.062,.11,.062,0,.06+ue*.9,0)}const O=.125*a+.006,W=.265*r,N=-.275*r,V=.062*(.84+.16*a),Y=[],X=[[-O,W,"FL",0],[O,W,"FR",Math.PI],[-O,N,"BL",Math.PI],[O,N,"BR",0]];for(const[F,Z,te,ue]of X){const $=new Be;$.position.set(F,.46*o,Z),s.add($);const j=.2*o,se=.19*o,ae=V*(.86+.14*o);m($,new Tn(ae,j,4,9),l,1,1,1,0,-j*.5-.02,0);const he=new Be;he.position.set(0,-j-.02,0),$.add(he);const Ae=n.socks&&(te==="FL"||te==="FR"||te==="BR")?h:l;m(he,new Tn(ae*.82,se,4,9),Ae,1,1,1,0,-se*.5,0);const ot=m(he,new nt(.115*(.9+.1*a),.068,.165,4,.032),n.socks?h:l,1,1,1,0,-se-.012,.03);ot.castShadow=!0,Y.push({pivot:$,knee:he,name:te,off:ue,upper:j,lower:se})}return i.traverse(F=>{F.isMesh&&(F.castShadow=!0)}),{root:i,visual:s,body:x,head:M,tail:U,ears:z,legs:Y,leashAnchor:v,breed:n,size:n.size,bodyBaseY:y,phase:Math.random()*Math.PI*2,seed:t,bodyDrop:b,fur:l}}function fl(n,e,t,i={}){const s=i.time??0,r=En.clamp(t/2,0,1.18),a=i.pose??"walk",o=i.excite??0;n.phase+=e*(5.2+Math.min(t,6.5)*2.15);const l=n.phase,c=.62*r;for(const m of n.legs){const p=Math.sin(l+m.off);m.pivot.rotation.x=p*c,m.knee.rotation.x=Math.max(0,Math.sin(l+m.off+Math.PI/2))*c*.95}const h=Math.sin(s*1.7+n.seed*1.3)*.0035;let u=n.bodyBaseY+Math.abs(Math.sin(l))*.017*r+h,f=0,d=Math.sin(l)*.025*r,g=0;a==="poop"&&(u-=.065,f=-.16),o>.01&&(u+=Math.abs(Math.sin(s*11))*.015*o),n.body.position.y=u,n.body.position.x=g,n.body.rotation.x=En.lerp(n.body.rotation.x,f,1-Math.exp(-12*e)),n.body.rotation.z=d,n.head.rotation.x=Math.sin(l*2)*.028*r+(a==="poop"?.16:0),n.head.rotation.y=Math.sin(s*.72+n.seed*2.1)*.16*(1-Math.min(1,r)),n.head.position.y=.31+Math.sin(l*2+.6)*.012*r;const _=7.5+o*8;n.tail.rotation.y=Math.sin(s*_+n.seed)*(.38+.25*o+.1*r)*(a==="poop"?.35:1);for(let m=0;m<n.ears.length;m++){const p=n.ears[m],b=Math.sin(l*2+m*1.2)*.05*r+Math.sin(s*2+m)*.02;p.rotation.x=En.lerp(p.rotation.x,b,1-Math.exp(-10*e))}}let lo=null;function hv(){if(lo)return lo;const n=document.createElement("canvas");n.width=128,n.height=128;const e=n.getContext("2d"),t=e.createRadialGradient(64,64,10,64,64,62);t.addColorStop(0,"#ffb23e"),t.addColorStop(1,"#e2662c"),e.fillStyle=t,e.beginPath(),e.arc(64,64,56,0,Math.PI*2),e.fill(),e.lineWidth=8,e.strokeStyle="#fff7e8",e.stroke(),e.fillStyle="#fff7e8",e.font="900 86px Manrope, Arial, sans-serif",e.textAlign="center",e.textBaseline="middle",e.fillText("!",64,68);const i=new Vh(n);return i.colorSpace=Ht,lo=i,i}const fh={hatch:{len:3.95,wid:1.74,bodyH:.62,cabinLen:2.05,cabinH:.6,cabinZ:-.3,wheelR:.32},sedan:{len:4.5,wid:1.78,bodyH:.6,cabinLen:2,cabinH:.56,cabinZ:-.18,wheelR:.32},suv:{len:4.35,wid:1.84,bodyH:.78,cabinLen:2.3,cabinH:.72,cabinZ:-.32,wheelR:.36},van:{len:4.95,wid:1.94,bodyH:1.18,cabinLen:2.95,cabinH:.86,cabinZ:-.28,wheelR:.36}},ns=["#c64f3d","#2f6b8f","#e0ad46","#5c7a5a","#ece6da","#414a55","#8d5b9a","#d97b4a","#3c8a86","#b33a4a"];let uv=1e3;function dh(n,e={}){const t=fh[e.type??"hatch"]||fh.hatch,{len:i,wid:s,bodyH:r,cabinLen:a,cabinH:o,cabinZ:l,wheelR:c}=t,h=e.color??ns[0],u=new Be,f=new Be;u.add(f);const d=z_(h,.3,.42,{envMapIntensity:1.25,clearcoat:.9,clearcoatRoughness:.1}),g=Se(new Pe(h).multiplyScalar(.62),.55,.3),_=Se(2106152,.62,.25),m=new aa({color:1582639,roughness:.06,metalness:.35,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.6}),p=Se(1381911,.92,.02),b=Se(12172736,.32,.82),x=Se(16775394,.25,.1,{emissive:16770989,emissiveIntensity:1.25}),y=Se(10230294,.35,.1,{emissive:16722460,emissiveIntensity:.55}),T=new je({map:k_(`WX ${uv++%9e3+1e3+(e.plateOffset??0)}`),roughness:.5,metalness:.05}),A=(V,Y,X,F=0,Z=0,te=0,ue=!0,$=!0)=>{const j=new Ze(Y,X);return j.position.set(F,Z,te),j.castShadow=ue,j.receiveShadow=$,V.add(j),j},w=.34,v=w+r*.5;A(f,new nt(s,r,i,5,.2),d,0,v,0),A(f,new nt(s+.03,.2,i*.98,3,.07),g,0,w+.52,0,!1,!0);const M=i/2-.03;A(f,new nt(s*.99,.22,.18,4,.07),_,0,w+.36,M,!0,!0),A(f,new nt(s*.99,.22,.18,4,.07),_,0,w+.36,-M,!0,!0),A(f,new nt(s*.46,.17,.06,3,.025),_,0,w+.72,i/2+.005,!1,!1);for(let V=-1;V<=1;V++)A(f,new gt(s*.42,.018,.02),b,0,w+.72+V*.045,i/2+.04,!1,!1);const S=s/2-.32,C=w+r*.72;for(const V of[-1,1])A(f,new nt(.34,.15,.07,3,.035),x,V*S,C,i/2+.012,!1,!1),A(f,new nt(.31,.14,.07,3,.035),y,V*S,C,-i/2-.012,!1,!1),(e.type==="van"||e.type==="suv")&&A(f,new nt(.26,.1,.05,3,.025),x,V*S,C-.16,i/2+.015,!1,!1);const D=A(f,new _t(.5,.125),T,0,w+.42,i/2+.078,!1,!1);D.castShadow=!1;const z=A(f,new _t(.5,.125),T,0,w+.55,-i/2-.078,!1,!1);z.rotation.y=Math.PI,z.castShadow=!1;const U=v+r/2+o/2-.04;A(f,new nt(s*.85,o,a,5,.19),m,0,U,l,!0,!0);const k=v+r/2+o-.02;A(f,new nt(s*.83,.1,a*.9,4,.055),d,0,k,l-.02,!0,!0);for(const V of[-1,1]){const Y=V*(s*.425+.004);for(const X of[l+a*.43,l-a*.43,l+.02])A(f,new gt(.045,o*.92,X===l+.02?.09:.11),d,Y,U,X,!1,!1);A(f,new nt(.14,.1,.2,3,.04),d,V*(s/2+.09),v+r/2+.14,l+a*.36,!0,!0)}for(const V of[-.5,.5])for(const Y of[l+.1,l-a*.3])A(f,new gt(.02,.035,.16),b,V*s*.93,v+.1,Y,!1,!1);if(e.type==="suv")for(const V of[-1,1])A(f,new nt(.05,.06,a*.76,3,.025),b,V*s*.33,k+.07,l,!0,!0);e.type==="van"&&(A(f,new nt(s*.035,.34,i*.5,3,.02),Se(14257964,.5),s/2+.005,v+.12,.1,!1,!1),A(f,new nt(s*.035,.34,i*.5,3,.02),Se(14257964,.5),-s/2-.005,v+.12,.1,!1,!1));const O=[],W=i/2-.86,N=s/2-.085;for(const V of[-1,1])for(const Y of[-W,W]){const X=new Be;X.position.set(V*N,c,Y),u.add(X);const F=A(X,new $t(c,c,.23,20),p,0,0,0,!0,!0);F.rotation.z=Math.PI/2;const Z=A(X,new $t(c*.56,c*.56,.238,12),b,0,0,0,!1,!1);Z.rotation.z=Math.PI/2;for(let te=0;te<5;te++){const ue=A(X,new gt(.245,.045,.045),_,0,0,0,!1,!1);ue.rotation.x=te/5*Math.PI,ue.position.y=Math.cos(te/5*Math.PI)*c*.3,ue.position.z=Math.sin(te/5*Math.PI)*c*.3,ue.rotation.x=0}O.push(X)}return u.traverse(V=>{V.isMesh&&(V.castShadow=V.castShadow!==!1)}),{root:u,body:f,wheels:O,paint:d,headMat:x,tailMat:y,dims:t,len:i,wid:s,setBrake(V){y.emissiveIntensity=V?1.9:.55}}}function fv(n,e={}){const t=kn(654321),i=new Be;n.scene.add(i);const s=e.getPlayer??(()=>null),r=e.getPedestrians??(()=>[]),a=e.onHorn??(()=>{}),o=[-17.5,40.6],l=[{x:Ct.parked[0],type:"hatch",color:"#d7d1c5"},{x:Ct.parked[1],type:"suv",color:"#3c6e8f"},{x:Ct.parked[2],type:"sedan",color:"#a9433a"},{x:Ct.parked[3],type:"hatch",color:"#e0ad46"},{x:Ct.vanX,type:"van",color:"#ece6da"}];for(let g=0;g<l.length;g++){const _=l[g],m=dh(n,{type:_.type,color:_.color,plateOffset:300+g*17}),p=_.x+(t()-.5)*.16,b=Ct.vanZ-.05+(t()-.5)*.1;m.root.position.set(p,.055,b),m.root.rotation.y=Math.PI+(t()-.5)*.05,m.setBrake(!1),i.add(m.root),n.addBoxCol(p-m.wid/2-.12,p+m.wid/2+.12,b-m.len/2-.12,b+m.len/2+.12,"parked-car")}const c=2,h=[],u=["hatch","sedan","suv","hatch","sedan"],f=[{dir:1,x:-48},{dir:1,x:-10},{dir:1,x:28},{dir:-1,x:46},{dir:-1,x:4}];for(let g=0;g<f.length;g++){const _=ns[(g*3+1)%ns.length],m=u[g%u.length],p=dh(n,{type:m,color:_,plateOffset:500+g*23});p.root.rotation.y=f[g].dir>0?Math.PI/2:-Math.PI/2,i.add(p.root);const b=7.4+t()*2.6,x={mesh:p,dir:f[g].dir,laneZ:f[g].dir>0?c:-c,x:f[g].x,speed:b*.8,cruise:b,hornTimer:0,wait:0,colorIdx:(g*3+1)%ns.length,typeIdx:g%u.length};p.root.position.set(x.x,.052,x.laneZ),h.push(x)}return new Be,{update:(g,_)=>{const m=[],p=s();p&&m.push({x:p.x,z:p.z,isPlayer:!0});for(const x of r())m.push({x:x.x,z:x.z,isPlayer:!1});const b=x=>m.some(y=>Math.abs(y.x-x)<2.7&&Math.abs(y.z)<5.4);for(const x of h){if(x.wait>0){x.wait-=g,x.mesh.root.visible=!1,x.wait<=0&&(x.dir=t()>.5?1:-1,x.laneZ=x.dir>0?c:-c,x.x=-x.dir*(70+t()*4),x.cruise=7.4+t()*2.8,x.speed=x.cruise,x.colorIdx=Math.floor(t()*ns.length),x.typeIdx=Math.floor(t()*u.length),x.mesh.paint.color.set(ns[x.colorIdx]),x.mesh.root.rotation.y=x.dir>0?Math.PI/2:-Math.PI/2,x.hornTimer=0,x.mesh.root.visible=!0,x.mesh.root.position.set(x.x,.052,x.laneZ));continue}const y=x.mesh.len/2;let T=x.cruise,A=1/0,w=!1;for(const S of o){const D=(S-x.dir*(1.75+y+.35)-x.x)*x.dir;if(!(D<-1.2||D>14)&&b(S)&&D>-1.2){A=Math.min(A,Math.max(0,D-.25));const z=Math.max(0,(D-.5)*.85);z<T&&(T=z,w=!0)}}for(const S of m){if(Math.abs(S.z-x.laneZ)>1.55)continue;const z=(S.x-x.x)*x.dir-y;if(z>-.4&&z<9.5){const U=Math.max(0,(z-1.7)*1.05);U<T&&(T=U,w=!0),z>1.2?A=Math.min(A,Math.max(0,z-1.25)):A=0}}T<x.speed?x.speed=Math.max(T,x.speed-12*g):x.speed=Math.min(T,x.speed+3.2*g),A!==1/0&&A<=.001&&(x.speed=Math.min(x.speed,.4));let v=x.speed*g;A!==1/0&&(v=Math.min(v,A)),v<=1e-4&&(v=0,x.speed=Math.min(x.speed,.15)),x.x+=x.dir*v,x.mesh.setBrake(w||x.speed<.4),x.mesh.root.position.set(x.x,.052,x.laneZ);const M=v/x.mesh.dims.wheelR;for(const S of x.mesh.wheels)S.rotation.x+=M;if(p&&x.speed<.3){const S=(p.x-x.x)*x.dir;S>0&&S<y+5&&Math.abs(p.z-x.laneZ)<1.7?(x.hornTimer+=g,x.hornTimer>1.6&&(x.hornTimer=-3,a(x))):x.hornTimer>0&&(x.hornTimer=0)}else x.hornTimer>0&&(x.hornTimer=0);Math.abs(x.x)>70&&(x.wait=1.2+t()*2.8,x.mesh.root.visible=!1)}},traffic:h,parkedRoot:i}}const dl=2.9,ks=1.55,co=dl+.35,xi=.075;class ho{constructor(e,t=!0){this.pts=e.map(r=>Array.isArray(r)?{x:r[0],z:r[1]}:{x:r.x,z:r.z}),this.closed=t,this.cum=[0];for(let r=1;r<this.pts.length;r++){const a=this.pts[r-1],o=this.pts[r];this.cum[r]=this.cum[r-1]+Math.hypot(o.x-a.x,o.z-a.z)}const i=this.pts[this.pts.length-1],s=this.pts[0];this.length=this.cum[this.cum.length-1]+(t?Math.hypot(s.x-i.x,s.z-i.z):0)}at(e,t){let i=e%this.length;i<0&&(i+=this.length);const s=this.pts.length;let r=0,a=s-1;for(;r<a;){const d=r+a+1>>1;this.cum[d]<=i?r=d:a=d-1}const o=r,l=this.pts[o];let c,h=this.cum[o],u;o<s-1?(c=this.pts[o+1],u=this.cum[o+1]-h):this.closed?(c=this.pts[0],u=this.length-h):(c=l,u=1);const f=u>1e-6?Math.min(1,Math.max(0,(i-h)/u)):0;return t.x=l.x+(c.x-l.x)*f,t.z=l.z+(c.z-l.z)*f,t.heading=Math.atan2(c.x-l.x,c.z-l.z),t}}function dv(n,e){const t=new Nl(n.map(([s,r])=>new L(s,0,r)),!1,"centripetal"),i=[];for(let s=0;s<=e;s++){const r=t.getPointAt(s/e);i.push({x:r.x,z:r.z})}return i}function pv(){const n=new ho([[-17.5,5.62],[40.6,5.62],[40.6,-5.62],[-17.5,-5.62]],!0),e=[],t=7.2,i=40;for(let u=0;u<i;u++){const f=u/i*Math.PI*2;e.push({x:Jt.x+Math.cos(f)*t,z:Jt.z+Math.sin(f)*t})}const s=new ho(e,!0),a=dv([[-17.5,-9.4],[-17.65,-11.6],[-19.3,-14.9],[-22.3,-18.2],[-24.8,-21.9],[-26.1,-25.3],[-27.72,-29.11]],34),o=Math.atan2(-29.11-Jt.z,-27.72-Jt.x),l=[];for(let u=1;u<36;u++){const f=o+u/36*Math.PI*2;l.push({x:Jt.x+Math.cos(f)*t,z:Jt.z+Math.sin(f)*t})}const c=a.slice(0,-1).reverse(),h=new ho([...a,...l,...c],!0);return{sidewalk:n,plazaRing:s,gateLoop:h}}const pl=["Dzień dobry!","Miłego spaceru!","Śliczne pieski!","Piękny dziś dzień!"];let Yr=null;function mv(){return Yr||(Yr=pl.map(n=>Dt(512,192,(e,t,i)=>{e.clearRect(0,0,t,i);const s=16,r=10,a=t-32,o=130,l=38;e.beginPath(),e.roundRect(s,r,a,o,l),e.fillStyle="#fffaf0",e.fill(),e.strokeStyle="#1b4338",e.lineWidth=7,e.stroke(),e.beginPath(),e.moveTo(t/2-34,r+o-5),e.lineTo(t/2,r+o+40),e.lineTo(t/2+34,r+o-5),e.closePath(),e.fillStyle="#fffaf0",e.fill(),e.beginPath(),e.moveTo(t/2-34,r+o+1),e.lineTo(t/2,r+o+40),e.lineTo(t/2+34,r+o+1),e.stroke(),e.fillStyle="#1b3b32",e.font='700 54px "Fraunces Variable", Georgia, serif',e.textAlign="center",e.textBaseline="middle",e.fillText(n,t/2,r+o/2+3)})),Yr)}function uo(n,e,t,i){const s=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+s*(1-Math.exp(-t*i))}function gv(n,e={}){const{scene:t}=n,i=e.getPlayer??(()=>({x:0,z:0})),s=e.getHasDogs??(()=>!1),r=e.onIncident??(()=>{}),a=e.onGreet??(()=>{}),o=pv(),l=hv(),c=mv(),h=new xn(dl-.07,dl+.04,72),u=new xn(ks-.055,ks+.025,56),f=new xn(.58,.69,40),d=[{kind:"dog",route:"sidewalk",dist:6,dir:1,speed:1.16,pal:2,scale:1,bag:null,dogBreed:"owczarek",dogSeed:11},{kind:"neutral",route:"sidewalk",dist:40,dir:1,speed:1.28,pal:3,scale:.97,bag:"#8a6b4a"},{kind:"dog",route:"sidewalk",dist:76,dir:-1,speed:1.06,pal:6,scale:.98,bag:null,dogBreed:"husky",dogSeed:23},{kind:"neutral",route:"sidewalk",dist:112,dir:-1,speed:1.2,pal:4,scale:1.03,bag:"#3f5f8a"},{kind:"dog",route:"plazaRing",dist:11,dir:1,speed:.96,pal:5,scale:.96,bag:"#8a6b4a",dogBreed:"border",dogSeed:37},{kind:"neutral",route:"plazaRing",dist:30,dir:-1,speed:1.04,pal:1,scale:1.02,bag:null},{kind:"dog",route:"gateLoop",dist:18,dir:1,speed:1.02,pal:1,scale:1.01,bag:null,dogBreed:"beagle",dogSeed:41},{kind:"neutral",route:"gateLoop",dist:68,dir:-1,speed:1.12,pal:2,scale:.99,bag:"#6f5a3e"}],g=[],_=[];for(let y=0;y<d.length;y++){const T=d[y],A=o[T.route],w=A.at(T.dist,{}),v=hh[T.pal%hh.length],M=hu({jacket:v.jacket,pants:v.pants,hair:v.hair??"#3a2a20",beanie:null,shoes:v.shoes,sole:v.sole,scale:T.scale,hasBackpack:!1,bag:T.bag??null,skin:["#d7a37d","#c58f68","#e2b592","#b67e59"][y%4]});M.root.position.set(w.x,xi,w.z),M.root.rotation.y=w.heading+(T.dir<0?Math.PI:0),t.add(M.root);const S={id:y,kind:T.kind,route:A,dist:T.dist,dir:T.dir,speed:T.speed,baseSpeed:T.speed,x:w.x,z:w.z,heading:w.heading+(T.dir<0?Math.PI:0),scale:T.scale,rig:M,pal:T.pal,bag:T.bag??null,alert:0,alertActive:!1,incidentCd:0,lungeTimer:0,greetCd:2+y*1.7,greetTimer:0,bubbleVariant:0,wavePhase:y*1.3,_sample:{}};if(T.kind==="dog"){const C=new jt({color:15246906,transparent:!0,opacity:.16,depthWrite:!1,side:St}),D=new Ze(h,C);D.rotation.x=-Math.PI/2,D.position.set(w.x,.105,w.z),D.renderOrder=1,t.add(D);const z=new jt({color:14172975,transparent:!0,opacity:0,depthWrite:!1,side:St}),U=new Ze(u,z);U.rotation.x=-Math.PI/2,U.position.set(w.x,.108,w.z),U.renderOrder=2,t.add(U);const k=new _s({map:l,transparent:!0,opacity:.55,depthWrite:!1,depthTest:!1}),O=new er(k);O.position.set(w.x,2.55*T.scale,w.z),O.scale.set(.58,.58,1),O.renderOrder=30,t.add(O),S.ring=D,S.ringMat=C,S.hitRing=U,S.hitMat=z,S.icon=O,S.iconMat=k;const W=oa.find(ue=>ue.id===T.dogBreed)??oa[0],N=fu(W,{seed:T.dogSeed,collarShift:y});N.root.scale.setScalar(W.size*.96),t.add(N.root);const V=Math.cos(S.heading),Y=-Math.sin(S.heading),X=Math.sin(S.heading),F=Math.cos(S.heading),Z=w.x+V*.62+X*.3,te=w.z+Y*.62+F*.3;N.root.position.set(Z,xi,te),N.root.rotation.y=S.heading,S.dog={rig:N,x:Z,z:te,heading:S.heading,speed:0,leash:new cu(t,"#b34a35",.012),breed:W},_.push(S)}else{const C=new jt({color:8839360,transparent:!0,opacity:0,depthWrite:!1,side:St}),D=new Ze(f,C);D.rotation.x=-Math.PI/2,D.position.set(w.x,.105,w.z),D.renderOrder=1,t.add(D),S.ring=D,S.ringMat=C;const z=new _s({map:c[0],transparent:!0,opacity:0,depthWrite:!1,depthTest:!1}),U=new er(z);U.position.set(w.x,2.5*T.scale,w.z),U.scale.set(1.9,.71,1),U.renderOrder=30,U.visible=!1,t.add(U),S.bubble=U,S.bubbleMat=z}g.push(S)}const m=new L,p=new L,b={};return{update:(y,T)=>{const A=i(),w=s();for(const v of g){const M=v.kind==="dog";let S=Math.hypot(A.x-v.x,A.z-v.z),C=!1,D=null;if(M){v.incidentCd>0&&(v.incidentCd=Math.max(0,v.incidentCd-y)),v.lungeTimer>0&&(v.lungeTimer=Math.max(0,v.lungeTimer-y));const U=S<co;v.alertActive=U;const k=U?En.clamp((co+.4-S)/(co+.4-ks),.3,1):0;v.alert+=(k-v.alert)*(1-Math.exp(-9*y)),U&&(C=!0,D=Math.atan2(A.x-v.x,A.z-v.z)),S<ks&&v.incidentCd<=0&&(v.incidentCd=7,v.lungeTimer=.85,v.alert=1,r(v,S))}if(C)D!==null&&(v.heading=uo(v.heading,D,8,y));else{v.dist+=v.dir*v.baseSpeed*y,v.route.at(v.dist,b);const U=b.x,k=b.z,O=b.heading+(v.dir<0?Math.PI:0);v.x+=(U-v.x)*(1-Math.exp(-14*y)),v.z+=(k-v.z)*(1-Math.exp(-14*y)),v.heading=uo(v.heading,O,7,y)}v.rig.root.position.set(v.x,xi,v.z),v.rig.root.rotation.y=v.heading;const z=C?0:v.baseSpeed;if(uu(v.rig,y,z,{time:T}),!M){v.greetCd>0&&(v.greetCd-=y),v.greetTimer>0&&(v.greetTimer-=y);const U=S<4.4;if(U&&v.greetTimer<=0&&v.greetCd<=0&&!v.bubble.visible){v.greetTimer=2.4,v.greetCd=15;let O;w&&Math.random()<.55?O=2:O=Math.floor(Math.random()*pl.length),O===2&&!w&&(O=0),v.bubbleVariant=O,v.bubbleMat.map=c[O],v.bubbleMat.needsUpdate=!0,v.bubble.visible=!0,a(v,pl[O])}if(v.bubble.visible){const O=v.greetTimer>0;v.bubbleMat.opacity+=((O?1:0)-v.bubbleMat.opacity)*(1-Math.exp(-10*y)),!O&&v.bubbleMat.opacity<.02&&(v.bubble.visible=!1,v.bubbleMat.opacity=0),v.bubble.position.set(v.x,xi+2.52*v.scale+Math.sin(T*2.2+v.id)*.04,v.z)}if(v.greetTimer>.15){const O=Math.sin(T*9+v.wavePhase)*.28;v.rig.armR.rotation.x=-2.25+O,v.rig.armR.rotation.z=.34,v.rig.elbowR.rotation.x=-.55+O*.7}const k=En.clamp((12-S)/12,0,1)*(U?.42:.22);v.ringMat.opacity+=(k-v.ringMat.opacity)*(1-Math.exp(-6*y)),v.ring.position.set(v.x,.105,v.z)}if(M){v.ring.position.set(v.x,.105,v.z),v.hitRing.position.set(v.x,.108,v.z);const U=En.clamp((22-S)/8,0,1),k=U*(.1+v.alert*.5+(v.alertActive?Math.sin(T*9)*.06:0));v.ringMat.opacity=Math.max(0,k);const O=new Pe().setHSL(En.lerp(.105,.015,v.alert),.82,.54);v.ringMat.color.copy(O),v.hitMat.opacity=U*v.alert*(.26+Math.sin(T*10)*.08),v.ring.visible=k>.004,v.hitRing.visible=v.hitMat.opacity>.004;const W=v.alertActive||S<9,N=v.alertActive?.95+Math.sin(T*11)*.05:En.clamp((9-S)/9,0,1)*.5;v.iconMat.opacity+=((W?N:0)-v.iconMat.opacity)*(1-Math.exp(-10*y)),v.icon.visible=v.iconMat.opacity>.02;const V=v.alertActive?1+Math.sin(T*10)*.07:1;v.icon.position.set(v.x,xi+2.42*v.scale+Math.sin(T*2.4+v.id)*.05,v.z),v.icon.scale.set(.58*V,.58*V,1);const Y=v.dog,X=Math.sin(v.heading),F=Math.cos(v.heading),Z=Math.cos(v.heading),te=-Math.sin(v.heading);let ue,$;if(v.alertActive){const ze=A.x-v.x,Le=A.z-v.z,_e=Math.hypot(ze,Le)||1;ue=v.x+ze/_e*1.05+Z*.22,$=v.z+Le/_e*1.05+te*.22}else ue=v.x+Z*.62+X*.32,$=v.z+te*.62+F*.32;const j=ue-Y.x,se=$-Y.z,ae=Math.hypot(j,se),he=Y.x,Ae=Y.z;if(ae>3.2)Y.x=ue,Y.z=$,Y._speed=0;else if(ae>.04){const ze=v.alertActive?4.4:Math.max(2.6,v.baseSpeed*1.9),Le=Math.min(ze,ae*3.4);Y._speed=(Y._speed??0)+(Le-(Y._speed??0))*(1-Math.exp(-10*y));const _e=Math.min(ae,Y._speed*y);Y.x+=j/ae*_e,Y.z+=se/ae*_e}else Y._speed=0;const ot=y>0?Math.min(6,Math.hypot(Y.x-he,Y.z-Ae)/y):0;Y.speed=ot;let I;v.alertActive?I=Math.atan2(A.x-Y.x,A.z-Y.z):ae>.25?I=Math.atan2(j,se):I=v.heading,Y.heading=uo(Y.heading,I,10,y),Y.rig.root.position.set(Y.x,xi,Y.z),Y.rig.root.rotation.y=Y.heading,fl(Y.rig,y,ot,{time:T+v.id,excite:v.alertActive?.9:.25,pose:"walk"});const et=v.scale;m.set(v.x+Z*.31*et+X*.08,xi+1.02*et,v.z+te*.31*et+F*.08),Y.rig.leashAnchor.getWorldPosition(p),Y.leash.update(m,p,.9)}}},pedestrians:g,dogWalkers:_,routes:o}}const kl="lapa-w-lape-save-v1",Mi=.075,_v={pickup:"#efb04a",walk:"#39a99a",return:"#63aa62"},fo=[{x:-.78,back:.42},{x:.78,back:.42},{x:-1.28,back:1.15},{x:1.28,back:1.15}];function Pn(n,e,t){return Math.max(e,Math.min(t,n))}function ts(n,e,t,i){return n+(e-n)*(1-Math.exp(-t*i))}function Zr(n,e,t,i){const s=Math.atan2(Math.sin(e-n),Math.cos(e-n));return n+s*(1-Math.exp(-t*i))}function vv(){const n={v:1,cash:sn.startCash,upgrades:{...D_},stats:{jobs:0,earned:0,spent:0,poopsCleaned:0,incidents:0,distance:0},sound:!0,discovered:[]};try{const e=localStorage.getItem(kl);if(!e)return n;const t=JSON.parse(e);if(!t||typeof t!="object")return n;n.cash=Number.isFinite(t.cash)?Math.max(0,Math.round(t.cash)):n.cash,n.sound=t.sound!==!1,n.discovered=Array.isArray(t.discovered)?t.discovered.filter(i=>typeof i=="string"):[];for(const i of la){const s=t.upgrades?.[i.id];n.upgrades[i.id]=Number.isFinite(s)?Pn(Math.floor(s),0,i.costs.length):0}for(const i of Object.keys(n.stats))Number.isFinite(t.stats?.[i])&&(n.stats[i]=t.stats[i]);return n}catch{return n}}function xv(n){try{localStorage.setItem(kl,JSON.stringify(n))}catch{}}function Mv(n,e,t,i,s){n.save(),n.fillStyle=s,n.beginPath(),n.ellipse(e,t+11*i,21*i,17*i,0,0,Math.PI*2),n.fill();for(const[r,a,o]of[[-24,-10,9],[-9,-23,9.5],[9,-23,9.5],[24,-10,9]])n.beginPath(),n.ellipse(e+r*i,t+a*i,o*i,o*1.28*i,0,0,Math.PI*2),n.fill();n.restore()}function yv(n,e,t){return Dt(512,160,(i,s,r)=>{i.clearRect(0,0,s,r),i.beginPath(),i.roundRect(6,6,s-12,r-12,34),i.fillStyle="rgba(15, 36, 30, 0.93)",i.fill(),i.strokeStyle=t,i.lineWidth=5,i.stroke(),i.beginPath(),i.arc(72,80,44,0,Math.PI*2),i.fillStyle=t,i.fill(),Mv(i,72,78,1.05,"#15392f"),i.textAlign="left",i.textBaseline="middle";let a=38;for(i.font=`700 ${a}px "Fraunces Variable", Georgia, serif`;i.measureText(n).width>348&&a>24;)a-=2,i.font=`700 ${a}px "Fraunces Variable", Georgia, serif`;i.fillStyle="#fbf4e4",i.fillText(n,132,64),i.font='600 22px "Manrope Variable", Arial, sans-serif',i.fillStyle="rgba(251, 244, 228, 0.78)",i.fillText(e,133,107,352)})}let Jr=null;function Sv(){return Jr||(Jr=Dt(96,128,(n,e,t)=>{n.clearRect(0,0,e,t),n.lineCap="round";const i=[[26,"#9bd06c"],[48,"#e9f5c9"],[70,"#9bd06c"]];for(let s=0;s<i.length;s++){const[r,a]=i[s];n.strokeStyle=a,n.globalAlpha=.85,n.lineWidth=6,n.beginPath(),n.moveTo(r,t-8),n.bezierCurveTo(r-14,t*.72,r+14,t*.5,r,t*.28),n.bezierCurveTo(r-10,t*.14,r+8,t*.06,r+2,4),n.stroke()}n.globalAlpha=1}),Jr)}class bv{constructor({scene:e,camera:t,ctx:i,houses:s,housesWorld:r,water:a,audio:o}){this.scene=e,this.camera=t,this.ctx=i,this.colliders=i.colliders,this.audio=o,this.water=a,this.houses=s,this.housePickups=s.map(h=>({x:h.pickup.x,z:h.pickup.z})),this.rng=kn(20251226),this.state=vv(),this.soundOn=this.state.sound!==!1,o&&o.setEnabled(this.soundOn),this.onToast=null,this.onFloat=null,this.onInteractionChange=null,this.simTime=0,this.uiVersion=0,this.adSeq=0,this.jobSeq=0,this.poopSeq=0,this.activeJobs=[],this.ads=[],this.pack=[],this.waitingDogs=new Map,this.poops=[],this.interaction=null,this.nearPoop=null,this.warning={active:!1,level:0,distance:0},this.incidentFlash=0,this.incidentLock=-10,this.discovered=new Set(this.state.discovered),this._poopHintShown=!1,this._tmpPos={x:0,z:0},this._tmpV=new L;const l=vi.start,c=hu({jacket:"#e2a13a",pants:"#27364c",beanie:"#1e6a70",pom:"#f3e4c6",shoes:"#7b593c",sole:"#ece3d2",hasBackpack:!0,backpack:"#35473c",skin:"#d7a37d",hair:"#3a2a20"});this.scene.add(c.root),this.player={x:l.x,z:l.z,heading:l.heading,speed:0,rig:c,bend:0,cleanTimer:0,moving:!1},c.root.position.set(this.player.x,Mi,this.player.z),c.root.rotation.y=this.player.heading,this.input={x:0,y:0},this.cam={yaw:0,pitch:.34,dist:6.3,lastInput:-10,obstruct:1,target:new L(this.player.x,1.34,this.player.z)},this.markerGeos={ring:new xn(1.16,1.42,48),inner:new xn(.56,.65,40),disc:new ci(1.12,40),beam:new $t(.42,.74,5.6,22,1,!0)},this.poopAssets={blob:new mt(1,14,10),mat:new je({color:5913124,roughness:.62,metalness:.02,envMapIntensity:.45}),mat2:new je({color:7227437,roughness:.58,metalness:.02,envMapIntensity:.5}),shadowGeo:new ci(.22,18),shadowMat:new jt({color:1713180,transparent:!0,opacity:.24,depthWrite:!1}),ringGeo:new xn(.42,.53,28),ringMat:new jt({color:16765803,transparent:!0,opacity:.92,depthWrite:!1,side:St}),stinkMat:new _s({map:Sv(),transparent:!0,opacity:.72,depthWrite:!1})},this.npc=gv(i,{getPlayer:()=>this.player,getHasDogs:()=>this.pack.length>0,onIncident:(h,u)=>this.handleIncident(h,u),onGreet:()=>{this.audio&&this.audio.greet()}}),this.traffic=fv(i,{getPlayer:()=>this.player,getPedestrians:()=>this.npc.pedestrians,onHorn:()=>{this.audio&&this.audio.horn()}}),this.refreshAds(),this.updateCamera(.016,1)}get capacity(){return 2+(this.state.upgrades.capacity??0)}save(){this.state.discovered=[...this.discovered],xv(this.state)}setSound(e){this.soundOn=!!e,this.state.sound=this.soundOn,this.audio&&this.audio.setEnabled(this.soundOn),this.save()}resetProgress(){try{localStorage.removeItem(kl)}catch{}}payoutInfo(e){const t=this.state.upgrades,i=Math.max(1,this.pack.length),s=1+sn.packBonusPerDog*Math.max(0,i-1),r=1+.12*t.marketing,a=e.basePay*s*r;let o=0;for(const c of this.poops)c.ownerJobId===e.id&&(o+=1);const l=Math.min(.6,sn.incidentPenalty*(e.incidents+o));return{gross:Math.round(a),leftovers:o,penaltyRate:l,payout:Math.max(0,Math.round(a*(1-l))),packBonus:s,marketing:r,packCount:i}}makeAd(e,t){const i=this.rng,s=cs.filter(_=>!e.has(_.id)),r=(s.length?s:cs)[Math.floor(i()*(s.length||cs.length))];let a,o,l,c,h=0;do a=oa[Math.floor(i()*oa.length)],o=ih[Math.floor(i()*ih.length)],l=sh[Math.floor(i()*sh.length)],c=o,h+=1;while(t.has(c)&&h<40);t.add(c);const u=na[Math.floor(i()*na.length)],f=this.housePickups[r.id],d=Math.hypot(u.x-f.x,u.z-f.z),g=Math.max(14,Math.round((12+d*.34+a.size*4)/2)*2);return{id:`ad${++this.adSeq}`,owner:r,ownerIndex:r.id,dog:{name:o,breed:a,temperament:l},poi:u,dist:Math.round(d),basePay:g,seed:1+Math.floor(i()*99999),accepted:!1}}refreshAds(){const e=new Set,t=new Set;for(const i of this.activeJobs)e.add(i.ownerIndex),t.add(i.dog.name);this.ads=this.ads.filter(i=>!i.accepted);for(const i of this.ads)e.add(i.ownerIndex),t.add(i.dog.name);for(;this.ads.length<sn.maxAds;){const i=this.makeAd(e,t);this.ads.push(i),e.add(i.ownerIndex)}}acceptAd(e){const t=this.ads.find(s=>s.id===e&&!s.accepted);if(!t)return{ok:!1,reason:"missing",message:"To ogłoszenie nie jest już aktualne."};if(this.activeJobs.length>=this.capacity){this.audio&&this.audio.deny();const s=`Twój pakiet jest pełny (${this.activeJobs.length}/${this.capacity}). Odprowadź psa albo kup dodatkową smycz.`;return this.onToast?.(s,"warn"),{ok:!1,reason:"full",message:s}}t.accepted=!0;const i={id:`job${++this.jobSeq}`,adId:t.id,owner:t.owner,ownerIndex:t.ownerIndex,dog:t.dog,poi:t.poi,basePay:t.basePay,seed:t.seed,dist:t.dist,state:"pickup",incidents:0,cleaned:0,pickedUp:!1,markerState:null,marker:null,mapColorState:null,acceptedAt:this.simTime};return this.activeJobs.push(i),this.spawnWaitingDog(i),this.syncMarkers(),this.refreshAds(),this.uiVersion+=1,this.audio&&this.audio.accept(),this.onToast?.(`Przyjęto zlecenie: ${i.dog.name} (${i.dog.breed.name}). Odbierz psa od ${i.owner.gen??i.owner.short}, dom nr ${i.owner.houseNo}.`,"good"),this.save(),{ok:!0,job:i}}buyUpgrade(e){const t=la.find(a=>a.id===e);if(!t)return{ok:!1,reason:"missing"};const i=this.state.upgrades[e]??0;if(i>=t.costs.length)return{ok:!1,reason:"max"};const s=t.costs[i];if(this.state.cash<s)return this.audio&&this.audio.deny(),{ok:!1,reason:"cash",message:`Brakuje ${Kt(s-this.state.cash)} na „${t.name}”.`};this.state.cash-=s,this.state.upgrades[e]=i+1,this.state.stats.spent+=s,this.uiVersion+=1,this.audio&&this.audio.upgrade();const r=e==="capacity"?` Możesz teraz prowadzić ${U_(this.capacity)} naraz.`:"";return this.onToast?.(`${t.name}: poziom ${i+1}. ${t.effect}.${r}`,"good"),this.save(),{ok:!0,level:i+1,cost:s}}createMarker(){const e=new Be;e.visible=!1,this.scene.add(e);const t=new jt({color:16777215,transparent:!0,opacity:.9,side:St,depthWrite:!1}),i=new jt({color:16777215,transparent:!0,opacity:.12,side:St,depthWrite:!1}),s=new jt({color:16777215,transparent:!0,opacity:.15,side:St,depthWrite:!1,blending:xo}),r=new Ze(this.markerGeos.ring,t);r.rotation.x=-Math.PI/2,r.position.y=.13,r.renderOrder=3,e.add(r);const a=new Ze(this.markerGeos.inner,t);a.rotation.x=-Math.PI/2,a.position.y=.135,a.renderOrder=3,e.add(a);const o=new Ze(this.markerGeos.disc,i);o.rotation.x=-Math.PI/2,o.position.y=.115,o.renderOrder=2,e.add(o);const l=new Ze(this.markerGeos.beam,s);l.position.y=3,l.renderOrder=4,e.add(l);const c=new _s({transparent:!0,depthTest:!1,depthWrite:!1}),h=new er(c);return h.position.y=3.55,h.scale.set(3.3,1.03,1),h.renderOrder=40,e.add(h),{group:e,ring:r,inner:a,disc:o,beam:l,sprite:h,ringMat:t,discMat:i,beamMat:s,spriteMat:c,colorState:null}}ensureMarker(e){if(e.marker||(e.marker=this.createMarker()),e.markerState===e.state)return;e.markerState=e.state;const t=e.marker,i=_v[e.state],s=new Pe(i);t.ringMat.color.copy(s),t.discMat.color.copy(s),t.beamMat.color.copy(s);let r,a;e.state==="pickup"?(r=`Odbiór: ${e.dog.name}`,a=`${e.owner.short} • dom nr ${e.owner.houseNo}`):e.state==="walk"?(r=`Cel: ${e.poi.name}`,a=`${e.dog.name} • ${e.dog.breed.name}`):(r=`Odprowadzenie: ${e.dog.name}`,a=`${e.owner.short} • dom nr ${e.owner.houseNo}`);const o=yv(r,a,i);t.spriteMat.map&&t.spriteMat.map.dispose(),t.spriteMat.map=o,t.spriteMat.needsUpdate=!0;const l=e.state==="walk"?1.18:1;t.ring.userData.baseScale=l,t.inner.userData.baseScale=l}syncMarkers(){const e=new Set(this.activeJobs.map(t=>t.id));for(const t of this.activeJobs)this.ensureMarker(t);for(const t of[...this._markerCleanup??[]])!e.has(t.id)&&t.marker&&this.disposeMarker(t);this._markerCleanup=[]}disposeMarker(e){const t=e.marker;t&&(this.scene.remove(t.group),t.ringMat.dispose(),t.discMat.dispose(),t.beamMat.dispose(),t.spriteMat.map&&t.spriteMat.map.dispose(),t.spriteMat.dispose(),e.marker=null)}targetForJob(e){if(e.state==="walk")return{x:e.poi.x,z:e.poi.z,radius:e.poi.radius};const t=this.housePickups[e.ownerIndex];return{x:t.x,z:t.z,radius:2.35}}updateMarkers(e){for(const t of this.activeJobs){const i=t.marker;if(!i)continue;const s=this.targetForJob(t);i.group.visible=!0,i.group.position.set(s.x,0,s.z);const r=i.ring.userData.baseScale??1,a=(1+Math.sin(e*3.1+t.seed)*.055)*r;i.ring.scale.set(a,a,1),i.inner.scale.setScalar(1+Math.sin(e*3.1+t.seed+1.2)*.12),i.inner.rotation.z=e*.55,i.beam.rotation.y=e*.4,i.beamMat.opacity=.12+Math.sin(e*2.7+t.seed)*.035,i.sprite.position.y=3.55+Math.sin(e*2.1+t.seed)*.08}}spawnWaitingDog(e){const t=this.housePickups[e.ownerIndex],i=t.x+.52,s=t.z-.38,r=fu(e.dog.breed,{seed:e.seed,headTilt:e.seed%2?.06:-.05});r.root.position.set(i,Mi,s),r.root.rotation.y=.25,this.scene.add(r.root),this.waitingDogs.set(e.id,{rig:r,x:i,z:s,heading:.25,baseHeading:.25,seed:e.seed,jobId:e.id,job:e})}updateWaitingDogs(e,t){const i=this.player;for(const s of this.waitingDogs.values()){const r=Math.hypot(i.x-s.x,i.z-s.z);let a=s.baseHeading;r<8.5&&(a=Math.atan2(i.x-s.x,i.z-s.z)),s.heading=Zr(s.heading,a,4.5,e),s.rig.root.position.set(s.x,Mi,s.z),s.rig.root.rotation.y=s.heading,fl(s.rig,e,0,{time:t+s.seed*.1,excite:r<5?.85:.32,pose:"walk"})}}pickupJob(e){if(e.state!=="pickup")return;const t=this.waitingDogs.get(e.id);if(this.waitingDogs.delete(e.id),!t)return;const i=t.rig;e.state="walk",e.pickedUp=!0,e.pickedAt=this.simTime;const s={job:e,rig:i,x:t.x,z:t.z,heading:t.heading,speed:0,slot:this.pack.length%fo.length,seed:e.seed,pullPhase:e.seed%100*.63+this.pack.length*1.9,tug:e.dog.breed.tug*e.dog.temperament.tug,poopDist:0,poopThreshold:(24+e.seed%12)/Math.max(.8,e.dog.temperament.poop),poseTimer:0,poopPending:!1,excite:.9,leash:new cu(this.scene,"#c9573e",.012)};this.pack.push(s),this.syncMarkers(),this.uiVersion+=1,this.audio&&this.audio.pickup(),this.onFloat?.({x:t.x,y:1.75,z:t.z},`${e.dog.name} dołącza!`,"info"),this.onToast?.(`${e.dog.name} dołącza do spaceru. Zaprowadź pupila do miejsca „${e.poi.name}”, a potem odprowadź pod dom.`,"good")}deliverJob(e){if(e.state!=="return")return;const t=this.payoutInfo(e),i=this.pack.findIndex(r=>r.job===e);if(i>=0){const r=this.pack[i];r.leash.dispose(),this.scene.remove(r.rig.root),this.pack.splice(i,1)}this.disposeMarker(e),this.activeJobs=this.activeJobs.filter(r=>r!==e),e.state="done",this.state.cash+=t.payout,this.state.stats.jobs+=1,this.state.stats.earned+=t.payout,this.uiVersion+=1,this.audio&&this.audio.deliver(),this.onFloat?.({x:this.player.x,y:2.05,z:this.player.z},`+${Kt(t.payout)}`,"money");let s=`${e.dog.name} ${eo(e.dog.name,"wrócił","wróciła")} do ${e.owner.gen??e.owner.short}. Wynagrodzenie: ${Kt(t.payout)}.`;if(t.penaltyRate>.001){const r=[];e.incidents>0&&r.push(`incydenty: ${e.incidents}`),t.leftovers>0&&r.push(`niesprzątnięte kupy: ${t.leftovers}`),s+=` Potrącono ${Math.round(t.penaltyRate*100)}% (${r.join(", ")}).`}this.onToast?.(s,t.penaltyRate>.001?"warn":"money"),this.refreshAds(),this.interaction=null,this.onInteractionChange?.(null),this.save()}spawnPoop(e){const i=Math.sin(e.heading),s=Math.cos(e.heading),r=Math.cos(e.heading),a=-Math.sin(e.heading),o=e.x-i*.3+r*.1+(this.rng()-.5)*.12,l=e.z-s*.3+a*.1+(this.rng()-.5)*.12,c=this.poopAssets,h=new Be;h.position.set(o,Mi,l);const u=new Ze(c.shadowGeo,c.shadowMat);u.rotation.x=-Math.PI/2,u.position.y=.012,h.add(u);const f=new Ze(c.blob,c.mat);f.scale.set(.115,.085,.115),f.position.y=.075,f.castShadow=!0,h.add(f);const d=new Ze(c.blob,c.mat2);d.scale.set(.078,.07,.078),d.position.set(.025,.145,-.015),d.rotation.y=.5,d.castShadow=!0,h.add(d);const g=new Ze(c.blob,c.mat);g.scale.set(.046,.048,.046),g.position.set(0,.205,0),g.castShadow=!0,h.add(g);const _=new Ze(c.ringGeo,c.ringMat);_.rotation.x=-Math.PI/2,_.position.y=.02,_.visible=!1,_.renderOrder=3,h.add(_);const m=new er(c.stinkMat);m.position.set(.03,.62,0),m.scale.set(.34,.46,1),h.add(m),this.scene.add(h);const p={id:++this.poopSeq,group:h,sprite:m,ring:_,x:o,z:l,ownerJobId:e.job.id,ownerName:e.job.dog.name,job:e.job,age:0,cleaned:!1,phase:this.rng()*6.28};for(this.poops.push(p);this.poops.length>28;){const b=this.poops.shift();this.scene.remove(b.group),this.nearPoop===b&&(this.nearPoop=null)}this._poopHintShown||(this._poopHintShown=!0,this.onToast?.(`${e.job.dog.name} ${eo(e.job.dog.name,"zrobił","zrobiła")} kupę! Podejdź i posprzątaj, żeby dostać napiwek i uniknąć potrącenia.`,"info"))}cleanPoop(e){if(e.cleaned)return;e.cleaned=!0,this.scene.remove(e.group),this.poops=this.poops.filter(s=>s!==e),this.nearPoop===e&&(this.nearPoop=null);const t=this.state.upgrades,i=sn.baseTip+sn.bagsTip*(t.bags??0);this.state.cash+=i,this.state.stats.poopsCleaned+=1,e.job&&(e.job.cleaned+=1),this.player.cleanTimer=.55;for(const s of this.pack)s.excite=Math.max(s.excite,.75);this.uiVersion+=1,this.audio&&this.audio.clean(),this.onFloat?.({x:e.x,y:.55,z:e.z},`+${Kt(i)}`,"money"),this.onToast?.(`Posprzątano kupę (${e.ownerName}). Napiwek: +${Kt(i)}.`,"money"),this.interaction=null,this.onInteractionChange?.(null),this.save()}updatePoops(e,t){for(const i of this.poops){i.age+=e,i.sprite.position.y=.6+Math.sin(t*2.1+i.phase)*.035,i.sprite.position.x=Math.sin(t*1.3+i.phase)*.025,i.sprite.material.rotation=0;const s=this.nearPoop===i;if(i.ring.visible=s,s){const r=1+Math.sin(t*5.5)*.09;i.ring.scale.set(r,r,1),i.ring.rotation.z=t*1.1}}}updatePlayer(e,t){const i=this.player,s=this.state.upgrades,r=this.input.x,a=this.input.y;let o=Math.hypot(r,a);const l=o>.06&&i.cleanTimer<=.15;o>1&&(this.input.x/=o,this.input.y/=o,o=1);const c=this.cam.yaw,h=-Math.sin(c),u=-Math.cos(c),f=Math.cos(c),d=-Math.sin(c),g=this.pack.length,_=Math.max(.1,1-.18*(s.treats??0)),m=sn.speedBase*(1+.11*(s.shoes??0)),p=Pn(1-sn.packSlowPerDog*Math.max(0,g-1)*_,.48,1),b=m*p;let x=0,y=0;if(l){const w=r/(o||1)*o,v=a/(o||1)*o;x=h*v+f*w,y=u*v+d*w;let M=0,S=0;for(const D of this.pack){const z=.6+.25*Math.sin(t*.41+D.pullPhase*1.7);M+=Math.sin(t*.63+D.pullPhase)*z*D.tug,S+=Math.cos(t*.47+D.pullPhase*1.25)*.6*z*D.tug}x+=f*M*.072*_+h*S*.035*_,y+=d*M*.072*_+u*S*.035*_;const C=Math.hypot(x,y)||1;x/=C,y/=C}const T=l?b*o:0;if(i.speed=ts(i.speed,T,l?10:14,e),i.speed<.01&&!l&&(i.speed=0),i.moving=i.speed>.15,i.moving){const w=i.speed*e,v=this._tmpPos;v.x=i.x+x*w,v.z=i.z+y*w,Vr(v,.36,this.colliders),Vr(v,.36,this.colliders),v.x=Pn(v.x,-54,vi.bound-1),v.z=Pn(v.z,-54,vi.bound-1);const M=Math.hypot(v.x-i.x,v.z-i.z);this.state.stats.distance+=M,i.x=v.x,i.z=v.z;const S=Math.atan2(x,y);i.heading=Zr(i.heading,S,11,e)}i.cleanTimer>0&&(i.cleanTimer=Math.max(0,i.cleanTimer-e));const A=i.cleanTimer>0?1:0;i.bend=ts(i.bend,A,14,e),i.rig.root.position.set(i.x,Mi,i.z),i.rig.root.rotation.y=i.heading,uu(i.rig,e,i.speed,{time:t,bend:i.bend});for(const w of na)this.discovered.has(w.id)||Math.hypot(i.x-w.x,i.z-w.z)<w.radius&&(this.discovered.add(w.id),this.onToast?.(`Odkryto: ${w.area}. To dobre miejsce na spacer z psem!`,"info"),this.uiVersion+=1,this.save())}updatePack(e,t){const i=this.player,s=this.state.upgrades,r=Math.max(.1,1-.18*(s.treats??0)),a=Math.sin(i.heading),o=Math.cos(i.heading),l=Math.cos(i.heading),c=-Math.sin(i.heading),h=1;for(let u=0;u<this.pack.length;u++){const f=this.pack[u];f.slot=u;const d=fo[Math.min(u,fo.length-1)],g=Math.sin(t*.85+f.pullPhase)*.2*(.55+f.tug*.5)*(.45+.55*r)+Math.sin(t*.45+f.seed)*.09,_=Math.sin(t*.6+f.pullPhase*1.4)*.13*f.tug,m=i.x-a*(d.back-_)+l*(d.x+g),p=i.z-o*(d.back-_)+c*(d.x+g),b=f.x,x=f.z;let y=m-f.x,T=p-f.z;const A=Math.hypot(y,T);if(A>5.4)f.x=m,f.z=p,f.speed=0;else if(A>.03){const C=Math.max(4.1,i.speed*1.75+1),D=Math.min(C,A*3.2);f.speed=ts(f.speed,D,8,e);let z=Math.min(A,f.speed*e);f.poseTimer>0&&(z*=.35),f.x+=y/A*z,f.z+=T/A*z;const U=this._tmpPos;U.x=f.x,U.z=f.z,Vr(U,.2,this.colliders),f.x=Pn(U.x,-55+1.5,vi.bound-1.5),f.z=Pn(U.z,-55+1.5,vi.bound-1.5)}else f.speed=ts(f.speed,0,10,e);const w=e>0?Math.min(6.5,Math.hypot(f.x-b,f.z-x)/e):0;let v=i.heading;w>.3&&(v=Math.atan2(f.x-b,f.z-x)),f.heading=Zr(f.heading,v,9,e),w>.7&&f.poseTimer<=0&&(f.poopDist+=w*e,f.poopDist>=f.poopThreshold&&(f.poopDist=0,f.poopThreshold=(24+this.rng()*13)/Math.max(.8,f.job.dog.temperament.poop),f.poseTimer=.95,f.poopPending=!0)),f.poseTimer>0&&(f.poseTimer-=e,f.poseTimer<=0&&(f.poseTimer=0,f.poopPending&&(f.poopPending=!1,this.spawnPoop(f)))),f.excite=ts(f.excite,.26+(w>.5?.08:0),2.5,e),f.rig.root.position.set(f.x,Mi,f.z),f.rig.root.rotation.y=f.heading,fl(f.rig,e,w,{time:t+f.seed*.01,excite:f.excite,pose:f.poseTimer>0?"poop":"walk"});const M=this._tmpV;M.set(i.x+l*.31*h+a*.08,Mi+1.03,i.z+c*.31*h+o*.08);const S=this._tmpAnchorV||(this._tmpAnchorV=new L);f.rig.leashAnchor.getWorldPosition(S),f.leash.update(M,S,.95)}}updateJobsProgress(){const e=this.player;for(const t of this.activeJobs)t.state==="walk"&&Math.hypot(e.x-t.poi.x,e.z-t.poi.z)<=t.poi.radius&&(t.state="return",this.ensureMarker(t),this.uiVersion+=1,this.audio&&this.audio.pickup(),this.onFloat?.({x:e.x,y:2.05,z:e.z},"Cel osiągnięty!","good"),this.onToast?.(`${t.dog.name} ${eo(t.dog.name,"dotarł","dotarła")} do miejsca „${t.poi.name}”. Odprowadź ${ri(t.dog.name)} teraz do ${t.owner.gen??t.owner.short}.`,"good"))}handleIncident(e,t){if(this.simTime-this.incidentLock<.5)return;this.incidentLock=this.simTime,this.audio&&this.audio.bark(),this.state.stats.incidents+=1;const i=this.player,s=i.x-e.x,r=i.z-e.z,a=Math.hypot(s,r)||1,o=Math.max(.7,2.25-t),l={x:i.x+s/a*o,z:i.z+r/a*o};Vr(l,.36,this.colliders),i.x=Pn(l.x,-54,vi.bound-1),i.z=Pn(l.z,-54,vi.bound-1),this.incidentFlash=1,this.uiVersion+=1;const c=Math.round(sn.incidentPenalty*100);if(this.activeJobs.length>0){for(const h of this.activeJobs)h.incidents=Math.min(5,h.incidents+1);this.onToast?.(`Konflikt z psem przechodnia! Twoje psy są roztrzęsione — ${c}% potrącenia z wynagrodzenia każdego zlecenia. Odejdź od niego!`,"bad")}else this.state.cash=Math.max(0,this.state.cash-2),this.onToast?.("Konflikt z psem przechodnia! Trzymaj dystans — grzywna 2 zł.","bad");this.onFloat?.({x:i.x,y:2.15,z:i.z},"Uwaga!","bad"),this.save()}updateWarning(e){const t=this.player;let i=null,s=1/0;for(const r of this.npc.dogWalkers){const a=Math.hypot(t.x-r.x,t.z-r.z);r.alertActive&&a<s&&(s=a,i=r)}i?this.warning={active:!0,level:i.alert,distance:s,walker:i}:this.warning={active:!1,level:0,distance:0,walker:null},this.incidentFlash>0&&(this.incidentFlash=Math.max(0,this.incidentFlash-e*1.6))}updateInteraction(){const e=this.player,t=this.interaction?.key??"";let i=null,s=1/0;for(const c of this.activeJobs){if(c.state!=="return")continue;const h=this.housePickups[c.ownerIndex],u=Math.hypot(e.x-h.x,e.z-h.z);if(u<2.4&&u<s){s=u;const f=this.payoutInfo(c);i={type:"deliver",job:c,key:`deliver:${c.id}`,label:`Odprowadź ${ri(c.dog.name)}`,short:`Odprowadź ${ri(c.dog.name)}`,sub:`${c.owner.gen??c.owner.short} • +${Kt(f.payout)}`}}}if(!i){s=1/0;for(const c of this.activeJobs){if(c.state!=="pickup")continue;const h=this.housePickups[c.ownerIndex],u=Math.hypot(e.x-h.x,e.z-h.z);u<2.55&&u<s&&(s=u,i={type:"pickup",job:c,key:`pickup:${c.id}`,label:`Odbierz ${ri(c.dog.name)}`,short:`Odbierz ${ri(c.dog.name)}`,sub:`${c.owner.gen??c.owner.short} • dom nr ${c.owner.houseNo}`})}}const r=1.55+sn.bagsRadius*(this.state.upgrades.bags??0);let a=null,o=r;for(const c of this.poops){const h=Math.hypot(e.x-c.x,e.z-c.z);h<o&&(o=h,a=c)}if(this.nearPoop=a,!i&&a){const c=this.state.upgrades,h=sn.baseTip+sn.bagsTip*(c.bags??0);i={type:"poop",poop:a,key:`poop:${a.id}`,label:"Posprzątaj kupę",short:"Posprzątaj",sub:`${a.ownerName} • napiwek +${Kt(h)}`}}this.interaction=i,(i?.key??"")!==t&&this.onInteractionChange?.(i)}interact(){const e=this.interaction;return e?(e.type==="pickup"?this.pickupJob(e.job):e.type==="deliver"?this.deliverJob(e.job):e.type==="poop"&&this.cleanPoop(e.poop),this.updateInteraction(),!0):!1}rotateCamera(e,t){this.cam.yaw-=e*.0046,this.cam.pitch=Pn(this.cam.pitch+t*.0032,.12,1.02),this.cam.lastInput=performance.now()/1e3}zoomCamera(e){this.cam.dist=Pn(this.cam.dist+e*.0024,3.7,10.5)}updateCamera(e,t=1){const i=this.player,s=this.cam,r=performance.now()/1e3,a=Math.hypot(this.input.x,this.input.y)>.3&&this.input.y>.2;if(t>0&&a&&r-s.lastInput>2.2){const M=i.heading+Math.PI;s.yaw=Zr(s.yaw,M,1.4,e)}const o=new L(i.x,1.34,i.z);s.target.lerp(o,1-Math.exp(-12*e));const l=Math.cos(s.pitch),c=Math.sin(s.pitch),h=Math.sin(s.yaw)*l*s.dist,u=Math.cos(s.yaw)*l*s.dist,f=c*s.dist;let d=1;const g=.32,_=s.target.x,m=s.target.z,p=h,b=u;for(const M of this.colliders){if(M.type!=="box"||M.tag!=="house"&&M.tag!=="shop")continue;const S=M.minX-g,C=M.maxX+g,D=M.minZ-g,z=M.maxZ+g;let U=0,k=1,O=!0;if(Math.abs(p)<1e-6)(_<S||_>C)&&(O=!1);else{let W=(S-_)/p,N=(C-_)/p;if(W>N){const V=W;W=N,N=V}U=Math.max(U,W),k=Math.min(k,N),U>k&&(O=!1)}if(O)if(Math.abs(b)<1e-6)(m<D||m>z)&&(O=!1);else{let W=(D-m)/b,N=(z-m)/b;if(W>N){const V=W;W=N,N=V}U=Math.max(U,W),k=Math.min(k,N),U>k&&(O=!1)}O&&U<d&&(d=Math.max(0,U))}const x=p*p+b*b;if(x>1e-6)for(const M of this.colliders){if(M.type!=="circle"||M.tag!=="tree")continue;const S=M.r+1.05,C=_-M.x,D=m-M.z,z=C*C+D*D-S*S;if(z<=0)continue;const U=2*(C*p+D*b),k=U*U-4*x*z;if(k<=0)continue;const O=(-U-Math.sqrt(k))/(2*x);O>0&&O<d&&(d=O)}const y=1.9/s.dist;d=Math.max(d,y),d<s.obstruct||t===0?s.obstruct=Math.min(s.obstruct,d):s.obstruct=ts(s.obstruct,d,3.2,e),Math.abs(s.obstruct-d)<.002&&(s.obstruct=d);const T=s.obstruct,A=s.target.x+h*T,w=Math.max(.7,s.target.y+f*T),v=s.target.z+u*T;this.camera.position.set(A,w,v),this.camera.lookAt(s.target.x,s.target.y+.12,s.target.z)}update(e,t,i=!1){if(this.rawDt=e,this.time=t,!i){const s=Math.min(e,.05);this.simTime+=s,this.updatePlayer(s,this.simTime),this.updateJobsProgress(),this.updatePack(s,this.simTime),this.updateWaitingDogs(s,this.simTime),this.updateMarkers(this.simTime),this.npc.update(s,this.simTime),this.traffic.update(s,this.simTime),this.updateWarning(s),this.updateInteraction(),this.updatePoops(s,this.simTime)}this.water?.update(i?0:Math.min(e,.05),this.simTime),this.ctx.updateSun(this.player.x,this.player.z),this.updateCamera(e,i?0:1)}}const Tt=(n,e="0 0 24 24")=>`<svg class="ico" viewBox="${e}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${n}</svg>`,wv='<ellipse cx="16" cy="21.2" rx="7.5" ry="6.1" fill="currentColor" stroke="none"/><ellipse cx="7.4" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(-18 7.4 13.4)"/><ellipse cx="12.9" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(-6 12.9 7.3)"/><ellipse cx="19.1" cy="7.3" rx="3.1" ry="4.2" fill="currentColor" stroke="none" transform="rotate(6 19.1 7.3)"/><ellipse cx="24.6" cy="13.4" rx="3.1" ry="4.1" fill="currentColor" stroke="none" transform="rotate(18 24.6 13.4)"/>',ln={paw:`<svg class="ico ico-paw" viewBox="0 0 32 32" fill="none" aria-hidden="true">${wv}</svg>`,dog:Tt('<path d="M4 10.5 6 6l3 1.5h6L18 6l2 4.5-.8 4.2a4.7 4.7 0 0 1-4.4 3.8H9.2a4.7 4.7 0 0 1-4.4-3.8L4 10.5Z"/><circle cx="9.6" cy="14" r=".85" fill="currentColor" stroke="none"/><circle cx="14.4" cy="14" r=".85" fill="currentColor" stroke="none"/><path d="M10.3 17.2h3.4l-.8 1.5h-1.8l-.8-1.5Z" fill="currentColor" stroke="none"/><path d="M12 17.5v1.8"/>'),ads:Tt('<rect x="8" y="3" width="8" height="4" rx="1.2"/><path d="M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><path d="M8 11h8M8 15h5.5"/>'),upgrade:Tt('<circle cx="12" cy="12" r="9"/><path d="M12 16.5V7.8M8.3 11.2 12 7.5l3.7 3.7"/>'),help:Tt('<circle cx="12" cy="12" r="9"/><path d="M9.5 9.2a2.55 2.55 0 1 1 4.1 2c-.9.6-1.6 1.1-1.6 2.3"/><circle cx="12" cy="17.1" r=".85" fill="currentColor" stroke="none"/>'),soundOn:Tt('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="M15.4 9.2a4.1 4.1 0 0 1 0 5.6M17.9 6.7a7.6 7.6 0 0 1 0 10.6"/>'),soundOff:Tt('<path d="M4 9.5v5h3.2l4.3 3.6V5.9L7.2 9.5H4Z"/><path d="m15.8 9.6 4.7 4.8m0-4.8-4.7 4.8"/>'),close:Tt('<path d="M6 6l12 12M18 6 6 18"/>'),arrow:Tt('<path d="M4 12h15M13 6l6 6-6 6"/>'),warn:Tt('<path d="M12 3.8 21.6 20H2.4L12 3.8Z"/><path d="M12 9.6v4.6"/><circle cx="12" cy="16.9" r=".8" fill="currentColor" stroke="none"/>'),pin:Tt('<path d="M12 21s7-5.8 7-11.4A7 7 0 0 0 5 9.6C5 15.2 12 21 12 21Z"/><circle cx="12" cy="9.6" r="2.5"/>'),check:Tt('<path d="m4.5 12.5 5 5L19.5 6.5"/>'),reset:Tt('<path d="M4 4v6h6"/><path d="M5.4 15a7.5 7.5 0 1 0 1.7-7.9L4 10"/>'),flag:Tt('<path d="M5 21V4M5 4h11l-2 3.6L16 11H5"/>'),clock:Tt('<circle cx="12" cy="12" r="9"/><path d="M12 7v5.2l3.2 2"/>'),heart:Tt('<path d="M12 20.2S4 15.6 4 9.6a4.2 4.2 0 0 1 8-1.6 4.2 4.2 0 0 1 8 1.6c0 6-8 10.6-8 10.6Z"/>'),wallet:Tt('<path d="M3.5 8.5A2.5 2.5 0 0 1 6 6h11.5A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5H6a2.5 2.5 0 0 1-2.5-2.5v-8Z"/><path d="M15 11.5h5v3h-5a1.5 1.5 0 0 1 0-3Z"/>'),clean:Tt('<path d="M9 3.5h6l1 3.2H8L9 3.5Z"/><path d="M8.2 6.7h7.6l1 11.1a2 2 0 0 1-2 2.2H9.2a2 2 0 0 1-2-2.2l1-11.1Z"/><path d="M10 10.5v5.5M14 10.5v5.5"/>'),menu:Tt('<path d="M4 7h16M4 12h16M4 17h16"/>'),sparkle:Tt('<path d="M12 3.5 13.8 9l5.7 1.8-5.7 1.8L12 18l-1.8-5.4L4.5 10.8 10.2 9 12 3.5Z"/><path d="m18.6 16.4.7 2 2 .7-2 .7-.7 2-.7-2-2-.7 2-.7.7-2Z"/>'),coin:Tt('<circle cx="12" cy="12" r="8.6"/><path d="M14.7 9.4c-.6-.8-1.6-1.2-2.8-1.2-1.6 0-2.7.8-2.7 2 0 2.9 5.8 1.3 5.8 4.2 0 1.3-1.2 2.2-3.1 2.2-1.3 0-2.4-.5-3.1-1.4M12 6.6v10.8"/>')},Ce=n=>document.getElementById(n),Qe=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),yi=()=>new Promise(n=>requestAnimationFrame(()=>n())),ml=n=>Math.max(0,Math.min(1,n)),ga=window.matchMedia("(pointer: coarse)").matches||"ontouchstart"in window||navigator.maxTouchPoints>0;ga&&document.body.classList.add("touch");const pe={started:!1,menuOpen:!1,helpOpen:!1,sheetOpen:!1,activeTab:"jobs",lastVersion:-1,lastCash:null,lastPromptKey:"",warningShown:!1,resetArmed:!1,resetTimer:0,frozen:!1,sigs:{ads:"",jobs:"",upgrades:""}};let Ft=null,si=null,Rn=null,ii=null,ye=null,zt=null;const ha={pickup:{label:"Odbiór",color:"#efb04a",bg:"rgba(239,176,74,0.22)",fg:"#7a4b07",step:0},walk:{label:"Spacer",color:"#39a99a",bg:"rgba(57,169,154,0.18)",fg:"#145f57",step:1},return:{label:"Odprowadzenie",color:"#63aa62",bg:"rgba(99,170,98,0.2)",fg:"#2b6a33",step:2}},Ev=["Odbiór","Spacer","Powrót"],ph=["#2a7868","#a65d3a","#3b6790","#7b5a3c","#8a4b6a","#4f7a44","#9a6a24"],Tv={good:ln.check,money:ln.coin,warn:ln.warn,bad:ln.warn,info:ln.pin};function Av(n=document){n.querySelectorAll("[data-icon]").forEach(e=>{const t=e.dataset.icon;ln[t]&&(e.innerHTML=ln[t])})}function Rv(n){const e=String(n).trim().split(/\s+/).filter(Boolean);return e.length?e.length===1?e[0].slice(0,2).toUpperCase():(e[0][0]+e[1][0]).toUpperCase():"?"}function bn(n,e="Wczytywanie osiedla…"){const t=Math.round(ml(n)*100),i=Ce("loadBar"),s=Ce("loadText");i&&(i.style.width=`${t}%`),s&&(s.textContent=`${e} ${t}%`)}function du(n){console.error(n);const e=document.querySelector(".loading-card");if(!e)return;const t=n&&n.message?String(n.message):String(n||"Nieznany błąd");e.innerHTML=`
    <span class="big-mark" style="font-size:34px;font-weight:800">!</span>
    <h1>Nie udało się uruchomić gry</h1>
    <p>Twoja przeglądarka nie mogła utworzyć sceny WebGL. Włącz akcelerację sprzętową lub otwórz grę w aktualnej wersji Chrome, Edge albo Safari.</p>
    <small style="opacity:.6;word-break:break-word">${Qe(t)}</small>`}async function Cv(){if(!document.fonts)return;const n="Łapa w Łapę ąćęłńóśźż ĄĆĘŁŃÓŚŹŻ";try{await Promise.all([document.fonts.load('700 32px "Fraunces Variable"',n),document.fonts.load('600 24px "Fraunces Variable"',n),document.fonts.load('800 24px "Manrope Variable"',n),document.fonts.load('600 16px "Manrope Variable"',n)]),await document.fonts.ready}catch{}}function hs(n,e="info"){const t=["good","money","warn","bad","info"].includes(e)?e:"info",i=Ce("toasts");if(!i)return;const s=document.createElement("div");s.className=`toast toast-${t}`;const r=document.createElement("span");r.className="toast-ico",r.innerHTML=Tv[t]||ln.pin;const a=document.createElement("span");for(a.textContent=String(n),s.append(r,a),i.appendChild(s);i.children.length>4;)i.firstElementChild.remove();requestAnimationFrame(()=>requestAnimationFrame(()=>s.classList.add("show"))),window.setTimeout(()=>{s.classList.remove("show"),window.setTimeout(()=>s.remove(),340)},t==="info"?5400:4800)}const us=[],Fs=new L;function Pv(n,e,t="info"){if(!n)return;const i=Ce("floatLayer");if(!i)return;const s=document.createElement("div");s.className=`float-text float-${t}`,s.textContent=e,s.style.opacity="0",i.appendChild(s),us.length>14&&us.shift().el.remove(),us.push({el:s,x:n.x,y:n.y,z:n.z,born:performance.now(),life:1650})}function pu(n){if(!Rn)return;const e=window.innerWidth,t=window.innerHeight;for(let i=us.length-1;i>=0;i--){const s=us[i],r=(n-s.born)/s.life;if(r>=1){s.el.remove(),us.splice(i,1);continue}if(Fs.set(s.x,s.y+r*.8,s.z).project(Rn),Fs.z>1||Fs.z<-1){s.el.style.opacity="0";continue}const a=(Fs.x*.5+.5)*e,o=(-Fs.y*.5+.5)*t,l=r<.12?r/.12:r>.72?Math.max(0,(1-r)/.28):1,c=.82+Math.min(1,r/.16)*.18;s.el.style.opacity=l.toFixed(3),s.el.style.transform=`translate(${a.toFixed(1)}px, ${o.toFixed(1)}px) translate(-50%, -50%) scale(${c.toFixed(3)})`}}function Lv(n=!1){const e=ye.ads,t=ye.activeJobs.length>=ye.capacity,i=`${e.map(r=>r.id).join(",")}|${t?1:0}|${ye.activeJobs.length}`;if(!n&&i===pe.sigs.ads)return;pe.sigs.ads=i;const s=Ce("adsList");if(!e.length){s.innerHTML='<div class="ad-card"><div class="job-goal">Wszystkie ogłoszenia są chwilowo zajęte. Dokończ aktywne zlecenie, a sąsiedzi znów się odezwą.</div></div>';return}s.innerHTML=e.map(r=>{const a=r.dog.temperament,o=r.dog.breed.tug*a.tug,l=o>1.15?"Ciągnie mocno":o<.72?"Spokojny chód":"Lubi równy krok";return`<article class="ad-card">
      <div class="ad-top">
        <div class="owner">
          <span class="avatar" style="--tint:${ph[r.ownerIndex%ph.length]}">${Qe(Rv(r.owner.short))}</span>
          <div>
            <b>${Qe(r.owner.short)}</b>
            <small>Dom nr ${Qe(r.owner.houseNo)} • ${Math.round(r.dist)} m trasy</small>
          </div>
        </div>
        <div class="pay">+${Qe(Kt(r.basePay))}<small>podstawa</small></div>
      </div>
      <div class="dog-row">
        <span class="breed-dot" style="background:${Qe(r.dog.breed.coat)}"></span>
        <div>
          <b>${Qe(r.dog.name)}</b>
          <span>${Qe(r.dog.breed.name)}</span>
        </div>
        <span class="pill temp" title="${Qe(a.desc)}">${Qe(a.label)}</span>
      </div>
      <div class="ad-meta">
        <span class="poi-chip">${ln.pin}${Qe(r.poi.name)}</span>
      </div>
      <div class="card-foot">
        <span class="hint">${l}</span>
        <button class="btn btn-accept" data-accept="${Qe(r.id)}" ${t?"disabled":""}>${t?"Pełny pakiet":"Przyjmij zlecenie"}</button>
      </div>
    </article>`}).join("")}function Iv(n=!1){const e=ye.activeJobs,i=`${e.map(r=>{const a=ye.payoutInfo(r);return`${r.id}:${r.state}:${r.incidents}:${a.payout}:${a.leftovers}`}).join("|")}#${ye.pack.length}/${ye.capacity}`;if(!n&&i===pe.sigs.jobs)return;pe.sigs.jobs=i;const s=Ce("activeJobsSection");s.hidden=e.length===0,Ce("activeCount").textContent=String(e.length),Ce("activeJobsList").innerHTML=e.map(r=>{const a=ha[r.state]||ha.pickup,o=ye.payoutInfo(r);let l;r.state==="pickup"?l=`Idź do domu <b>${Qe(r.owner.gen??r.owner.short)}</b> (nr ${Qe(r.owner.houseNo)}) i odbierz <b>${Qe(ri(r.dog.name))}</b>.`:r.state==="walk"?l=`Zaprowadź <b>${Qe(ri(r.dog.name))}</b> do miejsca <b>${Qe(r.poi.name)}</b>.`:l=`Odprowadź <b>${Qe(ri(r.dog.name))}</b> pod dom <b>${Qe(r.owner.gen??r.owner.short)}</b>.`;const c=Ev.map((d,g)=>`<span class="jstep ${g<a.step?"done":g===a.step?"current":""}"><span class="jdot">${g<a.step?"✓":g+1}</span>${d}</span>`).join(""),h=sn.incidentPenalty*100,u=[];r.incidents>0&&u.push(`Incydenty: ${r.incidents} (−${Math.round(h*r.incidents)}%)`),o.leftovers>0&&u.push(`Kupy: ${o.leftovers} (−${Math.round(h*o.leftovers)}%)`);const f=u.length?`<span class="job-warn">${u.join(" • ")}</span>`:`<span>Stawka bazowa: ${Qe(Kt(r.basePay))}</span>`;return`<article class="job-card" style="--jc:${a.color}">
      <div class="job-top">
        <div class="job-dog">
          <b>${Qe(r.dog.name)}</b>
          <small>${Qe(r.dog.breed.name)} • ${Qe(r.owner.short)}</small>
        </div>
        <span class="state-pill" style="background:${a.bg};color:${a.fg}">${a.label}</span>
      </div>
      <div class="job-steps">${c}</div>
      <div class="job-goal">${l}</div>
      <div class="job-meta">${f}<span class="job-pay">Wypłata: ${Qe(Kt(o.payout))}</span></div>
    </article>`}).join("")}function Dv(n=!1){const e=ye.state.upgrades,t=ye.state.cash,i=`${t}|${la.map(s=>e[s.id]??0).join(",")}`;!n&&i===pe.sigs.upgrades||(pe.sigs.upgrades=i,Ce("walletLine").innerHTML=`W portfelu masz <b>${Qe(Kt(t))}</b>. Ulepszenia działają od razu i zapisują się automatycznie.`,Ce("upgradesList").innerHTML=la.map(s=>{const r=e[s.id]??0,a=r>=s.costs.length,o=a?null:s.costs[r],l=o!==null&&t>=o,c=s.costs.map((f,d)=>`<i class="${d<r?"on":""}"></i>`).join(""),h=a?"MAX":`Poziom ${r+1} / ${s.costs.length}`,u=a?"Ulepszone":`Ulepsz • ${Kt(o)}`;return`<article class="upgrade-card ${a?"maxed":""}" style="--accent:${s.color}">
      <div class="up-head">
        <span class="up-ico">${s.icon}</span>
        <div class="up-title"><b>${Qe(s.name)}</b><small>${Qe(s.tag)}</small></div>
        <span class="lvl">${h}</span>
      </div>
      <p class="up-desc">${Qe(s.desc)}</p>
      <div class="up-pips">${c}</div>
      <div class="up-foot">
        <span class="up-effect">${Qe(s.effect)}</span>
        <button class="btn btn-upgrade" data-upgrade="${Qe(s.id)}" ${a||!l?"disabled":""}>${Qe(u)}</button>
      </div>
    </article>`}).join(""))}function Li(n=!1){if(ye){if(n)pe.sigs.ads=pe.sigs.jobs=pe.sigs.upgrades="",pe.lastVersion=ye.uiVersion;else if(ye.uiVersion!==pe.lastVersion)pe.lastVersion=ye.uiVersion;else{mh();return}Iv(n),Lv(n),Dv(n),pe.menuOpen&&vu(),Vl(),mh()}}function mh(){if(!ye)return;const n=ye.state.cash;if(n!==pe.lastCash){const i=Ce("cashVal");i.textContent=Kt(n),pe.lastCash!==null&&(i.classList.remove("bump"),i.offsetWidth,i.classList.add("bump")),pe.lastCash=n}Ce("packVal").textContent=`${ye.pack.length} / ${ye.capacity}`;const e=ye.ads.length;Ce("adsBadge").textContent=String(e);const t=Ce("navAdsBadge");t.textContent=String(e),t.hidden=e===0}function mu(){if(!ye)return;const n=ye.interaction,e=n?`${n.key}|${n.label}|${n.sub}`:"";if(e===pe.lastPromptKey)return;pe.lastPromptKey=e;const t=Ce("prompt"),i=Ce("btnInteractTouch");if(!n){t.hidden=!0,i.hidden=!0;return}Ce("promptKey").textContent="E",Ce("promptLabel").textContent=n.label,Ce("promptSub").textContent=n.sub,t.hidden=!1,Ce("touchLabel").textContent=n.short||n.label,i.hidden=!1}function gu(){if(!ye)return;const n=ye.warning,e=!!n.active,t=Ce("warningBanner");if(e!==pe.warningShown&&(pe.warningShown=e,t.hidden=!e,document.body.classList.toggle("has-warning",e),e||t.classList.remove("critical")),e){const a=ml(n.level||0);Ce("warnFill").style.transform=`scaleX(${a.toFixed(3)})`;const o=n.distance<ks+.45;t.classList.toggle("critical",o),Ce("warnText").textContent=o?"Za blisko! Odsuń się natychmiast":`Odejdź od psa przechodnia • ${n.distance.toFixed(1)} m`}const i=Ce("dangerVignette"),s=ye.incidentFlash||0,r=Math.max(s*.9,e?(n.level||0)*.36:0);i.style.opacity=ml(r).toFixed(3)}const ua=Ce("minimap"),gh=ua?ua.getContext("2d"):null,po=59;let mo=-1;function go(n,e,t,i,s,r){const a=Math.min(r,i/2,s/2);n.beginPath(),n.moveTo(e+a,t),n.lineTo(e+i-a,t),n.quadraticCurveTo(e+i,t,e+i,t+a),n.lineTo(e+i,t+s-a),n.quadraticCurveTo(e+i,t+s,e+i-a,t+s),n.lineTo(e+a,t+s),n.quadraticCurveTo(e,t+s,e,t+s-a),n.lineTo(e,t+a),n.quadraticCurveTo(e,t,e+a,t),n.closePath()}function Bl(n){if(!gh||!ye||mo>=0&&n-mo<1/30)return;mo=n;const e=gh,t=ua.width,i=ua.height,s=t/(po*2),r=w=>(w+po)*s,a=w=>(w+po)*s,o=e.createLinearGradient(0,0,t,i);o.addColorStop(0,"#88a56b"),o.addColorStop(1,"#628151"),e.fillStyle=o,e.fillRect(0,0,t,i),e.strokeStyle="rgba(255,255,255,0.05)",e.lineWidth=1;for(let w=1;w<8;w++){const v=t/8*w;e.beginPath(),e.moveTo(v,0),e.lineTo(v,i),e.stroke(),e.beginPath(),e.moveTo(0,v),e.lineTo(t,v),e.stroke()}go(e,r(-57.5),a(-57.5),47.5*s,49.6*s,10*s),e.fillStyle="rgba(56, 100, 61, 0.58)",e.fill(),e.fillStyle="#474d55",e.fillRect(0,a(-4.2),t,8.4*s),e.strokeStyle="rgba(244, 205, 105, 0.8)",e.lineWidth=Math.max(1.4,.32*s),e.setLineDash([3*s,3*s]),e.beginPath(),e.moveTo(0,a(0)),e.lineTo(t,a(0)),e.stroke(),e.setLineDash([]),e.fillStyle="rgba(236, 227, 210, 0.9)",e.fillRect(0,a(4.2),t,3.2*s),e.fillRect(0,a(-7.4),t,3.2*s),e.fillStyle="#fbf6ea";for(const w of[-17.5,40.6])for(let v=-2;v<=2;v++)e.fillRect(r(w-1.35),a(v*1.55-.36),2.7*s,.72*s);e.strokeStyle="rgba(240, 230, 211, 0.85)",e.lineWidth=2.1*s,e.lineCap="round",e.lineJoin="round";const l=w=>{e.beginPath(),w.forEach(([v,M],S)=>S===0?e.moveTo(r(v),a(M)):e.lineTo(r(v),a(M))),e.stroke()};l([[-17.5,-7.4],[-17.6,-12],[-21,-18],[-26,-25],[-32,-33]]),l([[-33,-34],[-27,-39],[-19.1,-45.1]]),l([[-33,-34],[-40,-39],[-46.2,-45]]),e.beginPath(),e.ellipse(r(-47),a(-19),6.1*s,5*s,0,0,Math.PI*2),e.fillStyle="#4f93ad",e.fill(),e.strokeStyle="rgba(240, 247, 240, 0.5)",e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(r(-33),a(-34),8.9*s,0,Math.PI*2),e.fillStyle="#dcd0bb",e.fill(),e.beginPath(),e.arc(r(-33),a(-34),3.3*s,0,Math.PI*2),e.fillStyle="#63a6bf",e.fill(),e.strokeStyle="rgba(255, 255, 255, 0.7)",e.lineWidth=1.5,e.stroke(),e.beginPath(),e.arc(r(-19.1),a(-45.1),5.6*s,0,Math.PI*2),e.fillStyle="rgba(216, 190, 141, 0.92)",e.fill(),e.beginPath(),e.arc(r(-46.2),a(-45),5.8*s,0,Math.PI*2),e.fillStyle="rgba(154, 186, 113, 0.88)",e.fill(),e.strokeStyle="rgba(255, 255, 255, 0.42)",e.lineWidth=1.5,e.stroke(),e.fillStyle="#555b62",e.fillRect(r(Ct.xMin),a(Ct.zMin),(Ct.xMax-Ct.xMin)*s,(Ct.zMax-Ct.zMin)*s),e.fillStyle="rgba(255, 255, 255, 0.5)";for(let w=Ct.xMin+1.5;w<Ct.xMax-1;w+=3.4)e.fillRect(r(w),a(Ct.zMin+1.2),.22*s,3.2*s);go(e,r(_n.x-_n.w/2),a(_n.z-_n.d/2),_n.w*s,_n.d*s,2.6*s),e.fillStyle="#f2e7d2",e.fill(),e.strokeStyle="rgba(21, 57, 47, 0.5)",e.lineWidth=1.4,e.stroke();for(const w of cs){const v=8.4*s,M=7.1*s;go(e,r(w.x)-v/2,a(16.4)-M/2,v,M,2.4*s),e.fillStyle=w.roof==="clay"?"#e8c4a8":"#d8dad3",e.fill(),e.strokeStyle="rgba(21, 57, 47, 0.52)",e.lineWidth=1.3,e.stroke(),e.fillStyle=w.doorColor,e.fillRect(r(w.x+w.doorOffset)-1.4,a(12.85)-1.6,2.8,3.2)}for(const w of na)e.beginPath(),e.arc(r(w.x),a(w.z),1.15*s,0,Math.PI*2),e.fillStyle="#fff6e4",e.fill(),e.strokeStyle="#15392f",e.lineWidth=1.8,e.stroke(),e.beginPath(),e.arc(r(w.x),a(w.z),.46*s,0,Math.PI*2),e.fillStyle="#2a9088",e.fill();const c=.5+.5*Math.sin(n*4.2);for(const w of ye.activeJobs){const v=ye.targetForJob(w),M=(ha[w.state]||ha.pickup).color,S=r(v.x),C=a(v.z),D=(1.9+c*.9)*s;e.beginPath(),e.arc(S,C,D+1.5*s,0,Math.PI*2),e.strokeStyle="rgba(10, 28, 22, 0.5)",e.lineWidth=4,e.stroke(),e.beginPath(),e.arc(S,C,D,0,Math.PI*2),e.fillStyle="rgba(255, 255, 255, 0.22)",e.fill(),e.strokeStyle=M,e.lineWidth=3.2,e.stroke(),e.beginPath(),e.arc(S,C,1*s,0,Math.PI*2),e.fillStyle=M,e.fill()}for(const w of ye.npc.pedestrians){const v=r(w.x),M=a(w.z);if(w.kind==="dog"){const S=w.alertActive,C=(S?1.35+c*.45:1.05)*s;e.beginPath(),e.arc(v,M,C+1.5*s,0,Math.PI*2),e.fillStyle=S?"rgba(255, 80, 50, 0.3)":"rgba(255, 138, 69, 0.22)",e.fill(),e.beginPath(),e.arc(v,M,C,0,Math.PI*2),e.fillStyle=S?"#ff5a3c":"#ff9a4c",e.fill(),e.strokeStyle="#fff3e3",e.lineWidth=1.4,e.stroke()}else e.beginPath(),e.arc(v,M,.9*s,0,Math.PI*2),e.fillStyle="#7fe3cb",e.fill(),e.strokeStyle="rgba(15, 44, 36, 0.65)",e.lineWidth=1.2,e.stroke()}const h=ye.player,u=r(h.x),f=a(h.z),d=Math.sin(h.heading),g=Math.cos(h.heading),_=g,m=-d,p=u+d*2.6*s,b=f+g*2.6*s,x=u-d*1.45*s-_*1.65*s,y=f-g*1.45*s-m*1.65*s,T=u-d*1.45*s+_*1.65*s,A=f-g*1.45*s+m*1.65*s;e.beginPath(),e.arc(u,f,3.6*s,0,Math.PI*2),e.fillStyle="rgba(239, 176, 74, 0.2)",e.fill(),e.beginPath(),e.moveTo(p,b),e.lineTo(x,y),e.lineTo(T,A),e.closePath(),e.fillStyle="#ffc45c",e.fill(),e.strokeStyle="#12362c",e.lineWidth=2.4,e.lineJoin="round",e.stroke(),e.beginPath(),e.arc(u,f,.62*s,0,Math.PI*2),e.fillStyle="#12362c",e.fill(),e.strokeStyle="rgba(10, 28, 22, 0.26)",e.lineWidth=3,e.strokeRect(1.5,1.5,t-3,i-3)}function cr(){return!pe.started||pe.menuOpen||pe.helpOpen||pe.sheetOpen}function Hl(){rn.clear(),is(),ss()}function _o(){pe.helpOpen=!0,Hl();const n=Ce("helpModal");n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")}function _u(){if(!pe.helpOpen)return;pe.helpOpen=!1;const n=Ce("helpModal");n.classList.add("hidden"),n.setAttribute("aria-hidden","true")}function vu(){if(!ye)return;const n=ye.state.stats,e=n.distance>=1e3?`${(n.distance/1e3).toFixed(2).replace(".",",")} km`:`${Math.round(n.distance)} m`,t=[["Wykonane zlecenia",String(n.jobs)],["Zarobione razem",Kt(n.earned)],["Posprzątane kupy",String(n.poopsCleaned)],["Incydenty z psami",String(n.incidents)],["Przebyty dystans",e],["Psy w pakiecie",`${ye.pack.length} / ${ye.capacity}`]];Ce("menuStats").innerHTML=t.map(([i,s])=>`<div class="stat"><small>${Qe(i)}</small><b>${Qe(s)}</b></div>`).join("")}function xu(){if(!ye||!pe.started)return;Hl(),pe.sheetOpen&&Ii(),pe.menuOpen=!0,Wl(),vu(),Vl();const n=Ce("menuModal");n.classList.remove("hidden"),n.setAttribute("aria-hidden","false")}function Mu(){if(!pe.menuOpen)return;pe.menuOpen=!1,Wl();const n=Ce("menuModal");n.classList.add("hidden"),n.setAttribute("aria-hidden","true")}function gl(n){pe.activeTab=n==="upgrades"?"upgrades":"jobs",document.querySelectorAll(".tab").forEach(e=>{const t=e.dataset.tab===pe.activeTab;e.classList.toggle("active",t),e.setAttribute("aria-selected",t?"true":"false")}),Ce("pane-jobs").hidden=pe.activeTab!=="jobs",Ce("pane-upgrades").hidden=pe.activeTab!=="upgrades",Ce("sheetTitle").textContent=pe.activeTab==="jobs"?"Zlecenia":"Ulepszenia",Gl()}function Gl(){document.querySelectorAll(".nav-btn").forEach(n=>{n.classList.toggle("active",pe.sheetOpen&&n.dataset.tab===pe.activeTab)})}function Uv(n){n&&gl(n),Hl(),pe.sheetOpen=!0,document.body.classList.add("sheet-open"),Gl()}function Ii(){pe.sheetOpen&&(pe.sheetOpen=!1,document.body.classList.remove("sheet-open"),Gl())}function Nv(n){pe.sheetOpen&&pe.activeTab===n?Ii():Uv(n)}function Vl(){if(!ye)return;const n=ye.soundOn,e=Ce("btnSound");e.innerHTML=n?ln.soundOn:ln.soundOff,e.setAttribute("aria-pressed",n?"true":"false"),e.title=n?"Wycisz dźwięk":"Włącz dźwięk";const t=Ce("menuSoundBtn");t&&(t.textContent=`Dźwięk: ${n?"włączony":"wyłączony"}`)}function _h(){ye&&(ye.setSound(!ye.soundOn),Vl(),ye.soundOn&&zt&&(zt.unlock(),zt.click()),hs(ye.soundOn?"Dźwięk włączony.":"Dźwięk wyłączony.","info"))}function Wl(){pe.resetArmed=!1,pe.resetTimer&&(window.clearTimeout(pe.resetTimer),pe.resetTimer=0);const n=Ce("btnReset");n&&(n.classList.remove("confirm"),n.textContent="Rozpocznij od nowa")}function Fv(){const n=Ce("btnReset");!n||!ye||(pe.resetArmed?(ye.resetProgress(),window.location.reload()):(pe.resetArmed=!0,n.classList.add("confirm"),n.textContent="Kliknij ponownie, aby skasować postęp",pe.resetTimer&&window.clearTimeout(pe.resetTimer),pe.resetTimer=window.setTimeout(Wl,4500)))}function zv(){if(pe.started||!ye)return;pe.started=!0,document.body.classList.add("started");const n=Ce("startOverlay");n.classList.add("hidden"),n.setAttribute("aria-hidden","true"),zt&&(zt.unlock(),ye.soundOn&&zt.accept()),pe.sheetOpen&&Ii(),Li(!0),window.setTimeout(()=>{hs("Wybierz ogłoszenie w panelu „Zlecenia” i idź do domu sąsiada oznaczonego żółtym znacznikiem.","info")},700),window.setTimeout(()=>{pe.started&&hs(ga?"Lewy drążek służy do ruchu, a przeciąganie ekranu obraca kamerę.":"Wskazówka: trzymaj W, aby iść przed siebie — kamera po chwili podąży za Tobą.","info")},5600)}function _l(){!ye||cr()||ye.interact()&&Li(!0)}const rn=new Set,Ov=new Set(["KeyW","KeyA","KeyS","KeyD","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),pt={active:!1,id:null,x:0,y:0,cx:0,cy:0,radius:38},Xt={active:!1,id:null,lastX:0,lastY:0};let on=null,sr=null,an=null;function kv(n){if(!on||pt.active)return;n.preventDefault(),pt.active=!0,pt.id=n.pointerId;const e=on.getBoundingClientRect();pt.cx=e.left+e.width/2,pt.cy=e.top+e.height/2,pt.radius=e.width*.31;try{on.setPointerCapture(n.pointerId)}catch{}on.classList.add("active"),yu(n)}function yu(n){if(!pt.active||n.pointerId!==pt.id)return;n.preventDefault();let e=n.clientX-pt.cx,t=n.clientY-pt.cy;const i=Math.hypot(e,t),s=pt.radius;i>s&&(e=e/i*s,t=t/i*s),sr&&(sr.style.transform=`translate(-50%, -50%) translate(${e.toFixed(1)}px, ${t.toFixed(1)}px)`);const r=e/s,a=-t/s,o=Math.hypot(r,a),l=.14;if(o<l)pt.x=0,pt.y=0;else{const c=Math.min(1,(o-l)/(1-l));pt.x=r/o*c,pt.y=a/o*c}}function is(n){pt.active&&(n&&n.pointerId!==void 0&&n.pointerId!==pt.id||(pt.active=!1,pt.id=null,pt.x=0,pt.y=0,on&&on.classList.remove("active"),sr&&(sr.style.transform="translate(-50%, -50%)")))}function ss(n){Xt.active&&(n&&n.pointerId!==void 0&&n.pointerId!==Xt.id||(Xt.active=!1,Xt.id=null,an&&an.classList.remove("dragging")))}function Su(){if(!ye)return;if(cr()){ye.input.x=0,ye.input.y=0;return}let n=0,e=0;(rn.has("KeyD")||rn.has("ArrowRight"))&&(n+=1),(rn.has("KeyA")||rn.has("ArrowLeft"))&&(n-=1),(rn.has("KeyW")||rn.has("ArrowUp"))&&(e+=1),(rn.has("KeyS")||rn.has("ArrowDown"))&&(e-=1),(pt.x!==0||pt.y!==0)&&(n=pt.x,e=pt.y);const t=Math.hypot(n,e);t>1&&(n/=t,e/=t),ye.input.x=n,ye.input.y=e}function Bv(n){const e=n.target;if(e&&(e.tagName==="INPUT"||e.tagName==="TEXTAREA"||e.isContentEditable))return;if(Ov.has(n.code)){pe.started&&!pe.menuOpen&&!pe.helpOpen&&!pe.sheetOpen&&(rn.add(n.code),n.preventDefault());return}if(n.repeat)return;if(n.code==="Escape"){pe.helpOpen?(n.preventDefault(),_u()):pe.menuOpen?(n.preventDefault(),Mu()):pe.sheetOpen?(n.preventDefault(),Ii()):pe.started&&(n.preventDefault(),xu());return}const t=e&&(e.tagName==="BUTTON"||e.tagName==="A"||e.getAttribute?.("role")==="tab");(n.code==="KeyE"||n.code==="Space"&&!t)&&pe.started&&!pe.menuOpen&&!pe.helpOpen&&!pe.sheetOpen&&(n.preventDefault(),_l())}function Hv(n){rn.delete(n.code)}function Gv(n){if(!(!pe.started||pe.menuOpen||pe.helpOpen||pe.sheetOpen)&&!(n.pointerType==="mouse"&&n.button!==0)&&!Xt.active&&(Xt.active=!0,Xt.id=n.pointerId,Xt.lastX=n.clientX,Xt.lastY=n.clientY,an)){an.classList.add("dragging");try{an.setPointerCapture(n.pointerId)}catch{}}}function Vv(n){if(!Xt.active||n.pointerId!==Xt.id)return;const e=n.clientX-Xt.lastX,t=n.clientY-Xt.lastY;if(Xt.lastX=n.clientX,Xt.lastY=n.clientY,ye&&!cr()){const i=n.pointerType==="touch"?1.2:1;ye.rotateCamera(e*i,t*i)}}function Wv(){an=Ce("scene"),on=Ce("joystick"),sr=Ce("joyKnob"),Ce("btnHelp").innerHTML=ln.help,Ce("btnMenu").innerHTML=ln.menu,Ce("btnStart").addEventListener("click",zv),Ce("btnStartHelp").addEventListener("click",_o),Ce("btnHelp").addEventListener("click",()=>{zt&&zt.click(),_o()}),Ce("btnMenu").addEventListener("click",()=>{zt&&zt.click(),xu()}),Ce("btnSound").addEventListener("click",_h),Ce("menuSoundBtn").addEventListener("click",_h),Ce("menuHelpBtn").addEventListener("click",_o),Ce("btnReset").addEventListener("click",Fv),document.querySelectorAll("[data-close]").forEach(n=>{n.addEventListener("click",()=>{const e=n.dataset.close;e==="help"?_u():e==="menu"&&Mu()})}),document.querySelectorAll(".tab").forEach(n=>{n.addEventListener("click",()=>{zt&&zt.click(),gl(n.dataset.tab)})}),document.querySelectorAll(".nav-btn").forEach(n=>{n.addEventListener("click",()=>{zt&&zt.click(),Nv(n.dataset.tab)})}),Ce("sheetClose").addEventListener("click",Ii),Ce("sheetBackdrop").addEventListener("click",Ii),Ce("adsList").addEventListener("click",n=>{const e=n.target.closest("[data-accept]");if(!e||e.disabled||!ye)return;const t=ye.acceptAd(e.dataset.accept);t&&t.ok&&Li(!0)}),Ce("upgradesList").addEventListener("click",n=>{const e=n.target.closest("[data-upgrade]");if(!e||e.disabled||!ye)return;const t=ye.buyUpgrade(e.dataset.upgrade);t&&!t.ok&&t.message&&hs(t.message,"warn"),Li(!0)}),Ce("prompt").addEventListener("click",_l),Ce("btnInteractTouch").addEventListener("click",n=>{n.preventDefault(),_l()}),window.addEventListener("keydown",Bv),window.addEventListener("keyup",Hv),window.addEventListener("blur",()=>{rn.clear(),is(),ss()}),document.addEventListener("visibilitychange",()=>{document.hidden&&(rn.clear(),is(),ss())}),an.addEventListener("pointerdown",Gv),an.addEventListener("pointermove",Vv),an.addEventListener("pointerup",ss),an.addEventListener("pointercancel",ss),an.addEventListener("lostpointercapture",ss),an.addEventListener("wheel",n=>{ye&&!cr()&&(n.preventDefault(),ye.zoomCamera(n.deltaY))},{passive:!1}),an.addEventListener("contextmenu",n=>n.preventDefault()),on&&(on.addEventListener("pointerdown",kv),on.addEventListener("pointermove",yu),on.addEventListener("pointerup",is),on.addEventListener("pointercancel",is),on.addEventListener("lostpointercapture",is)),gl("jobs")}function vo(){if(!Ft||!Rn)return;const n=window.innerWidth,e=window.innerHeight;Ft.setPixelRatio(Math.min(window.devicePixelRatio||1,ga?1.75:2)),Ft.setSize(n,e,!1),Rn.aspect=n/Math.max(1,e),Rn.updateProjectionMatrix(),n>920&&pe.sheetOpen&&Ii()}let fa=performance.now();function vl(n){if(pe.frozen||requestAnimationFrame(vl),!ye)return;const e=Math.min(.05,Math.max(.001,(n-fa)/1e3));fa=n;const t=n/1e3,i=cr();Su(),ye.update(e,t,i),Ft.render(si,Rn),Li(),mu(),gu(),pu(n),Bl(t)}function Xv(n=1/60,e={}){if(!ye)return;const{render:t=!0,paused:i=!1,update:s=!0}=e,r=Math.max(1,Math.round(n*60)),a=performance.now();for(let o=0;o<r;o++)if(s){const l=(a+o*1e3/60)/1e3;Su(),ye.update(1/60,l,i)}t&&Ft.render(si,Rn),Li(),mu(),gu(),pu(performance.now()),Bl(performance.now()/1e3)}async function $v(){Av(),bn(.02,"Przygotowanie sceny…"),await Cv();try{Ft=new I_({canvas:Ce("scene"),antialias:!0,powerPreference:"high-performance"})}catch(o){du(o);return}Ft.setPixelRatio(Math.min(window.devicePixelRatio||1,ga?1.75:2)),Ft.setSize(window.innerWidth,window.innerHeight,!1),Ft.outputColorSpace=Ht,Ft.toneMapping=yh,Ft.toneMappingExposure=1.03,Ft.shadowMap.enabled=!0,Ft.shadowMap.type=xh,si=new Hh,Rn=new gn(50,window.innerWidth/Math.max(1,window.innerHeight),.1,420),bn(.06,"Wczytywanie tekstur PBR…");const n=await F_(Ft,o=>bn(.06+o*.56,"Wczytywanie tekstur PBR…"));bn(.64,"Budowanie terenu i ulic…"),await yi(),ii=H_(si,Ft,n);const e=X_(ii);bn(.7,"Wlewanie wody do fontanny i stawu…"),await yi();const t=q_(ii);bn(.76,"Budowanie domów sąsiadów…"),await yi();const i=J_(ii);bn(.83,"Otwieranie sklepu Psi Raj…"),await yi(),tv(ii),bn(.89,"Sadzenie drzew i kwiatów w parku…"),await yi(),av(ii,e.PLAZA,t.FOUNTAIN),bn(.92,"Optymalizacja osiedla…"),await yi();const s=lv(si);bn(.95,"Sprowadzanie przechodniów i samochodów…"),await yi(),zt=new cv(!0),ye=new bv({scene:si,camera:Rn,ctx:ii,houses:i,water:t,audio:zt}),ye.onToast=hs,ye.onFloat=Pv,ye.onInteractionChange=()=>{pe.lastPromptKey="__force__"},window.__lapa={game:ye,renderer:Ft,scene:si,camera:Rn,ctx:ii,audio:zt,ui:pe,world:{terrain:e,water:t},batchStats:s,freeze(){pe.frozen=!0},resume(){pe.frozen=!1,fa=performance.now(),requestAnimationFrame(vl)},step(o=1/60,l={}){Xv(o,l)}},Wv(),Li(!0),window.addEventListener("resize",vo),window.addEventListener("orientationchange",()=>window.setTimeout(vo,220)),vo(),bn(1,"Gotowe!"),ye.update(.016,performance.now()/1e3,!0),Ft.render(si,Rn),Bl(performance.now()/1e3),await new Promise(o=>window.setTimeout(o,260));const r=Ce("loadingOverlay");r.classList.add("hidden"),r.setAttribute("aria-hidden","true");const a=Ce("startOverlay");a.classList.remove("hidden"),a.setAttribute("aria-hidden","false"),fa=performance.now(),requestAnimationFrame(vl)}$v().catch(du);
